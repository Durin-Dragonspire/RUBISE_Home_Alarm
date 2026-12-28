"""Physical fingerprint-module binding and local secret vault.

Grow-compatible modules provide a persistent 32-bit password and address, not
hardware attestation.  This module deliberately keeps those values outside the
canonical configuration and exposes only one-way verifiers to callers.
"""

from __future__ import annotations

import asyncio
import base64
import functools
import hashlib
import hmac
import json
import secrets
from dataclasses import dataclass
from datetime import datetime, timedelta, timezone
from typing import Any

from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from homeassistant.util.dt import utcnow

from .durable_store import DurableStore as Store


VAULT_VERSION = 1
VAULT_STORE_KEY = "home_alarm.fingerprint_module_vault"
VAULT_KEY_STORE_KEY = "home_alarm.fingerprint_module_vault_key"
PENDING_MATCH_SECONDS = 5
MAX_PENDING_MATCHES = 128
FINGERPRINT_SECRET_QUARANTINE_DAYS = 14
MAX_QUARANTINED_SECRETS = 256
MAX_ORPHAN_RECOVERY_CANDIDATES = 64
FINGERPRINT_RECOVERY_PACKAGE_VERSION = 1
FINGERPRINT_RECOVERY_SCRYPT_N = 1 << 15
FINGERPRINT_RECOVERY_SCRYPT_R = 8
FINGERPRINT_RECOVERY_SCRYPT_P = 1


class FingerprintVaultError(RuntimeError):
    """Raised when local module protection material cannot be recovered."""


def _serialized_vault_mutation(method):
    @functools.wraps(method)
    async def wrapped(self, *args, **kwargs):
        async with self._mutation_lock:
            previous_key = self._key
            previous_entries = json.loads(json.dumps(self._entries))
            previous_quarantine = json.loads(json.dumps(self._quarantine))
            previous_reason = self._recovery_required_reason
            self._mutation_write_started = False
            try:
                return await method(self, *args, **kwargs)
            except BaseException:
                write_started = self._mutation_write_started
                self._entries = previous_entries
                self._quarantine = previous_quarantine
                self._key = None if write_started else previous_key
                self._recovery_required_reason = (
                    "fingerprint_vault_write_outcome_unknown"
                    if write_started
                    else previous_reason
                )
                raise
            finally:
                self._mutation_write_started = False

    return wrapped


def _serialized_vault_read(method):
    @functools.wraps(method)
    async def wrapped(self, *args, **kwargs):
        async with self._mutation_lock:
            return await method(self, *args, **kwargs)

    return wrapped


@dataclass(frozen=True)
class FingerprintModuleSecret:
    password: int
    address: int


def module_address_verifier(binding_id: str, generation: int, address: int) -> str:
    material = f"{binding_id}:{int(generation)}:{int(address) & 0xFFFFFFFF:08x}"
    return hashlib.sha256(material.encode("utf-8")).hexdigest()


def inventory_digest(
    occupied_slots: list[int] | tuple[int, ...],
    *,
    capacity: int,
    security_level: int,
) -> str:
    payload = {
        "capacity": max(0, int(capacity)),
        "occupied_slots": sorted({int(slot) for slot in occupied_slots if int(slot) >= 0}),
        "security_level": max(0, int(security_level)),
    }
    return hashlib.sha256(
        json.dumps(payload, sort_keys=True, separators=(",", ":")).encode("utf-8")
    ).hexdigest()


