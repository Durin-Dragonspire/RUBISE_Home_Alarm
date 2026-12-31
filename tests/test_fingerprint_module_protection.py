"""Executable regression tests for physical fingerprint-module binding."""

from __future__ import annotations

import asyncio
import ast
import copy
import json
import hmac
import logging
from datetime import datetime, timedelta, timezone
import importlib.util
import sys
import types
import unittest
import uuid
from unittest import mock
from pathlib import Path

from tests.esphome_manager_contract import manager_contract
from tests.esphome_builder_harness import load_builder_namespace, make_module
from tests.test_credential_identity_completion import credential_manager_module
from tests.test_setup_wizard_storage import storage_module


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
API_SOURCE = (ROOT / "api.py").read_text(encoding="utf-8")


class FingerprintModuleApiExecutionTests(unittest.TestCase):
    def test_confirmation_requires_exact_id_and_claims_before_hardware_await(self):
        view = API_SOURCE[
            API_SOURCE.index("class AlarmFingerprintModuleProtectionView") :
            API_SOURCE.index("class AlarmFingerprintVaultRecoveryView")
        ]
        self.assertIn("fingerprint_module_operation_id_required", view)
        self.assertNotIn("Some older panels lost the preview id", view)
        self.assertIn("fingerprint_module_outcome_unknown", view)
        claim = view.index('operation["execution_started_at"] = utcnow()')
        for hardware_call in (
            "await manager.async_detect_fingerprint_module_with_retry",
            "await manager.async_provision_fingerprint_module",
            "await manager.async_fingerprint_slot_inventory",
        ):
            self.assertLess(claim, view.index(hardware_call, claim))

    def test_committed_operation_survives_inventory_refresh_failure(self):
        view = API_SOURCE[
            API_SOURCE.index("class AlarmFingerprintModuleProtectionView") :
            API_SOURCE.index("class AlarmFingerprintVaultRecoveryView")
        ]
        refresh = view[view.index('if action in {\n            "delete_slot"'):]
        self.assertIn('response["result"] = "partial_failure"', refresh)
        self.assertIn('"fingerprint_slot_inventory_unavailable"', refresh)
        self.assertLess(
            refresh.index('response["result"] = "partial_failure"'),
            refresh.index('operation["response"] = copy.deepcopy(response)'),
        )


def _load_esphome_readiness_scheduler():
    source = ROOT / "esphome_manager.py"
    tree = ast.parse(source.read_text(encoding="utf-8"), filename=str(source))
    manager = next(
        node for node in tree.body
        if isinstance(node, ast.ClassDef) and node.name == "ESPHomeManager"
    )
    method = copy.deepcopy(next(
        node for node in manager.body
        if isinstance(node, ast.FunctionDef)
        and node.name == "_schedule_fingerprint_readiness"
    ))
    from fingerprint_component_release import uses_enhanced_fingerprint_component
    namespace = {
        "DOMAIN": "home_alarm",
        "uses_enhanced_fingerprint_component": uses_enhanced_fingerprint_component,
    }
    exec(compile(ast.Module(body=[method], type_ignores=[]), str(source), "exec"), namespace)
    return namespace["_schedule_fingerprint_readiness"], manager


def _load_esphome_runtime_contract():
    source = ROOT / "esphome_manager.py"
    tree = ast.parse(source.read_text(encoding="utf-8"), filename=str(source))
    manager = next(
        node for node in tree.body
        if isinstance(node, ast.ClassDef) and node.name == "ESPHomeManager"
    )
    method = copy.deepcopy(next(
        node for node in manager.body
        if isinstance(node, ast.FunctionDef)
        and node.name == "fingerprint_runtime_contract"
    ))
    from fingerprint_component_release import (
        FINGERPRINT_COMPONENT_RELEASE_COMMIT,
        FINGERPRINT_COMPONENT_RELEASE_TAG,
        FINGERPRINT_COMPONENT_VERSION,
        FINGERPRINT_SECURITY_METHODS,
        fingerprint_release_matches,
        fingerprint_release_metadata,
        normalize_fingerprint_native_stage,
        uses_enhanced_fingerprint_component,
    )
    import hmac
    namespace = {
        "DOMAIN": "home_alarm",
        "datetime": datetime,
        "timezone": timezone,
        "utcnow": lambda: datetime.now(timezone.utc),
        "hmac": hmac,
        "normalize_fingerprint_native_stage": normalize_fingerprint_native_stage,
        "uses_enhanced_fingerprint_component": uses_enhanced_fingerprint_component,
        "fingerprint_release_metadata": fingerprint_release_metadata,
        "fingerprint_release_matches": fingerprint_release_matches,
        "FINGERPRINT_SECURITY_METHODS": FINGERPRINT_SECURITY_METHODS,
        "FINGERPRINT_COMPONENT_RELEASE_COMMIT": FINGERPRINT_COMPONENT_RELEASE_COMMIT,
        "FINGERPRINT_COMPONENT_RELEASE_TAG": FINGERPRINT_COMPONENT_RELEASE_TAG,
        "FINGERPRINT_COMPONENT_VERSION": FINGERPRINT_COMPONENT_VERSION,
        **manager_contract(),
    }
    exec(compile(ast.Module(body=[method], type_ignores=[]), str(source), "exec"), namespace)
    return namespace["fingerprint_runtime_contract"]


def _load_esphome_method(name: str):
    source = ROOT / "esphome_manager.py"
    tree = ast.parse(source.read_text(encoding="utf-8"), filename=str(source))
    manager = next(
        node for node in tree.body
        if isinstance(node, ast.ClassDef) and node.name == "ESPHomeManager"
    )
    method = copy.deepcopy(next(
        node for node in manager.body
        if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef))
        and node.name == name
    ))
    namespace = {
        "asyncio": asyncio,
        "datetime": datetime,
        "timezone": timezone,
        "uuid": uuid,
        "utcnow": lambda: datetime.now(timezone.utc),
        **manager_contract(),
        "device_config_entry_ids": lambda device: set(device.config_entries),
        "device_registry_resolved_ids": lambda _registry, device_id: {device_id},
        "_LOGGER": logging.getLogger(__name__),
    }
    exec(compile(ast.Module(body=[method], type_ignores=[]), str(source), "exec"), namespace)
    return namespace[name]


def _load_fingerprint_status_view():
    source = ROOT / "api.py"
    tree = ast.parse(source.read_text(encoding="utf-8"), filename=str(source))
    node = copy.deepcopy(next(
        item for item in tree.body
        if isinstance(item, ast.ClassDef)
        and item.name == "AlarmFingerprintFirmwareStatusView"
    ))
    namespace = {
        "hmac": hmac,
        "HomeAssistantView": object,
        "HomeAssistant": object,
        "DOMAIN": "home_alarm",
        "_require_admin_session": lambda _request: None,
        "_get_storage": lambda hass: hass.storage,
        "_request_json_object": lambda request: request.json(),
        "_error": lambda error, status=400: {"status": status, "error": error},
        "_no_cache_json": lambda payload, status=200: {"status": status, **payload},
    }
    exec(compile(ast.Module(body=[node], type_ignores=[]), str(source), "exec"), namespace)
    return namespace["AlarmFingerprintFirmwareStatusView"]


class _FakeStore:
    records: dict[tuple[int, str], dict] = {}

    def __init__(self, hass, _version, key, **_kwargs):
        self.record_key = (id(hass), key)

    async def async_load(self):
        value = self.records.get(self.record_key)
        return None if value is None else __import__("copy").deepcopy(value)

    async def async_save(self, value):
        self.records[self.record_key] = __import__("copy").deepcopy(value)


def _load_protection_module():
    helpers = types.ModuleType("homeassistant.helpers")
    storage = types.ModuleType("homeassistant.helpers.storage")
    storage.Store = _FakeStore
    util = types.ModuleType("homeassistant.util")
    dt = types.ModuleType("homeassistant.util.dt")
    from datetime import datetime, timezone
    dt.utcnow = lambda: datetime.now(timezone.utc)
    sys.modules.setdefault("homeassistant", types.ModuleType("homeassistant"))
    sys.modules["homeassistant.helpers"] = helpers
    sys.modules["homeassistant.helpers.storage"] = storage
    sys.modules["homeassistant.util"] = util
    sys.modules["homeassistant.util.dt"] = dt
    package = types.ModuleType("fingerprint_vault_under_test")
    package.__path__ = [str(ROOT)]
    sys.modules[package.__name__] = package
    # The vault's durable store must build on the fake Store above.
    sys.modules.pop(f"{package.__name__}.durable_store", None)
    spec = importlib.util.spec_from_file_location(
        f"{package.__name__}.fingerprint_protection", ROOT / "fingerprint_protection.py"
    )
    module = importlib.util.module_from_spec(spec)
    sys.modules[spec.name] = module
    spec.loader.exec_module(module)
    return module


def _load_outgoing_payload_filter():
    source = ROOT / "esphome_manager.py"
    tree = ast.parse(source.read_text(encoding="utf-8"), filename=str(source))
    function = copy.deepcopy(next(
        node for node in tree.body
        if isinstance(node, ast.FunctionDef)
        and node.name == "outgoing_payload_for_device"
    ))
    fields = (
        "operation", "operation_id", "password", "module_address",
        "scan_nonce", "finger_id", "generation", "stage",
    )
    namespace = {
        "Any": object,
        "_LOGGER": mock.Mock(),
        "_OUTGOING_SERVICE_FIELDS_BY_ROLE": {
            "credential_reader": {"fingerprint_module_control": fields},
        },
    }
    exec(compile(ast.Module(body=[function], type_ignores=[]), str(source), "exec"), namespace)
    return namespace["outgoing_payload_for_device"]


class FingerprintModuleControlEnvelopeTests(unittest.TestCase):
    def test_all_security_workflows_satisfy_current_esphome_string_schema(self):
        prepare = _load_outgoing_payload_filter()
        required = {
            "operation", "operation_id", "password", "module_address",
            "scan_nonce", "finger_id", "generation", "stage",
        }
        cases = (
            ("recover", "secret_staged"),
            ("replace", "secret_staged"),
            ("verify_inventory", None),
            ("reset_security", None),
        )
        for operation, stage in cases:
            with self.subTest(operation=operation):
                raw = {
                    "operation": operation,
                    "operation_id": f"operation-{operation}",
                    "password": "1234abcd",
                    "module_address": "89abcdef",
                    "generation": 3,
                }
                if stage is not None:
                    raw["stage"] = stage
                payload = prepare(
                    {"role": "credential_reader"},
                    "fingerprint_module_control",
                    raw,
                )
                self.assertEqual(required, set(payload))
                self.assertTrue(
                    all(isinstance(value, str) for value in payload.values())
                )
                self.assertEqual(stage or "", payload["stage"])

    def test_non_scan_operation_supplies_all_esphome_action_variables(self):
        prepare = _load_outgoing_payload_filter()
        payload = prepare(
            {"role": "credential_reader"},
            "fingerprint_module_control",
            {
                "operation": "provision",
                "operation_id": "operation-1",
                "password": "1234abcd",
                "module_address": "89abcdef",
                "generation": 1,
            },
        )

        self.assertEqual("", payload["scan_nonce"])
        self.assertEqual("0", payload["finger_id"])
        self.assertEqual("1", payload["generation"])
        self.assertEqual("", payload["stage"])
        self.assertTrue(all(isinstance(value, str) for value in payload.values()))
        self.assertEqual(
            {
                "operation", "operation_id", "password", "module_address",
                "scan_nonce", "finger_id", "generation", "stage",
            },
            set(payload),
        )

    def test_match_operation_preserves_nonce_and_slot(self):
        prepare = _load_outgoing_payload_filter()
        payload = prepare(
            {"role": "credential_reader"},
            "fingerprint_module_control",
            {
                "operation": "verify_match",
                "operation_id": "operation-2",
                "password": "1234abcd",
                "module_address": "89abcdef",
                "scan_nonce": "nonce-1",
                "finger_id": 7,
                "generation": 2,
            },
        )

        self.assertEqual("nonce-1", payload["scan_nonce"])
        self.assertEqual("7", payload["finger_id"])
        self.assertEqual("2", payload["generation"])
        self.assertTrue(all(isinstance(value, str) for value in payload.values()))

    def test_missing_generation_is_filled_for_esphome_action_schema(self):
        prepare = _load_outgoing_payload_filter()
        payload = prepare(
            {"role": "credential_reader"},
            "fingerprint_module_control",
            {
                "operation": "verify_inventory",
                "operation_id": "operation-3",
                "password": "1234abcd",
                "module_address": "89abcdef",
            },
        )
        self.assertEqual("0", payload["generation"])
        self.assertEqual("", payload["scan_nonce"])
        self.assertEqual("0", payload["finger_id"])
        self.assertTrue(all(isinstance(value, str) for value in payload.values()))

class FingerprintProtectionPrimitiveTests(unittest.IsolatedAsyncioTestCase):
    @classmethod
    def setUpClass(cls):
        cls.protection = _load_protection_module()

    def setUp(self):
        _FakeStore.records.clear()

    def test_inventory_digest_includes_slot_zero_and_module_parameters(self):
        first = self.protection.inventory_digest([2, 0], capacity=300, security_level=3)
        reordered = self.protection.inventory_digest([0, 2, 2], capacity=300, security_level=3)
        without_zero = self.protection.inventory_digest([2], capacity=300, security_level=3)
        changed_security = self.protection.inventory_digest([0, 2], capacity=300, security_level=4)
        self.assertEqual(first, reordered)
        self.assertNotEqual(first, without_zero)
        self.assertNotEqual(first, changed_security)

    def test_pending_match_is_reader_bound_and_single_use(self):
        pending = self.protection.PendingFingerprintMatches()
        pending.issue(
            reader_id="reader-a", managed_device_id="panel-a", slot=2,
            confidence=88, nonce="nonce-a",
        )
        self.assertIsNone(pending.claim(
            nonce="nonce-a", reader_id="reader-b", managed_device_id="panel-a", slot=2,
        ))
        self.assertIsNone(pending.claim(
            nonce="nonce-a", reader_id="reader-a", managed_device_id="panel-a", slot=2,
        ))

    def test_pending_match_requires_exact_reader_incarnation_and_manifest(self):
        pending = self.protection.PendingFingerprintMatches()
        pending.issue(
            reader_id="reader-a",
            managed_device_id="panel-a",
            owner_incarnation_id="incarnation-a",
            module_binding_id="module-a",
            generation=3,
            boot_session="boot-a",
            manifest_sequence=9,
            slot=2,
            confidence=88,
            nonce="nonce-stale",
        )
        self.assertIsNone(pending.claim(
            nonce="nonce-stale",
            reader_id="reader-a",
            managed_device_id="panel-a",
            owner_incarnation_id="incarnation-b",
            module_binding_id="module-a",
            generation=3,
            boot_session="boot-a",
            manifest_sequence=9,
            slot=2,
        ))
        # A failed exact claim consumes the nonce so a stale/replayed match can
        # never be retried with corrected ownership metadata.
        self.assertIsNone(pending.claim(
            nonce="nonce-stale",
            reader_id="reader-a",
            managed_device_id="panel-a",
            owner_incarnation_id="incarnation-a",
            module_binding_id="module-a",
            generation=3,
            boot_session="boot-a",
            manifest_sequence=9,
            slot=2,
        ))

        pending.issue(
            reader_id="reader-a",
            managed_device_id="panel-a",
            owner_incarnation_id="incarnation-a",
            module_binding_id="module-a",
            generation=3,
            boot_session="boot-a",
            manifest_sequence=9,
            slot=2,
            confidence=88,
            nonce="nonce-current",
        )
        self.assertIsNotNone(pending.claim(
            nonce="nonce-current",
            reader_id="reader-a",
            managed_device_id="panel-a",
            owner_incarnation_id="incarnation-a",
            module_binding_id="module-a",
            generation=3,
            boot_session="boot-a",
            manifest_sequence=9,
            slot=2,
        ))

    async def test_vault_write_failure_rolls_back_memory_and_fails_closed(self):
        hass = object()
        vault = self.protection.FingerprintModuleVault(hass)
        await vault.async_load()
        await vault.async_put(
            secret_ref="secret-durable", binding_id="module-a", generation=1,
            password=0x12345678, address=0xAABBCCDD,
        )
        durable = copy.deepcopy(
            _FakeStore.records[(id(hass), self.protection.VAULT_STORE_KEY)]
        )

        async def fail_save(_value):
            raise OSError("vault disk failure")

        vault._vault_store.async_save = fail_save
        with self.assertRaisesRegex(OSError, "vault disk failure"):
            await vault.async_put(
                secret_ref="secret-uncommitted", binding_id="module-b", generation=1,
                password=0x87654321, address=0x11223344,
            )

        self.assertNotIn("secret-uncommitted", vault._entries)
        self.assertIsNone(vault._key)
        self.assertEqual(
            vault.recovery_required_reason,
            "fingerprint_vault_write_outcome_unknown",
        )
        self.assertEqual(
            _FakeStore.records[(id(hass), self.protection.VAULT_STORE_KEY)], durable
        )
        with self.assertRaises(self.protection.FingerprintVaultError):
            await vault.async_get(
                secret_ref="secret-durable", binding_id="module-a", generation=1
            )

    async def test_vault_serializes_mutations_and_protected_reads(self):
        hass = object()
        vault = self.protection.FingerprintModuleVault(hass)
        await vault.async_load()
        original_save = vault._vault_store.async_save
        first_started = asyncio.Event()
        release_first = asyncio.Event()
        calls = 0

        async def controlled_save(value):
            nonlocal calls
            calls += 1
            if calls == 1:
                first_started.set()
                await release_first.wait()
            await original_save(value)

        vault._vault_store.async_save = controlled_save
        first = asyncio.create_task(vault.async_put(
            secret_ref="secret-a", binding_id="module-a", generation=1,
            password=1, address=1,
        ))
        await first_started.wait()
        second = asyncio.create_task(vault.async_put(
            secret_ref="secret-b", binding_id="module-b", generation=1,
            password=2, address=2,
        ))
        protected_read = asyncio.create_task(vault.async_get(
            secret_ref="secret-a", binding_id="module-a", generation=1,
        ))
        await asyncio.sleep(0)

        self.assertFalse(second.done())
        self.assertFalse(protected_read.done())
        self.assertNotIn("secret-b", vault._entries)
        release_first.set()
        await asyncio.gather(first, second)
        secret = await protected_read

        self.assertEqual(secret.password, 1)
        persisted = _FakeStore.records[(id(hass), self.protection.VAULT_STORE_KEY)]
        self.assertEqual(set(persisted["entries"]), {"secret-a", "secret-b"})
    async def test_vault_encrypts_and_same_install_ciphertext_round_trips(self):
        hass = object()
        vault = self.protection.FingerprintModuleVault(hass)
        await vault.async_load()
        await vault.async_put(
            secret_ref="secret-a", binding_id="module-a", generation=1,
            password=0x12345678, address=0xAABBCCDD,
        )
        raw_record = _FakeStore.records[(id(hass), self.protection.VAULT_STORE_KEY)]
        self.assertNotIn("12345678", str(raw_record))
        exported = await vault.async_export_recovery_ciphertext()
        await vault.async_delete("secret-a")
        await vault.async_import_recovery_ciphertext(exported)
        recovered = await vault.async_get(
            secret_ref="secret-a", binding_id="module-a", generation=1
        )
        self.assertEqual(recovered.password, 0x12345678)
        self.assertEqual(recovered.address, 0xAABBCCDD)
        with self.assertRaises(self.protection.FingerprintVaultError):
            await vault.async_get(
                secret_ref="secret-a", binding_id="module-a", generation=2
            )

    async def test_recovery_export_uses_last_durable_vault_state(self):
        hass = object()
        vault = self.protection.FingerprintModuleVault(hass)
        await vault.async_load()
        await vault.async_put(
            secret_ref="secret-durable", binding_id="module-a", generation=1,
            password=0x12345678, address=0xAABBCCDD,
        )
        vault._entries["memory-only"] = dict(vault._entries["secret-durable"])

        exported = await vault.async_export_recovery_ciphertext()

        self.assertIn("secret-durable", exported["entries"])
        self.assertNotIn("memory-only", exported["entries"])
    async def test_recovery_metadata_is_opaque_and_excludes_quarantine(self):
        hass = object()
        vault = self.protection.FingerprintModuleVault(hass)
        await vault.async_load()
        await vault.async_put(
            secret_ref="secret-active", binding_id="module-active", generation=2,
            password=0x12345678, address=0xAABBCCDD,
        )
        await vault.async_put(
            secret_ref="secret-retired", binding_id="module-retired", generation=3,
            password=0x87654321, address=0x11223344,
        )
        await vault.async_quarantine(
            secret_ref="secret-retired",
            reader_id="reader-retired",
            managed_device_id="managed-retired",
            owner_incarnation_id="inc-retired",
            module_binding_id="module-retired",
            generation=3,
            cleanup=["reset_security"],
        )

        self.assertEqual(
            [{
                "secret_ref": "secret-active",
                "binding_id": "module-active",
                "generation": 2,
            }],
            vault.recovery_entry_metadata(),
        )
        self.assertNotIn("password", str(vault.recovery_entry_metadata()).lower())
        self.assertNotIn("address", str(vault.recovery_entry_metadata()).lower())

    async def test_offline_cleanup_secret_is_quarantined_for_exact_incarnation(self):
        hass = object()
        vault = self.protection.FingerprintModuleVault(hass)
        await vault.async_load()
        await vault.async_put(
            secret_ref="secret-quarantine",
            binding_id="module-a",
            generation=4,
            password=0x12345678,
            address=0xAABBCCDD,
        )
        record = await vault.async_quarantine(
            secret_ref="secret-quarantine",
            reader_id="reader-a",
            managed_device_id="panel-a",
            owner_incarnation_id="incarnation-a",
            module_binding_id="module-a",
            generation=4,
            cleanup=["delete_all", "reset_security", "delete_all", "ignored"],
        )
        self.assertEqual(["delete_all", "reset_security"], record["cleanup"])
        self.assertEqual([], vault.quarantined_for_owner(
            managed_device_id="panel-a", owner_incarnation_id="incarnation-b"
        ))
        matching = vault.quarantined_for_owner(
            managed_device_id="panel-a", owner_incarnation_id="incarnation-a"
        )
        self.assertEqual(1, len(matching))
        self.assertEqual([{
            "secret_ref": "secret-quarantine",
            "binding_id": "module-a",
            "generation": 4,
        }], vault.quarantined_recovery_entry_metadata())

        progress = await vault.async_record_quarantine_attempt(
            secret_ref="secret-quarantine",
            managed_device_id="panel-a",
            owner_incarnation_id="incarnation-a",
            status="deferred",
            failure_reason="fingerprint_reader_offline",
        )
        self.assertEqual("deferred", progress["status"])
        self.assertEqual(1, progress["attempt_count"])
        with self.assertRaises(self.protection.FingerprintVaultError):
            await vault.async_complete_quarantine(
                secret_ref="secret-quarantine",
                managed_device_id="panel-a",
                owner_incarnation_id="incarnation-b",
                security_reset=True,
            )

        exported = await vault.async_export_recovery_ciphertext()
        self.assertIn("secret-quarantine", exported["quarantine"])
        self.assertNotIn("12345678", str(exported))

        expires_at = datetime.fromisoformat(record["expires_at"])
        expired = await vault.async_expire_quarantine(
            now=expires_at + timedelta(seconds=1)
        )
        self.assertEqual("incarnation-a", expired[0]["owner_incarnation_id"])
        # The module was never reset, so this is still its only password.
        secret = await vault.async_get(
            secret_ref="secret-quarantine", binding_id="module-a", generation=4
        )
        self.assertEqual(0x12345678, secret.password)
        kept = vault.quarantined_for_owner(
            managed_device_id="panel-a", owner_incarnation_id="incarnation-a"
        )[0]
        self.assertEqual(("retained", []), (kept["status"], kept["cleanup"]))
        self.assertEqual([], await vault.async_expire_quarantine(
            now=expires_at + timedelta(days=30)
        ))

    async def test_completed_quarantine_erases_exact_secret(self):
        hass = object()
        vault = self.protection.FingerprintModuleVault(hass)
        await vault.async_load()
        await vault.async_put(
            secret_ref="secret-complete",
            binding_id="module-complete",
            generation=2,
            password=0x1234,
            address=0xFFFFFFFF,
        )
        await vault.async_quarantine(
            secret_ref="secret-complete",
            reader_id="reader-complete",
            managed_device_id="panel-complete",
            owner_incarnation_id="incarnation-complete",
            module_binding_id="module-complete",
            generation=2,
            cleanup=["delete_all", "reset_security"],
        )

        await vault.async_complete_quarantine(
            secret_ref="secret-complete",
            managed_device_id="panel-complete",
            owner_incarnation_id="incarnation-complete",
            security_reset=True,
        )

        self.assertEqual([], vault.quarantined_for_owner(
            managed_device_id="panel-complete",
            owner_incarnation_id="incarnation-complete",
        ))
        with self.assertRaises(self.protection.FingerprintVaultError):
            await vault.async_get(
                secret_ref="secret-complete",
                binding_id="module-complete",
                generation=2,
            )

    async def test_encrypted_recovery_package_round_trips_and_rejects_wrong_passphrase(self):
        hass = object()
        vault = self.protection.FingerprintModuleVault(hass)
        await vault.async_load()
        await vault.async_put(
            secret_ref="secret-package", binding_id="module-package", generation=4,
            password=0x12345678, address=0xAABBCCDD,
        )

        package = await vault.async_export_recovery_package(
            "a sufficiently long recovery passphrase"
        )
        key_payload, vault_payload = vault.decode_recovery_package(
            package, "a sufficiently long recovery passphrase"
        )

        self.assertNotIn("12345678", str(package))
        self.assertEqual(1, key_payload["version"])
        self.assertIn("secret-package", vault_payload["entries"])
        with self.assertRaisesRegex(
            self.protection.FingerprintVaultError,
            "fingerprint_recovery_package_decrypt_failed",
        ):
            vault.decode_recovery_package(package, "the wrong passphrase")
        wrong_cipher = copy.deepcopy(package)
        wrong_cipher["cipher"] = "AES-128-GCM"
        with self.assertRaisesRegex(
            self.protection.FingerprintVaultError,
            "fingerprint_recovery_package_invalid",
        ):
            vault.decode_recovery_package(
                wrong_cipher, "a sufficiently long recovery passphrase"
            )

    async def test_external_recovery_restores_only_exact_allowed_missing_entry(self):
        source_hass = object()
        _FakeStore.records.pop((id(source_hass), self.protection.VAULT_KEY_STORE_KEY), None)
        _FakeStore.records.pop((id(source_hass), self.protection.VAULT_STORE_KEY), None)
        source = self.protection.FingerprintModuleVault(source_hass)
        await source.async_load()
        await source.async_put(
            secret_ref="secret-allowed", binding_id="binding-allowed", generation=2,
            password=0x01020304, address=0xFFFFFFFF,
        )
        await source.async_put(
            secret_ref="secret-retired", binding_id="binding-retired", generation=9,
            password=0xAABBCCDD, address=0x11223344,
        )
        key_payload = _FakeStore.records[
            (id(source_hass), self.protection.VAULT_KEY_STORE_KEY)
        ]
        vault_payload = _FakeStore.records[
            (id(source_hass), self.protection.VAULT_STORE_KEY)
        ]
        wrong_version = copy.deepcopy(key_payload)
        wrong_version["version"] = 999
        with self.assertRaisesRegex(
            self.protection.FingerprintVaultError,
            "fingerprint_vault_recovery_invalid",
        ):
            source.preview_external_recovery(
                wrong_version,
                vault_payload,
                allowed_entries={("secret-allowed", "binding-allowed", 2)},
            )

        target_hass = object()
        _FakeStore.records.pop((id(target_hass), self.protection.VAULT_KEY_STORE_KEY), None)
        _FakeStore.records.pop((id(target_hass), self.protection.VAULT_STORE_KEY), None)
        target = self.protection.FingerprintModuleVault(target_hass)
        await target.async_load()
        result = await target.async_apply_external_recovery(
            key_payload,
            vault_payload,
            allowed_entries={("secret-allowed", "binding-allowed", 2)},
        )

        self.assertEqual(1, result["matched_entries"])
        self.assertEqual(1, result["ignored_entries"])
        recovered = await target.async_get(
            secret_ref="secret-allowed", binding_id="binding-allowed", generation=2
        )
        self.assertEqual(0x01020304, recovered.password)
        with self.assertRaises(self.protection.FingerprintVaultError):
            await target.async_get(
                secret_ref="secret-retired", binding_id="binding-retired", generation=9
            )

    async def test_missing_key_starts_in_restricted_recovery_mode(self):
        hass = object()
        vault = self.protection.FingerprintModuleVault(hass)
        await vault.async_load()
        await vault.async_put(
            secret_ref="secret-degraded", binding_id="binding-degraded", generation=1,
            password=0x01010101, address=0xFFFFFFFF,
        )
        _FakeStore.records.pop(
            (id(hass), self.protection.VAULT_KEY_STORE_KEY), None
        )

        degraded = self.protection.FingerprintModuleVault(hass)
        await degraded.async_load()

        self.assertEqual(
            "fingerprint_vault_key_missing", degraded.recovery_required_reason
        )
        with self.assertRaisesRegex(
            self.protection.FingerprintVaultError, "fingerprint_vault_recovery_required"
        ):
            await degraded.async_get(
                secret_ref="secret-degraded",
                binding_id="binding-degraded",
                generation=1,
            )


