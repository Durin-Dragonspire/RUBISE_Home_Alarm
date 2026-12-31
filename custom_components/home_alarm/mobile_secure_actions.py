"""One-use, context-bound authorization challenges for RUBISE mobile actions."""

from __future__ import annotations

import base64
import binascii
import hashlib
import json
import secrets
import weakref
from collections import OrderedDict
from datetime import datetime, timedelta, timezone

from cryptography.exceptions import InvalidSignature
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import ec


CHALLENGE_TTL_SECONDS = 90
MAX_CHALLENGES = 128


class MobileSecureActionError(ValueError):
    def __init__(self, code: str) -> None:
        super().__init__(code)
        self.code = code


class MobileSecureActionAuthority:
    """Issues and verifies single-use ES256 challenges for one device/action."""

    def __init__(self, devices, *, key_purpose: str = "action", max_per_device: int | None = None) -> None:
        self.devices = devices
        self._key_field = f"{key_purpose}_key"
        self._max_per_device = max_per_device
        self._challenges: OrderedDict[str, dict] = OrderedDict()

    def challenge_deadline(self, challenge_id) -> datetime | None:
        """Capture the verified challenge's deadline before its one-use claim."""
        return self._challenges.get(str(challenge_id or ""), {}).get("expires_at")

    def issue(
        self,
        *,
        record: dict,
        ha_user_id: str,
        server_generation: str,
        alarm_revision: int,
        action: str,
    ) -> dict:
        stored = self.devices.data.get("devices", {}).get(record.get("device_id"), {})
        if not isinstance(stored, dict) or not isinstance(stored.get(self._key_field), dict):
            raise MobileSecureActionError(f"{self._key_field}_unavailable")
        now = datetime.now(timezone.utc)
        expires = now + timedelta(seconds=CHALLENGE_TTL_SECONDS)
        challenge_id = secrets.token_urlsafe(24)
        payload = {
            "action": action,
            "alarm_revision": alarm_revision,
            "challenge_id": challenge_id,
            "expires_at": expires.isoformat(timespec="milliseconds"),
            "nonce": secrets.token_urlsafe(32),
            "profile_id": record["profile_id"],
            "schema_version": 1,
            "security_epoch": int(stored.get("security_epoch", 0)),
            "server_generation": server_generation,
        }
        canonical = json.dumps(
            payload, ensure_ascii=True, separators=(",", ":"), sort_keys=True
        ).encode("utf-8")
        self._purge(now)
        if self._max_per_device is not None:
            # One phone asking repeatedly cannot push out another phone's challenge.
            own = [key for key, row in self._challenges.items() if row.get("device_id") == record["device_id"]]
            for key in own[:max(0, len(own) - self._max_per_device + 1)]:
                self._challenges.pop(key, None)
        self._challenges[challenge_id] = {
            "canonical": canonical,
            "device_id": record["device_id"],
            "ha_user_id": ha_user_id,
            "profile_id": record["profile_id"],
            "security_epoch": int(stored.get("security_epoch", 0)),
            "server_generation": server_generation,
            "alarm_revision": alarm_revision,
            "action": action,
            "expires_at": expires,
        }
        while len(self._challenges) > MAX_CHALLENGES:
            self._challenges.popitem(last=False)
        return {
            "schema_version": 1,
            "challenge_id": challenge_id,
            "challenge": base64.b64encode(canonical).decode("ascii"),
            "expires_at": expires.isoformat(timespec="milliseconds"),
        }

    def verify(
        self,
        *,
        record: dict,
        ha_user_id: str,
        server_generation: str,
        alarm_revision: int,
        action: str,
        authorization: dict,
    ) -> str | None:
        challenge_id = str(authorization.get("challenge_id") or "").strip()
        signature_text = str(authorization.get("signature") or "").strip()
        if not challenge_id or len(challenge_id) > 128:
            return "invalid_action_challenge"
        if not signature_text or len(signature_text) > 1024:
            return "invalid_action_signature"
        self._purge()
        challenge = self._challenges.pop(challenge_id, None)
        if not isinstance(challenge, dict):
            return "action_challenge_expired"
        stored = self.devices.data.get("devices", {}).get(record.get("device_id"), {})
        current_epoch = (
            int(stored.get("security_epoch", 0))
            if isinstance(stored, dict)
            else -1
        )
        expected = {
            "device_id": record.get("device_id"),
            "ha_user_id": ha_user_id,
            "profile_id": record.get("profile_id"),
            "security_epoch": current_epoch,
            "server_generation": server_generation,
            "alarm_revision": alarm_revision,
            "action": action,
        }
        if any(challenge.get(key) != value for key, value in expected.items()):
            return "action_challenge_mismatch"

        key_record = stored.get(self._key_field) if isinstance(stored, dict) else None
        if not isinstance(key_record, dict):
            return f"{self._key_field}_unavailable"
        try:
            public_bytes = base64.b64decode(key_record.get("public_key", ""), validate=True)
            signature = base64.b64decode(signature_text, validate=True)
            algorithm = key_record.get("algorithm")
            if algorithm == "ES256_DER":
                public_key = serialization.load_der_public_key(public_bytes)
            elif algorithm == "ES256_X963":
                public_key = ec.EllipticCurvePublicKey.from_encoded_point(
                    ec.SECP256R1(), public_bytes
                )
            else:
                return "unsupported_key_algorithm"
            if not isinstance(public_key, ec.EllipticCurvePublicKey) or not isinstance(
                public_key.curve, ec.SECP256R1
            ):
                return "invalid_action_key"
            public_key.verify(
                signature, challenge["canonical"], ec.ECDSA(hashes.SHA256())
            )
        except (ValueError, TypeError, binascii.Error, InvalidSignature):
            return "invalid_action_signature"
        return None

    def _purge(self, now: datetime | None = None) -> None:
        now = now or datetime.now(timezone.utc)
        expired = [
            challenge_id
            for challenge_id, challenge in self._challenges.items()
            if challenge.get("expires_at") <= now
        ]
        for challenge_id in expired:
            self._challenges.pop(challenge_id, None)


