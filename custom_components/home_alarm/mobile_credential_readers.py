"""Device-bound credential reader sessions for approved mobile alarm panels."""

from __future__ import annotations

import asyncio
import base64
import hashlib
import hmac
import json
import logging
import re
import secrets
from collections import OrderedDict
from datetime import datetime, timedelta, timezone
from functools import wraps
from typing import Any
from urllib.parse import unquote, urlsplit
from uuid import UUID

from .const import DOMAIN
from .mobile_secure_actions import _verify_es256
from .storage_compat import restore_mapping_roots_in_place, snapshot_mapping_roots


_LOGGER = logging.getLogger(__name__)

SESSION_SECONDS = 90
CHALLENGE_SECONDS = 30
ISSUANCE_SECONDS = 300
ISSUANCE_CLEANUP_RETRY_SECONDS = 300
MAX_SESSIONS = 32
MAX_CHALLENGES = 128
MAX_PRESENTATIONS = 256
_CHANNELS = {"qr", "nfc"}
_PURPOSES = {
    "runtime",
    "readiness_test",
    "enrollment_capture",
    "alias_link",
    "ndef_write_verify",
    "personal_request_scan",
    "tag_run",
}
_CAPABILITY_STATES = {
    "hardware": {"present", "absent", "unknown"},
    "platform_support": {"supported", "unsupported", "conditional", "unknown"},
    "permission": {"granted", "not_requested", "denied", "restricted", "not_applicable"},
    "readiness": {"ready", "disabled", "busy", "unavailable", "needs_setup", "unknown"},
}
# Credentials issued before the RUBISE rebrand carry the SPIKE prefix; they
# are printed or written on tags and stay valid.
_RUBISE_TOKEN_RE = re.compile(r"^(?:RUBISE|SPIKE)-CREDENTIAL:v1:[A-Za-z0-9_-]{43}$")
# Any other printed barcode or QR code: kept exactly as read (trimmed), so the
# same code always gives the same alias. A RUBISE token read this way maps to
# the same alias as ``rubise_opaque_v1``.
SCANNED_CODE_MAX_LENGTH = 512


class MobileCredentialReaderError(ValueError):
    """Stable, safe mobile credential-reader error."""

    def __init__(self, code: str) -> None:
        super().__init__(code)
        self.code = code


def _serialized_issuance(method):
    @wraps(method)
    async def wrapped(self, *args, **kwargs):
        async with self._issuance_lock:
            return await method(self, *args, **kwargs)
    return wrapped


def _now() -> datetime:
    return datetime.now(timezone.utc)


def _iso(value: datetime) -> str:
    return value.isoformat(timespec="milliseconds")


def _canonical(value: dict[str, Any]) -> bytes:
    return json.dumps(
        value, ensure_ascii=True, separators=(",", ":"), sort_keys=True
    ).encode("utf-8")