class FingerprintModuleDetectionTests(unittest.IsolatedAsyncioTestCase):
    def _manager(self, protection=None):
        storage = types.SimpleNamespace(
            get_credential_identity_registry=lambda: {"identities": []}
        )
        manager = credential_manager_module.CredentialManager(
            types.SimpleNamespace(data={}), storage
        )
        manager._fingerprint_enhanced_runtime_contract = mock.Mock(return_value=(
            {"reader_id": "reader-a", "owner_incarnation_id": "owner-a"},
            dict(protection or {}),
            {"fresh_manifest": True},
        ))
        manager._fingerprint_vault = types.SimpleNamespace(
            async_get=mock.AsyncMock(side_effect=ValueError("missing"))
        )
        return manager

    async def test_factory_empty_detection_is_read_only_and_setup_eligible(self):
        manager = self._manager()
        manager._fingerprint_hardware_operation = mock.AsyncMock(return_value={
            "occupied_slots": [], "capacity": 300, "security_level": 3,
        })

        result = await manager.async_detect_fingerprint_module(
            "managed-a", reader_id="reader-a", owner_incarnation_id="owner-a"
        )

        self.assertEqual("factory_empty", result["classification"])
        self.assertTrue(result["setup_eligible"])
        manager._fingerprint_hardware_operation.assert_awaited_once()
        operation = manager._fingerprint_hardware_operation.await_args.args[1]
        payload = manager._fingerprint_hardware_operation.await_args.args[2]
        self.assertEqual("verify_inventory", operation)
        self.assertEqual("00000000", payload["password"])
        self.assertEqual("ffffffff", payload["module_address"])

    async def test_factory_templates_block_setup_without_erasing(self):
        manager = self._manager()
        manager._fingerprint_hardware_operation = mock.AsyncMock(return_value={
            "occupied_slots": [0, 7], "capacity": 300, "security_level": 3,
        })

        result = await manager.async_detect_fingerprint_module("managed-a")

        self.assertEqual("factory_with_templates", result["classification"])
        self.assertFalse(result["setup_eligible"])
        self.assertEqual(2, result["inventory_count"])
        self.assertEqual("setup_with_templates", result["recommended_action"])

    async def test_factory_templates_matching_registered_inventory_require_reconnect(self):
        digest = credential_manager_module.inventory_digest(
            [0, 7], capacity=300, security_level=3
        )
        manager = self._manager({
            "secret_ref": "secret-a",
            "module_binding_id": "binding-a",
            "generation": 20,
            "last_verified_at": "2026-09-01T00:00:00+00:00",
            "expected_inventory": {"digest": digest},
        })
        manager._fingerprint_vault.async_get = mock.AsyncMock(return_value=
            types.SimpleNamespace(password=0x12345678, address=0xAABBCCDD)
        )

        async def hardware(_device, _operation, payload):
            if payload["password"] != "00000000":
                raise credential_manager_module.FingerprintModuleOperationError(
                    "wrong_password"
                )
            return {
                "occupied_slots": [0, 7], "capacity": 300, "security_level": 3,
            }

        manager._fingerprint_hardware_operation = mock.AsyncMock(side_effect=hardware)

        result = await manager.async_detect_fingerprint_module("managed-a")

        self.assertEqual("factory_with_templates", result["classification"])
        self.assertEqual("reconnect_existing", result["recommended_action"])
        self.assertTrue(result["trusted_inventory_match"])
        self.assertTrue(result["reconnect_eligible"])
        self.assertTrue(result["preserves_generation"])

    async def test_transport_failure_is_not_reported_as_missing_credentials(self):
        manager = self._manager()
        manager._fingerprint_hardware_operation = mock.AsyncMock(side_effect=
            credential_manager_module.FingerprintModuleOperationError("uart_timeout")
        )

        result = await manager.async_detect_fingerprint_module("managed-a")

        self.assertEqual("unreachable", result["classification"])
        self.assertEqual("uart_timeout", result["reason"])

    async def test_unsupported_runtime_returns_safe_classification(self):
        manager = self._manager()
        manager._fingerprint_enhanced_runtime_contract = mock.Mock(
            side_effect=ValueError("fingerprint_module_setup_unsupported")
        )

        result = await manager.async_detect_fingerprint_module("managed-a")

        self.assertEqual("unsupported", result["classification"])
        self.assertFalse(result["setup_eligible"])

    async def test_vaulted_tuple_is_checked_before_factory_profile(self):
        manager = self._manager({
            "secret_ref": "secret-a", "module_binding_id": "binding-a", "generation": 3,
            "expected_inventory": {
                "digest": credential_manager_module.inventory_digest(
                    [4], capacity=300, security_level=3
                )
            },
        })
        manager._fingerprint_vault.async_get = mock.AsyncMock(return_value=
            types.SimpleNamespace(password=0x12345678, address=0xAABBCCDD)
        )
        manager._fingerprint_hardware_operation = mock.AsyncMock(return_value={
            "occupied_slots": [4], "capacity": 300, "security_level": 3,
        })

        result = await manager.async_detect_fingerprint_module("managed-a")

        self.assertEqual("known_protected", result["classification"])
        self.assertFalse(result["reconnect_eligible"])
        payload = manager._fingerprint_hardware_operation.await_args.args[2]
        self.assertEqual("12345678", payload["password"])
        self.assertEqual("aabbccdd", payload["module_address"])

    async def test_known_protected_binding_drift_requires_confirmed_reconnect(self):
        digest = credential_manager_module.inventory_digest(
            [0, 1], capacity=300, security_level=3
        )
        manager = self._manager({
            "secret_ref": "secret-current",
            "module_binding_id": "binding-current",
            "generation": 1,
            "expected_inventory": {"digest": digest, "occupied_slots": [0, 1]},
        })
        bindings = [
            FingerprintBindingConsistencyTests._binding(0),
            FingerprintBindingConsistencyTests._binding(1),
        ]
        manager.storage.get_credential_identity_registry = lambda: {
            "identities": [{
                "credential_type": "fingerprint",
                "enabled": True,
                "revoked": False,
                "bindings": bindings,
            }]
        }
        manager._fingerprint_vault.async_get = mock.AsyncMock(return_value=
            types.SimpleNamespace(password=0x12345678, address=0xAABBCCDD)
        )
        manager._fingerprint_hardware_operation = mock.AsyncMock(return_value={
            "occupied_slots": [0, 1], "capacity": 300, "security_level": 3,
        })

        result = await manager.async_detect_fingerprint_module("managed-a")

        self.assertEqual("known_protected", result["classification"])
        self.assertEqual("reconnect_existing", result["recommended_action"])
        self.assertTrue(result["reconnect_eligible"])
        self.assertEqual("old-binding", bindings[0]["module_binding_id"])

    async def test_existing_bindings_make_factory_setup_a_replacement(self):
        manager = self._manager()
        manager.storage.get_credential_identity_registry = lambda: {
            "identities": [{
                "credential_type": "fingerprint",
                "bindings": [FingerprintBindingConsistencyTests._binding(0)],
            }]
        }
        manager._fingerprint_hardware_operation = mock.AsyncMock(return_value={
            "occupied_slots": [], "capacity": 300, "security_level": 3,
        })

        result = await manager.async_detect_fingerprint_module("managed-a")

        self.assertEqual("factory_empty", result["classification"])
        self.assertEqual("replace", result["recommended_action"])
        self.assertTrue(result["suspends_existing_bindings"])

    async def test_same_binding_recovery_tuple_preserves_enrolled_module(self):
        digest = credential_manager_module.inventory_digest(
            [1, 2, 3], capacity=300, security_level=3
        )
        manager = self._manager({
            "secret_ref": "secret-current",
            "module_binding_id": "binding-a",
            "generation": 3,
            "expected_inventory": {"digest": digest},
            "recovery_candidates": [{
                "stage": "persisted_pair_authenticated",
                "secret_ref": "secret-recovery",
                "binding_id": "binding-a",
                "generation": 3,
            }],
        })

        async def get_secret(*, secret_ref, **_kwargs):
            return types.SimpleNamespace(
                password=0x22222222 if secret_ref == "secret-recovery" else 0x11111111,
                address=0xAABBCCDD,
            )

        async def hardware(_device, operation, payload):
            self.assertEqual("verify_inventory", operation)
            if payload["password"] != "22222222":
                raise credential_manager_module.FingerprintModuleOperationError(
                    "wrong_password"
                )
            return {
                "occupied_slots": [1, 2, 3],
                "capacity": 300,
                "security_level": 3,
            }

        manager._fingerprint_vault.async_get = mock.AsyncMock(side_effect=get_secret)
        manager._fingerprint_hardware_operation = mock.AsyncMock(side_effect=hardware)

        result = await manager.async_detect_fingerprint_module("managed-a")

        self.assertEqual("known_recoverable", result["classification"])
        self.assertTrue(result["recoverable_existing_binding"])
        self.assertTrue(result["preserves_templates"])
        self.assertTrue(result["preserves_generation"])
        self.assertFalse(result["requires_fresh_enrollment"])

    async def test_prior_binding_stage_is_excluded_from_current_generation(self):
        digest = credential_manager_module.inventory_digest(
            [1, 2, 3], capacity=300, security_level=3
        )
        manager = self._manager({
            "secret_ref": "secret-current",
            "module_binding_id": "binding-current",
            "generation": 20,
            "expected_inventory": {"digest": digest},
            "recovery_candidates": [{
                "stage": "persisted_pair_authenticated",
                "secret_ref": "secret-prior-stage",
                "binding_id": "binding-prior-stage",
                "generation": 19,
            }],
        })

        async def get_secret(*, secret_ref, **_kwargs):
            return types.SimpleNamespace(
                password=0x19191919 if secret_ref == "secret-prior-stage" else 0x20202020,
                address=0xAABBCCDD,
            )

        async def hardware(_device, _operation, payload):
            if payload["password"] != "19191919":
                raise credential_manager_module.FingerprintModuleOperationError(
                    "wrong_password"
                )
            return {
                "occupied_slots": [1, 2, 3],
                "capacity": 300,
                "security_level": 3,
            }

        manager._fingerprint_vault.async_get = mock.AsyncMock(side_effect=get_secret)
        manager._fingerprint_hardware_operation = mock.AsyncMock(side_effect=hardware)

        result = await manager.async_detect_fingerprint_module("managed-a")

        self.assertEqual("credentials_required", result["classification"])
        self.assertFalse(result["preserves_generation"])
        requested_refs = {
            call.kwargs.get("secret_ref")
            for call in manager._fingerprint_vault.async_get.await_args_list
        }
        self.assertNotIn("secret-prior-stage", requested_refs)