class MobileKeyRotationAuthority:
    """Issues one-use recovery-key proofs bound to a replacement action key."""

    def __init__(self, devices) -> None:
        self.devices = devices
        self._challenges: OrderedDict[str, dict] = OrderedDict()

    def issue(
        self,
        *,
        record: dict,
        ha_user_id: str,
        server_generation: str,
        candidate: dict,
    ) -> dict:
        stored = self.devices.data.get("devices", {}).get(record.get("device_id"), {})
        if not isinstance(stored, dict) or not isinstance(stored.get("recovery_key"), dict):
            raise MobileSecureActionError("recovery_key_unavailable")
        now = datetime.now(timezone.utc)
        expires = now + timedelta(seconds=CHALLENGE_TTL_SECONDS)
        challenge_id = secrets.token_urlsafe(24)
        candidate_digest = hashlib.sha256(
            json.dumps(candidate, ensure_ascii=True, separators=(",", ":"), sort_keys=True).encode("utf-8")
        ).hexdigest()
        payload = {
            "candidate_digest": candidate_digest,
            "challenge_id": challenge_id,
            "expires_at": expires.isoformat(timespec="milliseconds"),
            "nonce": secrets.token_urlsafe(32),
            "operation": "replace_action_key",
            "profile_id": record["profile_id"],
            "schema_version": 1,
            "security_epoch": int(stored.get("security_epoch", 0)),
            "server_generation": server_generation,
        }
        canonical = json.dumps(
            payload, ensure_ascii=True, separators=(",", ":"), sort_keys=True
        ).encode("utf-8")
        self._purge(now)
        self._challenges[challenge_id] = {
            "canonical": canonical,
            "candidate_digest": candidate_digest,
            "device_id": record["device_id"],
            "ha_user_id": ha_user_id,
            "profile_id": record["profile_id"],
            "security_epoch": int(stored.get("security_epoch", 0)),
            "server_generation": server_generation,
            "expires_at": expires,
        }
        while len(self._challenges) > MAX_CHALLENGES:
            self._challenges.popitem(last=False)
        return {
            "schema_version": 1,
            "challenge_id": challenge_id,
            "challenge": base64.b64encode(canonical).decode("ascii"),
            "expires_at": expires.isoformat(timespec="milliseconds"),
        }

    def verify(
        self,
        *,
        record: dict,
        ha_user_id: str,
        server_generation: str,
        candidate: dict,
        authorization: dict,
    ) -> str | None:
        challenge_id = str(authorization.get("challenge_id") or "").strip()
        signature_text = str(authorization.get("signature") or "").strip()
        if not challenge_id or len(challenge_id) > 128:
            return "invalid_rotation_challenge"
        if not signature_text or len(signature_text) > 1024:
            return "invalid_rotation_signature"
        self._purge()
        challenge = self._challenges.pop(challenge_id, None)
        if not isinstance(challenge, dict):
            return "rotation_challenge_expired"
        stored = self.devices.data.get("devices", {}).get(record.get("device_id"), {})
        current_epoch = int(stored.get("security_epoch", 0)) if isinstance(stored, dict) else -1
        candidate_digest = hashlib.sha256(
            json.dumps(candidate, ensure_ascii=True, separators=(",", ":"), sort_keys=True).encode("utf-8")
        ).hexdigest()
        expected = {
            "candidate_digest": candidate_digest,
            "device_id": record.get("device_id"),
            "ha_user_id": ha_user_id,
            "profile_id": record.get("profile_id"),
            "security_epoch": current_epoch,
            "server_generation": server_generation,
        }
        if any(challenge.get(key) != value for key, value in expected.items()):
            return "rotation_challenge_mismatch"
        key_record = stored.get("recovery_key") if isinstance(stored, dict) else None
        if not isinstance(key_record, dict):
            return "recovery_key_unavailable"
        try:
            public_bytes = base64.b64decode(key_record.get("public_key", ""), validate=True)
            signature = base64.b64decode(signature_text, validate=True)
            algorithm = key_record.get("algorithm")
            if algorithm == "ES256_DER":
                public_key = serialization.load_der_public_key(public_bytes)
            elif algorithm == "ES256_X963":
                public_key = ec.EllipticCurvePublicKey.from_encoded_point(
                    ec.SECP256R1(), public_bytes
                )
            else:
                return "unsupported_key_algorithm"
            if not isinstance(public_key, ec.EllipticCurvePublicKey) or not isinstance(
                public_key.curve, ec.SECP256R1
            ):
                return "invalid_recovery_key"
            public_key.verify(
                signature, challenge["canonical"], ec.ECDSA(hashes.SHA256())
            )
        except (ValueError, TypeError, binascii.Error, InvalidSignature):
            return "invalid_rotation_signature"
        return None

    def _purge(self, now: datetime | None = None) -> None:
        now = now or datetime.now(timezone.utc)
        for challenge_id, challenge in list(self._challenges.items()):
            if challenge.get("expires_at") <= now:
                self._challenges.pop(challenge_id, None)