class FingerprintModuleVault:
    """AES-GCM vault using an installation-local key in a separate HA store."""

    def __init__(self, hass) -> None:
        self._key_store = Store(hass, VAULT_VERSION, VAULT_KEY_STORE_KEY, private=True)
        self._vault_store = Store(hass, VAULT_VERSION, VAULT_STORE_KEY, private=True)
        self._key: bytes | None = None
        self._entries: dict[str, dict[str, str]] = {}
        self._quarantine: dict[str, dict[str, Any]] = {}
        self._recovery_required_reason: str | None = None
        self._mutation_lock = asyncio.Lock()
        self._mutation_write_started = False

    async def async_load(self) -> None:
        key_data = await self._key_store.async_load()
        vault_data = await self._vault_store.async_load()
        encoded_key = str((key_data or {}).get("key") or "")
        if encoded_key:
            try:
                decoded = base64.b64decode(encoded_key, validate=True)
            except Exception:  # noqa: BLE001
                decoded = b""
            if len(decoded) == 32:
                self._key = decoded
            elif vault_data and (vault_data.get("entries") or {}):
                self._key = None
                self._recovery_required_reason = "fingerprint_vault_key_invalid"
            else:
                raise FingerprintVaultError("fingerprint_vault_key_invalid")
        elif vault_data and (vault_data.get("entries") or {}):
            self._key = None
            self._recovery_required_reason = "fingerprint_vault_key_missing"
        else:
            # Use the key only once it is on disk: a password encrypted with a
            # lost key locks its module for good.
            key = AESGCM.generate_key(bit_length=256)
            self._mutation_write_started = True
            await self._key_store.async_save({
                "version": VAULT_VERSION,
                "key": base64.b64encode(key).decode("ascii"),
            })
            self._key = key
        entries = (vault_data or {}).get("entries") or {}
        self._entries = {
            str(ref): dict(value)
            for ref, value in entries.items()
            if isinstance(value, dict)
        }
        quarantine = (vault_data or {}).get("quarantine") or {}
        self._quarantine = self._normalize_quarantine(quarantine)
        # A marker without encrypted material cannot ever be resumed and must
        # not survive as misleading recovery state.
        self._quarantine = {
            ref: value
            for ref, value in self._quarantine.items()
            if ref in self._entries
        }
        self._mutation_write_started = False

    @property
    def recovery_required_reason(self) -> str | None:
        return self._recovery_required_reason

    async def _async_save(self) -> None:
        self._mutation_write_started = True
        await self._vault_store.async_save({
            "version": VAULT_VERSION,
            "entries": self._entries,
            "quarantine": self._quarantine,
        })

    @staticmethod
    def _parse_utc(value: Any) -> datetime | None:
        if not isinstance(value, str) or not value.strip():
            return None
        try:
            parsed = datetime.fromisoformat(value.replace("Z", "+00:00"))
        except ValueError:
            return None
        if parsed.tzinfo is None:
            parsed = parsed.replace(tzinfo=timezone.utc)
        return parsed.astimezone(timezone.utc)

    @classmethod
    def _normalize_quarantine(cls, value: Any) -> dict[str, dict[str, Any]]:
        if not isinstance(value, dict) or len(value) > MAX_QUARANTINED_SECRETS:
            return {}
        normalized: dict[str, dict[str, Any]] = {}
        allowed_cleanup = {"delete_slot", "delete_all", "reset_security"}
        for raw_ref, raw_record in value.items():
            secret_ref = str(raw_ref or "").strip()
            if (
                not secret_ref
                or len(secret_ref) > 128
                or not isinstance(raw_record, dict)
            ):
                continue
            created_at = cls._parse_utc(raw_record.get("created_at"))
            expires_at = cls._parse_utc(raw_record.get("expires_at"))
            if not created_at or not expires_at or expires_at <= created_at:
                continue
            cleanup: list[str] = []
            cleanup_input = (
                raw_record.get("cleanup")
                if isinstance(raw_record.get("cleanup"), list)
                else []
            )
            for item in cleanup_input:
                name = str(item or "").strip()
                if name in allowed_cleanup and name not in cleanup:
                    cleanup.append(name)
            try:
                generation = max(0, int(raw_record.get("generation") or 0))
                delete_slot = (
                    max(0, int(raw_record.get("delete_slot")))
                    if raw_record.get("delete_slot") is not None
                    else None
                )
                attempt_count = min(
                    1000, max(0, int(raw_record.get("attempt_count") or 0))
                )
                component_protocol_version = (
                    max(0, int(raw_record.get("component_protocol_version")))
                    if raw_record.get("component_protocol_version") is not None
                    else None
                )
                firmware_protocol_version = (
                    max(0, int(raw_record.get("firmware_protocol_version")))
                    if raw_record.get("firmware_protocol_version") is not None
                    else None
                )
            except (TypeError, ValueError):
                continue
            security_method = str(
                raw_record.get("security_method") or ""
            ).strip().lower()
            if security_method not in {
                "",
                "enhanced_github",
                "enhanced_local_copy",
                "native_two_flash",
                "unprotected_native",
            }:
                continue
            status = str(raw_record.get("status") or "pending").strip().lower()
            if status not in {"pending", "running", "deferred", "retained"}:
                status = "pending"
            normalized[secret_ref] = {
                "reader_id": str(raw_record.get("reader_id") or "")[:128],
                "managed_device_id": str(raw_record.get("managed_device_id") or "")[:128],
                "owner_incarnation_id": str(
                    raw_record.get("owner_incarnation_id") or ""
                )[:128],
                "ha_device_id": str(
                    raw_record.get("ha_device_id") or ""
                )[:128] or None,
                "node_name": str(
                    raw_record.get("node_name") or ""
                )[:128] or None,
                "security_method": security_method or None,
                "component_protocol_version": component_protocol_version,
                "firmware_protocol_version": firmware_protocol_version,
                "module_binding_id": str(
                    raw_record.get("module_binding_id") or ""
                )[:128],
                "generation": generation,
                "cleanup": cleanup,
                "delete_slot": delete_slot,
                "expected_inventory": cls._normalize_inventory(
                    raw_record.get("expected_inventory")
                ),
                "created_at": created_at.isoformat(timespec="seconds"),
                "expires_at": expires_at.isoformat(timespec="seconds"),
                "status": status,
                "attempt_count": attempt_count,
                "last_attempt_at": (
                    cls._parse_utc(raw_record.get("last_attempt_at")).isoformat(
                        timespec="seconds"
                    )
                    if cls._parse_utc(raw_record.get("last_attempt_at"))
                    else None
                ),
                "last_failure_reason": str(
                    raw_record.get("last_failure_reason") or ""
                )[:96] or None,
            }
        return normalized

    @staticmethod
    def _normalize_inventory(value: Any) -> dict[str, Any] | None:
        """Keep the slots a module held, so a changed module is noticed later."""
        if not isinstance(value, dict) or not value.get("digest"):
            return None
        try:
            slots = sorted({int(slot) for slot in value.get("occupied_slots") or []})[:1000]
            capacity = int(value.get("capacity") or 0)
            security_level = int(value.get("security_level") or 0)
        except (TypeError, ValueError):
            return None
        return {
            "occupied_slots": slots,
            "count": len(slots),
            "capacity": capacity,
            "security_level": security_level,
            "digest": str(value["digest"])[:128],
        }

    @staticmethod
    def _aad(secret_ref: str, binding_id: str, generation: int) -> bytes:
        return f"spike-fingerprint:{secret_ref}:{binding_id}:{int(generation)}".encode("utf-8")

    @_serialized_vault_mutation
    async def async_put(
        self,
        *,
        secret_ref: str,
        binding_id: str,
        generation: int,
        password: int,
        address: int,
    ) -> None:
        if self._key is None:
            raise FingerprintVaultError("fingerprint_vault_unavailable")
        payload = json.dumps({
            "password": int(password) & 0xFFFFFFFF,
            "address": int(address) & 0xFFFFFFFF,
        }, sort_keys=True, separators=(",", ":")).encode("utf-8")
        nonce = secrets.token_bytes(12)
        ciphertext = AESGCM(self._key).encrypt(
            nonce, payload, self._aad(secret_ref, binding_id, generation)
        )
        self._entries[secret_ref] = {
            "binding_id": binding_id,
            "generation": str(int(generation)),
            "nonce": base64.b64encode(nonce).decode("ascii"),
            "ciphertext": base64.b64encode(ciphertext).decode("ascii"),
        }
        # Reusing a reference is an explicit recovery/provisioning action. Any
        # stale purge quarantine attached to it no longer applies.
        self._quarantine.pop(secret_ref, None)
        await self._async_save()

    @_serialized_vault_read
    async def async_get(
        self, *, secret_ref: str, binding_id: str, generation: int
    ) -> FingerprintModuleSecret:
        if self._key is None:
            raise FingerprintVaultError(
                "fingerprint_vault_recovery_required"
                if self._recovery_required_reason
                else "fingerprint_vault_unavailable"
            )
        entry = self._entries.get(secret_ref)
        if not entry:
            raise FingerprintVaultError("fingerprint_module_secret_missing")
        if (
            not hmac.compare_digest(str(entry.get("binding_id") or ""), binding_id)
            or int(entry.get("generation") or -1) != int(generation)
        ):
            raise FingerprintVaultError("fingerprint_module_secret_binding_mismatch")
        try:
            payload = AESGCM(self._key).decrypt(
                base64.b64decode(entry["nonce"], validate=True),
                base64.b64decode(entry["ciphertext"], validate=True),
                self._aad(secret_ref, binding_id, generation),
            )
            decoded = json.loads(payload.decode("utf-8"))
            return FingerprintModuleSecret(
                password=int(decoded["password"]), address=int(decoded["address"])
            )
        except FingerprintVaultError:
            raise
        except Exception as exc:  # noqa: BLE001
            raise FingerprintVaultError("fingerprint_module_secret_decrypt_failed") from exc

    def recovery_entry_metadata(self) -> list[dict[str, Any]]:
        """Return opaque metadata for active secrets without decrypting them.

        Quarantined purge material is deliberately excluded.  This inventory is
        for an explicit administrator recovery operation and must never be
        exposed through API or diagnostic payloads.
        """
        entries: list[dict[str, Any]] = []
        for secret_ref, entry in self._entries.items():
            if secret_ref in self._quarantine or not isinstance(entry, dict):
                continue
            binding_id = str(entry.get("binding_id") or "").strip()
            try:
                generation = int(entry.get("generation") or 0)
            except (TypeError, ValueError):
                continue
            if not secret_ref or not binding_id or generation <= 0:
                continue
            entries.append({
                "secret_ref": str(secret_ref),
                "binding_id": binding_id,
                "generation": generation,
            })
            if len(entries) >= MAX_ORPHAN_RECOVERY_CANDIDATES:
                break
        return entries

    def quarantined_recovery_entry_metadata(self) -> list[dict[str, Any]]:
        """Return opaque binding metadata for recoverable offline cleanup secrets."""
        entries: list[dict[str, Any]] = []
        for secret_ref, record in self._quarantine.items():
            entry = self._entries.get(secret_ref)
            if not isinstance(record, dict) or not isinstance(entry, dict):
                continue
            binding_id = str(
                record.get("module_binding_id") or entry.get("binding_id") or ""
            ).strip()
            try:
                generation = int(record.get("generation") or entry.get("generation") or 0)
            except (TypeError, ValueError):
                continue
            if secret_ref and binding_id and generation > 0:
                entries.append({
                    "secret_ref": str(secret_ref),
                    "binding_id": binding_id,
                    "generation": generation,
                })
        return entries

    @_serialized_vault_mutation
    async def async_delete(self, secret_ref: str) -> None:
        ref = str(secret_ref or "")
        entry_removed = self._entries.pop(ref, None) is not None
        quarantine_removed = self._quarantine.pop(ref, None) is not None
        if entry_removed or quarantine_removed:
            await self._async_save()

    @_serialized_vault_mutation
    async def async_quarantine(
        self,
        *,
        secret_ref: str,
        reader_id: str,
        managed_device_id: str,
        owner_incarnation_id: str,
        module_binding_id: str,
        generation: int,
        cleanup: list[str] | tuple[str, ...] | set[str],
        ha_device_id: str | None = None,
        node_name: str | None = None,
        security_method: str | None = None,
        component_protocol_version: int | None = None,
        firmware_protocol_version: int | None = None,
        delete_slot: int | None = None,
        expected_inventory: dict[str, Any] | None = None,
    ) -> dict[str, Any]:
        """Retain a module secret after its reader is gone.

        Requested hardware cleanup has one bounded window. Without any, the
        secret is only kept, so the still locked module can be used again.
        """
        ref = str(secret_ref or "").strip()
        if not ref or ref not in self._entries:
            raise FingerprintVaultError("fingerprint_module_secret_missing")
        if len(self._quarantine) >= MAX_QUARANTINED_SECRETS and ref not in self._quarantine:
            raise FingerprintVaultError("fingerprint_vault_quarantine_full")
        entry = self._entries[ref]
        if (
            not hmac.compare_digest(
                str(entry.get("binding_id") or ""), str(module_binding_id or "")
            )
            or int(entry.get("generation") or -1) != int(generation)
        ):
            raise FingerprintVaultError("fingerprint_module_secret_binding_mismatch")
        now = utcnow().astimezone(timezone.utc)
        allowed_cleanup = {"delete_slot", "delete_all", "reset_security"}
        requested_cleanup = [
            str(value)
            for value in cleanup
            if str(value) in allowed_cleanup
        ]
        record = {
            "reader_id": str(reader_id or "")[:128],
            "managed_device_id": str(managed_device_id or "")[:128],
            "owner_incarnation_id": str(owner_incarnation_id or "")[:128],
            "ha_device_id": str(ha_device_id or "")[:128] or None,
            "node_name": str(node_name or "")[:128] or None,
            "security_method": str(security_method or "")[:48] or None,
            "component_protocol_version": (
                max(0, int(component_protocol_version))
                if component_protocol_version is not None
                else None
            ),
            "firmware_protocol_version": (
                max(0, int(firmware_protocol_version))
                if firmware_protocol_version is not None
                else None
            ),
            "module_binding_id": str(module_binding_id or "")[:128],
            "generation": max(0, int(generation)),
            "cleanup": list(dict.fromkeys(requested_cleanup)),
            "delete_slot": (
                max(0, int(delete_slot)) if delete_slot is not None else None
            ),
            "created_at": now.isoformat(timespec="seconds"),
            "expires_at": (
                now + timedelta(days=FINGERPRINT_SECRET_QUARANTINE_DAYS)
            ).isoformat(timespec="seconds"),
            "expected_inventory": self._normalize_inventory(expected_inventory),
            "status": "pending" if requested_cleanup else "retained",
            "attempt_count": 0,
            "last_attempt_at": None,
            "last_failure_reason": None,
        }
        self._quarantine[ref] = record
        await self._async_save()
        return {"secret_ref": ref, **record}

    @_serialized_vault_mutation
    async def async_record_quarantine_attempt(
        self,
        *,
        secret_ref: str,
        managed_device_id: str,
        owner_incarnation_id: str,
        status: str,
        failure_reason: str | None = None,
    ) -> dict[str, Any]:
        """Persist redacted progress for an exact retired-reader cleanup."""
        ref = str(secret_ref or "").strip()
        record = self._quarantine.get(ref)
        if not isinstance(record, dict):
            raise FingerprintVaultError("fingerprint_cleanup_quarantine_not_found")
        if (
            not hmac.compare_digest(
                str(record.get("managed_device_id") or ""),
                str(managed_device_id or ""),
            )
            or not hmac.compare_digest(
                str(record.get("owner_incarnation_id") or ""),
                str(owner_incarnation_id or ""),
            )
        ):
            raise FingerprintVaultError("fingerprint_cleanup_incarnation_mismatch")
        normalized_status = str(status or "").strip().lower()
        if normalized_status not in {"pending", "running", "deferred"}:
            raise FingerprintVaultError("fingerprint_cleanup_status_invalid")
        now = utcnow().astimezone(timezone.utc).isoformat(timespec="seconds")
        record["status"] = normalized_status
        record["attempt_count"] = min(
            1000, max(0, int(record.get("attempt_count") or 0)) + 1
        )
        record["last_attempt_at"] = now
        record["last_failure_reason"] = str(failure_reason or "")[:96] or None
        await self._async_save()
        return {"secret_ref": ref, **dict(record)}

    @_serialized_vault_mutation
    async def async_complete_quarantine(
        self,
        *,
        secret_ref: str,
        managed_device_id: str,
        owner_incarnation_id: str,
        security_reset: bool,
    ) -> None:
        """Finish exact-incarnation hardware cleanup.

        The secret is erased only when the module was reset. Otherwise the
        module is still locked with it, and nobody else knows it.
        """
        ref = str(secret_ref or "").strip()
        record = self._quarantine.get(ref)
        if not isinstance(record, dict):
            raise FingerprintVaultError("fingerprint_cleanup_quarantine_not_found")
        if (
            not hmac.compare_digest(
                str(record.get("managed_device_id") or ""),
                str(managed_device_id or ""),
            )
            or not hmac.compare_digest(
                str(record.get("owner_incarnation_id") or ""),
                str(owner_incarnation_id or ""),
            )
        ):
            raise FingerprintVaultError("fingerprint_cleanup_incarnation_mismatch")
        if security_reset:
            self._quarantine.pop(ref, None)
            self._entries.pop(ref, None)
        else:
            self._retain(record)
        await self._async_save()

    @staticmethod
    def _retain(record: dict[str, Any]) -> None:
        """End hardware cleanup but keep the only password of the module."""
        record.update({
            "status": "retained", "cleanup": [], "delete_slot": None,
            "expected_inventory": None,
        })

    def quarantined_for_owner(
        self, *, managed_device_id: str, owner_incarnation_id: str
    ) -> list[dict[str, Any]]:
        """Return cleanup metadata for an exact retired incarnation."""
        managed_id = str(managed_device_id or "")
        incarnation = str(owner_incarnation_id or "")
        return [
            {"secret_ref": ref, **dict(record)}
            for ref, record in self._quarantine.items()
            if hmac.compare_digest(
                str(record.get("managed_device_id") or ""), managed_id
            )
            and hmac.compare_digest(
                str(record.get("owner_incarnation_id") or ""), incarnation
            )
        ]

    def quarantined_for_source(
        self, *, ha_device_id: str | None = None, node_name: str | None = None
    ) -> list[dict[str, Any]]:
        """Return cleanup records for a physical HA/ESPHome source.

        Source matching is used only to finish destructive cleanup for a
        retired incarnation. It never restores reader trust or credential
        authority. A stable HA device ID wins; node-name matching is accepted
        only when the quarantine record has no HA device ID.
        """
        device_id = str(ha_device_id or "").strip()
        node = str(node_name or "").strip()
        if not device_id and not node:
            return []
        matches: list[dict[str, Any]] = []
        for ref, record in self._quarantine.items():
            recorded_device = str(record.get("ha_device_id") or "").strip()
            recorded_node = str(record.get("node_name") or "").strip()
            if device_id and recorded_device:
                matched = hmac.compare_digest(recorded_device, device_id)
            else:
                matched = (
                    bool(node)
                    and bool(recorded_node)
                    and hmac.compare_digest(recorded_node, node)
                )
            if matched:
                matches.append({"secret_ref": ref, **dict(record)})
        return matches

    def quarantined_for_module(
        self,
        *,
        managed_device_id: str,
        owner_incarnation_id: str,
        ha_device_id: str | None = None,
        node_name: str | None = None,
    ) -> list[dict[str, Any]]:
        """Return kept secrets that this reader or its physical device used."""
        records = {
            row["secret_ref"]: row
            for row in [
                *self.quarantined_for_owner(
                    managed_device_id=managed_device_id,
                    owner_incarnation_id=owner_incarnation_id,
                ),
                *self.quarantined_for_source(
                    ha_device_id=ha_device_id, node_name=node_name
                ),
            ]
        }
        return sorted(
            records.values(), key=lambda row: row["created_at"], reverse=True
        )

    @_serialized_vault_mutation
    async def async_release_quarantine(self, secret_ref: str) -> None:
        """Return a kept secret to active use by a registered reader."""
        if self._quarantine.pop(str(secret_ref or ""), None) is not None:
            await self._async_save()

    @_serialized_vault_mutation
    async def async_expire_quarantine(
        self, *, now: datetime | None = None
    ) -> list[dict[str, Any]]:
        """End expired offline cleanup; the module secrets stay usable."""
        current = (now or utcnow()).astimezone(timezone.utc)
        expired: list[dict[str, Any]] = []
        for record in self._quarantine.values():
            expires_at = self._parse_utc(record.get("expires_at"))
            if record.get("status") == "retained" or not expires_at or expires_at > current:
                continue
            expired.append({
                "reader_id": record.get("reader_id"),
                "managed_device_id": record.get("managed_device_id"),
                "owner_incarnation_id": record.get("owner_incarnation_id"),
                "expired_at": current.isoformat(timespec="seconds"),
            })
            self._retain(record)
        if expired:
            await self._async_save()
        return expired

    @_serialized_vault_read
    async def async_export_recovery_ciphertext(self) -> dict[str, Any]:
        """Export ciphertext only for a same-install recovery snapshot.

        The installation key deliberately remains in its private store. This
        payload is useless on another installation and is never portable.
        """
        persisted = await self._vault_store.async_load()
        if persisted is None:
            persisted = {
                "version": VAULT_VERSION,
                "entries": {},
                "quarantine": {},
            }
        if (
            not isinstance(persisted, dict)
            or persisted.get("version") != VAULT_VERSION
            or not isinstance(persisted.get("entries"), dict)
            or not isinstance(persisted.get("quarantine", {}), dict)
        ):
            raise FingerprintVaultError("fingerprint_vault_recovery_invalid")
        return {
            "version": VAULT_VERSION,
            "entries": json.loads(json.dumps(persisted["entries"])),
            "quarantine": json.loads(json.dumps(persisted.get("quarantine", {}))),
        }

    @_serialized_vault_mutation
    async def async_import_recovery_ciphertext(self, payload: Any) -> None:
        """Replace ciphertext entries after validating their bounded shape."""
        if payload is None:
            return
        if not isinstance(payload, dict) or payload.get("version") != VAULT_VERSION:
            raise FingerprintVaultError("unsupported_fingerprint_vault_version")
        entries = payload.get("entries")
        if not isinstance(entries, dict) or len(entries) > 256:
            raise FingerprintVaultError("fingerprint_vault_recovery_invalid")
        normalized: dict[str, dict[str, str]] = {}
        for raw_ref, raw_entry in entries.items():
            ref = str(raw_ref or "").strip()
            if not ref or len(ref) > 128 or not isinstance(raw_entry, dict):
                raise FingerprintVaultError("fingerprint_vault_recovery_invalid")
            binding_id = str(raw_entry.get("binding_id") or "").strip()
            try:
                generation = int(raw_entry.get("generation"))
                nonce = base64.b64decode(str(raw_entry.get("nonce") or ""), validate=True)
                ciphertext = base64.b64decode(
                    str(raw_entry.get("ciphertext") or ""), validate=True
                )
            except (TypeError, ValueError, KeyError) as exc:
                raise FingerprintVaultError("fingerprint_vault_recovery_invalid") from exc
            if (
                not binding_id
                or len(binding_id) > 128
                or generation < 1
                or len(nonce) != 12
                or not (17 <= len(ciphertext) <= 512)
            ):
                raise FingerprintVaultError("fingerprint_vault_recovery_invalid")
            normalized[ref] = {
                "binding_id": binding_id,
                "generation": str(generation),
                "nonce": base64.b64encode(nonce).decode("ascii"),
                "ciphertext": base64.b64encode(ciphertext).decode("ascii"),
            }
        quarantine = self._normalize_quarantine(payload.get("quarantine") or {})
        if any(ref not in normalized for ref in quarantine):
            raise FingerprintVaultError("fingerprint_vault_recovery_invalid")
        self._entries = normalized
        self._quarantine = quarantine
        await self._async_save()

    @staticmethod
    def _store_payload(value: Any) -> dict[str, Any]:
        if not isinstance(value, dict):
            raise FingerprintVaultError("fingerprint_vault_recovery_invalid")
        nested = value.get("data")
        return dict(nested) if isinstance(nested, dict) else dict(value)

    @classmethod
    def _decode_external_recovery(
        cls,
        key_payload: Any,
        vault_payload: Any,
    ) -> tuple[bytes, dict[str, dict[str, str]], dict[str, FingerprintModuleSecret]]:
        key_data = cls._store_payload(key_payload)
        vault_data = cls._store_payload(vault_payload)
        try:
            source_key = base64.b64decode(str(key_data.get("key") or ""), validate=True)
        except Exception as exc:  # noqa: BLE001
            raise FingerprintVaultError("fingerprint_vault_key_invalid") from exc
        if (
            len(source_key) != 32
            or int(key_data.get("version") or 0) != VAULT_VERSION
            or int(vault_data.get("version") or 0) != VAULT_VERSION
        ):
            raise FingerprintVaultError("fingerprint_vault_recovery_invalid")
        entries = vault_data.get("entries")
        if not isinstance(entries, dict) or len(entries) > 256:
            raise FingerprintVaultError("fingerprint_vault_recovery_invalid")
        normalized: dict[str, dict[str, str]] = {}
        decoded: dict[str, FingerprintModuleSecret] = {}
        for raw_ref, raw_entry in entries.items():
            ref = str(raw_ref or "").strip()
            if not ref or len(ref) > 128 or not isinstance(raw_entry, dict):
                raise FingerprintVaultError("fingerprint_vault_recovery_invalid")
            binding_id = str(raw_entry.get("binding_id") or "").strip()
            try:
                generation = int(raw_entry.get("generation") or 0)
                nonce = base64.b64decode(str(raw_entry.get("nonce") or ""), validate=True)
                ciphertext = base64.b64decode(
                    str(raw_entry.get("ciphertext") or ""), validate=True
                )
                plaintext = AESGCM(source_key).decrypt(
                    nonce, ciphertext, cls._aad(ref, binding_id, generation)
                )
                secret = json.loads(plaintext.decode("utf-8"))
                password = int(secret["password"])
                address = int(secret["address"])
            except Exception as exc:  # noqa: BLE001
                raise FingerprintVaultError("fingerprint_vault_recovery_invalid") from exc
            if (
                not binding_id
                or len(binding_id) > 128
                or generation < 1
                or len(nonce) != 12
                or not (0 <= password <= 0xFFFFFFFF)
                or not (0 <= address <= 0xFFFFFFFF)
            ):
                raise FingerprintVaultError("fingerprint_vault_recovery_invalid")
            normalized[ref] = {
                "binding_id": binding_id,
                "generation": str(generation),
                "nonce": base64.b64encode(nonce).decode("ascii"),
                "ciphertext": base64.b64encode(ciphertext).decode("ascii"),
            }
            decoded[ref] = FingerprintModuleSecret(password=password, address=address)
        return source_key, normalized, decoded

    def preview_external_recovery(
        self,
        key_payload: Any,
        vault_payload: Any,
        *,
        allowed_entries: set[tuple[str, str, int]],
    ) -> dict[str, Any]:
        _source_key, entries, _decoded = self._decode_external_recovery(
            key_payload, vault_payload
        )
        matched = []
        conflicts = []
        ignored = []
        for ref, entry in entries.items():
            identity = (ref, entry["binding_id"], int(entry["generation"]))
            if identity not in allowed_entries:
                ignored.append(ref)
            elif ref in self._entries and self._key is not None:
                conflicts.append(ref)
            else:
                matched.append(ref)
        return {
            "matched_entries": len(matched),
            "preserved_conflicts": len(conflicts),
            "ignored_entries": len(ignored),
            "recovery_mode": self._key is None,
            "matched_refs": matched,
        }

    @_serialized_vault_mutation
    async def async_apply_external_recovery(
        self,
        key_payload: Any,
        vault_payload: Any,
        *,
        allowed_entries: set[tuple[str, str, int]],
    ) -> dict[str, Any]:
        source_key, source_entries, decoded = self._decode_external_recovery(
            key_payload, vault_payload
        )
        preview = self.preview_external_recovery(
            key_payload, vault_payload, allowed_entries=allowed_entries
        )
        selected = set(preview["matched_refs"])
        previous_key = self._key
        previous_entries = json.loads(json.dumps(self._entries))
        previous_quarantine = json.loads(json.dumps(self._quarantine))
        previous_reason = self._recovery_required_reason
        try:
            if self._key is None:
                self._key = source_key
                retained_entries: dict[str, dict[str, Any]] = {}
                for ref, entry in self._entries.items():
                    if not isinstance(entry, dict):
                        continue
                    try:
                        AESGCM(source_key).decrypt(
                            base64.b64decode(str(entry.get("nonce") or ""), validate=True),
                            base64.b64decode(str(entry.get("ciphertext") or ""), validate=True),
                            self._aad(
                                ref,
                                str(entry.get("binding_id") or ""),
                                int(entry.get("generation") or 0),
                            ),
                        )
                    except Exception:
                        continue
                    retained_entries[ref] = dict(entry)
                retained_entries.update({
                    ref: dict(source_entries[ref]) for ref in selected
                })
                self._entries = retained_entries
                self._quarantine = {
                    ref: record for ref, record in self._quarantine.items()
                    if ref in retained_entries
                }
                self._mutation_write_started = True
                await self._key_store.async_save({
                    "version": VAULT_VERSION,
                    "key": base64.b64encode(self._key).decode("ascii"),
                })
            else:
                for ref in selected:
                    entry = source_entries[ref]
                    secret = decoded[ref]
                    nonce = secrets.token_bytes(12)
                    ciphertext = AESGCM(self._key).encrypt(
                        nonce,
                        json.dumps({
                            "password": secret.password,
                            "address": secret.address,
                        }, sort_keys=True, separators=(",", ":")).encode("utf-8"),
                        self._aad(ref, entry["binding_id"], int(entry["generation"])),
                    )
                    self._entries[ref] = {
                        "binding_id": entry["binding_id"],
                        "generation": entry["generation"],
                        "nonce": base64.b64encode(nonce).decode("ascii"),
                        "ciphertext": base64.b64encode(ciphertext).decode("ascii"),
                    }
            self._recovery_required_reason = None
            await self._async_save()
        except BaseException:
            self._key = previous_key
            self._entries = previous_entries
            self._quarantine = previous_quarantine
            self._recovery_required_reason = previous_reason
            try:
                if previous_key is not None:
                    self._mutation_write_started = True
                    await self._key_store.async_save({
                        "version": VAULT_VERSION,
                        "key": base64.b64encode(previous_key).decode("ascii"),
                    })
                else:
                    remover = getattr(self._key_store, "async_remove", None)
                    self._mutation_write_started = True
                    if callable(remover):
                        await remover()
                    else:
                        await self._key_store.async_save({
                            "version": VAULT_VERSION, "key": None
                        })
                await self._async_save()
            except Exception:
                pass
            raise
        preview["_restored_refs"] = sorted(selected)
        preview.pop("matched_refs", None)
        return preview

    def transaction_snapshot(self) -> dict[str, Any]:
        """Capture private in-memory state for a same-process recovery rollback."""
        return {
            "key": self._key,
            "entries": json.loads(json.dumps(self._entries)),
            "quarantine": json.loads(json.dumps(self._quarantine)),
            "recovery_required_reason": self._recovery_required_reason,
        }

    @_serialized_vault_mutation
    async def async_restore_transaction_snapshot(self, snapshot: dict[str, Any]) -> None:
        self._key = snapshot.get("key")
        self._entries = json.loads(json.dumps(snapshot.get("entries") or {}))
        self._quarantine = json.loads(json.dumps(snapshot.get("quarantine") or {}))
        self._recovery_required_reason = snapshot.get("recovery_required_reason")
        self._mutation_write_started = True
        if self._key is None:
            remover = getattr(self._key_store, "async_remove", None)
            if callable(remover):
                await remover()
            else:
                await self._key_store.async_save({"version": VAULT_VERSION, "key": None})
        else:
            await self._key_store.async_save({
                "version": VAULT_VERSION,
                "key": base64.b64encode(self._key).decode("ascii"),
            })
        await self._async_save()
    @staticmethod
    def _recovery_package_key(passphrase: str, salt: bytes) -> bytes:
        if not (12 <= len(passphrase) <= 256):
            raise FingerprintVaultError("fingerprint_recovery_passphrase_invalid")
        return hashlib.scrypt(
            passphrase.encode("utf-8"),
            salt=salt,
            n=FINGERPRINT_RECOVERY_SCRYPT_N,
            r=FINGERPRINT_RECOVERY_SCRYPT_R,
            p=FINGERPRINT_RECOVERY_SCRYPT_P,
            dklen=32,
            maxmem=64 * 1024 * 1024,
        )

    async def async_export_recovery_package(self, passphrase: str) -> dict[str, Any]:
        if self._key is None:
            raise FingerprintVaultError("fingerprint_vault_recovery_required")
        salt = secrets.token_bytes(16)
        nonce = secrets.token_bytes(12)
        package_key = self._recovery_package_key(passphrase, salt)
        plaintext = json.dumps({
            "key": {
                "version": VAULT_VERSION,
                "key": base64.b64encode(self._key).decode("ascii"),
            },
            "vault": await self.async_export_recovery_ciphertext(),
        }, sort_keys=True, separators=(",", ":")).encode("utf-8")
        ciphertext = AESGCM(package_key).encrypt(
            nonce, plaintext, b"spike-fingerprint-recovery-v1"
        )
        return {
            "format": "spike_fingerprint_vault_recovery",
            "version": FINGERPRINT_RECOVERY_PACKAGE_VERSION,
            "kdf": {
                "name": "scrypt",
                "n": FINGERPRINT_RECOVERY_SCRYPT_N,
                "r": FINGERPRINT_RECOVERY_SCRYPT_R,
                "p": FINGERPRINT_RECOVERY_SCRYPT_P,
                "salt": base64.b64encode(salt).decode("ascii"),
            },
            "cipher": "AES-256-GCM",
            "nonce": base64.b64encode(nonce).decode("ascii"),
            "ciphertext": base64.b64encode(ciphertext).decode("ascii"),
        }

    @classmethod
    def decode_recovery_package(
        cls, package: Any, passphrase: str
    ) -> tuple[dict[str, Any], dict[str, Any]]:
        if not isinstance(package, dict) or package.get("version") != 1:
            raise FingerprintVaultError("fingerprint_recovery_package_invalid")
        kdf = package.get("kdf") if isinstance(package.get("kdf"), dict) else {}
        if (
            package.get("format") != "spike_fingerprint_vault_recovery"
            or package.get("cipher") != "AES-256-GCM"
            or kdf.get("name") != "scrypt"
            or int(kdf.get("n") or 0) != FINGERPRINT_RECOVERY_SCRYPT_N
            or int(kdf.get("r") or 0) != FINGERPRINT_RECOVERY_SCRYPT_R
            or int(kdf.get("p") or 0) != FINGERPRINT_RECOVERY_SCRYPT_P
        ):
            raise FingerprintVaultError("fingerprint_recovery_package_invalid")
        try:
            salt = base64.b64decode(str(kdf.get("salt") or ""), validate=True)
            nonce = base64.b64decode(str(package.get("nonce") or ""), validate=True)
            ciphertext = base64.b64decode(
                str(package.get("ciphertext") or ""), validate=True
            )
            if len(salt) != 16 or len(nonce) != 12 or not (17 <= len(ciphertext) <= 4 * 1024 * 1024):
                raise FingerprintVaultError("fingerprint_recovery_package_invalid")
            key = cls._recovery_package_key(passphrase, salt)
            plaintext = AESGCM(key).decrypt(
                nonce, ciphertext, b"spike-fingerprint-recovery-v1"
            )
            decoded = json.loads(plaintext.decode("utf-8"))
        except FingerprintVaultError:
            raise
        except Exception as exc:  # noqa: BLE001
            raise FingerprintVaultError("fingerprint_recovery_package_decrypt_failed") from exc
        if not isinstance(decoded, dict):
            raise FingerprintVaultError("fingerprint_recovery_package_invalid")
        return cls._store_payload(decoded.get("key")), cls._store_payload(decoded.get("vault"))