class FingerprintAutomaticReconciliationTests(unittest.IsolatedAsyncioTestCase):
    class _Storage:
        def __init__(self, reader, protection):
            self.reader = reader
            self.protection = protection
            self.saves = []

        def update_fingerprint_module_protection(self, _managed_id, protection, **_kwargs):
            self.protection = dict(protection)
            self.reader["fingerprint_module_protection"] = self.protection

        def fingerprint_module_protection_for_device(self, _managed_id, **_kwargs):
            return self.reader, self.protection

        @staticmethod
        def _credential_reader_public_payload(reader):
            return dict(reader or {})

        async def save(self, **kwargs):
            self.saves.append(kwargs)

        def suspend_fingerprint_bindings_for_device(self, *_args, **_kwargs):
            raise AssertionError("matching inventory must not suspend bindings")

    def _manager(self):
        inventory = {
            "occupied_slots": [1, 4], "count": 2,
            "capacity": 300, "security_level": 3,
        }
        inventory["digest"] = credential_manager_module.inventory_digest(
            inventory["occupied_slots"], capacity=300, security_level=3
        )
        protection = {
            "enabled": True,
            "state": "verification_unavailable",
            "secret_ref": "secret-a",
            "module_binding_id": "binding-a",
            "generation": 20,
            "expected_inventory": dict(inventory),
            "staged_operation": None,
        }
        reader = {
            "reader_id": "reader-a",
            "owner_incarnation_id": "owner-a",
            "fingerprint_module_protection": protection,
        }
        storage = self._Storage(reader, protection)
        manager = credential_manager_module.CredentialManager(
            types.SimpleNamespace(data={}), storage
        )
        manager._fingerprint_enhanced_runtime_contract = mock.Mock(
            side_effect=lambda *_args, **_kwargs: (reader, storage.protection, {"fresh_manifest": True})
        )
        manager._fingerprint_vault = types.SimpleNamespace(
            async_get=mock.AsyncMock(return_value=types.SimpleNamespace(
                password=0x12345678, address=0xAABBCCDD
            )),
            async_put=mock.AsyncMock(),
            async_delete=mock.AsyncMock(),
        )
        manager._record_fingerprint_runtime_verification = mock.Mock()
        return manager, storage, inventory

    async def test_active_rubise_tuple_becomes_ready_automatically(self):
        manager, storage, inventory = self._manager()
        manager._fingerprint_probe_vaulted_pairs = mock.AsyncMock(return_value={
            **inventory,
            "probed_matches_target": True,
            "probed_password": 0x12345678,
            "probed_address": 0xAABBCCDD,
        })
        manager.async_detect_fingerprint_module = mock.AsyncMock()

        result = await manager.async_reconcile_fingerprint_module(
            "managed-a", automatic=True
        )

        self.assertEqual("ok", result["result"])
        self.assertEqual("ready", result["classification"])
        self.assertEqual("protected_verified", storage.protection["state"])
        self.assertIsNone(storage.protection["staged_operation"])
        manager.async_detect_fingerprint_module.assert_not_awaited()
        manager._fingerprint_vault.async_put.assert_not_awaited()

    async def test_boot_readiness_refreshes_correlated_manifest_before_reconcile(self):
        manager, storage, _inventory = self._manager()
        esphome_manager = types.SimpleNamespace(
            fingerprint_runtime_contract=mock.Mock(return_value={
                "online": True,
                "fresh_manifest": False,
            }),
            async_refresh_fingerprint_runtime=mock.AsyncMock(return_value={
                "online": True,
                "fresh_manifest": True,
            }),
        )
        manager.hass.data = {
            "home_alarm": {"esphome_manager": esphome_manager}
        }
        manager.async_process_fingerprint_cleanup_quarantine = mock.AsyncMock()
        manager.async_reconcile_fingerprint_module = mock.AsyncMock(
            return_value={"result": "ok", "classification": "ready"}
        )

        manager.schedule_fingerprint_module_readiness(
            "managed-a", reconnect=True
        )
        task = manager._fingerprint_reverify_tasks["managed-a"]
        await task
        await asyncio.sleep(0)

        self.assertEqual(2, esphome_manager.async_refresh_fingerprint_runtime.await_count)
        manager.async_reconcile_fingerprint_module.assert_awaited_once()
        manager.async_process_fingerprint_cleanup_quarantine.assert_not_awaited()

    async def test_new_boot_is_queued_while_previous_boot_task_is_running(self):
        manager, _storage, _inventory = self._manager()
        blocker = asyncio.Event()
        manager.hass.data = {
            "home_alarm": {
                "esphome_manager": types.SimpleNamespace(
                    fingerprint_runtime_contract=lambda _managed_id: {
                        "online": True
                    },
                    async_refresh_fingerprint_runtime=mock.AsyncMock(
                        return_value={"online": True, "fresh_manifest": True}
                    ),
                )
            }
        }
        manager.async_process_fingerprint_cleanup_quarantine = mock.AsyncMock()

        async def reconcile(*_args, **_kwargs):
            await blocker.wait()
            return {"result": "ok", "classification": "ready"}

        manager.async_reconcile_fingerprint_module_with_retry = mock.AsyncMock(
            side_effect=reconcile
        )
        manager.schedule_fingerprint_module_readiness("managed-a")
        await asyncio.sleep(0)
        first_task = manager._fingerprint_reverify_tasks["managed-a"]

        manager.schedule_fingerprint_module_readiness(
            "managed-a", reconnect=True
        )
        self.assertIn("managed-a", manager._fingerprint_reverify_pending)

        blocker.set()
        await first_task
        await asyncio.sleep(0)
        self.assertGreaterEqual(
            manager.async_reconcile_fingerprint_module_with_retry.await_count, 2
        )
        followup = manager._fingerprint_reverify_tasks.get("managed-a")
        if followup is not None:
            await followup

    async def test_failed_early_boot_refresh_exhausts_one_episode(self):
        manager, _storage, _inventory = self._manager()
        manager.hass.data = {
            "home_alarm": {
                "esphome_manager": types.SimpleNamespace(
                    fingerprint_runtime_contract=lambda _managed_id: {
                        "online": True
                    },
                    async_refresh_fingerprint_runtime=mock.AsyncMock(
                        side_effect=ValueError(
                            "fingerprint_firmware_status_timeout"
                        )
                    ),
                )
            }
        }

        manager.schedule_fingerprint_module_readiness(
            "managed-a", reconnect=True
        )
        await manager._fingerprint_reverify_tasks["managed-a"]
        await asyncio.sleep(0)

        self.assertIn("managed-a", manager._fingerprint_reverify_attempts)
        self.assertEqual(3, manager.hass.data["home_alarm"]["esphome_manager"].async_refresh_fingerprint_runtime.await_count)
        self.assertEqual("intervention_required", manager.fingerprint_reconnect_diagnostics("managed-a")["state"])

    async def test_factory_templates_never_mutate_automatically(self):
        manager, storage, _inventory = self._manager()
        manager._fingerprint_probe_vaulted_pairs = mock.AsyncMock(return_value=None)
        manager.async_detect_fingerprint_module = mock.AsyncMock(return_value={
            "classification": "factory_with_templates",
            "recommended_action": "reconnect_existing",
            "trusted_inventory_match": True,
            "inventory_count": 2,
            "capacity": 300,
            "inventory_digest": storage.protection["expected_inventory"]["digest"],
            "reason": "fingerprint_factory_module_contains_templates",
        })
        manager.async_provision_fingerprint_module = mock.AsyncMock()

        result = await manager.async_reconcile_fingerprint_module(
            "managed-a", automatic=True
        )

        self.assertEqual("attention_required", result["result"])
        self.assertEqual("factory_reconnect_required", result["classification"])
        self.assertEqual("reconnect_existing", result["recommended_action"])
        manager.async_provision_fingerprint_module.assert_not_awaited()
        manager._fingerprint_vault.async_put.assert_not_awaited()

    async def test_registered_reboots_through_production_action_and_callback(self):
        manager, storage, inventory = self._manager()
        manifest = {"boot_session": "boot-one", "sequence": 1}
        esphome = types.SimpleNamespace(
            fingerprint_runtime_contract=lambda _id: {"manifest": dict(manifest)},
            async_ensure_managed_incoming_service=mock.AsyncMock(return_value=True),
        )
        manager.hass.data = {"home_alarm": {"esphome_manager": esphome}}
        storage.find_managed_esphome_device = lambda _id: {"owner_incarnation_id": "owner-a"}
        manager._fingerprint_release_metadata_for_device = lambda _id: {"security_method": "enhanced_github"}
        del manager._record_fingerprint_runtime_verification
        # Module NVM survives ESP restarts; its authenticated runtime does not.
        module = {"password": "12345678", "address": "aabbccdd", "authenticated": False}
        commands = []

        async def deliver(_id, action, data):
            self.assertEqual("fingerprint_module_control", action)
            self.assertNotIn("_credential_source", data)
            commands.append(dict(data))
            module["authenticated"] = data["password"] == module["password"]
            await manager.async_handle_fingerprint_module_result({
                "managed_device_id": "managed-a", "owner_incarnation_id": "owner-a",
                "operation_id": data["operation_id"], "generation": data["generation"],
                "boot_session": manifest["boot_session"], "manifest_sequence": manifest["sequence"],
                "component_protocol_version": 2, "firmware_protocol_version": 2,
                "result": "ok" if module["authenticated"] else "error",
                "reason": "verified" if module["authenticated"] else "wrong_password",
                "security_state": "protected_ready" if module["authenticated"] else "verification_failed",
                "module_address": module["address"], **inventory,
            })
            return True

        manager._call_panel_service = deliver
        for boot in ("boot-one", "boot-two", "boot-three"):
            manifest["boot_session"] = boot
            module["authenticated"] = False
            result = await manager.async_reconcile_fingerprint_module_with_retry("managed-a")
            self.assertEqual("ok", result["result"])
            self.assertTrue(manager.fingerprint_module_verified_for_manifest("managed-a", manifest))
            self.assertEqual("active_vault", manager.fingerprint_reconnect_diagnostics("managed-a")["last_probe"]["credential_source"])

        self.assertEqual(["verify_inventory"] * 3, [row["operation"] for row in commands])
        manager._fingerprint_vault.async_put.assert_not_awaited()
        diagnostic = manager.fingerprint_reconnect_diagnostics("managed-a")
        self.assertIn("last_protected_success_at", diagnostic)
        self.assertNotIn(module["password"], json.dumps(diagnostic))
        self.assertNotIn(module["address"], json.dumps(diagnostic))
        diagnostic["last_probe"]["result"] = "tampered"
        self.assertEqual("ok", manager.fingerprint_reconnect_diagnostics("managed-a")["last_probe"]["result"])

        # A module that loses its protected NVM must not be trusted merely
        # because factory access exposes the same occupied slots.
        manifest["boot_session"] = "boot-factory"
        module["password"] = "00000000"
        result = await manager.async_reconcile_fingerprint_module_with_retry("managed-a")
        self.assertEqual("attention_required", result["result"])
        self.assertFalse(manager.fingerprint_module_verified_for_manifest("managed-a", manifest))
        self.assertEqual("factory_diagnostic", manager.fingerprint_reconnect_diagnostics("managed-a")["last_probe"]["credential_source"])
        self.assertTrue(all(row["operation"] == "verify_inventory" for row in commands))
        manager._fingerprint_vault.async_put.assert_not_awaited()

    async def test_same_binding_recovery_does_not_rewrite_active_vault(self):
        manager, _storage, inventory = self._manager()
        manager._fingerprint_probe_vaulted_pairs = mock.AsyncMock(return_value={
            **inventory, "probed_matches_target": False,
            "probed_password": 0x87654321, "probed_address": 0xAABBCCDD,
        })
        result = await manager.async_reconcile_fingerprint_module("managed-a")
        self.assertEqual("attention_required", result["result"])
        self.assertEqual("recover", result["recommended_action"])
        manager._fingerprint_vault.async_put.assert_not_awaited()

    async def test_late_result_from_previous_boot_cannot_complete_current_proof(self):
        manager, _storage, _inventory = self._manager()
        manager.hass.data = {"home_alarm": {"esphome_manager": types.SimpleNamespace(
            fingerprint_runtime_contract=lambda _id: {"manifest": {"boot_session": "new-boot"}},
        )}}
        future = asyncio.get_running_loop().create_future()
        manager._fingerprint_operation_waiters["old-operation"] = {
            "future": future, "managed_device_id": "managed-a", "boot_session": "old-boot",
        }
        await manager.async_handle_fingerprint_module_result({
            "managed_device_id": "managed-a", "operation_id": "old-operation",
            "boot_session": "old-boot", "result": "ok",
        })
        self.assertEqual("fingerprint_module_boot_session_mismatch", future.result()["reason"])

    async def test_interrupted_disable_commits_matching_empty_factory_state(self):
        manager, storage, _inventory = self._manager()
        empty_inventory = {
            "occupied_slots": [],
            "count": 0,
            "capacity": 300,
            "security_level": 3,
        }
        empty_inventory["digest"] = credential_manager_module.inventory_digest(
            [], capacity=300, security_level=3
        )
        storage.protection["expected_inventory"] = dict(empty_inventory)
        storage.protection["staged_operation"] = {"operation": "disable"}
        manager._fingerprint_probe_vaulted_pairs = mock.AsyncMock(return_value=None)
        manager.async_detect_fingerprint_module = mock.AsyncMock(return_value={
            "classification": "factory_empty",
            "recommended_action": "setup_new",
            "trusted_inventory_match": False,
            "inventory_count": 0,
            "capacity": 300,
            "inventory_digest": empty_inventory["digest"],
        })

        result = await manager.async_reconcile_fingerprint_module(
            "managed-a", automatic=True
        )

        self.assertEqual("ok", result["result"])
        self.assertEqual("disable_completed", result["classification"])
        self.assertEqual("unprotected", storage.protection["state"])
        self.assertFalse(storage.protection["enabled"])
        self.assertIsNone(storage.protection["staged_operation"])
        manager._fingerprint_vault.async_delete.assert_awaited_once_with("secret-a")

    async def test_reconciliation_retries_without_persisting_intermediate_failures(self):
        manager, _storage, _inventory = self._manager()
        manager.async_reconcile_fingerprint_module = mock.AsyncMock(side_effect=[
            {
                "result": "retryable",
                "classification": "unreachable",
                "reason": "security_tuple_no_response",
            },
            {
                "result": "retryable",
                "classification": "unreachable",
                "reason": "uart_timeout",
            },
            {"result": "ok", "classification": "ready"},
        ])

        with mock.patch.object(
            credential_manager_module.asyncio, "sleep", new=mock.AsyncMock()
        ):
            result = await manager.async_reconcile_fingerprint_module_with_retry(
                "managed-a", automatic=True
            )

        self.assertEqual("ok", result["result"])
        self.assertEqual(
            [False, False, True],
            [
                call.kwargs["persist_transient"]
                for call in manager.async_reconcile_fingerprint_module.await_args_list
            ],
        )

    async def test_read_retry_is_bounded_and_authentication_is_terminal(self):
        manager, _storage, _inventory = self._manager()
        manager._fingerprint_hardware_operation = mock.AsyncMock(side_effect=[
            ValueError("security_tuple_no_response"),
            ValueError("uart_timeout"),
            {"occupied_slots": [1, 4]},
        ])

        with mock.patch.object(
            credential_manager_module.asyncio, "sleep", new=mock.AsyncMock()
        ):
            result = await manager._fingerprint_read_operation_with_retry(
                "managed-a", "verify_inventory", {}
            )

        self.assertEqual([1, 4], result["occupied_slots"])
        self.assertEqual(3, manager._fingerprint_hardware_operation.await_count)

        manager._fingerprint_hardware_operation = mock.AsyncMock(
            side_effect=ValueError("wrong_password")
        )
        with self.assertRaisesRegex(ValueError, "wrong_password"):
            await manager._fingerprint_read_operation_with_retry(
                "managed-a", "verify_inventory", {}
            )
        manager._fingerprint_hardware_operation.assert_awaited_once()

    async def test_detection_retry_does_not_retry_credential_conflicts(self):
        manager, _storage, _inventory = self._manager()
        manager.async_detect_fingerprint_module = mock.AsyncMock(side_effect=[
            {
                "classification": "unreachable",
                "reason": "security_tuple_no_response",
            },
            {"classification": "known_protected", "reason": None},
        ])

        with mock.patch.object(
            credential_manager_module.asyncio, "sleep", new=mock.AsyncMock()
        ):
            result = await manager.async_detect_fingerprint_module_with_retry(
                "managed-a"
            )

        self.assertEqual("known_protected", result["classification"])
        self.assertEqual(2, manager.async_detect_fingerprint_module.await_count)

        manager.async_detect_fingerprint_module = mock.AsyncMock(return_value={
            "classification": "credentials_required",
            "reason": "wrong_password",
        })
        result = await manager.async_detect_fingerprint_module_with_retry("managed-a")
        self.assertEqual("credentials_required", result["classification"])
        manager.async_detect_fingerprint_module.assert_awaited_once()

    async def test_manual_verify_uses_bounded_read_retry(self):
        manager, _storage, inventory = self._manager()
        manager._fingerprint_read_operation_with_retry = mock.AsyncMock(
            return_value=dict(inventory)
        )

        result = await manager.async_verify_fingerprint_module(
            "managed-a", persist=False
        )

        self.assertEqual("reader-a", result["reader_id"])
        manager._fingerprint_read_operation_with_retry.assert_awaited_once()


class FingerprintVaultRecoveryScopeTests(unittest.IsolatedAsyncioTestCase):
    async def test_only_readers_whose_secret_was_restored_require_reverification(self):
        readers = [{
            "reader_id": "reader-a",
            "fingerprint_module_protection": {
                "enabled": True,
                "state": "protected_verified",
                "secret_ref": "secret-a",
            },
        }, {
            "reader_id": "reader-b",
            "fingerprint_module_protection": {
                "enabled": True,
                "state": "protected_verified",
                "secret_ref": "secret-b",
            },
        }]
        storage = types.SimpleNamespace(
            get_credential_identity_registry=lambda: {"readers": readers},
            save=mock.AsyncMock(),
        )
        manager = credential_manager_module.CredentialManager(
            types.SimpleNamespace(data={}), storage
        )
        manager._fingerprint_vault = types.SimpleNamespace(
            async_apply_external_recovery=mock.AsyncMock(return_value={
                "matched_entries": 1,
                "ignored_entries": 0,
                "_restored_refs": ["secret-a"],
            }),
            quarantined_recovery_entry_metadata=lambda: [],
            transaction_snapshot=lambda: {},
            async_restore_transaction_snapshot=mock.AsyncMock(),
        )
        manager.async_invalidate_credential_auth_session = mock.AsyncMock()

        result = await manager.async_apply_fingerprint_vault_material({}, {})

        self.assertNotIn("_restored_refs", result)
        self.assertEqual(
            "verification_unavailable",
            readers[0]["fingerprint_module_protection"]["state"],
        )
        self.assertEqual(
            "protected_verified",
            readers[1]["fingerprint_module_protection"]["state"],
        )
        storage.save.assert_awaited_once()

    async def test_storage_failure_rolls_back_vault_and_reader_metadata(self):
        protection = {
            "enabled": True,
            "state": "protected_verified",
            "secret_ref": "secret-a",
        }
        storage = types.SimpleNamespace(
            get_credential_identity_registry=lambda: {
                "readers": [{"fingerprint_module_protection": protection}]
            },
            save=mock.AsyncMock(side_effect=[RuntimeError("disk failed"), None]),
        )
        manager = credential_manager_module.CredentialManager(
            types.SimpleNamespace(data={}), storage
        )
        vault = types.SimpleNamespace(
            async_apply_external_recovery=mock.AsyncMock(return_value={
                "matched_entries": 1,
                "_restored_refs": ["secret-a"],
            }),
            quarantined_recovery_entry_metadata=lambda: [],
            transaction_snapshot=lambda: {"snapshot": True},
            async_restore_transaction_snapshot=mock.AsyncMock(),
        )
        manager._fingerprint_vault = vault

        with self.assertRaisesRegex(RuntimeError, "disk failed"):
            await manager.async_apply_fingerprint_vault_material({}, {})

        self.assertEqual("protected_verified", protection["state"])
        vault.async_restore_transaction_snapshot.assert_awaited_once_with(
            {"snapshot": True}
        )
        self.assertEqual(2, storage.save.await_count)

    def test_quarantined_cleanup_binding_is_explicitly_recoverable(self):
        storage = types.SimpleNamespace(
            get_credential_identity_registry=lambda: {"readers": []}
        )
        manager = credential_manager_module.CredentialManager(
            types.SimpleNamespace(data={}), storage
        )
        manager._fingerprint_vault = types.SimpleNamespace(
            quarantined_recovery_entry_metadata=lambda: [{
                "secret_ref": "secret-q",
                "binding_id": "binding-q",
                "generation": 7,
            }]
        )

        self.assertIn(
            ("secret-q", "binding-q", 7),
            manager._fingerprint_vault_allowed_entries(),
        )


class FingerprintBindingConsistencyTests(unittest.TestCase):
    def _manager(self, bindings):
        registry = {
            "identities": [{
                "credential_type": "fingerprint",
                "enabled": True,
                "revoked": False,
                "bindings": bindings,
            }]
        }
        storage = types.SimpleNamespace(
            get_credential_identity_registry=lambda: registry
        )
        return credential_manager_module.CredentialManager(
            types.SimpleNamespace(data={}), storage
        )

    @staticmethod
    def _binding(slot, binding_id="old-binding", generation=20):
        return {
            "reader_id": "old-reader",
            "managed_device_id": "managed-a",
            "owner_incarnation_id": "owner-a",
            "template_slot": slot,
            "module_binding_id": binding_id,
            "module_generation": generation,
            "enabled": True,
            "verified": True,
            "status": "confirmed",
        }

    def test_active_bindings_from_another_generation_block_ready(self):
        manager = self._manager([self._binding(0), self._binding(1)])
        result = manager.fingerprint_binding_consistency(
            "managed-a",
            {"module_binding_id": "new-binding", "generation": 1},
        )
        self.assertFalse(result["consistent"])
        self.assertEqual(2, result["mismatched_count"])
        self.assertTrue(manager._has_fingerprint_bindings_for_device("managed-a"))

    def test_matching_binding_generation_and_slots_are_consistent(self):
        manager = self._manager([
            self._binding(0, "current-binding", 1),
            self._binding(1, "current-binding", 1),
        ])
        result = manager.fingerprint_binding_consistency(
            "managed-a",
            {
                "module_binding_id": "current-binding",
                "generation": 1,
                "expected_inventory": {"occupied_slots": [0, 1]},
            },
        )
        self.assertTrue(result["consistent"])
        self.assertEqual(0, result["mismatched_count"])

    def test_confirmed_reconnect_restores_one_exact_assignment_group(self):
        bindings = [self._binding(0), self._binding(1)]
        manager = self._manager(bindings)

        restored = manager._restore_exact_fingerprint_bindings_after_reconnect(
            "managed-a",
            {"reader_id": "current-reader", "owner_incarnation_id": "owner-a"},
            binding_id="current-binding",
            generation=1,
            occupied_slots=[0, 1],
        )

        self.assertEqual(2, restored)
        self.assertTrue(all(
            row["reader_id"] == "current-reader"
            and row["module_binding_id"] == "current-binding"
            and row["module_generation"] == 1
            and row["verified"]
            and row["status"] == "confirmed"
            for row in bindings
        ))

    def test_reconnect_does_not_restore_a_partial_assignment_set(self):
        binding = self._binding(0)
        manager = self._manager([binding])
        restored = manager._restore_exact_fingerprint_bindings_after_reconnect(
            "managed-a",
            {"reader_id": "current-reader", "owner_incarnation_id": "owner-a"},
            binding_id="current-binding",
            generation=1,
            occupied_slots=[0, 1],
        )
        self.assertEqual(0, restored)
        self.assertEqual("old-binding", binding["module_binding_id"])

    def test_current_generation_reverification_restores_only_current_bindings(self):
        current = self._binding(0, "current-binding", 7)
        current.update({"verified": False, "status": "needs_attention"})
        old = self._binding(1, "old-binding", 6)
        old.update({"verified": False, "status": "needs_attention"})
        retired = self._binding(2, "current-binding", 7)
        retired.update({"verified": False, "status": "retired"})
        manager = self._manager([current, old, retired])

        restored = manager._confirm_current_fingerprint_bindings(
            "managed-a",
            {"reader_id": "reader-current", "owner_incarnation_id": "owner-a"},
            binding_id="current-binding",
            generation=7,
            occupied_slots=[0, 1, 2],
        )

        self.assertEqual(1, restored)
        self.assertTrue(current["verified"])
        self.assertEqual("confirmed", current["status"])
        self.assertFalse(old["verified"])
        self.assertEqual("retired", retired["status"])

    def test_suspension_never_resurrects_retired_or_disabled_bindings(self):
        active = self._binding(0)
        retired = self._binding(1)
        retired["status"] = "retired"
        disabled = self._binding(2)
        disabled["enabled"] = False
        registry = {"identities": [{
            "credential_type": "fingerprint",
            "bindings": [active, retired, disabled],
        }]}
        storage = types.SimpleNamespace(
            get_credential_identity_registry=lambda: registry
        )

        changed = storage_module.AlarmStorage.suspend_fingerprint_bindings_for_device(
            storage, "managed-a"
        )

        self.assertEqual(1, changed)
        self.assertEqual("needs_attention", active["status"])
        self.assertEqual("retired", retired["status"])
        self.assertTrue(disabled["verified"])


class FingerprintReadinessSchedulingTests(unittest.TestCase):
    def test_permission_restoration_allows_one_new_episode(self):
        method, _manager_ast = _load_esphome_readiness_scheduler()
        calls = []
        contract = {
            "manifest": {"security_method": "enhanced_github"},
            "module_control_available": True, "status_request_available": True,
            "online": True, "ha_action_permission": {"allowed": False},
        }
        manager = types.SimpleNamespace(
            fingerprint_runtime_contract=lambda _id: contract,
            _fingerprint_readiness_attempted={"reader-1"},
            hass=types.SimpleNamespace(data={"home_alarm": {"credential_manager": types.SimpleNamespace(
                schedule_fingerprint_module_readiness=lambda device_id, **kwargs: calls.append((device_id, kwargs)),
            )}}),
        )
        method(manager, {"managed_id": "reader-1"})
        self.assertEqual([], calls)
        contract["ha_action_permission"]["allowed"] = True
        contract["enroll_action_available"] = False
        method(manager, {"managed_id": "reader-1"})
        self.assertEqual([], calls)
        contract["enroll_action_available"] = True
        method(manager, {"managed_id": "reader-1"})
        method(manager, {"managed_id": "reader-1"})
        self.assertEqual([("reader-1", {"reconnect": True})], calls)

    def test_stock_firmware_that_is_back_gets_its_waiting_deletions(self):
        method, _manager_ast = _load_esphome_readiness_scheduler()
        calls = []
        contract = {"manifest": {"security_method": "unprotected_native"}, "online": False}
        manager = types.SimpleNamespace(
            fingerprint_runtime_contract=lambda _id: contract,
            _fingerprint_readiness_attempted=set(),
            hass=types.SimpleNamespace(data={"home_alarm": {"credential_manager": types.SimpleNamespace(
                schedule_pending_fingerprint_slots=calls.append,
            )}}),
        )
        method(manager, {"managed_id": "reader-1"})
        self.assertEqual([], calls)
        contract["online"] = True
        method(manager, {"managed_id": "reader-1"})
        self.assertEqual(["reader-1"], calls)

    def test_setup_and_reconnect_each_have_one_automatic_attempt(self):
        method, _manager_ast = _load_esphome_readiness_scheduler()
        calls = []
        credential_manager = types.SimpleNamespace(
            schedule_fingerprint_module_readiness=lambda managed_id, reconnect=False: calls.append(
                (managed_id, reconnect)
            )
        )
        manager = types.SimpleNamespace(
            hass=types.SimpleNamespace(
                data={"home_alarm": {"credential_manager": credential_manager}}
            ),
            _fingerprint_readiness_attempted=set(),
            fingerprint_runtime_contract=lambda _managed_id: {
                "manifest": {"security_method": "enhanced_github"},
                "module_control_available": True,
                "online": True,
            },
        )
        device = {
            "managed_id": "reader-1",
            "services": {"outgoing": ["fingerprint_module_control"]},
        }

        method(manager, device)
        method(manager, device)
        method(manager, device, genuine_reconnect=True)
        method(manager, device, genuine_reconnect=True)

        self.assertEqual(calls, [("reader-1", True)])
        manager._fingerprint_readiness_attempted.clear()
        method(manager, device, genuine_reconnect=True)
        self.assertEqual(calls, [("reader-1", True), ("reader-1", True)])

    def test_offline_reader_is_not_scheduled(self):
        method, _manager_ast = _load_esphome_readiness_scheduler()
        calls = []
        credential_manager = types.SimpleNamespace(
            schedule_fingerprint_module_readiness=lambda managed_id, reconnect=False: calls.append(
                (managed_id, reconnect)
            )
        )
        manager = types.SimpleNamespace(
            hass=types.SimpleNamespace(
                data={"home_alarm": {"credential_manager": credential_manager}}
            ),
            _fingerprint_readiness_attempted=set(),
            fingerprint_runtime_contract=lambda _managed_id: {
                "manifest": {"security_method": "enhanced_github"},
                "module_control_available": True,
                "online": False,
                "reason": "fingerprint_reader_offline",
            },
        )
        method(manager, {"managed_id": "reader-offline"})
        self.assertEqual([], calls)

    def test_teardown_resets_both_attempt_budgets(self):
        _method, manager_ast = _load_esphome_readiness_scheduler()
        teardown = next(
            node for node in manager_ast.body
            if isinstance(node, ast.AsyncFunctionDef)
            and node.name == "_async_teardown_locked"
        )
        teardown_source = ast.unparse(teardown)
        self.assertIn("self._fingerprint_readiness_attempted.clear()", teardown_source)
        self.assertNotIn("_fingerprint_reconnect_attempted", teardown_source)

    def test_boot_change_forces_read_only_vault_reverification(self):
        esphome_source = (ROOT / "esphome_manager.py").read_text(encoding="utf-8")
        manager_source = (ROOT / "credential_manager.py").read_text(encoding="utf-8")
        self.assertIn("fingerprint_boot_changed = bool(", esphome_source)
        self.assertIn(
            "genuine_reconnect=(genuine_reconnect or fingerprint_boot_changed)",
            esphome_source,
        )
        self.assertIn(
            "self._fingerprint_reverify_attempts.pop(managed_device_id, None)",
            manager_source,
        )

    def test_manifest_sequence_does_not_reopen_readiness_identity(self):
        source = (ROOT / "esphome_manager.py").read_text(encoding="utf-8")
        self.assertIn("security_identity_fields = (", source)
        self.assertNotIn(
            'if runtime.get("fingerprint_firmware") != manifest:', source
        )

    def test_no_timer_reopens_an_exhausted_security_episode(self):
        source = (ROOT / "esphome_manager.py").read_text(encoding="utf-8")
        self.assertNotIn("release_retry_gate", source)
        self.assertNotIn("_fingerprint_readiness_retry_handles", source)

    def test_match_challenge_starts_after_hardware_lane_is_acquired(self):
        source = (ROOT / "credential_manager.py").read_text(encoding="utf-8")
        handler = source[source.index("    async def _handle_fingerprint_auth("):]
        handler = handler[:handler.index("\n    async def ", 20)]
        lock_index = handler.index("async with hardware_lock:")
        issue_index = handler.index("self._pending_fingerprint_matches.issue(")
        verify_index = handler.index("self._fingerprint_hardware_operation_locked(")
        self.assertLess(lock_index, issue_index)
        self.assertLess(issue_index, verify_index)
        self.assertIn("if transient_rejection:", handler)
        transient = handler[handler.index("if transient_rejection:"):]
        transient = transient[:transient.index("if isinstance(exc, FingerprintVaultError):")]
        self.assertNotIn("suspend_fingerprint_bindings_for_device", transient)

    def test_runtime_proof_lasts_for_the_same_boot_but_not_the_next_boot(self):
        storage = types.SimpleNamespace(
            fingerprint_module_protection_for_device=lambda _managed_id: (
                {"reader_id": "reader-1"},
                {"generation": 7},
            )
        )
        manager = credential_manager_module.CredentialManager(
            types.SimpleNamespace(data={}), storage
        )
        manager._fingerprint_verified_runtime["device-1"] = {
            "boot_session": "boot-a",
            "manifest_sequence": 3,
            "generation": 7,
            "verified_at": datetime.now(timezone.utc) - timedelta(days=1),
        }

        self.assertTrue(manager.fingerprint_module_verified_for_manifest(
            "device-1", {"boot_session": "boot-a", "sequence": 100}
        ))
        self.assertFalse(manager.fingerprint_module_verified_for_manifest(
            "device-1", {"boot_session": "boot-b", "sequence": 1}
        ))