def _candidate_digest(candidate: dict) -> str:
    return hashlib.sha256(
        json.dumps(
            candidate,
            ensure_ascii=True,
            separators=(",", ":"),
            sort_keys=True,
        ).encode("utf-8")
    ).hexdigest()


def _verify_es256(key_record: dict, canonical: bytes, signature_text: str) -> str | None:
    """Verify one bounded ES256 signature without exposing key material."""
    try:
        public_bytes = base64.b64decode(
            key_record.get("public_key", ""), validate=True
        )
        signature = base64.b64decode(signature_text, validate=True)
        algorithm = key_record.get("algorithm")
        if algorithm == "ES256_DER":
            public_key = serialization.load_der_public_key(public_bytes)
        elif algorithm == "ES256_X963":
            public_key = ec.EllipticCurvePublicKey.from_encoded_point(
                ec.SECP256R1(), public_bytes
            )
        else:
            return "unsupported_key_algorithm"
        if not isinstance(public_key, ec.EllipticCurvePublicKey) or not isinstance(
            public_key.curve, ec.SECP256R1
        ):
            return "invalid_widget_key"
        public_key.verify(signature, canonical, ec.ECDSA(hashes.SHA256()))
    except (ValueError, TypeError, binascii.Error, InvalidSignature):
        return "invalid_widget_signature"
    return None