class PendingFingerprintMatches:
    """Bounded, single-use five-second match challenges."""

    def __init__(self) -> None:
        self._matches: dict[str, dict[str, Any]] = {}

    def _prune(self) -> None:
        now = utcnow()
        expired = [key for key, value in self._matches.items() if value["expires_at"] <= now]
        for key in expired:
            self._matches.pop(key, None)
        while len(self._matches) >= MAX_PENDING_MATCHES:
            self._matches.pop(next(iter(self._matches)), None)

    def issue(
        self, *, reader_id: str, managed_device_id: str, slot: int,
        confidence: int, nonce: str, context: dict[str, Any] | None = None,
        owner_incarnation_id: str = "", module_binding_id: str = "",
        generation: int = 0, boot_session: str = "", manifest_sequence: int = 0,
    ) -> dict:
        self._prune()
        nonce = str(nonce or "").strip()[:128]
        if not nonce:
            raise ValueError("fingerprint_scan_nonce_required")
        record = {
            "reader_id": str(reader_id),
            "managed_device_id": str(managed_device_id),
            "owner_incarnation_id": str(owner_incarnation_id),
            "module_binding_id": str(module_binding_id),
            "generation": max(0, int(generation)),
            "boot_session": str(boot_session),
            "manifest_sequence": max(0, int(manifest_sequence)),
            "slot": int(slot),
            "confidence": int(confidence),
            "nonce": nonce,
            "expires_at": utcnow() + timedelta(seconds=PENDING_MATCH_SECONDS),
            "context": dict(context or {}),
        }
        self._matches[nonce] = record
        return dict(record)

    def claim(
        self, *, nonce: str, reader_id: str, managed_device_id: str, slot: int,
        owner_incarnation_id: str | None = None,
        module_binding_id: str | None = None,
        generation: int | None = None,
        boot_session: str | None = None,
        manifest_sequence: int | None = None,
    ) -> dict | None:
        self._prune()
        record = self._matches.pop(str(nonce or "").strip(), None)
        if not record:
            return None
        if (
            not hmac.compare_digest(record["reader_id"], str(reader_id))
            or not hmac.compare_digest(record["managed_device_id"], str(managed_device_id))
            or int(record["slot"]) != int(slot)
        ):
            return None
        exact_checks = (
            ("owner_incarnation_id", owner_incarnation_id),
            ("module_binding_id", module_binding_id),
            ("boot_session", boot_session),
        )
        for field, expected in exact_checks:
            if expected is not None and not hmac.compare_digest(
                str(record.get(field) or ""), str(expected)
            ):
                return None
        if generation is not None and int(record.get("generation") or 0) != int(generation):
            return None
        if (
            manifest_sequence is not None
            and int(record.get("manifest_sequence") or 0) != int(manifest_sequence)
        ):
            return None
        return record

    def clear_device(self, managed_device_id: str) -> None:
        device_id = str(managed_device_id or "")
        for key in [
            key for key, value in self._matches.items()
            if value.get("managed_device_id") == device_id
        ]:
            self._matches.pop(key, None)

    def clear(self) -> None:
        """Discard every outstanding fingerprint authorization challenge."""
        self._matches.clear()