class FingerprintRuntimeContractTests(unittest.TestCase):
    def _manager(self, manifest, *, expected_method="enhanced_github", age_seconds=0):
        if manifest.get("security_method") in {"enhanced_github", "enhanced_local_copy"}:
            from fingerprint_component_release import (
                FINGERPRINT_COMPONENT_PROTOCOL_VERSION,
                FINGERPRINT_COMPONENT_RELEASE_COMMIT,
                FINGERPRINT_COMPONENT_RELEASE_TAG,
                FINGERPRINT_COMPONENT_VERSION,
                FINGERPRINT_GENERATED_CONTRACT_REVISION,
            )
            manifest = {
                "component_version": FINGERPRINT_COMPONENT_VERSION,
                "component_protocol_version": FINGERPRINT_COMPONENT_PROTOCOL_VERSION,
                "release_tag": FINGERPRINT_COMPONENT_RELEASE_TAG,
                "release_commit": FINGERPRINT_COMPONENT_RELEASE_COMMIT,
                "contract_revision": FINGERPRINT_GENERATED_CONTRACT_REVISION,
                **manifest,
            }
        device = {
            "enabled": True,
            "esphome_node_name": "reader_node",
            "capabilities": {
                "expected_fingerprint_security_method": expected_method,
                "expected_fingerprint_native_stage": 2,
            },
        }
        return types.SimpleNamespace(
            hass=types.SimpleNamespace(services=types.SimpleNamespace(
                has_service=lambda domain, service: domain == "home_alarm"
                and service == "reader_node_fingerprint_module_result"
            )),
            _registered_services={"reader_node_fingerprint_module_result"},
            storage=types.SimpleNamespace(
                find_managed_esphome_device=lambda _managed_id: device,
                fingerprint_module_protection_for_device=lambda _managed_id: (
                    {"reader_id": "reader-binding"},
                    {"enabled": True, "state": "protected_verified"},
                ),
            ),
            _reader_runtime={
                "reader-1": {
                    "last_activity_at": (
                        datetime.now(timezone.utc) - timedelta(seconds=age_seconds)
                    ).isoformat(),
                    "fingerprint_firmware": manifest,
                }
            },
            _fingerprint_ha_action_permission=lambda _device: {
                "allowed": True,
                "status": "enabled",
                "entry_state": "loaded",
            },
            managed_device_service_available=lambda _managed_id, key: key in {
                "fingerprint_enroll",
                "fingerprint_module_control",
                "fingerprint_status_request",
            },
        )

    def test_live_method_mismatch_fails_closed(self):
        method = _load_esphome_runtime_contract()
        manager = self._manager({
            "valid": True,
            "security_method": "unprotected_native",
            "native_stage": 1,
            "grow_status": "ready",
            "operations": ["enroll"],
        })
        result = method(manager, "reader-1")
        self.assertFalse(result["ready"])
        self.assertEqual(result["reason"], "fingerprint_firmware_method_mismatch")

    def test_correlated_manifest_freshness_survives_contract_lookup(self):
        method = _load_esphome_runtime_contract()
        manager = self._manager({
            "valid": True,
            "security_method": "enhanced_github",
            "native_stage": 1,
            "grow_status": "ready",
            "boot_session": "boot-1",
            "observed_at": datetime.now(timezone.utc).isoformat(),
            "operations": [
                "enroll", "delete", "inventory", "module_control", "runtime_verify"
            ],
            "inventory_capability": "full",
        })
        manager._reader_runtime["reader-1"]["status_request_state"] = "received"
        manager.hass.data = {
            "home_alarm": {
                "credential_manager": types.SimpleNamespace(
                    fingerprint_module_verified_for_manifest=lambda *_args: True
                )
            }
        }

        result = method(manager, "reader-1")

        self.assertTrue(result["fresh_manifest"])
        self.assertTrue(result["manifest_fresh"])

    def test_verified_hardware_is_not_ready_with_cross_generation_bindings(self):
        method = _load_esphome_runtime_contract()
        manager = self._manager({
            "valid": True,
            "security_method": "enhanced_github",
            "native_stage": 1,
            "grow_status": "ready",
            "boot_session": "boot-1",
            "observed_at": datetime.now(timezone.utc).isoformat(),
            "operations": [
                "enroll", "delete", "inventory", "module_control", "runtime_verify"
            ],
            "inventory_capability": "full",
        })
        manager.hass.data = {
            "home_alarm": {
                "credential_manager": types.SimpleNamespace(
                    fingerprint_module_verified_for_manifest=lambda *_args: True,
                    fingerprint_binding_consistency=lambda *_args: {
                        "consistent": False,
                        "active_count": 2,
                        "mismatched_count": 2,
                    },
                )
            }
        }

        result = method(manager, "reader-1")

        self.assertFalse(result["ready"])
        self.assertEqual(
            "fingerprint_binding_generation_mismatch", result["reason"]
        )
        self.assertEqual(2, result["binding_consistency"]["mismatched_count"])

    def test_native_stage_two_does_not_require_enhanced_control(self):
        method = _load_esphome_runtime_contract()
        manager = self._manager({
            "valid": True,
            "security_method": "native_two_flash",
            "native_stage": 2,
            "grow_status": "ready",
            "operations": ["enroll", "delete", "inventory"],
        }, expected_method="native_two_flash")
        result = method(manager, "reader-1")
        self.assertTrue(result["ready"], result)

    def test_enhanced_requires_authenticated_current_boot(self):
        method = _load_esphome_runtime_contract()
        manager = self._manager({
            "valid": True,
            "security_method": "enhanced_github",
            "native_stage": 1,
            "grow_status": "ready",
            "boot_session": "boot-1",
            "operations": ["enroll", "delete", "module_control"],
        })
        manager.hass.data = {
            "home_alarm": {
                "credential_manager": types.SimpleNamespace(
                    fingerprint_module_verified_for_manifest=lambda *_args: False
                )
            }
        }

        result = method(manager, "reader-1")

        self.assertFalse(result["ready"])
        self.assertTrue(result["firmware_ready"])
        self.assertEqual("fingerprint_module_verification_required", result["reason"])

        manager.hass.data["home_alarm"]["credential_manager"] = types.SimpleNamespace(
            fingerprint_module_verified_for_manifest=lambda *_args: True
        )
        self.assertTrue(method(manager, "reader-1")["ready"])

    def test_ready_contract_suppresses_stale_persisted_failure_projection(self):
        method = _load_esphome_runtime_contract()
        manager = self._manager({
            "valid": True,
            "security_method": "enhanced_github",
            "native_stage": 1,
            "grow_status": "ready",
            "boot_session": "boot-1",
            "operations": [
                "enroll", "delete", "inventory", "module_control", "runtime_verify"
            ],
        })
        manager.storage.fingerprint_module_protection_for_device = lambda _managed_id: (
            {"reader_id": "reader-binding"},
            {
                "enabled": True,
                "state": "protected_verified",
                "failure_reason": "fingerprint_module_verification_timeout",
                "provisioning_state": "protected_ready",
                "last_verified_at": "2026-09-03T00:00:00+00:00",
                "expected_inventory": {
                    "count": 1,
                    "capacity": 300,
                    "digest": "inventory-digest",
                },
                "last_reconciliation": {
                    "classification": "factory_with_trusted_inventory",
                    "recommended_action": "reconnect_existing",
                    "automatic": False,
                    "reason": "wrong_password",
                },
            },
        )
        manager.hass.data = {
            "home_alarm": {
                "credential_manager": types.SimpleNamespace(
                    fingerprint_module_verified_for_manifest=lambda *_args: True
                )
            }
        }

        result = method(manager, "reader-1")

        self.assertTrue(result["ready"])
        self.assertIsNone(result["protection_failure_reason"])
        self.assertEqual("ready", result["last_reconciliation"]["classification"])
        self.assertEqual("none", result["last_reconciliation"]["recommended_action"])
        self.assertIsNone(result["last_reconciliation"]["reason"])
        self.assertEqual(1, result["last_reconciliation"]["inventory"]["count"])

    def test_stale_manifest_observation_is_offline(self):
        method = _load_esphome_runtime_contract()
        manager = self._manager({
            "valid": True,
            "security_method": "enhanced_github",
            "native_stage": 1,
            "grow_status": "ready",
            "operations": ["enroll", "module_control"],
        }, age_seconds=601)
        manager.managed_device_service_available = lambda _id, key: key in {
            "fingerprint_enroll", "fingerprint_module_control",
        }
        result = method(manager, "reader-1")
        self.assertFalse(result["ready"])
        self.assertEqual(result["reason"], "fingerprint_reader_offline")

    def test_manifest_from_previous_reader_incarnation_is_rejected(self):
        method = _load_esphome_runtime_contract()
        manager = self._manager({
            "valid": True,
            "security_method": "enhanced_github",
            "native_stage": 1,
            "grow_status": "ready",
            "operations": ["enroll", "module_control"],
            "owner_incarnation_id": "retired-incarnation",
        })
        device = manager.storage.find_managed_esphome_device("reader-1")
        device["owner_incarnation_id"] = "current-incarnation"
        result = method(manager, "reader-1")
        self.assertFalse(result["ready"])
        self.assertEqual(result["reason"], "fingerprint_firmware_manifest_stale")

    def test_factory_authenticated_grow_requires_provisioning_not_uart_repair(self):
        method = _load_esphome_runtime_contract()
        manager = self._manager({
            "valid": True,
            "security_method": "enhanced_github",
            "native_stage": 1,
            "grow_status": "not_ready",
            "failure_reason": "factory_authenticated",
            "security_state": "factory_default_ready",
            "operations": ["enroll", "module_control"],
        })
        manager.storage.fingerprint_module_protection_for_device = lambda _managed_id: (
            {"reader_id": "reader-binding"},
            {"enabled": True, "state": "provisioning_required"},
        )
        result = method(manager, "reader-1")
        self.assertFalse(result["ready"])
        self.assertEqual("ready", result["grow_status"])
        self.assertEqual(
            "fingerprint_module_provisioning_required", result["reason"]
        )

    def test_enhanced_grow_ready_is_still_blocked_until_protection_verified(self):
        method = _load_esphome_runtime_contract()
        manager = self._manager({
            "valid": True,
            "security_method": "enhanced_github",
            "native_stage": 1,
            "grow_status": "ready",
            "failure_reason": "factory_authenticated",
            "operations": ["enroll", "module_control"],
        })
        manager.storage.fingerprint_module_protection_for_device = lambda _managed_id: (
            {"reader_id": "reader-binding"},
            {"enabled": True, "state": "provisioning_required"},
        )
        result = method(manager, "reader-1")
        self.assertFalse(result["ready"])
        self.assertEqual(
            "fingerprint_module_provisioning_required", result["reason"]
        )

    def test_runtime_contract_preserves_safe_module_failure_diagnostics(self):
        method = _load_esphome_runtime_contract()
        manager = self._manager({
            "valid": True,
            "security_method": "enhanced_github",
            "native_stage": 1,
            "grow_status": "not_ready",
            "failure_reason": "security_tuple_no_response",
            "operations": ["enroll", "module_control"],
        })
        manager.storage.fingerprint_module_protection_for_device = lambda _managed_id: (
            {"reader_id": "reader-binding"},
            {
                "enabled": True,
                "state": "verification_unavailable",
                "failure_reason": "fingerprint_module_verification_timeout",
                "provisioning_state": "address_write_pending",
            },
        )
        result = method(manager, "reader-1")
        self.assertFalse(result["ready"])
        self.assertEqual(
            "fingerprint_module_verification_timeout",
            result["protection_failure_reason"],
        )
        self.assertEqual("address_write_pending", result["provisioning_state"])


class FingerprintManifestHandshakeTests(unittest.IsolatedAsyncioTestCase):
    def test_ha_action_permission_uses_entry_option_and_ha_default(self):
        method = _load_esphome_method("_fingerprint_ha_action_permission")
        config_entry = types.SimpleNamespace(
            entry_id="entry-1", domain="esphome", state=types.SimpleNamespace(value="loaded"),
            options={},
        )
        registry = types.SimpleNamespace(
            async_get=lambda _device_id: types.SimpleNamespace(config_entries={"entry-1"})
        )
        dr_module = types.ModuleType("homeassistant.helpers.device_registry")
        dr_module.async_get = lambda _hass: registry
        const_module = types.ModuleType("homeassistant.components.esphome.const")
        const_module.CONF_ALLOW_SERVICE_CALLS = "allow_service_calls"
        const_module.DEFAULT_ALLOW_SERVICE_CALLS = True
        modules = {
            "homeassistant.components": types.ModuleType("homeassistant.components"),
            "homeassistant.components.esphome": types.ModuleType("homeassistant.components.esphome"),
            "homeassistant.components.esphome.const": const_module,
            "homeassistant.helpers.device_registry": dr_module,
        }
        manager = types.SimpleNamespace(
            hass=types.SimpleNamespace(
                config_entries=types.SimpleNamespace(
                    async_get_entry=lambda _entry_id: config_entry
                )
            )
        )
        manager._esphome_ha_action_permission = types.MethodType(
            _load_esphome_method("_esphome_ha_action_permission"), manager
        )
        with mock.patch.dict(sys.modules, modules):
            result = method(manager, {"ha_device_id": "device-1"})
            self.assertTrue(result["allowed"])
            config_entry.options = {"allow_service_calls": False}
            result = method(manager, {"ha_device_id": "device-1"})
            self.assertFalse(result["allowed"])

    async def test_correlated_refresh_is_coalesced_and_waits_for_manifest(self):
        method = _load_esphome_method("async_refresh_fingerprint_runtime")
        calls = []
        manager = types.SimpleNamespace(
            storage=types.SimpleNamespace(
                find_managed_esphome_device=lambda _managed_id: {
                    "managed_id": "reader-1", "enabled": True,
                }
            ),
            _fingerprint_status_tasks={},
            _fingerprint_manifest_waiters={},
            _reader_runtime={},
            _fingerprint_ha_action_permission=lambda _device: {
                "allowed": True, "status": "enabled", "entry_state": "loaded",
            },
            managed_device_service_available=lambda _managed_id, key: (
                key == "fingerprint_status_request"
            ),
        )

        def contract(_managed_id):
            runtime = manager._reader_runtime.get("reader-1", {})
            return {
                "online": True,
                "ready": runtime.get("status_request_state") == "received",
                "reason": None,
                "manifest": runtime.get("fingerprint_firmware"),
            }

        async def call(_managed_id, _key, data):
            calls.append(data["request_id"])
            waiter_key = next(iter(manager._fingerprint_manifest_waiters))
            request_id, waiter = manager._fingerprint_manifest_waiters[waiter_key]
            manager._reader_runtime["reader-1"]["fingerprint_firmware"] = {
                "request_id": request_id, "boot_session": "boot-a", "sequence": 1,
            }
            waiter.set_result({"request_id": request_id})
            return True

        manager.fingerprint_runtime_contract = contract
        manager.async_call_managed_device_service = call
        first, second = await asyncio.gather(
            method(manager, "reader-1"), method(manager, "reader-1")
        )
        self.assertEqual(1, len(calls))
        self.assertTrue(first["ready"])
        self.assertTrue(second["ready"])

    async def test_disabled_ha_action_permission_fails_before_device_call(self):
        method = _load_esphome_method("async_refresh_fingerprint_runtime")
        calls = []
        manager = types.SimpleNamespace(
            storage=types.SimpleNamespace(
                find_managed_esphome_device=lambda _managed_id: {
                    "managed_id": "reader-1", "enabled": True,
                }
            ),
            _fingerprint_status_tasks={},
            _fingerprint_manifest_waiters={},
            _reader_runtime={},
            _fingerprint_ha_action_permission=lambda _device: {
                "allowed": False, "status": "disabled", "entry_state": "loaded",
            },
            managed_device_service_available=lambda *_args: True,
            async_call_managed_device_service=lambda *_args: calls.append(True),
            fingerprint_runtime_contract=lambda _managed_id: {
                "online": True, "ready": False,
                "reason": "fingerprint_home_assistant_actions_disabled",
            },
        )
        result = await method(manager, "reader-1")
        self.assertEqual("fingerprint_home_assistant_actions_disabled", result["reason"])
        self.assertEqual([], calls)

    async def test_unknown_ha_action_permission_fails_closed(self):
        method = _load_esphome_method("async_refresh_fingerprint_runtime")
        calls = []
        manager = types.SimpleNamespace(
            storage=types.SimpleNamespace(
                find_managed_esphome_device=lambda _managed_id: {
                    "managed_id": "reader-1", "enabled": True,
                }
            ),
            _fingerprint_status_tasks={},
            _fingerprint_manifest_waiters={},
            _reader_runtime={},
            _fingerprint_ha_action_permission=lambda _device: {
                "allowed": None, "status": "unknown", "entry_state": "loaded",
            },
            managed_device_service_available=lambda *_args: True,
            async_call_managed_device_service=lambda *_args: calls.append(True),
            fingerprint_runtime_contract=lambda _managed_id: {
                "online": True, "ready": False,
                "reason": "fingerprint_home_assistant_actions_unknown",
            },
        )
        result = await method(manager, "reader-1")
        self.assertEqual("fingerprint_home_assistant_actions_unknown", result["reason"])
        self.assertEqual([], calls)

    async def test_recent_activity_waits_for_delayed_status_action_registration(self):
        method = _load_esphome_method("async_refresh_fingerprint_runtime")
        now = datetime.now(timezone.utc).isoformat()
        manager = types.SimpleNamespace(
            storage=types.SimpleNamespace(
                find_managed_esphome_device=lambda _managed_id: {
                    "managed_id": "reader-1", "enabled": True,
                }
            ),
            _fingerprint_status_tasks={},
            _fingerprint_manifest_waiters={},
            _reader_runtime={"reader-1": {"last_activity_at": now}},
            _fingerprint_ha_action_permission=lambda _device: {
                "allowed": True, "status": "enabled", "entry_state": "loaded",
            },
            managed_device_service_available=lambda *_args: False,
            fingerprint_runtime_contract=lambda _managed_id: {
                "online": True, "ready": False, "manifest": None,
                "reason": "fingerprint_firmware_manifest_unavailable",
            },
        )
        result = await method(manager, "reader-1")
        self.assertEqual(
            "fingerprint_status_request_registration_pending", result["reason"]
        )
        self.assertEqual(
            "registration_pending",
            manager._reader_runtime["reader-1"]["status_request_state"],
        )

    async def test_fresh_legacy_heartbeat_is_accepted_during_upgrade_grace(self):
        method = _load_esphome_method("async_refresh_fingerprint_runtime")
        now = datetime.now(timezone.utc).isoformat()
        manifest = {"observed_at": now, "valid": True}
        manager = types.SimpleNamespace(
            storage=types.SimpleNamespace(
                find_managed_esphome_device=lambda _managed_id: {
                    "managed_id": "reader-1", "enabled": True,
                }
            ),
            _fingerprint_status_tasks={},
            _fingerprint_manifest_waiters={},
            _reader_runtime={
                "reader-1": {
                    "last_activity_at": now,
                    "fingerprint_firmware": manifest,
                }
            },
            _fingerprint_ha_action_permission=lambda _device: {
                "allowed": True, "status": "enabled", "entry_state": "loaded",
            },
            managed_device_service_available=lambda *_args: False,
            fingerprint_runtime_contract=lambda _managed_id: {
                "online": True, "ready": True, "manifest": manifest,
                "reason": None,
            },
        )
        result = await method(manager, "reader-1")
        self.assertFalse(result.get("ready"))
        self.assertNotEqual(True, result.get("legacy_heartbeat"))
        self.assertEqual(
            "fingerprint_status_request_registration_pending",
            result["reason"],
        )

    async def test_stale_legacy_heartbeat_requires_firmware_update(self):
        method = _load_esphome_method("async_refresh_fingerprint_runtime")
        old = (datetime.now(timezone.utc) - timedelta(seconds=120)).isoformat()
        manifest = {"observed_at": old, "valid": True}
        manager = types.SimpleNamespace(
            storage=types.SimpleNamespace(
                find_managed_esphome_device=lambda _managed_id: {
                    "managed_id": "reader-1", "enabled": True,
                }
            ),
            _fingerprint_status_tasks={},
            _fingerprint_manifest_waiters={},
            _reader_runtime={
                "reader-1": {
                    "last_activity_at": old,
                    "fingerprint_firmware": manifest,
                }
            },
            _fingerprint_ha_action_permission=lambda _device: {
                "allowed": True, "status": "enabled", "entry_state": "loaded",
            },
            managed_device_service_available=lambda *_args: False,
            fingerprint_runtime_contract=lambda _managed_id: {
                "online": False, "ready": False, "manifest": manifest,
                "reason": "fingerprint_reader_offline",
            },
        )
        result = await method(manager, "reader-1")
        self.assertEqual("fingerprint_firmware_update_required", result["reason"])
        self.assertEqual(
            "firmware_update_required",
            manager._reader_runtime["reader-1"]["status_request_state"],
        )

    async def test_timeout_cannot_reuse_previously_ready_manifest(self):
        method = _load_esphome_method("async_refresh_fingerprint_runtime")
        manager = types.SimpleNamespace(
            storage=types.SimpleNamespace(
                find_managed_esphome_device=lambda _managed_id: {
                    "managed_id": "reader-1", "enabled": True,
                }
            ),
            _fingerprint_status_tasks={},
            _fingerprint_manifest_waiters={},
            _reader_runtime={"reader-1": {"fingerprint_firmware": {"valid": True}}},
            _fingerprint_ha_action_permission=lambda _device: {
                "allowed": True, "status": "enabled", "entry_state": "loaded",
            },
            managed_device_service_available=lambda *_args: True,
            async_call_managed_device_service=mock.AsyncMock(return_value=True),
            fingerprint_runtime_contract=lambda _managed_id: {
                "online": True, "ready": True, "manifest": {"valid": True},
                "reason": None,
            },
        )
        result = await method(manager, "reader-1", timeout=0.01)
        self.assertFalse(result["ready"])
        self.assertFalse(result["fresh_manifest"])
        self.assertEqual("fingerprint_firmware_manifest_timeout", result["reason"])