class MobileRegistrationRecoveryAuthority:
    """Recover legacy-lost registration metadata with the device identity key."""

    def __init__(self, devices, *, operation: str = "recover_mobile_registration") -> None:
        self.devices = devices
        self.operation = operation
        self._challenges: OrderedDict[str, dict] = OrderedDict()

    def issue(
        self,
        *,
        record: dict,
        ha_user_id: str,
        server_generation: str,
        candidate: dict,
        key_purpose: str = "identity",
    ) -> dict:
        stored = self.devices.data.get("devices", {}).get(record.get("device_id"), {})
        key_slot = "device_anchor_key" if key_purpose == "device_anchor" else "identity_key"
        if not isinstance(stored, dict) or not isinstance(stored.get(key_slot), dict):
            raise MobileSecureActionError("registration_recovery_unavailable")
        now = datetime.now(timezone.utc)
        expires = now + timedelta(seconds=CHALLENGE_TTL_SECONDS)
        challenge_id = secrets.token_urlsafe(24)
        digest = _candidate_digest(candidate)
        payload = {
            "candidate_digest": digest,
            "challenge_id": challenge_id,
            "expires_at": expires.isoformat(timespec="milliseconds"),
            "nonce": secrets.token_urlsafe(32),
            "operation": self.operation,
            "profile_id": record["profile_id"],
            "schema_version": 1,
            "security_epoch": int(stored.get("security_epoch", 0)),
            "server_generation": server_generation,
        }
        canonical = json.dumps(
            payload, ensure_ascii=True, separators=(",", ":"), sort_keys=True
        ).encode("utf-8")
        self._purge(now)
        self._challenges[challenge_id] = {
            "canonical": canonical,
            "candidate_digest": digest,
            "device_id": record["device_id"],
            "ha_user_id": ha_user_id,
            "profile_id": record["profile_id"],
            "security_epoch": int(stored.get("security_epoch", 0)),
            "server_generation": server_generation,
            "expires_at": expires,
            "key_purpose": key_purpose,
        }
        while len(self._challenges) > MAX_CHALLENGES:
            self._challenges.popitem(last=False)
        return {
            "schema_version": 1,
            "challenge_id": challenge_id,
            "challenge": base64.b64encode(canonical).decode("ascii"),
            "expires_at": expires.isoformat(timespec="milliseconds"),
        }

    def verify(
        self,
        *,
        record: dict,
        ha_user_id: str,
        server_generation: str,
        candidate: dict,
        authorization: dict,
        key_purpose: str = "identity",
    ) -> str | None:
        challenge_id = str(authorization.get("challenge_id") or "").strip()
        signature_text = str(authorization.get("signature") or "").strip()
        if not challenge_id or len(challenge_id) > 128:
            return "invalid_registration_recovery_challenge"
        if not signature_text or len(signature_text) > 1024:
            return "invalid_registration_recovery_signature"
        self._purge()
        challenge = self._challenges.pop(challenge_id, None)
        if not isinstance(challenge, dict):
            return "registration_recovery_challenge_expired"
        stored = self.devices.data.get("devices", {}).get(record.get("device_id"), {})
        current_epoch = int(stored.get("security_epoch", 0)) if isinstance(stored, dict) else -1
        expected = {
            "candidate_digest": _candidate_digest(candidate),
            "device_id": record.get("device_id"),
            "ha_user_id": ha_user_id,
            "profile_id": record.get("profile_id"),
            "security_epoch": current_epoch,
            "server_generation": server_generation,
            "key_purpose": key_purpose,
        }
        if any(challenge.get(key) != value for key, value in expected.items()):
            return "registration_recovery_challenge_mismatch"
        key_slot = "device_anchor_key" if key_purpose == "device_anchor" else "identity_key"
        key_record = stored.get(key_slot) if isinstance(stored, dict) else None
        if not isinstance(key_record, dict):
            return "registration_recovery_unavailable"
        reason = _verify_es256(key_record, challenge["canonical"], signature_text)
        return {
            "invalid_widget_signature": "invalid_registration_recovery_signature",
            "invalid_widget_key": "invalid_identity_key",
        }.get(reason, reason)

    def _purge(self, now: datetime | None = None) -> None:
        now = now or datetime.now(timezone.utc)
        for challenge_id, challenge in list(self._challenges.items()):
            if challenge.get("expires_at") <= now:
                self._challenges.pop(challenge_id, None)