class MobileCredentialReaderService:
    """Owns bounded online reader sessions; CredentialManager owns authority."""

    def __init__(self, protocol) -> None:
        self.protocol = protocol
        self.devices = protocol.devices
        self.storage = protocol.storage
        self.hass = protocol.hass
        self._sessions: OrderedDict[str, dict[str, Any]] = OrderedDict()
        self._challenges: OrderedDict[str, dict[str, Any]] = OrderedDict()
        self._presentations: OrderedDict[str, dict[str, Any]] = OrderedDict()
        self._issuance_material: dict[str, str] = {}
        self._issuance_lock = asyncio.Lock()
        self._issuance_cleanup_timer: asyncio.TimerHandle | None = None
        self._issuance_cleanup_task: asyncio.Task | None = None

    def _credential_manager(self):
        manager = self.hass.data.get(DOMAIN, {}).get("credential_manager")
        if manager is None:
            raise MobileCredentialReaderError("credential_manager_unavailable")
        return manager

    def _record(self, profile_id: str, ha_user_id: str, *, shared: bool = True) -> dict:
        record = self.devices.require_for_connection(profile_id, ha_user_id)
        if record.get("status") != "active":
            raise MobileCredentialReaderError("device_not_active")
        if shared and record.get("usage_profile") != "shared_alarm_interface":
            raise MobileCredentialReaderError("alarm_panel_required")
        return record

    def require_panel(self, profile_id: str, ha_user_id: str) -> None:
        """Refuse anything but an active Alarm Panel.

        Issuing QR or NFC material is a panel tool: the app offers it only
        there, and the issued credential is meant for a panel's readers.
        """
        self._record(profile_id, ha_user_id)

    @staticmethod
    def _reader_id(record: dict, channel: str) -> str:
        digest = hashlib.sha256(str(record.get("device_id") or "").encode()).hexdigest()[:20]
        return f"mobile_{digest}_{channel}"

    def _reader(self, record: dict, channel: str, *, create: bool = False) -> dict | None:
        reader_id = self._reader_id(record, channel)
        reader = self.storage.find_credential_reader(reader_id)
        if reader or not create:
            return reader
        accepted = ["external_uid"] if channel == "qr" else ["external_uid", "ha_tag_id", "nfc_uid"]
        return self.storage.upsert_credential_reader({
            "reader_id": reader_id,
            "name": f"{record.get('device_name') or 'Mobile Alarm Panel'} {channel.upper()} reader",
            "enabled": False,
            "lifecycle_state": "disabled",
            "source_type": "companion_app",
            "source_binding": {
                "device_id": str(record.get("device_id") or ""),
                "profile_id": str(record.get("profile_id") or ""),
                "channel": channel,
                "normalization": "raw",
            },
            "owner_incarnation_id": str(record.get("device_id") or ""),
            "capabilities": {
                "accepted_formats": accepted,
                "credential_inputs": [channel],
                "normalization": "raw",
            },
            "operation_mode": "authenticate_pending_action",
            "trust_level": "untrusted",
            "security_capability": "untrusted",
            "authentication_policy": "tag_only",
            "authorization_policy": {"behavior": "authorize_next_action", "trust_level": "untrusted"},
            "allowed_user_roles": ["admin", "user"],
            "allowed_credential_kinds": ["tag_identity"],
            "scan_cooldown_seconds": 2,
            "enrollment_enabled": True,
        })

    async def report_capabilities(
        self, profile_id: str, ha_user_id: str, report: dict[str, Any]
    ) -> dict:
        record = self._record(profile_id, ha_user_id)
        channel = str(report.get("channel") or "").strip().lower()
        if channel not in _CHANNELS:
            raise MobileCredentialReaderError("reader_channel_invalid")
        bounded: dict[str, Any] = {"schema_version": 1, "channel": channel}
        for field, allowed in _CAPABILITY_STATES.items():
            value = str(report.get(field) or "unknown").strip().lower()
            bounded[field] = value if value in allowed else "unknown"
        bounded["local_enabled"] = bool(report.get("local_enabled"))
        bounded["reason_code"] = str(report.get("reason_code") or "")[:64] or None
        bounded["checked_at"] = _iso(_now())
        revision = int(report.get("capability_revision") or 0)
        bounded["capability_revision"] = max(0, min(revision, 2_147_483_647))
        reader = self._reader(record, channel, create=True)
        capabilities = dict(reader.get("capabilities") or {})
        previous = (
            capabilities.get("mobile_report")
            if isinstance(capabilities.get("mobile_report"), dict)
            else {}
        )
        previous_revision = int(previous.get("capability_revision") or 0)
        if bounded["capability_revision"] < previous_revision:
            return self._reader_projection(record, reader)
        if bounded["capability_revision"] == previous_revision and previous:
            comparable_previous = {
                key: value for key, value in previous.items() if key != "checked_at"
            }
            comparable_incoming = {
                key: value for key, value in bounded.items() if key != "checked_at"
            }
            if comparable_previous != comparable_incoming:
                raise MobileCredentialReaderError("capability_revision_conflict")
            return self._reader_projection(record, reader)
        capabilities["mobile_report"] = bounded
        updated = dict(reader)
        updated["capabilities"] = capabilities
        self.storage.upsert_credential_reader(updated)
        await self.storage.save(emit_event=False)
        return self._reader_projection(record, self._reader(record, channel))

    def catalog(self, profile_id: str, ha_user_id: str) -> dict:
        record = self._record(profile_id, ha_user_id)
        readers = [
            self._reader_projection(record, reader)
            for channel in sorted(_CHANNELS)
            if (reader := self._reader(record, channel)) is not None
        ]
        external = []
        device_id = str(record.get("device_id") or "")
        for reader in self._external_fingerprint_readers():
            linked_devices = {
                str(value)
                for value in (reader.get("mobile_panel_device_ids") or [])
                if str(value)
            }
            if device_id not in linked_devices:
                continue
            external.append(self._external_reader_projection(reader, linked=True))
        auth = self._credential_manager().credential_auth_session_public_payload()
        authorized_reader = None
        if isinstance(auth, dict):
            candidate = next(
                (reader for reader in external if reader.get("reader_id") == auth.get("reader_id")),
                None,
            )
            if candidate is not None:
                authorized_reader = {
                    "reader_id": auth.get("reader_id"),
                    "expires_at": auth.get("expires_at"),
                    "allowed_actions": list(auth.get("allowed_actions") or []),
                }
        return {
            "schema_version": 1,
            "device_id": record.get("device_id"),
            "security_epoch": int(record.get("security_epoch") or 0),
            "readers": readers,
            "linked_external_readers": external[:50],
            "external_credential_session": authorized_reader,
            "device_authentication": {
                "identifies_household_member": False,
                "description_code": "device_auth_not_person_identity",
            },
        }

    def external_reader_catalog(self, profile_id: str, ha_user_id: str) -> list[dict]:
        """Return safe external-reader choices for an authorized administrator."""
        record = self._record(profile_id, ha_user_id)
        device_id = str(record.get("device_id") or "")
        return [
            self._external_reader_projection(
                reader,
                linked=device_id in {
                    str(value)
                    for value in (reader.get("mobile_panel_device_ids") or [])
                    if str(value)
                },
            )
            for reader in self._external_fingerprint_readers()
        ][:50]

    async def set_external_reader_link(
        self, profile_id: str, ha_user_id: str, *, reader_id: str, linked: bool
    ) -> dict:
        """Bind an existing external reader to this panel control surface."""
        record = self._record(profile_id, ha_user_id)
        reader = self.storage.find_credential_reader(str(reader_id or ""))
        if not reader or reader not in self._external_fingerprint_readers():
            raise MobileCredentialReaderError("external_reader_not_available")
        updated = dict(reader)
        device_id = str(record.get("device_id") or "")
        linked_devices = {
            str(value)
            for value in (updated.get("mobile_panel_device_ids") or [])
            if str(value)
        }
        if linked:
            linked_devices.add(device_id)
        else:
            linked_devices.discard(device_id)
        updated["mobile_panel_device_ids"] = sorted(linked_devices)[:50]
        updated["mobile_panel_link_policy_configured"] = True
        roots = ("credential_identity", "credential_audit_log")
        snapshot = snapshot_mapping_roots(self.storage.data, roots)
        try:
            self.storage.upsert_credential_reader(updated)
            saved = await self.storage.save(emit_event=False)
            if saved is False:
                raise MobileCredentialReaderError(
                    "credential_persistence_unavailable"
                )
        except Exception:
            restore_mapping_roots_in_place(self.storage.data, snapshot, roots)
            raise
        return self._external_reader_projection(
            self.storage.find_credential_reader(str(reader_id)), linked=linked
        )

    def _external_fingerprint_readers(self) -> list[dict]:
        readers = []
        for reader in self.storage.get_credential_identity_registry().get("readers", []) or []:
            if not isinstance(reader, dict) or reader.get("source_type") == "companion_app":
                continue
            if str(reader.get("lifecycle_state") or "active") in {"removed", "replaced"}:
                continue
            capabilities = reader.get("capabilities") if isinstance(reader.get("capabilities"), dict) else {}
            if "fingerprint" not in set(capabilities.get("credential_inputs") or []):
                continue
            readers.append(reader)
        return readers

    @staticmethod
    def _external_reader_projection(reader: dict, *, linked: bool) -> dict:
        protection = (
            reader.get("fingerprint_module_protection")
            if isinstance(reader.get("fingerprint_module_protection"), dict)
            else {}
        )
        lifecycle = str(reader.get("lifecycle_state") or "active")
        trust = str((reader.get("authorization_policy") or {}).get("trust_level") or reader.get("trust_level") or "untrusted")
        protection_ready = not protection or str(
            protection.get("provisioning_state") or ""
        ) in {"inventory_verified", "protected_ready", "final_pair_verified"}
        ready = (
            bool(reader.get("enabled"))
            and lifecycle == "active"
            and trust in {"trusted_authentication", "trusted_direct_action"}
            and str(reader.get("security_capability") or "") in {"authentication", "direct_action"}
            and protection_ready
        )
        return {
                "reader_id": reader.get("reader_id"),
                "name": reader.get("name"),
                "enabled": bool(reader.get("enabled")),
                "readiness": "ready" if ready else "disabled",
                "kind": "external_fingerprint",
                "linked": bool(linked),
        }

    @staticmethod
    def _reader_projection(record: dict, reader: dict | None) -> dict:
        if not reader:
            return {}
        capabilities = reader.get("capabilities") if isinstance(reader.get("capabilities"), dict) else {}
        report = capabilities.get("mobile_report") if isinstance(capabilities.get("mobile_report"), dict) else {}
        policy = (
            reader.get("authorization_policy")
            if isinstance(reader.get("authorization_policy"), dict)
            else {}
        )
        trust = str(policy.get("trust_level") or reader.get("trust_level") or "untrusted")
        capability = str(reader.get("security_capability") or "untrusted")
        active = (
            bool(reader.get("enabled"))
            and str(reader.get("lifecycle_state") or "active") == "active"
            and trust in {"trusted_authentication", "trusted_direct_action"}
            and capability in {"authentication", "direct_action"}
        )
        return {
            "reader_id": reader.get("reader_id"),
            "name": reader.get("name"),
            "channel": (reader.get("source_binding") or {}).get("channel"),
            "enabled": bool(reader.get("enabled")),
            "server_authorized": active and record.get("usage_profile") == "shared_alarm_interface",
            "lifecycle_state": reader.get("lifecycle_state"),
            "security_capability": reader.get("security_capability"),
            "authorization_policy": dict(policy),
            "capability": dict(report),
        }

    def open_session(
        self, profile_id: str, ha_user_id: str, *, reader_id: str, purpose: str
    ) -> dict:
        record = self._record(profile_id, ha_user_id)
        self._purge()
        purpose = str(purpose or "").strip()
        if purpose not in _PURPOSES:
            raise MobileCredentialReaderError("reader_session_purpose_invalid")
        reader = self.storage.find_credential_reader(reader_id)
        expected_ids = {self._reader_id(record, channel) for channel in _CHANNELS}
        if not reader or reader_id not in expected_ids:
            raise MobileCredentialReaderError("reader_not_owned")
        if not reader.get("enabled") or reader.get("lifecycle_state") != "active":
            raise MobileCredentialReaderError("reader_not_approved")
        projection = self._reader_projection(record, reader)
        if not projection.get("server_authorized"):
            raise MobileCredentialReaderError("reader_not_trusted")
        for existing in self._sessions.values():
            if (
                existing.get("device_id") == record.get("device_id")
                and existing.get("reader_id") == reader_id
                and existing.get("expires_at") > _now()
            ):
                raise MobileCredentialReaderError("reader_busy")
        session_id = secrets.token_urlsafe(24)
        expires_at = _now() + timedelta(seconds=SESSION_SECONDS)
        self._sessions[session_id] = {
            "session_id": session_id,
            "device_id": record.get("device_id"),
            "profile_id": record.get("profile_id"),
            "security_epoch": int(record.get("security_epoch") or 0),
            "reader_id": reader_id,
            "purpose": purpose,
            "expires_at": expires_at,
        }
        while len(self._sessions) > MAX_SESSIONS:
            self._sessions.popitem(last=False)
        return {"schema_version": 1, "reader_session_id": session_id, "expires_at": _iso(expires_at)}

    def close_session(self, profile_id: str, ha_user_id: str, session_id: str) -> dict:
        record = self._record(profile_id, ha_user_id)
        session = self._sessions.get(str(session_id or ""))
        if session and hmac.compare_digest(str(session.get("device_id")), str(record.get("device_id"))):
            self._sessions.pop(str(session_id), None)
        return {"schema_version": 1, "closed": True}

    def presentation_challenge(
        self,
        profile_id: str,
        ha_user_id: str,
        *,
        session_id: str,
        presentation_id: str,
        credential_format: str,
        evidence_digest: str,
        requested_action: str | None = None,
        pending_action_id: str | None = None,
    ) -> dict:
        record, session = self._session(profile_id, ha_user_id, session_id)
        presentation_id = str(presentation_id or "").strip()
        digest = str(evidence_digest or "").strip().lower()
        if not presentation_id or len(presentation_id) > 128:
            raise MobileCredentialReaderError("presentation_id_invalid")
        if not re.fullmatch(r"[0-9a-f]{64}", digest):
            raise MobileCredentialReaderError("evidence_digest_invalid")
        expires_at = min(session["expires_at"], _now() + timedelta(seconds=CHALLENGE_SECONDS))
        for existing_id, existing in list(self._challenges.items()):
            if existing.get("reader_session_id") == session_id:
                self._challenges.pop(existing_id, None)
        payload = {
            "credential_format": str(credential_format or "")[:40],
            "device_id": record.get("device_id"),
            "evidence_digest": digest,
            "expires_at": _iso(expires_at),
            "pending_action_id": str(pending_action_id or "")[:128] or None,
            "presentation_id": presentation_id,
            "reader_id": session.get("reader_id"),
            "reader_session_id": session_id,
            "requested_action": str(requested_action or "")[:64] or None,
            "schema_version": 1,
            "security_epoch": int(record.get("security_epoch") or 0),
        }
        challenge_id = secrets.token_urlsafe(24)
        canonical = _canonical(payload)
        self._challenges[challenge_id] = {
            "canonical": canonical,
            "payload": payload,
            "device_id": record.get("device_id"),
            "reader_session_id": session_id,
            "expires_at": expires_at,
        }
        while len(self._challenges) > MAX_CHALLENGES:
            self._challenges.popitem(last=False)
        return {
            "schema_version": 1,
            "challenge_id": challenge_id,
            "challenge": base64.b64encode(canonical).decode("ascii"),
            "expires_at": _iso(expires_at),
        }

    def _verified_presentation(
        self,
        record: dict,
        session: dict,
        *,
        presentation_id: str,
        credential_format: str,
        credential_value: str,
        challenge_id: str,
        signature: str,
        requested_action: str | None,
        pending_action_id: str | None,
    ) -> tuple[dict, dict[str, Any]]:
        """Check that this panel signed this scan; return its reader and the scan."""
        value = str(credential_value or "").strip()
        if not value or len(value) > 2048:
            raise MobileCredentialReaderError("credential_format_unsupported")
        digest = hashlib.sha256(value.encode("utf-8")).hexdigest()
        challenge = self._challenges.pop(str(challenge_id or ""), None)
        if not challenge or challenge.get("expires_at") <= _now():
            raise MobileCredentialReaderError("presentation_challenge_expired")
        if not hmac.compare_digest(
            str(challenge.get("device_id") or ""),
            str(record.get("device_id") or ""),
        ):
            raise MobileCredentialReaderError("presentation_challenge_mismatch")
        expected = dict(challenge.get("payload") or {})
        comparisons = {
            "reader_session_id": session.get("session_id"),
            "presentation_id": str(presentation_id or ""),
            "credential_format": str(credential_format or ""),
            "evidence_digest": digest,
            "requested_action": str(requested_action or "")[:64] or None,
            "pending_action_id": str(pending_action_id or "")[:128] or None,
        }
        if any(expected.get(key) != value for key, value in comparisons.items()):
            raise MobileCredentialReaderError("presentation_challenge_mismatch")
        private = self.devices.data.get("devices", {}).get(record.get("device_id"), {})
        key = private.get("identity_key") if isinstance(private, dict) else None
        if not isinstance(key, dict):
            raise MobileCredentialReaderError("identity_key_unavailable")
        reason = _verify_es256(key, challenge["canonical"], str(signature or ""))
        if reason:
            raise MobileCredentialReaderError(reason.replace("widget", "identity"))
        reader = self.storage.find_credential_reader(str(session.get("reader_id") or ""))
        if not reader or not reader.get("enabled") or reader.get("lifecycle_state") != "active":
            raise MobileCredentialReaderError("reader_not_approved")
        if not self._reader_projection(record, reader).get("server_authorized"):
            raise MobileCredentialReaderError("reader_not_trusted")
        alias_kind, alias_format, normalized = self._decode_credential(credential_format, value)
        return reader, {
            "reader": reader,
            "reader_id": reader.get("reader_id"),
            "reader_channel": (reader.get("source_binding") or {}).get("channel"),
            "source_type": "companion_app",
            "source": "mobile_alarm_panel",
            "source_device_id": record.get("device_id"),
            "alias_kind": alias_kind,
            "alias_format": alias_format,
            "normalization": "raw" if alias_format != "nfc_uid" else "upper_hex",
            "value": normalized,
            "event_id": str(presentation_id),
            "scan_nonce": str(presentation_id),
            "scan_contract_version": 1,
            "expires_at": expected.get("expires_at"),
        }

    async def identify(
        self,
        profile_id: str,
        ha_user_id: str,
        *,
        run_id: str,
        session_id: str,
        presentation_id: str,
        credential_format: str,
        credential_value: str,
        challenge_id: str,
        signature: str,
    ) -> tuple[dict | None, str | None]:
        """Say who holds a personal tag, for one tag run, without acting on it."""
        record, session = self._session(profile_id, ha_user_id, session_id)
        if session.get("purpose") != "tag_run":
            raise MobileCredentialReaderError("reader_session_purpose_invalid")
        _reader, presentation = self._verified_presentation(
            record,
            session,
            presentation_id=presentation_id,
            credential_format=credential_format,
            credential_value=credential_value,
            challenge_id=challenge_id,
            signature=signature,
            requested_action=None,
            pending_action_id=run_id,
        )
        return await self._credential_manager().async_identify_tag_holder(presentation)

    async def present(
        self,
        profile_id: str,
        ha_user_id: str,
        *,
        session_id: str,
        presentation_id: str,
        credential_format: str,
        credential_value: str,
        challenge_id: str,
        signature: str,
        requested_action: str | None = None,
        pending_action_id: str | None = None,
    ) -> dict:
        record, session = self._session(profile_id, ha_user_id, session_id)
        presentation_key = f"{record.get('device_id')}:{presentation_id}"
        existing = self._presentations.get(presentation_key)
        if existing:
            return dict(existing)
        reader, presentation = self._verified_presentation(
            record,
            session,
            presentation_id=presentation_id,
            credential_format=credential_format,
            credential_value=credential_value,
            challenge_id=challenge_id,
            signature=signature,
            requested_action=requested_action,
            pending_action_id=pending_action_id,
        )
        purpose = session.get("purpose")
        if purpose == "tag_run" or ((requested_action or pending_action_id) and purpose != "runtime"):
            raise MobileCredentialReaderError("reader_session_purpose_invalid")
        manager = self._credential_manager()
        feedback_before = manager.credential_feedback_public_payload() or {}
        expected_device = {
            "device_id": str(record.get("device_id") or ""),
            "profile_id": str(record.get("profile_id") or ""),
            "ha_user_id": str(record.get("ha_user_id") or ""),
            "status": str(record.get("status") or ""),
            "usage_profile": str(record.get("usage_profile") or ""),
            "security_epoch": int(record.get("security_epoch") or 0),
        }

        def mobile_authority_guard():
            current = self.devices.data.get("devices", {}).get(
                expected_device["device_id"]
            )
            if not isinstance(current, dict):
                return "mobile_panel_unavailable"
            for field in (
                "profile_id",
                "ha_user_id",
                "status",
                "usage_profile",
                "security_epoch",
            ):
                current_value = (
                    int(current.get(field) or 0)
                    if field == "security_epoch"
                    else str(current.get(field) or "")
                )
                if current_value != expected_device[field]:
                    return "mobile_panel_authority_changed"
            if current.get("status") != "active":
                return "mobile_panel_unavailable"
            if current.get("usage_profile") != "shared_alarm_interface":
                return "alarm_panel_required"
            return None

        await manager.async_process_credential_presentation({
            **presentation,
            "requested_action": requested_action,
            "pending_action_id": pending_action_id,
            "authority_guard": mobile_authority_guard,
        })
        consume_feedback = getattr(manager, "consume_reader_feedback", None)
        feedback = (
            consume_feedback(record.get("device_id"), presentation_id)
            if callable(consume_feedback)
            else None
        ) or manager.credential_feedback_public_payload() or {}
        if not callable(consume_feedback) and feedback.get("feedback_id") == feedback_before.get("feedback_id"):
            feedback = {}
        elif (
            pending_action_id
            and feedback.get("pending_action_id")
            and not hmac.compare_digest(
                str(feedback.get("pending_action_id")), str(pending_action_id)
            )
        ):
            feedback = {}
        result = {
            "schema_version": 1,
            "presentation_id": str(presentation_id),
            "result": str(feedback.get("result") or "processed"),
            "effective_behavior": str((reader.get("authorization_policy") or {}).get("behavior") or "identify_only"),
            "effective_action": feedback.get("action"),
            "reason_code": str(feedback.get("reason") or "processed"),
            "operator_display": None,
            "request_id": feedback.get("pending_action_id"),
            "retryable": False,
        }
        self._presentations[presentation_key] = result
        while len(self._presentations) > MAX_PRESENTATIONS:
            self._presentations.popitem(last=False)
        return dict(result)

    @staticmethod
    def _decode_credential(credential_format: str, value: str) -> tuple[str, str, str]:
        fmt = str(credential_format or "").strip()
        if fmt == "rubise_opaque_v1" and _RUBISE_TOKEN_RE.fullmatch(value):
            return "external_uid", "external_uid", value
        if fmt == "ha_tag_v1":
            tag_id = MobileCredentialReaderService._ha_tag_id(value)
            if tag_id:
                return "home_assistant_tag", "ha_tag_id", tag_id
        if fmt == "nfc_uid_v1":
            compact = re.sub(r"[^0-9A-Fa-f]", "", value).upper()
            if 8 <= len(compact) <= 64 and len(compact) % 2 == 0:
                return "hardware_uid", "nfc_uid", compact
        if fmt == "scanned_code_v1":
            code = str(value or "").strip()
            if 1 <= len(code) <= SCANNED_CODE_MAX_LENGTH and code.isprintable():
                return "external_uid", "external_uid", code
        raise MobileCredentialReaderError("credential_format_unsupported")

    @staticmethod
    def _ha_tag_id(value: str) -> str:
        """Parse only a UUID or the documented Home Assistant tag URL."""
        raw = str(value or "").strip()
        try:
            return str(UUID(raw))
        except (ValueError, AttributeError, TypeError):
            pass
        try:
            parsed = urlsplit(raw)
        except ValueError:
            return ""
        if (
            parsed.scheme != "https"
            or parsed.hostname != "www.home-assistant.io"
            or parsed.username is not None
            or parsed.password is not None
            or parsed.port not in (None, 443)
            or parsed.query
            or parsed.fragment
        ):
            return ""
        prefix = "/tag/"
        if not parsed.path.startswith(prefix) or parsed.path.count("/") != 2:
            return ""
        try:
            tag_id = unquote(parsed.path[len(prefix):], errors="strict")
            return str(UUID(tag_id))
        except (ValueError, UnicodeError, TypeError):
            return ""

    @_serialized_issuance
    async def issue_opaque_credential(
        self,
        *,
        user_id: str,
        label: str,
        allowed_actions: list[str] | None = None,
        state_aware_arm_action: str = "arm_away",
        actor: str,
        request_id: str | None = None,
    ) -> dict:
        self._credential_manager()
        await self._purge_expired_issuances()
        request_id = str(request_id or "")[:128] or secrets.token_urlsafe(16)
        request_digest = hashlib.sha256(_canonical({
            "user_id": str(user_id or ""),
            "label": str(label or "RUBISE credential")[:120],
            "allowed_actions": allowed_actions,
            "state_aware_arm_action": state_aware_arm_action,
            "actor": str(actor or "")[:128],
        })).hexdigest()
        registry = self.storage.get_credential_identity_registry()
        existing = next(
            (
                row for row in registry.get("mobile_issuances", []) or []
                if isinstance(row, dict)
                and row.get("actor") == str(actor or "")[:128]
                and hmac.compare_digest(str(row.get("request_id") or ""), request_id)
            ),
            None,
        )
        if existing:
            if not hmac.compare_digest(str(existing.get("request_digest") or ""), request_digest):
                raise MobileCredentialReaderError("credential_issuance_request_conflict")
            if existing.get("status") != "prepared":
                return self._issuance_projection(existing)
            material = self._issuance_material.get(str(existing.get("issuance_id") or ""))
            if not material:
                await self._abandon_issuance(existing, reason="material_unavailable")
                raise MobileCredentialReaderError("credential_issuance_material_unavailable")
            return {
                **self._issuance_projection(existing),
                "label": existing.get("label"),
                "credential_format": "rubise_opaque_v1",
                "credential_value": material,
                "display_once": True,
            }
        registry = self.storage.get_credential_identity_registry()
        if len(registry.get("mobile_issuances", []) or []) >= 250:
            raise MobileCredentialReaderError("credential_issuance_capacity_reached")
        secret = secrets.token_urlsafe(32)
        roots = ("credential_identity", "credential_audit_log")
        snapshot = snapshot_mapping_roots(self.storage.data, roots)
        try:
            identity = self.storage.add_credential_identity(
                user_id,
                label=str(label or "RUBISE credential")[:120],
                credential_type="tag",
                allowed_actions=allowed_actions,
                direct_action_type="state_aware",
                state_aware_arm_action=state_aware_arm_action,
            )
            material = f"RUBISE-CREDENTIAL:v1:{secret}"
            alias = self.storage.add_credential_alias(
                identity["credential_id"],
                kind="external_uid",
                value_format="external_uid",
                value=material,
                normalization="raw",
                source="mobile_qr_issuance",
                verified=False,
            )
            self.storage.update_credential_identity(
                identity["credential_id"], enabled=False
            )
            issuance_id = secrets.token_urlsafe(24)
            expires_at = _now() + timedelta(seconds=ISSUANCE_SECONDS)
            registry = self.storage.get_credential_identity_registry()
            issuances = registry.setdefault("mobile_issuances", [])
            issuances.append({
                "issuance_id": issuance_id,
                "credential_id": identity.get("credential_id"),
                "alias_id": alias.get("alias_id"),
                "status": "prepared",
                "created_at": _iso(_now()),
                "expires_at": _iso(expires_at),
                "actor": str(actor or "")[:128],
                "request_id": request_id,
                "request_digest": request_digest,
                "label": identity.get("label"),
            })
            registry["mobile_issuances"] = issuances[-250:]
            await self.storage.log_credential_audit(
                "credential_issuance_prepared",
                extra={
                    "credential_id": identity.get("credential_id"),
                    "credential_label": identity.get("label"),
                    "alias_id": alias.get("alias_id"),
                    "user_id": user_id,
                    "source": "mobile_qr_issuance",
                    "confirmed_by": actor,
                },
                emit_config_changed=True,
                changed_domains={"users", "credentials"},
                change_source="mobile_credential_issuance",
            )
        except Exception:
            restore_mapping_roots_in_place(self.storage.data, snapshot, roots)
            raise
        self._issuance_material[issuance_id] = material
        self.schedule_issuance_cleanup()
        return {
            "schema_version": 1,
            "credential_id": identity.get("credential_id"),
            "alias_id": alias.get("alias_id"),
            "issuance_id": issuance_id,
            "label": identity.get("label"),
            "credential_format": "rubise_opaque_v1",
            "credential_value": material,
            "display_once": True,
            "status": "prepared",
            "expires_at": _iso(expires_at),
        }

    @_serialized_issuance
    async def confirm_opaque_credential(
        self, *, issuance_id: str, credential_value: str, actor: str
    ) -> dict:
        material = str(credential_value or "").strip()
        if not _RUBISE_TOKEN_RE.fullmatch(material):
            raise MobileCredentialReaderError("credential_format_unsupported")
        # Hashing reads the registry and so rebuilds its rows. Do it before
        # taking the alias that is marked as verified below.
        expected_hash = self.storage.credential_value_hash(
            "external_uid", "external_uid", material, "raw"
        )
        registry = self.storage.get_credential_identity_registry()
        issuance = next(
            (
                row for row in registry.get("mobile_issuances", []) or []
                if isinstance(row, dict)
                and hmac.compare_digest(
                    str(row.get("issuance_id") or ""), str(issuance_id or "")
                )
            ),
            None,
        )
        if not issuance:
            raise MobileCredentialReaderError("credential_issuance_not_found")
        identity = self.storage.get_credential_identity_by_id(
            issuance.get("credential_id")
        )
        alias = next(
            (
                row for row in (identity or {}).get("aliases", []) or []
                if row.get("alias_id") == issuance.get("alias_id")
            ),
            None,
        )
        if not alias or not hmac.compare_digest(
            str(alias.get("value_hash") or ""), expected_hash
        ):
            raise MobileCredentialReaderError("credential_issuance_verification_failed")
        if issuance.get("status") == "active":
            return self._issuance_projection(issuance)
        if issuance.get("status") != "prepared":
            raise MobileCredentialReaderError("credential_issuance_not_active")
        try:
            expires_at = datetime.fromisoformat(str(issuance.get("expires_at")))
        except (TypeError, ValueError):
            expires_at = _now()
        if expires_at <= _now():
            await self._abandon_issuance(issuance, reason="expired")
            raise MobileCredentialReaderError("credential_issuance_expired")
        roots = ("credential_identity", "credential_audit_log")
        snapshot = snapshot_mapping_roots(self.storage.data, roots)
        try:
            alias["verified"] = True
            self.storage.update_credential_identity(
                issuance["credential_id"], enabled=True
            )
            issuance["status"] = "active"
            issuance["confirmed_at"] = _iso(_now())
            issuance["confirmed_by"] = str(actor or "")[:128]
            await self.storage.log_credential_audit(
                "credential_issued",
                extra={
                    "credential_id": issuance.get("credential_id"),
                    "alias_id": issuance.get("alias_id"),
                    "source": "mobile_qr_issuance",
                    "confirmed_by": actor,
                },
                emit_config_changed=True,
                changed_domains={"users", "credentials"},
                change_source="mobile_credential_issuance_confirm",
            )
        except Exception:
            restore_mapping_roots_in_place(self.storage.data, snapshot, roots)
            raise
        self._issuance_material.pop(str(issuance_id or ""), None)
        return self._issuance_projection(issuance)

    @_serialized_issuance
    async def cancel_opaque_credential(
        self, *, issuance_id: str, actor: str
    ) -> dict:
        registry = self.storage.get_credential_identity_registry()
        issuance = next(
            (row for row in registry.get("mobile_issuances", []) or []
             if isinstance(row, dict) and row.get("issuance_id") == issuance_id),
            None,
        )
        if not issuance:
            raise MobileCredentialReaderError("credential_issuance_not_found")
        if issuance.get("status") == "active":
            raise MobileCredentialReaderError("credential_issuance_already_active")
        if issuance.get("status") != "cancelled":
            roots = ("credential_identity", "credential_audit_log")
            snapshot = snapshot_mapping_roots(self.storage.data, roots)
            try:
                try:
                    self.storage.delete_credential_identity(issuance.get("credential_id"))
                except KeyError:
                    pass
                issuance["status"] = "cancelled"
                issuance["cancelled_at"] = _iso(_now())
                issuance["cancelled_by"] = str(actor or "")[:128]
                await self.storage.log_credential_audit(
                    "credential_issuance_cancelled",
                    extra={"credential_id": issuance.get("credential_id"), "confirmed_by": actor},
                    emit_config_changed=True,
                    changed_domains={"users", "credentials"},
                    change_source="mobile_credential_issuance_cancel",
                )
            except Exception:
                restore_mapping_roots_in_place(self.storage.data, snapshot, roots)
                raise
        self._issuance_material.pop(str(issuance_id or ""), None)
        return self._issuance_projection(issuance)

    @staticmethod
    def _issuance_projection(issuance: dict) -> dict:
        return {
            "schema_version": 1,
            "issuance_id": issuance.get("issuance_id"),
            "credential_id": issuance.get("credential_id"),
            "alias_id": issuance.get("alias_id"),
            "status": issuance.get("status"),
            "expires_at": issuance.get("expires_at"),
        }

    def _session(self, profile_id: str, ha_user_id: str, session_id: str) -> tuple[dict, dict]:
        record = self._record(profile_id, ha_user_id)
        self._purge()
        session = self._sessions.get(str(session_id or ""))
        if not session:
            raise MobileCredentialReaderError("reader_session_expired")
        private = self.devices.data.get("devices", {}).get(record.get("device_id"), {})
        expected = {
            "device_id": record.get("device_id"),
            "profile_id": record.get("profile_id"),
            "security_epoch": int(private.get("security_epoch") or 0),
        }
        if any(session.get(key) != value for key, value in expected.items()):
            self._sessions.pop(str(session_id), None)
            raise MobileCredentialReaderError("reader_session_invalidated")
        return record, session

    def _purge(self) -> None:
        now = _now()
        for collection in (self._sessions, self._challenges):
            for key, row in list(collection.items()):
                if row.get("expires_at") <= now:
                    collection.pop(key, None)

    def schedule_issuance_cleanup(self, *, retry: bool = False) -> None:
        """Remove codes nobody confirmed when they expire, also after a restart."""
        if self._issuance_cleanup_timer is not None:
            self._issuance_cleanup_timer.cancel()
            self._issuance_cleanup_timer = None
        registry = self.storage.get_credential_identity_registry()
        expiries = []
        for row in registry.get("mobile_issuances", []) or []:
            if isinstance(row, dict) and row.get("status") == "prepared":
                try:
                    expiries.append(datetime.fromisoformat(str(row.get("expires_at"))))
                except ValueError:
                    expiries.append(_now())
        if not expiries:
            return
        delay = max(0.0, (min(expiries) - _now()).total_seconds()) + 1
        if retry:
            delay = max(delay, ISSUANCE_CLEANUP_RETRY_SECONDS)
        self._issuance_cleanup_timer = asyncio.get_running_loop().call_later(
            delay, self._start_issuance_cleanup
        )

    def _start_issuance_cleanup(self) -> None:
        self._issuance_cleanup_timer = None
        self._issuance_cleanup_task = asyncio.create_task(self._async_cleanup_issuances())

    async def _async_cleanup_issuances(self) -> None:
        failed = False
        try:
            async with self._issuance_lock:
                await self._purge_expired_issuances()
        except Exception as exc:  # noqa: BLE001 - the unused code is disabled; try again later
            failed = True
            _LOGGER.warning(
                "home_alarm: removing expired QR credentials will be retried error_type=%s",
                type(exc).__name__,
            )
        self.schedule_issuance_cleanup(retry=failed)

    async def async_close(self) -> None:
        if self._issuance_cleanup_timer is not None:
            self._issuance_cleanup_timer.cancel()
            self._issuance_cleanup_timer = None
        task, self._issuance_cleanup_task = self._issuance_cleanup_task, None
        if task is not None and not task.done():
            task.cancel()
            await asyncio.gather(task, return_exceptions=True)

    async def _purge_expired_issuances(self) -> None:
        registry = self.storage.get_credential_identity_registry()
        roots = ("credential_identity", "credential_audit_log")
        snapshot = snapshot_mapping_roots(self.storage.data, roots)
        material_snapshot = dict(self._issuance_material)
        changed = False
        for issuance in list(registry.get("mobile_issuances", []) or []):
            if not isinstance(issuance, dict) or issuance.get("status") != "prepared":
                continue
            try:
                expires_at = datetime.fromisoformat(str(issuance.get("expires_at")))
            except (TypeError, ValueError):
                expires_at = _now()
            if expires_at <= _now():
                await self._abandon_issuance(
                    issuance, reason="expired", persist=False
                )
                changed = True
        issuances = [
            row
            for row in (registry.get("mobile_issuances", []) or [])
            if isinstance(row, dict)
        ]
        prepared = [row for row in issuances if row.get("status") == "prepared"]
        prepared_ids = {str(row.get("issuance_id") or "") for row in prepared}
        for issuance_id in set(self._issuance_material) - prepared_ids:
            self._issuance_material.pop(issuance_id)
        terminal = [row for row in issuances if row.get("status") != "prepared"]
        terminal_limit = max(0, 249 - len(prepared))
        retained = prepared + (terminal[-terminal_limit:] if terminal_limit else [])
        if len(retained) != len(issuances):
            registry["mobile_issuances"] = retained
            changed = True
        if changed:
            try:
                saved = await self.storage.save(emit_event=False)
                if saved is False:
                    raise MobileCredentialReaderError(
                        "credential_persistence_unavailable"
                    )
            except Exception:
                restore_mapping_roots_in_place(self.storage.data, snapshot, roots)
                self._issuance_material = material_snapshot
                raise

    async def _abandon_issuance(
        self, issuance: dict, *, reason: str, persist: bool = True
    ) -> None:
        roots = ("credential_identity", "credential_audit_log")
        snapshot = (
            snapshot_mapping_roots(self.storage.data, roots) if persist else None
        )
        credential_id = str(issuance.get("credential_id") or "")
        if credential_id:
            try:
                self.storage.delete_credential_identity(credential_id)
            except KeyError:
                pass
        issuance["status"] = "expired" if reason == "expired" else "abandoned"
        issuance["closed_at"] = _iso(_now())
        issuance["close_reason"] = str(reason)[:64]
        if persist:
            try:
                saved = await self.storage.save(emit_event=False)
                if saved is False:
                    raise MobileCredentialReaderError(
                        "credential_persistence_unavailable"
                    )
            except Exception:
                restore_mapping_roots_in_place(self.storage.data, snapshot, roots)
                raise
        self._issuance_material.pop(str(issuance.get("issuance_id") or ""), None)


def service_for(protocol) -> MobileCredentialReaderService:
    service = getattr(protocol, "_mobile_credential_reader_service", None)
    if service is None:
        service = MobileCredentialReaderService(protocol)
        protocol._mobile_credential_reader_service = service
    return service