class FingerprintFirmwareStatusViewTests(unittest.IsolatedAsyncioTestCase):
    async def test_endpoint_returns_fresh_ready_contract(self):
        view = _load_fingerprint_status_view()()
        manager = types.SimpleNamespace(
            async_refresh_fingerprint_runtime=mock.AsyncMock(return_value={
                "online": True,
                "ready": True,
                "fresh_manifest": True,
                "reason": None,
            })
        )
        storage = types.SimpleNamespace(
            find_managed_esphome_device=lambda _managed_id: {
                "managed_id": "reader-1", "enabled": True,
                "owner_incarnation_id": "inc-1",
            },
            fingerprint_module_protection_for_reader=lambda _reader_id, _owner: ({
                "reader_id": "binding-1",
                "source_binding": {"device_id": "reader-1"},
            }, {}),
        )
        hass = types.SimpleNamespace(
            storage=storage,
            data={"home_alarm": {"esphome_manager": manager}},
        )

        class Request:
            app = {"hass": hass}

            async def json(self):
                return {
                    "managed_device_id": "reader-1",
                    "reader_id": "binding-1",
                    "owner_incarnation_id": "inc-1",
                }

        response = await view.post(Request())
        self.assertEqual(200, response["status"])
        self.assertEqual("ok", response["result"])
        self.assertTrue(response["runtime"]["fresh_manifest"])
        manager.async_refresh_fingerprint_runtime.assert_awaited_once_with(
            "reader-1", owner_incarnation_id="inc-1"
        )

    async def test_endpoint_preserves_action_permission_remediation(self):
        view = _load_fingerprint_status_view()()
        manager = types.SimpleNamespace(
            async_refresh_fingerprint_runtime=mock.AsyncMock(return_value={
                "online": True,
                "ready": False,
                "reason": "fingerprint_home_assistant_actions_disabled",
            })
        )
        storage = types.SimpleNamespace(
            find_managed_esphome_device=lambda _managed_id: {
                "managed_id": "reader-1", "enabled": True,
                "owner_incarnation_id": "inc-1",
            },
            fingerprint_module_protection_for_reader=lambda _reader_id, _owner: ({
                "reader_id": "binding-1",
                "source_binding": {"device_id": "reader-1"},
            }, {}),
        )
        hass = types.SimpleNamespace(
            storage=storage,
            data={"home_alarm": {"esphome_manager": manager}},
        )

        class Request:
            app = {"hass": hass}

            async def json(self):
                return {
                    "managed_device_id": "reader-1",
                    "reader_id": "binding-1",
                    "owner_incarnation_id": "inc-1",
                }

        response = await view.post(Request())
        self.assertEqual(409, response["status"])
        self.assertEqual("not_ready", response["result"])
        self.assertEqual(
            "fingerprint_home_assistant_actions_disabled",
            response["runtime"]["reason"],
        )


class FingerprintProtectionBuilderTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.builder = load_builder_namespace()

    def _module(self, module_type, *, method=None, legacy=None):
        security = {}
        if method is not None:
            security["fingerprint_module_security_method"] = method
        if legacy is not None:
            security["fingerprint_module_protection_enabled"] = legacy
        module = make_module(
            self.builder, module_type, "Protected Fingerprint Reader",
            config={
                "rc522_enabled": False,
                "fingerprint_enabled": True,
                **security,
                "keypad_enabled": False,
                "display_enabled": False,
                "led_enabled": False,
                "action_buttons_enabled": False,
            },
        )
        return module

    def _generate(self, module_type, *, method=None, legacy=None):
        module = self._module(module_type, method=method, legacy=legacy)
        yaml_text, _secrets, validation = self.builder["_generate_esphome_yaml"](module)
        self.assertTrue(validation["ok"], validation)
        return yaml_text

    def _assert_home_assistant_action_data_are_strings(self, yaml_text):
        """Reject scalar action data that ESPHome cannot template as strings."""
        lines = yaml_text.splitlines()
        for action_index, line in enumerate(lines):
            if line.strip() not in {
                "- homeassistant.action:",
                "- homeassistant.action:",
            }:
                continue
            action_indent = len(line) - len(line.lstrip())
            for data_index in range(action_index + 1, len(lines)):
                data_line = lines[data_index]
                if not data_line.strip():
                    continue
                data_indent = len(data_line) - len(data_line.lstrip())
                if data_indent <= action_indent:
                    break
                if data_line.strip() != "data:":
                    continue
                for value_line in lines[data_index + 1 :]:
                    if not value_line.strip():
                        continue
                    value_indent = len(value_line) - len(value_line.lstrip())
                    if value_indent <= data_indent:
                        break
                    if value_indent != data_indent + 2 or ":" not in value_line:
                        continue
                    key, value = value_line.strip().split(":", 1)
                    value = value.strip()
                    self.assertTrue(
                        value.startswith(("'", '"', "!lambda")),
                        f"{key} must be emitted as a templatable string: {value_line}",
                    )
                break

    def test_alarm_panel_and_reader_emit_runtime_protection_contract(self):
        for module_type in ("alarm_panel", "credential_reader"):
            with self.subTest(module_type=module_type):
                generated = self._generate(module_type, method="enhanced_github")
                self.assertIn("external_components:", generated)
                self.assertIn("      type: git", generated)
                self.assertIn(
                    "      url: https://github.com/Durin-Dragonspire/rubise-esphome-components.git",
                    generated,
                )
                self.assertIn("      ref: fingerprint-grow-v4.0.0", generated)
                self.assertIn("      - fingerprint_grow", generated)
                self.assertIn("    refresh: never", generated)
                self.assertIn("action: fingerprint_module_control", generated)
                self.assertIn("rubise_verify_pending_match", generated)
                self.assertIn("scan_nonce", generated)
                self.assertIn("fingerprint_manifest_version: '2'", generated)
                self.assertIn(
                    "fingerprint_security_method: 'enhanced_github'", generated
                )
                self.assertIn("fingerprint_protocol_version: '2'", generated)
                self.assertIn("fingerprint_contract_revision: '4'", generated)
                self.assertIn(
                    "fingerprint_component_protocol_version: '2'", generated
                )
                self.assertIn("action: fingerprint_status_request", generated)
                self.assertIn("fingerprint_boot_session", generated)
                self.assertIn("fingerprint_manifest_sequence", generated)
                self.assertIn("enrollment_id: string", generated)
                self.assertNotIn("id(fingerprint_enrollment_id)", generated)
                self.assertIn(
                    "enrollment_id: !lambda 'return std::string(enrollment_id);'",
                    generated,
                )
                self.assertIn(
                    "enrollment_id: !lambda 'return enrollment_id;'",
                    generated,
                )
                self.assertIn(
                    "failure_code: !lambda 'return std::to_string(failure_code);'",
                    generated,
                )
                self.assertIn("request_id: !lambda", generated)
                status_request = generated.split(
                    "    - action: fingerprint_status_request", 1
                )[1].split("\n    - action:", 1)[0]
                self.assertIn(
                    "_fingerprint_firmware_status_v2", status_request
                )
                self.assertIn("fingerprint_node:", status_request)
                self.assertIn("fingerprint_device_role:", status_request)
                self.assertIn("fingerprint_builder_module_id:", status_request)
                self.assertIn("fingerprint_component_id:", status_request)
                self.assertEqual(
                    generated.count("_fingerprint_firmware_status_v2"),
                    1,
                    "the v2 manifest must only answer the correlated status request",
                )
                connected = generated.split("  on_client_connected:", 1)[1].split(
                    "  on_client_disconnected:", 1
                )[0]
                self.assertNotIn("homeassistant.action:", connected)
                self.assertNotIn("homeassistant.action:", connected)
                manifest_line = next(
                    line
                    for line in status_request.splitlines()
                    if "fingerprint_manifest_version:" in line
                )
                self.assertEqual(
                    len(manifest_line) - len(manifest_line.lstrip()), 20
                )
                self.assertRegex(
                    generated,
                    r"api\.connected:\n\s+state_subscription_only: true",
                )
                self.assertNotRegex(
                    generated,
                    r"homeassistant\.(?:action|service):\n\s+state_subscription_only:",
                )
                self.assertIn("protocol_version: '2'", generated)
                self.assertIn("component_protocol_version: '2'", generated)
                self.assertNotIn("protocol_version: 2\n", generated)
                self.assertNotIn("module_password:", generated)
                self.assertIn("return std::string(generation);", generated)
                module_result = generated.split(
                    "_fingerprint_module_result", 1
                )[1].split("release_tag:", 1)[0]
                for successful_state in (
                    "factory_authenticated",
                    "password_written",
                    "password_verified",
                    "address_written",
                    "final_pair_verified",
                    "inventory_verified",
                    "protected_ready",
                ):
                    self.assertIn(successful_state, module_result)
                self.assertIn(
                    "boot_session: !lambda 'return id(fingerprint_boot_session);'",
                    module_result,
                )
                self.assertIn(
                    "manifest_sequence: !lambda 'return std::to_string(id(fingerprint_manifest_sequence));'",
                    module_result,
                )
                self.assertIn("finger_id: string", generated)
                self.assertIn("generation: string", generated)
                grow_section = generated.split("fingerprint_grow:", 1)[1].split("\nsensor:", 1)[0]
                self.assertNotIn("\n  password:", grow_section)
                self.assertIn("std::to_string(id(", generated)
                self.assertIn("return std::to_string(id(fingerprint_manifest_sequence));", generated)
                self.assertIn("return std::to_string(finger_id);", generated)
                self.assertIn("return std::to_string(confidence);", generated)
                self.assertIn("return std::to_string(scan_num);", generated)
                self.assertNotIn("confidence: !lambda 'return confidence;'", generated)
                self.assertNotIn("scan: !lambda 'return scan_num;'", generated)
                self.assertNotIn(
                    "fingerprint_manifest_sequence: !lambda 'return id(fingerprint_manifest_sequence);'",
                    generated,
                )
                self.assertIn("ESP32 TX -> fingerprint module RX", generated)
                self.assertIn('rubise_security_state() == "factory_default_ready"', generated)
                self.assertIn("fingerprint_security_state:", generated)

    def test_custom_fingerprint_uart_pins_are_emitted_verbatim(self):
        for tx_pin, rx_pin in (("GPIO32", "GPIO33"), ("GPIO4", "GPIO32")):
            with self.subTest(tx_pin=tx_pin, rx_pin=rx_pin):
                module = self._module("credential_reader", method="enhanced_github")
                module["config"]["fingerprint_uart_tx_gpio"] = tx_pin
                module["config"]["fingerprint_uart_rx_gpio"] = rx_pin
                module["config"]["gpio_assignment_sources"] = {
                    **(module["config"].get("gpio_assignment_sources") or {}),
                    "fingerprint_uart_tx_gpio": "custom",
                    "fingerprint_uart_rx_gpio": "custom",
                }
                yaml_text, _secrets, validation = self.builder["_generate_esphome_yaml"](module)
                self.assertTrue(validation["ok"], validation)
                self.assertIn(f"tx_pin: {tx_pin}", yaml_text)
                self.assertIn(f"rx_pin: {rx_pin}", yaml_text)
                self.assertNotIn("tx_pin: GPIO17", yaml_text)
                self.assertNotIn("rx_pin: GPIO16", yaml_text)

    def test_alarm_panel_without_fingerprint_omits_module_control(self):
        module = make_module(
            self.builder, "alarm_panel", "Keypad Only",
            config={
                "fingerprint_enabled": False,
                "fingerprint_module_security_method": "enhanced_github",
                "keypad_enabled": False,
                "display_enabled": False,
                "led_enabled": False,
                "action_buttons_enabled": False,
            },
        )
        yaml_text, _secrets, validation = self.builder["_generate_esphome_yaml"](module)
        self.assertTrue(validation["ok"], validation)
        self.assertNotIn("id(panel_fingerprint)", yaml_text)
        self.assertNotIn("action: fingerprint_module_control", yaml_text)
        self.assertNotIn("rubise_provision", yaml_text)

    def test_new_fingerprint_yaml_defaults_to_pinned_github_release(self):
        for module_type in ("alarm_panel", "credential_reader"):
            with self.subTest(module_type=module_type):
                generated = self._generate(module_type)
                self.assertIn("external_components:", generated)
                self.assertIn("fingerprint-grow-v4.0.0", generated)
                self.assertIn("action: fingerprint_module_control", generated)
                self.assertIn("fingerprint_grow:", generated)
                self.assertIn("action: fingerprint_enroll", generated)

    def test_legacy_boolean_migrates_without_changing_meaning(self):
        self.assertIn("fingerprint-grow-v4.0.0", self._generate("credential_reader", legacy=True))
        unprotected = self._generate("credential_reader", legacy=False)
        self.assertNotIn("external_components:", unprotected)
        self.assertNotIn("action: fingerprint_module_control", unprotected)

    def test_local_copy_uses_relative_esphome_components_directory(self):
        generated = self._generate("credential_reader", method="enhanced_local_copy")
        self.assertIn("      type: local", generated)
        self.assertIn("      path: components", generated)
        self.assertNotIn("/config/custom_components/home_alarm", generated)

    def test_native_two_flash_reuses_password_and_removes_new_password_in_stage_two(self):
        module = self._module("credential_reader", method="native_two_flash")
        module["config"]["fingerprint_native_password_value"] = "0xA1B2C3D4"
        module["config"]["fingerprint_native_stage"] = 1
        stage_one = "\n".join(self.builder["_fingerprint_native_security_lines"](module["config"]))
        module["config"]["fingerprint_native_stage"] = 2
        stage_two = "\n".join(self.builder["_fingerprint_native_security_lines"](module["config"]))
        self.assertIn("password: 0x00000000", stage_one)
        self.assertIn("new_password: 0xA1B2C3D4", stage_one)
        self.assertIn("password: 0xA1B2C3D4", stage_two)
        self.assertNotIn("new_password:", stage_two)

    def test_inline_native_password_is_never_free_text_or_factory_default(self):
        module = self._module("credential_reader", method="native_two_flash")
        config = module["config"]
        config["credential_mode"] = "inline"
        config["fingerprint_native_stage"] = 2
        lines = self.builder["_fingerprint_native_security_lines"]
        for bad in ("0x1\n  evil: true", "", "password", "4294967296", "0x123456789"):
            with self.subTest(value=bad):
                config["fingerprint_native_password_value"] = bad
                emitted = "\n".join(lines(config))
                self.assertEqual(1, emitted.count("\n") + 1)
                self.assertIn("!secret ", emitted)
                self.assertNotIn("0x00000000", emitted)
        for good in ("0xA1B2C3D4", "0x1F", "4294967295"):
            with self.subTest(value=good):
                config["fingerprint_native_password_value"] = good
                self.assertEqual([f"  password: {good}"], lines(config))
        config["fingerprint_native_password_value"] = "0XA1B2C3D4"
        self.assertEqual(["  password: 0xA1B2C3D4"], lines(config))
        config["fingerprint_native_stage"] = 1
        self.assertEqual(
            ["  password: 0x00000000", "  new_password: 0xA1B2C3D4"],
            lines(config),
        )

    def test_native_stage_two_keeps_builtin_enrollment_action_contract(self):
        for module_type in ("alarm_panel", "credential_reader"):
            with self.subTest(module_type=module_type):
                module = self._module(module_type, method="native_two_flash")
                module["config"]["fingerprint_native_stage"] = 2
                generated, _secrets, validation = self.builder[
                    "_generate_esphome_yaml"
                ](module)
                self.assertTrue(validation["ok"], validation)
                enroll_service = generated.split(
                    "    - action: fingerprint_enroll", 1
                )[1].split("\n    - action:", 1)[0]
                self.assertIn("fingerprint_grow.enroll:", enroll_service)
                self.assertNotIn("enrollment_id: !lambda", enroll_service)
                self.assertNotIn(
                    "failure_code: !lambda 'return std::to_string(failure_code);'",
                    generated,
                )
                self.assertNotIn(
                    "enrollment_id: !lambda 'return enrollment_id;'", generated
                )

    def test_method_manifest_and_runtime_control_matrix(self):
        expectations = {
            "enhanced_github": (1, True),
            "enhanced_local_copy": (1, True),
            "native_two_flash": (2, False),
            "unprotected_native": (1, False),
        }
        for method, (stage, has_runtime_control) in expectations.items():
            with self.subTest(method=method):
                module = self._module("credential_reader", method=method)
                module["config"]["fingerprint_native_stage"] = stage
                generated, _secrets, validation = self.builder[
                    "_generate_esphome_yaml"
                ](module)
                self.assertTrue(validation["ok"], validation)
                self.assertIn(
                    f"fingerprint_security_method: '{method}'", generated
                )
                self.assertIn(
                    f"fingerprint_native_stage: '{stage}'", generated
                )
                self.assertEqual(
                    "action: fingerprint_module_control" in generated,
                    has_runtime_control,
                )
                self.assertIn("fingerprint_manifest_version: '2'", generated)
                self.assertIn("fingerprint_protocol_version: '2'", generated)
                expected_component_protocol = (
                    2 if method in {"enhanced_github", "enhanced_local_copy"}
                    else 0
                )
                self.assertIn(
                    f"fingerprint_component_protocol_version: '{expected_component_protocol}'",
                    generated,
                )
                self.assertIn("action: fingerprint_status_request", generated)
                self.assertNotRegex(
                    generated,
                    r"homeassistant\.(?:action|service):\n\s+state_subscription_only:",
                )
                if method == "native_two_flash" and stage == 1:
                    self.assertNotIn("action: fingerprint_enroll", generated)
                    self.assertNotIn("action: fingerprint_delete", generated)
                    self.assertNotIn("on_finger_scan_matched:", generated)
                    self.assertNotIn("on_enrollment_scan:", generated)
                    self.assertNotIn("on_enrollment_done:", generated)
                    self.assertIn(
                        "fingerprint_enrollment_capability: 'blocked_stage_1'",
                        generated,
                    )
                if not has_runtime_control:
                    # Shared transport health uses the ``rubise_api`` component ID
                    # for every current firmware mode. This assertion protects the
                    # separate Grow module runtime-control contract.
                    self.assertNotIn(".rubise_", generated)

    def test_all_four_modes_emit_only_templatable_home_assistant_action_data(self):
        cases = (
            ("enhanced_github", 1),
            ("enhanced_local_copy", 1),
            ("native_two_flash", 1),
            ("native_two_flash", 2),
            ("unprotected_native", 1),
        )
        for module_type in ("alarm_panel", "credential_reader"):
            for method, stage in cases:
                with self.subTest(
                    module_type=module_type,
                    method=method,
                    stage=stage,
                ):
                    module = self._module(module_type, method=method)
                    module["config"]["fingerprint_native_stage"] = stage
                    generated, _secrets, validation = self.builder[
                        "_generate_esphome_yaml"
                    ](module)
                    self.assertTrue(validation["ok"], validation)
                    self._assert_home_assistant_action_data_are_strings(generated)

    def test_enhanced_component_abi_and_manifest_protocols_are_not_conflated(self):
        github = self._generate("credential_reader", method="enhanced_github")
        local = self._generate("credential_reader", method="enhanced_local_copy")
        four_arg = (
            "rubise_provision(module_password, address, op == \"replace\", op == \"recover\")"
        )
        self.assertIn("      ref: fingerprint-grow-v4.0.0", github)
        self.assertIn("      path: components", local)
        self.assertIn(four_arg, github)
        self.assertIn(four_arg, local)
        self.assertIn("rubise_advance(module_password, address, op == \"replace\", op == \"recover\", std::string(stage))", github)
        self.assertIn("stage: string", github)
        self.assertIn("rubise_security_state()", github)
        self.assertIn("rubise_security_state()", local)
        self.assertNotIn(
            "id(credential_fingerprint_reader).rubise_provision(module_password, address, op == \"replace\");",
            github,
        )
        self.assertNotIn(
            "id(credential_fingerprint_reader).rubise_verify(0U, 0xFFFFFFFFU);",
            github,
        )
        for generated in (github, local):
            self.assertRegex(generated, r"\n\s+protocol_version: '2'\n")
            self.assertRegex(generated, r"\n\s+component_protocol_version: '2'\n")
            self.assertRegex(generated, r"\n\s+firmware_protocol_version: '2'\n")
            self.assertNotIn("component_protocol_version: '1'", generated)

    def test_vendored_component_has_inventory_and_idempotent_reset(self):
        source = (ROOT / "esphome_components" / "fingerprint_grow" / "fingerprint_grow.cpp").read_text(
            encoding="utf-8"
        )
        header = (ROOT / "esphome_components" / "fingerprint_grow" / "fingerprint_grow.h").read_text(
            encoding="utf-8"
        )
        self.assertIn("READ_INDEX_TABLE", source)
        self.assertIn("millis() - this->last_match_ms_ > 5000U", source)
        self.assertIn("probe_security_(0U, 0xFFFFFFFFU)", source)
        self.assertIn("security_tuple_no_response", source)
        self.assertIn("wrong_password", source)
        self.assertIn("malformed_module_response", source)
        self.assertIn("length < 3U || length > MAX_ACK_PACKET_LENGTH", source)
        self.assertIn("expected_checksum != received_checksum", source)
        self.assertIn("data_buffer.resize(payload_size)", source)
        self.assertIn("case BAD_PACKET:", source)
        self.assertIn("bool received_any_byte = false;", source)
        self.assertIn("received_any_byte = true;", source)
        self.assertIn("if (received_any_byte)", source)
        self.assertIn("returned bytes without a valid ACK packet", source)
        self.assertIn("response_address_mismatch && !broadcast_address", source)
        self.assertIn("rubise_address_discovery_active_ && request_command == VERIFY_PASSWORD", source)
        self.assertIn("broadcast_address || discovery_ack", source)
        self.assertIn('this->rubise_last_result_ == "wrong_address"', source)
        self.assertIn("this->rubise_module_address() != address", source)
        self.assertIn("Retrying password probe at the address reported by the module", source)
        self.assertIn("uint8_t response_address[4]", source)
        self.assertIn("this->set_address(response_address_value);", source)
        self.assertIn('this->rubise_last_result_ = "wrong_address";', source)
        self.assertIn("ADDRESS_CODE_INCORRECT = 0x20", header)
        self.assertIn(
            "CallbackManager<void(uint16_t, uint8_t, std::string)> enrollment_failed_callback_",
            header,
        )
        self.assertIn("std::string enrollment_id_{}", header)
        self.assertIn("this->enrollment_id_ = enrollment_id", source)
        self.assertIn("this->enrollment_id_.clear()", source)
        self.assertIn("case ADDRESS_CODE_INCORRECT:", source)
        self.assertIn("request_command == SET_ADDRESS", source)
        self.assertIn("response_address_value == requested_new_address", source)
        self.assertIn("!new_address_ack", source)
        self.assertIn("const uint32_t previous_address", source)
        self.assertIn("this->set_address(previous_address);", source)
        self.assertIn("factory_authenticated", source)
        self.assertIn('this->rubise_last_result_ = "factory_authenticated";', source)
        self.assertIn('this->rubise_security_state_ = "factory_default_ready";', source)
        self.assertIn("password_written", source)
        self.assertIn("password_verified", source)
        self.assertIn("address_written", source)
        self.assertIn("final_pair_verified", source)
        self.assertIn("protected_ready", source)
        self.assertIn("bool FingerprintGrowComponent::rubise_advance", source)
        self.assertIn("inventory_verified", source)
        self.assertNotIn("stop after the first UART silence", source)
        self.assertIn("const uint32_t initial_passwords[] = {0U, password, 0U, password}", source)
        self.assertIn("const uint32_t recovery_passwords[] = {password, password, 0U, 0U}", source)
        self.assertIn("strongest_failure", source)
        self.assertIn('"password_write_pending"', source)
        self.assertIn('"address_write_pending"', source)
        self.assertIn("recovery ? recovery_passwords : initial_passwords", source)
        header = (ROOT / "esphome_components" / "fingerprint_grow" / "fingerprint_grow.h").read_text(
            encoding="utf-8"
        )
        self.assertIn("bool replacement, bool recovery = false", header)
        manager_source = (ROOT / "credential_manager.py").read_text(encoding="utf-8")
        self.assertIn("FINGERPRINT_MODULE_OPERATION_TIMEOUT_SECONDS = 25.0", manager_source)
        esphome_source = (ROOT / "esphome_manager.py").read_text(encoding="utf-8")
        self.assertIn("ESPHOME_FINGERPRINT_DELIVERY_CALL_TIMEOUT_SECONDS = 30.0", esphome_source)
        self.assertIn("async_fingerprint_enrollment_preflight", manager_source)
        self.assertIn("allow_create=False", manager_source)
        self.assertIn("FINGERPRINT_RECONCILIATION_BACKOFF_SECONDS = (0.0, 2.0, 8.0)", manager_source)
        self.assertIn("already_staged", manager_source)
        api_source = (ROOT / "api.py").read_text(encoding="utf-8")
        self.assertIn("fingerprint_module_confirmation_expired", api_source)
        self.assertIn("fingerprint_firmware_contract_changed", api_source)
        self.assertNotIn("configuration_revision_stale", api_source)
        self.assertIn("live_sequence < stored_sequence", api_source)
        self.assertNotIn(
            'action not in {"provision", "recover", "replace", "disable", "verify"}',
            api_source,
        )
        self.assertIn("async_refresh_fingerprint_runtime", api_source)
        self.assertLess(
            api_source.index("await refresh_runtime", api_source.index('if action == "preview"')),
            api_source.index(
                'revision = int(storage.get_panel_sync_state().get("revision") or 0)',
                api_source.index('if action == "preview"'),
            ),
        )
        self.assertIn('runtime.get("status_request_state") == "received"', esphome_source)
        self.assertNotIn("for candidate in reversed(list(operation_cache.values()))", api_source)
        self.assertIn('"restore_credentials_preview"', api_source)
        self.assertIn("async_fingerprint_slot_inventory", api_source)
        self.assertIn("async_delete_unbound_fingerprint_slot", api_source)
        self.assertIn('"reconnect_existing", "setup_with_templates"', api_source)
        self.assertIn("async_reconcile_fingerprint_module", api_source)
        self.assertIn("factory_reconnect=action == \"reconnect_existing\"", api_source)
        self.assertIn("FINGERPRINT_ENROLLMENT_SECONDS = 180", manager_source)
        self.assertIn('str(runtime.get("template_policy") or "") != "adopt"', manager_source)
        self.assertIn('"fingerprint_delete", {"finger_id": str(slot)}', manager_source)
        self.assertIn('and not setup_new', manager_source)
        self.assertIn('"replace", "setup_new"', manager_source)
        manager_ui = (ROOT / "www" / "home_alarm" / "components" / "esphome_manager.js").read_text(
            encoding="utf-8"
        )
        system_ui = (ROOT / "www" / "home_alarm" / "components" / "system.js").read_text(
            encoding="utf-8"
        )
        self.assertIn('action: "detect"', manager_ui)
        self.assertIn('"setup_new"', manager_ui)
        self.assertIn('"setup_with_templates", "reconnect_existing"', manager_ui)
        self.assertIn('fingerprintAdoption', manager_ui)
        self.assertIn('action: "restore_credentials_preview"', manager_ui)
        self.assertIn('@click=${event => this._openFingerprintOperation(device, "replace"', manager_ui)
        self.assertIn('modulePassword: ""', manager_ui)
        self.assertIn("freshDetectionSupersedesStoredFailure", manager_ui)
        self.assertIn('detectionClassification === "known_protected"', manager_ui)
        self.assertIn('home_alarm/system/fingerprint_vault', system_ui)
        self.assertIn('type="password" autocomplete="new-password"', system_ui)
        self.assertIn(
            "if config.get(\"fingerprint_enabled\") and uses_enhanced_fingerprint_component(",
            api_source,
        )
        password_log_lines = [
            line for line in source.splitlines()
            if "ESP_LOG" in line and "password" in line.lower()
        ]
        self.assertTrue(password_log_lines)
        self.assertTrue(all("%" not in line for line in password_log_lines))