class MobileWidgetRegistrationAuthority:
    """Authorize one exact widget key and scope with the action key."""

    def __init__(self, devices) -> None:
        self.devices = devices
        self._challenges: OrderedDict[str, dict] = OrderedDict()

    def issue(
        self,
        *,
        record: dict,
        ha_user_id: str,
        server_generation: str,
        candidate: dict,
    ) -> dict:
        stored = self.devices.data.get("devices", {}).get(record.get("device_id"), {})
        if not isinstance(stored, dict) or not isinstance(stored.get("action_key"), dict):
            raise MobileSecureActionError("action_key_unavailable")
        now = datetime.now(timezone.utc)
        expires = now + timedelta(seconds=CHALLENGE_TTL_SECONDS)
        challenge_id = secrets.token_urlsafe(24)
        digest = _candidate_digest(candidate)
        payload = {
            "candidate_digest": digest,
            "challenge_id": challenge_id,
            "expires_at": expires.isoformat(timespec="milliseconds"),
            "nonce": secrets.token_urlsafe(32),
            "operation": "register_widget_action_key",
            "widget_authority": self._widget_authority(stored),
            "profile_id": record["profile_id"],
            "schema_version": 1,
            "security_epoch": int(stored.get("security_epoch", 0)),
            "server_generation": server_generation,
        }
        canonical = json.dumps(
            payload, ensure_ascii=True, separators=(",", ":"), sort_keys=True
        ).encode("utf-8")
        self._purge(now)
        self._challenges[challenge_id] = {
            "canonical": canonical,
            "candidate_digest": digest,
            "device_id": record["device_id"],
            "widget_authority": self._widget_authority(stored),
            "ha_user_id": ha_user_id,
            "profile_id": record["profile_id"],
            "security_epoch": int(stored.get("security_epoch", 0)),
            "server_generation": server_generation,
            "expires_at": expires,
        }
        while len(self._challenges) > MAX_CHALLENGES:
            self._challenges.popitem(last=False)
        return {
            "schema_version": 1,
            "challenge_id": challenge_id,
            "challenge": base64.b64encode(canonical).decode("ascii"),
            "expires_at": expires.isoformat(timespec="milliseconds"),
        }

    def verify(
        self,
        *,
        record: dict,
        ha_user_id: str,
        server_generation: str,
        candidate: dict,
        authorization: dict,
        key_purpose: str = "identity",
    ) -> str | None:
        challenge_id = str(authorization.get("challenge_id") or "").strip()
        signature_text = str(authorization.get("signature") or "").strip()
        if not challenge_id or len(challenge_id) > 128:
            return "invalid_widget_registration_challenge"
        if not signature_text or len(signature_text) > 1024:
            return "invalid_widget_registration_signature"
        self._purge()
        challenge = self._challenges.pop(challenge_id, None)
        if not isinstance(challenge, dict):
            return "widget_registration_challenge_expired"
        stored = self.devices.data.get("devices", {}).get(record.get("device_id"), {})
        current_epoch = int(stored.get("security_epoch", 0)) if isinstance(stored, dict) else -1
        expected = {
            "candidate_digest": _candidate_digest(candidate),
            "widget_authority": self._widget_authority(stored),
            "device_id": record.get("device_id"),
            "ha_user_id": ha_user_id,
            "profile_id": record.get("profile_id"),
            "security_epoch": current_epoch,
            "server_generation": server_generation,
        }
        if any(challenge.get(key) != value for key, value in expected.items()):
            return "widget_registration_challenge_mismatch"
        key_record = stored.get("action_key") if isinstance(stored, dict) else None
        if not isinstance(key_record, dict):
            return "action_key_unavailable"
        reason = _verify_es256(key_record, challenge["canonical"], signature_text)
        return {
            "invalid_widget_signature": "invalid_widget_registration_signature",
            "invalid_widget_key": "invalid_action_key",
        }.get(reason, reason)

    @staticmethod
    def _widget_authority(record: dict) -> tuple:
        return (
            int(record.get("widget_security_epoch", record.get("security_epoch", 0))),
            record.get("widget_handle_hash"),
        )

    def invalidate_device(self, device_id: str) -> None:
        """Cancel pending enrollment even when there is no stored widget key."""
        for challenge_id, challenge in list(self._challenges.items()):
            if challenge.get("device_id") == device_id:
                self._challenges.pop(challenge_id, None)

    def _purge(self, now: datetime | None = None) -> None:
        now = now or datetime.now(timezone.utc)
        for challenge_id, challenge in list(self._challenges.items()):
            if challenge.get("expires_at") <= now:
                self._challenges.pop(challenge_id, None)


