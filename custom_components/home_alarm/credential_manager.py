from __future__ import annotations

import asyncio
import copy
import hashlib
import hmac
import json
import logging
import re
import secrets
from functools import wraps
from datetime import timedelta
from typing import Any
from uuid import UUID, uuid4

from homeassistant.util.dt import utcnow

from .const import CREDENTIAL_ACTIONS, DOMAIN, user_can
from .credential_scan_test import CredentialScanTest
from .mqtt_diagnostics import MAX_MQTT_PAYLOAD_BYTES
from .storage_compat import restore_mapping_roots_in_place, snapshot_mapping_roots
from .time_utils import parse_utc_timestamp
from .fingerprint_protection import (
    FingerprintModuleSecret,
    FingerprintModuleVault,
    FingerprintVaultError,
    PendingFingerprintMatches,
    inventory_digest,
    module_address_verifier,
)
from .fingerprint_component_release import (
    FINGERPRINT_COMPONENT_PROTOCOL_VERSION,
    FINGERPRINT_FIRMWARE_PROTOCOL_VERSION,
    FINGERPRINT_SECURITY_METHODS,
    fingerprint_release_metadata,
    normalize_fingerprint_security_method,
    uses_enhanced_fingerprint_component,
)


_LOGGER = logging.getLogger(__name__)


def _snapshot_storage_roots(storage, roots):
    snapshot = snapshot_mapping_roots(storage.data, roots)
    checkpoint = getattr(storage, "history_mutation_checkpoint", None)
    if callable(checkpoint):
        snapshot["_journal_history_checkpoint"] = checkpoint()
    return snapshot


def _restore_storage_roots(storage, snapshot, roots):
    restore_mapping_roots_in_place(storage.data, snapshot, roots)
    rollback = getattr(storage, "rollback_history_recording", None)
    if callable(rollback) and "_journal_history_checkpoint" in snapshot:
        rollback(roots, snapshot["_journal_history_checkpoint"])

TAG_ENROLLMENT_SCAN_SECONDS = 120
TAG_ENROLLMENT_CONFIRMATION_SECONDS = 300
FINGERPRINT_ENROLLMENT_SECONDS = 180
FINGERPRINT_ENROLLMENT_SNAPSHOT_SECONDS = 300
TAG_ENROLLMENT_DEBOUNCE_SECONDS = 0.75
CREDENTIAL_PIN_SESSION_SECONDS = 60
CREDENTIAL_AUTH_SESSION_SECONDS = 30
_BUILTIN_INTERACTIVE_CONTROL_SURFACES = frozenset({
    "smart_alarm_card",
    "home_assistant_alarm_control_panel",
    "rubise_control_api",
})
RC522_UID_BYTE_LENGTHS = frozenset({4, 7, 10})
MAX_CREDENTIAL_RATE_LIMIT_KEYS = 2048
MAX_UNKNOWN_CREDENTIAL_KEYS = 512
MAX_ENROLLMENT_DEBOUNCE_KEYS = 512
MAX_TAG_SCAN_NONCES = 2048
TAG_SCAN_NONCE_SECONDS = 10
FINGERPRINT_MODULE_OPERATION_TIMEOUT_SECONDS = 25.0
FINGERPRINT_RECONCILIATION_BACKOFF_SECONDS = (0.0, 2.0, 8.0)
# Stock ESPHome readers report no capacity. Every supported module has more.
FINGERPRINT_NATIVE_DEFAULT_CAPACITY = 100
# Staged operations that give the reader another module or a new password.
_FINGERPRINT_NEW_BINDING_OPERATIONS = frozenset({
    "setup_new", "setup_with_templates", "replace",
})
FINGERPRINT_UART_FAILURE_REASONS = frozenset({
    "uart_timeout",
    "security_tuple_no_response",
    "actual_transport_uart_absence",
    "malformed_module_response",
    "provisioning_failed",
    "replacement_unreachable",
    "fingerprint_module_control_unavailable",
    "fingerprint_module_result_callback_unavailable",
    "fingerprint_module_verification_timeout",
    "fingerprint_firmware_manifest_timeout",
})
TAG_SCAN_CONTRACT_VERSION = 2
TAG_MATERIAL_CANONICALIZATION_VERSION = 1
MAX_NDEF_BYTES = 2048
MAX_NDEF_RECORDS = 4
_NDEF_STATUSES = {
    "read", "absent", "unreadable", "unsupported", "malformed", "too_large",
}

_TAG_ALIAS_KIND_COMPATIBILITY = {
    # Early MQTT enrollment UI builds used this presentation-only name.
    "mqtt_tag": "mqtt_uid",
}

_TAG_ENROLLMENT_FORMAT_TYPES = {
    "ha_tag_id": "tag",
    "mqtt_uid": "tag",
    "external_uid": "tag",
    "rfid_uid": "rfid",
    "nfc_uid": "rfid",
    "esphome_rfid_uid": "rfid",
}

_TAG_ENROLLMENT_FORMAT_KINDS = {
    "ha_tag_id": "home_assistant_tag",
    "mqtt_uid": "mqtt_uid",
    "external_uid": "external_uid",
    "rfid_uid": "hardware_uid",
    "nfc_uid": "hardware_uid",
    "esphome_rfid_uid": "hardware_uid",
}


def _canonical_tag_alias_kind(value: str | None) -> str:
    kind = str(value or "external_uid").strip() or "external_uid"
    return _TAG_ALIAS_KIND_COMPATIBILITY.get(kind, kind)


class TagEnrollmentError(ValueError):
    """Safe machine-readable tag enrollment failure."""

    def __init__(self, code: str, *, action_tag_id: str | None = None):
        super().__init__(code)
        self.code = code
        self.action_tag_id = action_tag_id


class FingerprintModuleOperationError(ValueError):
    """Hardware operation failed with a firmware security state."""

    def __init__(self, reason: str, payload: dict[str, Any] | None = None) -> None:
        super().__init__(reason)
        self.payload = dict(payload or {})


_FINGERPRINT_PROVISION_COMPLETE_STATES = {
    "inventory_verified", "protected_ready",
}
_FINGERPRINT_PROVISION_NVM_STAGES = {
    "factory_authenticated", "persisted_pair_authenticated",
    "password_write_pending", "password_verified", "address_write_pending",
}

FINGERPRINT_FACTORY_PROFILES = (
    {
        "id": "grow_standard",
        "label": "Standard Grow factory defaults",
        "password": 0x00000000,
        "address": 0xFFFFFFFF,
    },
)


class _ReentrantAsyncLock:
    """Serialize enrollment mutations while allowing their nested helpers."""

    def __init__(self) -> None:
        self._lock = asyncio.Lock()
        self._owner = None
        self._depth = 0

    async def __aenter__(self):
        task = asyncio.current_task()
        if task is not None and task is self._owner:
            self._depth += 1
            return self
        await self._lock.acquire()
        self._owner = task
        self._depth = 1
        return self

    async def __aexit__(self, _exc_type, _exc, _tb) -> None:
        self._depth -= 1
        if self._depth == 0:
            self._owner = None
            self._lock.release()


def _serialized_enrollment_mutation(method):
    """Prevent timeout, scan, confirmation, and device-event races."""

    @wraps(method)
    async def _wrapped(self, *args, **kwargs):
        async with self._enrollment_mutation_lock:
            return await method(self, *args, **kwargs)

    return _wrapped


def _serialized_fingerprint_workflow(method):
    """Keep one reader's multi-command fingerprint workflow single-flight."""

    @wraps(method)
    async def _wrapped(self, managed_device_id, *args, **kwargs):
        lock = self._fingerprint_workflow_locks.setdefault(
            str(managed_device_id), _ReentrantAsyncLock()
        )
        async with lock:
            return await method(self, managed_device_id, *args, **kwargs)

    return _wrapped


def _reader_id_part(value: str | None) -> str:
    safe = re.sub(r"[^a-zA-Z0-9_]+", "_", str(value or "").strip()).strip("_").lower()
    return (safe or uuid4().hex[:10])[:48]


def _esphome_reader_id(owner_incarnation_id: str | None) -> str:
    token = str(owner_incarnation_id or "").strip()
    prefix = "esphome_reader_owner_"
    if token.startswith(prefix):
        token = token[len(prefix):]
    part = _reader_id_part(token)[:20]
    return f"esphome_reader_{part or uuid4().hex[:10]}"


def _required_permission_for_action(action: str) -> str | None:
    if action == "disarm":
        return "disarm"
    if action in CREDENTIAL_ACTIONS:
        return "arm"
    return None


def normalize_nfc_uid(value: str | None) -> str:
    """Return a canonical ISO 14443-A UID or empty string when malformed."""
    raw = str(value or "").strip()
    if not raw:
        return ""
    if any(character not in "0123456789abcdefABCDEF-: \t\r\n" for character in raw):
        return ""
    normalized = re.sub(r"[^0-9A-Fa-f]", "", raw).upper()
    if len(normalized) % 2 or len(normalized) // 2 not in RC522_UID_BYTE_LENGTHS:
        return ""
    return normalized


def normalize_rc522_uid(value: str | None) -> str:
    """Backward-compatible alias for NFC UID normalization."""
    return normalize_nfc_uid(value)


def normalize_ha_tag_uuid(value: str | None) -> str:
    """Return a canonical UUID from an official Home Assistant NDEF tag URI."""
    text = str(value or "").strip()
    if not text:
        return ""
    try:
        return str(UUID(text))
    except (ValueError, AttributeError, TypeError):
        return ""


class CredentialManager:
    def __init__(self, hass, storage):
        self.hass = hass
        self.storage = storage
        self._unsub_keypad_intent = None
        self._unsub_tag_scanned = None
        self._unsub_device_registry = None
        self._enrollment_timeout_task: asyncio.Task | None = None
        self._unknown_rfid_until: dict[str, Any] = {}
        self._unknown_fingerprint_until: dict[str, Any] = {}
        self._credential_scan_cooldowns: dict[str, Any] = {}
        self._enrollment_scan_debounce: dict[str, Any] = {}
        self._tag_scan_nonces: dict[str, Any] = {}
        self._credential_auth_session: dict[str, Any] | None = None
        self._credential_auth_timeout_task: asyncio.Task | None = None
        self._credential_feedback: dict[str, Any] | None = None
        self._reader_feedback_results: dict[str, dict[str, Any]] = {}
        self._scan_test = CredentialScanTest()
        self._fingerprint_vault = FingerprintModuleVault(hass)
        self._pending_fingerprint_matches = PendingFingerprintMatches()
        self._fingerprint_operation_waiters: dict[str, dict[str, Any]] = {}
        self._fingerprint_hardware_locks: dict[str, asyncio.Lock] = {}
        self._fingerprint_workflow_locks: dict[str, _ReentrantAsyncLock] = {}
        self._fingerprint_reverify_tasks: dict[str, asyncio.Task] = {}
        self._fingerprint_reverify_pending: set[str] = set()
        self._fingerprint_reverify_attempts: dict[str, float] = {}
        self._fingerprint_verified_runtime: dict[str, dict[str, Any]] = {}
        self._fingerprint_reconnect_runtime: dict[str, dict[str, Any]] = {}
        self._fingerprint_enrollment_snapshots: dict[str, dict[str, Any]] = {}
        self._lifecycle_lock = asyncio.Lock()
        self._enrollment_mutation_lock = _ReentrantAsyncLock()
        # A reader can deliver the same pending action more than once (for
        # example after an MQTT reconnect). Serialize resolution and
        # consumption so two valid credentials cannot execute one request.
        self._credential_action_lock = _ReentrantAsyncLock()
        # Per reader, the action tag that waits for the person's own tag.
        self._waiting_action_tags: dict[str, dict[str, Any]] = {}
        self._tearing_down = False

    def _tag_material_candidate(self, presentation: dict[str, Any]) -> dict[str, Any]:
        """Build protected lookup material while keeping raw NDEF runtime-only."""
        uid = normalize_nfc_uid(presentation.get("value"))
        if not uid:
            tag_id = str(presentation.get("value") or "").strip()
            opaque_format = presentation.get("alias_format")
            if opaque_format in {"ha_tag_id", "external_uid"} and tag_id:
                # Home Assistant tag IDs (normally the UUID HA writes to the
                # tag, or a user-chosen name) and scanned codes are opaque,
                # not ISO 14443 UIDs. They carry no UID material to bind, so
                # they match by their hashed alias exactly as enrolled.
                return {
                    "version": 1,
                    "mode": "uid_only",
                    "valid": True,
                    "reason": None,
                    "canonicalization_version": TAG_MATERIAL_CANONICALIZATION_VERSION,
                    "uid_hash": self.storage.tag_material_hash(opaque_format, tag_id),
                    "uid_byte_length": None,
                    "ha_tag_uuid_hash": None,
                    "ndef_fingerprint": None,
                    "composite_hash": None,
                    "has_ha_tag_uuid": False,
                    "ndef_record_count": 0,
                    "tag_technology": str(presentation.get("tag_technology") or "unknown")[:64],
                    "composite_available": False,
                }
            return {"mode": "uid_only", "valid": False, "reason": "invalid_rfid_uid"}
        uid_hash = self.storage.tag_material_hash("uid", uid)
        base = {
            "version": 1,
            "mode": "uid_only",
            "valid": True,
            "reason": None,
            "canonicalization_version": TAG_MATERIAL_CANONICALIZATION_VERSION,
            "uid_hash": uid_hash,
            "uid_byte_length": len(uid) // 2,
            "ha_tag_uuid_hash": None,
            "ndef_fingerprint": None,
            "composite_hash": None,
            "has_ha_tag_uuid": False,
            "ndef_record_count": 0,
            "tag_technology": str(
                presentation.get("tag_technology") or "unknown"
            )[:64],
            "composite_available": False,
        }
        try:
            contract_version = int(presentation.get("scan_contract_version") or 1)
        except (TypeError, ValueError):
            contract_version = 0
        if contract_version < TAG_SCAN_CONTRACT_VERSION:
            base["reason"] = "reader_cannot_verify_composite"
            return base
        if str(presentation.get("reader_channel") or "").lower() != "pn532":
            base["reason"] = "reader_cannot_verify_composite"
            return base
        reader = presentation.get("reader")
        capabilities = (
            reader.get("capabilities")
            if isinstance(reader, dict) and isinstance(reader.get("capabilities"), dict)
            else {}
        )
        if not capabilities.get("composite_tag_verification"):
            base["reason"] = "reader_cannot_verify_composite"
            return base

        status = str(presentation.get("ndef_status") or "").strip().lower()
        if status not in _NDEF_STATUSES:
            base.update({"valid": False, "reason": "ndef_status_invalid"})
            return base
        if status in {"malformed", "too_large"}:
            base.update({"valid": False, "reason": f"ndef_{status}"})
            return base
        if status != "read":
            base["reason"] = "ndef_unavailable"
            return base
        ndef_hex = str(presentation.get("ndef_hex") or "").strip().lower()
        if (
            not ndef_hex
            or len(ndef_hex) % 2
            or len(ndef_hex) > MAX_NDEF_BYTES * 2
            or re.search(r"[^0-9a-f]", ndef_hex)
        ):
            base.update({"valid": False, "reason": "ndef_malformed"})
            return base
        try:
            record_count = int(presentation.get("ndef_record_count") or 0)
        except (TypeError, ValueError):
            record_count = -1
        if record_count < 1 or record_count > MAX_NDEF_RECORDS:
            base.update({"valid": False, "reason": "ndef_record_count_invalid"})
            return base
        raw_ha_tag_uuid = str(presentation.get("ha_tag_uuid") or "").strip()
        ha_tag_uuid = normalize_ha_tag_uuid(raw_ha_tag_uuid)
        if raw_ha_tag_uuid and not ha_tag_uuid:
            base.update({"valid": False, "reason": "ha_tag_uuid_invalid"})
            return base
        ndef_fingerprint = self.storage.tag_material_hash("ndef", ndef_hex)
        ha_tag_uuid_hash = (
            self.storage.tag_material_hash("ha-tag-uuid", ha_tag_uuid)
            if ha_tag_uuid
            else None
        )
        composite_material = json.dumps(
            {
                "canonicalization_version": TAG_MATERIAL_CANONICALIZATION_VERSION,
                "uid": uid,
                "ha_tag_uuid": ha_tag_uuid,
                "ndef_hex": ndef_hex,
            },
            sort_keys=True,
            separators=(",", ":"),
        )
        base.update({
            "mode": "uid_ndef_composite",
            "reason": None,
            "composite_available": True,
            "ha_tag_uuid_hash": ha_tag_uuid_hash,
            "ndef_fingerprint": ndef_fingerprint,
            "composite_hash": self.storage.tag_material_hash(
                "composite", composite_material
            ),
            "has_ha_tag_uuid": bool(ha_tag_uuid),
            "ndef_record_count": record_count,
        })
        return base

    def _accept_tag_scan_nonce(self, presentation: dict[str, Any]) -> bool:
        try:
            contract_version = int(presentation.get("scan_contract_version") or 1)
        except (TypeError, ValueError):
            return False
        if contract_version < TAG_SCAN_CONTRACT_VERSION:
            return True
        nonce = str(presentation.get("scan_nonce") or "").strip()[:128]
        reader_id = str(presentation.get("reader_id") or "unknown")
        if not nonce:
            return False
        now = utcnow()
        for key, expires_at in list(self._tag_scan_nonces.items()):
            if expires_at <= now:
                self._tag_scan_nonces.pop(key, None)
        key = f"{reader_id}:{nonce}"
        if key in self._tag_scan_nonces:
            return False
        while len(self._tag_scan_nonces) >= MAX_TAG_SCAN_NONCES:
            self._tag_scan_nonces.pop(next(iter(self._tag_scan_nonces)), None)
        self._tag_scan_nonces[key] = now + timedelta(seconds=TAG_SCAN_NONCE_SECONDS)
        return True

    def _create_observed_task(
        self,
        attribute: str,
        coro,
        *,
        name: str,
        context: str,
    ) -> asyncio.Task:
        creator = getattr(self.hass, "async_create_task", None)
        try:
            task = creator(coro) if callable(creator) else asyncio.create_task(coro, name=name)
        except Exception:
            close = getattr(coro, "close", None)
            if callable(close):
                close()
            raise
        setattr(self, attribute, task)

        def _done(done_task: asyncio.Task) -> None:
            if getattr(self, attribute, None) is done_task:
                setattr(self, attribute, None)
            if done_task.cancelled():
                return
            try:
                error = done_task.exception()
            except Exception:
                _LOGGER.exception(
                    "home_alarm: credential task result retrieval failed context=%s",
                    context,
                )
                return
            if error is not None:
                _LOGGER.error(
                    "home_alarm: credential task failed context=%s error_type=%s",
                    context,
                    type(error).__name__,
                    exc_info=(type(error), error, error.__traceback__),
                )

        task.add_done_callback(_done)
        return task

    async def async_ensure_esphome_reader(
        self,
        managed_device_id: str,
        *,
        esphome_node_name: str | None = None,
        credential_inputs: set[str] | list[str] | tuple[str, ...] | None = None,
        firmware_manifest: dict[str, Any] | None = None,
        persist: bool = True,
        owner_incarnation_id: str | None = None,
        reader_id: str | None = None,
        allow_create: bool = False,
    ) -> dict | None:
        """Return or explicitly create the current reader projection.

        Heartbeats and enrollment must never mint an enabled/trusted reader.
        Creation is an administrator register action (`allow_create=True`) and
        always starts disabled and untrusted.
        """
        managed_id = str(managed_device_id or "").strip()
        if not managed_id:
            return None
        managed_device = self.storage.find_managed_esphome_device(managed_id)
        if (
            not isinstance(managed_device, dict)
            or str(managed_device.get("role") or "") not in {"alarm_panel", "credential_reader"}
            or not managed_device.get("enabled", True)
        ):
            # A late service/event from a removed or repurposed device must not
            # recreate a trusted reader after source-owner reconciliation.
            return None
        current_owner = str(managed_device.get("owner_incarnation_id") or "")
        expected_owner = str(owner_incarnation_id or "").strip()
        if expected_owner and current_owner and not hmac.compare_digest(
            expected_owner, current_owner
        ):
            return None
        owner_incarnation_id = current_owner or expected_owner
        if reader_id:
            exact = self.storage.find_credential_reader_exact(
                reader_id, owner_incarnation_id
            )
            if not exact:
                # The registration candidate carries the deterministic,
                # server-issued ID that does not exist until this explicit
                # create commits. No other unknown client-supplied ID may
                # fall back to the device's current projection.
                if not allow_create or not hmac.compare_digest(
                    str(reader_id), _esphome_reader_id(owner_incarnation_id)
                ):
                    return None
            else:
                binding = exact.get("source_binding") if isinstance(
                    exact.get("source_binding"), dict
                ) else {}
                if str(binding.get("device_id") or "") != managed_id:
                    return None
        incarnation_changes = self.storage.backfill_fingerprint_owner_incarnation(
            managed_id, owner_incarnation_id
        )
        advertised_inputs = None if credential_inputs is None else sorted({
            str(value or "").strip().lower()
            for value in credential_inputs
            if str(value or "").strip().lower() in {
                "rc522", "pn532", "pn532_ndef_v2", "fingerprint"
            }
        })
        inferred_inputs = self._managed_esphome_credential_inputs(managed_device)
        inputs = advertised_inputs or sorted(inferred_inputs)
        if not inputs:
            inputs = ["fingerprint"] if allow_create else []
        resolved_node_name = str(
            esphome_node_name or managed_device.get("esphome_node_name") or ""
        ).strip()
        suggested_name = str(
            managed_device.get("name")
            or managed_device.get("label")
            or resolved_node_name.replace("_", " ").replace("-", " ").title()
            or f"ESPHome credential reader {managed_id[-6:]}"
        ).strip()
        legacy_reader_name = f"ESPHome tag reader {managed_id[-6:]}"
        reader = None
        if reader_id:
            reader = self.storage.find_credential_reader_exact(
                reader_id, owner_incarnation_id
            )
        if reader is None:
            reader = self.storage.find_credential_reader_by_source(
                "esphome",
                "device_id",
                managed_id,
                owner_incarnation_id=owner_incarnation_id,
            )
        if reader:
            previous_reader = copy.deepcopy(reader)
            capabilities = dict(reader.get("capabilities") or {})
            capabilities_changed = False
            protection_changed = False
            name_changed = (
                str(reader.get("name") or "").strip() in {"", legacy_reader_name}
                and str(reader.get("name") or "").strip() != suggested_name
            )
            current_protection = dict(
                reader.get("fingerprint_module_protection") or {}
            )
            observed_method = ""
            observed_stage = 1
            if isinstance(firmware_manifest, dict) and firmware_manifest.get("valid"):
                observed_method = str(firmware_manifest.get("security_method") or "")
                observed_stage = int(firmware_manifest.get("native_stage") or 1)
                capabilities_changed = (
                    capabilities.get("fingerprint_security_method") != observed_method
                    or capabilities.get("fingerprint_native_stage") != observed_stage
                )
                capabilities["fingerprint_security_method"] = observed_method
                capabilities["fingerprint_native_stage"] = observed_stage
            if advertised_inputs and capabilities.get("credential_inputs") != advertised_inputs:
                capabilities_changed = True
                capabilities["credential_inputs"] = advertised_inputs
                capabilities["accepted_formats"] = [
                    *(["rfid_uid"] if set(advertised_inputs).intersection({"rc522", "pn532"}) else []),
                    *(["fingerprint_template"] if "fingerprint" in advertised_inputs else []),
                ]
                composite = {
                    "pn532", "pn532_ndef_v2"
                }.issubset(set(advertised_inputs))
                capabilities.update({
                    "hardware_uid": bool(
                        set(advertised_inputs).intersection({"rc522", "pn532"})
                    ),
                    "ndef_message": composite,
                    "ha_tag_uuid": composite,
                    "composite_tag_verification": composite,
                    "scan_contract_version": 2 if composite else 1,
                })
            source_binding = dict(
                reader.get("source_binding") if isinstance(reader.get("source_binding"), dict) else {}
            )
            binding_changed = False
            for field, value in (
                ("device_id", managed_id),
                ("ha_device_id", str(managed_device.get("ha_device_id") or "")),
                ("node_name", resolved_node_name),
            ):
                if value and str(source_binding.get(field) or "") != value:
                    source_binding[field] = value
                    binding_changed = True
            aliases = list(reader.get("reader_id_aliases") or [])
            legacy_id = f"esphome_tag_{_reader_id_part(managed_id)}"
            if (
                str(reader.get("reader_id") or "") != legacy_id
                and legacy_id not in aliases
            ):
                aliases.append(legacy_id)
                binding_changed = True
            if (
                capabilities_changed
                or protection_changed
                or name_changed
                or binding_changed
            ):
                updated_reader = dict(reader)
                updated_reader["capabilities"] = capabilities
                updated_reader["source_binding"] = source_binding
                updated_reader["reader_id_aliases"] = aliases
                if name_changed:
                    updated_reader["name"] = suggested_name
                if advertised_inputs:
                    allowed_kinds = list(updated_reader.get("allowed_credential_kinds") or ["tag_identity"])
                    if "fingerprint" in advertised_inputs and "fingerprint" not in allowed_kinds:
                        allowed_kinds.append("fingerprint")
                    updated_reader["allowed_credential_kinds"] = allowed_kinds
                reader = self.storage.upsert_credential_reader(updated_reader)
            if (
                capabilities_changed
                or protection_changed
                or name_changed
                or binding_changed
                or incarnation_changes
            ) and persist:
                self.storage.append_config_audit(
                    category="credentials",
                    action="reconciled",
                    target_type="credential_reader",
                    target_id=str(reader.get("reader_id") or ""),
                    target_name=reader.get("name"),
                    before=previous_reader,
                    after=copy.deepcopy(reader),
                    metadata={"source": "esphome_reader_reconciliation"},
                )
                await self.storage.save(
                    emit_config_changed=True,
                    changed_domains={"credentials", "esphome"},
                    change_source="esphome_reader_reconciliation",
                    operation="esphome_reader_reconciliation",
                )
            return reader
        if not allow_create:
            return None
        reader = self.storage.upsert_credential_reader({
            "reader_id": _esphome_reader_id(owner_incarnation_id),
            "reader_id_aliases": [f"esphome_tag_{_reader_id_part(managed_id)}"],
            "name": suggested_name,
            "enabled": False,
            "lifecycle_state": "disabled",
            "source_type": "esphome",
            "source_binding": {
                "device_id": managed_id,
                "ha_device_id": str(managed_device.get("ha_device_id") or ""),
                "node_name": resolved_node_name,
                "normalization": "upper_hex",
            },
            "owner_incarnation_id": owner_incarnation_id,
            "capabilities": {
                "accepted_formats": [
                    *(["rfid_uid"] if set(inputs).intersection({"rc522", "pn532"}) else []),
                    *(["fingerprint_template"] if "fingerprint" in inputs else []),
                ],
                "normalization": "upper_hex",
                "credential_inputs": inputs,
                "hardware_uid": bool(set(inputs).intersection({"rc522", "pn532"})),
                "ndef_message": {"pn532", "pn532_ndef_v2"}.issubset(set(inputs)),
                "ha_tag_uuid": {"pn532", "pn532_ndef_v2"}.issubset(set(inputs)),
                "composite_tag_verification": {
                    "pn532", "pn532_ndef_v2"
                }.issubset(set(inputs)),
                "scan_contract_version": (
                    2 if {"pn532", "pn532_ndef_v2"}.issubset(set(inputs)) else 1
                ),
                **({
                    "fingerprint_security_method": str(
                        firmware_manifest.get("security_method") or ""
                    ),
                    "fingerprint_native_stage": int(
                        firmware_manifest.get("native_stage") or 1
                    ),
                } if isinstance(firmware_manifest, dict) and firmware_manifest.get("valid") else {}),
            },
            "operation_mode": "identity_only",
            "trust_level": "untrusted",
            "security_capability": "untrusted",
            "authentication_policy": "tag_only",
            "authorization_policy": {
                "behavior": "identify_only",
                "trust_level": "untrusted",
            },
            "allowed_user_roles": ["admin", "user"],
            "allowed_credential_kinds": [
                "tag_identity",
                *(["fingerprint"] if "fingerprint" in inputs else []),
            ],
            "scan_cooldown_seconds": 2,
            "enrollment_enabled": True,
            "location": managed_device.get("area") or managed_device.get("location") or "",
        })
        if persist:
            self.storage.append_config_audit(
                category="credentials",
                action="created",
                target_type="credential_reader",
                target_id=str(reader.get("reader_id") or ""),
                target_name=reader.get("name"),
                before=None,
                after=copy.deepcopy(reader),
                metadata={"source": "esphome_reader_discovery"},
            )
            await self.storage.save(
                emit_config_changed=True,
                changed_domains={"credentials", "esphome"},
                change_source="esphome_reader_discovery",
                operation="esphome_reader_discovery",
            )
        return reader

    @staticmethod
    def _managed_esphome_credential_inputs(device: dict[str, Any]) -> set[str]:
        """Return credential inputs explicitly owned by a managed node."""
        allowed = {"rc522", "pn532", "pn532_ndef_v2", "fingerprint"}
        capabilities = device.get("capabilities")
        inputs: set[str] = set()
        if isinstance(capabilities, dict):
            inputs.update(
                str(value or "").strip().lower()
                for value in (capabilities.get("credential_inputs") or [])
                if str(value or "").strip().lower() in allowed
            )
        if inputs:
            return inputs
        services = device.get("services") if isinstance(device.get("services"), dict) else {}
        outgoing = {
            str(value or "").strip()
            for value in (services.get("outgoing") or [])
            if str(value or "").strip()
        }
        if outgoing.intersection({
            "fingerprint_enroll",
            "fingerprint_module_control",
            "fingerprint_status_request",
        }):
            inputs.add("fingerprint")
        incoming = {
            str(value or "").strip()
            for value in (services.get("incoming") or [])
            if str(value or "").strip()
        }
        if incoming.intersection({"credential_scan", "credential_scan_v2"}):
            inputs.update({"pn532"})
        return inputs

    def _esphome_reader_candidate_state(
        self,
        device: dict[str, Any],
        reader: dict[str, Any] | None,
        *,
        stale: bool = False,
        suppressed: bool = False,
    ) -> tuple[str, list[str]]:
        owner = str(device.get("owner_incarnation_id") or "")
        if suppressed:
            return "suppressed", ["forget_and_add"]
        if stale:
            return "stale_incarnation", ["retire_and_add"]
        if reader is None:
            return "not_registered", ["add_to_reader_bindings"]
        lifecycle = str(reader.get("lifecycle_state") or "active")
        enabled = reader.get("enabled") is not False
        esphome_manager = self.hass.data.get(DOMAIN, {}).get("esphome_manager")
        contract = (
            esphome_manager.fingerprint_runtime_contract(
                str(device.get("managed_id") or ""),
                owner_incarnation_id=owner,
            )
            if esphome_manager is not None
            and hasattr(esphome_manager, "fingerprint_runtime_contract")
            else {}
        )
        offline = contract.get("online") is False or contract.get("reason") == "fingerprint_reader_offline"
        if lifecycle in {"removed", "orphaned", "replaced"}:
            return "excluded_current", ["restore"]
        if offline:
            return "offline", ["diagnose"]
        if not enabled or lifecycle == "disabled":
            return "disabled_current", ["enable", "open"]
        return "active_current", ["open"]

    def managed_esphome_reader_candidates(self) -> list[dict[str, Any]]:
        """List managed ESPHome credential sources eligible for projection."""
        manager = self.storage.get_esphome_manager()
        candidates: list[dict[str, Any]] = []
        from .resource_lifecycle import resource_is_suppressed
        for managed_id, device in (manager.get("devices") or {}).items():
            if not isinstance(device, dict) or not device.get("enabled", True):
                continue
            if str(device.get("role") or "") not in {"alarm_panel", "credential_reader"}:
                continue
            inputs = self._managed_esphome_credential_inputs(device)
            if not inputs:
                continue
            owner = str(device.get("owner_incarnation_id") or "")
            current = self.storage.find_credential_reader_by_source(
                "esphome", "device_id", str(managed_id),
                owner_incarnation_id=owner,
            )
            stale = None
            if current is None:
                stale = self.storage.find_credential_reader_by_source(
                    "esphome", "device_id", str(managed_id),
                )
                if stale and hmac.compare_digest(
                    str(stale.get("owner_incarnation_id") or ""), owner
                ):
                    current = stale
                    stale = None
            proposed_id = _esphome_reader_id(owner)
            suppressed = resource_is_suppressed(
                self.storage.data,
                "credential_reader",
                resource_id=proposed_id,
                source_identity=proposed_id,
            ) or resource_is_suppressed(
                self.storage.data,
                "credential_reader",
                resource_id=f"esphome_tag_{_reader_id_part(str(managed_id))}",
                source_identity=f"esphome_tag_{_reader_id_part(str(managed_id))}",
            )
            state, allowed = self._esphome_reader_candidate_state(
                {**device, "managed_id": managed_id},
                current,
                stale=bool(stale) and current is None,
                suppressed=bool(suppressed) and current is None,
            )
            reader = current or stale
            candidates.append({
                "managed_device_id": str(managed_id),
                "owner_incarnation_id": owner,
                "ha_device_id": str(device.get("ha_device_id") or ""),
                "name": str(
                    device.get("name")
                    or device.get("label")
                    or device.get("esphome_node_name")
                    or managed_id
                ),
                "node": str(device.get("esphome_node_name") or ""),
                "node_name": str(device.get("esphome_node_name") or ""),
                "credential_inputs": sorted(inputs),
                "registered": bool(current),
                "reader_id": str((current or {}).get("reader_id") or proposed_id),
                "lifecycle_state": (
                    str(reader.get("lifecycle_state") or "active") if reader else None
                ),
                "enabled": None if current is None else current.get("enabled") is not False,
                "candidate_state": state,
                "allowed_actions": allowed,
                "reader_ref": {
                    "reader_id": str((current or {}).get("reader_id") or proposed_id),
                    "managed_device_id": str(managed_id),
                    "owner_incarnation_id": owner,
                    "ha_device_id": str(device.get("ha_device_id") or ""),
                    "node_name": str(device.get("esphome_node_name") or ""),
                },
            })
        return sorted(
            candidates,
            key=lambda row: (row["name"].casefold(), row["managed_device_id"]),
        )

    async def async_register_managed_esphome_reader(
        self,
        managed_device_id: str,
        *,
        persist: bool = True,
        owner_incarnation_id: str | None = None,
        reader_id: str | None = None,
        candidate_action: str | None = None,
    ) -> dict:
        """Create the current projection without reviving retired credentials."""
        managed_id = str(managed_device_id or "").strip()
        candidate = next(
            (
                row
                for row in self.managed_esphome_reader_candidates()
                if row["managed_device_id"] == managed_id
            ),
            None,
        )
        if not candidate:
            raise KeyError("Managed ESPHome credential reader not found")
        expected_owner = str(
            owner_incarnation_id or candidate.get("owner_incarnation_id") or ""
        )
        if expected_owner and not hmac.compare_digest(
            expected_owner, str(candidate.get("owner_incarnation_id") or "")
        ):
            raise ValueError("fingerprint_reader_incarnation_stale")
        action = str(candidate_action or "").strip() or None
        allowed = list(candidate.get("allowed_actions") or [])
        if not action and candidate.get("candidate_state") == "stale_incarnation":
            action = "retire_and_add"
        if action and allowed and action not in allowed:
            raise ValueError("esphome_reader_candidate_action_denied")
        if action == "retire_and_add":
            stale = self.storage.find_credential_reader_by_source(
                "esphome", "device_id", managed_id
            )
            if stale and not hmac.compare_digest(
                str(stale.get("owner_incarnation_id") or ""),
                expected_owner,
            ):
                self.storage.remove_credential_reader(
                    str(stale.get("reader_id") or ""),
                    reason="stale_incarnation",
                )
        if action == "forget_and_add":
            from .resource_lifecycle import ensure_resource_lifecycle, resource_key
            registry = ensure_resource_lifecycle(self.storage.data, migrate=False)
            tombstones = registry.get("tombstones") if isinstance(registry, dict) else None
            if isinstance(tombstones, dict):
                tombstones.pop(
                    resource_key(
                        "credential_reader",
                        str(candidate.get("reader_id") or ""),
                    ),
                    None,
                )
        if action == "restore" and candidate.get("reader_id"):
            return self.storage.restore_credential_reader(str(candidate["reader_id"]))
        if action == "enable" and candidate.get("reader_id"):
            existing = self.storage.find_credential_reader(str(candidate["reader_id"]))
            if not existing:
                raise KeyError("Reader not found")
            updated = dict(existing)
            updated["enabled"] = True
            updated["lifecycle_state"] = "active"
            return self.storage.upsert_credential_reader(updated)
        reader = await self.async_ensure_esphome_reader(
            managed_id,
            esphome_node_name=candidate.get("node"),
            credential_inputs=set(candidate.get("credential_inputs") or []),
            owner_incarnation_id=expected_owner,
            reader_id=str(reader_id or candidate.get("reader_id") or ""),
            allow_create=True,
            persist=persist,
        )
        if not reader:
            raise ValueError("Managed ESPHome credential reader is not eligible")
        return reader

    async def async_reconcile_managed_esphome_reader_projections(self) -> dict:
        """Report missing projections without recreating trusted readers."""
        missing = [
            str(row.get("reader_id") or row["managed_device_id"])
            for row in self.managed_esphome_reader_candidates()
            if row.get("candidate_state") in {
                "not_registered", "stale_incarnation", "suppressed"
            }
        ]
        return {"changed": False, "added_reader_ids": [], "missing_reader_ids": missing}

    async def async_fingerprint_enrollment_preflight(
        self,
        managed_device_id: str,
        *,
        reader_id: str | None = None,
        owner_incarnation_id: str | None = None,
    ) -> dict[str, Any]:
        """Prove live firmware readiness without mutating module security."""
        manager = self.hass.data.get(DOMAIN, {}).get("esphome_manager")
        refresh = getattr(manager, "async_refresh_fingerprint_runtime", None)
        contract_getter = getattr(manager, "fingerprint_runtime_contract", None)
        if not callable(contract_getter) and not callable(refresh):
            raise ValueError("fingerprint_reader_offline")
        if callable(refresh):
            try:
                contract = await refresh(
                    managed_device_id, owner_incarnation_id=owner_incarnation_id
                )
            except TypeError:
                contract = await refresh(managed_device_id)
        else:
            try:
                contract = contract_getter(
                    managed_device_id, owner_incarnation_id=owner_incarnation_id
                )
            except TypeError:
                contract = contract_getter(managed_device_id)
        manifest = contract.get("manifest") or {}
        method = str(manifest.get("security_method") or "")
        reason = str(contract.get("reason") or "fingerprint_reader_not_ready")
        if not contract.get("ready") and not (
            uses_enhanced_fingerprint_component(method)
            and contract.get("firmware_ready") is True
        ):
            raise ValueError(reason)
        if method not in FINGERPRINT_SECURITY_METHODS:
            raise ValueError("fingerprint_security_method_incompatible")

        ensure_callback = getattr(manager, "async_ensure_managed_incoming_service", None)
        if uses_enhanced_fingerprint_component(method):
            callback_ready = False
            if callable(ensure_callback):
                try:
                    callback_ready = await ensure_callback(
                        managed_device_id, "fingerprint_module_result"
                    )
                except (asyncio.CancelledError, TimeoutError):
                    raise
                except Exception:
                    callback_ready = False
            if not callback_ready:
                raise ValueError("fingerprint_module_result_callback_unavailable")

        reader = await self.async_ensure_esphome_reader(
            managed_device_id,
            credential_inputs={"fingerprint"},
            firmware_manifest=manifest,
            owner_incarnation_id=owner_incarnation_id,
            reader_id=reader_id,
            allow_create=False,
            persist=False,
        )
        if not reader:
            raise ValueError("fingerprint_reader_not_found")
        if str(reader.get("lifecycle_state") or "active") not in {"active"}:
            raise ValueError("fingerprint_reader_not_ready")
        if reader.get("enabled") is False:
            raise ValueError("fingerprint_reader_disabled")
        protection = dict(reader.get("fingerprint_module_protection") or {})
        expected = str(protection.get("security_method") or method)
        has_binding = bool(
            protection.get("module_binding_id")
            or protection.get("secret_ref")
            or protection.get("last_verified_at")
        )
        if has_binding and expected and expected != method:
            raise ValueError("fingerprint_firmware_method_mismatch")

        if uses_enhanced_fingerprint_component(method):
            state = str(protection.get("state") or "")
            if state != "protected_verified":
                raise ValueError(
                    "fingerprint_module_provisioning_required"
                    if state in {"provisioning_required", "provisioning", ""}
                    else (
                        state if str(state).startswith("fingerprint_")
                        else f"fingerprint_module_{state or 'verification_unavailable'}"
                    )
                )
            # Enrollment readiness must authenticate the module now. A fresh
            # firmware manifest and Grow initialization alone do not prove that
            # the vaulted security tuple still controls this module.
            await self.async_verify_fingerprint_module(
                managed_device_id,
                reader_id=str(reader.get("reader_id") or "") or None,
                owner_incarnation_id=str(reader.get("owner_incarnation_id") or "") or None,
                persist=False,
            )
            if self._fingerprint_pending_slots(managed_device_id):
                await self._async_finish_pending_fingerprint_slots(managed_device_id)
                reader, protection = self._fingerprint_protection_identity(
                    managed_device_id,
                    reader_id=str(reader.get("reader_id") or "") or None,
                    owner_incarnation_id=str(reader.get("owner_incarnation_id") or "") or None,
                )
        elif method == "native_two_flash":
            if int(manifest.get("native_stage") or 1) != 2:
                raise ValueError("fingerprint_native_stage_two_required")
        occupied = []
        inventory = protection.get("expected_inventory") if isinstance(
            protection.get("expected_inventory"), dict
        ) else {}
        for value in inventory.get("occupied_slots") or []:
            try:
                slot = int(value)
            except (TypeError, ValueError):
                continue
            if slot >= 0:
                occupied.append(slot)
        restorable = []
        unbound = []
        owner = str(reader.get("owner_incarnation_id") or "")
        for slot in occupied:
            user, credential = self._fingerprint_slot_owner(managed_device_id, slot, owner)
            if user and credential:
                restorable.append(slot)
            else:
                unbound.append(slot)
        return {
            "reader": reader,
            "protection": protection,
            "security_method": method,
            "native_stage": int(manifest.get("native_stage") or 1),
            "occupied_slots": occupied,
            "restorable_slots": restorable,
            "unbound_slots": unbound,
            # Existing templates stay unless the administrator asks otherwise.
            "template_policy_required": False,
            "default_template_policy": "fresh",
            "warning": (
                "fingerprint_unprotected_native_warning"
                if method == "unprotected_native" else None
            ),
            "physical_delete_supported": "delete" in set(
                manifest.get("operations") or []
            ),
            "component_version": str(manifest.get("component_version") or "") or None,
            "protocol_version": int(manifest.get("protocol_version") or 0),
        }

    def _next_free_physical_fingerprint_slot(
        self, managed_device_id: str, preflight: dict[str, Any]
    ) -> int | None:
        """Choose a slot absent from both the live module and logical records."""
        occupied = {int(value) for value in preflight.get("occupied_slots") or []}
        capacity = int(
            ((preflight.get("protection") or {}).get("expected_inventory") or {}).get(
                "capacity"
            )
            or 0
        )
        if capacity <= 0:
            if uses_enhanced_fingerprint_component(
                str(preflight.get("security_method") or "")
            ):
                return None
            capacity = FINGERPRINT_NATIVE_DEFAULT_CAPACITY
        occupied |= self._fingerprint_pending_slots(managed_device_id)
        owner = str((preflight.get("reader") or {}).get("owner_incarnation_id") or "")
        for slot in range(capacity):
            if slot in occupied:
                continue
            user, credential = self._fingerprint_slot_owner(managed_device_id, slot, owner)
            if not user and not credential:
                return slot
        return None

    def _fingerprint_slot_owner(
        self, managed_device_id: str, slot: int, owner_incarnation_id: str
    ) -> tuple[dict | None, dict | None]:
        """Return who a slot belongs to, including a disabled fingerprint."""
        lookup = getattr(self.storage, "find_user_by_fingerprint", None)
        if not callable(lookup):
            return None, None
        return lookup(
            managed_device_id,
            slot,
            owner_incarnation_id=owner_incarnation_id or None,
            include_disabled=True,
        )

    def _fingerprint_pending_slots(self, managed_device_id: str) -> set[int]:
        """Return slots with an unfinished enrollment or template deletion."""
        lookup = getattr(self.storage, "fingerprint_module_protection_for_device", None)
        if not callable(lookup):
            return set()
        _reader, protection = lookup(managed_device_id)
        return set((protection or {}).get("pending_slots") or [])

    def _set_fingerprint_slot_pending(
        self, managed_device_id: str, slot: int, pending: bool
    ) -> None:
        """Note a slot before hardware changes it, and clear it once settled."""
        slots = self._fingerprint_pending_slots(managed_device_id)
        if (int(slot) in slots) is pending:
            return
        lookup = getattr(self.storage, "fingerprint_module_protection_for_device", None)
        _reader, protection = lookup(managed_device_id) if callable(lookup) else (None, None)
        if not protection:
            return
        protection = dict(protection)
        protection["pending_slots"] = sorted(slots ^ {int(slot)})
        self.storage.update_fingerprint_module_protection(managed_device_id, protection)

    @staticmethod
    def _accept_pending_fingerprint_slot_change(
        protection: dict[str, Any], observed: dict[str, Any]
    ) -> bool:
        """Accept the one slot an interrupted enrollment or deletion changed.

        Without its journal entry, any other difference stays untrusted.
        """
        expected = protection.get("expected_inventory") or {}
        changed = set(expected.get("occupied_slots") or []) ^ set(
            observed.get("occupied_slots") or []
        )
        if (
            not expected.get("digest")
            or len(changed) != 1
            or not changed <= set(protection.get("pending_slots") or [])
            or any(
                int(expected.get(field) or 0) != int(observed.get(field) or 0)
                for field in ("capacity", "security_level")
            )
        ):
            return False
        protection["expected_inventory"] = observed
        return True

    def schedule_pending_fingerprint_slots(self, managed_device_id: str) -> None:
        """Settle unfinished slots now; an offline reader does it on reconnect."""
        if self._fingerprint_pending_slots(managed_device_id):
            self.schedule_fingerprint_module_readiness(managed_device_id, reconnect=True)

    async def _async_finish_pending_fingerprint_slots(self, managed_device_id: str) -> None:
        """Erase templates left by unfinished work from slots nobody owns."""
        for slot in sorted(self._fingerprint_pending_slots(managed_device_id)):
            runtime = self.storage.get_credential_runtime()
            if (
                runtime.get("active")
                and runtime.get("state") != "failed"
                and runtime.get("type") == "fingerprint"
                and str(runtime.get("managed_device_id") or "") == str(managed_device_id)
                and runtime.get("finger_id") == slot
            ):
                continue
            reader, protection = self.storage.fingerprint_module_protection_for_device(
                managed_device_id
            )
            if not reader or not protection:
                return
            enhanced = uses_enhanced_fingerprint_component(
                str(protection.get("security_method") or "")
            )
            owner = str(reader.get("owner_incarnation_id") or "")
            if enhanced and slot not in (
                (protection.get("expected_inventory") or {}).get("occupied_slots") or []
            ):
                # The template is gone, so nobody can still use this slot.
                self.storage.retire_fingerprint_slot(
                    managed_device_id, slot, reason="fingerprint_template_erased"
                )
            elif not self._fingerprint_slot_owner(managed_device_id, slot, owner)[1]:
                if "delete" not in self._live_fingerprint_operations(managed_device_id, owner):
                    return
                if not await self._call_panel_service(
                    managed_device_id, "fingerprint_delete", {"finger_id": str(slot)}
                ):
                    return
                if enhanced:
                    try:
                        await self._async_adopt_managed_fingerprint_inventory_change(
                            managed_device_id, removed_slot=slot
                        )
                    except (FingerprintVaultError, KeyError, TypeError, ValueError) as exc:
                        _LOGGER.warning(
                            "home_alarm: fingerprint slot cleanup will retry device=%s reason=%s",
                            managed_device_id,
                            str(exc)[:80],
                        )
                        return
            self._set_fingerprint_slot_pending(managed_device_id, slot, False)
            await self.storage.save(
                emit_config_changed=True,
                changed_domains={"credentials", "esphome"},
                change_source="fingerprint_slot_cleanup_finished",
            )

    def _live_fingerprint_operations(
        self, managed_device_id: str, owner_incarnation_id: str
    ) -> set[str]:
        """Return the operations the connected firmware offers right now."""
        manager = self.hass.data.get(DOMAIN, {}).get("esphome_manager")
        getter = getattr(manager, "fingerprint_runtime_contract", None)
        contract = (
            getter(managed_device_id, owner_incarnation_id=owner_incarnation_id or None)
            if callable(getter) else {}
        )
        if contract.get("online") is False:
            return set()
        return set((contract.get("manifest") or {}).get("operations") or [])

    async def _async_erase_fingerprint_templates_for_enrollment(
        self, managed_device_id: str, preflight: dict[str, Any]
    ) -> None:
        """Erase the verified inventory through managed per-slot actions."""
        slots = sorted({int(value) for value in preflight.get("occupied_slots") or []})
        if not slots:
            return
        if not preflight.get("physical_delete_supported"):
            raise ValueError("fingerprint_template_erase_not_supported")
        for slot in slots:
            self._set_fingerprint_slot_pending(managed_device_id, slot, True)
            await self.storage.save(emit_event=False)
            deleted = await self._call_panel_service(
                managed_device_id, "fingerprint_delete", {"finger_id": str(slot)}
            )
            if not deleted:
                raise ValueError("fingerprint_template_erase_failed")
            # Save this before the check below, whose answer can get lost.
            self.storage.retire_fingerprint_slot(
                managed_device_id, slot,
                reason="fingerprint_templates_erased_for_enrollment",
            )
            await self.storage.save(emit_event=False)
            # Persist each confirmed transition. A later failure therefore
            # cannot make RUBISE expect templates that were already erased.
            await self._async_adopt_managed_fingerprint_inventory_change(
                managed_device_id, removed_slot=slot
            )
        self.storage.suspend_fingerprint_bindings_for_device(
            managed_device_id, reason="fingerprint_templates_erased_for_enrollment"
        )
        await self.storage.save(
            emit_config_changed=True,
            changed_domains={"credentials", "esphome"},
            change_source="fingerprint_templates_erased_for_enrollment",
        )

    @_serialized_fingerprint_workflow
    async def async_fingerprint_slot_inventory(
        self,
        managed_device_id: str,
        *,
        reader_id: str | None = None,
        owner_incarnation_id: str | None = None,
    ) -> dict[str, Any]:
        """Return a freshly authenticated, credential-free slot inventory."""
        identity_kwargs = {
            "reader_id": reader_id, "owner_incarnation_id": owner_incarnation_id,
        }
        inventory_matches = True
        try:
            reader = await self.async_verify_fingerprint_module(
                managed_device_id, **identity_kwargs, persist=False
            )
            protection = dict(reader.get("fingerprint_module_protection") or {})
            inventory = dict(protection.get("expected_inventory") or {})
        except ValueError as exc:
            if str(exc) != "fingerprint_inventory_mismatch":
                raise
            # The password still authenticates this module. Show what it really
            # holds so that the unexpected templates can be reviewed.
            inventory_matches = False
            reader, protection = self._fingerprint_protection_identity(
                managed_device_id, **identity_kwargs
            )
            inventory = self._fingerprint_inventory_from_result(
                await self._async_read_fingerprint_inventory(managed_device_id, protection)
            )
        capacity = max(0, int(inventory.get("capacity") or 0))
        occupied = sorted({int(value) for value in inventory.get("occupied_slots") or []})
        owner = str(reader.get("owner_incarnation_id") or "")
        module_binding_id = str(protection.get("module_binding_id") or "")
        module_generation = int(protection.get("generation") or 0)
        slots = []
        for slot in occupied:
            user, identity, binding = (
                self.storage.find_credential_identity_by_fingerprint_binding(
                managed_device_id,
                slot,
                module_binding_id=module_binding_id,
                module_generation=module_generation,
                owner_incarnation_id=owner or None,
            )
            )
            if not (user and identity and binding):
                # A disabled or suspended fingerprint still owns its slot.
                user, identity = self._fingerprint_slot_owner(managed_device_id, slot, owner)
            bound = bool(user and identity)
            slots.append({
                "slot": slot,
                "bound": bound,
                "user_name": str((user or {}).get("name") or "") or None,
                "credential_label": str((identity or {}).get("label") or "") or None,
                "manual_delete_allowed": not bound,
            })
        esphome_manager = self.hass.data.get(DOMAIN, {}).get("esphome_manager")
        runtime_contract = (
            esphome_manager.fingerprint_runtime_contract(
                managed_device_id,
                owner_incarnation_id=owner or None,
            )
            if esphome_manager is not None
            and hasattr(esphome_manager, "fingerprint_runtime_contract")
            else {}
        )
        manifest = runtime_contract.get("manifest") or {}
        return {
            "managed_device_id": str(managed_device_id),
            "reader_id": str(reader.get("reader_id") or ""),
            "owner_incarnation_id": owner,
            "capacity": capacity,
            "occupied_count": len(occupied),
            "empty_count": max(0, capacity - len(occupied)),
            "bound_count": sum(1 for row in slots if row["bound"]),
            "unbound_count": sum(1 for row in slots if not row["bound"]),
            "occupied_slots": occupied,
            "slots": slots,
            "delete_supported": "delete" in set(manifest.get("operations") or []),
            "inventory_digest": str(inventory.get("digest") or ""),
            "inventory_matches": inventory_matches,
            "verified_at": utcnow().isoformat(timespec="seconds"),
        }

    @_serialized_fingerprint_workflow
    async def async_delete_unbound_fingerprint_slot(
        self,
        managed_device_id: str,
        slot: int,
        *,
        reader_id: str | None = None,
        owner_incarnation_id: str | None = None,
    ) -> dict[str, Any]:
        """Delete one live unbound slot and adopt only that verified change."""
        inventory = await self.async_fingerprint_slot_inventory(
            managed_device_id,
            reader_id=reader_id,
            owner_incarnation_id=owner_incarnation_id,
        )
        slot = int(slot)
        row = next((item for item in inventory["slots"] if item["slot"] == slot), None)
        if row is None:
            raise ValueError("fingerprint_slot_empty")
        if row.get("bound"):
            raise ValueError("fingerprint_slot_bound_use_credential_manager")
        if not inventory.get("delete_supported"):
            raise ValueError("fingerprint_slot_delete_not_supported")
        self._set_fingerprint_slot_pending(managed_device_id, slot, True)
        await self.storage.save(emit_event=False)
        deleted = await self._call_panel_service(
            managed_device_id, "fingerprint_delete", {"finger_id": str(slot)}
        )
        if not deleted:
            raise ValueError("fingerprint_slot_delete_failed")
        if inventory.get("inventory_matches", True):
            await self._async_adopt_managed_fingerprint_inventory_change(
                managed_device_id, removed_slot=slot
            )
        else:
            # Access returns only once the module holds exactly the templates
            # RUBISE expects.
            await self.async_reconcile_fingerprint_module(
                managed_device_id,
                automatic=False,
                reader_id=reader_id,
                owner_incarnation_id=owner_incarnation_id,
            )
        return await self.async_fingerprint_slot_inventory(
            managed_device_id,
            reader_id=reader_id,
            owner_incarnation_id=owner_incarnation_id,
        )

    async def async_setup(self) -> None:
        async with self._lifecycle_lock:
            self._tearing_down = False
            try:
                if self._unsub_keypad_intent is None:
                    self._unsub_keypad_intent = self.hass.bus.async_listen(
                        "home_alarm_esphome_keypad_intent",
                        self._handle_keypad_intent,
                    )
                if self._unsub_tag_scanned is None:
                    self._unsub_tag_scanned = self.hass.bus.async_listen(
                        "tag_scanned",
                        self._handle_tag_scanned,
                    )
                if self._unsub_device_registry is None:
                    self._unsub_device_registry = self.hass.bus.async_listen(
                        "device_registry_updated",
                        self._handle_device_registry_updated,
                    )
                try:
                    await self._fingerprint_vault.async_load()
                    recovery_reason = self._fingerprint_vault.recovery_required_reason
                    if recovery_reason:
                        await self.async_mark_fingerprint_vault_recovery_required(
                            recovery_reason
                        )
                    expired_quarantine = (
                        await self._fingerprint_vault.async_expire_quarantine()
                    )
                    if expired_quarantine:
                        _LOGGER.warning(
                            "home_alarm: hardware cleanup of %s removed fingerprint "
                            "module(s) expired; their passwords are kept so that "
                            "the modules can be added again",
                            len(expired_quarantine),
                        )
                except (FingerprintVaultError, OSError) as exc:
                    changed = False
                    for reader in self.storage.get_credential_identity_registry().get("readers", []) or []:
                        protection = reader.get("fingerprint_module_protection")
                        if not isinstance(protection, dict) or not protection.get("enabled"):
                            continue
                        protection["state"] = "recovery_required"
                        protection["failure_reason"] = str(exc)
                        changed = True
                    if changed:
                        await self.storage.save(emit_event=False)
                    _LOGGER.error(
                        "home_alarm: fingerprint protection vault unavailable; fingerprint authorization disabled reason=%s",
                        str(exc),
                    )
                await self.async_reconcile_reader_source_parity()
                await self.async_reconcile_managed_esphome_reader_projections()
                self._refresh_enrollment_timeout_task()
            except Exception:
                self._remove_listeners()
                self._cancel_timeout_tasks()
                raise

    async def async_teardown(self) -> None:
        async with self._lifecycle_lock:
            async with self._enrollment_mutation_lock:
                self._tearing_down = True
                self._remove_listeners()
                tasks = self._cancel_timeout_tasks()
                if tasks:
                    await asyncio.gather(*tasks, return_exceptions=True)
                self._credential_auth_session = None
                self._credential_feedback = None
                self._scan_test.end("unloaded")
                self._unknown_rfid_until.clear()
                self._unknown_fingerprint_until.clear()
                self._credential_scan_cooldowns.clear()
                self._enrollment_scan_debounce.clear()
                self._tag_scan_nonces.clear()
                self._reader_feedback_results.clear()
                self._fingerprint_verified_runtime.clear()
                self._pending_fingerprint_matches = PendingFingerprintMatches()
                for pending in self._fingerprint_operation_waiters.values():
                    waiter = pending.get("future")
                    if waiter and not waiter.done():
                        waiter.cancel()
                self._fingerprint_operation_waiters.clear()
                reverify_tasks = list(self._fingerprint_reverify_tasks.values())
                for task in reverify_tasks:
                    task.cancel()
                self._fingerprint_reverify_tasks.clear()
                self._fingerprint_reverify_pending.clear()
                if reverify_tasks:
                    await asyncio.gather(*reverify_tasks, return_exceptions=True)
                self._fingerprint_reverify_attempts.clear()
                self._fingerprint_reconnect_runtime.clear()
                self._fingerprint_hardware_locks.clear()
                self._fingerprint_workflow_locks.clear()
                self._fingerprint_enrollment_snapshots.clear()
                runtime = self.storage.get_credential_runtime()
                if runtime.get("active") and runtime.get("type") == "tag_identity":
                    snapshot_roots = ("security_runtime", "credential_audit_log")
                    data_snapshot = _snapshot_storage_roots(self.storage, snapshot_roots)
                    safe_context = {
                        "credential_type": "tag_identity",
                        "user_id": runtime.get("user_id"),
                        "reader_id": runtime.get("expected_reader_id"),
                        "masked_value": runtime.get("first_scan_masked_value"),
                        "reason": "instance_reloaded",
                    }
                    try:
                        self.storage.clear_credential_enrollment()
                        await self.storage.log_credential_audit(
                            "credential_enrollment_cancelled",
                            result="failure",
                            extra=safe_context,
                        )
                    except BaseException:
                        _restore_storage_roots(self.storage, data_snapshot, snapshot_roots
                        )
                        raise

    def _remove_listeners(self) -> None:
        for attribute in (
            "_unsub_keypad_intent",
            "_unsub_tag_scanned",
            "_unsub_device_registry",
        ):
            unsubscribe = getattr(self, attribute, None)
            setattr(self, attribute, None)
            if callable(unsubscribe):
                try:
                    unsubscribe()
                except Exception:
                    _LOGGER.debug(
                        "home_alarm: credential listener cleanup failed attribute=%s",
                        attribute,
                        exc_info=True,
                    )

    def _is_companion_app_scan(self, event, context_user_id: str) -> bool:
        """Return True for a genuine Companion app NFC scan.

        HA's mobile_app ``scan_tag`` webhook calls ``tag.async_scan_tag`` with
        the registration user's context, so a user context alone does not mean
        the scan was forged. REST, WebSocket, and ``fire_event`` webhook events
        are fired with a remote origin; a local event whose device is a
        mobile_app registration owned by that same user came from the app.
        """
        origin = getattr(event, "origin", None)
        if str(getattr(origin, "value", origin) or "").upper() != "LOCAL":
            return False
        device_id = str((event.data or {}).get("device_id") or "").strip()
        if not device_id:
            return False
        try:
            from homeassistant.helpers import device_registry as dr
            from .ha_device_compat import device_config_entry_ids

            device = dr.async_get(self.hass).async_get(device_id)
            if device is None:
                return False
            for entry_id in device_config_entry_ids(device):
                entry = self.hass.config_entries.async_get_entry(entry_id)
                if (
                    entry is not None
                    and entry.domain == "mobile_app"
                    and str((entry.data or {}).get("user_id") or "") == str(context_user_id)
                ):
                    return True
        except Exception:  # noqa: BLE001 - fail closed on registry errors
            _LOGGER.debug("home_alarm: companion tag scan ownership lookup failed", exc_info=True)
        return False

    def _ha_device_registry_ids(self) -> set[str] | None:
        """Return HA device IDs, or None when the registry is unavailable."""
        try:
            from homeassistant.helpers import device_registry as dr
            from .ha_device_compat import device_registry_ids
            registry = dr.async_get(self.hass)
            retained = []
            for reader in self.storage.get_credential_identity_registry().get("readers", []):
                if not isinstance(reader, dict):
                    continue
                if str(reader.get("source_type") or "") not in {
                    "home_assistant_tag", "companion_app",
                }:
                    continue
                binding = reader.get("source_binding")
                if isinstance(binding, dict) and binding.get("device_id"):
                    retained.append(str(binding["device_id"]))
            return device_registry_ids(registry, retained_ids=retained)
        except Exception as exc:  # noqa: BLE001 - parity must fail closed
            _LOGGER.warning(
                "Credential reader source parity deferred because the Home "
                "Assistant device registry is unavailable error_type=%s",
                type(exc).__name__,
            )
            return None

    async def async_reconcile_reader_source_parity(self) -> dict:
        """Persist source/reader parity and revoke stale runtime authority."""
        async with self._enrollment_mutation_lock:
            result = self.storage.reconcile_credential_reader_source_owners(
                ha_device_ids=self._ha_device_registry_ids(),
            )
            if not result.get("changed"):
                return result
            await self.storage.save(
                emit_config_changed=True,
                changed_domains={"users", "credentials"},
                change_source="credential_reader_source_reconciliation",
            )
            affected = set(result.get("purged_reader_ids") or [])
            affected.update(result.get("retired_reader_ids") or [])
            affected.update(result.get("suspended_reader_ids") or [])
            await self.async_invalidate_credential_auth_session_for_readers(
                affected,
                "reader_source_unavailable",
            )
            return result

    async def async_reconcile_resource_lifecycle(self) -> dict:
        """Revoke runtime authority after common reader lifecycle changes.

        The common lifecycle transaction persists first. This bounded
        post-commit hook then removes any still-live authorization or
        enrollment window for a reader that is no longer active and enabled.
        It deliberately does not restore reader trust or bindings.
        """
        readers = self.storage.get_credential_identity_registry().get(
            "readers", []
        )
        inactive_ids = {
            str(reader.get("reader_id") or "")
            for reader in readers
            if isinstance(reader, dict)
            and reader.get("reader_id")
            and (
                reader.get("enabled", True) is not True
                or str(reader.get("lifecycle_state") or "active") != "active"
            )
        }
        invalidated = await self.async_invalidate_credential_auth_session_for_readers(
            inactive_ids,
            "reader_lifecycle_changed",
        )
        enrollment_cancelled = False
        runtime = self.storage.get_credential_runtime()
        expected_reader_id = str(runtime.get("expected_reader_id") or "")
        if runtime.get("active") and expected_reader_id in inactive_ids:
            enrollment_cancelled = await self.async_cancel_enrollment(
                cancelled_by="system",
                reason="reader_lifecycle_changed",
            )
        return {
            "inactive_reader_count": len(inactive_ids),
            "authorization_session_invalidated": bool(invalidated),
            "enrollment_cancelled": bool(enrollment_cancelled),
        }

    async def _handle_device_registry_updated(self, _event) -> None:
        """Reconcile registered HA/Companion readers after owner changes."""
        try:
            await self.async_reconcile_reader_source_parity()
        except Exception:
            _LOGGER.exception(
                "home_alarm: credential reader source reconciliation failed"
            )

    def _cancel_timeout_tasks(self) -> list[asyncio.Task]:
        tasks: list[asyncio.Task] = []
        for attribute in ("_enrollment_timeout_task", "_credential_auth_timeout_task"):
            task = getattr(self, attribute, None)
            setattr(self, attribute, None)
            if task and not task.done():
                task.cancel()
                tasks.append(task)
        return tasks

    def can_cancel_without_pin(self, enrollment_token: str | None, owner_ha_user_id: str | None) -> bool:
        runtime = self.storage.get_credential_runtime()
        if not runtime.get("active"):
            return False
        if not enrollment_token or not owner_ha_user_id:
            return False
        return (
            runtime.get("enrollment_token") == enrollment_token
            and runtime.get("owner_ha_user_id") == owner_ha_user_id
        )

    def _remember_fingerprint_enrollment_snapshot(self, runtime: dict[str, Any]) -> None:
        if str(runtime.get("type") or "") != "fingerprint":
            return
        enrollment_id = str(
            runtime.get("enrollment_id") or runtime.get("enrollment_token") or ""
        )
        if not enrollment_id:
            return
        now = utcnow()
        for key, value in list(self._fingerprint_enrollment_snapshots.items()):
            if value.get("expires_at") <= now:
                self._fingerprint_enrollment_snapshots.pop(key, None)
        self._fingerprint_enrollment_snapshots[enrollment_id] = {
            "expires_at": now + timedelta(
                seconds=FINGERPRINT_ENROLLMENT_SNAPSHOT_SECONDS
            ),
            "runtime": copy.deepcopy(runtime),
        }
        while len(self._fingerprint_enrollment_snapshots) > 32:
            self._fingerprint_enrollment_snapshots.pop(
                next(iter(self._fingerprint_enrollment_snapshots)), None
            )

    def fingerprint_enrollment_snapshot(
        self, enrollment_id: str
    ) -> dict[str, Any] | None:
        enrollment_id = str(enrollment_id or "")
        runtime = self.storage.get_credential_runtime()
        current_id = str(
            runtime.get("enrollment_id") or runtime.get("enrollment_token") or ""
        )
        if enrollment_id and hmac.compare_digest(enrollment_id, current_id):
            return copy.deepcopy(runtime)
        cached = self._fingerprint_enrollment_snapshots.get(enrollment_id)
        if not cached:
            return None
        if cached.get("expires_at") <= utcnow():
            self._fingerprint_enrollment_snapshots.pop(enrollment_id, None)
            return None
        return copy.deepcopy(cached.get("runtime") or {})

    @staticmethod
    def _fingerprint_enrollment_failure_reason(payload: dict[str, Any]) -> str:
        supplied = str(payload.get("failure_reason") or "").strip().lower()
        allowed = {
            "scans_do_not_match", "image_too_messy", "features_not_found",
            "invalid_slot", "storage_write_failed", "sensor_error",
            "device_cancelled",
        }
        if supplied in allowed:
            return supplied
        try:
            result = int(str(payload.get("failure_code") or ""), 0)
        except (TypeError, ValueError):
            result = -1
        return {
            0x0A: "scans_do_not_match",
            0x06: "image_too_messy",
            0x07: "features_not_found",
            0x15: "features_not_found",
            0x0B: "invalid_slot",
            0x0C: "invalid_slot",
            0x18: "storage_write_failed",
        }.get(result, "sensor_error" if result >= 0 else "device_failed")

    @staticmethod
    def _fingerprint_enrollment_event_matches(
        runtime: dict[str, Any], payload: dict[str, Any]
    ) -> bool:
        expected_id = str(
            runtime.get("enrollment_id") or runtime.get("enrollment_token") or ""
        )
        event_id = str(payload.get("enrollment_id") or "")
        try:
            event_slot = int(payload.get("finger_id"))
            expected_slot = int(runtime.get("finger_id"))
        except (TypeError, ValueError):
            return False
        if event_slot != expected_slot:
            return False
        if event_id:
            return bool(expected_id) and hmac.compare_digest(expected_id, event_id)
        # v2.9 and older did not echo an operation id. Keep the bounded legacy
        # path until those readers are reflashed, but still require the slot.
        version = str(runtime.get("fingerprint_component_version") or "")
        match = re.fullmatch(r"(\d+)\.(\d+)\.(\d+)", version)
        if match and tuple(int(part) for part in match.groups()) >= (2, 10, 0):
            return False
        return True

    async def _audit_ignored_fingerprint_enrollment_event(
        self, event_data: dict[str, Any], payload: dict[str, Any], reason: str
    ) -> None:
        await self._log_credential_audit_best_effort(
            "credential_enrollment_event_ignored",
            result="failure",
            extra={
                "credential_type": "fingerprint",
                "managed_device_id": str(event_data.get("managed_id") or ""),
                "finger_id": payload.get("finger_id"),
                "reason": str(reason or "stale_enrollment_event")[:80],
            },
        )

    @_serialized_enrollment_mutation
    async def async_start_enrollment(
        self,
        *,
        credential_type: str,
        user_id: str,
        managed_device_id: str,
        initiated_by: str,
        owner_ha_user_id: str | None = None,
        label: str | None = None,
        num_scans: int = 2,
        reader_id: str | None = None,
        owner_incarnation_id: str | None = None,
        template_policy: str | None = None,
    ) -> dict:
        if isinstance(num_scans, bool) or not isinstance(num_scans, int):
            raise ValueError("Fingerprint scan count must be an integer")
        if num_scans < 1 or num_scans > 255:
            raise ValueError("Fingerprint scan count must be between 1 and 255")

        runtime = self.storage.get_credential_runtime()
        if runtime.get("active"):
            raise ValueError("Another credential enrollment is already active")

        if credential_type not in {"rfid", "fingerprint"}:
            raise ValueError("Credential type must be rfid or fingerprint")

        device = self.storage.find_managed_esphome_device(managed_device_id)
        if not device or device.get("role") not in {"alarm_panel", "credential_reader"}:
            raise ValueError("Managed credential device not found")
        if not device.get("enabled", True):
            raise ValueError("Managed credential device is disabled")

        finger_id = None
        template_policy_value = str(template_policy or "").strip().lower() or None
        user = self.storage.find_user_by_id(user_id) if user_id else None
        adopt_without_user = (
            credential_type == "fingerprint" and template_policy_value == "adopt"
        )
        if not adopt_without_user and not user:
            raise ValueError("User not found")
        reader = None
        protection = None
        preflight = {}
        if credential_type == "fingerprint":
            preflight = await self.async_fingerprint_enrollment_preflight(
                managed_device_id,
                reader_id=reader_id,
                owner_incarnation_id=owner_incarnation_id,
            )
            reader = preflight["reader"]
            protection = preflight["protection"]
            managed_device_id = str(
                (reader.get("source_binding") or {}).get("device_id") or managed_device_id
            )
            if template_policy_value not in {None, "", "erase", "adopt", "fresh"}:
                raise ValueError("fingerprint_template_policy_invalid")
            if not template_policy_value:
                template_policy_value = str(
                    preflight.get("default_template_policy") or "fresh"
                )
            if template_policy_value == "erase":
                if not preflight.get("unbound_slots") and not preflight.get("occupied_slots"):
                    template_policy_value = "fresh"
                elif not preflight.get("unbound_slots"):
                    raise ValueError("fingerprint_template_erase_not_required")
                else:
                    await self._async_erase_fingerprint_templates_for_enrollment(
                        managed_device_id, preflight
                    )
                    preflight["occupied_slots"] = []
                    preflight["unbound_slots"] = []
                    preflight["restorable_slots"] = []
                    template_policy_value = "fresh"
            if template_policy_value == "adopt":
                finger_id = None
            else:
                finger_id = self._next_free_physical_fingerprint_slot(
                    managed_device_id, preflight
                )
                if finger_id is None:
                    raise ValueError("No free fingerprint slots are available for this panel")

        now = utcnow()
        expires_at = now.replace(microsecond=0) + timedelta(
            seconds=(
                FINGERPRINT_ENROLLMENT_SECONDS
                if credential_type == "fingerprint"
                else 60
            )
        )
        token = uuid4().hex
        snapshot_roots = ("security_runtime", "credential_identity")
        data_snapshot = _snapshot_storage_roots(self.storage, snapshot_roots)
        runtime.update({
            "active": True,
            "enrollment_token": token,
            "enrollment_id": token,
            "state": (
                "waiting_for_adopt_match"
                if credential_type == "fingerprint" and template_policy_value == "adopt"
                else "starting" if credential_type == "fingerprint" else "waiting_for_scan"
            ),
            "type": credential_type,
            "user_id": user_id,
            "managed_device_id": managed_device_id,
            "reader_id": (
                str(reader.get("reader_id") or "")
                if credential_type == "fingerprint" else None
            ),
            "owner_ha_user_id": owner_ha_user_id,
            "started_at": now.isoformat(timespec="seconds"),
            "expires_at": expires_at.isoformat(timespec="seconds"),
            "finger_id": finger_id,
            "template_policy": (
                template_policy_value if credential_type == "fingerprint" else None
            ),
            "module_binding_id": (
                protection.get("module_binding_id")
                if credential_type == "fingerprint" and isinstance(protection, dict)
                else None
            ),
            "module_generation": (
                int(protection.get("generation") or 0)
                if credential_type == "fingerprint" and isinstance(protection, dict)
                else 0
            ),
            "fingerprint_security_method": (
                preflight.get("security_method")
                if credential_type == "fingerprint" else None
            ),
            "fingerprint_delete_supported": (
                bool(preflight.get("physical_delete_supported"))
                if credential_type == "fingerprint" else False
            ),
            "fingerprint_component_version": (
                preflight.get("component_version")
                if credential_type == "fingerprint" else None
            ),
            "fingerprint_protocol_version": (
                int(preflight.get("protocol_version") or 0)
                if credential_type == "fingerprint" else 0
            ),
            "owner_incarnation_id": (
                str(reader.get("owner_incarnation_id") or device.get("owner_incarnation_id") or "")
                if credential_type == "fingerprint" else None
            ),
            "num_scans": int(num_scans) if credential_type == "fingerprint" else None,
            "scan_count": 0,
            "last_error": None,
            "completed_at": None,
            "initiated_by": initiated_by,
            "label": str(label or "").strip() or None,
        })
        self.storage.update_credential_identity_enrollment(runtime)
        if finger_id is not None and uses_enhanced_fingerprint_component(
            str(preflight.get("security_method") or "")
        ):
            # The sensor may store the template without us hearing about it.
            self._set_fingerprint_slot_pending(managed_device_id, finger_id, True)
        try:
            await self.storage.save()
        except BaseException:
            _restore_storage_roots(self.storage, data_snapshot, snapshot_roots)
            raise
        self._refresh_enrollment_timeout_task()
        self._remember_fingerprint_enrollment_snapshot(runtime)

        payload = self._credential_event_payload(
            runtime=runtime,
            managed_device=device,
            requested_action=None,
            pending_action_id=None,
            source="users_panel",
        )
        self.hass.bus.async_fire("home_alarm_credential_enrollment_started", payload)
        await self._log_credential_audit_best_effort(
            "credential_enrollment_started",
            extra={
                "credential_type": credential_type,
                "user_id": (user or {}).get("id"),
                "user_name": (user or {}).get("name"),
                "managed_device_id": managed_device_id,
                "esphome_node_name": device.get("esphome_node_name"),
                "finger_id": finger_id,
            },
        )

        if credential_type == "fingerprint" and template_policy_value != "adopt":
            enroll_payload = {
                "finger_id": str(finger_id),
                "num_scans": str(int(num_scans)),
            }
            version_match = re.fullmatch(
                r"(\d+)\.(\d+)\.(\d+)",
                str(preflight.get("component_version") or ""),
            )
            if version_match and tuple(
                int(part) for part in version_match.groups()
            ) >= (2, 10, 0):
                enroll_payload["enrollment_id"] = token
            enrolled = await self._call_panel_service(
                managed_device_id,
                "fingerprint_enroll",
                enroll_payload,
            )
            if not enrolled:
                cleanup_snapshot = _snapshot_storage_roots(self.storage, snapshot_roots
                )
                try:
                    self.storage.clear_credential_enrollment()
                    await self.storage.save()
                except BaseException:
                    _restore_storage_roots(
                        self.storage, cleanup_snapshot, snapshot_roots
                    )
                    raise
                self._refresh_enrollment_timeout_task()
                self.schedule_pending_fingerprint_slots(managed_device_id)
                raise ValueError(
                    "Fingerprint enrollment action is unavailable. Confirm that the ESPHome node is connected, "
                    "the fingerprint_grow component initialized successfully, and Home Assistant has registered "
                    "the node's fingerprint_enroll action."
                )
            runtime["state"] = "waiting_for_scan"
            self.storage.update_credential_identity_enrollment(runtime)
            await self.storage.save()
            self._remember_fingerprint_enrollment_snapshot(runtime)

        await self._call_panel_service(
            managed_device_id,
            "credential_enrollment_update",
            {
                "status": "waiting",
                "credential_type": credential_type,
                "target_user": (user or {}).get("name") or "",
                "finger_id": str(finger_id or 0),
                "remaining_seconds": FINGERPRINT_ENROLLMENT_SECONDS,
            },
        )
        return dict(runtime)

    @_serialized_enrollment_mutation
    async def async_complete_fingerprint_adoption(
        self,
        *,
        user_id: str,
        label: str | None = None,
        initiated_by: str,
        expected_enrollment_token: str,
    ) -> dict:
        """Bind a live-matched unbound slot after the administrator picks the user."""
        runtime = self.storage.get_credential_runtime()
        expected_token = str(expected_enrollment_token or "").strip()
        current_token = str(
            runtime.get("enrollment_token") or runtime.get("enrollment_id") or ""
        ).strip()
        if (
            not expected_token
            or not current_token
            or not hmac.compare_digest(expected_token, current_token)
        ):
            raise ValueError("credential_enrollment_changed")
        if (
            not runtime.get("active")
            or runtime.get("type") != "fingerprint"
            or runtime.get("template_policy") != "adopt"
            or runtime.get("state") != "waiting_for_adopt_assignment"
        ):
            raise ValueError("fingerprint_adopt_assignment_required")
        user = self.storage.find_user_by_id(user_id)
        if not user:
            raise ValueError("User not found")
        raw_finger_id = (
            runtime.get("finger_id")
            if runtime.get("finger_id") is not None
            else runtime.get("matched_slot")
        )
        try:
            finger_id = int(raw_finger_id)
        except (TypeError, ValueError):
            finger_id = -1
        if finger_id < 0:
            raise ValueError("fingerprint_adopt_slot_missing")
        runtime["user_id"] = user.get("id")
        runtime["label"] = str(label or "").strip() or runtime.get("label") or f"Finger {finger_id}"
        self.storage.update_credential_identity_enrollment(runtime)
        await self._handle_fingerprint_enrollment_done(
            {
                "managed_id": runtime.get("managed_device_id"),
                "esphome_node_name": (
                    self.storage.find_managed_esphome_device(
                        str(runtime.get("managed_device_id") or "")
                    ) or {}
                ).get("esphome_node_name"),
            },
            # The administrator completes this step, not the reader, so name the
            # operation here: firmware 2.10+ events must carry its ID.
            {"finger_id": finger_id, "enrollment_id": current_token},
        )
        return dict(self.storage.get_credential_runtime())

    @_serialized_enrollment_mutation
    async def async_start_tag_enrollment(
        self,
        *,
        user_id: str,
        initiated_by: str,
        owner_ha_user_id: str | None = None,
        label: str | None = None,
        credential_id: str | None = None,
        expected_reader_id: str | None = None,
        expected_source_type: str = "home_assistant_tag",
        expected_alias_kind: str = "home_assistant_tag",
        expected_alias_format: str = "ha_tag_id",
        expected_normalization: str = "raw",
        credential_type: str | None = None,
        expires_seconds: int = TAG_ENROLLMENT_SCAN_SECONDS,
    ) -> dict:
        if isinstance(expires_seconds, bool) or not isinstance(expires_seconds, int):
            raise ValueError("Tag enrollment duration must be an integer")
        if expires_seconds < 30 or expires_seconds > 300:
            raise ValueError("Tag enrollment duration must be between 30 and 300 seconds")

        expected_source_type = str(expected_source_type or "").strip()
        expected_alias_kind = _canonical_tag_alias_kind(expected_alias_kind)
        expected_alias_format = str(expected_alias_format or "").strip()
        expected_normalization = str(expected_normalization or "raw").strip()
        inferred_credential_type = _TAG_ENROLLMENT_FORMAT_TYPES.get(
            expected_alias_format
        )
        if not inferred_credential_type:
            raise ValueError("Credential reader does not support tag enrollment")
        if expected_alias_kind != _TAG_ENROLLMENT_FORMAT_KINDS[expected_alias_format]:
            raise ValueError("Credential reader alias kind does not match")
        runtime = self.storage.get_credential_runtime()
        if runtime.get("active"):
            raise ValueError("Another credential enrollment is already active")
        user = self.storage.find_user_by_id(user_id)
        if not user:
            raise ValueError("User not found")
        if credential_id:
            identity = self.storage.get_credential_identity_by_id(credential_id)
            if not identity:
                raise ValueError("Credential identity not found")
            if identity.get("revoked"):
                raise ValueError("Credential identity is revoked")
            if str(identity.get("user_id")) != str(user_id):
                raise ValueError("Credential identity belongs to another user")
        reader = self.storage.find_credential_reader(expected_reader_id) if expected_reader_id else None
        if expected_reader_id and not reader:
            raise ValueError("Credential reader not found")
        if reader and not reader.get("enabled", True):
            raise ValueError("Credential reader is disabled")
        if reader and str(reader.get("lifecycle_state") or "active") != "active":
            raise ValueError("Credential reader is unavailable")
        if reader and not reader.get("enrollment_enabled", True):
            raise ValueError("Credential reader enrollment is disabled")
        reader_capabilities = reader.get("capabilities") if isinstance(reader, dict) and isinstance(reader.get("capabilities"), dict) else {}
        if reader:
            reader_source_type = str(reader.get("source_type") or "").strip()
            if not hmac.compare_digest(reader_source_type, expected_source_type):
                raise ValueError("Credential reader source does not match")
            accepted_formats = {
                str(value or "").strip()
                for value in (reader_capabilities.get("accepted_formats") or [])
                if str(value or "").strip()
            }
            if expected_alias_format not in accepted_formats:
                raise ValueError("Credential reader format does not match")
            source_binding = (
                reader.get("source_binding")
                if isinstance(reader.get("source_binding"), dict)
                else {}
            )
            reader_normalization = str(
                source_binding.get("normalization")
                or reader_capabilities.get("normalization")
                or "raw"
            ).strip()
            if not hmac.compare_digest(reader_normalization, expected_normalization):
                raise ValueError("Credential reader normalization does not match")
        tag_material_mode = "uid_ndef_composite" if reader_capabilities.get("composite_tag_verification") else "uid_only"
        credential_type = str(credential_type or inferred_credential_type).strip().lower()
        if credential_type not in {"tag", "rfid"}:
            raise ValueError("Credential type must be tag or rfid")
        if credential_type != inferred_credential_type:
            raise ValueError("Credential type does not match the selected reader")
        now = utcnow().replace(microsecond=0)
        scan_seconds = expires_seconds
        expires_at = now + timedelta(seconds=scan_seconds)
        token = uuid4().hex
        snapshot_roots = ("security_runtime", "credential_identity")
        data_snapshot = _snapshot_storage_roots(self.storage, snapshot_roots)
        runtime.update({
            "active": True,
            "enrollment_token": token,
            "enrollment_id": token,
            "state": "waiting_first_scan",
            "type": "tag_identity",
            "credential_type": credential_type,
            "user_id": user_id,
            "credential_id": credential_id,
            "managed_device_id": None,
            "owner_ha_user_id": owner_ha_user_id,
            "expected_reader_id": expected_reader_id,
            "expected_source_type": expected_source_type,
            "expected_alias_kind": expected_alias_kind,
            "expected_alias_format": expected_alias_format,
            "expected_normalization": expected_normalization,
            "first_scan_hash": None,
            "first_scan_alias_hash": None,
            "first_scan_tag_material": None,
            "first_scan_masked_value": None,
            "first_scan_source_device_id": None,
            "first_scan_at": None,
            "scan_count": 0,
            "verification_required": True,
            "verification_ready": False,
            "tag_material_mode": tag_material_mode,
            "uid_read": False,
            "ndef_read": False,
            "ha_tag_uuid_present": False,
            "last_error": None,
            "started_at": now.isoformat(timespec="seconds"),
            "scan_expires_at": expires_at.isoformat(timespec="seconds"),
            "confirmation_expires_at": None,
            "expires_at": expires_at.isoformat(timespec="seconds"),
            "finger_id": None,
            "num_scans": 2,
            "initiated_by": initiated_by,
            "label": str(label or "").strip() or None,
            "alias_id": None,
            "completed_at": None,
        })
        self.storage.update_credential_identity_enrollment(runtime)
        try:
            await self.storage.save()
        except BaseException:
            _restore_storage_roots(self.storage, data_snapshot, snapshot_roots)
            raise
        self._refresh_enrollment_timeout_task()
        self.hass.bus.async_fire("home_alarm_credential_enrollment_started", {
            **self._credential_event_payload(runtime=runtime, managed_device=None, requested_action=None, pending_action_id=None, source="tag_identity"),
            "credential_type": "tag_identity",
            "credential_id": credential_id,
            "reader_id": expected_reader_id,
            "alias_kind": expected_alias_kind,
            "alias_format": expected_alias_format,
        })
        await self._log_credential_audit_best_effort(
            "credential_enrollment_started",
            extra={
                "credential_type": "tag_identity",
                "user_id": user.get("id"),
                "user_name": user.get("name"),
                "credential_id": credential_id,
                "reader_id": expected_reader_id,
                "alias_kind": expected_alias_kind,
                "alias_format": expected_alias_format,
            },
        )
        return dict(runtime)

    @_serialized_enrollment_mutation
    async def async_cancel_enrollment(
        self,
        *,
        cancelled_by: str,
        reason: str = "cancelled",
        expected_enrollment_token: str | None = None,
    ) -> bool:
        runtime = self.storage.get_credential_runtime()
        if not runtime.get("active"):
            return False
        expected_token = str(expected_enrollment_token or "").strip()
        current_token = str(
            runtime.get("enrollment_token") or runtime.get("enrollment_id") or ""
        ).strip()
        if expected_token and (
            not current_token
            or not hmac.compare_digest(expected_token, current_token)
        ):
            raise ValueError("credential_enrollment_changed")

        managed_device_id = runtime.get("managed_device_id")
        credential_type = runtime.get("type")
        device = self.storage.find_managed_esphome_device(managed_device_id)
        payload = self._credential_event_payload(
            runtime=runtime,
            managed_device=device,
            requested_action=None,
            pending_action_id=None,
            source="users_panel",
        )
        payload["reason"] = reason
        payload["cancelled_by"] = cancelled_by

        if (
            credential_type == "fingerprint"
            and str(runtime.get("template_policy") or "") != "adopt"
        ):
            cancel_payload = {}
            version_match = re.fullmatch(
                r"(\d+)\.(\d+)\.(\d+)",
                str(runtime.get("fingerprint_component_version") or ""),
            )
            if version_match and tuple(
                int(part) for part in version_match.groups()
            ) >= (2, 10, 0):
                cancel_payload["enrollment_id"] = str(
                    runtime.get("enrollment_id") or ""
                )
            await self._call_panel_service(
                managed_device_id,
                "fingerprint_cancel_enroll",
                cancel_payload,
            )

        await self._call_panel_service(
            managed_device_id,
            "credential_enrollment_update",
            {
                "status": "cancelled",
                "credential_type": credential_type or "",
                "target_user": payload.get("user_name") or "",
                "finger_id": str(int(runtime.get("finger_id") or 0)),
                "remaining_seconds": 0,
            },
        )

        snapshot_roots = ("security_runtime",)
        data_snapshot = _snapshot_storage_roots(self.storage, snapshot_roots)
        terminal_runtime = dict(runtime)
        terminal_runtime.update({
            "active": False,
            "state": "expired" if reason in {
                "enrollment_expired", "confirmation_expired"
            } else "cancelled",
            "last_error": reason,
            "completed_at": utcnow().isoformat(timespec="seconds"),
        })
        try:
            self.storage.clear_credential_enrollment()
            await self.storage.save()
        except BaseException:
            _restore_storage_roots(self.storage, data_snapshot, snapshot_roots
            )
            raise
        self._remember_fingerprint_enrollment_snapshot(terminal_runtime)
        self._refresh_enrollment_timeout_task()
        if credential_type == "fingerprint":
            self.schedule_pending_fingerprint_slots(managed_device_id)
        self.hass.bus.async_fire("home_alarm_credential_enrollment_cancelled", payload)
        await self._log_credential_audit_best_effort(
            "credential_enrollment_cancelled",
            extra={
                "credential_type": credential_type,
                "user_id": payload.get("user_id"),
                "user_name": payload.get("user_name"),
                "managed_device_id": managed_device_id,
                "esphome_node_name": payload.get("esphome_node_name"),
                "finger_id": runtime.get("finger_id"),
                "reason": reason,
                "cancelled_by": cancelled_by,
            },
        )
        return True

    def _resolve_direct_credential_action(
        self,
        policy: dict[str, Any],
        requested_action: Any = None,
    ) -> str:
        """Resolve a direct action without bypassing the normal alarm pipeline."""
        if str(policy.get("direct_action_type") or "single") != "state_aware":
            return str(
                policy.get("direct_action") or requested_action or ""
            ).strip()
        alarm_entity = self.hass.data.get(DOMAIN, {}).get("alarm_entity")
        state = str(
            getattr(alarm_entity, "alarm_state", None)
            or getattr(alarm_entity, "state", None)
            or getattr(alarm_entity, "_state", None)
            or ""
        ).strip()
        if state == "disarmed":
            return str(policy.get("state_aware_arm_action") or "arm_away").strip()
        # During the exit delay a second scan cancels the arming.
        if state in {"pending", "triggered"} or state.startswith(("arming", "armed_")):
            return "disarm"
        return ""

    @staticmethod
    def _tag_enrollment_mismatch(
        runtime: dict[str, Any], presentation: dict[str, Any]
    ) -> str | None:
        """Return why this scan is not from the reader being used to enroll."""
        reader = presentation.get("reader") if isinstance(presentation.get("reader"), dict) else None
        reader_id = str((reader or {}).get("reader_id") or presentation.get("reader_id") or "").strip()
        expected_reader_id = str(runtime.get("expected_reader_id") or "").strip()
        if expected_reader_id and reader_id != expected_reader_id:
            return "wrong_reader"
        expected_source_type = str(runtime.get("expected_source_type") or "").strip()
        if expected_source_type and expected_source_type != str(
            presentation.get("source_type") or "unknown"
        ).strip():
            return "wrong_source"
        return None

    def _is_registered_tag(self, presentation: dict[str, Any]) -> bool:
        lookup = self.storage.find_credential_identity_by_alias
        value = presentation.get("value")
        return bool(
            lookup(
                presentation.get("alias_kind"),
                presentation.get("alias_format"),
                value,
                presentation.get("normalization"),
            )[1]
            or (
                presentation.get("allow_legacy_fallback")
                and lookup("hardware_uid", "rfid_uid", value, "upper_hex")[1]
            )
        )

    async def async_handle_enrollment_scan(self, presentation: dict[str, Any]) -> bool:
        """Use a scan for the running tag enrollment. False: handle it normally."""
        # Decide this before taking the enrollment lock, which a fingerprint
        # enrollment can hold for a long time. Someone using their tag, also
        # at another reader, must not have to wait for that.
        runtime = self.storage.get_credential_runtime()
        if not runtime.get("active") or runtime.get("type") != "tag_identity":
            return False
        if self._tag_enrollment_mismatch(runtime, presentation) and self._is_registered_tag(
            presentation
        ):
            return False
        return await self._async_handle_enrollment_scan(presentation)

    @_serialized_enrollment_mutation
    async def _async_handle_enrollment_scan(self, presentation: dict[str, Any]) -> bool:
        runtime = self.storage.get_credential_runtime()
        if not runtime.get("active") or runtime.get("type") != "tag_identity":
            return False
        if mismatch := self._tag_enrollment_mismatch(runtime, presentation):
            await self._record_tag_enrollment_error(runtime, mismatch, presentation)
            return True
        state = str(runtime.get("state") or "waiting_first_scan")
        expires_at = parse_utc_timestamp(
            runtime.get("confirmation_expires_at")
            if state == "verified_waiting_confirmation"
            else runtime.get("scan_expires_at") or runtime.get("expires_at")
        )
        if not expires_at or expires_at <= utcnow():
            await self.async_cancel_enrollment(
                cancelled_by="timeout",
                reason=(
                    "confirmation_expired"
                    if state == "verified_waiting_confirmation"
                    else "enrollment_expired"
                ),
            )
            return True
        if state == "verified_waiting_confirmation" and runtime.get("last_error") == "storage_failed":
            try:
                await self._async_commit_tag_enrollment(
                    enrollment_id=str(runtime.get("enrollment_id") or runtime.get("enrollment_token") or ""),
                    confirmed_by="matching_scan",
                )
            except TagEnrollmentError:
                pass
            return True
        if state in {"verified_waiting_confirmation", "confirming"}:
            return True

        reader = presentation.get("reader") if isinstance(presentation.get("reader"), dict) else None
        reader_id = str((reader or {}).get("reader_id") or presentation.get("reader_id") or "").strip()
        expected_reader_id = str(runtime.get("expected_reader_id") or "").strip()
        source_type = str(presentation.get("source_type") or "unknown").strip()
        if reader and not reader.get("enrollment_enabled", True):
            await self._record_tag_enrollment_error(runtime, "reader_enrollment_disabled", presentation)
            return True

        alias_kind = str(presentation.get("alias_kind") or runtime.get("expected_alias_kind") or "external_uid").strip()
        alias_format = str(presentation.get("alias_format") or runtime.get("expected_alias_format") or "external_uid").strip()
        normalization = str(presentation.get("normalization") or runtime.get("expected_normalization") or "raw").strip()
        raw_value = str(presentation.get("value") or "").strip()
        if not raw_value:
            await self._record_tag_enrollment_error(runtime, "credential_value_missing", presentation)
            return True
        value_hash = self.storage.credential_value_hash(alias_kind, alias_format, raw_value, normalization)
        masked_value = self.storage.mask_credential_value(raw_value, normalization)
        if not value_hash:
            await self._record_tag_enrollment_error(runtime, "credential_value_missing", presentation)
            return True

        tag_material = presentation.get("tag_material_candidate")
        if not isinstance(tag_material, dict):
            tag_material = self._tag_material_candidate(presentation)
        if tag_material.get("reason") == "invalid_rfid_uid":
            # Every later scan would be refused, for example because an MQTT
            # reader sends JSON while it is set to plain text.
            await self._record_tag_enrollment_error(runtime, "credential_value_missing", presentation)
            return True
        expected_material_mode = str(runtime.get("tag_material_mode") or "uid_only")
        if expected_material_mode == "uid_ndef_composite" and (
            not tag_material.get("valid")
            or tag_material.get("mode") != "uid_ndef_composite"
        ):
            await self._record_tag_enrollment_error(
                runtime,
                str(tag_material.get("reason") or "ndef_unavailable"),
                presentation,
            )
            return True
        material_hash = (
            str(tag_material.get("composite_hash") or "")
            if expected_material_mode == "uid_ndef_composite"
            else value_hash
        )
        if not material_hash:
            await self._record_tag_enrollment_error(runtime, "credential_format_invalid", presentation)
            return True

        debounce_key = f"{runtime.get('enrollment_id') or runtime.get('enrollment_token')}:{reader_id}:{value_hash}"
        now = utcnow()
        previous = self._enrollment_scan_debounce.get(debounce_key)
        cutoff = now - timedelta(seconds=TAG_ENROLLMENT_DEBOUNCE_SECONDS)
        for entry_key, observed_at in list(self._enrollment_scan_debounce.items()):
            if observed_at <= cutoff:
                self._enrollment_scan_debounce.pop(entry_key, None)
        if (
            debounce_key not in self._enrollment_scan_debounce
            and len(self._enrollment_scan_debounce) >= MAX_ENROLLMENT_DEBOUNCE_KEYS
        ):
            self._enrollment_scan_debounce.pop(next(iter(self._enrollment_scan_debounce)), None)
        self._enrollment_scan_debounce[debounce_key] = now
        if previous and (now - previous).total_seconds() < TAG_ENROLLMENT_DEBOUNCE_SECONDS:
            return True

        first_hash = str(runtime.get("first_scan_hash") or "")
        if not first_hash:
            snapshot_roots = ("security_runtime", "credential_identity")
            data_snapshot = _snapshot_storage_roots(self.storage, snapshot_roots)
            runtime.update({
                "first_scan_hash": material_hash,
                "first_scan_alias_hash": value_hash,
                "first_scan_tag_material": dict(tag_material),
                "first_scan_masked_value": masked_value,
                "first_scan_source_device_id": presentation.get("source_device_id"),
                "first_scan_at": utcnow().isoformat(timespec="seconds"),
                "expected_alias_kind": alias_kind,
                "expected_alias_format": alias_format,
                "expected_normalization": normalization,
                "expected_reader_id": expected_reader_id or reader_id or None,
                "scan_count": 1,
                "state": "waiting_second_scan",
                "verification_ready": False,
                "uid_read": True,
                "ndef_read": tag_material.get("mode") == "uid_ndef_composite",
                "ha_tag_uuid_present": bool(tag_material.get("has_ha_tag_uuid")),
                "last_error": None,
            })
            self.storage.update_credential_identity_enrollment(runtime)
            try:
                await self.storage.save()
            except BaseException:
                _restore_storage_roots(self.storage, data_snapshot, snapshot_roots
                )
                raise
            await self._log_credential_audit_best_effort(
                "credential_enrollment_scan_captured",
                extra=self._tag_enrollment_audit_payload(runtime, presentation, masked_value, reason="first_scan"),
            )
            self.hass.bus.async_fire("home_alarm_credential_enrollment_scan_captured", {
                **self._credential_event_payload(runtime=runtime, managed_device=None, requested_action=None, pending_action_id=None, source=source_type),
                "credential_type": "tag_identity",
                "reader_id": reader_id,
                "masked_value": masked_value,
                "verification_required": True,
            })
            return True

        if not hmac.compare_digest(first_hash, material_hash):
            snapshot_roots = ("security_runtime", "credential_identity")
            data_snapshot = _snapshot_storage_roots(self.storage, snapshot_roots)
            runtime.update({
                "first_scan_hash": material_hash,
                "first_scan_alias_hash": value_hash,
                "first_scan_tag_material": dict(tag_material),
                "first_scan_masked_value": masked_value,
                "first_scan_source_device_id": presentation.get("source_device_id"),
                "first_scan_at": utcnow().isoformat(timespec="seconds"),
                "scan_count": 1,
                "state": "waiting_second_scan",
                "verification_ready": False,
                "uid_read": True,
                "ndef_read": tag_material.get("mode") == "uid_ndef_composite",
                "ha_tag_uuid_present": bool(tag_material.get("has_ha_tag_uuid")),
                "last_error": "enrollment_mismatch",
            })
            self.storage.update_credential_identity_enrollment(runtime)
            try:
                await self.storage.save()
            except BaseException:
                _restore_storage_roots(self.storage, data_snapshot, snapshot_roots
                )
                raise
            await self._log_credential_audit_best_effort(
                "credential_enrollment_mismatch",
                result="failure",
                extra=self._tag_enrollment_audit_payload(runtime, presentation, masked_value, reason="mismatch"),
            )
            self.hass.bus.async_fire("home_alarm_credential_enrollment_failed", {
                **self._credential_event_payload(runtime=runtime, managed_device=None, requested_action=None, pending_action_id=None, source=source_type),
                "credential_type": "tag_identity",
                "reader_id": reader_id,
                "masked_value": masked_value,
                "reason": "enrollment_mismatch",
            })
            return True

        snapshot_roots = ("security_runtime", "credential_identity")
        data_snapshot = _snapshot_storage_roots(self.storage, snapshot_roots)
        runtime.update({
            "scan_count": 2,
            "verification_ready": True,
            "state": "verified_waiting_confirmation",
            "last_error": None,
            "first_scan_source_device_id": runtime.get("first_scan_source_device_id") or presentation.get("source_device_id"),
        })
        confirmation_expires_at = utcnow().replace(microsecond=0) + timedelta(
            seconds=TAG_ENROLLMENT_CONFIRMATION_SECONDS
        )
        runtime["confirmation_expires_at"] = confirmation_expires_at.isoformat(timespec="seconds")
        runtime["expires_at"] = runtime["confirmation_expires_at"]
        self.storage.update_credential_identity_enrollment(runtime)
        try:
            await self.storage.save()
        except BaseException:
            _restore_storage_roots(self.storage, data_snapshot, snapshot_roots
            )
            raise
        self._refresh_enrollment_timeout_task()
        await self._log_credential_audit_best_effort(
            "credential_enrollment_verified",
            extra=self._tag_enrollment_audit_payload(runtime, presentation, masked_value, reason="verified"),
        )
        self.hass.bus.async_fire("home_alarm_credential_enrollment_verified", {
            **self._credential_event_payload(runtime=runtime, managed_device=None, requested_action=None, pending_action_id=None, source=source_type),
            "credential_type": "tag_identity",
            "reader_id": reader_id,
            "masked_value": masked_value,
        })
        from .action_tag_links import records

        try:
            if alias_kind != "home_assistant_tag" and self.storage.find_other_tag_uid_owner(
                raw_value, user_id=runtime.get("user_id")
            ):
                raise TagEnrollmentError("credential_already_assigned_other_user")
            if records(self.storage):
                # Readers register the chip, while a sticker's link may say
                # that the tag runs actions.
                from .action_tag_readers import find_scanned

                if action_tag := find_scanned(self, presentation):
                    raise TagEnrollmentError(
                        "credential_used_by_action_tag", action_tag_id=action_tag["id"]
                    )
            await self._async_commit_tag_enrollment(
                enrollment_id=str(runtime.get("enrollment_id") or runtime.get("enrollment_token") or ""),
                confirmed_by="matching_scan",
            )
        except TagEnrollmentError as exc:
            if exc.code != "storage_failed":
                failed_runtime = self.storage.get_credential_runtime()
                failed_runtime.update({
                    "active": False,
                    "state": "failed",
                    "verification_ready": False,
                    "completed_at": utcnow().isoformat(timespec="seconds"),
                    "last_error": exc.code,
                    "last_error_tag_id": exc.action_tag_id,
                })
                self.storage.update_credential_identity_enrollment(failed_runtime)
                await self.storage.save()
        return True

    def validate_tag_enrollment_confirmation(self, enrollment_id: str) -> dict:
        runtime = self.storage.get_credential_runtime()
        if not runtime.get("active") or runtime.get("type") != "tag_identity":
            raise TagEnrollmentError("enrollment_not_found")
        current_id = str(runtime.get("enrollment_id") or runtime.get("enrollment_token") or "")
        if not enrollment_id or not hmac.compare_digest(current_id, str(enrollment_id)):
            raise TagEnrollmentError("enrollment_not_found")
        if str(runtime.get("state") or "") != "verified_waiting_confirmation":
            raise TagEnrollmentError("enrollment_not_verified")
        confirmation_expires_at = parse_utc_timestamp(runtime.get("confirmation_expires_at"))
        if not confirmation_expires_at or confirmation_expires_at <= utcnow():
            raise TagEnrollmentError("confirmation_expired")
        if not runtime.get("verification_ready") or int(runtime.get("scan_count") or 0) < 2:
            raise TagEnrollmentError("enrollment_not_verified")
        return runtime

    @_serialized_enrollment_mutation
    async def async_record_tag_confirmation_failure(self, enrollment_id: str, reason: str) -> None:
        try:
            runtime = self.validate_tag_enrollment_confirmation(enrollment_id)
        except TagEnrollmentError:
            return
        snapshot_roots = ("security_runtime", "credential_identity", "credential_audit_log")
        data_snapshot = _snapshot_storage_roots(self.storage, snapshot_roots)
        runtime["last_error"] = reason
        self.storage.update_credential_identity_enrollment(runtime)
        try:
            await self.storage.log_credential_audit(
                "credential_enrollment_confirmation_failed",
                result="failure",
                extra={
                    "credential_type": "tag_identity",
                    "user_id": runtime.get("user_id"),
                    "reader_id": runtime.get("expected_reader_id"),
                    "masked_value": runtime.get("first_scan_masked_value"),
                    "reason": reason,
                },
            )
        except BaseException:
            _restore_storage_roots(self.storage, data_snapshot, snapshot_roots
            )
            raise

    @_serialized_enrollment_mutation
    async def async_confirm_tag_enrollment(self, *, enrollment_id: str, confirmed_by: str) -> dict:
        return await self._async_commit_tag_enrollment(
            enrollment_id=enrollment_id,
            confirmed_by=confirmed_by,
        )

    async def _async_commit_tag_enrollment(self, *, enrollment_id: str, confirmed_by: str) -> dict:
        runtime = self.validate_tag_enrollment_confirmation(enrollment_id)
        user = self.storage.find_user_by_id(runtime.get("user_id"))
        if not user:
            raise TagEnrollmentError("user_not_found")
        reader_id = str(runtime.get("expected_reader_id") or "").strip()
        if reader_id:
            reader = self.storage.find_credential_reader(reader_id)
            if not reader:
                raise TagEnrollmentError("reader_not_found")
            if not reader.get("enabled", True) or not reader.get("enrollment_enabled", True):
                raise TagEnrollmentError("reader_disabled")
        value_hash = str(runtime.get("first_scan_alias_hash") or runtime.get("first_scan_hash") or "").strip()
        if not value_hash:
            raise TagEnrollmentError("credential_missing")
        kind = _canonical_tag_alias_kind(runtime.get("expected_alias_kind"))
        # Repair active sessions created by the short-lived mqtt_tag UI value.
        runtime["expected_alias_kind"] = kind
        value_format = str(runtime.get("expected_alias_format") or "external_uid")
        normalization = str(runtime.get("expected_normalization") or "raw")
        from .action_tag_links import used_by_action_tag

        action_tag_id = used_by_action_tag(
            self.storage, kind, value_format, value_hash, normalization
        )
        if action_tag_id is not None:
            raise TagEnrollmentError("credential_used_by_action_tag", action_tag_id=action_tag_id)
        existing_identity, existing_alias = self.storage.find_credential_alias_by_hash(
            kind,
            value_format,
            value_hash,
            normalization,
        )
        credential_id = str(runtime.get("credential_id") or "").strip()
        if existing_identity and str(existing_identity.get("credential_id") or "") != credential_id:
            code = (
                "credential_already_assigned_same_user"
                if str(existing_identity.get("user_id")) == str(user.get("id"))
                else "credential_already_assigned_other_user"
            )
            raise TagEnrollmentError(code)
        material = runtime.get("first_scan_tag_material") if isinstance(runtime.get("first_scan_tag_material"), dict) else {}
        material_mode = str(runtime.get("tag_material_mode") or "uid_only")
        if existing_identity and not existing_alias.get("revoked"):
            current = self.storage.tag_material_binding_for_alias(
                existing_identity, existing_alias
            )
            if (
                material_mode != "uid_ndef_composite"
                and (current or {}).get("mode") == "uid_ndef_composite"
                and current.get("uid_hash") == material.get("uid_hash")
            ):
                # A reader that cannot check the content must not switch off
                # the check this tag already has.
                raise TagEnrollmentError("credential_already_assigned_same_user")

        snapshot_roots = ("users", "security_runtime", "credential_identity", "credential_audit_log")
        data_snapshot = _snapshot_storage_roots(self.storage, snapshot_roots)
        runtime["state"] = "confirming"
        runtime["last_error"] = None
        self.storage.update_credential_identity_enrollment(runtime)
        try:
            if credential_id:
                identity = self.storage.get_credential_identity_by_id(credential_id)
                if not identity or identity.get("revoked"):
                    raise TagEnrollmentError("credential_missing")
                if str(identity.get("user_id")) != str(user.get("id")):
                    raise TagEnrollmentError("credential_already_assigned_other_user")
            else:
                identity = self.storage.add_credential_identity(
                    str(user.get("id")),
                    label=str(runtime.get("label") or ("RFID credential" if runtime.get("credential_type") == "rfid" else "Tag identity")).strip() or None,
                    credential_type=str(runtime.get("credential_type") or "tag"),
                )
                credential_id = identity.get("credential_id")
            if existing_identity:
                alias = existing_alias
                if alias.get("revoked"):
                    alias = self.storage.restore_credential_alias(alias["alias_id"])
            else:
                alias = self.storage.add_credential_alias_hash(
                    credential_id,
                    kind=kind,
                    value_format=value_format,
                    value_hash=value_hash,
                    masked_value=str(runtime.get("first_scan_masked_value") or ""),
                    normalization=normalization,
                    source=str(runtime.get("expected_source_type") or "tag_enrollment"),
                    reader_id=reader_id or None,
                    verified=True,
                )
            binding = {
                **material,
                "version": 1,
                "mode": material_mode,
                "enrolled_reader_id": reader_id or None,
                "created_at": utcnow().isoformat(timespec="seconds"),
                "last_verified_at": utcnow().isoformat(timespec="seconds"),
            }
            # Legacy HA/MQTT tag sources may expose a provider identifier
            # rather than an ISO hardware UID. Keep their existing alias-only
            # credential contract; new RC522 and all composite PN532
            # enrollments carry a hardware UID HMAC and receive a binding.
            if binding.get("mode") == "uid_ndef_composite" or binding.get("uid_hash"):
                binding = self.storage.set_tag_material_binding(
                    credential_id, binding, alias_id=alias["alias_id"]
                )
            payload = {
                **self._credential_event_payload(runtime=runtime, managed_device=None, requested_action=None, pending_action_id=None, source="tag_enrollment"),
                "credential_type": "tag_identity",
                "credential_id": credential_id,
                "alias_id": alias.get("alias_id"),
                "alias_kind": alias.get("kind"),
                "alias_format": alias.get("format"),
                "masked_value": alias.get("masked_value"),
                "confirmed_by": confirmed_by,
                "tag_material_mode": binding.get("mode"),
                "uid_byte_length": binding.get("uid_byte_length"),
                "ndef_record_count": binding.get("ndef_record_count"),
                "ha_tag_uuid_present": bool(binding.get("has_ha_tag_uuid")),
            }
            runtime.update({
                "active": False,
                "state": "completed",
                "verification_ready": False,
                "credential_id": credential_id,
                "alias_id": alias.get("alias_id"),
                "completed_at": utcnow().isoformat(timespec="seconds"),
                "last_error": None,
            })
            self.storage.update_credential_identity_enrollment(runtime)
            await self.storage.log_credential_audit(
                "credential_enrollment_completed",
                extra=payload,
                emit_config_changed=True,
                changed_domains={"users", "credentials"},
                change_source="credential_enrollment",
            )
        except TagEnrollmentError:
            _restore_storage_roots(self.storage, data_snapshot, snapshot_roots)
            raise
        except (KeyError, ValueError) as exc:
            _restore_storage_roots(self.storage, data_snapshot, snapshot_roots)
            code = "credential_missing" if isinstance(exc, KeyError) else "credential_format_invalid"
            raise TagEnrollmentError(code) from exc
        except Exception as exc:
            _restore_storage_roots(self.storage, data_snapshot, snapshot_roots)
            restored = self.storage.get_credential_runtime()
            restored["state"] = "verified_waiting_confirmation"
            restored["last_error"] = "storage_failed"
            self.storage.update_credential_identity_enrollment(restored)
            try:
                await self.storage.log_credential_audit(
                    "credential_enrollment_confirmation_failed",
                    result="failure",
                    extra={
                        "credential_type": "tag_identity",
                        "user_id": restored.get("user_id"),
                        "reader_id": restored.get("expected_reader_id"),
                        "masked_value": restored.get("first_scan_masked_value"),
                        "reason": "storage_failed",
                    },
                )
            except Exception as audit_exc:  # noqa: BLE001 - preserve primary failure
                _LOGGER.warning(
                    "Credential enrollment failure audit could not be persisted "
                    "error_type=%s",
                    type(audit_exc).__name__,
                )
            _LOGGER.exception("Tag enrollment persistence failed")
            raise TagEnrollmentError("storage_failed") from exc
        self._refresh_enrollment_timeout_task()
        self.hass.bus.async_fire("home_alarm_credential_enrollment_completed", payload)
        # The content check stays on the server.
        public_alias = {key: value for key, value in alias.items() if key != "tag_material_binding"}
        return {"credential_id": credential_id, "alias": public_alias}

    async def _record_tag_enrollment_error(self, runtime: dict, reason: str, presentation: dict[str, Any]) -> None:
        snapshot_roots = ("security_runtime", "credential_identity")
        data_snapshot = _snapshot_storage_roots(self.storage, snapshot_roots)
        runtime["last_error"] = reason
        # Name the reader that was used, so the person can pick that one.
        reader = presentation.get("reader") if isinstance(presentation.get("reader"), dict) else {}
        runtime["last_error_reader"] = {
            "name": str(reader.get("name") or "")[:120],
            "enabled": reader.get("enabled", True) is not False,
        }
        self.storage.update_credential_identity_enrollment(runtime)
        try:
            await self.storage.save()
        except BaseException:
            _restore_storage_roots(self.storage, data_snapshot, snapshot_roots
            )
            raise
        await self._log_credential_audit_best_effort(
            "credential_enrollment_failed",
            result="failure",
            extra=self._tag_enrollment_audit_payload(runtime, presentation, "", reason=reason),
        )

    def _tag_enrollment_audit_payload(
        self,
        runtime: dict,
        presentation: dict[str, Any],
        masked_value: str,
        *,
        reason: str,
    ) -> dict[str, Any]:
        reader = presentation.get("reader") if isinstance(presentation.get("reader"), dict) else None
        return {
            "credential_type": "tag_identity",
            "user_id": runtime.get("user_id"),
            "credential_id": runtime.get("credential_id"),
            "alias_kind": presentation.get("alias_kind") or runtime.get("expected_alias_kind"),
            "alias_format": presentation.get("alias_format") or runtime.get("expected_alias_format"),
            "masked_value": masked_value or runtime.get("first_scan_masked_value"),
            "reader_id": (reader or {}).get("reader_id") or presentation.get("reader_id"),
            "reader_name": (reader or {}).get("name"),
            "source_type": presentation.get("source_type"),
            "source_device_id": presentation.get("source_device_id"),
            "scan_count": runtime.get("scan_count"),
            "verification_required": runtime.get("verification_required"),
            "reason": reason,
        }

    async def async_remove_fingerprint_credential(self, credential: dict) -> dict:
        """Attempt optional physical cleanup; logical revocation is caller-owned."""
        if credential.get("physical_delete_supported") is not True:
            return {
                "attempted": False,
                "removed": False,
                "reason": "fingerprint_physical_delete_not_supported_at_enrollment",
            }
        managed_device_id = str(credential.get("managed_device_id") or "")
        if not managed_device_id:
            return {"attempted": False, "removed": False, "reason": "reader_missing"}
        device = self.storage.find_managed_esphome_device(managed_device_id)
        if not device:
            return {"attempted": False, "removed": False, "reason": "reader_unavailable"}
        reader, protection = self.storage.fingerprint_module_protection_for_device(
            managed_device_id
        )
        # Stock firmware has no module binding; there the slot is all we know.
        enhanced = uses_enhanced_fingerprint_component(
            str((protection or {}).get("security_method") or "")
        )
        same_module = bool(
            reader
            and protection
            and (credential.get("module_binding_id") or not enhanced)
            and hmac.compare_digest(
                str(credential.get("module_binding_id") or ""),
                str(protection.get("module_binding_id") or ""),
            )
            and int(credential.get("module_generation") or 0)
            == int(protection.get("generation") or 0)
            and hmac.compare_digest(
                str(credential.get("owner_incarnation_id") or ""),
                str(reader.get("owner_incarnation_id") or ""),
            )
        )
        if not same_module:
            return {
                "attempted": False,
                "removed": False,
                "reason": "fingerprint_physical_delete_binding_mismatch",
            }
        slot = int(credential.get("finger_id") or 0)
        owner = str(reader.get("owner_incarnation_id") or "")
        if self._fingerprint_slot_owner(managed_device_id, slot, owner)[1]:
            return {
                "attempted": False,
                "removed": False,
                "reason": "fingerprint_slot_in_use",
            }
        # From here on the deletion is queued. If the reader is offline or its
        # answer is lost, the slot is emptied when the reader is back.
        self._set_fingerprint_slot_pending(managed_device_id, slot, True)
        await self.storage.save(emit_event=False)
        queued = {
            "attempted": False,
            "removed": False,
            "queued": True,
            "reason": "fingerprint_physical_delete_pending",
        }
        if not device.get("enabled", True) or "delete" not in self._live_fingerprint_operations(
            managed_device_id, owner
        ):
            return queued
        queued["attempted"] = True
        if not await self._call_panel_service(
            managed_device_id, "fingerprint_delete", {"finger_id": str(slot)}
        ):
            return queued
        if enhanced:
            try:
                await self._async_adopt_managed_fingerprint_inventory_change(
                    managed_device_id, removed_slot=slot
                )
            except (FingerprintVaultError, KeyError, TypeError, ValueError) as exc:
                _LOGGER.warning(
                    "home_alarm: fingerprint deletion will be checked again device=%s reason=%s",
                    managed_device_id,
                    str(exc)[:80],
                )
                self.schedule_pending_fingerprint_slots(managed_device_id)
                return queued
        else:
            self._set_fingerprint_slot_pending(managed_device_id, slot, False)
            await self.storage.save(emit_event=False)
        return {"attempted": True, "removed": True, "reason": None}

    def _refresh_enrollment_timeout_task(self) -> None:
        current_task = asyncio.current_task()
        if (
            self._enrollment_timeout_task
            and self._enrollment_timeout_task is not current_task
            and not self._enrollment_timeout_task.done()
        ):
            self._enrollment_timeout_task.cancel()
        self._enrollment_timeout_task = None

        runtime = self.storage.get_credential_runtime()
        if self._tearing_down:
            return
        if not runtime.get("active"):
            return
        expires_at = parse_utc_timestamp(
            runtime.get("confirmation_expires_at")
            if runtime.get("state") == "verified_waiting_confirmation"
            else runtime.get("scan_expires_at") or runtime.get("expires_at")
        )
        # Invalid persisted expiry metadata must not create an immortal
        # enrollment that blocks all future enrollment and keeps accepting
        # scans. Schedule immediate fail-closed cancellation instead.
        delay = (
            max(0.0, (expires_at - utcnow()).total_seconds())
            if expires_at
            else 0.0
        )
        enrollment_id = str(runtime.get("enrollment_id") or runtime.get("enrollment_token") or "")
        self._create_observed_task(
            "_enrollment_timeout_task",
            self._watch_enrollment_timeout(delay, enrollment_id),
            name=f"home_alarm_credential_enrollment_{enrollment_id}",
            context="enrollment_timeout",
        )

    async def _watch_enrollment_timeout(self, delay: float, enrollment_id: str) -> None:
        try:
            await asyncio.sleep(delay)
        except asyncio.CancelledError:
            return
        retry_delay = 5.0
        while not self._tearing_down:
            runtime = self.storage.get_credential_runtime()
            current_id = str(
                runtime.get("enrollment_id") or runtime.get("enrollment_token") or ""
            )
            if not runtime.get("active") or current_id != enrollment_id:
                return
            reason = (
                "confirmation_expired"
                if runtime.get("state") == "verified_waiting_confirmation"
                else "enrollment_expired"
            )
            try:
                await self.async_cancel_enrollment(
                    cancelled_by="timeout", reason=reason
                )
                return
            except asyncio.CancelledError:
                raise
            except Exception as exc:  # Persistence failure must not immortalize enrollment.
                _LOGGER.warning(
                    "home_alarm: expired credential enrollment cleanup will retry "
                    "enrollment_id=%s error_type=%s retry_seconds=%s",
                    enrollment_id,
                    type(exc).__name__,
                    int(retry_delay),
                )
            try:
                await asyncio.sleep(retry_delay)
            except asyncio.CancelledError:
                return
            retry_delay = min(retry_delay * 2.0, 300.0)

    async def _call_panel_service(self, managed_device_id: str | None, key: str, payload: dict[str, Any]) -> bool:
        if not managed_device_id:
            return False
        manager = self.hass.data.get(DOMAIN, {}).get("esphome_manager")
        if manager and hasattr(manager, "async_call_managed_device_service"):
            return await manager.async_call_managed_device_service(managed_device_id, key, payload)
        return False

    async def _fingerprint_hardware_operation(
        self, managed_device_id: str, operation: str, payload: dict[str, Any]
    ) -> dict:
        lock = self._fingerprint_hardware_locks.setdefault(
            str(managed_device_id), asyncio.Lock()
        )
        async with lock:
            return await self._fingerprint_hardware_operation_locked(
                managed_device_id, operation, payload
            )

    async def _retired_fingerprint_hardware_operation(
        self,
        retired_device: dict[str, Any],
        operation: str,
        payload: dict[str, Any],
        *,
        security_method: str,
    ) -> dict[str, Any]:
        """Run one correlated cleanup operation for an exact tombstone."""
        manager = self.hass.data.get(DOMAIN, {}).get("esphome_manager")
        ensure = getattr(manager, "async_ensure_retired_fingerprint_callback", None)
        deliver = getattr(manager, "async_call_retired_fingerprint_service", None)
        if not callable(ensure) or not callable(deliver) or not await ensure(retired_device):
            raise ValueError("fingerprint_module_result_callback_unavailable")
        operation_id = uuid4().hex
        waiter = asyncio.get_running_loop().create_future()
        managed_id = str(retired_device.get("managed_id") or "")
        owner = str(retired_device.get("owner_incarnation_id") or "")
        self._fingerprint_operation_waiters[operation_id] = {
            "future": waiter,
            "managed_device_id": managed_id,
            "owner_incarnation_id": owner,
            "security_method": security_method,
            "generation": str(payload.get("generation") or "").strip(),
            "boot_session": "",
            "manifest_sequence": 0,
        }
        try:
            accepted = await deliver(
                retired_device,
                "fingerprint_module_control",
                {"operation": operation, "operation_id": operation_id, **payload},
            )
            if not accepted:
                raise ValueError("fingerprint_module_control_unavailable")
            return await asyncio.wait_for(
                waiter, timeout=FINGERPRINT_MODULE_OPERATION_TIMEOUT_SECONDS
            )
        finally:
            self._fingerprint_operation_waiters.pop(operation_id, None)

    async def _fingerprint_read_operation_with_retry(
        self,
        managed_device_id: str,
        operation: str,
        payload: dict[str, Any],
        *,
        backoff_seconds: tuple[float, ...] = FINGERPRINT_RECONCILIATION_BACKOFF_SECONDS,
    ) -> dict:
        """Retry only read-only transport failures; authentication stays terminal."""
        for attempt, delay_seconds in enumerate(backoff_seconds):
            if delay_seconds:
                await asyncio.sleep(delay_seconds)
            try:
                return await self._fingerprint_hardware_operation(
                    managed_device_id, operation, payload
                )
            except (FingerprintModuleOperationError, ValueError) as exc:
                if (
                    str(exc) not in FINGERPRINT_UART_FAILURE_REASONS
                    or attempt == len(backoff_seconds) - 1
                ):
                    raise
        raise ValueError("fingerprint_module_verification_timeout")

    async def _fingerprint_hardware_operation_locked(
        self, managed_device_id: str, operation: str, payload: dict[str, Any]
    ) -> dict:
        payload = dict(payload)
        credential_source = payload.pop("_credential_source", "explicit_operation")
        manager = self.hass.data.get(DOMAIN, {}).get("esphome_manager")
        ensure_callback = getattr(
            manager, "async_ensure_managed_incoming_service", None
        )
        if not callable(ensure_callback) or not await ensure_callback(
            managed_device_id, "fingerprint_module_result"
        ):
            # Never start a nonvolatile hardware mutation unless its correlated
            # result has a live, RUBISE-owned return path.
            raise ValueError("fingerprint_module_result_callback_unavailable")
        operation_id = uuid4().hex
        loop = asyncio.get_running_loop()
        waiter = loop.create_future()
        managed_device = self.storage.find_managed_esphome_device(managed_device_id) or {}
        runtime_contract = (
            manager.fingerprint_runtime_contract(managed_device_id)
            if manager is not None
            and hasattr(manager, "fingerprint_runtime_contract")
            else {}
        )
        manifest = runtime_contract.get("manifest") or {}
        observation = {
            "operation": operation,
            "operation_id": operation_id,
            "credential_source": credential_source,
            "boot_session": str(manifest.get("boot_session") or ""),
            "stage": str(payload.get("stage") or ""),
            "result": "pending",
            "reason": None,
            "at": utcnow().isoformat(timespec="seconds"),
        }
        self._fingerprint_reconnect_runtime.setdefault(managed_device_id, {})["last_probe"] = observation
        self._fingerprint_operation_waiters[operation_id] = {
            "future": waiter,
            "managed_device_id": str(managed_device_id),
            "owner_incarnation_id": str(
                managed_device.get("owner_incarnation_id") or ""
            ),
            "security_method": self._fingerprint_release_metadata_for_device(
                managed_device_id
            )["security_method"],
            "generation": str(payload.get("generation") or "").strip(),
            "boot_session": str(manifest.get("boot_session") or "").strip(),
            "manifest_sequence": int(manifest.get("sequence") or 0),
        }
        try:
            accepted = await self._call_panel_service(
                managed_device_id,
                "fingerprint_module_control",
                {"operation": operation, "operation_id": operation_id, **payload},
            )
        except BaseException:
            self._fingerprint_operation_waiters.pop(operation_id, None)
            waiter.cancel()
            observation.update(result="error", reason="fingerprint_module_control_unavailable")
            raise
        if not accepted:
            self._fingerprint_operation_waiters.pop(operation_id, None)
            observation.update(result="error", reason="fingerprint_module_control_unavailable")
            raise ValueError("fingerprint_module_control_unavailable")
        try:
            result = await asyncio.wait_for(
                waiter, timeout=FINGERPRINT_MODULE_OPERATION_TIMEOUT_SECONDS
            )
        except asyncio.TimeoutError as exc:
            observation.update(result="error", reason="fingerprint_module_verification_timeout")
            raise ValueError("fingerprint_module_verification_timeout") from exc
        finally:
            self._fingerprint_operation_waiters.pop(operation_id, None)
        # Only stable diagnostic tokens cross this boundary, never arbitrary
        # module text or credential material.
        reason = str(result.get("reason") or "")
        observation.update(
            result="ok" if str(result.get("result") or "").lower() in {"ok", "verified", "success"} else "error",
            reason=reason if re.fullmatch(r"[a-z_]{1,96}", reason) else None,
            stage=str(result.get("security_state") or "")[:48],
        )
        _LOGGER.debug("home_alarm: fingerprint operation device=%s diagnostic=%s", managed_device_id, observation)
        if str(result.get("result") or "").lower() not in {"ok", "verified", "success"}:
            raise FingerprintModuleOperationError(
                str(result.get("reason") or "fingerprint_module_operation_failed"),
                result,
            )
        return result

    def schedule_fingerprint_module_reverification(
        self, managed_device_id: str, *, force: bool = False
    ) -> None:
        """Compatibility entrypoint; all automatic verification shares one budget."""
        self.schedule_fingerprint_module_readiness(managed_device_id, reconnect=force)

    def schedule_fingerprint_module_readiness(
        self,
        managed_device_id: str,
        *,
        reconnect: bool = False,
    ) -> None:
        """Run one bounded provision/recovery/verification readiness operation."""
        managed_device_id = str(managed_device_id or "").strip()
        if not managed_device_id or self._tearing_down:
            return
        existing = self._fingerprint_reverify_tasks.get(managed_device_id)
        if existing and not existing.done():
            if reconnect:
                # Do not lose a new boot edge while an operation bound to the
                # previous boot session is still unwinding.
                self._fingerprint_reverify_pending.add(managed_device_id)
            return
        reader, protection = self.storage.fingerprint_module_protection_for_device(
            managed_device_id
        )
        pending_slots = bool((protection or {}).get("pending_slots"))
        enhanced = uses_enhanced_fingerprint_component(
            str((protection or {}).get("security_method") or "")
        )
        if not reader or not protection or not (
            protection.get("enabled") or (pending_slots and not enhanced)
        ):
            return
        state = str(protection.get("state") or "")
        if state == "replacement_suspected" or (
            state == "inventory_mismatch" and not pending_slots
        ):
            return
        now = asyncio.get_running_loop().time()
        # A new ESP boot invalidates the runtime proof by design. Its first
        # authenticated status must therefore bypass the ordinary retry
        # cooldown and immediately re-verify the same vaulted tuple.
        if reconnect:
            self._fingerprint_reverify_attempts.pop(managed_device_id, None)
        if managed_device_id in self._fingerprint_reverify_attempts:
            return
        self._fingerprint_reverify_attempts[managed_device_id] = now

        async def _ready() -> None:
            try:
                esphome_manager = self.hass.data.get(DOMAIN, {}).get("esphome_manager")
                contract = (
                    esphome_manager.fingerprint_runtime_contract(managed_device_id)
                    if esphome_manager is not None
                    and hasattr(esphome_manager, "fingerprint_runtime_contract")
                    else {}
                )
                if contract.get("online") is False or contract.get("reason") == "fingerprint_reader_offline":
                    return
                if pending_slots and not enhanced:
                    # Stock firmware offers no inventory to verify.
                    await self._async_finish_pending_fingerprint_slots(managed_device_id)
                    return
                await self.async_reconcile_fingerprint_module_with_retry(
                    managed_device_id, automatic=True, refresh_manifest=True
                )
            except (
                FingerprintVaultError,
                FingerprintModuleOperationError,
                KeyError,
                TypeError,
                ValueError,
            ) as exc:
                # Exhaustion is terminal for this episode, not an invitation
                # for the next heartbeat to restart the retry budget.
                diagnostic = self._fingerprint_reconnect_runtime.setdefault(managed_device_id, {})
                diagnostic.update(state="intervention_required", failure_reason=str(exc)[:80])
                now = asyncio.get_running_loop().time()
                last_log = float(self._fingerprint_reverify_attempts.get(f"log:{managed_device_id}", 0.0) or 0.0)
                if now - last_log >= 300.0:
                    _LOGGER.warning(
                        "home_alarm: fingerprint module readiness failed device=%s "
                        "reconnect=%s reason=%s",
                        managed_device_id,
                        bool(reconnect),
                        str(exc)[:80] or type(exc).__name__,
                    )
                    self._fingerprint_reverify_attempts[f"log:{managed_device_id}"] = now

        creator = getattr(self.hass, "async_create_task", None)
        coro = _ready()
        try:
            task = creator(coro) if callable(creator) else asyncio.create_task(coro)
        except Exception:
            coro.close()
            _LOGGER.exception(
                "home_alarm: could not schedule fingerprint readiness device=%s",
                managed_device_id,
            )
            return
        self._fingerprint_reverify_tasks[managed_device_id] = task

        def _done(done: asyncio.Task) -> None:
            if self._fingerprint_reverify_tasks.get(managed_device_id) is done:
                self._fingerprint_reverify_tasks.pop(managed_device_id, None)
            retry_new_boot = managed_device_id in self._fingerprint_reverify_pending
            self._fingerprint_reverify_pending.discard(managed_device_id)
            if done.cancelled():
                return
            try:
                error = done.exception()
            except Exception:
                _LOGGER.exception(
                    "home_alarm: fingerprint readiness result retrieval failed device=%s",
                    managed_device_id,
                )
                return
            if error is not None:
                self._fingerprint_reconnect_runtime.setdefault(managed_device_id, {}).update(
                    state="intervention_required", failure_reason="fingerprint_module_verification_unavailable",
                )
                _LOGGER.error(
                    "home_alarm: fingerprint readiness task failed device=%s error_type=%s",
                    managed_device_id,
                    type(error).__name__,
                    exc_info=(type(error), error, error.__traceback__),
                )
            if retry_new_boot and not self._tearing_down:
                self.schedule_fingerprint_module_readiness(
                    managed_device_id, reconnect=True
                )

        task.add_done_callback(_done)

    async def _persist_fingerprint_reconciliation(
        self,
        managed_device_id: str,
        protection: dict[str, Any],
        *,
        classification: str,
        recommended_action: str,
        automatic: bool,
        inventory: dict[str, Any] | None = None,
        reason: str | None = None,
        persist_event: bool = False,
    ) -> dict[str, Any]:
        """Persist one redacted reconciliation result."""
        operation = (
            protection.get("staged_operation")
            if isinstance(protection.get("staged_operation"), dict)
            else {}
        )
        payload = {
            "classification": str(classification or "unknown")[:48],
            "recommended_action": str(recommended_action or "none")[:48],
            "automatic": bool(automatic),
            "operation_stage": str(
                protection.get("provisioning_state")
                or operation.get("operation")
                or ""
            )[:48] or None,
            "inventory": {
                "count": int((inventory or {}).get("count") or 0),
                "capacity": int((inventory or {}).get("capacity") or 0),
                "digest": str((inventory or {}).get("digest") or "") or None,
            },
            "reason": str(reason or "")[:96] or None,
            "updated_at": utcnow().isoformat(timespec="seconds"),
        }
        _reader, stored_protection = (
            self.storage.fingerprint_module_protection_for_device(managed_device_id)
        )
        protection["last_reconciliation"] = payload
        if isinstance(stored_protection, dict) and stored_protection == protection:
            return payload
        self.storage.update_fingerprint_module_protection(
            managed_device_id, protection
        )
        await self.storage.save(
            emit_config_changed=bool(persist_event),
            changed_domains={"credentials", "esphome"} if persist_event else None,
            change_source=(
                "fingerprint_module_reconciled" if persist_event else None
            ),
            emit_event=bool(persist_event),
        )
        return payload

    @_serialized_fingerprint_workflow
    async def async_reconcile_fingerprint_module(
        self,
        managed_device_id: str,
        *,
        automatic: bool = True,
        persist_transient: bool = True,
        reader_id: str | None = None,
        owner_incarnation_id: str | None = None,
    ) -> dict[str, Any]:
        """Reconcile one enhanced module without factory-state mutation."""
        reader, protection, _contract = self._fingerprint_enhanced_runtime_contract(
            managed_device_id,
            reader_id=reader_id,
            owner_incarnation_id=owner_incarnation_id,
        )
        if await self._async_reuse_retained_fingerprint_secret(
            managed_device_id, reader, protection
        ):
            reader, protection = self._fingerprint_protection_identity(
                managed_device_id,
                reader_id=reader_id,
                owner_incarnation_id=owner_incarnation_id,
            )
        protection = dict(protection or {})
        binding_id = str(protection.get("module_binding_id") or "")
        secret_ref = str(protection.get("secret_ref") or "")
        generation = int(protection.get("generation") or 0)
        expected = dict(protection.get("expected_inventory") or {})
        expected_digest = str(expected.get("digest") or "")
        pending = (
            protection.get("staged_operation")
            if isinstance(protection.get("staged_operation"), dict)
            else {}
        )
        pending_kind = str(pending.get("operation") or "")
        if pending_kind in _FINGERPRINT_NEW_BINDING_OPERATIONS:
            # The recorded inventory still describes the previous module.
            expected_digest = ""

        if secret_ref and binding_id and generation > 0:
            secret = await self._fingerprint_vault.async_get(
                secret_ref=secret_ref,
                binding_id=binding_id,
                generation=generation,
            )
            probed = await self._fingerprint_probe_vaulted_pairs(
                managed_device_id,
                protection,
                target_password=secret.password,
                target_address=secret.address,
                include_orphaned=False,
                include_factory=False,
            )
            if probed:
                observed = self._fingerprint_inventory_from_result(probed)
                if expected_digest and not hmac.compare_digest(
                    expected_digest, str(observed.get("digest") or "")
                ) and not self._accept_pending_fingerprint_slot_change(protection, observed):
                    protection.update({
                        "state": "inventory_mismatch",
                        "failure_reason": "fingerprint_inventory_mismatch",
                    })
                    self.storage.suspend_fingerprint_bindings_for_device(
                        managed_device_id, reason="fingerprint_inventory_mismatch"
                    )
                    reconciliation = await self._persist_fingerprint_reconciliation(
                        managed_device_id,
                        protection,
                        classification="inventory_mismatch",
                        recommended_action="replace",
                        automatic=automatic,
                        inventory=observed,
                        reason="fingerprint_inventory_mismatch",
                        persist_event=True,
                    )
                    return {"result": "attention_required", **reconciliation}

                if (
                    not probed.get("probed_matches_target")
                    and pending_kind in {
                        "provision", "recover", "setup_new",
                        "setup_with_templates", "replace",
                    }
                ):
                    # The journal is authoritative about the intended final
                    # tuple. An older same-binding tuple proves continuity but
                    # must not silently replace that target in the vault.
                    await self.async_provision_fingerprint_module(
                        managed_device_id,
                        force_recovery=True,
                        reader_id=str(reader.get("reader_id") or "") or None,
                        owner_incarnation_id=str(
                            reader.get("owner_incarnation_id") or ""
                        ) or None,
                    )
                    _reader, completed = (
                        self.storage.fingerprint_module_protection_for_device(
                            managed_device_id
                        )
                    )
                    completed_inventory = dict(
                        (completed or {}).get("expected_inventory") or {}
                    )
                    reconciliation = await self._persist_fingerprint_reconciliation(
                        managed_device_id,
                        dict(completed or {}),
                        classification="recovered",
                        recommended_action="none",
                        automatic=automatic,
                        inventory=completed_inventory,
                        persist_event=True,
                    )
                    return {"result": "ok", **reconciliation}

                if automatic and not probed.get("probed_matches_target"):
                    # Continuity is proven, but subsequent scan challenges use
                    # the active tuple. Do not claim readiness with a different
                    # credential or silently rewrite that tuple outside a journal.
                    protection.update(state="recovery_required", failure_reason="fingerprint_module_recovery_required")
                    reconciliation = await self._persist_fingerprint_reconciliation(
                        managed_device_id, protection, classification="known_recoverable",
                        recommended_action="recover", automatic=True, inventory=observed,
                        reason="fingerprint_module_recovery_required", persist_event=True,
                    )
                    return {"result": "attention_required", **reconciliation}

                probed_password = int(probed.get("probed_password") or 0) & 0xFFFFFFFF
                probed_address = int(probed.get("probed_address") or 0xFFFFFFFF) & 0xFFFFFFFF
                if not automatic and not probed.get("probed_matches_target"):
                    await self._fingerprint_vault.async_put(
                        secret_ref=secret_ref,
                        binding_id=binding_id,
                        generation=generation,
                        password=probed_password,
                        address=probed_address,
                    )
                    protection["address_verifier"] = module_address_verifier(
                        binding_id, generation, probed_address
                    )
                now = utcnow().isoformat(timespec="seconds")
                protection.update({
                    "state": "protected_verified",
                    "provisioning_state": "protected_ready",
                    "expected_inventory": observed,
                    "last_verified_at": now,
                    "last_inventory_at": now,
                    "last_verified_secret_ref": secret_ref,
                    "last_verified_binding_id": binding_id,
                    "last_verified_generation": generation,
                    "failure_reason": None,
                    "staged_operation": None,
                })
                if pending_kind in _FINGERPRINT_NEW_BINDING_OPERATIONS:
                    self.storage.suspend_fingerprint_bindings_for_device(
                        managed_device_id, reason="intentional_module_replacement"
                    )
                self._confirm_current_fingerprint_bindings(
                    managed_device_id,
                    reader,
                    binding_id=binding_id,
                    generation=generation,
                    occupied_slots=observed["occupied_slots"],
                )
                self._record_fingerprint_runtime_verification(
                    managed_device_id, probed, generation=generation
                )
                reconciliation = await self._persist_fingerprint_reconciliation(
                    managed_device_id,
                    protection,
                    classification=(
                        "ready" if probed.get("probed_matches_target") else "recovered"
                    ),
                    recommended_action="none",
                    automatic=automatic,
                    inventory=observed,
                    persist_event=True,
                )
                await self._async_finish_pending_fingerprint_slots(managed_device_id)
                return {"result": "ok", **reconciliation}

        detection = await self.async_detect_fingerprint_module(
            managed_device_id,
            probe_known=False,
            reader_id=str(reader.get("reader_id") or "") or None,
            owner_incarnation_id=str(reader.get("owner_incarnation_id") or "") or None,
        )
        detection_inventory = {
            "count": int(detection.get("inventory_count") or 0),
            "capacity": int(detection.get("capacity") or 0),
            "digest": str(detection.get("inventory_digest") or ""),
        }
        if (
            pending_kind == "disable"
            and detection.get("classification") in {"factory_empty", "factory_with_templates"}
            # Reconnect deliberately refuses to identify an empty module from
            # an empty inventory alone.  An interrupted Disable is different:
            # its persisted journal already proves intent, so an exact digest
            # match (including the valid empty digest) is enough to commit the
            # completed factory-state transition without re-protecting it.
            and expected_digest
            and hmac.compare_digest(
                expected_digest, str(detection.get("inventory_digest") or "")
            )
        ):
            old_ref = secret_ref
            protection.update({
                "enabled": False,
                "state": "unprotected",
                "module_binding_id": None,
                "generation": 0,
                "secret_ref": None,
                "address_verifier": None,
                "failure_reason": None,
                "staged_operation": None,
            })
            reconciliation = await self._persist_fingerprint_reconciliation(
                managed_device_id,
                protection,
                classification="disable_completed",
                recommended_action="none",
                automatic=automatic,
                inventory=detection_inventory,
                persist_event=True,
            )
            if old_ref:
                await self._fingerprint_vault.async_delete(old_ref)
            return {"result": "ok", **reconciliation}

        classification = str(detection.get("classification") or "ambiguous")
        recommended_action = str(detection.get("recommended_action") or "none")
        if classification == "factory_with_templates" and recommended_action == "reconnect_existing":
            classification = "factory_reconnect_required"
        protection.update({
            "state": (
                "replacement_suspected"
                if recommended_action == "replace"
                else "verification_unavailable"
            ),
            "failure_reason": str(
                detection.get("reason") or "fingerprint_module_verification_unavailable"
            )[:80],
        })
        if (
            not persist_transient
            and classification == "unreachable"
            and str(protection.get("failure_reason") or "")
            in FINGERPRINT_UART_FAILURE_REASONS
        ):
            return {
                "result": "retryable",
                "classification": classification,
                "recommended_action": recommended_action,
                "automatic": bool(automatic),
                "operation_stage": str(
                    protection.get("provisioning_state")
                    or (protection.get("staged_operation") or {}).get("operation")
                    or ""
                )[:48] or None,
                "inventory": detection_inventory,
                "reason": protection.get("failure_reason"),
            }
        reconciliation = await self._persist_fingerprint_reconciliation(
            managed_device_id,
            protection,
            classification=classification,
            recommended_action=recommended_action,
            automatic=automatic,
            inventory=detection_inventory,
            reason=protection.get("failure_reason"),
            persist_event=True,
        )
        return {"result": "attention_required", **reconciliation}

    @_serialized_fingerprint_workflow
    async def async_reconcile_fingerprint_module_with_retry(
        self,
        managed_device_id: str,
        *,
        automatic: bool = True,
        reader_id: str | None = None,
        owner_incarnation_id: str | None = None,
        refresh_manifest: bool = False,
    ) -> dict[str, Any]:
        """Run bounded reconciliation and publish only its terminal result."""
        attempts = len(FINGERPRINT_RECONCILIATION_BACKOFF_SECONDS)
        result: dict[str, Any] = {}
        diagnostic = self._fingerprint_reconnect_runtime.setdefault(managed_device_id, {})
        diagnostic.update(state="reconnecting", attempt_count=0, failure_reason=None)
        for attempt, delay_seconds in enumerate(
            FINGERPRINT_RECONCILIATION_BACKOFF_SECONDS
        ):
            if delay_seconds:
                await asyncio.sleep(delay_seconds)
            diagnostic.update(attempt_count=attempt + 1, last_attempt_at=utcnow().isoformat(timespec="seconds"))
            try:
                if refresh_manifest:
                    manager = self.hass.data.get(DOMAIN, {}).get("esphome_manager")
                    await manager.async_refresh_fingerprint_runtime(managed_device_id)
                result = await self.async_reconcile_fingerprint_module(
                    managed_device_id,
                    automatic=automatic,
                    persist_transient=attempt == attempts - 1,
                    reader_id=reader_id,
                    owner_incarnation_id=owner_incarnation_id,
                )
                if refresh_manifest and result.get("result") == "ok":
                    # The pre-verification boot manifest may report a failed
                    # Grow initialization. Observe its new state immediately.
                    contract = await manager.async_refresh_fingerprint_runtime(managed_device_id)
                    if contract.get("ready") is False:
                        result = {
                            **result, "result": "attention_required",
                            "reason": contract.get("reason") or "fingerprint_module_verification_unavailable",
                        }
            except (FingerprintVaultError, ValueError) as exc:
                reason = str(exc)
                transient = reason in FINGERPRINT_UART_FAILURE_REASONS or reason in {
                    "fingerprint_firmware_status_timeout", "fingerprint_firmware_manifest_timeout",
                    "fingerprint_module_verification_timeout", "fingerprint_module_control_unavailable",
                }
                if transient and attempt < attempts - 1:
                    continue
                diagnostic.update(state="intervention_required", failure_reason=reason[:80])
                raise
            if result.get("result") != "retryable":
                diagnostic.update(
                    state="ready" if result.get("result") == "ok" else "intervention_required",
                    failure_reason=result.get("reason"),
                )
                return result
        return result

    @staticmethod
    def _fingerprint_inventory_from_result(result: dict[str, Any]) -> dict[str, Any]:
        raw_slots = result.get("occupied_slots") or []
        if isinstance(raw_slots, str):
            raw_slots = re.split(r"[,; ]+", raw_slots.strip())
        slots = sorted({
            int(value) for value in raw_slots
            if str(value).strip().isdigit() and int(value) >= 0
        })

        def _as_int(value: Any) -> int:
            try:
                parsed = int(value)
            except (TypeError, ValueError):
                return 0
            return parsed if parsed >= 0 else 0

        capacity = _as_int(result.get("capacity"))
        security_level = _as_int(result.get("security_level"))
        return {
            "occupied_slots": slots,
            "count": len(slots),
            "capacity": capacity,
            "security_level": security_level,
            "digest": inventory_digest(
                slots, capacity=capacity, security_level=security_level
            ),
        }

    def _fingerprint_enhanced_runtime_contract(
        self,
        managed_device_id: str,
        *,
        reader_id: str | None = None,
        owner_incarnation_id: str | None = None,
    ) -> tuple[dict, dict, dict]:
        reader, protection = self._fingerprint_protection_identity(
            managed_device_id,
            reader_id=reader_id,
            owner_incarnation_id=owner_incarnation_id,
        )
        manager = self.hass.data.get(DOMAIN, {}).get("esphome_manager")
        getter = getattr(manager, "fingerprint_runtime_contract", None)
        contract = (
            getter(
                managed_device_id,
                owner_incarnation_id=str(reader.get("owner_incarnation_id") or "") or None,
            )
            if callable(getter)
            else {}
        )
        manifest = contract.get("manifest") if isinstance(contract.get("manifest"), dict) else {}
        method = normalize_fingerprint_security_method(
            manifest.get("security_method") or protection.get("security_method"),
            protection.get("enabled", True),
        )
        operations = set(manifest.get("operations") or [])
        if (
            not contract.get("fresh_manifest")
            or not uses_enhanced_fingerprint_component(method)
            or manifest.get("inventory_capability") != "full"
            or not {"inventory", "module_control", "runtime_verify"}.issubset(operations)
        ):
            raise ValueError("fingerprint_module_setup_unsupported")
        return reader, protection, contract

    def fingerprint_binding_consistency(
        self, managed_device_id: str, protection: dict[str, Any]
    ) -> dict[str, Any]:
        """Report whether active logical bindings match the protected module."""
        binding_id = str(protection.get("module_binding_id") or "")
        generation = int(protection.get("generation") or 0)
        occupied_slots = {
            int(slot)
            for slot in (protection.get("expected_inventory") or {}).get(
                "occupied_slots", []
            )
            if str(slot).strip().isdigit()
        }
        mismatched = 0
        active = 0
        registry_getter = getattr(
            self.storage, "get_credential_identity_registry", None
        )
        if not callable(registry_getter):
            return {"consistent": True, "active_count": 0, "mismatched_count": 0}
        for identity in registry_getter().get("identities", []) or []:
            if (
                not isinstance(identity, dict)
                or identity.get("credential_type") != "fingerprint"
                or not identity.get("enabled", True)
                or identity.get("revoked", False)
            ):
                continue
            for binding in identity.get("bindings", []) or []:
                if (
                    not isinstance(binding, dict)
                    or str(binding.get("managed_device_id") or "")
                    != str(managed_device_id)
                    or not binding.get("enabled", True)
                    or not binding.get("verified", True)
                    or binding.get("status", "confirmed") != "confirmed"
                ):
                    continue
                active += 1
                try:
                    binding_slot = int(binding.get("template_slot"))
                except (TypeError, ValueError):
                    binding_slot = -1
                if (
                    not hmac.compare_digest(
                        str(binding.get("module_binding_id") or ""), binding_id
                    )
                    or int(binding.get("module_generation") or 0) != generation
                    or binding_slot not in occupied_slots
                ):
                    mismatched += 1
        return {
            "consistent": mismatched == 0,
            "active_count": active,
            "mismatched_count": mismatched,
        }

    def _has_fingerprint_bindings_for_device(self, managed_device_id: str) -> bool:
        """Return whether replacement setup must account for existing authority."""
        for identity in self.storage.get_credential_identity_registry().get(
            "identities", []
        ) or []:
            if not isinstance(identity, dict) or identity.get("credential_type") != "fingerprint":
                continue
            for binding in identity.get("bindings", []) or []:
                if (
                    isinstance(binding, dict)
                    and str(binding.get("managed_device_id") or "")
                    == str(managed_device_id)
                    and binding.get("enabled", True)
                    and binding.get("status", "confirmed") != "retired"
                ):
                    return True
        return False

    def _restore_exact_fingerprint_bindings_after_reconnect(
        self,
        managed_device_id: str,
        reader: dict[str, Any],
        *,
        binding_id: str,
        generation: int,
        occupied_slots: list[int],
        commit: bool = True,
    ) -> int:
        """Restore one unambiguous slot-for-slot assignment after confirmation."""
        owner = str(reader.get("owner_incarnation_id") or "")
        target_slots = set(int(slot) for slot in occupied_slots)
        groups: dict[tuple[str, int], list[dict[str, Any]]] = {}
        for identity in self.storage.get_credential_identity_registry().get(
            "identities", []
        ) or []:
            if (
                not isinstance(identity, dict)
                or identity.get("credential_type") != "fingerprint"
                or not identity.get("enabled", True)
                or identity.get("revoked", False)
            ):
                continue
            for binding in identity.get("bindings", []) or []:
                if (
                    not isinstance(binding, dict)
                    or str(binding.get("managed_device_id") or "")
                    != str(managed_device_id)
                    or not binding.get("enabled", True)
                    or binding.get("status", "confirmed") == "retired"
                ):
                    continue
                binding_owner = str(binding.get("owner_incarnation_id") or "")
                if owner and binding_owner and not hmac.compare_digest(owner, binding_owner):
                    continue
                key = (
                    str(binding.get("module_binding_id") or ""),
                    int(binding.get("module_generation") or 0),
                )
                groups.setdefault(key, []).append(binding)

        exact_groups = []
        for rows in groups.values():
            try:
                slots = [
                    int(row["template_slot"])
                    for row in rows
                    if row.get("template_slot") is not None
                ]
            except (KeyError, TypeError, ValueError):
                continue
            if (
                len(slots) == len(rows)
                and set(slots) == target_slots
                and len(slots) == len(set(slots))
            ):
                exact_groups.append(rows)
        if len(exact_groups) != 1:
            return 0

        if not commit:
            return len(exact_groups[0])

        restored = 0
        for binding in exact_groups[0]:
            binding.update({
                "reader_id": str(reader.get("reader_id") or binding.get("reader_id") or ""),
                "module_binding_id": binding_id,
                "module_generation": int(generation),
                "verified": True,
                "status": "confirmed",
                "failure_reason": None,
                "updated_at": utcnow().isoformat(timespec="seconds"),
            })
            restored += 1
        return restored

    def _confirm_current_fingerprint_bindings(
        self,
        managed_device_id: str,
        reader: dict[str, Any],
        *,
        binding_id: str,
        generation: int,
        occupied_slots: list[int],
    ) -> int:
        """Reactivate only assignments already bound to this exact module."""
        owner = str(reader.get("owner_incarnation_id") or "")
        slots = {int(slot) for slot in occupied_slots}
        confirmed = 0
        registry_getter = getattr(
            self.storage, "get_credential_identity_registry", None
        )
        if not callable(registry_getter):
            return 0
        for identity in registry_getter().get("identities", []) or []:
            if (
                not isinstance(identity, dict)
                or identity.get("credential_type") != "fingerprint"
                or not identity.get("enabled", True)
                or identity.get("revoked", False)
            ):
                continue
            for binding in identity.get("bindings", []) or []:
                if (
                    not isinstance(binding, dict)
                    or str(binding.get("managed_device_id") or "")
                    != str(managed_device_id)
                    or not binding.get("enabled", True)
                    or binding.get("status", "confirmed") == "retired"
                ):
                    continue
                binding_owner = str(binding.get("owner_incarnation_id") or "")
                if not hmac.compare_digest(owner, binding_owner):
                    continue
                try:
                    slot = int(binding.get("template_slot"))
                except (TypeError, ValueError):
                    continue
                if (
                    slot not in slots
                    or not hmac.compare_digest(
                        str(binding.get("module_binding_id") or ""), binding_id
                    )
                    or int(binding.get("module_generation") or 0) != int(generation)
                ):
                    continue
                binding.update({
                    "verified": True,
                    "status": "confirmed",
                    "failure_reason": None,
                    "updated_at": utcnow().isoformat(timespec="seconds"),
                })
                confirmed += 1
        return confirmed

    @staticmethod
    def _fingerprint_detection_payload(
        classification: str,
        *,
        inventory: dict[str, Any] | None = None,
        profile: dict[str, Any] | None = None,
        reason: str | None = None,
        suspends_existing_bindings: bool = False,
        reconnect_eligible: bool = False,
        recoverable_existing_binding: bool = False,
        recommended_action: str | None = None,
        trusted_inventory_match: bool = False,
    ) -> dict[str, Any]:
        inventory = inventory or {}
        if not recommended_action:
            recommended_action = {
                "factory_empty": "setup_new",
                "factory_with_templates": "setup_with_templates",
                "known_recoverable": "automatic_recovery",
                "credentials_required": "enter_credentials",
            }.get(classification, "none")
        return {
            "classification": classification,
            "setup_eligible": classification == "factory_empty",
            "factory_profile_id": profile.get("id") if profile else None,
            "factory_profile_label": profile.get("label") if profile else None,
            "inventory_count": int(inventory.get("count") or 0),
            "capacity": int(inventory.get("capacity") or 0),
            "inventory_capability": "full",
            "inventory_digest": str(inventory.get("digest") or "") or None,
            "suspends_existing_bindings": bool(suspends_existing_bindings),
            "requires_fresh_enrollment": bool(suspends_existing_bindings),
            "reconnect_eligible": bool(reconnect_eligible),
            "recoverable_existing_binding": bool(recoverable_existing_binding),
            "trusted_inventory_match": bool(trusted_inventory_match),
            "recommended_action": str(recommended_action),
            "preserves_templates": bool(
                classification == "factory_with_templates"
                or reconnect_eligible
                or recoverable_existing_binding
            ),
            "preserves_generation": bool(
                reconnect_eligible or recoverable_existing_binding
            ),
            "reason": str(reason or "") or None,
        }

    @_serialized_fingerprint_workflow
    async def async_detect_fingerprint_module(
        self,
        managed_device_id: str,
        *,
        reader_id: str | None = None,
        owner_incarnation_id: str | None = None,
        probe_known: bool = True,
    ) -> dict[str, Any]:
        """Classify an enhanced module using bounded, read-only probes."""
        try:
            reader, protection, _contract = self._fingerprint_enhanced_runtime_contract(
                managed_device_id,
                reader_id=reader_id,
                owner_incarnation_id=owner_incarnation_id,
            )
        except ValueError as exc:
            reason = str(exc)
            if reason == "fingerprint_module_setup_unsupported":
                return self._fingerprint_detection_payload(
                    "unsupported", reason=reason
                )
            raise
        if await self._async_reuse_retained_fingerprint_secret(
            managed_device_id, reader, protection
        ):
            reader, protection = self._fingerprint_protection_identity(
                managed_device_id,
                reader_id=reader_id,
                owner_incarnation_id=owner_incarnation_id,
            )
        generation = max(0, int(protection.get("generation") or 0))
        suspends = bool(
            protection.get("last_verified_at")
            and protection.get("module_binding_id")
            and generation > 0
        ) or self._has_fingerprint_bindings_for_device(managed_device_id)

        secret_ref = str(protection.get("secret_ref") or "").strip()
        binding_id = str(protection.get("module_binding_id") or "").strip()
        current_secret = None
        if probe_known and secret_ref and binding_id and generation > 0:
            try:
                current_secret = await self._fingerprint_vault.async_get(
                    secret_ref=secret_ref,
                    binding_id=binding_id,
                    generation=generation,
                )
                result = await self._fingerprint_hardware_operation(
                    managed_device_id,
                    "verify_inventory",
                    {
                        "password": f"{current_secret.password:08x}",
                        "module_address": f"{current_secret.address:08x}",
                        "generation": str(generation),
                    },
                )
                inventory = self._fingerprint_inventory_from_result(result)
                trusted_digest = str(
                    (protection.get("expected_inventory") or {}).get("digest") or ""
                )
                if not trusted_digest or not (
                    hmac.compare_digest(trusted_digest, str(inventory.get("digest") or ""))
                    or self._accept_pending_fingerprint_slot_change(dict(protection), inventory)
                ):
                    return self._fingerprint_detection_payload(
                        "ambiguous",
                        inventory=inventory,
                        reason="fingerprint_inventory_review_required",
                        suspends_existing_bindings=False,
                    )
                binding_consistency = self.fingerprint_binding_consistency(
                    managed_device_id, protection
                )
                restorable_count = (
                    self._restore_exact_fingerprint_bindings_after_reconnect(
                        managed_device_id,
                        reader,
                        binding_id=binding_id,
                        generation=generation,
                        occupied_slots=inventory["occupied_slots"],
                        commit=False,
                    )
                    if not binding_consistency.get("consistent", True)
                    else 0
                )
                return self._fingerprint_detection_payload(
                    "known_protected",
                    inventory=inventory,
                    suspends_existing_bindings=False,
                    reconnect_eligible=restorable_count > 0,
                    recommended_action=(
                        "reconnect_existing"
                        if restorable_count > 0
                        else "review_templates"
                        if not binding_consistency.get("consistent", True)
                        else "none"
                    ),
                )
            except (FingerprintVaultError, FingerprintModuleOperationError, ValueError):
                pass

        # A completed module can still be using a tuple persisted by an
        # interrupted earlier stage. Probe only encrypted tuples already bound
        # to this reader. This is read-only and never invents continuity from a
        # slot number or from a factory credential.
        if probe_known and binding_id and generation > 0:
            fallback_password = int(getattr(current_secret, "password", 0))
            fallback_address = int(getattr(current_secret, "address", 0xFFFFFFFF))
            recovered = await self._fingerprint_probe_vaulted_pairs(
                managed_device_id,
                protection,
                target_password=fallback_password,
                target_address=fallback_address,
                include_orphaned=False,
                include_factory=False,
            )
            if recovered and recovered.get("probed_secret_ref"):
                inventory = self._fingerprint_inventory_from_result(recovered)
                trusted_digest = str(
                    (protection.get("expected_inventory") or {}).get("digest") or ""
                )
                persisted_recovery_refs = {
                    str(item.get("secret_ref") or "")
                    for item in (protection.get("recovery_candidates") or [])
                    if isinstance(item, dict) and item.get("secret_ref")
                }
                last_verified_ref = str(
                    protection.get("last_verified_secret_ref") or ""
                )
                if last_verified_ref:
                    persisted_recovery_refs.add(last_verified_ref)
                from_persisted_recovery_chain = str(
                    recovered.get("probed_secret_ref") or ""
                ) in persisted_recovery_refs
                if (
                    from_persisted_recovery_chain
                    and trusted_digest
                    and hmac.compare_digest(
                        trusted_digest, str(inventory.get("digest") or "")
                    )
                ):
                    return self._fingerprint_detection_payload(
                        "known_recoverable",
                        inventory=inventory,
                        suspends_existing_bindings=False,
                        recoverable_existing_binding=True,
                    )
                return self._fingerprint_detection_payload(
                    "ambiguous",
                    inventory=inventory,
                    reason="fingerprint_inventory_review_required",
                    suspends_existing_bindings=False,
                )

        last_reason = "fingerprint_module_credentials_required"
        for profile in FINGERPRINT_FACTORY_PROFILES:
            try:
                result = await self._fingerprint_hardware_operation(
                    managed_device_id,
                    "verify_inventory",
                    {
                        "password": f"{int(profile['password']):08x}",
                        "_credential_source": "factory_diagnostic",
                        "module_address": f"{int(profile['address']):08x}",
                        "generation": str(generation),
                    },
                )
            except FingerprintModuleOperationError as exc:
                last_reason = str(exc)
                continue
            except ValueError as exc:
                reason = str(exc)
                unreachable = reason in FINGERPRINT_UART_FAILURE_REASONS or reason in {
                    "no_response_any_tuple", "uart_absent", "transport_unavailable",
                }
                return self._fingerprint_detection_payload(
                    "unreachable" if unreachable else "ambiguous",
                    reason=reason,
                    suspends_existing_bindings=suspends,
                )
            inventory = self._fingerprint_inventory_from_result(result)
            if inventory["capacity"] <= 0:
                return self._fingerprint_detection_payload(
                    "ambiguous",
                    inventory=inventory,
                    profile=profile,
                    reason="fingerprint_inventory_unavailable",
                    suspends_existing_bindings=suspends,
                )
            trusted_digest = str(
                (protection.get("expected_inventory") or {}).get("digest") or ""
            )
            trusted_inventory_match = bool(
                suspends
                and inventory["count"] > 0
                and trusted_digest
                and hmac.compare_digest(
                    trusted_digest, str(inventory.get("digest") or "")
                )
            )
            return self._fingerprint_detection_payload(
                "factory_empty" if inventory["count"] == 0 else "factory_with_templates",
                inventory=inventory,
                profile=profile,
                reason=(
                    None if inventory["count"] == 0
                    else "fingerprint_factory_module_contains_templates"
                ),
                suspends_existing_bindings=suspends,
                reconnect_eligible=trusted_inventory_match,
                trusted_inventory_match=trusted_inventory_match,
                recommended_action=(
                    "replace"
                    if suspends and not trusted_inventory_match
                    else "reconnect_existing"
                    if trusted_inventory_match
                    else "setup_new"
                    if inventory["count"] == 0
                    else "setup_with_templates"
                ),
            )

        unreachable = last_reason in FINGERPRINT_UART_FAILURE_REASONS or last_reason in {
            "no_response_any_tuple", "uart_absent", "transport_unavailable",
        }
        malformed = last_reason in {
            "malformed_response", "malformed_packet", "fingerprint_malformed_response",
        }
        return self._fingerprint_detection_payload(
            "unreachable" if unreachable else "ambiguous" if malformed else "credentials_required",
            reason=last_reason,
            suspends_existing_bindings=suspends,
        )

    @_serialized_fingerprint_workflow
    async def async_detect_fingerprint_module_with_retry(
        self,
        managed_device_id: str,
        *,
        reader_id: str | None = None,
        owner_incarnation_id: str | None = None,
    ) -> dict[str, Any]:
        """Retry only transient read-only module classifications."""
        result: dict[str, Any] = {}
        for attempt, delay_seconds in enumerate(
            FINGERPRINT_RECONCILIATION_BACKOFF_SECONDS
        ):
            if delay_seconds:
                await asyncio.sleep(delay_seconds)
            result = await self.async_detect_fingerprint_module(
                managed_device_id,
                reader_id=reader_id,
                owner_incarnation_id=owner_incarnation_id,
            )
            if (
                result.get("classification") != "unreachable"
                or str(result.get("reason") or "")
                not in FINGERPRINT_UART_FAILURE_REASONS
                or attempt == len(FINGERPRINT_RECONCILIATION_BACKOFF_SECONDS) - 1
            ):
                return result
        return result

    async def async_probe_fingerprint_credentials(
        self,
        managed_device_id: str,
        *,
        password: int,
        address: int,
        reader_id: str | None = None,
        owner_incarnation_id: str | None = None,
    ) -> dict[str, Any]:
        """Verify administrator-supplied credentials without persisting them."""
        _reader, protection, _contract = self._fingerprint_enhanced_runtime_contract(
            managed_device_id,
            reader_id=reader_id,
            owner_incarnation_id=owner_incarnation_id,
        )
        result = await self._fingerprint_read_operation_with_retry(
            managed_device_id,
            "verify_inventory",
            {
                "password": f"{int(password) & 0xFFFFFFFF:08x}",
                "module_address": f"{int(address) & 0xFFFFFFFF:08x}",
                "generation": str(max(0, int(protection.get("generation") or 0))),
            },
        )
        inventory = self._fingerprint_inventory_from_result(result)
        if inventory["capacity"] <= 0:
            raise ValueError("fingerprint_inventory_unavailable")
        trusted = protection.get("expected_inventory") or {}
        trusted_digest = str(trusted.get("digest") or "")
        same_binding = bool(
            trusted_digest
            and hmac.compare_digest(trusted_digest, str(inventory.get("digest") or ""))
            and protection.get("secret_ref")
            and protection.get("module_binding_id")
            and int(protection.get("generation") or 0) > 0
        )
        classification = (
            "restore_known_binding"
            if same_binding
            else "setup_empty"
            if inventory["count"] == 0
            else "inventory_review_required"
        )
        suspends_existing = bool(
            protection.get("last_verified_at")
            and protection.get("module_binding_id")
            and int(protection.get("generation") or 0) > 0
            and classification == "setup_empty"
        )
        return {
            "classification": classification,
            "inventory_count": inventory["count"],
            "capacity": inventory["capacity"],
            "inventory_digest": inventory["digest"],
            "restores_existing_binding": same_binding,
            "setup_eligible": classification == "setup_empty",
            "requires_fresh_enrollment": classification == "setup_empty",
            "suspends_existing_bindings": suspends_existing,
        }

    @staticmethod
    def _optional_int(value: Any) -> int | None:
        if value is None or value == "":
            return None
        try:
            return int(value)
        except (TypeError, ValueError):
            return None

    def _fingerprint_module_result_protocol_error(
        self, payload: dict[str, Any], method: str
    ) -> str | None:
        """Reject ABI/handshake mismatches without treating envelope v2 as ABI 1."""
        if not uses_enhanced_fingerprint_component(method):
            return None
        expected = fingerprint_release_metadata(method)
        expected_abi = int(expected.get("component_protocol_version") or 0)
        expected_firmware = int(
            expected.get("protocol_version") or FINGERPRINT_FIRMWARE_PROTOCOL_VERSION
        )
        abi = self._optional_int(payload.get("component_protocol_version"))
        firmware = self._optional_int(payload.get("firmware_protocol_version"))
        legacy = self._optional_int(payload.get("protocol_version"))
        if abi is None:
            if legacy == expected_firmware:
                abi = expected_abi
            elif legacy == expected_abi:
                abi = legacy
            else:
                return "unsupported_fingerprint_component_protocol"
        if abi != expected_abi:
            return "unsupported_fingerprint_component_protocol"
        if firmware is not None and firmware != expected_firmware:
            return "unsupported_fingerprint_firmware_protocol"
        if firmware is None and legacy not in {None, expected_firmware, expected_abi}:
            return "unsupported_fingerprint_firmware_protocol"
        return None

    async def async_handle_fingerprint_module_result(self, payload: dict[str, Any]) -> None:
        if self._tearing_down:
            return
        operation_id = str(payload.get("operation_id") or "").strip()
        pending = self._fingerprint_operation_waiters.get(operation_id)
        waiter = pending.get("future") if pending else None
        if not waiter or waiter.done():
            return
        if not hmac.compare_digest(
            str(pending.get("managed_device_id") or ""),
            str(payload.get("managed_device_id") or ""),
        ):
            return
        expected_owner = str(pending.get("owner_incarnation_id") or "").strip()
        observed_owner = str(payload.get("owner_incarnation_id") or "").strip()
        if expected_owner and not hmac.compare_digest(expected_owner, observed_owner):
            waiter.set_result({
                "result": "error",
                "reason": "fingerprint_reader_incarnation_stale",
            })
            return
        expected_generation = str(pending.get("generation") or "").strip()
        observed_generation = str(payload.get("generation") or "").strip()
        if expected_generation and not hmac.compare_digest(
            expected_generation, observed_generation
        ):
            waiter.set_result({
                "result": "error",
                "reason": "fingerprint_module_generation_mismatch",
            })
            return
        expected_boot = str(pending.get("boot_session") or "").strip()
        observed_boot = str(payload.get("boot_session") or "").strip()
        manager = getattr(self.hass, "data", {}).get(DOMAIN, {}).get("esphome_manager")
        contract_getter = getattr(manager, "fingerprint_runtime_contract", None)
        current_manifest = (
            (contract_getter(str(pending.get("managed_device_id") or "")) or {}).get("manifest") or {}
            if callable(contract_getter) else {}
        )
        current_boot = str(current_manifest.get("boot_session") or "")
        if expected_boot and current_boot and current_boot != expected_boot:
            waiter.set_result({"result": "error", "reason": "fingerprint_module_boot_session_mismatch"})
            return
        expected_sequence = int(pending.get("manifest_sequence") or 0)
        try:
            observed_sequence = int(payload.get("manifest_sequence") or 0)
        except (TypeError, ValueError):
            observed_sequence = 0
        if expected_boot and not hmac.compare_digest(expected_boot, observed_boot):
            waiter.set_result({
                "result": "error",
                "reason": "fingerprint_module_boot_session_mismatch",
            })
            return
        # Heartbeats and status refreshes legitimately advance this monotonic
        # sequence while a hardware operation is in flight. The boot-session
        # binding above prevents cross-boot reuse; within one boot, reject only
        # a missing or regressed sequence.
        if expected_sequence and observed_sequence < expected_sequence:
            waiter.set_result({
                "result": "error",
                "reason": "fingerprint_module_manifest_sequence_mismatch",
            })
            return
        method = str(pending.get("security_method") or "")
        protocol_error = self._fingerprint_module_result_protocol_error(payload, method)
        if protocol_error:
            waiter.set_result({
                "result": "error",
                "reason": protocol_error,
            })
            return
        waiter.set_result(dict(payload))

    def _fingerprint_release_metadata_for_device(
        self, managed_device_id: str
    ) -> dict[str, Any]:
        method = None
        device = self.storage.find_managed_esphome_device(managed_device_id)
        builder_module_id = str((device or {}).get("builder_module_id") or "")
        for module in self.storage.get_esphome_builder().get("modules", []) or []:
            if str(module.get("id") or "") != builder_module_id:
                continue
            config = module.get("config") if isinstance(module.get("config"), dict) else {}
            method = normalize_fingerprint_security_method(
                config.get("fingerprint_module_security_method"),
                config.get("fingerprint_module_protection_enabled"),
            )
            break
        if not method:
            _reader, protection = self.storage.fingerprint_module_protection_for_device(
                managed_device_id
            )
            method = normalize_fingerprint_security_method(
                (protection or {}).get("security_method"),
                (protection or {}).get("enabled", True),
            )
        return fingerprint_release_metadata(method)

    def _fingerprint_protection_identity(
        self,
        managed_device_id: str,
        *,
        reader_id: str | None = None,
        owner_incarnation_id: str | None = None,
    ) -> tuple[dict, dict]:
        reader, protection = self.storage.fingerprint_module_protection_for_device(
            managed_device_id,
            owner_incarnation_id=str(owner_incarnation_id or "").strip() or None,
        )
        if reader_id:
            exact = self.storage.find_credential_reader_exact(
                reader_id, owner_incarnation_id or str((reader or {}).get("owner_incarnation_id") or "")
            )
            if exact:
                reader = exact
                protection = dict(exact.get("fingerprint_module_protection") or {})
        if not reader:
            raise ValueError("fingerprint_reader_not_found")
        if reader_id and str(reader.get("reader_id") or "") != str(reader_id):
            raise ValueError("fingerprint_reader_incarnation_stale")
        expected_owner = str(owner_incarnation_id or "").strip()
        current_owner = str(reader.get("owner_incarnation_id") or "")
        if expected_owner and current_owner and not hmac.compare_digest(
            expected_owner, current_owner
        ):
            raise ValueError("fingerprint_reader_incarnation_stale")
        return reader, dict(protection or {})

    async def _fingerprint_probe_vaulted_pairs(
        self,
        managed_device_id: str,
        protection: dict[str, Any],
        *,
        target_password: int,
        target_address: int,
        include_orphaned: bool = False,
        include_factory: bool = True,
    ) -> dict[str, Any] | None:
        """Probe last-verified and persisted partial-stage pairs before NVM writes."""
        seen: set[tuple[int, int]] = set()
        seen_refs: set[str] = set()
        candidates: list[tuple[str, str, int, str]] = []
        active_binding = str(protection.get("module_binding_id") or "")
        active_generation = int(protection.get("generation") or 0)
        current_ref = str(protection.get("secret_ref") or "")
        if current_ref:
            # The active vault mapping is authoritative and overwhelmingly the
            # common reboot path. Trying it first also prevents stale journal
            # candidates from delaying reader authorization after startup.
            candidates.append((
                current_ref,
                active_binding,
                active_generation,
                str(protection.get("provisioning_state") or "current"),
            ))
        last_ref = str(protection.get("last_verified_secret_ref") or "")
        last_binding = str(protection.get("last_verified_binding_id") or protection.get("module_binding_id") or "")
        last_generation = int(protection.get("last_verified_generation") or protection.get("generation") or 0)
        if last_ref:
            candidates.append((last_ref, last_binding, last_generation, "last_verified"))
        for item in protection.get("recovery_candidates") or []:
            if not isinstance(item, dict) or not item.get("secret_ref"):
                continue
            candidates.append((
                str(item.get("secret_ref") or ""),
                str(item.get("binding_id") or protection.get("module_binding_id") or ""),
                int(item.get("generation") or protection.get("generation") or 0),
                str(item.get("stage") or "unknown"),
            ))
        # Unreferenced vault entries belong to explicit vault recovery. Generic
        # Recover must never authenticate unrelated historical module bindings.
        del include_orphaned
        target_ref = str(protection.get("secret_ref") or "")
        decoded: list[tuple[str, str, int, str, Any]] = []
        for secret_ref, binding_id, generation, stage in candidates:
            if not secret_ref or not binding_id or generation <= 0:
                continue
            if (
                not hmac.compare_digest(binding_id, active_binding)
                or int(generation) != active_generation
            ):
                continue
            if secret_ref in seen_refs:
                continue
            seen_refs.add(secret_ref)
            try:
                secret = await self._fingerprint_vault.async_get(
                    secret_ref=secret_ref,
                    binding_id=binding_id,
                    generation=generation,
                )
            except (FingerprintVaultError, KeyError, TypeError, ValueError):
                continue
            decoded.append((secret_ref, binding_id, generation, stage, secret))

        async def probe(
            password: int,
            probe_address: int,
            *,
            secret_ref: str = "",
            binding_id: str = "",
            generation: int = 0,
            factory: bool = False,
        ) -> dict[str, Any] | None:
            key = (int(password) & 0xFFFFFFFF, int(probe_address) & 0xFFFFFFFF)
            if key in seen:
                return None
            seen.add(key)
            try:
                observed = await self._fingerprint_hardware_operation(
                    managed_device_id,
                    "verify_inventory",
                    {
                        "password": f"{password:08x}",
                        "module_address": f"{probe_address:08x}",
                        "_credential_source": (
                            "factory_diagnostic" if factory else
                            "active_vault" if secret_ref == target_ref else "same_binding_recovery"
                        ),
                        "generation": str(generation),
                    },
                )
            except (FingerprintModuleOperationError, ValueError) as exc:
                if str(exc) in {
                    "fingerprint_reader_incarnation_stale", "fingerprint_module_boot_session_mismatch",
                    "fingerprint_module_generation_mismatch", "fingerprint_module_manifest_sequence_mismatch",
                }:
                    raise
                return None
            result = dict(observed)
            observed_address_text = str(
                result.pop("module_address", "") or ""
            ).strip().lower()
            if observed_address_text.startswith("0x"):
                observed_address_text = observed_address_text[2:]
            observed_address = (
                int(observed_address_text, 16)
                if re.fullmatch(r"[0-9a-f]{8}", observed_address_text)
                else int(probe_address) & 0xFFFFFFFF
            )
            # A broadcast authentication proves the password but not the final
            # address on older firmware. Current enhanced firmware reports the
            # authenticated ACK address so an interrupted address write can be
            # repaired without changing module NVM.
            result["probed_matches_target"] = (
                observed_address != 0xFFFFFFFF
                and int(password) == int(target_password)
                and int(observed_address) == int(target_address)
            )
            result["probed_factory_password"] = bool(factory)
            result["probed_address"] = observed_address
            result["probed_secret_ref"] = secret_ref
            result["probed_binding_id"] = binding_id
            result["probed_generation"] = generation
            result["probed_password"] = int(password) & 0xFFFFFFFF
            return result

        # First try every tuple exactly as it was persisted. Then cover the two
        # interrupted NVM states that cannot be represented by one tuple: the
        # target password at an older address, and a reset factory password at
        # any persisted address. Broadcast is last because some Grow variants
        # answer it with confirmation 0x20 (address code incorrect).
        for secret_ref, binding_id, generation, _stage, secret in decoded:
            result = await probe(
                int(secret.password), int(secret.address) & 0xFFFFFFFF,
                secret_ref=secret_ref, binding_id=binding_id, generation=generation,
            )
            if result is not None:
                return result

        persisted_addresses = list(dict.fromkeys(
            [int(secret.address) & 0xFFFFFFFF for *_metadata, secret in decoded]
            + [int(target_address) & 0xFFFFFFFF]
        ))[:9]
        # A password write can complete before its address write. Probe only
        # the active target password at addresses recorded for this exact
        # binding/generation; never cross historical passwords and addresses.
        for probe_address in persisted_addresses:
            result = await probe(
                int(target_password), probe_address,
                secret_ref=target_ref,
                binding_id=str(protection.get("module_binding_id") or ""),
                generation=int(protection.get("generation") or 0),
            )
            if result is not None:
                return result

        # Broadcast is a bounded address-discovery fallback for each password
        # explicitly attached to this binding/generation.
        for secret_ref, binding_id, generation, _stage, secret in decoded:
            result = await probe(
                int(secret.password), 0xFFFFFFFF,
                secret_ref=secret_ref, binding_id=binding_id, generation=generation,
            )
            if result is not None:
                return result

        if include_factory:
            for probe_address in persisted_addresses:
                result = await probe(0, probe_address, factory=True)
                if result is not None:
                    return result

        if include_factory:
            result = await probe(0, 0xFFFFFFFF, factory=True)
            if result is not None:
                return result
        return None

    @staticmethod
    def _fingerprint_merge_recovery_candidates(
        candidates: list[dict[str, Any]], candidate: dict[str, Any]
    ) -> list[dict[str, Any]]:
        """Upsert one opaque recovery candidate without evicting history on retry."""
        secret_ref = str(candidate.get("secret_ref") or "").strip()
        merged = [
            dict(item)
            for item in candidates
            if isinstance(item, dict)
            and item.get("secret_ref")
            and str(item.get("secret_ref") or "") != secret_ref
        ]
        if secret_ref:
            merged.append(dict(candidate))
        return merged[-8:]

    def _fingerprint_stage_is_complete(self, security_state: str) -> bool:
        return str(security_state or "") in _FINGERPRINT_PROVISION_COMPLETE_STATES

    @_serialized_fingerprint_workflow
    async def async_restore_fingerprint_credentials(
        self,
        managed_device_id: str,
        *,
        password: int,
        address: int,
        expected_inventory_digest: str,
        reader_id: str | None = None,
        owner_incarnation_id: str | None = None,
    ) -> dict:
        """Restore a verified tuple or use it as the source for empty-module setup."""
        reader, protection = self._fingerprint_protection_identity(
            managed_device_id,
            reader_id=reader_id,
            owner_incarnation_id=owner_incarnation_id,
        )
        probe = await self.async_probe_fingerprint_credentials(
            managed_device_id,
            password=password,
            address=address,
            reader_id=reader_id,
            owner_incarnation_id=owner_incarnation_id,
        )
        observed_digest = str(probe.get("inventory_digest") or "")
        if not expected_inventory_digest or not hmac.compare_digest(
            str(expected_inventory_digest), observed_digest
        ):
            raise ValueError("fingerprint_module_preview_mismatch")
        if probe.get("classification") == "inventory_review_required":
            raise ValueError("fingerprint_inventory_review_required")
        if probe.get("classification") == "restore_known_binding":
            secret_ref = str(protection.get("secret_ref") or "")
            binding_id = str(protection.get("module_binding_id") or "")
            generation = int(protection.get("generation") or 0)
            await self._fingerprint_vault.async_put(
                secret_ref=secret_ref,
                binding_id=binding_id,
                generation=generation,
                password=password,
                address=address,
            )
            completed = dict(protection)
            completed.update({
                "enabled": True,
                "state": "protected_verified",
                "provisioning_state": "protected_ready",
                "failure_reason": None,
                "last_verified_at": utcnow().isoformat(timespec="seconds"),
                "last_inventory_at": utcnow().isoformat(timespec="seconds"),
                "staged_operation": None,
            })
            self.storage.update_fingerprint_module_protection(
                managed_device_id,
                completed,
                reader_id=str(reader.get("reader_id") or "") or None,
                owner_incarnation_id=str(reader.get("owner_incarnation_id") or "") or None,
            )
            await self.storage.save(
                emit_config_changed=True,
                changed_domains={"credentials", "esphome"},
                change_source="fingerprint_module_credentials_restored",
            )
            return self.storage._credential_reader_public_payload(
                self.storage.fingerprint_module_protection_for_device(managed_device_id)[0]
            )
        return await self.async_provision_fingerprint_module(
            managed_device_id,
            setup_new=True,
            source_secret=FingerprintModuleSecret(
                password=int(password) & 0xFFFFFFFF,
                address=int(address) & 0xFFFFFFFF,
            ),
            reader_id=reader_id,
            owner_incarnation_id=owner_incarnation_id,
        )

    @_serialized_fingerprint_workflow
    async def async_provision_fingerprint_module(
        self,
        managed_device_id: str,
        *,
        replacement: bool = False,
        force_recovery: bool = False,
        setup_new: bool = False,
        setup_with_templates: bool = False,
        factory_reconnect: bool = False,
        source_secret: FingerprintModuleSecret | None = None,
        reader_id: str | None = None,
        owner_incarnation_id: str | None = None,
    ) -> dict:
        """Stage a physical binding, mutate hardware, then commit verification."""
        reader = await self.async_ensure_esphome_reader(
            managed_device_id,
            credential_inputs={"fingerprint"},
            allow_create=False,
            reader_id=reader_id,
            owner_incarnation_id=owner_incarnation_id,
        )
        if not reader:
            raise ValueError("fingerprint_reader_not_found")
        current = dict(reader.get("fingerprint_module_protection") or {})
        pending_operation = (
            dict(current.get("staged_operation"))
            if isinstance(current.get("staged_operation"), dict)
            else None
        )
        pending_kind = str((pending_operation or {}).get("operation") or "")
        requested_kind = (
            "reconnect_existing"
            if factory_reconnect
            else "setup_with_templates"
            if setup_with_templates
            else "setup_new"
            if setup_new
            else "replace"
            if replacement
            else "recover"
        )
        if (
            pending_kind == "provision"
            and requested_kind in _FINGERPRINT_NEW_BINDING_OPERATIONS
        ):
            detection = await self.async_detect_fingerprint_module(
                managed_device_id,
                reader_id=reader_id,
                owner_incarnation_id=owner_incarnation_id,
            )
            if detection.get("classification") == "factory_empty" or (
                detection.get("classification") == "factory_with_templates" and not setup_new
            ):
                # The failed first attempt never reached the module, so its
                # unused password must not block a clean start.
                pending_kind = ""
        if requested_kind == "recover" and await self._async_reuse_retained_fingerprint_secret(
            managed_device_id, reader, current
        ):
            result = await self.async_reconcile_fingerprint_module(
                managed_device_id,
                automatic=False,
                reader_id=reader_id,
                owner_incarnation_id=owner_incarnation_id,
            )
            if result.get("result") != "ok":
                raise ValueError(
                    str(result.get("reason") or "fingerprint_module_verification_unavailable")
                )
            return self.storage._credential_reader_public_payload(
                self.storage.fingerprint_module_protection_for_device(managed_device_id)[0]
            )
        if (
            pending_kind
            and pending_kind not in {"recover", requested_kind}
            and not (
                requested_kind == "recover"
                and pending_kind in {"provision", "setup_new", "setup_with_templates", "replace"}
            )
        ):
            raise ValueError("fingerprint_module_operation_pending")
        previously_verified = bool(
            current.get("last_verified_at")
            and current.get("module_binding_id")
            and int(current.get("generation") or 0) > 0
        )
        if (
            current.get("state") == "protected_verified"
            and not replacement
            and not force_recovery
            and not setup_new
            and not setup_with_templates
            and not factory_reconnect
        ):
            return self.storage._credential_reader_public_payload(reader)
        if (
            current.get("state") == "inventory_mismatch"
            and not replacement
            and pending_kind not in _FINGERPRINT_NEW_BINDING_OPERATIONS
        ):
            # Recovery proves the security tuple; it does not prove who owns an
            # unexpected template. Never turn an inventory drift into a new
            # trusted baseline through the generic provision/recover path.
            raise ValueError("fingerprint_inventory_review_required")
        new_binding = bool(replacement or setup_new or setup_with_templates)
        resumable = (
            not new_binding
            and bool(current.get("secret_ref"))
            and bool(current.get("module_binding_id"))
            and int(current.get("generation") or 0) > 0
        )
        resuming_replacement = bool(
            resumable
            and isinstance(current.get("staged_operation"), dict)
            and str(current["staged_operation"].get("operation") or "") in {
                "replace", "setup_new", "setup_with_templates"
            }
        )
        effective_replacement = replacement or resuming_replacement or (
            (setup_new or setup_with_templates)
            and (
                previously_verified
                or self._has_fingerprint_bindings_for_device(managed_device_id)
            )
        )
        current_generation = int(current.get("generation") or 0)
        generation = current_generation + (1 if new_binding and current_generation > 0 else 0)
        if generation <= 0:
            generation = 1
        if resumable:
            binding_id = str(current["module_binding_id"])
            secret_ref = str(current["secret_ref"])
            try:
                existing_secret = await self._fingerprint_vault.async_get(
                    secret_ref=secret_ref,
                    binding_id=binding_id,
                    generation=generation,
                )
            except (FingerprintVaultError, KeyError, TypeError, ValueError) as exc:
                failed = dict(current)
                failed.update({
                    "state": "recovery_required",
                    "failure_reason": str(exc)[:80],
                })
                self.storage.update_fingerprint_module_protection(
                    managed_device_id, failed
                )
                await self.storage.save(emit_event=False)
                raise
            password = existing_secret.password
            address = existing_secret.address
        else:
            binding_id = f"fpmod_{uuid4().hex}"
            secret_ref = f"fpsec_{uuid4().hex}"
            password = secrets.randbelow(0xFFFFFFFF) + 1
            address = secrets.randbelow(0xFFFFFFFE) + 1
        recovery_candidates = [
            dict(item)
            for item in (current.get("recovery_candidates") or [])
            if isinstance(item, dict) and item.get("secret_ref")
        ]
        if current.get("last_verified_secret_ref") and replacement:
            recovery_candidates.append({
                "stage": "last_verified",
                "secret_ref": str(current.get("last_verified_secret_ref") or ""),
                "binding_id": str(current.get("last_verified_binding_id") or ""),
                "generation": int(current.get("last_verified_generation") or 0),
                "verified": True,
            })
        recovery_candidates = self._fingerprint_merge_recovery_candidates(
            recovery_candidates, {
            "stage": "secret_staged",
            "secret_ref": secret_ref,
            "binding_id": binding_id,
            "generation": generation,
            "address_verifier": module_address_verifier(binding_id, generation, address),
            "verified": False,
        })
        source_secret_ref = ""
        if source_secret is not None:
            source_secret_ref = f"fpsource_{uuid4().hex}"
            recovery_candidates = self._fingerprint_merge_recovery_candidates(
                recovery_candidates,
                {
                    "stage": "source_credentials_verified",
                    "secret_ref": source_secret_ref,
                    "binding_id": binding_id,
                    "generation": generation,
                    "verified": True,
                },
            )
        preserve_pending_operation = bool(
            resumable
            and pending_operation
            and requested_kind == "recover"
            and pending_kind in {
                "provision", "recover", "setup_new", "setup_with_templates", "replace"
            }
        )
        staged_operation = (
            pending_operation
            if preserve_pending_operation
            else {
                "operation": (
                    "reconnect_existing"
                    if factory_reconnect
                    else "setup_with_templates"
                    if setup_with_templates
                    else "setup_new"
                    if setup_new
                    else "replace"
                    if effective_replacement
                    else "recover"
                    if resumable
                    else "provision"
                ),
                "operation_id": uuid4().hex,
                "started_at": utcnow().isoformat(timespec="seconds"),
            }
        )
        staged = {
            **current,
            **self._fingerprint_release_metadata_for_device(managed_device_id),
            "version": 2,
            "enabled": True,
            "state": "provisioning",
            "provisioning_state": "secret_staged",
            "module_binding_id": binding_id,
            "generation": generation,
            "secret_ref": secret_ref,
            "address_verifier": module_address_verifier(binding_id, generation, address),
            "recovery_candidates": recovery_candidates,
            "failure_reason": None,
            "staged_operation": staged_operation,
        }
        if new_binding:
            # These describe the module that is being replaced.
            staged.update(expected_inventory={}, pending_slots=[])
        # Persist encrypted recovery material before changing nonvolatile module state.
        if not resumable:
            await self._fingerprint_vault.async_put(
                secret_ref=secret_ref,
                binding_id=binding_id,
                generation=generation,
                password=password,
                address=address,
            )
        if source_secret_ref:
            await self._fingerprint_vault.async_put(
                secret_ref=source_secret_ref,
                binding_id=binding_id,
                generation=generation,
                password=source_secret.password,
                address=source_secret.address,
            )
        self.storage.update_fingerprint_module_protection(managed_device_id, staged)
        already_staged = (
            resumable
            and str(current.get("state") or "") in {"provisioning", "verification_unavailable"}
            and str(current.get("secret_ref") or "") == secret_ref
        )
        if already_staged:
            # A background retry must not advance panel revision. Recover
            # confirm is bound to the preview revision; bumping it here
            # made Recover return configuration_revision_stale with no
            # ESPHome call.
            await self.storage.save(emit_event=False)
        else:
            await self.storage.save(
                emit_config_changed=True,
                changed_domains={"credentials", "esphome"},
                change_source="fingerprint_module_provision_staged",
            )
        operation = (
            "replace"
            if effective_replacement
            else "recover"
            if resumable
            else "provision"
        )
        identity_kwargs = {
            "reader_id": str(reader.get("reader_id") or ""),
            "owner_incarnation_id": str(reader.get("owner_incarnation_id") or ""),
        }

        async def persist_stage(security_state: str, *, nvm_pending: bool = False) -> None:
            staged["provisioning_state"] = security_state
            staged["state"] = (
                "protected_verified"
                if self._fingerprint_stage_is_complete(security_state)
                else "provisioning"
            )
            for candidate in staged.get("recovery_candidates") or []:
                if str(candidate.get("secret_ref") or "") == secret_ref:
                    if nvm_pending and security_state in {
                        "factory_authenticated",
                        "persisted_pair_authenticated",
                        "password_write_pending",
                    }:
                        candidate["stage"] = "password_write_pending"
                    elif nvm_pending and security_state in {
                        "password_verified",
                        "address_write_pending",
                    }:
                        candidate["stage"] = "address_write_pending"
                    else:
                        candidate["stage"] = security_state
                    candidate["verified"] = self._fingerprint_stage_is_complete(security_state)
            self.storage.update_fingerprint_module_protection(
                managed_device_id, staged, **identity_kwargs
            )
            await self.storage.save(emit_event=False)

        try:
            probed = await self._fingerprint_probe_vaulted_pairs(
                managed_device_id,
                staged,
                target_password=password,
                target_address=address,
                include_orphaned=False,
            )
            current_stage = "secret_staged"
            result = {}
            if probed:
                probed_factory = bool(probed.pop("probed_factory_password", False))
                probed_address = int(probed.pop("probed_address", 0xFFFFFFFF)) & 0xFFFFFFFF
                probed_password = int(probed.pop("probed_password", 0)) & 0xFFFFFFFF
                probed_ref = str(probed.pop("probed_secret_ref", "") or "")
                probed_binding = str(probed.pop("probed_binding_id", "") or "")
                probed_generation = int(probed.pop("probed_generation", 0) or 0)
                if probed_factory and previously_verified and not effective_replacement:
                    # Factory password at broadcast address cannot prove
                    # continuity. At a persisted custom address, require the
                    # complete trusted inventory before resuming the staged
                    # password repair on the same binding.
                    if probed_address == 0xFFFFFFFF and not factory_reconnect:
                        raise ValueError("fingerprint_module_replacement_suspected")
                    observed_inventory = self._fingerprint_inventory_from_result(probed)
                    trusted_inventory = current.get("expected_inventory") or {}
                    if not hmac.compare_digest(
                        str(observed_inventory.get("digest") or ""),
                        str(trusted_inventory.get("digest") or ""),
                    ):
                        raise ValueError("fingerprint_inventory_review_required")
                if (
                    previously_verified
                    and not effective_replacement
                    and not probed_factory
                    and not probed.get("probed_matches_target")
                    and probed_address != 0xFFFFFFFF
                    and pending_kind not in {
                        "provision", "recover", "setup_new",
                        "setup_with_templates", "replace",
                    }
                ):
                    observed_inventory = self._fingerprint_inventory_from_result(probed)
                    trusted_inventory = current.get("expected_inventory") or {}
                    if not hmac.compare_digest(
                        str(observed_inventory.get("digest") or ""),
                        str(trusted_inventory.get("digest") or ""),
                    ):
                        raise ValueError("fingerprint_inventory_review_required")
                    # The same trusted module inventory authenticated with a
                    # combination of already-vaulted values. Repair the active
                    # vault mapping; do not write password/address NVM.
                    await self._fingerprint_vault.async_put(
                        secret_ref=secret_ref,
                        binding_id=binding_id,
                        generation=generation,
                        password=probed_password,
                        address=probed_address,
                    )
                    password = probed_password
                    address = probed_address
                    staged["address_verifier"] = module_address_verifier(
                        binding_id, generation, address
                    )
                    probed["probed_matches_target"] = True
                if probed_ref and probed_ref != secret_ref:
                    staged["recovery_candidates"] = (
                        self._fingerprint_merge_recovery_candidates(
                            list(staged.get("recovery_candidates") or []),
                            {
                                "stage": "persisted_pair_authenticated",
                                "secret_ref": probed_ref,
                                "binding_id": probed_binding,
                                "generation": probed_generation,
                                "verified": True,
                            },
                        )
                    )
                    # Persist the rediscovered authentication tuple before the
                    # next action is allowed to mutate the module password.
                    self.storage.update_fingerprint_module_protection(
                        managed_device_id, staged, **identity_kwargs
                    )
                    await self.storage.save(emit_event=False)
                current_stage = (
                    "protected_ready"
                    if probed.get("probed_matches_target")
                    else "persisted_pair_authenticated"
                )
                result = probed
                await persist_stage(current_stage)
            if not self._fingerprint_stage_is_complete(current_stage):
                for _step in range(8):
                    if current_stage in _FINGERPRINT_PROVISION_NVM_STAGES:
                        await persist_stage(current_stage, nvm_pending=True)
                    result = await self._fingerprint_hardware_operation(
                        managed_device_id,
                        operation,
                        {
                            "password": f"{password:08x}",
                            "module_address": f"{address:08x}",
                            "generation": str(generation),
                            "stage": current_stage,
                        },
                    )
                    current_stage = str(result.get("security_state") or current_stage)
                    if (
                        operation == "recover"
                        and previously_verified
                        and current_stage == "factory_authenticated"
                    ):
                        # A reader that was fully bound cannot become factory
                        # authenticated without losing its verified security
                        # identity. Do not write the old secret into a possible
                        # replacement and accidentally preserve authorization.
                        raise ValueError("fingerprint_module_replacement_suspected")
                    await persist_stage(current_stage)
                    if self._fingerprint_stage_is_complete(current_stage):
                        break
            if not self._fingerprint_stage_is_complete(current_stage):
                raise ValueError(str(result.get("reason") or "fingerprint_module_provisioning_failed"))
            # A completed stage is not fresh proof of the intended credential.
            # Verify the exact active tuple independently before committing trust.
            result = await self._fingerprint_hardware_operation(
                managed_device_id, "verify_inventory", {
                    "password": f"{password:08x}",
                    "module_address": f"{address:08x}",
                    "generation": str(generation),
                    "_credential_source": "active_vault_final",
                },
            )
            reported_address = str(result.get("module_address") or "").lower().removeprefix("0x")
            if reported_address != f"{address:08x}":
                raise ValueError("fingerprint_module_address_mismatch")
            expected = self._fingerprint_inventory_from_result(result)
            if (
                result.get("security_state") not in {"protected_ready", "inventory_verified"}
                or "occupied_slots" not in result
                or expected["capacity"] <= 0
                or any(slot >= expected["capacity"] for slot in expected["occupied_slots"])
            ):
                raise ValueError("fingerprint_inventory_unavailable")
            slots = expected["occupied_slots"]
            security_state = "protected_ready"
            staged.update({
                "state": "protected_verified",
                "provisioning_state": security_state,
                "expected_inventory": expected,
                "last_verified_at": utcnow().isoformat(timespec="seconds"),
                "last_inventory_at": utcnow().isoformat(timespec="seconds"),
                "last_verified_secret_ref": secret_ref,
                "last_verified_binding_id": binding_id,
                "last_verified_generation": generation,
                "staged_operation": None,
                "failure_reason": None,
                "last_reconciliation": None,
            })
            self._record_fingerprint_runtime_verification(
                managed_device_id, result, generation=generation
            )
            for candidate in staged.get("recovery_candidates") or []:
                if str(candidate.get("secret_ref") or "") == secret_ref:
                    candidate["verified"] = True
                    candidate["stage"] = security_state
            obsolete_secret_refs = {
                str(candidate.get("secret_ref") or "")
                for candidate in (staged.get("recovery_candidates") or [])
                if isinstance(candidate, dict)
                and str(candidate.get("secret_ref") or "")
                and str(candidate.get("secret_ref") or "") != secret_ref
            }
            staged["recovery_candidates"] = [
                candidate
                for candidate in (staged.get("recovery_candidates") or [])
                if str(candidate.get("secret_ref") or "") == secret_ref
            ]
            if effective_replacement:
                self.storage.suspend_fingerprint_bindings_for_device(
                    managed_device_id, reason="intentional_module_replacement"
                )
            else:
                if factory_reconnect:
                    self._restore_exact_fingerprint_bindings_after_reconnect(
                        managed_device_id,
                        reader,
                        binding_id=binding_id,
                        generation=generation,
                        occupied_slots=slots,
                    )
                owner = str(reader.get("owner_incarnation_id") or "")
                for identity in self.storage.get_credential_identity_registry().get("identities", []) or []:
                    for binding in identity.get("bindings", []) or []:
                        if str(binding.get("managed_device_id") or "") != managed_device_id:
                            continue
                        same_incarnation = hmac.compare_digest(
                            str(binding.get("owner_incarnation_id") or ""), owner
                        ) if owner and binding.get("owner_incarnation_id") else not owner
                        same_module = hmac.compare_digest(
                            str(binding.get("module_binding_id") or ""), binding_id
                        ) and int(binding.get("module_generation") or 0) == int(generation)
                        if (
                            same_incarnation
                            and same_module
                            and int(binding.get("template_slot") or 0) in slots
                        ):
                            binding.update({
                                "verified": True,
                                "status": "confirmed",
                            })
            self.storage.update_fingerprint_module_protection(
                managed_device_id,
                staged,
                **identity_kwargs,
            )
            await self.storage.save(
                emit_config_changed=True,
                changed_domains={"credentials", "esphome"},
                change_source="fingerprint_module_provisioned",
            )
            obsolete_secret_refs.update(
                {source_secret_ref} if source_secret_ref else set()
            )
            for obsolete_ref in sorted(obsolete_secret_refs):
                try:
                    await self._fingerprint_vault.async_delete(obsolete_ref)
                except Exception:
                    _LOGGER.warning(
                        "home_alarm: could not prune obsolete fingerprint recovery credential"
                    )
            return self.storage._credential_reader_public_payload(
                self.storage.fingerprint_module_protection_for_device(managed_device_id)[0]
            )
        except BaseException as exc:
            if isinstance(exc, FingerprintModuleOperationError):
                reported = str(exc.payload.get("security_state") or "")
                if reported:
                    staged["provisioning_state"] = reported
            failure_reason = str(exc)[:80]
            staged["state"] = (
                "replacement_suspected"
                if failure_reason == "fingerprint_module_replacement_suspected"
                else "verification_unavailable"
            )
            staged["failure_reason"] = failure_reason
            self.storage.update_fingerprint_module_protection(managed_device_id, staged)
            await self.storage.save(emit_event=False)
            raise

    @_serialized_fingerprint_workflow
    async def async_disable_fingerprint_module_protection(
        self,
        managed_device_id: str,
        *,
        reader_id: str | None = None,
        owner_incarnation_id: str | None = None,
    ) -> dict:
        reader, protection = self._fingerprint_protection_identity(
            managed_device_id,
            reader_id=reader_id,
            owner_incarnation_id=owner_incarnation_id,
        )
        if not protection or not protection.get("enabled"):
            raise ValueError("fingerprint_protection_not_enabled")
        secret = await self._fingerprint_vault.async_get(
            secret_ref=str(protection.get("secret_ref") or ""),
            binding_id=str(protection.get("module_binding_id") or ""),
            generation=int(protection.get("generation") or 0),
        )
        staged = dict(protection)
        staged.update({
            "state": "disabling",
            "failure_reason": None,
            "staged_operation": {
                "operation": "disable",
                "operation_id": uuid4().hex,
                "started_at": utcnow().isoformat(timespec="seconds"),
            },
        })
        self.storage.update_fingerprint_module_protection(managed_device_id, staged)
        await self.storage.save(
            emit_config_changed=True,
            changed_domains={"credentials", "esphome"},
            change_source="fingerprint_module_disable_staged",
        )
        try:
            await self._fingerprint_hardware_operation(
                managed_device_id,
                "reset_security",
                {
                    "password": f"{secret.password:08x}",
                    "module_address": f"{secret.address:08x}",
                    "generation": str(int(protection.get("generation") or 0)),
                },
            )
        except BaseException as exc:
            staged["state"] = "verification_unavailable"
            staged["failure_reason"] = str(exc)[:80]
            self.storage.update_fingerprint_module_protection(managed_device_id, staged)
            await self.storage.save(emit_event=False)
            raise
        secret_ref = str(protection.get("secret_ref") or "")
        completed = dict(staged)
        completed.update({
            "enabled": False, "state": "unprotected", "module_binding_id": None,
            "generation": 0, "secret_ref": None, "address_verifier": None,
            "failure_reason": None, "staged_operation": None,
        })
        self.storage.update_fingerprint_module_protection(managed_device_id, completed)
        try:
            await self.storage.save(
                emit_config_changed=True,
                changed_domains={"credentials", "esphome"},
                change_source="fingerprint_module_protection_disabled",
            )
        except BaseException:
            # The module is already factory-reset. Preserve the staged record
            # and vault secret so retry can verify that state and finish.
            self.storage.update_fingerprint_module_protection(managed_device_id, staged)
            raise
        await self._fingerprint_vault.async_delete(secret_ref)
        current_reader, _ = self.storage.fingerprint_module_protection_for_device(
            managed_device_id
        )
        return self.storage._credential_reader_public_payload(current_reader)

    def fingerprint_legacy_unprotected_transition_status(
        self,
        managed_device_id: str,
        *,
        module_control_available: bool | None = None,
    ) -> dict[str, Any]:
        """Determine whether a pre-protection reader can safely use legacy mode.

        This is deliberately narrower than a generic force-disable. It is only
        available when live module control is absent and RUBISE has no evidence
        that a physical binding was ever verified. A timeout is not eligible
        because hardware could have changed before its reply was lost; the
        pre-dispatch ``unavailable`` result is eligible.
        """
        reader, protection = self.storage.fingerprint_module_protection_for_device(
            managed_device_id
        )
        if not reader or not protection or not protection.get("enabled"):
            return {"allowed": False, "reason": "fingerprint_protection_not_enabled"}
        esphome_manager = self.hass.data.get(DOMAIN, {}).get("esphome_manager")
        if module_control_available is None:
            module_control_available = bool(
                esphome_manager
                and hasattr(esphome_manager, "managed_device_service_available")
                and esphome_manager.managed_device_service_available(
                    managed_device_id, "fingerprint_module_control"
                )
            )
        if module_control_available:
            return {"allowed": False, "reason": "fingerprint_module_control_expected"}
        if protection.get("last_verified_at") or protection.get("last_inventory_at"):
            return {"allowed": False, "reason": "fingerprint_module_was_verified"}
        inventory = protection.get("expected_inventory") or {}
        if inventory.get("digest") or inventory.get("capacity") or inventory.get("count"):
            return {"allowed": False, "reason": "fingerprint_module_has_verified_inventory"}
        if str(protection.get("state") or "") not in {
            "provisioning_required", "provisioning", "verification_unavailable"
        }:
            return {"allowed": False, "reason": "fingerprint_module_state_not_legacy"}
        failure_reason = str(protection.get("failure_reason") or "")
        if failure_reason and failure_reason != "fingerprint_module_control_unavailable":
            return {"allowed": False, "reason": "fingerprint_module_hardware_state_uncertain"}
        staged = protection.get("staged_operation") or {}
        if staged and str(staged.get("operation") or "") not in {"provision", "recover"}:
            return {"allowed": False, "reason": "fingerprint_module_operation_not_legacy"}
        for identity in self.storage.get_credential_identity_registry().get("identities", []) or []:
            for binding in identity.get("bindings", []) or []:
                if (
                    str(binding.get("managed_device_id") or "") == str(managed_device_id)
                    and (binding.get("module_binding_id") or binding.get("module_generation"))
                ):
                    return {"allowed": False, "reason": "fingerprint_binding_was_protected"}
        return {"allowed": True, "reason": "legacy_module_never_protected"}

    async def async_disable_legacy_fingerprint_module_protection(
        self, managed_device_id: str
    ) -> dict:
        """Opt a provably unbound legacy module into slot-only compatibility."""
        status = self.fingerprint_legacy_unprotected_transition_status(managed_device_id)
        if not status.get("allowed"):
            raise ValueError(str(status.get("reason") or "legacy_fingerprint_transition_denied"))
        _reader, protection = self.storage.fingerprint_module_protection_for_device(
            managed_device_id
        )
        previous = dict(protection or {})
        secret_ref = str(previous.get("secret_ref") or "")
        completed = {
            **previous,
            "enabled": False,
            "state": "unprotected",
            "module_binding_id": None,
            "generation": 0,
            "secret_ref": None,
            "address_verifier": None,
            "expected_inventory": {
                "occupied_slots": [], "count": 0, "capacity": 0,
                "security_level": 0, "digest": None,
            },
            "last_verified_at": None,
            "last_inventory_at": None,
            "failure_reason": None,
            "staged_operation": None,
        }
        self.storage.update_fingerprint_module_protection(managed_device_id, completed)
        try:
            await self.storage.save(
                emit_config_changed=True,
                changed_domains={"credentials", "esphome"},
                change_source="legacy_fingerprint_module_protection_disabled",
            )
        except BaseException:
            self.storage.update_fingerprint_module_protection(managed_device_id, previous)
            raise
        if secret_ref:
            try:
                await self._fingerprint_vault.async_delete(secret_ref)
            except Exception:  # noqa: BLE001 - cleanup follows a committed transaction
                # Canonical protection is already disabled. Retaining orphaned
                # encrypted recovery material is safer than reporting that the
                # compatibility transition failed after it committed.
                _LOGGER.warning(
                    "home_alarm: could not prune obsolete legacy fingerprint secret device=%s",
                    managed_device_id,
                )
        current_reader, _ = self.storage.fingerprint_module_protection_for_device(
            managed_device_id
        )
        return self.storage._credential_reader_public_payload(current_reader)

    async def async_export_fingerprint_vault_recovery(self) -> dict:
        """Return encrypted material for a same-install recovery snapshot."""
        return await self._fingerprint_vault.async_export_recovery_ciphertext()

    async def async_restore_fingerprint_vault_recovery(self, payload: Any) -> None:
        """Restore same-install ciphertext; the installation key never moves."""
        await self._fingerprint_vault.async_import_recovery_ciphertext(payload)

    def _fingerprint_vault_allowed_entries(self) -> set[tuple[str, str, int]]:
        allowed: set[tuple[str, str, int]] = set()
        for reader in self.storage.get_credential_identity_registry().get("readers", []) or []:
            protection = (
                reader.get("fingerprint_module_protection")
                if isinstance(reader, dict)
                else None
            )
            if not isinstance(protection, dict) or not protection.get("enabled"):
                continue
            candidates = [
                (
                    protection.get("secret_ref"),
                    protection.get("module_binding_id"),
                    protection.get("generation"),
                ),
                (
                    protection.get("last_verified_secret_ref"),
                    protection.get("last_verified_binding_id"),
                    protection.get("last_verified_generation"),
                ),
            ]
            candidates.extend(
                (
                    item.get("secret_ref"),
                    item.get("binding_id"),
                    item.get("generation"),
                )
                for item in (protection.get("recovery_candidates") or [])
                if isinstance(item, dict)
            )
            for secret_ref, binding_id, generation in candidates:
                try:
                    generation_value = int(generation or 0)
                except (TypeError, ValueError):
                    continue
                if secret_ref and binding_id and generation_value > 0:
                    allowed.add((str(secret_ref), str(binding_id), generation_value))
        quarantine_metadata = getattr(
            self._fingerprint_vault, "quarantined_recovery_entry_metadata", lambda: []
        )
        for item in quarantine_metadata():
            allowed.add((
                str(item["secret_ref"]),
                str(item["binding_id"]),
                int(item["generation"]),
            ))
        return allowed

    def preview_fingerprint_vault_material(
        self, key_payload: Any, vault_payload: Any
    ) -> dict[str, Any]:
        return self._fingerprint_vault.preview_external_recovery(
            key_payload,
            vault_payload,
            allowed_entries=self._fingerprint_vault_allowed_entries(),
        )

    async def async_apply_fingerprint_vault_material(
        self, key_payload: Any, vault_payload: Any
    ) -> dict[str, Any]:
        readers = self.storage.get_credential_identity_registry().get("readers", []) or []
        protection_snapshots = [
            (reader.get("fingerprint_module_protection"), copy.deepcopy(
                reader.get("fingerprint_module_protection")
            ))
            for reader in readers
            if isinstance(reader, dict)
            and isinstance(reader.get("fingerprint_module_protection"), dict)
        ]
        vault_snapshot = self._fingerprint_vault.transaction_snapshot()
        try:
            result = await self._fingerprint_vault.async_apply_external_recovery(
                key_payload,
                vault_payload,
                allowed_entries=self._fingerprint_vault_allowed_entries(),
            )
            restored_refs = set(result.pop("_restored_refs", []))
            if not restored_refs:
                return result
            for reader in readers:
                protection = (
                    reader.get("fingerprint_module_protection")
                    if isinstance(reader, dict)
                    else None
                )
                if not isinstance(protection, dict) or not protection.get("enabled"):
                    continue
                reader_refs = {
                    str(protection.get("secret_ref") or ""),
                    str(protection.get("last_verified_secret_ref") or ""),
                    *{
                        str(item.get("secret_ref") or "")
                        for item in (protection.get("recovery_candidates") or [])
                        if isinstance(item, dict)
                    },
                }
                if restored_refs.isdisjoint(reader_refs):
                    continue
                protection["state"] = "verification_unavailable"
                protection["failure_reason"] = "fingerprint_module_verification_required"
            await self.storage.save(
                emit_config_changed=True,
                changed_domains={"credentials", "esphome"},
                change_source="fingerprint_vault_recovered",
            )
        except BaseException:
            for live, snapshot in protection_snapshots:
                live.clear()
                live.update(snapshot)
            await self._fingerprint_vault.async_restore_transaction_snapshot(vault_snapshot)
            try:
                await self.storage.save(emit_event=False)
            except Exception:
                _LOGGER.exception("home_alarm: fingerprint vault metadata rollback save failed")
            raise
        self._fingerprint_verified_runtime.clear()
        self._pending_fingerprint_matches.clear()
        await self.async_invalidate_credential_auth_session(
            "fingerprint_vault_recovered"
        )
        return result

    async def async_export_fingerprint_vault_package(
        self, passphrase: str
    ) -> dict[str, Any]:
        return await self._fingerprint_vault.async_export_recovery_package(passphrase)

    def decode_fingerprint_vault_package(
        self, package: Any, passphrase: str
    ) -> tuple[dict[str, Any], dict[str, Any]]:
        return self._fingerprint_vault.decode_recovery_package(package, passphrase)

    async def async_mark_fingerprint_vault_recovery_required(
        self, reason: str = "fingerprint_vault_recovery_failed"
    ) -> None:
        """Fail only protected fingerprint readers closed after vault loss."""
        registry = self.storage.get_credential_identity_registry()
        for reader in registry.get("readers", []) or []:
            if not isinstance(reader, dict):
                continue
            protection = reader.get("fingerprint_module_protection")
            if not isinstance(protection, dict) or not protection.get("enabled"):
                continue
            protection["state"] = "recovery_required"
            protection["failure_reason"] = str(reason or "fingerprint_vault_recovery_failed")[:80]
            self.storage.suspend_fingerprint_bindings_for_device(
                str((reader.get("source_binding") or {}).get("device_id") or ""),
                reason=protection["failure_reason"],
            )
        self._pending_fingerprint_matches.clear()
        await self.async_invalidate_credential_auth_session(
            "fingerprint_vault_recovery_required"
        )

    @_serialized_fingerprint_workflow
    async def async_verify_fingerprint_module(
        self,
        managed_device_id: str,
        *,
        reader_id: str | None = None,
        owner_incarnation_id: str | None = None,
        persist: bool = True,
    ) -> dict:
        reader, protection = self._fingerprint_protection_identity(
            managed_device_id,
            reader_id=reader_id,
            owner_incarnation_id=owner_incarnation_id,
        )
        if not protection or not protection.get("enabled"):
            raise ValueError("fingerprint_protection_not_enabled")
        result = await self._async_read_fingerprint_inventory(managed_device_id, protection)
        expected = protection.get("expected_inventory") or {}
        observed = self._fingerprint_inventory_from_result(result)
        accepted_pending_slot = False
        if not hmac.compare_digest(
            str(observed.get("digest") or ""), str(expected.get("digest") or "")
        ):
            accepted_pending_slot = self._accept_pending_fingerprint_slot_change(
                protection, observed
            )
        if not accepted_pending_slot and not hmac.compare_digest(
            str(observed.get("digest") or ""), str(expected.get("digest") or "")
        ):
            if not persist:
                raise ValueError("fingerprint_inventory_mismatch")
            protection["state"] = "inventory_mismatch"
            protection["failure_reason"] = "fingerprint_inventory_mismatch"
            self.storage.suspend_fingerprint_bindings_for_device(
                managed_device_id, reason="fingerprint_inventory_mismatch"
            )
            self._pending_fingerprint_matches.clear_device(managed_device_id)
            await self.async_invalidate_credential_auth_session(
                "fingerprint_inventory_mismatch"
            )
        else:
            self._record_fingerprint_runtime_verification(
                managed_device_id,
                result,
                generation=int(protection.get("generation") or 0),
            )
            if not persist:
                if accepted_pending_slot:
                    reader, _ = self.storage.update_fingerprint_module_protection(
                        managed_device_id, protection
                    )
                    await self.storage.save(emit_event=False)
                return self.storage._credential_reader_public_payload(reader)
            protection["state"] = "protected_verified"
            protection["failure_reason"] = None
            protection["last_verified_at"] = utcnow().isoformat(timespec="seconds")
            protection["last_inventory_at"] = protection["last_verified_at"]
            self._confirm_current_fingerprint_bindings(
                managed_device_id,
                reader,
                binding_id=str(protection.get("module_binding_id") or ""),
                generation=int(protection.get("generation") or 0),
                occupied_slots=observed["occupied_slots"],
            )
        self.storage.update_fingerprint_module_protection(managed_device_id, protection)
        if protection.get("state") == "inventory_mismatch":
            await self.storage.save(
                emit_config_changed=True,
                changed_domains={"credentials", "esphome"},
                change_source="fingerprint_module_inventory_mismatch",
            )
        else:
            # A successful liveness verification updates runtime evidence, not
            # configuration. Advancing the global revision here invalidated an
            # administrator confirmation before it could be submitted.
            await self.storage.save(emit_event=False)
            if protection.get("pending_slots"):
                await self._async_finish_pending_fingerprint_slots(managed_device_id)
        current_reader, _ = self.storage.fingerprint_module_protection_for_device(
            managed_device_id
        )
        return self.storage._credential_reader_public_payload(current_reader)

    async def _async_read_fingerprint_inventory(
        self, managed_device_id: str, protection: dict[str, Any]
    ) -> dict:
        """Authenticate with the active secret and read what the module holds."""
        secret = await self._fingerprint_vault.async_get(
            secret_ref=str(protection.get("secret_ref") or ""),
            binding_id=str(protection.get("module_binding_id") or ""),
            generation=int(protection.get("generation") or 0),
        )
        return await self._fingerprint_read_operation_with_retry(
            managed_device_id,
            "verify_inventory",
            {
                "password": f"{secret.password:08x}",
                "module_address": f"{secret.address:08x}",
                "generation": str(int(protection.get("generation") or 0)),
            },
        )

    def _record_fingerprint_runtime_verification(
        self,
        managed_device_id: str,
        result: dict[str, Any],
        *,
        generation: int,
    ) -> None:
        if str(result.get("result") or "") not in {"ok", "success"}:
            return
        if str(result.get("security_state") or "") not in {
            "inventory_verified", "protected_ready", "final_pair_verified"
        }:
            return
        self._fingerprint_verified_runtime[str(managed_device_id)] = {
            "boot_session": str(result.get("boot_session") or ""),
            "manifest_sequence": int(result.get("manifest_sequence") or 0),
            "generation": int(generation),
            "verified_at": utcnow(),
        }
        diagnostic = self._fingerprint_reconnect_runtime.setdefault(str(managed_device_id), {})
        diagnostic.update(
            failure_reason=None,
            last_protected_success_at=utcnow().isoformat(timespec="seconds"),
        )
        if diagnostic.get("state") != "reconnecting":
            diagnostic["state"] = "ready"

    def fingerprint_reconnect_diagnostics(self, managed_device_id: str) -> dict[str, Any]:
        """Return runtime-only reconnect metadata without credential material."""
        return copy.deepcopy(self._fingerprint_reconnect_runtime.get(str(managed_device_id), {}))

    def fingerprint_module_verified_for_manifest(
        self, managed_device_id: str, manifest: dict[str, Any]
    ) -> bool:
        verified = self._fingerprint_verified_runtime.get(str(managed_device_id)) or {}
        verified_at = verified.get("verified_at")
        # The boot-session nonce and module generation are the validity
        # boundary. Expiring a successful proof after 90 seconds made a healthy
        # reader oscillate between ready and blocked until another background
        # verification happened. A real ESP reboot changes boot_session and HA
        # restart clears this runtime-only map, so both still fail closed and
        # trigger automatic re-authentication.
        if not verified_at:
            return False
        boot_session = str(manifest.get("boot_session") or "")
        try:
            manifest_sequence = int(
                manifest.get("sequence") or manifest.get("manifest_sequence") or 0
            )
            verified_sequence = int(verified.get("manifest_sequence") or 0)
        except (TypeError, ValueError):
            return False
        _reader, protection = self.storage.fingerprint_module_protection_for_device(
            managed_device_id
        )
        return bool(
            boot_session
            and manifest_sequence >= verified_sequence > 0
            and int((protection or {}).get("generation") or 0)
            == int(verified.get("generation") or 0)
            and hmac.compare_digest(
                boot_session, str(verified.get("boot_session") or "")
            )
        )

    async def _async_adopt_managed_fingerprint_inventory_change(
        self,
        managed_device_id: str,
        *,
        added_slot: int | None = None,
        removed_slot: int | None = None,
        persist: bool = True,
    ) -> None:
        """Adopt exactly one expected enrollment/deletion inventory change."""
        _reader, protection = self.storage.fingerprint_module_protection_for_device(
            managed_device_id
        )
        if not protection or not protection.get("enabled"):
            return
        if not uses_enhanced_fingerprint_component(
            str(protection.get("security_method") or "")
        ):
            # Native two-flash firmware protects the Grow module with the
            # compiled stage-2 password. It deliberately exposes no transient
            # module-control API, so stock enrollment completion is the
            # authoritative inventory transition for that method.
            return
        if protection.get("state") != "protected_verified":
            raise ValueError("fingerprint_module_not_verified")
        secret = await self._fingerprint_vault.async_get(
            secret_ref=str(protection.get("secret_ref") or ""),
            binding_id=str(protection.get("module_binding_id") or ""),
            generation=int(protection.get("generation") or 0),
        )
        result = await self._fingerprint_read_operation_with_retry(
            managed_device_id,
            "verify_inventory",
            {
                "password": f"{secret.password:08x}",
                "module_address": f"{secret.address:08x}",
                "generation": str(int(protection.get("generation") or 0)),
            },
            backoff_seconds=(0.0, 0.5, 2.0),
        )
        observed = self._fingerprint_inventory_from_result(result or {})
        previous = protection.get("expected_inventory") or {}
        expected_slots = {int(slot) for slot in previous.get("occupied_slots", [])}
        if added_slot is not None:
            expected_slots.add(int(added_slot))
        if removed_slot is not None:
            expected_slots.discard(int(removed_slot))
        valid = (
            observed.get("occupied_slots") == sorted(expected_slots)
            and int(observed.get("capacity") or 0) == int(previous.get("capacity") or 0)
            and int(observed.get("security_level") or 0)
            == int(previous.get("security_level") or 0)
        )
        if not valid:
            protection["state"] = "inventory_mismatch"
            protection["failure_reason"] = "fingerprint_inventory_unexpected_change"
            self.storage.suspend_fingerprint_bindings_for_device(
                managed_device_id, reason="fingerprint_inventory_unexpected_change"
            )
            self._pending_fingerprint_matches.clear_device(managed_device_id)
            await self.async_invalidate_credential_auth_session(
                "fingerprint_inventory_unexpected_change"
            )
        else:
            protection["expected_inventory"] = observed
            protection["pending_slots"] = sorted(
                set(protection.get("pending_slots") or []) - {added_slot, removed_slot}
            )
            protection["last_verified_at"] = utcnow().isoformat(timespec="seconds")
            protection["last_inventory_at"] = protection["last_verified_at"]
            protection["failure_reason"] = None
            protection["last_reconciliation"] = {
                "classification": "ready",
                "recommended_action": "none",
                "automatic": True,
                "operation_stage": str(
                    protection.get("provisioning_state") or "protected_ready"
                )[:48],
                "inventory": {
                    "count": int(observed.get("count") or 0),
                    "capacity": int(observed.get("capacity") or 0),
                    "digest": str(observed.get("digest") or "") or None,
                },
                "reason": None,
                "updated_at": protection["last_verified_at"],
            }
        self.storage.update_fingerprint_module_protection(
            managed_device_id, protection
        )
        if persist:
            await self.storage.save(
                emit_config_changed=True,
                changed_domains={"credentials", "esphome"},
                change_source="fingerprint_module_inventory_changed",
            )
        if not valid:
            raise ValueError("fingerprint_inventory_unexpected_change")

    async def _send_command_result(
        self,
        managed_device_id: str | None,
        *,
        result: str,
        action: str | None,
        reason: str = "",
        message: str = "",
        lockout_seconds: int = 0,
        request_id: str = "",
        sequence_id: str = "",
    ) -> bool:
        device = self.storage.find_managed_esphome_device(str(managed_device_id or ""))
        service_key = "reader_feedback" if device and device.get("role") == "credential_reader" else "command_result"
        payload = {
            "request_id": request_id,
            "result": result,
            "action": str(action or ""),
            "reason": reason,
            "message": message,
            "lockout_seconds": int(lockout_seconds or 0),
            "ts": utcnow().isoformat(timespec="seconds"),
        }
        if service_key == "reader_feedback":
            payload = {
                "sequence_id": sequence_id,
                "result": result,
                "action": str(action or "credential_authentication"),
                "reason": reason,
                "display_message": message,
                "feedback_profile": result,
                "message": message,
                "remaining_seconds": int(lockout_seconds or 0),
                "ts": payload["ts"],
            }
        return await self._call_panel_service(
            managed_device_id,
            service_key,
            payload,
        )

    async def _log_credential_audit_best_effort(
        self,
        action: str,
        *,
        result: str = "success",
        extra: dict[str, Any] | None = None,
    ) -> None:
        """Keep completed hardware/security outcomes independent of audit I/O."""
        try:
            await self.storage.log_credential_audit(
                action, result=result, extra=extra
            )
        except Exception:
            _LOGGER.exception(
                "home_alarm: credential outcome completed with degraded audit "
                "persistence action=%s result=%s",
                action,
                result,
            )

    async def _handle_tag_scanned(self, event) -> None:
        if self._tearing_down:
            return
        from .tag_memory import is_reported_tag_scan

        if is_reported_tag_scan(self.hass, getattr(event, "context", None)):
            # A tag scanned in the RUBISE app, which has already been handled.
            return
        context_user_id = getattr(getattr(event, "context", None), "user_id", None)
        if context_user_id and not self._is_companion_app_scan(event, context_user_id):
            _LOGGER.warning("home_alarm: rejected user-originated tag_scanned event")
            return
        data = dict(event.data or {})
        tag_id = str(data.get("tag_id") or "").strip()
        device_id = str(data.get("device_id") or "").strip()
        if not tag_id:
            return
        reader = self.storage.find_credential_reader_by_source("home_assistant_tag", "device_id", device_id)
        if not reader:
            reader = self.storage.find_credential_reader_by_source("companion_app", "device_id", device_id)
        if not reader:
            reader = self.storage.find_credential_reader_by_source(
                "home_assistant_tag",
                "device_id",
                device_id,
                allow_fallback=True,
            )
        known_ha_devices = self._ha_device_registry_ids()
        source_owner_missing = bool(
            device_id
            and known_ha_devices is not None
            and device_id not in known_ha_devices
        )
        if source_owner_missing:
            # A late tag_scanned event must not recreate a reader whose HA
            # device was removed from the authoritative registry.
            reader = None
        if (
            device_id
            and not source_owner_missing
            and (not reader or not str((reader.get("source_binding") or {}).get("device_id") or "").strip())
        ):
            try:
                source_type, reader_name = self._classify_ha_tag_reader(device_id)
                reader = self.storage.upsert_credential_reader({
                    "reader_id": f"ha_tag_{_reader_id_part(device_id)}",
                    "name": reader_name,
                    "enabled": False,
                    "lifecycle_state": "disabled",
                    "source_type": source_type,
                    "source_binding": {
                        "device_id": device_id,
                        "normalization": "raw",
                    },
                    "capabilities": {
                        "accepted_formats": ["ha_tag_id"],
                        "normalization": "raw",
                    },
                    "operation_mode": "identity_only",
                    "trust_level": "trusted",
                    "security_capability": "identity_only",
                    "authorization_policy": {"behavior": "identify_only", "trust_level": "identity_only"},
                    "allowed_user_roles": ["admin", "user"],
                    "allowed_credential_kinds": ["tag_identity"],
                    "scan_cooldown_seconds": 2,
                    "enrollment_enabled": True,
                })
                await self.storage.save(emit_event=False)
            except Exception as exc:
                _LOGGER.debug("home_alarm: failed to register Home Assistant tag reader: %s", exc)
        effective_source_type = str((reader or {}).get("source_type") or "home_assistant_tag")
        presentation = {
            "reader": reader,
            "reader_id": reader.get("reader_id") if reader else None,
            "source_type": effective_source_type,
            "alias_kind": "home_assistant_tag",
            "alias_format": "ha_tag_id",
            "normalization": (reader.get("source_binding") or {}).get("normalization") if reader else "raw",
            "value": tag_id,
            "source_device_id": device_id,
            "requested_action": data.get("requested_action"),
            "pending_action_id": data.get("pending_action_id"),
            "source": effective_source_type,
        }
        if not source_owner_missing and await self.async_handle_enrollment_scan(presentation):
            return
        if not reader:
            await self._audit_identity_scan(
                action="credential_identity_unknown_reader",
                result="failure",
                reason="unknown_reader",
                reader=None,
                source_type=effective_source_type,
                alias_kind="home_assistant_tag",
                alias_format="ha_tag_id",
                masked_value=self.storage.mask_credential_value(tag_id, "raw"),
                source_device_id=device_id,
            )
            return
        await self.async_process_credential_presentation(presentation)

    def _classify_ha_tag_reader(self, device_id: str) -> tuple[str, str]:
        """Use HA device/config-entry ownership instead of guessing every scan is a phone."""
        source_type = "home_assistant_tag"
        name = f"Home Assistant tag reader {device_id[-6:]}" if len(device_id) > 6 else "Home Assistant tag reader"
        try:
            from homeassistant.helpers import device_registry as dr
            from .ha_device_compat import device_config_entry_ids
            device = dr.async_get(self.hass).async_get(device_id)
            if not device:
                return source_type, name
            name = str(getattr(device, "name_by_user", None) or getattr(device, "name", None) or name)
            domains = set()
            for entry_id in device_config_entry_ids(device):
                entry = self.hass.config_entries.async_get_entry(entry_id)
                if entry and getattr(entry, "domain", None):
                    domains.add(str(entry.domain))
            if "mobile_app" in domains:
                source_type = "companion_app"
        except Exception as exc:  # noqa: BLE001 - safe generic-reader fallback
            _LOGGER.debug(
                "Credential reader source classification used generic fallback "
                "error_type=%s",
                type(exc).__name__,
                exc_info=True,
            )
        return source_type, name

    async def async_handle_mqtt_tag_scan(self, reader: dict, msg) -> None:
        if self._tearing_down:
            return
        binding = reader.get("source_binding") if isinstance(reader.get("source_binding"), dict) else {}
        if bool(getattr(msg, "retain", False)):
            await self._audit_identity_scan(
                action="credential_identity_denied",
                result="failure",
                reason="retained_message_rejected",
                reader=reader,
                source_type="mqtt",
                alias_kind="mqtt_uid",
                alias_format=self._reader_primary_format(reader),
                masked_value="",
                source_device_id=None,
            )
            return
        payload = getattr(msg, "payload", "")
        payload_bytes = payload if isinstance(payload, bytes) else str(payload or "").encode("utf-8", errors="replace")
        if len(payload_bytes) > MAX_MQTT_PAYLOAD_BYTES:
            await self._audit_identity_scan(
                action="credential_identity_denied",
                result="failure",
                reason="payload_too_large",
                reader=reader,
                source_type="mqtt",
                alias_kind="mqtt_uid",
                alias_format=self._reader_primary_format(reader),
                masked_value="",
                source_device_id=str(getattr(msg, "topic", "") or "")[:128],
            )
            return
        if isinstance(payload, bytes):
            try:
                payload = payload.decode("utf-8")
            except UnicodeDecodeError:
                payload = ""
        value = ""
        event_id = ""
        if str(binding.get("payload_format") or "plain") == "json":
            try:
                parsed = json.loads(payload or "{}")
            except (TypeError, ValueError, json.JSONDecodeError):
                parsed = {}
            value = self._json_path_value(parsed, str(binding.get("json_path") or "credential"))
            event_id = self._json_path_value(parsed, str(binding.get("event_id_path") or "event_id"))
        else:
            value = str(payload or "").strip()[:512]
        await self.async_process_credential_presentation({
            "reader": reader,
            "reader_id": reader.get("reader_id"),
            "source_type": "mqtt",
            "alias_kind": "mqtt_uid",
            "alias_format": self._reader_primary_format(reader),
            "normalization": binding.get("normalization") or "raw",
            "value": value,
            "source_device_id": str(getattr(msg, "topic", "") or ""),
            "event_id": str(event_id or "")[:128],
            "requested_action": None,
            "pending_action_id": None,
            "source": "mqtt_tag_reader",
        })

    async def async_process_credential_presentation(self, presentation: dict[str, Any]) -> bool:
        if self._tearing_down:
            return True
        async with self._credential_action_lock:
            if self._tearing_down:
                return True
            return await self._async_process_credential_presentation_locked(
                presentation
            )

    async def async_identify_tag_holder(
        self, presentation: dict[str, Any]
    ) -> tuple[dict | None, str | None]:
        """Return (person, None) for a personal tag, or (None, why not).

        The same rules apply as when the tag arms or disarms, but the scan
        does nothing here: no alarm action, and no permission for a next one.
        """
        if self._tearing_down:
            return None, "credential_manager_unavailable"
        async with self._credential_action_lock:
            reader = presentation["reader"]
            tag_material = self._tag_material_candidate(presentation)
            presentation["tag_material_candidate"] = tag_material
            if not self._allow_credential_scan(
                reader,
                presentation["alias_kind"],
                presentation["alias_format"],
                presentation["value"],
                presentation["normalization"],
                presentation.get("event_id"),
            ):
                return None, "scan_too_soon"
            guided_test = self.hass.data.get(DOMAIN, {}).get("guided_test_manager")
            if self._scan_test_covers(reader) or (
                guided_test and guided_test.blocks_live_alarm_actions()
            ):
                return None, "credential_test_active"
            if self.storage.get_credential_runtime().get("active"):
                return None, "reader_busy"
            user, identity, alias = self._tag_owner(presentation)
            reason = None
            if not self._accept_tag_scan_nonce(presentation):
                reason = "credential_scan_replayed"
            elif not tag_material.get("valid", False):
                reason = str(tag_material.get("reason") or "ndef_malformed")
            elif not (user and identity and alias):
                user = identity = alias = None
                reason = "unknown_credential"
            else:
                reason = self._tag_binding_refusal(identity, alias, tag_material)
            if not reason:
                verdict = self._credential_scan_verdict(reader, user, identity, "tag_identity")
                if verdict["denied"]:
                    reason = verdict["denied"][0]
                elif verdict["behavior"] == "identify_only":
                    reason = "reader_identify_only"
                elif verdict["effective_policy"].get("authentication_policy") == "tag_then_pin":
                    # The tag alone is not enough. A PIN alone is, so ask for it.
                    return None, "pin_required"
            if not reason:
                self.storage.mark_credential_identity_used(
                    identity, alias, str(reader.get("reader_id") or "")
                )
                await self.storage.save(emit_event=False)
            await self._audit_identity_scan(
                action="credential_identity_denied" if reason else "credential_identity_seen",
                result="failure" if reason else "success",
                reason=reason,
                reader=reader,
                source_type=presentation["source_type"],
                alias_kind=presentation["alias_kind"],
                alias_format=presentation["alias_format"],
                masked_value=self.storage.mask_credential_value(
                    presentation["value"], presentation["normalization"]
                ),
                source_device_id=presentation.get("source_device_id"),
                user=user,
                identity=identity,
                alias=alias,
            )
            return (None, reason) if reason else (user, None)

    async def _use_action_tag(self, presentation: dict[str, Any]) -> bool:
        """Run a tag that says what to do. False: this isn't one for this reader."""
        from .action_tag_links import records

        if not records(self.storage):
            return False
        from . import action_tag_readers

        return await action_tag_readers.handle_scan(self, presentation)

    def _tag_binding_refusal(
        self, identity: dict, alias: dict | None, tag_material: dict[str, Any]
    ) -> str | None:
        """Return why a content-protected tag does not match, or None."""
        binding = self.storage.tag_material_binding_for_alias(identity, alias)
        if not isinstance(binding, dict) or binding.get("mode") != "uid_ndef_composite":
            return None
        if tag_material.get("mode") != "uid_ndef_composite":
            return str(tag_material.get("reason") or "reader_cannot_verify_composite")
        if not hmac.compare_digest(
            str(binding.get("composite_hash") or ""),
            str(tag_material.get("composite_hash") or ""),
        ):
            return "tag_content_changed"
        return None

    async def _deny_tag_material(
        self,
        *,
        presentation: dict[str, Any],
        reason: str,
        user: dict | None = None,
        identity: dict | None = None,
        alias: dict | None = None,
    ) -> bool:
        reader = presentation.get("reader") if isinstance(presentation.get("reader"), dict) else None
        await self.async_invalidate_credential_auth_session(reason)
        await self._audit_identity_scan(
            action="credential_identity_denied",
            result="failure",
            reason=reason,
            reader=reader,
            source_type=str(presentation.get("source_type") or "unknown"),
            alias_kind=str(presentation.get("alias_kind") or "hardware_uid"),
            alias_format=str(presentation.get("alias_format") or "rfid_uid"),
            masked_value=self.storage.mask_credential_value(
                presentation.get("value"), presentation.get("normalization")
            ),
            source_device_id=presentation.get("source_device_id"),
            user=user,
            identity=identity,
            alias=alias,
        )
        await self._send_reader_feedback(
            presentation,
            result="rejected",
            reason=reason,
            message=(
                "Tag content changed"
                if reason == "tag_content_changed"
                else "This reader cannot verify the protected tag"
                if reason == "reader_cannot_verify_composite"
                else "Tag content could not be verified"
            ),
        )
        return True

    @staticmethod
    def _credential_reader_trust(reader: dict) -> str:
        policy = (
            reader.get("authorization_policy")
            if isinstance(reader.get("authorization_policy"), dict)
            else {}
        )
        return str(policy.get("trust_level") or reader.get("trust_level") or "untrusted")

    def _credential_reader_block(self, reader: dict) -> tuple[str, str] | None:
        """Return why this reader may not authorize anyone, or None."""
        lifecycle = str(reader.get("lifecycle_state") or "active")
        if not reader.get("enabled", True) or lifecycle != "active":
            return (
                "reader_disabled"
                if lifecycle in {"active", "disabled"}
                else f"reader_{lifecycle}"
            ), "Reader unavailable"
        trust = self._credential_reader_trust(reader)
        if trust in {"enrollment_only", "untrusted"}:
            return (
                "reader_untrusted" if trust == "untrusted" else "reader_enrollment_only"
            ), "Reader is not authorized"
        return None

    @staticmethod
    def _tag_lookups(presentation: dict[str, Any]) -> list[tuple[str, str, str, str]]:
        """Return the stored forms this tag may have, best first."""
        value = str(presentation.get("value") or "").strip()
        lookups = [(
            str(presentation.get("alias_kind") or "external_uid").strip(),
            str(presentation.get("alias_format") or "external_uid").strip(),
            value,
            str(presentation.get("normalization") or "raw").strip(),
        )]
        if presentation.get("allow_legacy_fallback"):
            # Tags enrolled before readers had their own ID format are stored
            # as upper-case hex, whatever format this reader uses now.
            lookups.append(("hardware_uid", "rfid_uid", value, "upper_hex"))
        return lookups

    def _tag_owner(
        self, presentation: dict[str, Any]
    ) -> tuple[dict | None, dict | None, dict | None]:
        """Return the person, credential and alias this tag may act for."""
        for lookup in self._tag_lookups(presentation):
            user, identity, alias = self.storage.find_credential_identity_by_alias(*lookup)
            if identity:
                return user, identity, alias
        return None, None, None

    def _scan_test_tag_owner(
        self, presentation: dict[str, Any]
    ) -> tuple[dict | None, dict | None, dict | None, str | None]:
        """Like _tag_owner, but also name a switched-off tag and say why."""
        user, identity, alias = self._tag_owner(presentation)
        if identity:
            return user, identity, alias, None
        for lookup in self._tag_lookups(presentation):
            if inactive := self.storage.find_inactive_credential_by_alias(*lookup):
                return inactive[0], inactive[1], None, inactive[2]
        return None, None, None, None

    async def _async_process_credential_presentation_locked(
        self, presentation: dict[str, Any]
    ) -> bool:
        reader = presentation.get("reader") if isinstance(presentation.get("reader"), dict) else None
        source_type = str(presentation.get("source_type") or "unknown").strip()
        alias_kind = str(presentation.get("alias_kind") or "external_uid").strip()
        alias_format = str(presentation.get("alias_format") or "external_uid").strip()
        normalization = str(presentation.get("normalization") or "raw").strip()
        raw_value = str(presentation.get("value") or "").strip()
        masked_value = self.storage.mask_credential_value(raw_value, normalization)
        if not reader:
            await self.async_invalidate_credential_auth_session("unknown_reader")
            return True
        if block := self._credential_reader_block(reader):
            reason, message = block
            if self._scan_test_covers(reader):
                user, identity, _alias, _inactive = self._scan_test_tag_owner(presentation)
                if await self._observe_scan_test(
                    presentation, user=user, identity=identity, reason=reason,
                ):
                    return True
            await self.async_invalidate_credential_auth_session(reason)
            await self._audit_identity_scan(
                action="credential_identity_denied",
                result="failure",
                reason=reason,
                reader=reader,
                source_type=source_type,
                alias_kind=alias_kind,
                alias_format=alias_format,
                masked_value=masked_value,
                source_device_id=presentation.get("source_device_id"),
            )
            await self._send_reader_feedback(
                presentation, result="rejected", reason=reason, message=message,
            )
            return True
        if not raw_value:
            if await self._observe_scan_test(presentation, reason="credential_value_missing"):
                return True
            await self.async_invalidate_credential_auth_session("credential_value_missing")
            await self._audit_identity_scan(
                action="credential_identity_denied",
                result="failure",
                reason="credential_value_missing",
                reader=reader,
                source_type=source_type,
                alias_kind=alias_kind,
                alias_format=alias_format,
                masked_value="",
                source_device_id=presentation.get("source_device_id"),
            )
            await self._send_reader_feedback(
                presentation,
                result="rejected",
                reason="credential_value_missing",
                message="Credential value missing",
            )
            return True
        if not self._allow_credential_scan(reader, alias_kind, alias_format, raw_value, normalization, presentation.get("event_id")):
            return True

        tag_material = self._tag_material_candidate(presentation)
        presentation["tag_material_candidate"] = tag_material
        if not self._accept_tag_scan_nonce(presentation):
            if await self._observe_scan_test(presentation, reason="credential_scan_replayed"):
                return True
            return await self._deny_tag_material(
                presentation=presentation, reason="credential_scan_replayed"
            )

        user, identity, alias = self._tag_owner(presentation)
        tested_tag = None
        guided_test = self.hass.data.get(DOMAIN, {}).get("guided_test_manager")
        if not identity and (
            self._scan_test_covers(reader)
            or (guided_test and guided_test.active_session)
        ):
            from .action_tag_links import records

            if records(self.storage):
                from .action_tag_readers import for_test

                tested_tag = for_test(self, presentation)
        # Guided reader tests observe both recognized and unknown physical
        # presentations, then stop before enrollment or authorization can
        # mutate credentials or operate the alarm.
        if guided_test and await guided_test.observe_credential(
            presentation,
            user=user,
            reader=reader,
            identity=identity,
            action_tag=tested_tag,
        ):
            return True
        if self._scan_test_covers(reader):
            reason = None
            if tested_tag:
                # Like a real scan, it needs no valid content of its own.
                reason = tested_tag["reason"]
            elif not tag_material.get("valid", False):
                reason = str(tag_material.get("reason") or "ndef_malformed")
            elif identity:
                reason = self._tag_binding_refusal(identity, alias, tag_material)
            else:
                user, identity, _alias, reason = self._scan_test_tag_owner(presentation)
            if await self._observe_scan_test(
                presentation, user=user, identity=identity, reason=reason,
                action_tag=tested_tag,
            ):
                return True
        if await self.async_handle_enrollment_scan(presentation):
            return True
        if not identity and await self._use_action_tag(presentation):
            return True
        if not tag_material.get("valid", False):
            return await self._deny_tag_material(
                presentation=presentation,
                reason=str(tag_material.get("reason") or "ndef_malformed"),
                user=user,
                identity=identity,
                alias=alias,
            )
        if not user or not identity or not alias:
            if presentation.get("allow_legacy_fallback"):
                return False
            await self.async_invalidate_credential_auth_session("unknown_credential")
            await self._audit_identity_scan(
                action="credential_identity_denied",
                result="failure",
                reason="unknown_credential",
                reader=reader,
                source_type=source_type,
                alias_kind=alias_kind,
                alias_format=alias_format,
                masked_value=masked_value,
                source_device_id=presentation.get("source_device_id"),
            )
            await self._send_reader_feedback(
                presentation,
                result="rejected",
                reason="unknown_credential",
                message="Credential not recognized",
            )
            return False
        if reason := self._tag_binding_refusal(identity, alias, tag_material):
            return await self._deny_tag_material(
                presentation=presentation,
                reason=reason,
                user=user,
                identity=identity,
                alias=alias,
            )
        material_binding = self.storage.tag_material_binding_for_alias(identity, alias)
        if (
            isinstance(material_binding, dict)
            and material_binding.get("mode") == "uid_ndef_composite"
        ):
            material_binding["last_verified_at"] = utcnow().isoformat(
                timespec="seconds"
            )
        return await self._async_authorize_recognized_credential(
            presentation,
            user=user,
            identity=identity,
            alias=alias,
            credential={
                "id": identity.get("credential_id"),
                "label": identity.get("label"),
                "enabled": identity.get("enabled", True),
                "allowed_actions": identity.get("allowed_actions") or [],
                "uid_masked": alias.get("masked_value") or masked_value,
                "_identity": identity,
                "_alias": alias,
            },
        )

    # ── Live scan test ─────────────────────────────────────────────────────

    def _alarm_is_disarmed(self) -> bool:
        """Return True only when the alarm is known to be fully disarmed."""
        alarm_entity = self.hass.data.get(DOMAIN, {}).get("alarm_entity")
        return (
            str(getattr(alarm_entity, "_state", None) or "") == "disarmed"
            and not getattr(alarm_entity, "_deadline", None)
        )

    async def async_start_scan_test(self, reader_id: str) -> dict[str, Any]:
        """Start showing scans at one reader without acting on them."""
        reader = self.storage.find_credential_reader(reader_id)
        if self._tearing_down or not reader:
            raise ValueError("reader_not_found")
        if not self._alarm_is_disarmed():
            raise ValueError("alarm_not_disarmed")
        guided_test = self.hass.data.get(DOMAIN, {}).get("guided_test_manager")
        if (
            self._scan_test.active
            or self.storage.get_credential_runtime().get("active")
            or (guided_test and guided_test.blocks_live_alarm_actions())
        ):
            raise ValueError("test_busy")
        state = self._scan_test.start(str(reader.get("reader_id")))
        await self._log_scan_test("credential_scan_test_started", reader)
        return state

    def scan_test_state(self, test_id: str) -> dict[str, Any]:
        if not self._alarm_is_disarmed():
            self._scan_test.end("alarm_not_disarmed")
        self._scan_test.touch(test_id)
        return self._scan_test.public_state(test_id)

    async def async_stop_scan_test(self, test_id: str) -> dict[str, Any]:
        state = self._scan_test.public_state(test_id)
        if state["active"]:
            self._scan_test.end("stopped")
            await self._log_scan_test(
                "credential_scan_test_ended",
                self.storage.find_credential_reader(state["reader_id"]) or {},
            )
        return self._scan_test.public_state(test_id)

    async def _log_scan_test(self, action: str, reader: dict) -> None:
        await self._log_credential_audit_best_effort(action, extra={
            "reader_id": reader.get("reader_id"),
            "reader_name": reader.get("name"),
        })

    def _scan_test_covers(self, reader: dict | None) -> bool:
        """Return whether this scan belongs to the test.

        Anything but a known, fully disarmed alarm ends the test, and the same
        scan then works normally. A test must never stop a real disarm.
        """
        if not reader or not self._scan_test.covers(reader.get("reader_id")):
            return False
        if not self._alarm_is_disarmed():
            self._scan_test.end("alarm_not_disarmed")
            return False
        if self.storage.get_credential_runtime().get("active"):
            self._scan_test.end("enrollment_started")
            return False
        return True

    async def _observe_scan_test(
        self,
        presentation: dict[str, Any],
        *,
        user: dict | None = None,
        identity: dict | None = None,
        credential_type: str = "tag_identity",
        reason: str | None = None,
        send_feedback: bool = True,
        action_tag: dict[str, Any] | None = None,
    ) -> bool:
        """Show a scan in the running test. True means it must not go further."""
        reader = presentation.get("reader")
        if not self._scan_test_covers(reader):
            return False
        requested_action = str(presentation.get("requested_action") or "").strip()
        behavior = action = None
        pin_required = False
        if not reason and user and identity:
            verdict = self._credential_scan_verdict(reader, user, identity, credential_type)
            policy = verdict["effective_policy"]
            behavior = verdict["behavior"]
            if verdict["denied"]:
                reason = verdict["denied"][0]
            elif behavior != "identify_only":
                pin_required = policy.get("authentication_policy") == "tag_then_pin"
                action = requested_action or None
                if behavior == "direct_action":
                    action = self._resolve_direct_credential_action(policy, requested_action)
                    if not action:
                        reason = "direct_action_missing"
                if action:
                    refusal = self._credential_action_refusal(user, identity, action)
                    reason = refusal[0] if refusal else None
        elif not reason and not action_tag:
            reason = "unknown_credential"
        recognized = bool(user and identity) or action_tag is not None
        self._scan_test.record({
            "recognized": recognized,
            "allowed": recognized and not reason,
            "reason": reason,
            "credential_type": (
                "action_tag" if action_tag
                else "fingerprint" if credential_type == "fingerprint" else "tag"
            ),
            "user_name": (user or {}).get("name"),
            "credential_label": (action_tag or {}).get("name") or (identity or {}).get("label"),
            "masked_value": self.storage.mask_credential_value(
                presentation.get("value"), presentation.get("normalization") or "raw"
            ) if credential_type != "fingerprint" and presentation.get("value") else "",
            "behavior": None if reason else behavior,
            "action": None if reason else action,
            "pin_required": pin_required and not reason,
        })
        if send_feedback:
            pending_action_id = str(presentation.get("pending_action_id") or "").strip()
            # A person waiting for a real action must not read this as success.
            accepted = recognized and not reason and not requested_action
            await self._send_reader_feedback(
                presentation,
                result="accepted" if accepted else "rejected",
                reason="credential_verified" if accepted else reason or "credential_test_active",
                message=(
                    "Credential recognized" if accepted
                    else "Credential test running" if recognized
                    else "Credential not recognized"
                ),
                feedback_profile="success" if accepted else None,
            )
            if requested_action and pending_action_id:
                await self._send_keypad_action_result(
                    presentation.get("source_device_id"), result="rejected",
                    action=requested_action, reason="credential_test_active",
                    message="Credential test running", request_id=pending_action_id,
                )
        return True

    async def _observe_fingerprint_test(
        self,
        event_data: dict[str, Any],
        payload: dict[str, Any],
        *,
        reason: str | None = None,
        send_feedback: bool = True,
        user: dict | None = None,
        identity: dict | None = None,
    ) -> bool:
        """Show a fingerprint in a running test. True means it must stop here."""
        guided_test = self.hass.data.get(DOMAIN, {}).get("guided_test_manager")
        guided = bool(guided_test and guided_test.blocks_live_alarm_actions())
        if not guided and not self._scan_test.active:
            return False
        managed_device_id = str(event_data.get("managed_id") or "")
        reader = await self.async_ensure_esphome_reader(
            managed_device_id,
            esphome_node_name=event_data.get("esphome_node_name"),
            credential_inputs={"fingerprint"},
            allow_create=False,
        )
        presentation = {
            "reader": reader,
            "source_device_id": managed_device_id,
            "event_id": payload.get("event_id") or payload.get("sequence_id"),
            "requested_action": payload.get("requested_action"),
            "pending_action_id": payload.get("pending_action_id"),
            "credential_type": "fingerprint",
        }
        # Like tags, a reader that may not authorize anyone proves nothing.
        if guided and reader and not self._credential_reader_block(reader):
            known = bool(not reason and user and identity and user.get("enabled", True))
            if await guided_test.observe_credential(
                presentation,
                user=user if known else None,
                reader=reader,
                identity=identity if known else None,
            ):
                if send_feedback:
                    await self._answer_guided_fingerprint(presentation, known)
                return True
        return await self._observe_scan_test(
            presentation,
            user=user,
            identity=identity,
            credential_type="fingerprint",
            reason=reason,
            send_feedback=send_feedback,
        )

    async def _answer_guided_fingerprint(
        self, presentation: dict[str, Any], known: bool
    ) -> None:
        """Answer the reader, and never let a waiting keypad read it as success."""
        action = str(presentation.get("requested_action") or "").strip()
        pending_action_id = str(presentation.get("pending_action_id") or "").strip()
        accepted = known and not action
        await self._send_reader_feedback(
            presentation,
            result="accepted" if accepted else "rejected",
            reason=(
                "credential_verified" if accepted
                else "guided_test_active" if known
                else "unknown_fingerprint"
            ),
            message=(
                "Credential recognized" if accepted
                else "Guided alarm test running" if known
                else "Fingerprint not recognized"
            ),
            feedback_profile="success" if accepted else None,
        )
        if action and pending_action_id:
            await self._send_keypad_action_result(
                presentation.get("source_device_id"), result="rejected",
                action=action, reason="guided_test_active",
                message="Guided alarm test running", request_id=pending_action_id,
            )

    @staticmethod
    def _credential_action_refusal(
        user: dict, credential: dict, action: str
    ) -> tuple[str, str] | None:
        """Return why this person and credential may not run an action, or None."""
        if action not in (credential.get("allowed_actions") or []):
            return "credential_action_not_allowed", "Action not allowed"
        permission = _required_permission_for_action(action)
        if permission and not user_can(user, permission):
            return "role_permission_denied", "Permission denied"
        return None

    def _credential_scan_verdict(
        self, reader: dict, user: dict, identity: dict, credential_type: str
    ) -> dict[str, Any]:
        """Decide what a recognized scan may do, without changing anything.

        Real scans and the live scan test both use this, so the test shows what
        would really happen.
        """
        verdict: dict[str, Any] = {
            "denied": None, "access": None, "effective_policy": {}, "behavior": None,
        }

        def deny(reason: str, message: str) -> dict[str, Any]:
            verdict["denied"] = (reason, message)
            return verdict

        if block := self._credential_reader_block(reader):
            return deny(*block)
        access = self.storage.evaluate_user_access_window(user)
        if not access.get("allowed"):
            verdict["access"] = access
            return deny(
                str(access.get("reason") or "temporary_access_unavailable"),
                "Access unavailable",
            )
        if credential_type not in (reader.get("allowed_credential_kinds") or []):
            return deny("credential_kind_not_allowed_for_reader", "Credential type not allowed")
        if str(user.get("role") or "") not in (reader.get("allowed_user_roles") or []):
            return deny("role_not_allowed_for_reader", "User role not allowed")
        effective_policy = self.storage.credential_effective_authorization_policy(
            reader, identity
        )
        verdict["effective_policy"] = effective_policy
        if not effective_policy.get("reader_access_allowed", True):
            return deny(
                "credential_not_allowed_on_reader", "Credential is not allowed on this reader"
            )
        reader_capability = str(reader.get("security_capability") or {
            "identity_only": "identity_only",
            "trusted_authentication": "authentication",
            "trusted_direct_action": "direct_action",
        }.get(self._credential_reader_trust(reader), "untrusted"))
        behavior = str(effective_policy.get("behavior") or "authorize_next_action")
        # Trust is an independent ceiling. It never selects a behavior, but it
        # can prevent the selected behavior from granting authority.
        if reader_capability == "identity_only":
            behavior = "identify_only"
        elif behavior == "direct_action" and reader_capability != "direct_action":
            return deny(
                "reader_not_trusted_for_direct_action",
                "Reader is not trusted for direct actions",
            )
        elif behavior == "authorize_next_action" and reader_capability not in {
            "authentication", "direct_action"
        }:
            behavior = "identify_only"
        verdict["behavior"] = behavior
        return verdict

    async def _async_authorize_recognized_credential(
        self,
        presentation: dict[str, Any],
        *,
        user: dict,
        identity: dict,
        credential: dict,
        alias: dict | None = None,
        binding: dict | None = None,
        credential_type: str = "tag_identity",
        event_data: dict[str, Any] | None = None,
        action_payload: dict[str, Any] | None = None,
    ) -> bool:
        """Apply the reader and credential policy to a recognized person.

        Tags and fingerprints both end here, so every reader rule holds for
        both: status, trust, roles, credential kinds, selected readers,
        behavior and the PIN step.
        """
        reader = presentation["reader"]
        reader_id = str(reader.get("reader_id") or "")
        source_type = str(presentation.get("source_type") or "unknown").strip()
        source_device_id = presentation.get("source_device_id")
        requested_action = str(presentation.get("requested_action") or "").strip()
        pending_action_id = str(presentation.get("pending_action_id") or "").strip()
        audit = {
            "reader": reader,
            "source_type": source_type,
            "alias_kind": str(presentation.get("alias_kind") or "external_uid"),
            "alias_format": str(presentation.get("alias_format") or "external_uid"),
            "masked_value": self.storage.mask_credential_value(
                presentation.get("value"), presentation.get("normalization") or "raw"
            ) if credential_type == "tag_identity" else "",
            "source_device_id": source_device_id,
            "user": user,
            "identity": identity,
            "alias": alias,
            "credential_type": credential_type,
        }

        async def deny(reason: str, message: str, *, action: str = "credential_authentication") -> bool:
            await self.async_invalidate_credential_auth_session(reason)
            await self._audit_identity_scan(
                action="credential_identity_denied",
                result="failure",
                reason=reason,
                **audit,
            )
            await self._send_reader_feedback(
                presentation, result="rejected", reason=reason, message=message, action=action,
            )
            if requested_action and pending_action_id:
                self.hass.bus.async_fire("home_alarm_credential_denied", {
                    "credential_type": credential_type,
                    "credential_id": identity.get("credential_id"),
                    "reader_id": reader.get("reader_id"),
                    "reader_name": reader.get("name"),
                    "managed_device_id": source_device_id if source_type == "esphome" else None,
                    "user_id": user.get("id"),
                    "user_name": user.get("name"),
                    "requested_action": requested_action,
                    "pending_action_id": pending_action_id,
                    "reason": reason,
                    "source": presentation.get("source") or source_type,
                    "ts": utcnow().isoformat(timespec="seconds"),
                })
                await self._send_keypad_action_result(
                    source_device_id, result="rejected", action=requested_action,
                    reason=reason, message=message, request_id=pending_action_id,
                )
            return True

        waiting_tag = None
        if self._waiting_action_tags:
            from . import action_tag_readers

            waiting_tag = action_tag_readers.take_waiting(self, presentation)
        verdict = self._credential_scan_verdict(reader, user, identity, credential_type)
        if verdict["denied"]:
            access = verdict["access"]
            if not access:
                return await deny(*verdict["denied"])
            await self.storage.log_temporary_access_denied(
                user,
                requested_action or "credential_scan",
                source_context={
                    "source": presentation.get("source") or source_type,
                    "credential_reader_id": reader.get("reader_id"),
                    "credential_reader_name": reader.get("name"),
                    "source_device_id": source_device_id,
                },
                access_result=access,
            )
            return await deny(
                *verdict["denied"],
                action=requested_action or "credential_authentication",
            )
        effective_policy = verdict["effective_policy"]
        behavior = verdict["behavior"]

        if behavior == "identify_only" and waiting_tag:
            # "Recognized" would look as if the tag had worked.
            return await deny("reader_identify_only", "Reader only identifies people")
        if behavior == "identify_only":
            self.storage.mark_credential_identity_used(identity, alias, reader_id)
            await self.storage.save(emit_event=False)
            await self._audit_identity_scan(action="credential_identity_seen", **audit)
            await self._send_reader_feedback(
                presentation,
                result="accepted",
                reason="credential_verified",
                message="Credential recognized",
                feedback_profile="success",
            )
            if requested_action and pending_action_id:
                await self._send_keypad_action_result(
                    source_device_id, result="rejected", action=requested_action,
                    reason="reader_identify_only", message="Reader only identifies people",
                    request_id=pending_action_id,
                )
            return True

        if waiting_tag:
            return await action_tag_readers.answer_waiting(
                self, waiting_tag, presentation, user=user, identity=identity, alias=alias,
                credential=credential, credential_type=credential_type, event_data=event_data,
                action_payload=action_payload, deny=deny,
                pin_required=effective_policy.get("authentication_policy") == "tag_then_pin",
            )

        pending_action = None
        if behavior == "authorize_next_action":
            pending_action = self.storage.find_credential_pending_action(
                reader_id=reader_id,
                pending_action_id=pending_action_id,
            )
            if not pending_action and requested_action and pending_action_id:
                try:
                    pending_action = self.storage.start_credential_pending_action(
                        reader_id=reader_id,
                        action=requested_action,
                        pending_action_id=pending_action_id,
                        expires_at=presentation.get("expires_at"),
                        source_device_id=source_device_id,
                    )
                except (KeyError, ValueError):
                    pending_action = None
            if pending_action:
                requested_action = str(pending_action.get("action") or requested_action).strip()
                pending_action_id = str(pending_action.get("pending_action_id") or pending_action_id).strip()
        else:
            requested_action = self._resolve_direct_credential_action(
                effective_policy, requested_action,
            )
            if not requested_action:
                return await deny("direct_action_missing", "No reader action configured")

        pin_required = str(
            effective_policy.get("authentication_policy") or "tag_only"
        ) == "tag_then_pin"
        if pin_required or (behavior == "authorize_next_action" and not pending_action):
            # The scan alone never runs an action that still needs a PIN; it
            # only remembers who scanned until that person types it.
            if pin_required and pending_action:
                self.storage.consume_credential_pending_action(pending_action_id)
            await self.async_start_credential_auth_session(
                reader=reader,
                user=user,
                identity=identity,
                alias=alias,
                binding=binding,
                source_type=source_type,
                source_device_id=source_device_id,
                sequence_id=str(presentation.get("event_id") or "")[:128],
                authorization_policy=effective_policy,
                pin_required=pin_required,
                requested_action=requested_action,
                pending_action_id=pending_action_id,
            )
            return True
        accepted = await self._handle_authenticated_credential(
            {
                "managed_id": "",
                "esphome_node_name": None,
                "source_device_id": source_device_id,
                **(event_data or {}),
                "credential_reader_id": reader_id,
                "credential_reader_name": reader.get("name"),
            },
            {
                **(action_payload or {}),
                "pending_action_id": pending_action_id,
                "expires_at": presentation.get("expires_at"),
                "authority_guard": presentation.get("authority_guard"),
            },
            credential_type=credential_type,
            user=user,
            credential=credential,
            requested_action=requested_action,
            pending_action_id=pending_action_id or f"direct_{reader_id}_{utcnow().timestamp()}",
            source=presentation.get("source") or source_type,
        )
        await self._send_reader_feedback(
            presentation,
            result="accepted" if accepted else "rejected",
            reason="action_authorized" if accepted else "action_not_allowed",
            message="Action accepted" if accepted else "Action denied",
            action=requested_action or "credential_authentication",
            feedback_profile="success" if accepted else "failure",
        )
        if accepted and pending_action and pending_action_id:
            consumed = self.storage.consume_credential_pending_action(
                pending_action_id
            )
            if consumed:
                try:
                    # _handle_authenticated_credential persisted usage before
                    # this removal. Persist consumption separately so a restart
                    # cannot resurrect an already executed request.
                    await self.storage.save(emit_event=False)
                except Exception:
                    _LOGGER.exception(
                        "home_alarm: credential action consumed with degraded persistence"
                    )
                    schedule_save = getattr(self.storage, "schedule_save", None)
                    if callable(schedule_save):
                        try:
                            schedule_save(
                                emit_config_changed=False,
                                operation="credential_pending_action_consumed_retry",
                                changed_domains={"credentials"},
                            )
                        except Exception:
                            _LOGGER.debug(
                                "home_alarm: credential action consumption retry scheduling failed",
                                exc_info=True,
                            )
        return True

    async def async_start_credential_auth_session(
        self,
        *,
        reader: dict,
        user: dict,
        identity: dict,
        alias: dict | None,
        binding: dict | None = None,
        source_type: str,
        source_device_id: str | None,
        sequence_id: str = "",
        authorization_policy: dict[str, Any] | None = None,
        pin_required: bool = False,
        requested_action: str = "",
        pending_action_id: str = "",
    ) -> dict[str, Any]:
        """Authorize one subsequent action in runtime memory after a successful scan.

        With ``pin_required`` the scan grants nothing by itself: the action
        also needs the PIN of the person who scanned.
        """
        policy = authorization_policy if isinstance(authorization_policy, dict) else {}
        try:
            duration_seconds = int(policy.get("authorization_window_seconds") or CREDENTIAL_AUTH_SESSION_SECONDS)
        except (TypeError, ValueError):
            duration_seconds = CREDENTIAL_AUTH_SESSION_SECONDS
        duration_seconds = (
            CREDENTIAL_PIN_SESSION_SECONDS
            if pin_required
            else max(5, min(120, duration_seconds))
        )
        now = utcnow().replace(microsecond=0)
        expires_at = now + timedelta(seconds=duration_seconds)
        scope = str(policy.get("grant_scope") or "linked_control_surface")
        if scope not in {
            "linked_control_surface", "selected_control_surfaces", "any_rubise_control_surface"
        }:
            scope = "linked_control_surface"
        control_surface_ids = {
            str(value).strip()
            for value in (policy.get("control_surface_ids") or [])
            if str(value).strip()
        }
        if scope == "linked_control_surface":
            source_type_value = str(source_type or "").strip()
            source_binding = (
                reader.get("source_binding")
                if isinstance(reader.get("source_binding"), dict)
                else {}
            )
            managed_device_id = str(
                source_binding.get("device_id") or source_device_id or ""
            ).strip()
            find_managed_device = getattr(
                self.storage, "find_managed_esphome_device", None
            )
            managed_device = (
                find_managed_device(managed_device_id)
                if source_type_value == "esphome"
                and callable(find_managed_device)
                and managed_device_id
                else None
            )
            # A dedicated reader has no alarm controls of its own. Its logical
            # controls are RUBISE's authenticated interactive alarm surfaces.
            if (
                source_type_value == "esphome"
                and isinstance(managed_device, dict)
                and managed_device.get("role") == "credential_reader"
            ):
                if reader.get("mobile_panel_link_policy_configured"):
                    # Once configured, external readers authorize only their
                    # explicit mobile panel surfaces. Zero links means none.
                    mobile_devices = (
                        (self.storage.data.get("mobile_app") or {}).get("devices")
                        or {}
                    )
                    for mobile_device_id in reader.get("mobile_panel_device_ids") or []:
                        mobile_device = mobile_devices.get(str(mobile_device_id))
                        if (
                            not isinstance(mobile_device, dict)
                            or mobile_device.get("status") != "active"
                            or mobile_device.get("usage_profile")
                            != "shared_alarm_interface"
                        ):
                            continue
                        control_surface_ids.add(str(mobile_device_id))
                else:
                    # Preserve the established scope of pre-linking readers.
                    control_surface_ids.update(_BUILTIN_INTERACTIVE_CONTROL_SURFACES)
                    get_esphome_manager = getattr(
                        self.storage, "get_esphome_manager", None
                    )
                    esphome_config = (
                        get_esphome_manager()
                        if callable(get_esphome_manager)
                        else {}
                    )
                    for panel_id, panel in (esphome_config.get("devices") or {}).items():
                        if (
                            isinstance(panel, dict)
                            and panel.get("enabled", True)
                            and str(panel.get("role") or "") == "alarm_panel"
                        ):
                            control_surface_ids.add(
                                str(panel.get("managed_id") or panel_id).strip()
                            )
        for value in (
            source_device_id,
            reader.get("reader_id"),
            (reader.get("source_binding") or {}).get("device_id")
            if isinstance(reader.get("source_binding"), dict) else None,
        ):
            if value:
                control_surface_ids.add(str(value).strip())
        session = {
            "session_id": f"credential_session_{uuid4().hex[:12]}",
            "user_id": user.get("id"),
            "user_name": user.get("name"),
            "credential_id": identity.get("credential_id"),
            "alias_id": alias.get("alias_id") if alias else None,
            "binding_id": binding.get("binding_id") if binding else None,
            "reader_id": reader.get("reader_id"),
            "reader_name": reader.get("name"),
            "source_type": source_type,
            "source_device_id": str(source_device_id or "").strip() or None,
            "credential_type": (
                "tag_identity"
                if str(identity.get("credential_type") or "tag") == "tag"
                else str(identity.get("credential_type") or "tag_identity")
            ),
            "allowed_actions": list(identity.get("allowed_actions") or []),
            "pin_required": bool(pin_required),
            "grant_scope": scope,
            "control_surface_ids": sorted(control_surface_ids),
            "linked_mobile_panel_device_ids": sorted(
                str(value) for value in (reader.get("mobile_panel_device_ids") or [])
            ) if reader.get("mobile_panel_link_policy_configured") else None,
            "created_at": now.isoformat(timespec="seconds"),
            "expires_at": expires_at.isoformat(timespec="seconds"),
        }

        snapshot_roots = ("credential_identity",)
        data_snapshot = _snapshot_storage_roots(self.storage, snapshot_roots)
        try:
            self.storage.mark_credential_identity_used(identity, alias, reader.get("reader_id"))
            await self.storage.save(emit_event=False)
        except BaseException:
            _restore_storage_roots(self.storage, data_snapshot, snapshot_roots)
            _LOGGER.exception(
                "home_alarm: credential auth session was not created because durability failed"
            )
            raise

        previous_session = self._credential_auth_session
        previous_task = self._credential_auth_timeout_task
        self._credential_auth_session = session
        try:
            self._create_observed_task(
                "_credential_auth_timeout_task",
                self._expire_credential_auth_session(
                    session["session_id"],
                    duration_seconds,
                ),
                name=f"home_alarm_credential_auth_{session['session_id']}",
                context="credential_auth_timeout",
            )
        except Exception:
            self._credential_auth_session = previous_session
            self._credential_auth_timeout_task = previous_task
            raise
        if previous_task and not previous_task.done():
            previous_task.cancel()

        if isinstance(previous_session, dict):
            self.hass.bus.async_fire("home_alarm_card_update", {
                "reason": "credential_auth_replaced",
                "credential_auth": None,
                "ts": now.isoformat(timespec="seconds"),
            })

        if pin_required:
            await self._announce_credential_pin_required(
                session,
                identity=identity,
                alias=alias,
                requested_action=requested_action,
                pending_action_id=pending_action_id,
                sequence_id=sequence_id,
            )
            return session
        self._notify_alarm_entity_auth_changed()
        public = self.credential_auth_session_public_payload()
        event_payload = {
            **(public or {}),
            "credential_type": session["credential_type"],
            "credential_id": identity.get("credential_id"),
            "credential_label": identity.get("label"),
            "masked_value": alias.get("masked_value") if alias else None,
            "source": source_type,
            "ts": now.isoformat(timespec="seconds"),
        }
        try:
            self.hass.bus.async_fire("home_alarm_credential_authenticated", event_payload)
            self.hass.bus.async_fire("home_alarm_card_update", {
                "reason": "credential_authenticated",
                "credential_auth": public,
                "ts": now.isoformat(timespec="seconds"),
            })
        except Exception:
            _LOGGER.exception("home_alarm: credential auth event publication failed")
        try:
            await self.storage.log_credential_audit(
                "credential_session_started",
                extra={
                    "credential_type": session["credential_type"],
                    "credential_id": identity.get("credential_id"),
                    "user_id": user.get("id"),
                    "user_name": user.get("name"),
                    "reader_id": reader.get("reader_id"),
                    "reader_name": reader.get("name"),
                    "masked_value": alias.get("masked_value") if alias else None,
                    "expires_at": session["expires_at"],
                },
            )
        except Exception:
            _LOGGER.exception(
                "home_alarm: credential session active with degraded audit persistence"
            )
        await self._send_reader_feedback(
            {
                "source_device_id": source_device_id,
                "event_id": sequence_id,
            },
            result="accepted",
            reason="credential_session_started",
            message="Credential accepted",
            remaining_seconds=duration_seconds,
        )
        return session

    async def _send_reader_feedback(
        self,
        presentation: dict[str, Any],
        *,
        result: str,
        reason: str,
        message: str,
        remaining_seconds: int = 0,
        action: str = "credential_authentication",
        feedback_profile: str | None = None,
    ) -> bool:
        managed_device_id = str(presentation.get("source_device_id") or "").strip()
        sequence_id = str(presentation.get("event_id") or "").strip()[:128]
        if not managed_device_id or not sequence_id:
            return False
        feedback = {
            "sequence_id": sequence_id,
            "result": result,
            "action": str(action or "credential_authentication")[:64],
            "reason": reason,
            "display_message": message,
            "feedback_profile": str(feedback_profile or result or "status")[:32],
            "message": message,
            "remaining_seconds": max(0, int(remaining_seconds or 0)),
            "ts": utcnow().isoformat(timespec="seconds"),
        }
        key = f"{managed_device_id}:{sequence_id}"
        while key not in self._reader_feedback_results and len(self._reader_feedback_results) >= 256:
            self._reader_feedback_results.pop(next(iter(self._reader_feedback_results)))
        self._reader_feedback_results[key] = dict(feedback)
        device = self.storage.find_managed_esphome_device(managed_device_id)
        if not device or device.get("role") != "credential_reader":
            # Mobile readers consume this correlated result directly. They do
            # not impersonate an ESPHome reader merely to receive feedback.
            return True
        return await self._call_panel_service(
            managed_device_id,
            "reader_feedback",
            feedback,
        )

    def consume_reader_feedback(
        self, source_device_id: str, sequence_id: str
    ) -> dict[str, Any] | None:
        """Consume the result produced for one exact reader presentation."""
        key = f"{str(source_device_id or '').strip()}:{str(sequence_id or '').strip()[:128]}"
        result = self._reader_feedback_results.pop(key, None)
        return dict(result) if isinstance(result, dict) else None

    def _credential_auth_session_validation(self) -> tuple[dict | None, dict | None, str | None]:
        """Revalidate every mutable owner of the active runtime authorization."""
        session = self._credential_auth_session
        if not isinstance(session, dict):
            return None, None, "credential_session_absent"
        expires_at = parse_utc_timestamp(session.get("expires_at"))
        if not expires_at or expires_at <= utcnow():
            return session, None, "credential_session_expired"
        user = self.storage.find_user_by_id(session.get("user_id"))
        if not user or not user.get("enabled", True):
            return session, None, "credential_user_disabled"
        access = self.storage.evaluate_user_access_window(user)
        if not access.get("allowed"):
            return session, user, str(access.get("reason") or "credential_access_unavailable")
        registry = self.storage.get_credential_identity_registry()
        identity = next((
            row for row in (registry.get("identities", []) or [])
            if isinstance(row, dict) and row.get("credential_id") == session.get("credential_id")
        ), None)
        if not identity or not identity.get("enabled", True) or identity.get("revoked", False):
            return session, user, "credential_disabled"
        if identity.get("user_id") and identity.get("user_id") != session.get("user_id"):
            return session, user, "credential_owner_changed"
        if session.get("alias_id"):
            alias = next((
                row for row in (identity.get("aliases", []) or [])
                if isinstance(row, dict) and row.get("alias_id") == session.get("alias_id")
            ), None)
            if not alias or not alias.get("enabled", True) or alias.get("revoked", False):
                return session, user, "credential_alias_disabled"
            if alias.get("reader_id") and alias.get("reader_id") != session.get("reader_id"):
                return session, user, "credential_alias_reader_changed"
        elif session.get("binding_id"):
            binding = next((
                row for row in (identity.get("bindings", []) or [])
                if isinstance(row, dict) and row.get("binding_id") == session.get("binding_id")
            ), None)
            if (
                not binding or not binding.get("enabled", True)
                or not binding.get("verified", True)
                or binding.get("status", "confirmed") != "confirmed"
                or str(binding.get("managed_device_id") or "") != str(session.get("source_device_id") or "")
            ):
                return session, user, "credential_binding_disabled"
        else:
            return session, user, "credential_reference_missing"
        reader = self.storage.find_credential_reader(session.get("reader_id"))
        authorization_policy = (
            reader.get("authorization_policy")
            if isinstance((reader or {}).get("authorization_policy"), dict)
            else {}
        )
        reader_trust = str(
            authorization_policy.get("trust_level")
            or (reader or {}).get("trust_level")
            or "untrusted"
        )
        if (
            not reader
            or not reader.get("enabled", True)
            or str(reader.get("lifecycle_state") or "active") != "active"
            or reader_trust not in {"trusted_authentication", "trusted_direct_action"}
        ):
            return session, user, "credential_reader_unavailable"
        linked_panels = session.get("linked_mobile_panel_device_ids")
        if linked_panels is not None:
            current_links = sorted(
                str(value) for value in (reader.get("mobile_panel_device_ids") or [])
            ) if reader.get("mobile_panel_link_policy_configured") else None
            if current_links != linked_panels:
                return session, user, "credential_control_surface_changed"
            mobile_devices = ((self.storage.data.get("mobile_app") or {}).get("devices") or {})
            for device_id in linked_panels:
                device = mobile_devices.get(device_id)
                if not isinstance(device, dict) or device.get("status") != "active" or device.get("usage_profile") != "shared_alarm_interface":
                    return session, user, "credential_control_surface_changed"
        binding = reader.get("source_binding") if isinstance(reader.get("source_binding"), dict) else {}
        source_type = str(session.get("source_type") or reader.get("source_type") or "")
        binding_key = "device_id" if source_type == "esphome" else "topic" if source_type == "mqtt" else None
        expected_source = str(binding.get(binding_key) or "").strip() if binding_key else ""
        actual_source = str(session.get("source_device_id") or "").strip()
        if expected_source and actual_source and expected_source != actual_source:
            return session, user, "credential_reader_binding_changed"
        if str(user.get("role") or "") not in (reader.get("allowed_user_roles") or []):
            return session, user, "credential_role_not_allowed"
        session["allowed_actions"] = list(identity.get("allowed_actions") or [])
        return session, user, None

    def _clear_credential_auth_session(self, reason: str) -> dict | None:
        session = self._credential_auth_session
        if not isinstance(session, dict):
            return None
        self._credential_auth_session = None
        task = self._credential_auth_timeout_task
        self._credential_auth_timeout_task = None
        if task and task is not asyncio.current_task() and not task.done():
            task.cancel()
        self._notify_alarm_entity_auth_changed()
        bus = getattr(self.hass, "bus", None)
        async_fire = getattr(bus, "async_fire", None)
        if callable(async_fire):
            async_fire("home_alarm_card_update", {
                "reason": reason,
                "credential_auth": None,
                "ts": utcnow().isoformat(timespec="seconds"),
            })
        return session

    async def async_invalidate_credential_auth_session(self, reason: str) -> bool:
        """Invalidate an earlier scan after a newer denied physical presentation."""
        async with self._credential_action_lock:
            session = self._clear_credential_auth_session("credential_auth_invalidated")
            if not session:
                return False
            await self._log_credential_audit_best_effort(
                "credential_session_invalidated",
                result="failure",
                extra={
                    "credential_id": session.get("credential_id"),
                    "reader_id": session.get("reader_id"),
                    "reason": str(reason or "new_scan_denied"),
                },
            )
            return True

    async def async_invalidate_credential_auth_session_for_readers(
        self,
        reader_ids: set[str] | list[str] | tuple[str, ...],
        reason: str,
    ) -> bool:
        """Invalidate only when the live session belongs to an affected reader."""
        affected = {str(value) for value in reader_ids if str(value)}
        async with self._credential_action_lock:
            session = self._credential_auth_session
            if not isinstance(session, dict) or str(session.get("reader_id") or "") not in affected:
                return False
            session = self._clear_credential_auth_session(
                "credential_auth_invalidated"
            )
            await self._log_credential_audit_best_effort(
                "credential_session_invalidated",
                result="failure",
                extra={
                    "credential_id": session.get("credential_id"),
                    "reader_id": session.get("reader_id"),
                    "reason": str(reason or "reader_source_unavailable"),
                },
            )
            return True

    async def async_finalize_purged_fingerprint_reader(
        self, managed_device_id: str, cleanup: dict[str, Any]
    ) -> None:
        """Revoke runtime authority and retain offline hardware cleanup safely.

        Canonical storage is already committed when this hook runs.  A module
        secret therefore must not be destroyed merely because its ESPHome node
        is currently offline: doing so would make the requested template or
        security reset impossible.  Keep that secret in the bounded local
        quarantine, scoped to the exact retired reader incarnation.  It is
        erased only after the module itself was reset. Without that reset the
        module is still locked, and this is its only password.
        """
        managed_id = str(managed_device_id or "")
        self._pending_fingerprint_matches.clear_device(managed_id)
        task = self._fingerprint_reverify_tasks.pop(managed_id, None)
        self._fingerprint_reconnect_runtime.pop(managed_id, None)
        if isinstance(task, asyncio.Task) and not task.done():
            task.cancel()
        self._fingerprint_hardware_locks.pop(managed_id, None)
        self._fingerprint_workflow_locks.pop(managed_id, None)
        self._fingerprint_reverify_attempts.pop(managed_id, None)
        await self.async_invalidate_credential_auth_session_for_readers(
            cleanup.get("reader_ids") or [], "fingerprint_reader_purged"
        )
        await self.async_invalidate_credential_auth_session_for_credentials(
            cleanup.get("credential_ids") or [], "fingerprint_reader_purged"
        )
        reader_ids = [
            str(value)
            for value in cleanup.get("reader_ids") or []
            if str(value)
        ]
        owner_incarnation_id = str(
            cleanup.get("owner_incarnation_id") or ""
        )
        module_binding_id = str(cleanup.get("module_binding_id") or "")
        module_generation = int(cleanup.get("module_generation") or 0)
        pending_hardware_cleanup = bool(
            cleanup.get("pending_hardware_cleanup")
        )
        for secret_ref in cleanup.get("secret_refs") or []:
            try:
                if pending_hardware_cleanup:
                    quarantine_kwargs = {
                        "secret_ref": str(secret_ref),
                        "reader_id": reader_ids[0] if reader_ids else "",
                        "managed_device_id": managed_id,
                        "owner_incarnation_id": owner_incarnation_id,
                        "module_binding_id": module_binding_id,
                        "generation": module_generation,
                        # An empty choice asks for no hardware action at all.
                        "cleanup": tuple(
                            cleanup["cleanup"]
                            if cleanup.get("cleanup") is not None
                            else ("delete_all", "reset_security")
                        ),
                    }
                    if cleanup.get("delete_slot") is not None:
                        quarantine_kwargs["delete_slot"] = int(cleanup.get("delete_slot"))
                    if cleanup.get("ha_device_id"):
                        quarantine_kwargs["ha_device_id"] = str(
                            cleanup.get("ha_device_id")
                        )
                    if cleanup.get("node_name"):
                        quarantine_kwargs["node_name"] = str(
                            cleanup.get("node_name")
                        )
                    if cleanup.get("security_method"):
                        quarantine_kwargs["security_method"] = str(
                            cleanup.get("security_method")
                        )
                    if cleanup.get("component_protocol_version") is not None:
                        quarantine_kwargs["component_protocol_version"] = int(
                            cleanup.get("component_protocol_version")
                        )
                    if cleanup.get("firmware_protocol_version") is not None:
                        quarantine_kwargs["firmware_protocol_version"] = int(
                            cleanup.get("firmware_protocol_version")
                        )
                    await self._fingerprint_vault.async_quarantine(
                        **quarantine_kwargs,
                    )
                else:
                    await self._fingerprint_vault.async_delete(str(secret_ref))
            except Exception:  # noqa: BLE001 - storage purge already committed
                _LOGGER.error(
                    "home_alarm: fingerprint vault cleanup staging failed "
                    "device=%s incarnation=%s",
                    managed_id,
                    owner_incarnation_id or "unknown",
                    exc_info=True,
                )

    async def async_process_fingerprint_cleanup_quarantine(
        self,
        managed_device_id: str,
        *,
        reconnect: bool = False,
        retired_device: dict[str, Any] | None = None,
    ) -> dict[str, int]:
        """Finish offline purge cleanup on the exact retired incarnation."""
        managed_id = str(managed_device_id or "").strip()
        if not managed_id:
            return {"attempted": 0, "completed": 0, "pending": 0}
        device = (
            dict(retired_device)
            if isinstance(retired_device, dict)
            else self.storage.find_managed_esphome_device(managed_id) or {}
        )
        owner = str(device.get("owner_incarnation_id") or "")
        records = self._fingerprint_vault.quarantined_for_owner(
            managed_device_id=managed_id,
            owner_incarnation_id=owner,
        )
        if not records:
            records = self._fingerprint_vault.quarantined_for_source(
                ha_device_id=str(device.get("ha_device_id") or "") or None,
                node_name=str(device.get("esphome_node_name") or "") or None,
            )
            records = [
                row for row in records
                if hmac.compare_digest(
                    str(row.get("owner_incarnation_id") or ""), owner
                )
            ]
        records = [row for row in records if row.get("status") != "retained"]
        if not records:
            return {"attempted": 0, "completed": 0, "pending": 0}
        attempted = 0
        completed = 0
        pending = 0
        protection_lookup = getattr(
            self.storage, "fingerprint_module_protection_for_device", None
        )
        live_reader, live_protection = (
            protection_lookup(managed_id, owner_incarnation_id=owner or None)
            if callable(protection_lookup)
            else (None, None)
        )
        live_binding = str((live_protection or {}).get("module_binding_id") or "")
        for record in records:
            attempted += 1
            secret_ref = str(record.get("secret_ref") or "")
            record_binding = str(record.get("module_binding_id") or "")
            record_owner = str(record.get("owner_incarnation_id") or owner)
            if live_binding and record_binding and not hmac.compare_digest(
                live_binding, record_binding
            ):
                pending += 1
                continue
            method = str(record.get("security_method") or "").strip().lower()
            enhanced = uses_enhanced_fingerprint_component(method)
            try:
                await self._fingerprint_vault.async_record_quarantine_attempt(
                    secret_ref=secret_ref,
                    managed_device_id=managed_id,
                    owner_incarnation_id=record_owner,
                    status="running",
                )
                secret = await self._fingerprint_vault.async_get(
                    secret_ref=secret_ref,
                    binding_id=record_binding,
                    generation=int(record.get("generation") or 0),
                )
                requested = list(record.get("cleanup") or [])
                if enhanced:
                    operation_handler = (
                        self._retired_fingerprint_hardware_operation
                        if retired_device is not None
                        else self._fingerprint_hardware_operation
                    )
                    operation_kwargs = (
                        {"security_method": method}
                        if retired_device is not None else {}
                    )
                    await operation_handler(
                        device if retired_device is not None else managed_id,
                        "verify_inventory",
                        {
                            "password": f"{secret.password:08x}",
                            "module_address": f"{secret.address:08x}",
                            "generation": str(int(record.get("generation") or 0)),
                        },
                        **operation_kwargs,
                    )
                if "delete_slot" in requested:
                    slot = int(record.get("delete_slot") or 0)
                    if retired_device is not None:
                        manager = self.hass.data.get(DOMAIN, {}).get("esphome_manager")
                        deleted = await manager.async_call_retired_fingerprint_service(
                            device, "fingerprint_delete", {"finger_id": str(slot)}
                        ) if manager else False
                    else:
                        deleted = await self._call_panel_service(
                            managed_id, "fingerprint_delete", {"finger_id": str(slot)}
                        )
                    if not deleted:
                        raise ValueError("fingerprint_cleanup_delete_slot_failed")
                if "delete_all" in requested:
                    if retired_device is not None:
                        manager = self.hass.data.get(DOMAIN, {}).get("esphome_manager")
                        deleted = await manager.async_call_retired_fingerprint_service(
                            device, "fingerprint_delete_all", {}
                        ) if manager else False
                    else:
                        deleted = await self._call_panel_service(
                            managed_id, "fingerprint_delete_all", {}
                        )
                    if not deleted:
                        raise ValueError("fingerprint_cleanup_delete_all_failed")
                if "reset_security" in requested:
                    if not enhanced:
                        await self._fingerprint_vault.async_record_quarantine_attempt(
                            secret_ref=secret_ref,
                            managed_device_id=managed_id,
                            owner_incarnation_id=record_owner,
                            status="deferred",
                            failure_reason="fingerprint_native_cleanup_requires_manual_reset",
                        )
                        pending += 1
                        continue
                    await operation_handler(
                        device if retired_device is not None else managed_id,
                        "reset_security",
                        {
                            "password": f"{secret.password:08x}",
                            "module_address": f"{secret.address:08x}",
                            "generation": str(int(record.get("generation") or 0)),
                        },
                        **operation_kwargs,
                    )
                await self._fingerprint_vault.async_complete_quarantine(
                    secret_ref=secret_ref,
                    managed_device_id=managed_id,
                    owner_incarnation_id=record_owner,
                    security_reset="reset_security" in requested,
                )
                completed += 1
            except Exception as exc:  # noqa: BLE001 - reconnect must not revive authority
                pending += 1
                _LOGGER.warning(
                    "home_alarm: fingerprint quarantine cleanup failed device=%s reconnect=%s error=%s",
                    managed_id,
                    bool(reconnect),
                    type(exc).__name__,
                )
                try:
                    await self._fingerprint_vault.async_record_quarantine_attempt(
                        secret_ref=secret_ref,
                        managed_device_id=managed_id,
                        owner_incarnation_id=str(record.get("owner_incarnation_id") or owner),
                        status="pending",
                        failure_reason=str(exc)[:80],
                    )
                except Exception:
                    _LOGGER.debug(
                        "home_alarm: fingerprint quarantine attempt persist failed",
                        exc_info=True,
                    )
        return {"attempted": attempted, "completed": completed, "pending": pending}

    async def async_retain_fingerprint_module_secret(self, reader: dict | None) -> None:
        """Keep a protected module usable before its reader is forgotten."""
        protection = (reader or {}).get("fingerprint_module_protection") or {}
        if not protection.get("secret_ref"):
            return
        source = (reader or {}).get("source_binding") or {}
        try:
            await self._fingerprint_vault.async_quarantine(
                secret_ref=str(protection["secret_ref"]),
                reader_id=str(reader.get("reader_id") or ""),
                managed_device_id=str(source.get("device_id") or ""),
                owner_incarnation_id=str(reader.get("owner_incarnation_id") or ""),
                module_binding_id=str(protection.get("module_binding_id") or ""),
                generation=int(protection.get("generation") or 0),
                cleanup=(),
                ha_device_id=str(source.get("ha_device_id") or "") or None,
                node_name=str(source.get("node_name") or "") or None,
                security_method=str(protection.get("security_method") or "") or None,
                expected_inventory=protection.get("expected_inventory"),
            )
        except FingerprintVaultError as exc:
            if str(exc) != "fingerprint_module_secret_missing":
                raise

    async def _async_reuse_retained_fingerprint_secret(
        self, managed_device_id: str, reader: dict, protection: dict | None
    ) -> bool:
        """Give a registered-again reader the kept password of its module.

        Only a password that this physical device used before is tried, and
        only the module accepting it proves that it is the same module.
        """
        protection = dict(protection or {})
        lookup = getattr(self._fingerprint_vault, "quarantined_for_module", None)
        if protection.get("last_verified_at") or not callable(lookup):
            return False
        source = reader.get("source_binding") or {}
        for record in lookup(
            managed_device_id=str(managed_device_id),
            owner_incarnation_id=str(reader.get("owner_incarnation_id") or ""),
            ha_device_id=str(source.get("ha_device_id") or "") or None,
            node_name=str(source.get("node_name") or "") or None,
        ):
            # A new registration may not know its method yet.
            method = str(
                protection.get("desired_method") or record.get("security_method") or ""
            )
            if not uses_enhanced_fingerprint_component(method):
                continue
            candidate = {
                "secret_ref": record["secret_ref"],
                "module_binding_id": record["module_binding_id"],
                "generation": record["generation"],
            }
            try:
                secret = await self._fingerprint_vault.async_get(
                    secret_ref=candidate["secret_ref"],
                    binding_id=candidate["module_binding_id"],
                    generation=candidate["generation"],
                )
                await self._fingerprint_hardware_operation(
                    managed_device_id,
                    "verify_inventory",
                    {
                        "password": f"{secret.password:08x}",
                        "module_address": f"{secret.address:08x}",
                        "generation": str(candidate["generation"]),
                        "_credential_source": "retained_vault",
                    },
                )
            except (FingerprintVaultError, ValueError):
                continue
            protection = {
                **fingerprint_release_metadata(method),
                **candidate,
                "desired_method": method,
                "enabled": True,
                "state": "verification_unavailable",
                "provisioning_state": "protected_ready",
                "address_verifier": module_address_verifier(
                    candidate["module_binding_id"], candidate["generation"], secret.address
                ),
                "expected_inventory": record.get("expected_inventory") or {},
                "failure_reason": "fingerprint_module_verification_required",
            }
            self.storage.update_fingerprint_module_protection(managed_device_id, protection)
            await self.storage.save(emit_event=False)
            await self._fingerprint_vault.async_release_quarantine(candidate["secret_ref"])
            return True
        return False

    async def async_invalidate_credential_auth_session_for_credentials(
        self,
        credential_ids: set[str] | list[str] | tuple[str, ...],
        reason: str,
    ) -> bool:
        """Invalidate only when the live session uses an affected credential."""
        affected = {str(value) for value in credential_ids if str(value)}
        async with self._credential_action_lock:
            session = self._credential_auth_session
            if not isinstance(session, dict) or str(session.get("credential_id") or "") not in affected:
                return False
            session = self._clear_credential_auth_session(
                "credential_auth_invalidated"
            )
            await self._log_credential_audit_best_effort(
                "credential_session_invalidated",
                result="failure",
                extra={
                    "credential_id": session.get("credential_id"),
                    "reader_id": session.get("reader_id"),
                    "reason": str(reason or "credential_changed"),
                },
            )
            return True

    async def async_invalidate_credential_auth_session_for_aliases(
        self,
        alias_ids: set[str] | list[str] | tuple[str, ...],
        reason: str,
    ) -> bool:
        """Invalidate only when the live session uses an affected alias."""
        affected = {str(value) for value in alias_ids if str(value)}
        async with self._credential_action_lock:
            session = self._credential_auth_session
            if not isinstance(session, dict) or str(session.get("alias_id") or "") not in affected:
                return False
            session = self._clear_credential_auth_session(
                "credential_auth_invalidated"
            )
            await self._log_credential_audit_best_effort(
                "credential_session_invalidated",
                result="failure",
                extra={
                    "credential_id": session.get("credential_id"),
                    "reader_id": session.get("reader_id"),
                    "reason": str(reason or "credential_alias_changed"),
                },
            )
            return True

    def credential_auth_session_public_payload(self) -> dict[str, Any] | None:
        session, _user, reason = self._credential_auth_session_validation()
        if reason:
            if reason != "credential_session_absent":
                self._clear_credential_auth_session("credential_auth_expired" if reason == "credential_session_expired" else "credential_auth_invalidated")
            return None
        if session.get("pin_required"):
            # Nothing is authorized yet, so controls keep asking for a PIN.
            return None
        return {
            "active": True,
            "session_id": session.get("session_id"),
            "reader_id": session.get("reader_id"),
            "user_name": session.get("user_name"),
            "reader_name": session.get("reader_name"),
            "allowed_actions": list(session.get("allowed_actions") or []),
            "grant_scope": session.get("grant_scope") or "linked_control_surface",
            "expires_at": session.get("expires_at"),
        }

    @staticmethod
    def _credential_session_scope_matches(
        session: dict[str, Any], context: dict[str, Any]
    ) -> bool:
        scope = str(session.get("grant_scope") or "linked_control_surface")
        if scope == "any_rubise_control_surface":
            return True
        candidate_ids = {
            str(value).strip()
            for value in (
                context.get("control_surface_id"),
                context.get("source_device_id"),
                context.get("managed_device_id"),
                context.get("reader_id"),
            )
            if str(value or "").strip()
        }
        configured_ids = {
            str(value).strip()
            for value in (session.get("control_surface_ids") or [])
            if str(value or "").strip()
        }
        return bool(candidate_ids & configured_ids)

    async def claim_credential_auth_session(
        self,
        action: str,
        source_context: dict[str, Any] | None = None,
    ) -> dict[str, Any]:
        """Atomically claim the one-shot login for an eligible interactive action."""
        context = source_context if isinstance(source_context, dict) else {}
        if not context.get("credential_interactive", False):
            return {"status": "absent", "reason": "credential_source_not_interactive"}
        async with self._credential_action_lock:
            session, user, reason = self._credential_auth_session_validation()
            if reason == "credential_session_absent":
                return {"status": "absent", "reason": reason}
            if session.get("pin_required"):
                if reason:
                    self._clear_credential_auth_session("credential_auth_invalidated")
                    return {"status": "absent", "reason": reason}
                if not self._credential_session_scope_matches(session, context):
                    return {"status": "absent", "reason": "credential_control_surface_not_allowed"}
                return {
                    "status": "pin_required",
                    "reason": "missing_code",
                    "session_id": session.get("session_id"),
                    "reader_id": session.get("reader_id"),
                    "reader_name": session.get("reader_name"),
                }
            consumed = self._clear_credential_auth_session("credential_auth_consumed")
            action = str(action or "").strip()
            if reason:
                status = "denied"
            elif not self._credential_session_scope_matches(session, context):
                reason = "credential_control_surface_not_allowed"
                status = "denied"
            elif action not in (session.get("allowed_actions") or []):
                reason = "credential_action_not_allowed"
                status = "denied"
            else:
                permission = _required_permission_for_action(action)
                if permission and not user_can(user, permission):
                    reason = "credential_permission_denied"
                    status = "denied"
                else:
                    status = "accepted"
                    reason = None
            await self._log_credential_audit_best_effort(
                "credential_session_consumed" if status == "accepted" else "credential_session_denied",
                result="success" if status == "accepted" else "failure",
                extra={
                    "credential_id": (consumed or {}).get("credential_id"),
                    "reader_id": (consumed or {}).get("reader_id"),
                    "user_id": (user or {}).get("id"),
                    "user_name": (user or {}).get("name"),
                    "action": action,
                    "reason": reason,
                },
            )
            if status != "accepted":
                return {"status": status, "reason": reason}
            return {
                "status": "accepted",
                "reason": None,
                "session_id": session.get("session_id"),
                "reader_id": session.get("reader_id"),
                "reader_name": session.get("reader_name"),
                "user": user,
            }

    async def async_confirm_credential_session_pin(
        self, session_id: str, *, user: dict, action: str
    ) -> dict[str, Any]:
        """Match a verified PIN with the scan that is waiting for it.

        The scan is used up either way. ``linked`` says whether the PIN
        completed it; a scan that no longer applies leaves an ordinary PIN.
        """
        async with self._credential_action_lock:
            session, _owner, reason = self._credential_auth_session_validation()
            if not session or session.get("session_id") != session_id:
                return {"linked": False, "reason": None}
            self._clear_credential_auth_session("credential_auth_consumed")
            if not reason and str(user.get("id") or "") != str(session.get("user_id") or ""):
                denied = "credential_pin_mismatch"
            else:
                denied = None
            linked = (
                not reason and not denied
                and str(action or "").strip() in (session.get("allowed_actions") or [])
            )
            await self._log_credential_audit_best_effort(
                "credential_session_consumed" if linked else "credential_session_denied",
                result="success" if linked else "failure",
                extra={
                    "credential_id": session.get("credential_id"),
                    "reader_id": session.get("reader_id"),
                    "user_id": session.get("user_id"),
                    "user_name": session.get("user_name"),
                    "action": action,
                    "reason": denied or reason or (None if linked else "credential_action_not_allowed"),
                },
            )
            return {"linked": linked, "reason": denied}

    def consume_credential_auth_session(self, action: str) -> dict[str, Any] | None:
        """Compatibility helper for old callers; new actions use the async claim."""
        session, user, reason = self._credential_auth_session_validation()
        if reason or not isinstance(session, dict) or session.get("pin_required"):
            return None
        action = str(action or "").strip()
        if action not in (session.get("allowed_actions") or []):
            return None
        self._clear_credential_auth_session("credential_auth_consumed")
        return {**session, "user": user}

    def credential_auth_session_allows(self, action: str) -> bool:
        """Return whether the active session can authorize an action without consuming it."""
        public = self.credential_auth_session_public_payload()
        return bool(public and str(action or "").strip() in (public.get("allowed_actions") or []))

    def credential_auth_session_user_for_action(self, action: str) -> dict[str, Any] | None:
        """Resolve the session user for adapter preflight without consuming approval."""
        if not self.credential_auth_session_allows(action):
            return None
        session = self._credential_auth_session
        if not isinstance(session, dict):
            return None
        user = self.storage.find_user_by_id(session.get("user_id"))
        if not user or not user.get("enabled", True):
            return None
        return user

    async def _expire_credential_auth_session(self, session_id: str, delay_seconds: int) -> None:
        try:
            await asyncio.sleep(max(1, int(delay_seconds)))
        except asyncio.CancelledError:
            return
        session = self._credential_auth_session
        if not isinstance(session, dict) or session.get("session_id") != session_id:
            return
        expired = self._clear_credential_auth_session("credential_auth_expired")
        if expired:
            await self._log_credential_audit_best_effort(
                "credential_session_expired",
                result="failure",
                extra={
                    "credential_id": expired.get("credential_id"),
                    "reader_id": expired.get("reader_id"),
                    "user_id": expired.get("user_id"),
                },
            )

    def _notify_alarm_entity_auth_changed(self) -> None:
        alarm_entity = self.hass.data.get(DOMAIN, {}).get("alarm_entity") if hasattr(self.hass, "data") else None
        if alarm_entity and hasattr(alarm_entity, "async_write_ha_state"):
            alarm_entity.async_write_ha_state()

    def credential_feedback_public_payload(self) -> dict[str, Any] | None:
        """Return a short-lived, non-authorizing credential result for card UI."""
        feedback = self._credential_feedback
        if not isinstance(feedback, dict):
            return None
        raw_expires = feedback.get("expires_at")
        expires_at = parse_utc_timestamp(raw_expires)
        if not expires_at or expires_at <= utcnow():
            self._credential_feedback = None
            return None
        return dict(feedback)

    def _publish_credential_feedback(
        self,
        *,
        user: dict,
        reader_name: str | None,
        requested_action: str,
    ) -> None:
        now = utcnow().replace(microsecond=0)
        feedback = {
            "feedback_id": f"credential_feedback_{uuid4().hex[:12]}",
            "user_name": user.get("name"),
            "reader_name": str(reader_name or "").strip() or None,
            "requested_action": requested_action,
            "result": "accepted",
            "created_at": now.isoformat(timespec="seconds"),
            "expires_at": (now + timedelta(seconds=6)).isoformat(timespec="seconds"),
        }
        self._credential_feedback = feedback
        self.hass.bus.async_fire("home_alarm_card_update", {
            "reason": "credential_action_accepted",
            "credential_feedback": dict(feedback),
            "ts": feedback["created_at"],
        })

    def _reader_primary_format(self, reader: dict) -> str:
        capabilities = reader.get("capabilities") if isinstance(reader.get("capabilities"), dict) else {}
        formats = capabilities.get("accepted_formats") if isinstance(capabilities.get("accepted_formats"), list) else []
        return str((formats or ["mqtt_uid"])[0] or "mqtt_uid")

    def _json_path_value(self, payload: Any, path: str) -> str:
        current = payload
        for part in str(path or "").split("."):
            key = part.strip()
            if not key:
                continue
            if isinstance(current, dict):
                current = current.get(key)
            else:
                return ""
        if current is None:
            return ""
        if isinstance(current, bool):
            return "true" if current else "false"
        return str(current).strip()

    def _allow_credential_scan(
        self,
        reader: dict,
        alias_kind: str,
        alias_format: str,
        value: str,
        normalization: str,
        event_id: Any = None,
    ) -> bool:
        try:
            cooldown = int(reader.get("scan_cooldown_seconds", 2))
        except (TypeError, ValueError):
            cooldown = 2
        if cooldown <= 0:
            return True
        value_hash = self.storage.credential_value_hash(alias_kind, alias_format, value, normalization)
        reader_id = str(reader.get("reader_id") or "unknown")
        keys = [f"{reader_id}::value::{value_hash}"]
        if event_id:
            keys.append(f"{reader_id}::event::{str(event_id)[:128]}")
        now = utcnow()
        if any((self._credential_scan_cooldowns.get(key) or now) > now for key in keys):
            return False
        stale = [entry_key for entry_key, expires_at in self._credential_scan_cooldowns.items() if expires_at <= now]
        for entry_key in stale:
            self._credential_scan_cooldowns.pop(entry_key, None)
        while len(self._credential_scan_cooldowns) + len(keys) > MAX_CREDENTIAL_RATE_LIMIT_KEYS:
            self._credential_scan_cooldowns.pop(next(iter(self._credential_scan_cooldowns)), None)
        expires_at = now + timedelta(seconds=cooldown)
        for key in keys:
            self._credential_scan_cooldowns[key] = expires_at
        return True

    async def _announce_credential_pin_required(
        self,
        session: dict[str, Any],
        *,
        identity: dict,
        alias: dict | None,
        requested_action: str,
        pending_action_id: str,
        sequence_id: str,
    ) -> None:
        """Tell the reader, a waiting keypad and automations that a PIN is next."""
        source_device_id = str(session.get("source_device_id") or "")
        payload = {
            "credential_type": session["credential_type"],
            "credential_id": identity.get("credential_id"),
            "credential_label": identity.get("label"),
            "alias_id": (alias or {}).get("alias_id"),
            "masked_value": (alias or {}).get("masked_value"),
            "reader_id": session.get("reader_id"),
            "reader_name": session.get("reader_name"),
            "source_device_id": source_device_id,
            "user_id": session.get("user_id"),
            "requested_action": requested_action or None,
            "pending_action_id": pending_action_id or None,
            "source": session.get("source_type"),
            "requires_pin": True,
            "expires_at": session["expires_at"],
            "ts": utcnow().isoformat(timespec="seconds"),
        }
        await self._log_credential_audit_best_effort(
            "credential_pin_required", extra=payload
        )
        self.hass.bus.async_fire("home_alarm_credential_pin_required", payload)
        await self._send_reader_feedback(
            {"source_device_id": source_device_id, "event_id": sequence_id},
            result="pin_required",
            reason="credential_then_pin",
            message="Credential accepted. Enter PIN.",
            remaining_seconds=CREDENTIAL_PIN_SESSION_SECONDS,
            action=requested_action or "credential_authentication",
        )
        if requested_action and pending_action_id:
            await self._send_keypad_action_result(
                source_device_id,
                result="pin_required",
                action=requested_action,
                reason="credential_then_pin",
                message="Credential accepted. Enter PIN.",
                request_id=pending_action_id,
            )

    async def _send_keypad_action_result(self, managed_device_id: Any, **result) -> bool:
        """Answer a keypad that is waiting on a chosen action.

        Dedicated readers get the same outcome through reader feedback.
        """
        device = self.storage.find_managed_esphome_device(str(managed_device_id or ""))
        if not device or device.get("role") == "credential_reader":
            return False
        return await self._send_command_result(str(managed_device_id), **result)

    async def _audit_identity_scan(
        self,
        *,
        action: str,
        result: str = "success",
        reason: str | None = None,
        reader: dict | None,
        source_type: str,
        alias_kind: str,
        alias_format: str,
        masked_value: str,
        source_device_id: Any = None,
        user: dict | None = None,
        identity: dict | None = None,
        alias: dict | None = None,
        credential_type: str = "tag_identity",
    ) -> None:
        payload = {
            "credential_type": credential_type,
            "credential_id": identity.get("credential_id") if identity else None,
            "credential_label": identity.get("label") if identity else None,
            "alias_id": alias.get("alias_id") if alias else None,
            "alias_kind": alias_kind,
            "alias_format": alias_format,
            "masked_value": alias.get("masked_value") if alias else masked_value,
            "reader_id": reader.get("reader_id") if reader else None,
            "reader_name": reader.get("name") if reader else None,
            "source_type": source_type,
            "source_device_id": source_device_id,
            "user_id": user.get("id") if user else None,
            "user_name": user.get("name") if user else None,
            "reason": reason,
            "ts": utcnow().isoformat(timespec="seconds"),
        }
        self.storage.log_credential_scan({"action": action, "result": result, **payload})
        await self._log_credential_audit_best_effort(
            action, result=result, extra=payload
        )

    async def _handle_keypad_intent(self, event) -> None:
        if self._tearing_down:
            return
        if getattr(getattr(event, "context", None), "user_id", None):
            _LOGGER.warning("home_alarm: rejected user-originated private keypad intent event")
            return
        data = dict(event.data or {})
        payload = data.get("payload") if isinstance(data.get("payload"), dict) else {}
        intent = str(payload.get("intent") or "").strip()
        if not intent:
            return

        if intent == "rfid_tag":
            managed_id = str(data.get("managed_id") or "")
            normalized_uid = normalize_nfc_uid(payload.get("tag_uid"))
            payload = {
                **payload,
                "tag_uid": normalized_uid,
                "uid_byte_length": len(normalized_uid) // 2 if normalized_uid else 0,
            }
            reader = await self.async_ensure_esphome_reader(
                managed_id,
                esphome_node_name=data.get("esphome_node_name"),
                credential_inputs=(
                    (
                        {"pn532", "pn532_ndef_v2"}
                        if int(payload.get("scan_contract_version") or 1) >= 2
                        and str(payload.get("reader_type") or "").strip().lower() == "pn532"
                        else {str(payload.get("reader_type") or "").strip().lower()}
                    )
                    if str(payload.get("reader_type") or "").strip().lower() in {"rc522", "pn532"}
                    else None
                ),
            )
            presentation = {
                "reader": reader,
                "reader_id": reader.get("reader_id") if reader else None,
                "source_type": "esphome",
                "alias_kind": "hardware_uid",
                "alias_format": "rfid_uid",
                "normalization": (reader.get("source_binding") or {}).get("normalization") if reader else "upper_hex",
                "value": normalized_uid,
                "masked_value": self._masked_uid(normalized_uid),
                "uid_byte_length": len(normalized_uid) // 2,
                "reader_channel": str(payload.get("reader_type") or "").strip().lower(),
                "scan_contract_version": payload.get("scan_contract_version") or 1,
                "scan_nonce": str(payload.get("scan_nonce") or "")[:128],
                "tag_technology": str(payload.get("tag_technology") or "")[:64],
                "ndef_status": payload.get("ndef_status"),
                "ndef_hex": payload.get("ndef_hex"),
                "ndef_record_count": payload.get("ndef_record_count"),
                "ha_tag_uuid": payload.get("ha_tag_uuid"),
                "source_device_id": managed_id,
                "event_id": str(payload.get("event_id") or "")[:128],
                "requested_action": payload.get("requested_action"),
                "pending_action_id": payload.get("pending_action_id"),
                "expires_at": payload.get("expires_at"),
                "source": "esphome_rfid",
                "allow_legacy_fallback": True,
            }
            if not normalized_uid:
                if await self._observe_scan_test(presentation, reason="invalid_uid"):
                    return
                await self.async_invalidate_credential_auth_session("invalid_rfid_uid")
                await self._audit_unknown_rfid(data, payload, reason="invalid_uid", public_event=False)
                return
            if await self._handle_rfid_enrollment(data, payload):
                return
            if not reader:
                # No reader record (removed, repurposed or never registered):
                # reader trust, role and composite checks cannot run, so deny
                # rather than matching the tag by UID alone.
                await self.async_invalidate_credential_auth_session("reader_not_registered")
                await self._audit_unknown_rfid(data, payload, reason="reader_not_registered", public_event=False)
                return
            if await self.async_process_credential_presentation(presentation):
                return
            await self.async_invalidate_credential_auth_session("unknown_uid")
            await self._audit_unknown_rfid(data, payload, reason="unknown_uid", public_event=True)
            return

        if intent in {"fingerprint_matched", "fingerprint_unmatched", "fingerprint_invalid"}:
            if intent == "fingerprint_matched":
                await self._handle_fingerprint_auth(data, payload)
            else:
                await self._handle_unknown_fingerprint(data, payload, reason=intent)
            return

        if intent == "fingerprint_enrollment_scan":
            await self._handle_fingerprint_enrollment_progress(data, payload)
            return
        if intent == "fingerprint_enrollment_done":
            await self._handle_fingerprint_enrollment_done(data, payload)
            return
        if intent == "fingerprint_enrollment_failed":
            await self._handle_fingerprint_enrollment_failed(
                data,
                payload,
                reason=self._fingerprint_enrollment_failure_reason(payload),
            )
            return
        if intent == "fingerprint_enrollment_cancelled":
            await self._handle_fingerprint_enrollment_failed(data, payload, reason="device_cancelled", cancelled=True)
            return

    async def _handle_rfid_enrollment(self, event_data: dict[str, Any], payload: dict[str, Any]) -> bool:
        """Use a scan for the running RFID enrollment. False: handle it normally."""
        # As for tags: an ordinary scan must not wait for the enrollment lock.
        runtime = self.storage.get_credential_runtime()
        if not runtime.get("active") or runtime.get("type") != "rfid":
            return False
        return await self._async_handle_rfid_enrollment(event_data, payload)

    @_serialized_enrollment_mutation
    async def _async_handle_rfid_enrollment(
        self, event_data: dict[str, Any], payload: dict[str, Any]
    ) -> bool:
        runtime = self.storage.get_credential_runtime()
        if not runtime.get("active") or runtime.get("type") != "rfid":
            return False

        managed_device_id = str(event_data.get("managed_id") or "")
        expected_device = str(runtime.get("managed_device_id") or "")
        if managed_device_id != expected_device:
            await self._log_credential_audit_best_effort(
                "credential_enrollment_wrong_device",
                result="failure",
                extra={
                    "credential_type": "rfid",
                    "managed_device_id": managed_device_id,
                    "expected_managed_device_id": expected_device,
                    "tag_uid_masked": self._masked_uid(payload.get("tag_uid")),
                },
            )
            return False

        tag_uid = payload.get("tag_uid")
        user = self.storage.find_user_by_id(runtime.get("user_id"))
        if not user:
            await self.async_cancel_enrollment(cancelled_by="system", reason="user_missing")
            return True

        snapshot_roots = ("users", "security_runtime")
        data_snapshot = _snapshot_storage_roots(self.storage, snapshot_roots)
        try:
            credential = self.storage.add_rfid_credential(
                user,
                str(tag_uid or ""),
                label=runtime.get("label") or "RFID tag",
            )
        except ValueError as exc:
            await self._log_credential_audit_best_effort(
                "credential_enrollment_duplicate",
                result="failure",
                extra={
                    "credential_type": "rfid",
                    "user_id": user.get("id"),
                    "user_name": user.get("name"),
                    "managed_device_id": managed_device_id,
                    "esphome_node_name": event_data.get("esphome_node_name"),
                    "tag_uid_masked": self._masked_uid(tag_uid),
                    "reason": str(exc),
                },
            )
            await self._call_panel_service(
                managed_device_id,
                "credential_enrollment_update",
                {
                    "status": "duplicate",
                    "credential_type": "rfid",
                    "target_user": user.get("name") or "",
                    "finger_id": "0",
                    "remaining_seconds": self._remaining_enrollment_seconds(runtime),
                },
            )
            self.hass.bus.async_fire(
                "home_alarm_credential_enrollment_failed",
                {
                    **self._credential_event_payload(runtime=runtime, managed_device=self.storage.find_managed_esphome_device(managed_device_id), requested_action=None, pending_action_id=None, source="rfid"),
                    "credential_type": "rfid",
                    "reason": "duplicate",
                    "tag_uid_masked": self._masked_uid(tag_uid),
                    "ts": utcnow().isoformat(timespec="seconds"),
                },
            )
            return True

        payload_out = {
            **self._credential_event_payload(runtime=runtime, managed_device=self.storage.find_managed_esphome_device(managed_device_id), requested_action=None, pending_action_id=None, source="rfid"),
            "credential_type": "rfid",
            "tag_uid_masked": credential.get("uid_masked"),
            "ts": utcnow().isoformat(timespec="seconds"),
        }
        self.storage.clear_credential_enrollment()
        try:
            await self.storage.save(
                emit_config_changed=True,
                changed_domains={"users", "credentials"},
                change_source="rfid_credential_enrollment",
            )
        except BaseException:
            _restore_storage_roots(self.storage, data_snapshot, snapshot_roots)
            _LOGGER.exception("home_alarm: RFID enrollment commit failed")
            raise
        self._refresh_enrollment_timeout_task()
        await self._call_panel_service(
            managed_device_id,
            "credential_enrollment_update",
            {
                "status": "done",
                "credential_type": "rfid",
                "target_user": user.get("name") or "",
                "finger_id": 0,
                "remaining_seconds": 0,
            },
        )
        self.hass.bus.async_fire("home_alarm_credential_enrollment_completed", payload_out)
        await self._log_credential_audit_best_effort(
            "credential_enrollment_completed",
            extra={
                "credential_type": "rfid",
                "user_id": user.get("id"),
                "user_name": user.get("name"),
                "managed_device_id": managed_device_id,
                "esphome_node_name": event_data.get("esphome_node_name"),
                "tag_uid_masked": credential.get("uid_masked"),
            },
        )
        return True

    @_serialized_enrollment_mutation
    async def _handle_fingerprint_enrollment_progress(
        self, event_data: dict[str, Any], payload: dict[str, Any]
    ) -> None:
        """Persist an accepted fingerprint capture for the open dialog."""
        runtime = self.storage.get_credential_runtime()
        if not runtime.get("active") or runtime.get("type") != "fingerprint":
            return
        managed_device_id = str(event_data.get("managed_id") or "")
        if managed_device_id != str(runtime.get("managed_device_id") or ""):
            return
        if not self._fingerprint_enrollment_event_matches(runtime, payload):
            await self._audit_ignored_fingerprint_enrollment_event(
                event_data, payload, "enrollment_id_mismatch"
            )
            return
        try:
            scan_count = int(payload.get("scan") or payload.get("scan_num") or 0)
        except (TypeError, ValueError):
            scan_count = 0
        total = max(1, int(runtime.get("num_scans") or 2))
        scan_count = min(total, max(int(runtime.get("scan_count") or 0), scan_count))
        if scan_count <= 0:
            return
        snapshot_roots = ("security_runtime", "credential_identity")
        data_snapshot = _snapshot_storage_roots(self.storage, snapshot_roots)
        runtime.update({
            "state": "finalizing" if scan_count >= total else "capturing",
            "scan_count": scan_count,
            "last_error": None,
        })
        self.storage.update_credential_identity_enrollment(runtime)
        try:
            await self.storage.save()
        except BaseException:
            _restore_storage_roots(self.storage, data_snapshot, snapshot_roots
            )
            raise
        self._remember_fingerprint_enrollment_snapshot(runtime)
        self.hass.bus.async_fire(
            "home_alarm_credential_enrollment_scan_captured",
            {
                **self._credential_event_payload(
                    runtime=runtime,
                    managed_device=self.storage.find_managed_esphome_device(managed_device_id),
                    requested_action=None,
                    pending_action_id=None,
                    source="fingerprint",
                ),
                "credential_type": "fingerprint",
                "finger_id": str(int(runtime.get("finger_id") or 0)),
                "scan_count": scan_count,
                "num_scans": total,
            },
        )

    async def _persist_fingerprint_enrollment_rejection(self) -> None:
        """Persist a failed protected enrollment without creating a binding."""
        await self.storage.save(
            emit_config_changed=True,
            changed_domains={"credentials", "esphome"},
            change_source="fingerprint_credential_enrollment_rejected",
        )

    @_serialized_enrollment_mutation
    async def _handle_fingerprint_enrollment_done(self, event_data: dict[str, Any], payload: dict[str, Any]) -> None:
        runtime = self.storage.get_credential_runtime()
        if not runtime.get("active") or runtime.get("type") != "fingerprint":
            return

        managed_device_id = str(event_data.get("managed_id") or "")
        expected_device = str(runtime.get("managed_device_id") or "")
        if managed_device_id != expected_device:
            return
        if not self._fingerprint_enrollment_event_matches(runtime, payload):
            await self._audit_ignored_fingerprint_enrollment_event(
                event_data, payload, "enrollment_id_mismatch"
            )
            return

        if runtime.get("state") != "finalizing":
            runtime.update({
                "state": "finalizing",
                "scan_count": int(runtime.get("num_scans") or 2),
                "last_error": None,
            })
            self.storage.update_credential_identity_enrollment(runtime)
            self._remember_fingerprint_enrollment_snapshot(runtime)

        raw_finger_id = (
            payload.get("finger_id")
            if payload.get("finger_id") is not None
            else runtime.get("finger_id")
        )
        try:
            finger_id = int(raw_finger_id)
        except (TypeError, ValueError):
            finger_id = -1
        if finger_id < 0:
            await self._handle_fingerprint_enrollment_failed(event_data, payload, reason="invalid_finger_id")
            return

        user = self.storage.find_user_by_id(runtime.get("user_id"))
        if not user:
            await self.async_cancel_enrollment(cancelled_by="system", reason="user_missing")
            return

        snapshot_roots = ("users", "security_runtime", "credential_identity")
        data_snapshot = _snapshot_storage_roots(self.storage, snapshot_roots)
        try:
            # The sensor has already stored the template when it reports
            # enrollment completion. Verify that this exact, expected slot
            # transition occurred before making the credential durable. The
            # protection inventory and credential then commit together.
            await self._async_adopt_managed_fingerprint_inventory_change(
                managed_device_id,
                added_slot=finger_id,
                persist=False,
            )
        except (FingerprintVaultError, KeyError, TypeError, ValueError) as exc:
            failed_payload = {
                **self._credential_event_payload(runtime=runtime, managed_device=self.storage.find_managed_esphome_device(managed_device_id), requested_action=None, pending_action_id=None, source="fingerprint"),
                "credential_type": "fingerprint",
                "finger_id": finger_id,
                "reason": str(exc)[:80],
                "ts": utcnow().isoformat(timespec="seconds"),
            }
            # It is over: a new enrollment may start right away.
            runtime.update({
                "active": False,
                "state": "failed",
                "last_error": str(exc)[:80],
                "completed_at": utcnow().isoformat(timespec="seconds"),
            })
            self.storage.update_credential_identity_enrollment(runtime)
            await self._persist_fingerprint_enrollment_rejection()
            self._refresh_enrollment_timeout_task()
            self._remember_fingerprint_enrollment_snapshot(runtime)
            self.hass.bus.async_fire("home_alarm_credential_enrollment_failed", failed_payload)
            self.schedule_pending_fingerprint_slots(managed_device_id)
            await self._call_panel_service(
                managed_device_id,
                "credential_enrollment_update",
                {
                    "status": "failed",
                    "credential_type": "fingerprint",
                    "target_user": user.get("name") or "",
                    "finger_id": finger_id,
                    "remaining_seconds": 0,
                },
            )
            await self._log_credential_audit_best_effort(
                "credential_enrollment_inventory_rejected",
                result="failure",
                extra={
                    "credential_type": "fingerprint",
                    "user_id": user.get("id"),
                    "managed_device_id": managed_device_id,
                    "failure_code": str(exc)[:80],
                },
            )
            return
        try:
            credential = self.storage.add_fingerprint_credential(
                user,
                managed_device_id,
                finger_id,
                label=runtime.get("label") or f"Finger {finger_id}",
                module_binding_id=runtime.get("module_binding_id"),
                module_generation=int(runtime.get("module_generation") or 0),
                owner_incarnation_id=runtime.get("owner_incarnation_id"),
                physical_delete_supported=bool(
                    runtime.get("fingerprint_delete_supported")
                ),
                enrollment_component_version=runtime.get(
                    "fingerprint_component_version"
                ),
                enrollment_protocol_version=int(
                    runtime.get("fingerprint_protocol_version") or 0
                ),
            )
        except ValueError as exc:
            await self._handle_fingerprint_enrollment_failed(event_data, payload, reason=str(exc))
            return

        payload_out = {
            **self._credential_event_payload(runtime=runtime, managed_device=self.storage.find_managed_esphome_device(managed_device_id), requested_action=None, pending_action_id=None, source="fingerprint"),
            "credential_type": "fingerprint",
            "finger_id": finger_id,
            "ts": utcnow().isoformat(timespec="seconds"),
        }
        runtime.update({
            "active": False,
            "state": "completed",
            "finger_id": finger_id,
            "scan_count": int(runtime.get("num_scans") or runtime.get("scan_count") or 2),
            "completed_at": utcnow().isoformat(timespec="seconds"),
            "last_error": None,
        })
        self.storage.update_credential_identity_enrollment(runtime)
        try:
            await self.storage.save(
                emit_config_changed=True,
                changed_domains={"users", "credentials"},
                change_source="fingerprint_credential_enrollment",
            )
        except BaseException:
            _restore_storage_roots(self.storage, data_snapshot, snapshot_roots)
            _LOGGER.exception("home_alarm: fingerprint enrollment commit failed")
            raise
        self._refresh_enrollment_timeout_task()
        self._remember_fingerprint_enrollment_snapshot(runtime)
        await self._call_panel_service(
            managed_device_id,
            "credential_enrollment_update",
            {
                "status": "done",
                "credential_type": "fingerprint",
                "target_user": user.get("name") or "",
                "finger_id": finger_id,
                "remaining_seconds": 0,
            },
        )
        self.hass.bus.async_fire("home_alarm_credential_enrollment_completed", payload_out)
        await self._log_credential_audit_best_effort(
            "credential_enrollment_completed",
            extra={
                "credential_type": "fingerprint",
                "user_id": user.get("id"),
                "user_name": user.get("name"),
                "managed_device_id": managed_device_id,
                "esphome_node_name": event_data.get("esphome_node_name"),
                "finger_id": credential.get("finger_id"),
            },
        )

    @_serialized_enrollment_mutation
    async def _handle_fingerprint_enrollment_failed(
        self,
        event_data: dict[str, Any],
        payload: dict[str, Any],
        *,
        reason: str,
        cancelled: bool = False,
    ) -> None:
        runtime = self.storage.get_credential_runtime()
        if not runtime.get("active") or runtime.get("type") != "fingerprint":
            return
        managed_device_id = str(event_data.get("managed_id") or "")
        expected_device = str(runtime.get("managed_device_id") or "")
        if managed_device_id != expected_device:
            return
        if not self._fingerprint_enrollment_event_matches(runtime, payload):
            await self._audit_ignored_fingerprint_enrollment_event(
                event_data, payload, "enrollment_id_mismatch"
            )
            return
        await self._async_end_fingerprint_enrollment(
            runtime,
            finger_id=int(runtime.get("finger_id") or 0),
            esphome_node_name=event_data.get("esphome_node_name"),
            reason=reason,
            cancelled=cancelled,
        )

    async def _async_end_fingerprint_enrollment(
        self,
        runtime: dict[str, Any],
        *,
        finger_id: int,
        esphome_node_name: str | None,
        reason: str,
        cancelled: bool = False,
    ) -> None:
        """End the running enrollment without a credential. Needs the lock."""
        managed_device_id = str(runtime.get("managed_device_id") or "")
        event_name = "home_alarm_credential_enrollment_cancelled" if cancelled else "home_alarm_credential_enrollment_failed"
        payload_out = {
            **self._credential_event_payload(runtime=runtime, managed_device=self.storage.find_managed_esphome_device(managed_device_id), requested_action=None, pending_action_id=None, source="fingerprint"),
            "credential_type": "fingerprint",
            "finger_id": finger_id,
            "reason": reason,
            "ts": utcnow().isoformat(timespec="seconds"),
        }
        snapshot_roots = ("security_runtime", "credential_identity")
        data_snapshot = _snapshot_storage_roots(self.storage, snapshot_roots)
        try:
            runtime.update({
                "active": False,
                "state": "cancelled" if cancelled else "failed",
                "last_error": reason,
                "completed_at": utcnow().isoformat(timespec="seconds"),
            })
            self.storage.update_credential_identity_enrollment(runtime)
            await self.storage.save()
        except BaseException:
            _restore_storage_roots(self.storage, data_snapshot, snapshot_roots
            )
            raise
        self._refresh_enrollment_timeout_task()
        self._remember_fingerprint_enrollment_snapshot(runtime)
        self.schedule_pending_fingerprint_slots(managed_device_id)
        self.hass.bus.async_fire(event_name, payload_out)
        await self._log_credential_audit_best_effort(
            "credential_enrollment_cancelled" if cancelled else "credential_enrollment_failed",
            result="failure" if not cancelled else "success",
            extra={
                "credential_type": "fingerprint",
                "managed_device_id": managed_device_id,
                "esphome_node_name": esphome_node_name,
                "finger_id": finger_id,
                "reason": reason,
            },
        )

    async def _handle_fingerprint_auth(self, event_data: dict[str, Any], payload: dict[str, Any]) -> None:
        requested_action = str(payload.get("requested_action") or "").strip()
        pending_action_id = str(payload.get("pending_action_id") or "").strip()
        source = str(payload.get("source") or "fingerprint").strip() or "fingerprint"
        try:
            finger_id = int(payload.get("finger_id"))
        except (TypeError, ValueError):
            finger_id = -1
        managed_device_id = str(event_data.get("managed_id") or "")
        reader = await self.async_ensure_esphome_reader(
            managed_device_id,
            esphome_node_name=event_data.get("esphome_node_name"),
            credential_inputs={"fingerprint"},
            allow_create=False,
        )
        if not reader or not self._allow_credential_scan(
            reader,
            "fingerprint_template",
            "fingerprint_template",
            str(finger_id),
            "raw",
            payload.get("event_id") or payload.get("sequence_id"),
        ):
            return
        runtime = self.storage.get_credential_runtime()
        if (
            runtime.get("active")
            and runtime.get("type") == "fingerprint"
            and runtime.get("template_policy") == "adopt"
            and runtime.get("state") == "waiting_for_adopt_match"
            and str(runtime.get("managed_device_id") or "") == managed_device_id
            and finger_id >= 0
        ):
            owner = str(runtime.get("owner_incarnation_id") or "")
            if self._fingerprint_slot_owner(managed_device_id, finger_id, owner)[0]:
                enrollment_id = runtime.get("enrollment_id")
                async with self._enrollment_mutation_lock:
                    runtime = self.storage.get_credential_runtime()
                    if (
                        not runtime.get("active")
                        or runtime.get("enrollment_id") != enrollment_id
                    ):
                        return
                    await self._async_end_fingerprint_enrollment(
                        runtime,
                        finger_id=finger_id,
                        esphome_node_name=event_data.get("esphome_node_name"),
                        reason="fingerprint_slot_owned",
                    )
                await self._call_panel_service(
                    managed_device_id,
                    "credential_enrollment_update",
                    {
                        "status": "failed",
                        "credential_type": "fingerprint",
                        "target_user": "",
                        "finger_id": str(finger_id),
                        "remaining_seconds": 0,
                    },
                )
                return
            runtime["finger_id"] = finger_id
            runtime["matched_slot"] = finger_id
            runtime["state"] = "waiting_for_adopt_assignment"
            self.storage.update_credential_identity_enrollment(runtime)
            await self.storage.save(emit_event=False)
            self.hass.bus.async_fire(
                "home_alarm_credential_enrollment_progress",
                {
                    **self._credential_event_payload(
                        runtime=runtime,
                        managed_device=self.storage.find_managed_esphome_device(managed_device_id),
                        requested_action=None,
                        pending_action_id=None,
                        source="fingerprint",
                    ),
                    "credential_type": "fingerprint",
                    "finger_id": str(finger_id),
                    "scan_count": 1,
                    "state": "waiting_for_adopt_assignment",
                },
            )
            return
        protection = reader.get("fingerprint_module_protection")
        managed_device = (
            self.storage.find_managed_esphome_device(managed_device_id) or {}
        )
        owner_incarnation_id = str(
            managed_device.get("owner_incarnation_id") or ""
        )
        module_binding_id = None
        module_generation = 0
        security_method = str(
            (protection or {}).get("security_method") or ""
        )
        if (
            isinstance(protection, dict)
            and protection.get("enabled", True)
            and security_method == "native_two_flash"
            and protection.get("state") != "native_stage2_ready"
        ):
            await self.async_invalidate_credential_auth_session(
                "fingerprint_native_stage_two_required"
            )
            await self._audit_unknown_fingerprint(
                event_data,
                payload,
                reason="fingerprint_native_stage_two_required",
                public_event=bool(requested_action and pending_action_id),
            )
            return
        if (
            isinstance(protection, dict)
            and protection.get("enabled", True)
            and uses_enhanced_fingerprint_component(security_method)
        ):
            if protection.get("state") != "protected_verified":
                await self.async_invalidate_credential_auth_session(
                    "fingerprint_module_not_verified"
                )
                await self._audit_unknown_fingerprint(
                    event_data, payload,
                    reason=str(protection.get("state") or "fingerprint_module_not_verified"),
                    public_event=bool(requested_action and pending_action_id),
                )
                return
            module_binding_id = str(protection.get("module_binding_id") or "")
            module_generation = int(protection.get("generation") or 0)
            nonce = str(payload.get("scan_nonce") or payload.get("event_id") or payload.get("sequence_id") or "")[:128]
            try:
                secret = await self._fingerprint_vault.async_get(
                    secret_ref=str(protection.get("secret_ref") or ""),
                    binding_id=module_binding_id,
                    generation=module_generation,
                )
                try:
                    match_confidence = int(payload.get("confidence") or 0)
                except (TypeError, ValueError):
                    match_confidence = 0
                manifest = {}
                esphome_manager = self.hass.data.get(DOMAIN, {}).get("esphome_manager")
                if esphome_manager is not None and hasattr(
                    esphome_manager, "fingerprint_runtime_contract"
                ):
                    manifest = (
                        esphome_manager.fingerprint_runtime_contract(
                            managed_device_id,
                            owner_incarnation_id=owner_incarnation_id,
                        ).get("manifest")
                        or {}
                    )
                # Start the single-use challenge only once this scan owns the
                # hardware lane. A background inventory/recovery operation can
                # legitimately occupy that lane for longer than the module's
                # five-second match window; issuing before the lock made a
                # healthy match expire while merely waiting its turn.
                hardware_lock = self._fingerprint_hardware_locks.setdefault(
                    managed_device_id, asyncio.Lock()
                )
                async with hardware_lock:
                    self._pending_fingerprint_matches.issue(
                        reader_id=str(reader.get("reader_id") or ""),
                        managed_device_id=managed_device_id,
                        slot=finger_id,
                        confidence=match_confidence,
                        nonce=nonce,
                        owner_incarnation_id=owner_incarnation_id,
                        module_binding_id=module_binding_id,
                        generation=module_generation,
                        boot_session=str(manifest.get("boot_session") or ""),
                        manifest_sequence=int(manifest.get("sequence") or 0),
                        context={"requested_action": requested_action, "pending_action_id": pending_action_id},
                    )
                    verification = await self._fingerprint_hardware_operation_locked(
                        managed_device_id,
                        "verify_match",
                        {
                            "password": f"{secret.password:08x}",
                            "module_address": f"{secret.address:08x}",
                            "scan_nonce": nonce,
                            "finger_id": str(finger_id),
                            "generation": str(module_generation),
                        },
                    )
                claimed = self._pending_fingerprint_matches.claim(
                    nonce=nonce,
                    reader_id=str(reader.get("reader_id") or ""),
                    managed_device_id=managed_device_id,
                    slot=finger_id,
                    owner_incarnation_id=owner_incarnation_id,
                    module_binding_id=module_binding_id,
                    generation=module_generation,
                    boot_session=str(manifest.get("boot_session") or ""),
                    manifest_sequence=int(manifest.get("sequence") or 0),
                )
                expected_digest = str(
                    (protection.get("expected_inventory") or {}).get("digest") or ""
                )
                observed_digest = str(
                    self._fingerprint_inventory_from_result(verification).get("digest") or ""
                )
                if not claimed:
                    raise ValueError("fingerprint_match_challenge_expired")
                if int(verification.get("generation") or 0) != module_generation:
                    raise ValueError("fingerprint_module_generation_mismatch")
                if not hmac.compare_digest(
                    str(verification.get("scan_nonce") or ""), nonce
                ):
                    raise ValueError("fingerprint_module_nonce_mismatch")
                if not hmac.compare_digest(observed_digest, expected_digest):
                    raise ValueError("fingerprint_inventory_mismatch")
            except (FingerprintVaultError, ValueError, asyncio.TimeoutError) as exc:
                reason = str(exc)[:80] or "fingerprint_module_verification_failed"
                transient_rejection = (
                    isinstance(exc, asyncio.TimeoutError)
                    or reason in FINGERPRINT_UART_FAILURE_REASONS
                    or reason in {
                        "stale_match",
                        "fingerprint_match_challenge_expired",
                        "fingerprint_module_verification_timeout",
                        "fingerprint_module_control_unavailable",
                        "fingerprint_module_result_callback_unavailable",
                    }
                )
                authenticated_mismatch = reason in {
                    "fingerprint_module_generation_mismatch",
                    "fingerprint_module_nonce_mismatch",
                    "fingerprint_inventory_mismatch",
                    "slot_missing",
                    "wrong_password",
                    "wrong_address",
                    "security_command_rejected",
                }
                self._pending_fingerprint_matches.clear_device(managed_device_id)
                await self.async_invalidate_credential_auth_session(
                    "fingerprint_module_verification_failed"
                )
                if transient_rejection:
                    # Reject this presentation, but retain the last verified
                    # boot-scoped module proof and logical assignments. A
                    # transport delay or consumed match nonce is not evidence
                    # that the physical module or its inventory was replaced.
                    await self._audit_unknown_fingerprint(
                        event_data,
                        payload,
                        reason=reason,
                        public_event=bool(requested_action and pending_action_id),
                    )
                    await self._send_reader_feedback(
                        {
                            "source_device_id": managed_device_id,
                            "event_id": payload.get("event_id")
                            or payload.get("sequence_id"),
                        },
                        result="rejected",
                        reason=reason,
                        message="Fingerprint verification was not completed",
                    )
                    return
                if isinstance(exc, FingerprintVaultError):
                    protection_state = "recovery_required"
                elif authenticated_mismatch:
                    protection_state = "replacement_suspected"
                else:
                    protection_state = "verification_unavailable"
                protection["state"] = protection_state
                protection["failure_reason"] = reason
                self.storage.update_fingerprint_module_protection(
                    managed_device_id, protection
                )
                self.storage.suspend_fingerprint_bindings_for_device(
                    managed_device_id, reason=reason
                )
                await self.storage.save(
                    emit_config_changed=True,
                    changed_domains={"credentials", "esphome"},
                    change_source="fingerprint_module_quarantined",
                )
                await self._audit_unknown_fingerprint(
                    event_data, payload, reason=reason,
                    public_event=bool(requested_action and pending_action_id),
                )
                await self._send_reader_feedback(
                    {
                        "source_device_id": managed_device_id,
                        "event_id": payload.get("event_id")
                        or payload.get("sequence_id"),
                    },
                    result="rejected",
                    reason=reason,
                    message="Fingerprint module verification failed",
                )
                return
        user, identity, binding = self.storage.find_credential_identity_by_fingerprint_binding(
            managed_device_id,
            finger_id,
            module_binding_id=module_binding_id,
            module_generation=module_generation,
            owner_incarnation_id=owner_incarnation_id,
        )
        test_reason = None
        if self._scan_test_covers(reader) and not (user and identity and binding):
            user, identity, test_reason = self.storage.find_inactive_credential_by_fingerprint(
                managed_device_id,
                finger_id,
                module_binding_id=module_binding_id,
                module_generation=module_generation,
                owner_incarnation_id=owner_incarnation_id,
            ) or (None, None, "unknown_fingerprint")
        if await self._observe_fingerprint_test(
            event_data, payload, user=user, identity=identity, reason=test_reason,
        ):
            return
        if not user or not identity or not binding:
            await self.async_invalidate_credential_auth_session("unknown_fingerprint")
            await self._audit_unknown_fingerprint(
                event_data, payload, reason="unknown_fingerprint",
                public_event=bool(requested_action and pending_action_id),
            )
            await self._send_reader_feedback(
                {"source_device_id": managed_device_id, "event_id": payload.get("event_id") or payload.get("sequence_id")},
                result="rejected",
                reason="unknown_fingerprint",
                message="Fingerprint not recognized",
            )
            return
        _legacy_user, legacy = self.storage.find_user_by_fingerprint(
            managed_device_id,
            finger_id,
            owner_incarnation_id=owner_incarnation_id,
        )
        async with self._credential_action_lock:
            if self._tearing_down:
                return
            await self._async_authorize_recognized_credential(
                {
                    "reader": reader,
                    "source_type": "esphome",
                    "source": source,
                    "source_device_id": managed_device_id,
                    "alias_kind": "fingerprint_template",
                    "alias_format": "fingerprint_template",
                    "event_id": payload.get("event_id") or payload.get("sequence_id"),
                    "requested_action": requested_action,
                    "pending_action_id": pending_action_id,
                    "expires_at": payload.get("expires_at"),
                },
                user=user,
                identity=identity,
                binding=binding,
                credential_type="fingerprint",
                credential={
                    "id": identity.get("credential_id"),
                    "label": identity.get("label"),
                    "enabled": identity.get("enabled", True),
                    "allowed_actions": identity.get("allowed_actions") or [],
                    "finger_id": finger_id,
                    "_identity": identity,
                    "_legacy": legacy,
                },
                event_data=event_data,
                # The module details come from the scan verified above, never
                # from the reader's own message.
                action_payload={
                    "finger_id": finger_id,
                    "confidence": payload.get("confidence"),
                    "module_binding_id": module_binding_id,
                    "module_generation": module_generation,
                },
            )

    async def _handle_unknown_fingerprint(self, event_data: dict[str, Any], payload: dict[str, Any], *, reason: str) -> None:
        if await self._observe_fingerprint_test(event_data, payload, reason=reason):
            return
        public_event = bool(payload.get("requested_action") and payload.get("pending_action_id"))
        await self._audit_unknown_fingerprint(event_data, payload, reason=reason, public_event=public_event)

    async def _handle_authenticated_credential(
        self,
        event_data: dict[str, Any],
        payload: dict[str, Any],
        **kwargs,
    ) -> bool:
        async with self._credential_action_lock:
            return await self._handle_authenticated_credential_locked(
                event_data, payload, **kwargs
            )

    async def _handle_authenticated_credential_locked(
        self,
        event_data: dict[str, Any],
        payload: dict[str, Any],
        *,
        credential_type: str,
        user: dict,
        credential: dict,
        requested_action: str,
        pending_action_id: str,
        source: str,
    ) -> bool:
        managed_device_id = str(event_data.get("managed_id") or "")
        device = self.storage.find_managed_esphome_device(managed_device_id)
        denied_payload = {
            "credential_type": credential_type,
            "managed_device_id": managed_device_id,
            "esphome_node_name": event_data.get("esphome_node_name"),
            "user_id": user.get("id"),
            "user_name": user.get("name"),
            "requested_action": requested_action,
            "pending_action_id": pending_action_id,
            "source": source,
            "ts": utcnow().isoformat(timespec="seconds"),
        }
        if credential_type == "rfid":
            denied_payload["tag_uid_masked"] = credential.get("uid_masked")
        elif credential_type == "tag_identity":
            denied_payload["credential_id"] = credential.get("id")
            denied_payload["credential_label"] = credential.get("label")
            denied_payload["masked_value"] = credential.get("uid_masked")
            denied_payload["reader_id"] = event_data.get("credential_reader_id")
            denied_payload["reader_name"] = event_data.get("credential_reader_name")
        else:
            denied_payload["finger_id"] = credential.get("finger_id")
            denied_payload["confidence"] = self._safe_float(payload.get("confidence"))

        replay_scope = str(
            event_data.get("managed_id")
            or event_data.get("credential_reader_id")
            or source
            or "credential"
        ).strip()
        if self.storage.credential_action_was_consumed(
            pending_action_id, scope=replay_scope
        ):
            denied_payload["reason"] = "pending_action_replayed"
            self.hass.bus.async_fire("home_alarm_credential_denied", denied_payload)
            await self._log_credential_audit_best_effort(
                "credential_denied", result="failure", extra=denied_payload
            )
            await self._send_command_result(
                managed_device_id,
                result="rejected",
                action=requested_action,
                reason="pending_action_replayed",
                message="Action already used",
                request_id=pending_action_id,
            )
            return False

        access = self.storage.evaluate_user_access_window(user)
        if not access.get("allowed"):
            reason = access.get("reason") or "temporary_access_unavailable"
            denied_payload["reason"] = reason
            denied_payload["temporary_access_status"] = access.get("status")
            denied_payload["temporary_access_starts_at"] = access.get("starts_at")
            denied_payload["temporary_access_ends_at"] = access.get("ends_at")
            self.hass.bus.async_fire("home_alarm_credential_denied", denied_payload)
            await self._log_credential_audit_best_effort("credential_denied", result="failure", extra=denied_payload)
            await self.storage.log_temporary_access_denied(
                user,
                requested_action,
                source_context={
                    "source": source,
                    "credential_type": credential_type,
                    "managed_device_id": managed_device_id,
                    "credential_reader_id": event_data.get("credential_reader_id"),
                    "credential_reader_name": event_data.get("credential_reader_name"),
                    "pending_action_id": pending_action_id,
                },
                access_result=access,
            )
            await self._send_command_result(
                managed_device_id,
                result="rejected",
                action=requested_action,
                reason=reason,
                message="Access unavailable",
                request_id=pending_action_id,
            )
            return False

        if requested_action not in CREDENTIAL_ACTIONS:
            denied_payload["reason"] = "invalid_action"
            self.hass.bus.async_fire("home_alarm_credential_denied", denied_payload)
            await self._log_credential_audit_best_effort("credential_denied", result="failure", extra=denied_payload)
            await self._send_command_result(managed_device_id, result="rejected", action=requested_action, reason="invalid_action", message="Action not allowed", request_id=pending_action_id)
            return False

        if credential.get("enabled", True) is False:
            denied_payload["reason"] = "credential_disabled"
            self.hass.bus.async_fire("home_alarm_credential_denied", denied_payload)
            await self._log_credential_audit_best_effort("credential_denied", result="failure", extra=denied_payload)
            await self._send_command_result(managed_device_id, result="rejected", action=requested_action, reason="credential_disabled", message="Credential disabled", request_id=pending_action_id)
            return False

        raw_expires_at = payload.get("expires_at")
        expires_at = (
            parse_utc_timestamp(raw_expires_at)
            if isinstance(raw_expires_at, str) and raw_expires_at.strip()
            else None
        )
        if raw_expires_at and expires_at is None:
            await self._send_command_result(
                managed_device_id, result="rejected", action=requested_action,
                reason="invalid_expiry", message="Invalid action expiry", request_id=pending_action_id,
            )
            return False
        if expires_at and expires_at < utcnow():
            denied_payload["reason"] = "pending_action_expired"
            self.hass.bus.async_fire("home_alarm_credential_denied", denied_payload)
            await self._log_credential_audit_best_effort("credential_denied", result="failure", extra=denied_payload)
            await self._send_command_result(managed_device_id, result="expired", action=requested_action, reason="pending_action_expired", message="Action expired", request_id=pending_action_id)
            return False

        if refusal := self._credential_action_refusal(user, credential, requested_action):
            reason, message = refusal
            denied_payload["reason"] = reason
            self.hass.bus.async_fire("home_alarm_credential_denied", denied_payload)
            await self._log_credential_audit_best_effort("credential_denied", result="failure", extra=denied_payload)
            await self._send_command_result(managed_device_id, result="rejected", action=requested_action, reason=reason, message=message, request_id=pending_action_id)
            return False

        alarm_entity = self.hass.data.get(DOMAIN, {}).get("alarm_entity")
        if not alarm_entity or not hasattr(alarm_entity, "async_execute_authenticated_action"):
            denied_payload["reason"] = "alarm_entity_unavailable"
            self.hass.bus.async_fire("home_alarm_credential_denied", denied_payload)
            await self._log_credential_audit_best_effort("credential_denied", result="failure", extra=denied_payload)
            await self._send_command_result(managed_device_id, result="error", action=requested_action, reason="alarm_entity_unavailable", message="Alarm unavailable", request_id=pending_action_id)
            return False

        reader_id = str(event_data.get("credential_reader_id") or "")
        reader = self.storage.find_credential_reader(reader_id) if reader_id else None
        expected_reader = copy.deepcopy(reader) if reader else None
        expected_device = copy.deepcopy(device) if device else None
        expected_user_id = user.get("id")
        identity = credential.get("_identity")
        identity_id = (identity or {}).get("credential_id") or credential.get("credential_id")
        alias_id = (credential.get("_alias") or {}).get("alias_id")
        expected_policy = (
            copy.deepcopy(self.storage.credential_effective_authorization_policy(reader, identity))
            if reader and identity else None
        )
        authority_guard = payload.get("authority_guard")
        if authority_guard is not None and not callable(authority_guard):
            authority_guard = None

        def execution_guard():
            if self._tearing_down or self.hass.data.get(DOMAIN, {}).get("alarm_entity") is not alarm_entity:
                return "credential_action_invalidated"
            if authority_guard and (reason := authority_guard()):
                return reason
            if expires_at and utcnow() >= expires_at:
                return "pending_action_expired"
            current_user = self.storage.find_user_by_id(expected_user_id)
            if not current_user or not self.storage.evaluate_user_access_window(current_user).get("allowed"):
                return "credential_user_unavailable"
            permission = _required_permission_for_action(requested_action)
            if permission and not user_can(current_user, permission):
                return "role_permission_denied"
            if device:
                current_device = self.storage.find_managed_esphome_device(managed_device_id)
                if not current_device or current_device.get("enabled") is False:
                    return "credential_device_unavailable"
                if any(current_device.get(key) != expected_device.get(key) for key in (
                    "role", "esphome_node_name", "owner_incarnation_id",
                )):
                    return "credential_device_changed"
            if credential_type == "fingerprint":
                owner, current_credential, binding = self.storage.find_credential_identity_by_fingerprint_binding(
                    managed_device_id, int(payload.get("finger_id") or credential.get("finger_id") or 0),
                    module_binding_id=payload.get("module_binding_id"),
                    module_generation=payload.get("module_generation"),
                    owner_incarnation_id=(expected_device or {}).get("owner_incarnation_id"),
                )
                if not owner or owner.get("id") != expected_user_id or not binding:
                    return "credential_authority_changed"
            elif identity_id:
                current_credential = self.storage.get_credential_identity_by_id(identity_id)
                if not current_credential or current_credential.get("user_id") != expected_user_id:
                    return "credential_authority_changed"
                if alias_id:
                    owner, alias = self.storage.get_credential_alias_by_id(alias_id)
                    if not owner or owner.get("credential_id") != identity_id or not alias or not alias.get("enabled", True):
                        return "credential_authority_changed"
            elif credential_type == "rfid":
                owner, current_credential = self.storage.find_user_by_rfid(str(payload.get("tag_uid") or ""))
                if not owner or owner.get("id") != expected_user_id:
                    return "credential_authority_changed"
            else:
                return "credential_authority_changed"
            if not current_credential or not current_credential.get("enabled", True) or current_credential.get("revoked"):
                return "credential_disabled"
            if requested_action not in (current_credential.get("allowed_actions") or []):
                return "credential_action_not_allowed"
            if reader_id:
                current_reader = self.storage.find_credential_reader(reader_id)
                if not current_reader or not current_reader.get("enabled", True) or current_reader.get("lifecycle_state", "active") != "active":
                    return "credential_reader_unavailable"
                if any(current_reader.get(key) != (expected_reader or {}).get(key) for key in (
                    "source_type", "source_binding", "security_capability", "additional_verification", "allowed_user_roles",
                )):
                    return "credential_reader_changed"
                if str(current_user.get("role") or "") not in (current_reader.get("allowed_user_roles") or []):
                    return "role_permission_denied"
                if expected_policy is not None and self.storage.credential_effective_authorization_policy(current_reader, current_credential) != expected_policy:
                    return "credential_policy_changed"
            return None

        if reason := execution_guard():
            await self._send_command_result(
                managed_device_id, result="rejected", action=requested_action,
                reason=reason, message="Credential authority changed", request_id=pending_action_id,
            )
            return False
        try:
            # Reserve before mutation. A crash or failed post-action usage
            # write must never make a credential request executable again.
            self.storage.record_consumed_credential_action(pending_action_id, scope=replay_scope)
            # The replay ledger is configuration: persist it without history.
            saved = await self.storage.save(emit_event=False, include_history=False)
            if saved is False:
                raise RuntimeError("credential_claim_not_persisted")
        except Exception:
            await self._send_command_result(
                managed_device_id, result="error", action=requested_action,
                reason="credential_persistence_unavailable", message="Credential reservation unavailable",
                request_id=pending_action_id,
            )
            return False
        success = await alarm_entity.async_execute_authenticated_action(
            requested_action,
            user,
            credential_type,
            {
                "managed_device_id": managed_device_id,
                "esphome_node_name": event_data.get("esphome_node_name"),
                "pending_action_id": pending_action_id,
                "source": source,
            },
            execution_guard=execution_guard,
        )
        if not success:
            failure_reason = execution_guard() or "action_execution_failed"
            denied_payload["reason"] = failure_reason
            self.hass.bus.async_fire("home_alarm_credential_denied", denied_payload)
            await self._log_credential_audit_best_effort("credential_denied", result="failure", extra=denied_payload)
            await self._send_command_result(managed_device_id, result="rejected", action=requested_action, reason=failure_reason, message="Action no longer authorized", request_id=pending_action_id)
            return False

        credential["last_used_at"] = utcnow().isoformat(timespec="seconds")
        if credential_type == "fingerprint":
            credential["last_confidence"] = self._safe_float(payload.get("confidence"))
            self.storage.mark_credential_identity_used(
                credential.get("_identity"), reader_id=reader_id
            )
            if isinstance(credential.get("_legacy"), dict):
                credential["_legacy"].update(
                    last_used_at=credential["last_used_at"],
                    last_confidence=credential["last_confidence"],
                )
        elif credential_type == "tag_identity":
            self.storage.mark_credential_identity_used(
                credential.get("_identity"), credential.get("_alias"), reader_id
            )
        try:
            await self.storage.save(emit_event=False, include_history=False)
        except Exception:
            # The alarm action has already executed. Usage metadata is useful
            # but must never prevent the originating panel from receiving the
            # authoritative accepted result.
            _LOGGER.exception(
                "home_alarm: credential action completed with degraded usage persistence"
            )
            schedule_save = getattr(self.storage, "schedule_save", None)
            if callable(schedule_save):
                try:
                    schedule_save(
                        emit_config_changed=False,
                        operation="credential_usage_retry",
                    )
                except Exception:
                    _LOGGER.debug(
                        "home_alarm: credential usage retry scheduling failed",
                        exc_info=True,
                    )

        success_payload = {
            "credential_type": credential_type,
            "managed_device_id": managed_device_id,
            "esphome_node_name": event_data.get("esphome_node_name"),
            "user_id": user.get("id"),
            "user_name": user.get("name"),
            "requested_action": requested_action,
            "pending_action_id": pending_action_id,
            "source": source,
            "ts": utcnow().isoformat(timespec="seconds"),
        }
        if credential_type == "rfid":
            success_payload["tag_uid_masked"] = credential.get("uid_masked")
        elif credential_type == "tag_identity":
            success_payload["credential_id"] = credential.get("id")
            success_payload["credential_label"] = credential.get("label")
            success_payload["masked_value"] = credential.get("uid_masked")
            success_payload["reader_id"] = event_data.get("credential_reader_id")
            success_payload["reader_name"] = event_data.get("credential_reader_name")
        else:
            success_payload["finger_id"] = credential.get("finger_id")
            success_payload["confidence"] = credential.get("last_confidence")
        self.hass.bus.async_fire("home_alarm_credential_authenticated", success_payload)
        self._publish_credential_feedback(
            user=user,
            reader_name=event_data.get("credential_reader_name"),
            requested_action=requested_action,
        )
        await self._log_credential_audit_best_effort(
            "credential_authenticated", extra=success_payload
        )
        await self._send_command_result(managed_device_id, result="accepted", action=requested_action, message="Command accepted", request_id=pending_action_id)
        return True

    async def _audit_unknown_rfid(
        self,
        event_data: dict[str, Any],
        payload: dict[str, Any],
        *,
        reason: str,
        public_event: bool,
    ) -> None:
        uid_masked = self._masked_uid(payload.get("tag_uid"))
        key = f"{event_data.get('managed_id')}::{uid_masked}"
        if not self._allow_unknown_event(self._unknown_rfid_until, key, 30):
            return
        audit_payload = {
            "credential_type": "rfid",
            "managed_device_id": event_data.get("managed_id"),
            "esphome_node_name": event_data.get("esphome_node_name"),
            "requested_action": payload.get("requested_action"),
            "pending_action_id": payload.get("pending_action_id"),
            "source": payload.get("source"),
            "tag_uid_masked": uid_masked,
            "reason": reason,
            "ts": utcnow().isoformat(timespec="seconds"),
        }
        await self._log_credential_audit_best_effort("credential_denied", result="failure", extra=audit_payload)
        if public_event:
            self.hass.bus.async_fire("home_alarm_credential_denied", audit_payload)
        if payload.get("pending_action_id"):
            await self._send_command_result(
                str(event_data.get("managed_id") or ""),
                result="rejected",
                action=str(payload.get("requested_action") or ""),
                reason=reason,
                message="Credential rejected",
                request_id=str(payload.get("pending_action_id") or ""),
            )

    async def _audit_unknown_fingerprint(
        self,
        event_data: dict[str, Any],
        payload: dict[str, Any],
        *,
        reason: str,
        public_event: bool,
    ) -> None:
        # Module failures keep their full handling; a running test also shows them.
        await self._observe_fingerprint_test(
            event_data, payload, reason=reason, send_feedback=False,
        )
        key = f"{event_data.get('managed_id')}::{reason}"
        if not self._allow_unknown_event(self._unknown_fingerprint_until, key, 10):
            return
        audit_payload = {
            "credential_type": "fingerprint",
            "managed_device_id": event_data.get("managed_id"),
            "esphome_node_name": event_data.get("esphome_node_name"),
            "requested_action": payload.get("requested_action"),
            "pending_action_id": payload.get("pending_action_id"),
            "source": payload.get("source"),
            "finger_id": payload.get("finger_id"),
            "confidence": self._safe_float(payload.get("confidence")),
            "reason": reason,
            "ts": utcnow().isoformat(timespec="seconds"),
        }
        await self._log_credential_audit_best_effort("credential_denied", result="failure", extra=audit_payload)
        if public_event:
            self.hass.bus.async_fire("home_alarm_credential_denied", audit_payload)
        if payload.get("pending_action_id"):
            await self._send_command_result(
                str(event_data.get("managed_id") or ""),
                result="rejected",
                action=str(payload.get("requested_action") or ""),
                reason=reason,
                message="Credential rejected",
                request_id=str(payload.get("pending_action_id") or ""),
            )

    def _allow_unknown_event(self, cache: dict[str, Any], key: str, seconds: int) -> bool:
        now = utcnow()
        expires_at = cache.get(key)
        if expires_at and expires_at > now:
            return False
        stale = [entry_key for entry_key, until in cache.items() if until <= now]
        for entry_key in stale:
            cache.pop(entry_key, None)
        if key not in cache and len(cache) >= MAX_UNKNOWN_CREDENTIAL_KEYS:
            cache.pop(next(iter(cache)), None)
        cache[key] = now + timedelta(seconds=seconds)
        return True

    def _masked_uid(self, uid: Any) -> str:
        from .storage import _mask_rfid_uid

        return _mask_rfid_uid(str(uid or ""))

    def _remaining_enrollment_seconds(self, runtime: dict) -> int:
        expires_at = parse_utc_timestamp(runtime.get("expires_at"))
        if not expires_at:
            return 0
        return max(0, int((expires_at - utcnow()).total_seconds()))

    def _safe_float(self, value: Any) -> float | None:
        try:
            return float(value) if value is not None else None
        except (TypeError, ValueError):
            return None

    def _credential_event_payload(
        self,
        *,
        runtime: dict,
        managed_device: dict | None,
        requested_action: str | None,
        pending_action_id: str | None,
        source: str,
    ) -> dict[str, Any]:
        user = self.storage.find_user_by_id(runtime.get("user_id"))
        return {
            "user_id": user.get("id") if user else runtime.get("user_id"),
            "user_name": user.get("name") if user else None,
            "managed_device_id": runtime.get("managed_device_id"),
            "esphome_node_name": managed_device.get("esphome_node_name") if managed_device else None,
            "requested_action": requested_action,
            "pending_action_id": pending_action_id,
            "source": source,
            "ts": utcnow().isoformat(timespec="seconds"),
        }