class FingerprintLegacyCompatibilityTests(unittest.IsolatedAsyncioTestCase):
    class _ESPHomeManager:
        def __init__(self, *, available=False):
            self.available = available

        def managed_device_service_available(self, _device_id, _key):
            return self.available

    class _Hass:
        def __init__(self, esphome_manager):
            self.data = {
                credential_manager_module.DOMAIN: {
                    "esphome_manager": esphome_manager,
                }
            }

    @staticmethod
    def _store():
        store = storage_module.AlarmStorage(None)
        store.data = __import__("copy").deepcopy(storage_module.DEFAULT_STORAGE)
        store.upsert_credential_reader({
            "reader_id": "legacy_reader",
            "name": "Legacy fingerprint reader",
            "source_type": "esphome",
            "source_binding": {"device_id": "legacy_panel"},
            "capabilities": {"credential_inputs": ["fingerprint"]},
        })
        return store

    async def test_never_protected_legacy_reader_can_enter_unprotected_mode(self):
        store = self._store()
        store.update_fingerprint_module_protection("legacy_panel", {
            "version": 1,
            "desired_method": "enhanced_github",
            "enabled": True,
            "state": "verification_unavailable",
            "module_binding_id": "staged-binding",
            "generation": 1,
            "secret_ref": "staged-secret",
            "failure_reason": "fingerprint_module_control_unavailable",
            "staged_operation": {"operation": "provision"},
        })
        saves = []

        async def save(**kwargs):
            saves.append(kwargs)

        store.save = save
        manager = credential_manager_module.CredentialManager(
            self._Hass(self._ESPHomeManager()), store
        )
        deleted = []

        async def delete(secret_ref):
            deleted.append(secret_ref)

        manager._fingerprint_vault.async_delete = delete

        status = manager.fingerprint_legacy_unprotected_transition_status(
            "legacy_panel"
        )
        self.assertTrue(status["allowed"])
        result = await manager.async_disable_legacy_fingerprint_module_protection(
            "legacy_panel"
        )

        protection = result["fingerprint_module_protection"]
        self.assertFalse(protection["enabled"])
        self.assertEqual("unprotected", protection["state"])
        self.assertNotIn("secret_ref", protection)
        _reader, stored_protection = store.fingerprint_module_protection_for_device(
            "legacy_panel"
        )
        self.assertIsNone(stored_protection["secret_ref"])
        self.assertEqual(2, stored_protection["protocol_version"])
        self.assertEqual(2, stored_protection["component_protocol_version"])
        self.assertEqual(["staged-secret"], deleted)
        self.assertEqual("legacy_fingerprint_module_protection_disabled", saves[0]["change_source"])

    async def test_legacy_transition_rejects_any_verified_binding_evidence(self):
        store = self._store()
        store.update_fingerprint_module_protection("legacy_panel", {
            "version": 1,
            "desired_method": "enhanced_github",
            "enabled": True,
            "state": "verification_unavailable",
            "last_verified_at": "2026-08-16T01:00:00+00:00",
        })
        manager = credential_manager_module.CredentialManager(
            self._Hass(self._ESPHomeManager()), store
        )
        status = manager.fingerprint_legacy_unprotected_transition_status(
            "legacy_panel"
        )
        self.assertFalse(status["allowed"])
        self.assertEqual("fingerprint_module_was_verified", status["reason"])
        with self.assertRaisesRegex(ValueError, "fingerprint_module_was_verified"):
            await manager.async_disable_legacy_fingerprint_module_protection(
                "legacy_panel"
            )

    async def test_legacy_transition_rolls_back_when_storage_save_fails(self):
        store = self._store()
        store.update_fingerprint_module_protection("legacy_panel", {
            "version": 1,
            "desired_method": "enhanced_github",
            "enabled": True,
            "state": "verification_unavailable",
            "module_binding_id": "staged-binding",
            "generation": 1,
            "secret_ref": "staged-secret",
            "failure_reason": "fingerprint_module_control_unavailable",
            "staged_operation": {"operation": "provision"},
        })

        async def save(**_kwargs):
            raise RuntimeError("save failed")

        store.save = save
        manager = credential_manager_module.CredentialManager(
            self._Hass(self._ESPHomeManager()), store
        )
        deleted = []

        async def delete(secret_ref):
            deleted.append(secret_ref)

        manager._fingerprint_vault.async_delete = delete

        with self.assertRaisesRegex(RuntimeError, "save failed"):
            await manager.async_disable_legacy_fingerprint_module_protection(
                "legacy_panel"
            )

        _reader, protection = store.fingerprint_module_protection_for_device(
            "legacy_panel"
        )
        self.assertTrue(protection["enabled"])
        self.assertEqual("verification_unavailable", protection["state"])
        self.assertEqual("staged-secret", protection["secret_ref"])
        self.assertEqual([], deleted)

    def test_uncertain_hardware_timeout_cannot_use_legacy_bypass(self):
        store = self._store()
        store.update_fingerprint_module_protection("legacy_panel", {
            "version": 1,
            "desired_method": "enhanced_github",
            "enabled": True,
            "state": "verification_unavailable",
            "failure_reason": "fingerprint_module_verification_timeout",
            "staged_operation": {"operation": "provision"},
        })
        manager = credential_manager_module.CredentialManager(
            self._Hass(self._ESPHomeManager(available=False)), store
        )
        status = manager.fingerprint_legacy_unprotected_transition_status(
            "legacy_panel"
        )
        self.assertFalse(status["allowed"])
        self.assertEqual("fingerprint_module_hardware_state_uncertain", status["reason"])


class FingerprintReverificationLifecycleTests(unittest.IsolatedAsyncioTestCase):
    class _Hass:
        def __init__(self):
            self.data = {credential_manager_module.DOMAIN: {}}

        def async_create_task(self, coro):
            return asyncio.create_task(coro)

    class _Store:
        def fingerprint_module_protection_for_device(self, _device_id):
            return ({"reader_id": "reader_1"}, {
                "enabled": True,
                "state": "protected_verified",
            })

        def get_credential_runtime(self):
            return {}

    async def test_unexpected_reverification_failure_is_observed(self):
        manager = credential_manager_module.CredentialManager(
            self._Hass(), self._Store()
        )

        async def fail(_device_id, **_kwargs):
            raise RuntimeError("unexpected verification failure")

        manager.async_reconcile_fingerprint_module_with_retry = fail
        with self.assertLogs(credential_manager_module._LOGGER, level="ERROR") as logs:
            manager.schedule_fingerprint_module_reverification("panel_1", force=True)
            await asyncio.sleep(0)
            await asyncio.sleep(0)

        self.assertTrue(any(
            "fingerprint readiness task failed" in message
            for message in logs.output
        ))
        self.assertEqual({}, manager._fingerprint_reverify_tasks)

    async def test_teardown_awaits_reverification_cancellation(self):
        manager = credential_manager_module.CredentialManager(
            self._Hass(), self._Store()
        )
        started = asyncio.Event()
        cancelled = asyncio.Event()

        async def wait_for_cancellation(_device_id, **_kwargs):
            started.set()
            try:
                await asyncio.Event().wait()
            finally:
                await asyncio.sleep(0)
                cancelled.set()

        manager.async_reconcile_fingerprint_module_with_retry = wait_for_cancellation
        manager.schedule_fingerprint_module_reverification("panel_1", force=True)
        await started.wait()

        await manager.async_teardown()

        self.assertTrue(cancelled.is_set())
        self.assertEqual({}, manager._fingerprint_reverify_tasks)


class FingerprintLifecycleIncarnationTests(unittest.TestCase):
    def setUp(self):
        self.store = storage_module.AlarmStorage(None)
        self.store.data = copy.deepcopy(storage_module.DEFAULT_STORAGE)
        self.store.data["users"] = [{
            "id": "user-1",
            "name": "User",
            "role": "user",
            "enabled": True,
            "fingerprints": [],
            "rfid_tags": [],
        }]
        self.user = self.store.data["users"][0]
        self.store.upsert_credential_reader({
            "reader_id": "reader_old",
            "name": "Reader",
            "source_type": "esphome",
            "source_binding": {"device_id": "managed-reader"},
            "owner_incarnation_id": "incarnation-old",
            "capabilities": {"credential_inputs": ["fingerprint"]},
            "fingerprint_module_protection": {
                "enabled": False,
                "state": "unprotected",
                "security_method": "unprotected_native",
            },
        })

    def test_managed_device_lookup_refuses_ambiguous_reader_incarnations(self):
        self.store.upsert_credential_reader({
            "reader_id": "reader_current",
            "name": "Reader replacement",
            "source_type": "esphome",
            "source_binding": {"device_id": "managed-reader"},
            "owner_incarnation_id": "incarnation-current",
            "capabilities": {"credential_inputs": ["fingerprint"]},
            "fingerprint_module_protection": {
                "enabled": False,
                "state": "unprotected",
                "security_method": "unprotected_native",
            },
        })

        reader, protection = self.store.fingerprint_module_protection_for_device(
            "managed-reader"
        )
        self.assertIsNone(reader)
        self.assertIsNone(protection)

        reader, protection = self.store.fingerprint_module_protection_for_device(
            "managed-reader", owner_incarnation_id="incarnation-current"
        )
        self.assertEqual("reader_current", reader["reader_id"])
        self.assertEqual("unprotected_native", protection["security_method"])

    def test_reader_incarnation_and_owner_are_immutable_on_update(self):
        with self.assertRaisesRegex(
            ValueError, "credential_reader_incarnation_immutable"
        ):
            self.store.upsert_credential_reader({
                **self.store.find_credential_reader("reader_old"),
                "owner_incarnation_id": "incarnation-replaced",
            })

        with self.assertRaisesRegex(
            ValueError, "credential_reader_owner_immutable"
        ):
            self.store.upsert_credential_reader({
                **self.store.find_credential_reader("reader_old"),
                "source_binding": {"device_id": "another-managed-reader"},
            })

    def test_managed_esphome_owner_overrides_new_projection_incarnation(self):
        self.store.get_esphome_manager()["devices"]["managed-authoritative"] = {
            "managed_id": "managed-authoritative",
            "role": "credential_reader",
            "enabled": True,
            "owner_incarnation_id": "server-incarnation",
        }

        reader = self.store.upsert_credential_reader({
            "reader_id": "reader-authoritative",
            "name": "Authoritative reader",
            "source_type": "esphome",
            "source_binding": {"device_id": "managed-authoritative"},
            # A client or stale projection cannot establish physical-owner
            # continuity by choosing its own incarnation.
            "owner_incarnation_id": "client-spoofed-incarnation",
            "capabilities": {"credential_inputs": ["fingerprint"]},
            "fingerprint_module_protection": {
                "enabled": False,
                "state": "unprotected",
                "security_method": "unprotected_native",
            },
        })

        self.assertEqual("server-incarnation", reader["owner_incarnation_id"])

    def test_public_projection_contains_exact_reader_reference_and_no_secret(self):
        reader = copy.deepcopy(self.store.find_credential_reader("reader_old"))
        reader["source_binding"].update({
            "ha_device_id": "ha-device-a",
            "node_name": "credential-reader-a",
        })
        reader["fingerprint_module_protection"].update({
            "secret_ref": "never-public",
            "recovery_candidates": [{"password": "never-public"}],
        })

        public = self.store._credential_reader_public_payload(reader)

        self.assertEqual({
            "reader_id": "reader_old",
            "managed_device_id": "managed-reader",
            "owner_incarnation_id": "incarnation-old",
            "ha_device_id": "ha-device-a",
            "node_name": "credential-reader-a",
        }, public["reader_ref"])
        self.assertNotIn("secret_ref", public["fingerprint_module_protection"])
        self.assertNotIn(
            "recovery_candidates", public["fingerprint_module_protection"]
        )

    def test_recovery_candidate_keeps_vault_binding_across_normalization(self):
        normalized = self.store._normalize_fingerprint_module_protection(
            {
                "enabled": True,
                "state": "provisioning",
                "security_method": "enhanced_github",
                "provisioning_state": "password_written",
                "recovery_candidates": [{
                    "stage": "password_written",
                    "secret_ref": "fpsec-recovery",
                    "binding_id": "fpmod-recovery",
                    "generation": 4,
                    "address_verifier": "verifier",
                }],
            },
            capable=True,
        )

        self.assertEqual(
            {
                "stage": "password_written",
                "secret_ref": "fpsec-recovery",
                "binding_id": "fpmod-recovery",
                "generation": 4,
                "address_verifier": "verifier",
                "verified": False,
            },
            normalized["recovery_candidates"][0],
        )

    def test_slot_zero_is_valid_but_a_missing_slot_is_not(self):
        credential = self.store.add_fingerprint_credential(
            self.user,
            "managed-reader",
            0,
            owner_incarnation_id="incarnation-old",
        )
        self.assertEqual(0, credential["finger_id"])
        self.assertEqual(1, self.store.next_free_fingerprint_id("managed-reader"))
        user, matched = self.store.find_user_by_fingerprint(
            "managed-reader",
            0,
            owner_incarnation_id="incarnation-old",
        )
        self.assertEqual("user-1", user["id"])
        self.assertEqual(credential["id"], matched["id"])
        self.assertIsNone(
            self.store._normalize_credential_binding({
                "binding_type": "fingerprint_template",
                "managed_device_id": "managed-reader",
            })
        )

    def test_a_board_without_a_reader_can_be_purged(self):
        result = self.store.purge_esphome_fingerprint_reader_dependencies(
            "relay-board", owner_incarnation_id="incarnation-relay"
        )
        self.assertEqual([], result["reader_ids"])
        self.assertFalse(result["pending_hardware_cleanup"])
        self.assertIsNotNone(self.store.find_credential_reader("reader_old"))

    def test_purge_refuses_the_reader_of_another_owner(self):
        with self.assertRaisesRegex(ValueError, "fingerprint_reader_reference_not_found"):
            self.store.purge_esphome_fingerprint_reader_dependencies(
                "managed-reader", owner_incarnation_id="incarnation-other"
            )
        self.assertIsNotNone(self.store.find_credential_reader("reader_old"))

    def test_purge_retires_slots_and_rediscovery_cannot_relink_them(self):
        old = self.store.add_fingerprint_credential(
            self.user,
            "managed-reader",
            2,
            owner_incarnation_id="incarnation-old",
        )
        result = self.store.purge_esphome_fingerprint_reader_dependencies(
            "managed-reader", owner_incarnation_id="incarnation-old"
        )
        old = next(
            item
            for item in self.store.data["users"][0]["fingerprints"]
            if item["id"] == old["id"]
        )
        self.assertEqual(1, result["retired_legacy_fingerprints"])
        self.assertFalse(old["enabled"])
        self.assertEqual("retired", old["lifecycle_state"])
        self.assertTrue(self.store.is_fingerprint_unique("managed-reader", 2))
        self.assertEqual(
            0,
            self.store.backfill_fingerprint_owner_incarnation(
                "managed-reader", "incarnation-new"
            ),
        )
        user, credential = self.store.find_user_by_fingerprint(
            "managed-reader",
            2,
            owner_incarnation_id="incarnation-new",
        )
        self.assertIsNone(user)
        self.assertIsNone(credential)

        self.store.upsert_credential_reader({
            "reader_id": "reader-new",
            "name": "Reader replacement",
            "source_type": "esphome",
            "source_binding": {"device_id": "managed-reader"},
            "owner_incarnation_id": "incarnation-new",
            "enabled": True,
            "lifecycle_state": "active",
            "capabilities": {"credential_inputs": ["fingerprint"]},
            "fingerprint_module_protection": {
                "enabled": False,
                "state": "unprotected",
                "security_method": "unprotected_native",
            },
        })
        fresh = self.store.add_fingerprint_credential(
            self.user,
            "managed-reader",
            2,
            owner_incarnation_id="incarnation-new",
        )
        self.assertNotEqual(old["id"], fresh["id"])
        user, identity, binding = (
            self.store.find_credential_identity_by_fingerprint_binding(
                "managed-reader",
                2,
                owner_incarnation_id="incarnation-new",
            )
        )
        self.assertEqual(self.user["id"], user["id"])
        self.assertFalse(identity.get("revoked", False))
        self.assertEqual("incarnation-new", binding["owner_incarnation_id"])

    def test_source_parity_retires_missing_owner_without_touching_current_owner(self):
        self.store.get_esphome_manager()["devices"] = {
            "managed-current": {
                "managed_id": "managed-current",
                "role": "credential_reader",
                "enabled": True,
            }
        }
        old = self.store.add_fingerprint_credential(
            self.user, "esphome_dev_missing", 1
        )
        current = self.store.add_fingerprint_credential(
            self.user, "managed-current", 2
        )
        runtime = self.store.get_credential_runtime()
        runtime.update({
            "active": False,
            "state": "completed",
            "type": "fingerprint",
            "managed_device_id": "esphome_dev_missing",
            "finger_id": 1,
        })
        self.store.update_credential_identity_enrollment(runtime)

        result = self.store.reconcile_credential_reader_source_owners()

        fingerprints = {
            item["id"]: item for item in self.user["fingerprints"]
        }
        self.assertTrue(result["changed"])
        self.assertTrue(result["orphaned_enrollment_cleared"])
        self.assertIn(old["id"], result["retired_fingerprint_credential_ids"])
        self.assertFalse(fingerprints[old["id"]]["enabled"])
        self.assertEqual("retired", fingerprints[old["id"]]["lifecycle_state"])
        self.assertTrue(fingerprints[current["id"]]["enabled"])
        self.assertNotEqual(
            "retired", fingerprints[current["id"]].get("lifecycle_state")
        )
        self.assertIsNone(
            self.store.get_credential_runtime().get("managed_device_id")
        )

    def test_purged_managed_reader_can_be_readded_without_reviving_credentials(self):
        async def scenario():
            self.store.get_esphome_manager()["devices"] = {
                "managed-reader": {
                    "managed_id": "managed-reader",
                    "owner_incarnation_id": "incarnation-old",
                    "name": "Credential Reader",
                    "esphome_node_name": "credential-reader",
                    "role": "credential_reader",
                    "enabled": True,
                    "capabilities": {"credential_inputs": ["fingerprint"]},
                }
            }
            retired = self.store.add_fingerprint_credential(
                self.user,
                "managed-reader",
                2,
                owner_incarnation_id="incarnation-old",
            )
            self.store.purge_esphome_fingerprint_reader_dependencies(
                "managed-reader", owner_incarnation_id="incarnation-old"
            )
            self.assertIsNone(self.store.find_credential_reader("reader_old"))

            async def save(*_args, **_kwargs):
                return None

            self.store.save = save
            hass = types.SimpleNamespace(data={}, bus=mock.Mock())
            manager = credential_manager_module.CredentialManager(hass, self.store)
            candidates = manager.managed_esphome_reader_candidates()
            self.assertEqual(1, len(candidates))
            self.assertFalse(candidates[0]["registered"])

            reader = await manager.async_register_managed_esphome_reader(
                "managed-reader"
            )
            self.assertEqual(
                "managed-reader", reader["source_binding"]["device_id"]
            )
            self.assertEqual(
                "incarnation-old", reader["owner_incarnation_id"]
            )
            self.assertEqual(
                ["fingerprint"], reader["capabilities"]["credential_inputs"]
            )
            current = next(
                item
                for item in self.user["fingerprints"]
                if item["id"] == retired["id"]
            )
            self.assertFalse(current["enabled"])
            self.assertEqual("retired", current["lifecycle_state"])
            user, credential = self.store.find_user_by_fingerprint(
                "managed-reader",
                2,
                owner_incarnation_id="incarnation-old",
            )
            self.assertIsNone(user)
            self.assertIsNone(credential)

        asyncio.run(scenario())

    def test_reader_candidates_require_explicit_managed_capabilities(self):
        self.store.get_esphome_manager()["devices"] = {
            "panel-without-reader": {
                "managed_id": "panel-without-reader",
                "role": "alarm_panel",
                "enabled": True,
                "capabilities": {},
            },
            "reader-with-nfc": {
                "managed_id": "reader-with-nfc",
                "role": "credential_reader",
                "enabled": True,
                "capabilities": {"credential_inputs": ["pn532"]},
            },
        }
        hass = types.SimpleNamespace(data={}, bus=mock.Mock())
        manager = credential_manager_module.CredentialManager(hass, self.store)

        candidates = manager.managed_esphome_reader_candidates()

        self.assertEqual(["reader-with-nfc"], [
            row["managed_device_id"] for row in candidates
        ])


class FingerprintOfflinePurgeFinalizationTests(
    unittest.IsolatedAsyncioTestCase
):
    async def test_offline_purge_quarantines_exact_secret_instead_of_deleting(self):
        manager = credential_manager_module.CredentialManager(
            types.SimpleNamespace(), types.SimpleNamespace()
        )
        vault = mock.Mock()
        vault.async_quarantine = mock.AsyncMock()
        vault.async_delete = mock.AsyncMock()
        manager._fingerprint_vault = vault

        await manager.async_finalize_purged_fingerprint_reader(
            "managed-reader",
            {
                "reader_ids": ["reader-old"],
                "credential_ids": [],
                "secret_refs": ["secret-old"],
                "owner_incarnation_id": "incarnation-old",
                "module_binding_id": "module-old",
                "module_generation": 7,
                "pending_hardware_cleanup": True,
            },
        )

        vault.async_quarantine.assert_awaited_once_with(
            secret_ref="secret-old",
            reader_id="reader-old",
            managed_device_id="managed-reader",
            owner_incarnation_id="incarnation-old",
            module_binding_id="module-old",
            generation=7,
            cleanup=("delete_all", "reset_security"),
        )
        vault.async_delete.assert_not_awaited()