class MobileWidgetActionAuthority:
    """Issue and verify public-transport widget action challenges."""

    def __init__(self, devices) -> None:
        self.devices = devices
        self._challenges: OrderedDict[str, dict] = OrderedDict()

    def challenge_deadline(self, challenge_id) -> datetime | None:
        """Capture the verified challenge's deadline before its one-use claim."""
        return self._challenges.get(str(challenge_id or ""), {}).get("expires_at")

    @staticmethod
    def _security_epoch(record: dict) -> int:
        return int(record.get("widget_security_epoch", record.get("security_epoch", 0)))

    def issue(
        self,
        *,
        record: dict,
        server_generation: str,
        alarm_revision: int,
        action: str,
        key_class: str = "widget_action",
    ) -> dict:
        stored = self.devices.data.get("devices", {}).get(record.get("device_id"), {})
        key_slot = {
            "widget_action": "widget_action_key",
            "widget_confirmed_action": "widget_confirmed_action_key",
        }.get(key_class)
        key_record = stored.get(key_slot) if isinstance(stored, dict) and key_slot else None
        if not isinstance(key_record, dict):
            raise MobileSecureActionError("widget_key_unavailable")
        if action not in set(key_record.get("allowed_actions") or ()):
            raise MobileSecureActionError("widget_action_out_of_scope")
        now = datetime.now(timezone.utc)
        expires = now + timedelta(seconds=CHALLENGE_TTL_SECONDS)
        challenge_id = secrets.token_urlsafe(24)
        payload = {
            "action": action,
            "alarm_revision": alarm_revision,
            "challenge_id": challenge_id,
            "expires_at": expires.isoformat(timespec="milliseconds"),
            "key_type": key_class,
            "nonce": secrets.token_urlsafe(32),
            "profile_id": record["profile_id"],
            "schema_version": 1,
            "security_epoch": self._security_epoch(stored),
            "server_generation": server_generation,
        }
        canonical = json.dumps(
            payload, ensure_ascii=True, separators=(",", ":"), sort_keys=True
        ).encode("utf-8")
        self._purge(now)
        self._challenges[challenge_id] = {
            "canonical": canonical,
            "device_id": record["device_id"],
            "profile_id": record["profile_id"],
            "security_epoch": self._security_epoch(stored),
            "server_generation": server_generation,
            "alarm_revision": alarm_revision,
            "action": action,
            "key_class": key_class,
            "expires_at": expires,
        }
        while len(self._challenges) > MAX_CHALLENGES:
            self._challenges.popitem(last=False)
        return {
            "schema_version": 1,
            "challenge_id": challenge_id,
            "challenge": base64.b64encode(canonical).decode("ascii"),
            "expires_at": expires.isoformat(timespec="milliseconds"),
            "alarm_revision": alarm_revision,
        }

    def verify(
        self,
        *,
        record: dict,
        server_generation: str,
        alarm_revision: int,
        action: str,
        authorization: dict,
        key_class: str = "widget_action",
    ) -> str | None:
        challenge_id = str(authorization.get("challenge_id") or "").strip()
        signature_text = str(authorization.get("signature") or "").strip()
        if not challenge_id or len(challenge_id) > 128:
            return "invalid_widget_challenge"
        if not signature_text or len(signature_text) > 1024:
            return "invalid_widget_signature"
        self._purge()
        challenge = self._challenges.pop(challenge_id, None)
        if not isinstance(challenge, dict):
            return "widget_challenge_expired"
        stored = self.devices.data.get("devices", {}).get(record.get("device_id"), {})
        current_epoch = self._security_epoch(stored) if isinstance(stored, dict) else -1
        expected = {
            "device_id": record.get("device_id"),
            "profile_id": record.get("profile_id"),
            "security_epoch": current_epoch,
            "server_generation": server_generation,
            "alarm_revision": alarm_revision,
            "action": action,
            "key_class": key_class,
        }
        if any(challenge.get(key) != value for key, value in expected.items()):
            return "widget_challenge_mismatch"
        key_slot = {
            "widget_action": "widget_action_key",
            "widget_confirmed_action": "widget_confirmed_action_key",
        }.get(key_class)
        key_record = stored.get(key_slot) if isinstance(stored, dict) and key_slot else None
        if not isinstance(key_record, dict):
            return "widget_key_unavailable"
        if action not in set(key_record.get("allowed_actions") or ()):
            return "widget_action_out_of_scope"
        return _verify_es256(key_record, challenge["canonical"], signature_text)

    def _purge(self, now: datetime | None = None) -> None:
        now = now or datetime.now(timezone.utc)
        for challenge_id, challenge in list(self._challenges.items()):
            if challenge.get("expires_at") <= now:
                self._challenges.pop(challenge_id, None)