class FingerprintResultPathRegressionTests(unittest.IsolatedAsyncioTestCase):
    def test_enhanced_runtime_requires_registered_result_callback(self):
        method = _load_esphome_runtime_contract()
        manager = FingerprintRuntimeContractTests()._manager({
            "valid": True,
            "security_method": "enhanced_github",
            "native_stage": 1,
            "grow_status": "ready",
            "operations": ["enroll", "module_control"],
        })
        manager._registered_services.clear()

        result = method(manager, "reader-1")

        self.assertFalse(result["ready"])
        self.assertEqual(
            "fingerprint_module_result_callback_unavailable", result["reason"]
        )

    async def test_hardware_is_not_mutated_without_result_callback(self):
        class ESPHomeManager:
            async def async_ensure_managed_incoming_service(self, *_args):
                return False

        fake = types.SimpleNamespace(
            hass=types.SimpleNamespace(data={
                credential_manager_module.DOMAIN: {
                    "esphome_manager": ESPHomeManager(),
                }
            })
        )

        with self.assertRaisesRegex(
            ValueError, "fingerprint_module_result_callback_unavailable"
        ):
            await credential_manager_module.CredentialManager._fingerprint_hardware_operation_locked(
                fake, "reader-1", "provision", {}
            )

    async def test_registration_uses_current_role_callback_contract(self):
        source = ROOT / "esphome_manager.py"
        tree = ast.parse(source.read_text(encoding="utf-8"), filename=str(source))
        manager_ast = next(
            node for node in tree.body
            if isinstance(node, ast.ClassDef) and node.name == "ESPHomeManager"
        )
        method_ast = copy.deepcopy(next(
            node for node in manager_ast.body
            if isinstance(node, ast.AsyncFunctionDef)
            and node.name == "_register_incoming_services"
        ))
        namespace = {
            "copy": copy,
            **manager_contract(),
            "_SERVICE_NAME_RE": __import__("re").compile(r"^[a-z0-9_]+$"),
            "_LOGGER": types.SimpleNamespace(warning=lambda *_args, **_kwargs: None),
            "service_profile_for_device": lambda *_args, **_kwargs: {
                "incoming": ["fingerprint_module_result"]
            },
        }
        exec(
            compile(ast.Module(body=[method_ast], type_ignores=[]), str(source), "exec"),
            namespace,
        )

        class Services:
            def __init__(self):
                self.registered = {}
                self.removed = []

            def has_service(self, domain, service):
                return (domain, service) in self.registered

            def async_register(self, domain, service, handler):
                self.registered[(domain, service)] = handler

            def async_remove(self, domain, service):
                self.removed.append((domain, service))
                self.registered.pop((domain, service), None)

        services = Services()
        fake = types.SimpleNamespace(
            hass=types.SimpleNamespace(services=services),
            _registered_services=set(),
            _incoming_service_owners={},
        )
        device = {
            "managed_id": "reader-1",
            "esphome_node_name": "reader_node",
            "role": "credential_reader",
            "capabilities": {"credential_inputs": ["fingerprint"]},
            "services": {"incoming": ["reader_status"]},
        }

        await namespace["_register_incoming_services"](fake, device)

        self.assertIn("reader_node_fingerprint_module_result", fake._registered_services)
        self.assertTrue(
            services.has_service(
                "home_alarm", "reader_node_fingerprint_module_result"
            )
        )

        # A callback not owned by this manager instance is never removed. It
        # may belong to another integration or a still-active reload generation.
        old_handler = services.registered[
            ("home_alarm", "reader_node_fingerprint_module_result")
        ]
        fake._registered_services.clear()
        await namespace["_register_incoming_services"](fake, device)
        self.assertNotIn(
            ("home_alarm", "reader_node_fingerprint_module_result"),
            services.removed,
        )
        self.assertIs(
            old_handler,
            services.registered[("home_alarm", "reader_node_fingerprint_module_result")],
        )


class FingerprintSlotManagerTests(unittest.IsolatedAsyncioTestCase):
    async def test_slot_bindings_require_active_module_generation(self):
        protection = {
            "module_binding_id": "binding-current",
            "generation": 20,
            "expected_inventory": {
                "occupied_slots": [2, 9],
                "capacity": 300,
                "digest": "digest-current",
            },
        }
        reader = {
            "reader_id": "reader-a",
            "owner_incarnation_id": "owner-a",
            "fingerprint_module_protection": protection,
        }
        lookups = []

        def resolve(_managed_id, slot, **kwargs):
            lookups.append((slot, kwargs))
            if slot == 2:
                return (
                    {"name": "User A"},
                    {"label": "Index finger"},
                    {"binding_id": "credential-binding"},
                )
            return None, None, None

        storage = types.SimpleNamespace(
            find_credential_identity_by_fingerprint_binding=resolve,
        )
        hass = types.SimpleNamespace(data={
            "home_alarm": {
                "esphome_manager": types.SimpleNamespace(
                    fingerprint_runtime_contract=lambda *_args, **_kwargs: {
                        "manifest": {"operations": ["delete"]}
                    }
                )
            }
        })
        manager = credential_manager_module.CredentialManager(hass, storage)
        manager.async_verify_fingerprint_module = mock.AsyncMock(return_value=reader)

        result = await manager.async_fingerprint_slot_inventory("managed-a")

        self.assertEqual(1, result["bound_count"])
        self.assertEqual(1, result["unbound_count"])
        self.assertEqual(298, result["empty_count"])
        self.assertTrue(result["delete_supported"])
        self.assertTrue(result["slots"][0]["bound"])
        self.assertFalse(result["slots"][1]["bound"])
        self.assertTrue(all(
            kwargs["module_binding_id"] == "binding-current"
            and kwargs["module_generation"] == 20
            and kwargs["owner_incarnation_id"] == "owner-a"
            for _slot, kwargs in lookups
        ))


class FingerprintEnrollmentContractTests(unittest.IsolatedAsyncioTestCase):
    class _EnrollmentStorage:
        def __init__(self):
            self.data = {
                "users": [{"id": "user-1", "name": "Test user"}],
                "security_runtime": {"credential_enrollment": {"active": False}},
                "credential_identity": {},
            }
            self.logical_slots = set()
            self.suspended = []
            self.retired = []
            self.saved = 0
            self.added = []

        def get_credential_runtime(self):
            return self.data["security_runtime"]["credential_enrollment"]

        def find_managed_esphome_device(self, managed_id):
            return {
                "managed_id": managed_id,
                "role": "credential_reader",
                "enabled": True,
                "esphome_node_name": "reader",
            }

        def find_user_by_id(self, user_id):
            return next(
                (row for row in self.data["users"] if row["id"] == user_id),
                None,
            )

        def find_user_by_fingerprint(self, _device_id, slot, **_kwargs):
            if int(slot) in self.logical_slots:
                return {"id": "existing"}, {"finger_id": int(slot)}
            return None, None

        def update_credential_identity_enrollment(self, runtime):
            self.data["credential_identity"]["active_enrollment"] = copy.deepcopy(runtime)

        def clear_credential_enrollment(self):
            self.data["security_runtime"]["credential_enrollment"].clear()
            self.data["security_runtime"]["credential_enrollment"]["active"] = False

        def suspend_fingerprint_bindings_for_device(self, managed_id, *, reason):
            self.suspended.append((managed_id, reason))

        def retire_fingerprint_slot(self, managed_id, slot, *, reason):
            self.retired.append((managed_id, slot, reason))

        def add_fingerprint_credential(self, user, managed_id, finger_id, **kwargs):
            row = {
                "user_id": user["id"],
                "managed_device_id": managed_id,
                "finger_id": finger_id,
                **kwargs,
            }
            self.added.append(row)
            return row

        async def save(self, **_kwargs):
            self.saved += 1

    class _EnrollmentBus:
        def __init__(self):
            self.events = []

        def async_fire(self, name, payload):
            self.events.append((name, payload))

    def _enrollment_manager(
        self, *, occupied, unbound=(), capacity=8, component_version="2.9.0"
    ):
        storage = self._EnrollmentStorage()
        bus = self._EnrollmentBus()
        hass = types.SimpleNamespace(data={}, bus=bus)
        manager = credential_manager_module.CredentialManager(hass, storage)
        protection = {
            "enabled": True,
            "state": "protected_verified",
            "security_method": "enhanced_github",
            "module_binding_id": "binding-1",
            "generation": 4,
            "expected_inventory": {
                "occupied_slots": list(occupied),
                "capacity": capacity,
                "security_level": 3,
                "digest": "inventory-before",
            },
        }
        reader = {
            "reader_id": "reader-1",
            "owner_incarnation_id": "owner-1",
            "source_binding": {"device_id": "managed-1"},
            "fingerprint_module_protection": protection,
        }
        manager.async_fingerprint_enrollment_preflight = mock.AsyncMock(return_value={
            "reader": reader,
            "protection": protection,
            "security_method": "enhanced_github",
            "native_stage": 1,
            "occupied_slots": list(occupied),
            "restorable_slots": [],
            "unbound_slots": list(unbound),
            "template_policy_required": bool(unbound),
            "default_template_policy": "erase" if unbound else "fresh",
            "physical_delete_supported": True,
            "component_version": component_version,
            "protocol_version": 2,
        })
        calls = []

        async def call_service(_managed_id, key, payload):
            calls.append((key, dict(payload)))
            return True

        manager._call_panel_service = call_service
        manager._log_credential_audit_best_effort = mock.AsyncMock()
        return manager, storage, calls

    async def _retire_enrollment_task(self, manager):
        tasks = manager._cancel_timeout_tasks()
        if tasks:
            await asyncio.gather(*tasks, return_exceptions=True)

    async def test_fresh_enrollment_uses_a_truly_empty_physical_slot(self):
        manager, storage, calls = self._enrollment_manager(occupied=[0, 2], capacity=6)
        storage.logical_slots.add(1)
        try:
            runtime = await manager.async_start_enrollment(
                credential_type="fingerprint",
                user_id="user-1",
                managed_device_id="managed-1",
                initiated_by="Admin",
                reader_id="reader-1",
                owner_incarnation_id="owner-1",
                template_policy="fresh",
            )
            self.assertEqual(3, runtime["finger_id"])
            self.assertEqual("waiting_for_scan", runtime["state"])
            self.assertIn(
                ("fingerprint_enroll", {"finger_id": "3", "num_scans": "2"}),
                calls,
            )
            expires = credential_manager_module.parse_utc_timestamp(runtime["expires_at"])
            started = credential_manager_module.parse_utc_timestamp(runtime["started_at"])
            self.assertEqual(180, int((expires - started).total_seconds()))
        finally:
            await self._retire_enrollment_task(manager)

    async def test_adopt_waits_for_live_match_and_never_starts_or_cancels_capture(self):
        manager, _storage, calls = self._enrollment_manager(occupied=[1, 2], unbound=[2])
        runtime = await manager.async_start_enrollment(
            credential_type="fingerprint",
            user_id=None,
            managed_device_id="managed-1",
            initiated_by="Admin",
            reader_id="reader-1",
            owner_incarnation_id="owner-1",
            template_policy="adopt",
        )
        self.assertEqual("waiting_for_adopt_match", runtime["state"])
        self.assertFalse(any(key == "fingerprint_enroll" for key, _payload in calls))
        await manager.async_cancel_enrollment(cancelled_by="test")
        self.assertFalse(any(key == "fingerprint_cancel_enroll" for key, _payload in calls))

    async def test_erase_deletes_verified_slots_then_enrolls_fresh(self):
        manager, storage, calls = self._enrollment_manager(
            occupied=[1, 3], unbound=[3], capacity=6
        )
        manager._async_adopt_managed_fingerprint_inventory_change = mock.AsyncMock()
        try:
            runtime = await manager.async_start_enrollment(
                credential_type="fingerprint",
                user_id="user-1",
                managed_device_id="managed-1",
                initiated_by="Admin",
                reader_id="reader-1",
                owner_incarnation_id="owner-1",
                template_policy="erase",
            )
            self.assertEqual(
                [
                    ("fingerprint_delete", {"finger_id": "1"}),
                    ("fingerprint_delete", {"finger_id": "3"}),
                    ("fingerprint_enroll", {"finger_id": "0", "num_scans": "2"}),
                ],
                [row for row in calls if row[0] != "credential_enrollment_update"],
            )
            self.assertEqual(0, runtime["finger_id"])
            self.assertEqual(
                [("managed-1", "fingerprint_templates_erased_for_enrollment")],
                storage.suspended,
            )
            self.assertEqual([1, 3], [slot for _device, slot, _reason in storage.retired])
        finally:
            await self._retire_enrollment_task(manager)

    async def test_completed_capture_commits_the_verified_slot_binding(self):
        manager, storage, _calls = self._enrollment_manager(occupied=[], capacity=6)
        manager._async_adopt_managed_fingerprint_inventory_change = mock.AsyncMock()
        try:
            runtime = await manager.async_start_enrollment(
                credential_type="fingerprint",
                user_id="user-1",
                managed_device_id="managed-1",
                initiated_by="Admin",
                reader_id="reader-1",
                owner_incarnation_id="owner-1",
                template_policy="fresh",
            )
            await manager._handle_fingerprint_enrollment_done(
                {"managed_id": "managed-1"},
                {"finger_id": runtime["finger_id"], "result": "success"},
            )
            self.assertEqual("completed", storage.get_credential_runtime()["state"])
            self.assertFalse(storage.get_credential_runtime()["active"])
            self.assertEqual(runtime["finger_id"], storage.added[0]["finger_id"])
            manager._async_adopt_managed_fingerprint_inventory_change.assert_awaited_once_with(
                "managed-1", added_slot=runtime["finger_id"], persist=False
            )
        finally:
            await self._retire_enrollment_task(manager)

    async def test_v210_correlates_events_and_ignores_a_late_attempt_failure(self):
        manager, storage, calls = self._enrollment_manager(
            occupied=[], capacity=6, component_version="2.10.0"
        )
        try:
            attempt_a = await manager.async_start_enrollment(
                credential_type="fingerprint",
                user_id="user-1",
                managed_device_id="managed-1",
                initiated_by="Admin",
                reader_id="reader-1",
                owner_incarnation_id="owner-1",
                template_policy="fresh",
            )
            self.assertIn(
                (
                    "fingerprint_enroll",
                    {
                        "finger_id": str(attempt_a["finger_id"]),
                        "num_scans": "2",
                        "enrollment_id": attempt_a["enrollment_id"],
                    },
                ),
                calls,
            )
            await manager.async_cancel_enrollment(cancelled_by="test")
            attempt_b = await manager.async_start_enrollment(
                credential_type="fingerprint",
                user_id="user-1",
                managed_device_id="managed-1",
                initiated_by="Admin",
                reader_id="reader-1",
                owner_incarnation_id="owner-1",
                template_policy="fresh",
            )

            await manager._handle_fingerprint_enrollment_failed(
                {"managed_id": "managed-1"},
                {
                    "finger_id": attempt_a["finger_id"],
                    "enrollment_id": attempt_a["enrollment_id"],
                },
                reason="scans_do_not_match",
            )
            current = storage.get_credential_runtime()
            self.assertEqual(attempt_b["enrollment_id"], current["enrollment_id"])
            self.assertTrue(current["active"])
            self.assertEqual("waiting_for_scan", current["state"])
            self.assertEqual(
                "credential_enrollment_event_ignored",
                manager._log_credential_audit_best_effort.await_args.args[0],
            )

            await manager._handle_fingerprint_enrollment_progress(
                {"managed_id": "managed-1"},
                {
                    "finger_id": attempt_b["finger_id"],
                    "scan": "2",
                    "enrollment_id": attempt_b["enrollment_id"],
                },
            )
            self.assertEqual("finalizing", storage.get_credential_runtime()["state"])
        finally:
            await self._retire_enrollment_task(manager)

    def test_v210_failure_codes_are_bounded_to_safe_reasons(self):
        mapper = credential_manager_module.CredentialManager._fingerprint_enrollment_failure_reason
        self.assertEqual("scans_do_not_match", mapper({"failure_code": "10"}))
        self.assertEqual("image_too_messy", mapper({"failure_code": "6"}))
        self.assertEqual("features_not_found", mapper({"failure_code": "7"}))
        self.assertEqual("invalid_slot", mapper({"failure_code": "11"}))
        self.assertEqual("storage_write_failed", mapper({"failure_code": "24"}))
        self.assertEqual("sensor_error", mapper({"failure_code": "255"}))
        self.assertEqual("device_failed", mapper({"failure_code": "not-a-number"}))

    async def test_recovery_candidate_retry_is_deduplicated(self):
        merge = credential_manager_module.CredentialManager._fingerprint_merge_recovery_candidates
        previous = [{
            "stage": "secret_staged",
            "secret_ref": "current-secret",
            "binding_id": "current-binding",
            "generation": 12,
            "verified": False,
        }]
        current = dict(previous[0])
        current["stage"] = "recovery_required"

        merged = merge(previous, current)

        self.assertEqual(1, len(merged))
        self.assertEqual("recovery_required", merged[0]["stage"])

    async def test_explicit_recover_never_probes_unreferenced_vault_entries(self):
        class Secret:
            password = 0xA1B2C3D4
            address = 0x11223344

        class Vault:
            async def async_get(self, **kwargs):
                self.last_get = dict(kwargs)
                if kwargs.get("secret_ref") == "current-secret":
                    return types.SimpleNamespace(password=0x01020304, address=0x55667788)
                return Secret()

            def recovery_entry_metadata(self):
                return [{
                    "secret_ref": "orphan-secret",
                    "binding_id": "orphan-binding",
                    "generation": 2,
                }]

        storage = types.SimpleNamespace(
            get_credential_identity_registry=lambda: {"readers": [{
                "fingerprint_module_protection": {
                    "secret_ref": "current-secret",
                    "module_binding_id": "current-binding",
                    "generation": 12,
                },
            }]},
        )
        manager = credential_manager_module.CredentialManager(
            types.SimpleNamespace(data={}), storage
        )
        manager._fingerprint_vault = Vault()
        operations = []

        async def hardware(_managed_id, operation, payload):
            operations.append((operation, dict(payload)))
            if payload["password"] != "a1b2c3d4":
                raise ValueError("not_this_pair")
            return {"result": "verified", "security_state": "inventory_verified"}

        manager._fingerprint_hardware_operation = hardware
        protection = {
            "secret_ref": "current-secret",
            "module_binding_id": "current-binding",
            "generation": 12,
            "recovery_candidates": [],
        }

        self.assertIsNone(await manager._fingerprint_probe_vaulted_pairs(
            "managed-1", protection,
            target_password=1, target_address=2,
        ))
        result = await manager._fingerprint_probe_vaulted_pairs(
            "managed-1", protection,
            target_password=1, target_address=2,
            include_orphaned=True,
        )

        self.assertIsNone(result)
        self.assertTrue(operations)
        self.assertNotIn(
            "a1b2c3d4", {payload["password"] for _operation, payload in operations}
        )
        self.assertNotEqual("orphan-secret", manager._fingerprint_vault.last_get["secret_ref"])

    async def test_recovery_probes_candidate_password_at_broadcast_address(self):
        class Secret:
            password = 0xA1B2C3D4
            address = 0x11223344

        class Vault:
            async def async_get(self, **_kwargs):
                return Secret()

        storage = types.SimpleNamespace(
            get_credential_identity_registry=lambda: {"readers": []},
        )
        manager = credential_manager_module.CredentialManager(
            types.SimpleNamespace(data={}), storage
        )
        manager._fingerprint_vault = Vault()
        attempts = []

        async def hardware(_managed_id, _operation, payload):
            attempts.append(payload["module_address"])
            if payload["module_address"] != "ffffffff":
                raise ValueError("wrong_address")
            return {
                "result": "verified",
                "security_state": "inventory_verified",
                "module_address": "55667788",
            }

        manager._fingerprint_hardware_operation = hardware
        result = await manager._fingerprint_probe_vaulted_pairs(
            "managed-1",
            {
                "secret_ref": "current-secret",
                "module_binding_id": "current-binding",
                "generation": 12,
                "recovery_candidates": [{
                    "secret_ref": "old-secret",
                    "binding_id": "old-binding",
                    "generation": 2,
                }],
            },
            target_password=Secret.password,
            target_address=Secret.address,
        )

        self.assertEqual(["11223344", "ffffffff"], attempts)
        self.assertFalse(result["probed_matches_target"])
        self.assertEqual(0x55667788, result["probed_address"])

    async def test_reboot_reconciliation_probes_active_tuple_before_history(self):
        secrets = {
            "current": types.SimpleNamespace(
                password=0x11111111, address=0xAAAAAAAA
            ),
            "stale": types.SimpleNamespace(
                password=0x22222222, address=0xBBBBBBBB
            ),
        }

        class Vault:
            async def async_get(self, **kwargs):
                return secrets[kwargs["secret_ref"]]

        manager = credential_manager_module.CredentialManager(
            types.SimpleNamespace(data={}),
            types.SimpleNamespace(
                get_credential_identity_registry=lambda: {"readers": []}
            ),
        )
        manager._fingerprint_vault = Vault()
        attempts = []

        async def hardware(_managed_id, _operation, payload):
            attempts.append((payload["password"], payload["module_address"]))
            if payload["password"] == "11111111":
                return {
                    "result": "ok",
                    "security_state": "protected_ready",
                    "module_address": "aaaaaaaa",
                }
            raise ValueError("wrong_password")

        manager._fingerprint_hardware_operation = hardware
        result = await manager._fingerprint_probe_vaulted_pairs(
            "managed-1",
            {
                "secret_ref": "current",
                "module_binding_id": "binding-current",
                "generation": 4,
                "recovery_candidates": [{
                    "secret_ref": "stale",
                    "binding_id": "binding-current",
                    "generation": 4,
                    "stage": "password_written",
                }],
            },
            target_password=0x11111111,
            target_address=0xAAAAAAAA,
            include_factory=False,
        )

        self.assertTrue(result["probed_matches_target"])
        self.assertEqual([("11111111", "aaaaaaaa")], attempts)

    async def test_recovery_does_not_cross_bindings_or_generations(self):
        secrets_by_ref = {
            "current": types.SimpleNamespace(password=0x11111111, address=0xAAAAAAAA),
            "older": types.SimpleNamespace(password=0x22222222, address=0xBBBBBBBB),
        }

        class Vault:
            async def async_get(self, **kwargs):
                return secrets_by_ref[kwargs["secret_ref"]]

        manager = credential_manager_module.CredentialManager(
            types.SimpleNamespace(data={}),
            types.SimpleNamespace(get_credential_identity_registry=lambda: {"readers": []}),
        )
        manager._fingerprint_vault = Vault()
        attempts = []

        async def hardware(_managed_id, _operation, payload):
            attempts.append((payload["password"], payload["module_address"]))
            if (payload["password"], payload["module_address"]) == (
                "22222222", "aaaaaaaa"
            ):
                return {
                    "result": "ok",
                    "security_state": "protected_ready",
                    "occupied_slots": "1,2",
                    "capacity": "300",
                }
            raise ValueError("not_this_pair")

        manager._fingerprint_hardware_operation = hardware
        result = await manager._fingerprint_probe_vaulted_pairs(
            "managed-1",
            {
                "secret_ref": "current",
                "module_binding_id": "binding-current",
                "generation": 4,
                "recovery_candidates": [{
                    "secret_ref": "older",
                    "binding_id": "binding-older",
                    "generation": 3,
                }],
            },
            target_password=0x11111111,
            target_address=0xAAAAAAAA,
        )

        self.assertIsNone(result)
        self.assertNotIn(("22222222", "aaaaaaaa"), attempts)
        self.assertFalse(any(password == "22222222" for password, _address in attempts))
        self.assertFalse(any(address == "bbbbbbbb" for _password, address in attempts))

    async def test_legacy_fingerprint_removal_skips_physical_reader(self):
        manager = credential_manager_module.CredentialManager(
            types.SimpleNamespace(data={}), types.SimpleNamespace()
        )
        manager._call_panel_service = mock.AsyncMock()

        result = await manager.async_remove_fingerprint_credential({
            "managed_device_id": "managed-1",
            "finger_id": 8,
        })

        self.assertFalse(result["attempted"])
        self.assertEqual(
            "fingerprint_physical_delete_not_supported_at_enrollment",
            result["reason"],
        )
        manager._call_panel_service.assert_not_awaited()

    async def test_recovery_finds_factory_password_at_persisted_custom_address(self):
        class Vault:
            async def async_get(self, **_kwargs):
                return types.SimpleNamespace(password=0xA1B2C3D4, address=0x11223344)

        manager = credential_manager_module.CredentialManager(
            types.SimpleNamespace(data={}),
            types.SimpleNamespace(get_credential_identity_registry=lambda: {"readers": []}),
        )
        manager._fingerprint_vault = Vault()
        attempts = []

        async def hardware(_managed_id, _operation, payload):
            attempts.append((payload["password"], payload["module_address"]))
            if payload == {
                "password": "00000000",
                "module_address": "11223344",
                "generation": "0",
                "_credential_source": "factory_diagnostic",
            }:
                return {
                    "result": "verified",
                    "security_state": "protected_ready",
                    "occupied_slots": "1,4,9",
                    "capacity": "300",
                }
            raise ValueError("not_this_pair")

        manager._fingerprint_hardware_operation = hardware
        result = await manager._fingerprint_probe_vaulted_pairs(
            "managed-1",
            {
                "secret_ref": "old-secret",
                "module_binding_id": "old-binding",
                "generation": 2,
                "recovery_candidates": [],
            },
            target_password=0x55667788,
            target_address=0x99AABBCC,
        )

        self.assertTrue(result["probed_factory_password"])
        self.assertEqual(0x11223344, result["probed_address"])
        self.assertIn(("00000000", "11223344"), attempts)
    def test_inventory_parses_string_capacity_fields(self):
        observed = credential_manager_module.CredentialManager._fingerprint_inventory_from_result({
            "occupied_slots": "1,4,9",
            "capacity": "200",
            "security_level": "3",
        })
        self.assertEqual(observed["occupied_slots"], [1, 4, 9])
        self.assertEqual(observed["capacity"], 200)
        self.assertEqual(observed["security_level"], 3)
        self.assertEqual(
            credential_manager_module.CredentialManager._fingerprint_inventory_from_result({
                "occupied_slots": "",
                "capacity": "not-a-number",
                "security_level": None,
            })["capacity"],
            0,
        )

    async def test_uart_timeout_grow_status_does_not_provision(self):
        refresh_calls = []

        class ESPHomeManager:
            async def async_refresh_fingerprint_runtime(self, device_id, **_kwargs):
                refresh_calls.append(device_id)
                return {
                    "ready": False,
                    "reason": "fingerprint_grow_initialization_failed",
                    "manifest": {
                        "security_method": "enhanced_github",
                        "failure_reason": "uart_timeout",
                        "native_stage": 1,
                    },
                }

            async def async_ensure_managed_incoming_service(self, *_args):
                return True

            def fingerprint_runtime_contract(self, _device_id, **_kwargs):
                return {
                    "ready": False,
                    "reason": "fingerprint_grow_initialization_failed",
                    "manifest": {"security_method": "enhanced_github", "native_stage": 1},
                }

        reader = {
            "reader_id": "reader-1",
            "enabled": True,
            "lifecycle_state": "active",
            "fingerprint_module_protection": {
                "enabled": True,
                "state": "provisioning_required",
                "security_method": "enhanced_github",
            },
        }

        class Storage:
            def fingerprint_module_protection_for_device(self, _device_id):
                return reader, reader["fingerprint_module_protection"]

        hass = types.SimpleNamespace(data={
            credential_manager_module.DOMAIN: {"esphome_manager": ESPHomeManager()}
        })
        manager = credential_manager_module.CredentialManager(hass, Storage())
        provisioned = []

        async def ensure(*_args, **_kwargs):
            return reader

        async def provision(device_id, **_kwargs):
            provisioned.append(device_id)
            return reader

        manager.async_ensure_esphome_reader = ensure
        manager.async_provision_fingerprint_module = provision

        with self.assertRaisesRegex(ValueError, "fingerprint_grow_initialization_failed"):
            await manager.async_fingerprint_enrollment_preflight("managed-1")
        self.assertEqual(provisioned, [])
        self.assertEqual(refresh_calls, ["managed-1"])

    async def test_unprotected_enrollment_skips_module_result_callback(self):
        class ESPHomeManager:
            async def async_refresh_fingerprint_runtime(self, _device_id):
                return {
                    "ready": True,
                    "reason": None,
                    "manifest": {
                        "security_method": "unprotected_native",
                        "native_stage": 1,
                    },
                }

            def fingerprint_runtime_contract(self, _device_id):
                return {"ready": True}

            async def async_ensure_managed_incoming_service(self, *_args):
                raise AssertionError("unprotected enrollment must not require module_result")

        reader = {
            "reader_id": "reader-1",
            "enabled": True,
            "lifecycle_state": "active",
            "fingerprint_module_protection": {
                "enabled": False,
                "state": "unprotected",
                "security_method": "unprotected_native",
            },
        }

        class Storage:
            def fingerprint_module_protection_for_device(self, _device_id):
                return reader, reader["fingerprint_module_protection"]

        hass = types.SimpleNamespace(data={
            credential_manager_module.DOMAIN: {"esphome_manager": ESPHomeManager()}
        })
        manager = credential_manager_module.CredentialManager(hass, Storage())

        async def ensure(*_args, **_kwargs):
            return reader

        manager.async_ensure_esphome_reader = ensure
        result = await manager.async_fingerprint_enrollment_preflight("managed-1")
        self.assertEqual(result["security_method"], "unprotected_native")
        self.assertEqual(result["warning"], "fingerprint_unprotected_native_warning")

    async def test_enrollment_preflight_does_not_provision_quarantined_module(self):
        class ESPHomeManager:
            async def async_refresh_fingerprint_runtime(self, _device_id):
                return {
                    "ready": True,
                    "reason": None,
                    "manifest": {
                        "security_method": "enhanced_github",
                        "native_stage": 1,
                    },
                }

            def fingerprint_runtime_contract(self, _device_id):
                return {"ready": True}

            async def async_ensure_managed_incoming_service(self, *_args):
                return True

        reader = {
            "reader_id": "reader-1",
            "enabled": True,
            "lifecycle_state": "active",
            "fingerprint_module_protection": {
                "enabled": True,
                "state": "replacement_suspected",
                "security_method": "enhanced_github",
            },
        }

        class Storage:
            def fingerprint_module_protection_for_device(self, _device_id):
                return reader, reader["fingerprint_module_protection"]

        hass = types.SimpleNamespace(data={
            credential_manager_module.DOMAIN: {"esphome_manager": ESPHomeManager()}
        })
        manager = credential_manager_module.CredentialManager(hass, Storage())

        async def ensure(*_args, **_kwargs):
            return reader

        async def provision(*_args, **_kwargs):
            raise AssertionError("quarantined modules must not auto-provision")

        manager.async_ensure_esphome_reader = ensure
        manager.async_provision_fingerprint_module = provision
        with self.assertRaisesRegex(ValueError, "fingerprint_module_replacement_suspected"):
            await manager.async_fingerprint_enrollment_preflight("managed-1")

    async def test_enrollment_preflight_does_not_provision_when_setup_required(self):
        class ESPHomeManager:
            async def async_refresh_fingerprint_runtime(self, _device_id, **_kwargs):
                return {
                    "ready": True,
                    "reason": None,
                    "manifest": {
                        "security_method": "enhanced_github",
                        "native_stage": 1,
                    },
                }

            async def async_ensure_managed_incoming_service(self, *_args):
                return True

        reader = {
            "reader_id": "reader-1",
            "enabled": True,
            "lifecycle_state": "active",
            "fingerprint_module_protection": {
                "enabled": True,
                "state": "provisioning_required",
                "security_method": "enhanced_github",
            },
        }

        class Storage:
            def fingerprint_module_protection_for_device(self, _device_id):
                return reader, reader["fingerprint_module_protection"]

            def find_user_by_fingerprint(self, *_args, **_kwargs):
                return None, None

        hass = types.SimpleNamespace(data={
            credential_manager_module.DOMAIN: {"esphome_manager": ESPHomeManager()}
        })
        manager = credential_manager_module.CredentialManager(hass, Storage())
        provisioned = []

        async def ensure(*_args, **_kwargs):
            return reader

        async def provision(*_args, **_kwargs):
            provisioned.append("called")
            return reader

        manager.async_ensure_esphome_reader = ensure
        manager.async_provision_fingerprint_module = provision
        with self.assertRaisesRegex(ValueError, "fingerprint_module_provisioning_required"):
            await manager.async_fingerprint_enrollment_preflight("managed-1")
        self.assertEqual(provisioned, [])

    def test_module_result_accepts_handshake_protocol_two_with_github_abi(self):
        manager = credential_manager_module.CredentialManager(
            types.SimpleNamespace(), types.SimpleNamespace()
        )
        payload = {
            "protocol_version": "2",
            "firmware_protocol_version": "2",
            "component_protocol_version": "2",
        }
        self.assertIsNone(
            manager._fingerprint_module_result_protocol_error(
                payload, "enhanced_github"
            )
        )
        self.assertEqual(
            manager._fingerprint_module_result_protocol_error(
                {"protocol_version": "2", "component_protocol_version": "9"},
                "enhanced_github",
            ),
            "unsupported_fingerprint_component_protocol",
        )

    async def test_module_result_waiter_binds_incarnation(self):
        manager = credential_manager_module.CredentialManager(
            types.SimpleNamespace(), types.SimpleNamespace()
        )
        loop = asyncio.get_running_loop()
        waiter = loop.create_future()
        manager._fingerprint_operation_waiters["op-1"] = {
            "future": waiter,
            "managed_device_id": "managed-1",
            "owner_incarnation_id": "inc-a",
            "security_method": "enhanced_github",
        }
        await manager.async_handle_fingerprint_module_result({
            "operation_id": "op-1",
            "managed_device_id": "managed-1",
            "owner_incarnation_id": "inc-b",
            "protocol_version": "2",
            "component_protocol_version": "2",
            "result": "verified",
        })
        self.assertEqual(
            waiter.result()["reason"], "fingerprint_reader_incarnation_stale"
        )

    async def test_module_result_waiter_binds_generation_boot_and_manifest(self):
        manager = credential_manager_module.CredentialManager(
            types.SimpleNamespace(), types.SimpleNamespace()
        )
        for changed_field, changed_value, expected_reason in (
            ("generation", "8", "fingerprint_module_generation_mismatch"),
            ("boot_session", "boot-b", "fingerprint_module_boot_session_mismatch"),
            ("manifest_sequence", "10", "fingerprint_module_manifest_sequence_mismatch"),
        ):
            waiter = asyncio.get_running_loop().create_future()
            manager._fingerprint_operation_waiters["op-bound"] = {
                "future": waiter,
                "managed_device_id": "managed-1",
                "owner_incarnation_id": "inc-a",
                "security_method": "enhanced_github",
                "generation": "7",
                "boot_session": "boot-a",
                "manifest_sequence": 11,
            }
            payload = {
                "operation_id": "op-bound",
                "managed_device_id": "managed-1",
                "owner_incarnation_id": "inc-a",
                "protocol_version": "2",
                "component_protocol_version": "2",
                "result": "ok",
                "generation": "7",
                "boot_session": "boot-a",
                "manifest_sequence": "11",
            }
            payload[changed_field] = changed_value
            await manager.async_handle_fingerprint_module_result(payload)
            self.assertEqual(waiter.result()["reason"], expected_reason)

    async def test_module_result_accepts_manifest_advance_within_same_boot(self):
        manager = credential_manager_module.CredentialManager(
            types.SimpleNamespace(), types.SimpleNamespace()
        )
        waiter = asyncio.get_running_loop().create_future()
        manager._fingerprint_operation_waiters["op-forward"] = {
            "future": waiter,
            "managed_device_id": "managed-1",
            "owner_incarnation_id": "inc-a",
            "security_method": "enhanced_github",
            "generation": "7",
            "boot_session": "boot-a",
            "manifest_sequence": 11,
        }
        await manager.async_handle_fingerprint_module_result({
            "operation_id": "op-forward",
            "managed_device_id": "managed-1",
            "owner_incarnation_id": "inc-a",
            "protocol_version": "2",
            "component_protocol_version": "2",
            "result": "ok",
            "generation": "7",
            "boot_session": "boot-a",
            "manifest_sequence": "12",
        })
        self.assertEqual(waiter.result()["result"], "ok")

    async def test_new_projection_is_disabled_and_untrusted(self):
        hass = types.SimpleNamespace(data={}, bus=mock.Mock())
        storage = storage_module.AlarmStorage(hass)
        storage.data = copy.deepcopy(storage_module.DEFAULT_STORAGE)
        storage.get_esphome_manager()["devices"] = {
            "managed-reader": {
                "managed_id": "managed-reader",
                "owner_incarnation_id": "incarnation-new",
                "name": "Credential Reader",
                "esphome_node_name": "credential-reader",
                "role": "credential_reader",
                "enabled": True,
                "capabilities": {"credential_inputs": ["fingerprint"]},
            }
        }

        async def save(*_args, **_kwargs):
            return None

        storage.save = save
        manager = credential_manager_module.CredentialManager(hass, storage)
        created = await manager.async_register_managed_esphome_reader(
            "managed-reader"
        )
        self.assertTrue(str(created["reader_id"]).startswith("esphome_reader_"))
        self.assertFalse(created.get("enabled"))
        self.assertEqual("disabled", created.get("lifecycle_state"))
        self.assertEqual("untrusted", created.get("trust_level"))
        missing = await manager.async_reconcile_managed_esphome_reader_projections()
        self.assertFalse(missing["changed"])
        self.assertEqual([], missing["added_reader_ids"])

    async def test_unknown_exact_reader_id_does_not_fall_back_to_device(self):
        hass = types.SimpleNamespace(data={}, bus=mock.Mock())
        storage = storage_module.AlarmStorage(hass)
        storage.data = copy.deepcopy(storage_module.DEFAULT_STORAGE)
        storage.get_esphome_manager()["devices"] = {
            "managed-reader": {
                "managed_id": "managed-reader",
                "owner_incarnation_id": "incarnation-current",
                "role": "credential_reader",
                "enabled": True,
                "capabilities": {"credential_inputs": ["fingerprint"]},
            }
        }
        storage.upsert_credential_reader({
            "reader_id": "reader-current",
            "name": "Current reader",
            "source_type": "esphome",
            "source_binding": {"device_id": "managed-reader"},
            "owner_incarnation_id": "incarnation-current",
            "capabilities": {"credential_inputs": ["fingerprint"]},
        })
        manager = credential_manager_module.CredentialManager(hass, storage)

        resolved = await manager.async_ensure_esphome_reader(
            "managed-reader",
            reader_id="reader-stale-or-fabricated",
            owner_incarnation_id="incarnation-current",
            allow_create=False,
            persist=False,
        )

        self.assertIsNone(resolved)

    async def test_quarantine_cleanup_runs_only_for_matching_incarnation(self):
        manager = credential_manager_module.CredentialManager(
            types.SimpleNamespace(data={credential_manager_module.DOMAIN: {}}),
            types.SimpleNamespace(
                find_managed_esphome_device=lambda _id: {
                    "managed_id": "managed-reader",
                    "owner_incarnation_id": "incarnation-old",
                    "ha_device_id": "ha-1",
                    "esphome_node_name": "node-1",
                }
            ),
        )
        vault = mock.Mock()
        vault.quarantined_for_owner = mock.Mock(return_value=[{
            "secret_ref": "secret-old",
            "owner_incarnation_id": "incarnation-old",
            "module_binding_id": "bind-1",
            "generation": 2,
            "cleanup": ["delete_all"],
            "security_method": "enhanced_github",
        }])
        vault.quarantined_for_source = mock.Mock(return_value=[])
        vault.async_record_quarantine_attempt = mock.AsyncMock()
        vault.async_get = mock.AsyncMock(return_value=types.SimpleNamespace(
            password=1, address=0xFFFFFFFF
        ))
        vault.async_complete_quarantine = mock.AsyncMock()
        manager._fingerprint_vault = vault
        manager._call_panel_service = mock.AsyncMock(return_value=True)
        manager._fingerprint_hardware_operation = mock.AsyncMock(return_value={"result": "ok"})
        await manager.async_process_fingerprint_cleanup_quarantine("managed-reader")
        vault.async_complete_quarantine.assert_awaited_once()

        vault.quarantined_for_owner = mock.Mock(return_value=[])
        vault.quarantined_for_source = mock.Mock(return_value=[{
            "secret_ref": "secret-other",
            "owner_incarnation_id": "incarnation-other",
            "cleanup": ["delete_all"],
        }])
        vault.async_complete_quarantine.reset_mock()
        await manager.async_process_fingerprint_cleanup_quarantine("managed-reader")
        vault.async_complete_quarantine.assert_not_awaited()

    async def test_recover_reuses_existing_secret_instead_of_minting(self):
        class Secret:
            password = 0xA1B2C3D4
            address = 0x11223344

        class Vault:
            def __init__(self):
                self.gets = []
                self.puts = []

            async def async_get(self, **kwargs):
                self.gets.append(kwargs)
                return Secret()

            async def async_put(self, **kwargs):
                self.puts.append(kwargs)

        reader = {
            "reader_id": "reader-1",
            "fingerprint_module_protection": {
                "enabled": True,
                "state": "replacement_suspected",
                "module_binding_id": "fpmod_old",
                "secret_ref": "fpsec_old",
                "generation": 2,
                "security_method": "enhanced_github",
            },
        }
        hardware = []

        class Storage:
            def __init__(self):
                self.protection = dict(reader["fingerprint_module_protection"])
                self.suspensions = []

            def fingerprint_module_protection_for_device(self, _device_id):
                return reader, self.protection

            def update_fingerprint_module_protection(
                self, _device_id, protection, **_kwargs
            ):
                self.protection = dict(protection)
                reader["fingerprint_module_protection"] = self.protection

            def get_esphome_builder(self):
                return {"modules": []}

            def get_credential_identity_registry(self):
                return {"identities": []}

            def find_managed_esphome_device(self, _device_id):
                return {"managed_id": "managed-1", "role": "credential_reader"}

            def suspend_fingerprint_bindings_for_device(self, *args, **kwargs):
                self.suspensions.append((args, kwargs))

            def _credential_reader_public_payload(self, row):
                return {
                    "reader_id": row["reader_id"],
                    "fingerprint_module_protection": self.protection,
                }

            async def save(self, **_kwargs):
                return None

        hass = types.SimpleNamespace(data={
            credential_manager_module.DOMAIN: {"esphome_manager": object()}
        })
        manager = credential_manager_module.CredentialManager(hass, Storage())
        manager._fingerprint_vault = Vault()

        async def ensure(*_args, **_kwargs):
            return reader

        persistent_tuple = None

        async def hardware_op(_device_id, operation, payload):
            nonlocal persistent_tuple
            hardware.append((operation, dict(payload)))
            requested_tuple = (payload["password"], payload["module_address"])
            if operation == "verify_inventory" and requested_tuple != persistent_tuple:
                raise ValueError("fingerprint_module_not_on_this_pair")
            if operation != "verify_inventory":
                persistent_tuple = requested_tuple
            return {
                "result": "verified",
                "security_state": "protected_ready",
                "module_address": persistent_tuple[1],
                "occupied_slots": "1",
                "capacity": "200",
                "security_level": "3",
            }

        manager.async_ensure_esphome_reader = ensure
        manager._fingerprint_hardware_operation = hardware_op

        result = await manager.async_provision_fingerprint_module("managed-1")
        self.assertEqual([], manager._fingerprint_vault.puts)
        self.assertEqual(2, len(manager._fingerprint_vault.gets))
        self.assertTrue(all(
            item == {"secret_ref": "fpsec_old", "binding_id": "fpmod_old", "generation": 2}
            for item in manager._fingerprint_vault.gets
        ))
        recover_calls = [payload for operation, payload in hardware if operation == "recover"]
        self.assertTrue(recover_calls)
        self.assertEqual("a1b2c3d4", recover_calls[0]["password"])
        self.assertEqual("11223344", recover_calls[0]["module_address"])
        self.assertEqual("secret_staged", recover_calls[0]["stage"])
        self.assertEqual(
            "protected_verified",
            result["fingerprint_module_protection"]["state"],
        )

        # A stage ACK without persistent credentials is not successful recovery.
        saved_protection = copy.deepcopy(manager.storage.protection)
        failed_write_calls = []

        async def acknowledged_but_not_persisted(_device_id, operation, payload):
            failed_write_calls.append(operation)
            if operation == "verify_inventory":
                raise ValueError("wrong_password")
            return {
                "result": "ok", "security_state": "protected_ready",
                "occupied_slots": "1", "capacity": "200", "security_level": "3",
            }

        manager._fingerprint_hardware_operation = acknowledged_but_not_persisted
        with self.assertRaisesRegex(ValueError, "wrong_password"):
            await manager.async_provision_fingerprint_module("managed-1", force_recovery=True)
        self.assertEqual(["recover", "verify_inventory"], failed_write_calls[-2:])
        self.assertNotEqual("protected_verified", manager.storage.protection["state"])
        manager.storage.protection = saved_protection
        reader["fingerprint_module_protection"] = saved_protection
        manager._fingerprint_hardware_operation = hardware_op

        # Recovering an interrupted replacement must retain replacement
        # semantics without minting another generation or secret.
        manager.storage.protection.update({
            "state": "verification_unavailable",
            "staged_operation": {"operation": "replace", "operation_id": "replace-1"},
        })
        reader["fingerprint_module_protection"] = manager.storage.protection
        hardware.clear()
        persistent_tuple = None
        result = await manager.async_provision_fingerprint_module("managed-1")
        self.assertEqual([], manager._fingerprint_vault.puts)
        self.assertEqual(2, result["fingerprint_module_protection"]["generation"])
        self.assertTrue(any(operation == "replace" for operation, _payload in hardware))
        self.assertEqual(1, len(manager.storage.suspensions))

        # Once the binding has been verified, factory authentication proves a
        # security-identity discontinuity. Recover must stop before writing the
        # old secret into the attached module; replacement is a separate flow.
        manager.storage.protection["state"] = "verification_unavailable"
        manager.storage.protection["staged_operation"] = None
        reader["fingerprint_module_protection"] = manager.storage.protection
        factory_calls = []

        async def factory_hardware_op(_device_id, operation, payload):
            factory_calls.append((operation, dict(payload)))
            if operation == "verify_inventory":
                raise ValueError("fingerprint_module_not_on_this_pair")
            return {
                "result": "ok",
                "security_state": "factory_authenticated",
                "reason": "authenticated",
            }

        manager._fingerprint_hardware_operation = factory_hardware_op
        with self.assertRaisesRegex(
            ValueError, "fingerprint_module_replacement_suspected"
        ):
            await manager.async_provision_fingerprint_module("managed-1")
        recover_calls = [
            payload for operation, payload in factory_calls if operation == "recover"
        ]
        self.assertEqual(1, len(recover_calls))
        self.assertEqual(
            "replacement_suspected", manager.storage.protection["state"]
        )

    async def test_inventory_mismatch_cannot_be_silently_rebaselined(self):
        reader = {
            "reader_id": "reader-1",
            "owner_incarnation_id": "inc-1",
            "fingerprint_module_protection": {
                "enabled": True,
                "state": "inventory_mismatch",
                "module_binding_id": "binding-1",
                "generation": 4,
                "secret_ref": "secret-1",
            },
        }
        manager = credential_manager_module.CredentialManager(
            types.SimpleNamespace(data={}), types.SimpleNamespace()
        )

        async def ensure(*_args, **_kwargs):
            return reader

        manager.async_ensure_esphome_reader = ensure
        with self.assertRaisesRegex(
            ValueError, "fingerprint_inventory_review_required"
        ):
            await manager.async_provision_fingerprint_module("managed-1")


if __name__ == "__main__":
    unittest.main()