_AUTHORITIES: weakref.WeakKeyDictionary = weakref.WeakKeyDictionary()
_ROTATION_AUTHORITIES: weakref.WeakKeyDictionary = weakref.WeakKeyDictionary()
_REGISTRATION_RECOVERY_AUTHORITIES: weakref.WeakKeyDictionary = weakref.WeakKeyDictionary()
_WIDGET_REGISTRATION_AUTHORITIES: weakref.WeakKeyDictionary = weakref.WeakKeyDictionary()
_WIDGET_ACTION_AUTHORITIES: weakref.WeakKeyDictionary = weakref.WeakKeyDictionary()


def authority_for(devices) -> MobileSecureActionAuthority:
    authority = _AUTHORITIES.get(devices)
    if authority is None:
        authority = MobileSecureActionAuthority(devices)
        _AUTHORITIES[devices] = authority
    return authority


def rotation_authority_for(devices) -> MobileKeyRotationAuthority:
    authority = _ROTATION_AUTHORITIES.get(devices)
    if authority is None:
        authority = MobileKeyRotationAuthority(devices)
        _ROTATION_AUTHORITIES[devices] = authority
    return authority


def registration_recovery_authority_for(devices) -> MobileRegistrationRecoveryAuthority:
    authority = _REGISTRATION_RECOVERY_AUTHORITIES.get(devices)
    if authority is None:
        authority = MobileRegistrationRecoveryAuthority(devices)
        _REGISTRATION_RECOVERY_AUTHORITIES[devices] = authority
    return authority


def widget_registration_authority_for(devices) -> MobileWidgetRegistrationAuthority:
    authority = _WIDGET_REGISTRATION_AUTHORITIES.get(devices)
    if authority is None:
        authority = MobileWidgetRegistrationAuthority(devices)
        _WIDGET_REGISTRATION_AUTHORITIES[devices] = authority
    return authority


def widget_action_authority_for(devices) -> MobileWidgetActionAuthority:
    authority = _WIDGET_ACTION_AUTHORITIES.get(devices)
    if authority is None:
        authority = MobileWidgetActionAuthority(devices)
        _WIDGET_ACTION_AUTHORITIES[devices] = authority
    return authority
