"""Private RUBISE profile authentication authority.

This module deliberately does not register API handlers. Callers must use the
authenticated HA identity, never a user-supplied HA ID, and enforce the returned
principal at every transport boundary before enabling profile authentication.
"""

from __future__ import annotations

import asyncio
import base64
import binascii
import copy
import hashlib
import hmac
import json
import secrets
import time
import logging
from collections import OrderedDict
from contextlib import asynccontextmanager
from dataclasses import dataclass

from cryptography.exceptions import InvalidTag
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import x25519
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.kdf.hkdf import HKDF

from .const import is_password_shaped, is_valid_user_pin, user_can, verify_pin
from .pin_checks import async_prime_new_pin, hash_new_pin
from .mobile_device_manager import MobileDeviceError
from .mobile_secure_actions import _verify_es256
from .storage_transaction import storage_config_transaction, create_config_transaction_task, finish_config_transaction_task, current_config_transaction


_LOGGER = logging.getLogger(__name__)


STORE_KEY = "home_alarm.profile_auth"
STORE_VERSION = 1
PASSWORD_ITERATIONS = 600_000
ACCESS_TTL = 15 * 60
REMEMBER_TTL = 30 * 24 * 60 * 60
RENEWAL_RECOVERY_TTL = 90
RESET_TTL = 15 * 60
CHALLENGE_TTL = 90
# Background check-ins only: reads this phone's missed alerts, never commands.
CHECKIN_TTL = 30 * 24 * 60 * 60
CHECKIN_CAP = 180 * 24 * 60 * 60
CHECKIN_EXTEND_AFTER = 24 * 60 * 60
MAX_CHALLENGES = 1024
# One phone can hold only a few live challenges, so a misbehaving device
# evicts its own oldest instead of other phones' sign-ins and disarms.
MAX_CHALLENGES_PER_DEVICE = 8
MAX_SESSIONS = 4096
# Seconds between tries to reopen after a failed write; the last one repeats.
RECOVERY_DELAYS = (1, 5, 15, 60)
THROTTLE_WINDOW = 5 * 60
MAX_THROTTLE_BUCKETS = 2048
USER_ATTEMPT_LIMIT = 5
SOURCE_ATTEMPT_LIMIT = 30
# Each lockout of the same person doubles the next one, up to a day, until a
# successful sign-in. The episode record itself is forgotten after a quiet day.
MAX_LOCKOUT_SECONDS = 24 * 60 * 60
KNOWN_PIN_DEVICES = 20


class ProfileAuthError(MobileDeviceError):
    """A stable reason safe to return without credential or identity details."""

    def __init__(self, code: str = "profile_authentication_failed", *,
                 authority_reason: str = "session_invalid",
                 retry_after: int | None = None) -> None:
        super().__init__(code)
        self.code = code
        self.authority_reason = authority_reason
        # Seconds until a throttled sign-in may be tried again (safe to show).
        self.retry_after = retry_after


def _digest(value: str) -> str:
    return hashlib.sha256(value.encode("utf-8")).hexdigest()


def _fingerprint(value: object) -> str:
    return _digest(json.dumps(value, sort_keys=True, separators=(",", ":")))


def _bounded_string(value: object, maximum: int = 128) -> str:
    if not isinstance(value, str) or not value or len(value) > maximum:
        raise ProfileAuthError()
    return value


def hash_password(password: str) -> str:
    """Run in an executor; do not normalize or trim a user's password."""
    if not is_password_shaped(password) or password.isdecimal():
        # Only digits would be mistaken for an alarm PIN.
        raise ProfileAuthError("invalid_profile_password")
    salt = secrets.token_bytes(16)
    try:
        derived = hashlib.pbkdf2_hmac(
            "sha256", password.encode("utf-8"), salt, PASSWORD_ITERATIONS
        )
    except UnicodeError:
        raise ProfileAuthError("invalid_profile_password") from None
    return f"pbkdf2_sha256${PASSWORD_ITERATIONS}${salt.hex()}${derived.hex()}"


def verify_password(password: object, encoded: object) -> bool:
    """Verify only bounded, versioned password hashes, not legacy PIN hashes."""
    if not is_password_shaped(password):
        return False
    if not isinstance(encoded, str) or len(encoded) > 256:
        return False
    try:
        algorithm, rounds, salt_hex, expected_hex = encoded.split("$")
        iterations = int(rounds)
        salt, expected = bytes.fromhex(salt_hex), bytes.fromhex(expected_hex)
        if (
            algorithm != "pbkdf2_sha256"
            or not PASSWORD_ITERATIONS <= iterations <= 2_000_000
            or len(salt) != 16
            or len(expected) != 32
        ):
            return False
        derived = hashlib.pbkdf2_hmac(
            "sha256", password.encode("utf-8"), salt, iterations
        )
        return hmac.compare_digest(derived, expected)
    except (ValueError, TypeError, UnicodeError):
        return False


@dataclass(frozen=True)
class ProfilePrincipal:
    user_id: str
    ha_user_id: str
    device_id: str
    installation_id: str
    profile_id: str
    scope: str
    login_method: str


class ProfileAuthAuthority:
    """Serialized private credentials, device proofs and revocable sessions.

    ``store`` is a private HA Store (or its test double). ``devices`` is the
    existing MobileDeviceManager and ``storage`` retains canonical RUBISE users.
    No authentication state is written into public home_alarm_storage data.
    """

    def __init__(self, storage, devices, store, *, clock=time.time) -> None:
        self.storage = storage
        self.devices = devices
        self._store = store
        self._clock = clock
        self._lock = asyncio.Lock()
        self._state: dict | None = None
        self._challenges: OrderedDict[str, dict] = OrderedDict()
        # Home Assistant's slotted ActiveConnection is not weak-referenceable
        # on current releases. Keep identity-indexed bindings and attach a
        # websocket disconnect callback so closed connections are still
        # released promptly.
        self._connections: dict[int, dict] = {}
        self._hass = None
        self._closing = False
        self._teardown_task = None
        # States whose write failed; see _merge_uncertain.
        self._uncertain: list[dict] = []
        self._recovery_task = None
        from .mobile_reenrollment import MobileReenrollment
        self.reenrollment = MobileReenrollment(self)
        self.devices._reenrollment = self.reenrollment

    @classmethod
    def for_hass(cls, hass, storage, devices):
        from .durable_store import DurableStore

        authority = cls(storage, devices, DurableStore(hass, STORE_VERSION, STORE_KEY, private=True))
        authority._hass = hass
        return authority

    def _security_alert(self, reason: str, user_id: str) -> None:
        """Tell administrators through the existing failed-PIN alert."""
        bus = getattr(self._hass, "bus", None)
        if bus is None:
            return
        try:
            bus.async_fire("home_alarm_security_alert", {
                "event_type": "failed_pin",
                "attempted_action": "app_sign_in",
                "reason": reason,
                "user_id": user_id,
                "ts": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
            })
        except Exception:  # noqa: BLE001 - an alert never blocks authentication
            _LOGGER.warning("RUBISE app sign-in security alert failed", exc_info=True)

    @staticmethod
    def is_admin(user: dict) -> bool:
        return isinstance(user, dict) and user.get("role") == "admin"

    def password_configured(self, user_id: str) -> bool:
        return bool(self._account(user_id).get("password_hash"))

    def password_required(self, user_id: str) -> bool:
        """Administrators sign in to the app with a password, never the alarm PIN."""
        try:
            user = self._user(user_id)
        except ProfileAuthError:
            return False
        return self.is_admin(user) and not self._account(user_id).get("password_hash")

    async def async_load(self, *, only_if_unavailable: bool = False) -> None:
        async with self._lock:
            if self._closing:
                raise ProfileAuthError("profile_auth_unavailable")
            if only_if_unavailable and self._state is not None:
                return
            self._state = None
            self._clear_challenges()
            self._clear_connections()
            loaded = await self._store.async_load()
            if loaded is None and self._uncertain:
                # The state existed before the failed write. Starting empty
                # would drop every password and lockout.
                raise ProfileAuthError("profile_auth_storage_invalid")
            if loaded is not None and (
                not isinstance(loaded, dict) or loaded.get("version") != STORE_VERSION
            ):
                raise ProfileAuthError("profile_auth_storage_invalid")
            state = copy.deepcopy(loaded) if loaded is not None else {
                "version": STORE_VERSION,
                "accounts": {},
                "ha_links": {},
                "sessions": {},
                "attempts": {},
            }
            for key in ("accounts", "ha_links", "sessions", "attempts"):
                if not isinstance(state.get(key), dict):
                    raise ProfileAuthError("profile_auth_storage_invalid")
            journal = state.setdefault("config_audit_journal", {})
            if not isinstance(journal, dict):
                raise ProfileAuthError("profile_auth_storage_invalid")
            completed = state.setdefault("completed_config_operations", {})
            requests = state.setdefault("reenrollment_requests", {})
            if not isinstance(requests, dict):
                raise ProfileAuthError("profile_auth_storage_invalid")
            if not isinstance(state.setdefault("checkins", {}), dict):
                raise ProfileAuthError("profile_auth_storage_invalid")
            if isinstance(completed, list):
                completed = state["completed_config_operations"] = {
                    str(operation_id): None for operation_id in completed[-2048:]
                }
            if not isinstance(completed, dict):
                raise ProfileAuthError("profile_auth_storage_invalid")
            changed = False
            if self._uncertain:
                merged = self._merge_uncertain(state)
                changed, state = merged != state, merged
            if not isinstance(state.get("command_encryption_private_key"), str):
                private_key = x25519.X25519PrivateKey.generate()
                state["command_encryption_private_key"] = base64.b64encode(
                    private_key.private_bytes(
                        serialization.Encoding.Raw,
                        serialization.PrivateFormat.Raw,
                        serialization.NoEncryption(),
                    )
                ).decode("ascii")
                changed = True
            if changed:
                await self._save(state)
            self._state = state
            self._uncertain.clear()

    def _clear_challenges(self) -> None:
        self._challenges.clear()
        self.reenrollment.challenges.clear()

    def _merge_uncertain(self, state: dict) -> dict:
        """Remove from a reloaded state what a failed write may have revoked.

        The file can hold either side of the failed write. A session, check-in,
        sign-in link or enrollment stays only when both sides have it. A user
        whose credentials were being changed or reset gets the new account.
        """
        merged = copy.deepcopy(state)
        for attempted in self._uncertain:
            for section in ("sessions", "checkins", "reenrollment_requests"):
                kept = attempted.get(section, {})
                merged[section] = {key: row for key, row in merged[section].items() if key in kept}
            merged["ha_links"] = {
                ha_user_id: user_id for ha_user_id, user_id in merged["ha_links"].items()
                if attempted["ha_links"].get(ha_user_id) == user_id
            }
            for user_id, account in attempted["accounts"].items():
                if account.get("epoch", 0) > merged["accounts"].get(user_id, {}).get("epoch", 0):
                    merged["accounts"][user_id] = copy.deepcopy(account)
            # Keep every counted attempt, so a failed write is never a free guess.
            merged["attempts"].update(copy.deepcopy(attempted["attempts"]))
        return merged

    def _schedule_recovery(self) -> None:
        if self._closing or (self._recovery_task is not None and not self._recovery_task.done()):
            return
        self._recovery_task = asyncio.create_task(self._recover())

    async def _recover(self) -> None:
        """Reopen after a failed write, once the state reads back from disk."""
        attempt = 0
        while not self._closing and self._state is None:
            await asyncio.sleep(RECOVERY_DELAYS[min(attempt, len(RECOVERY_DELAYS) - 1)])
            attempt += 1
            try:
                await self.async_load(only_if_unavailable=True)
            except Exception:  # noqa: BLE001 - stay closed and try again
                if attempt == 1:
                    _LOGGER.warning("RUBISE app sign-in is closed until its storage recovers",
                                    exc_info=True)

    def _ready(self) -> dict:
        if self._state is None or self._closing:
            raise ProfileAuthError("profile_auth_unavailable")
        return self._state

    @property
    def command_encryption_public_key(self) -> str | None:
        """Return the public key used to seal shared-panel command PINs."""
        try:
            raw = base64.b64decode(
                self._ready()["command_encryption_private_key"], validate=True
            )
            private_key = x25519.X25519PrivateKey.from_private_bytes(raw)
            public = private_key.public_key().public_bytes(
                serialization.Encoding.Raw, serialization.PublicFormat.Raw
            )
            return base64.b64encode(public).decode("ascii")
        except (KeyError, TypeError, ValueError, binascii.Error):
            return None

    def decrypt_command_pin(self, authorization: dict, canonical: bytes) -> str:
        """Open one X25519/AES-GCM PIN envelope bound to the command intent."""
        if authorization.get("encryption") != "x25519_aesgcm_v1":
            raise ProfileAuthError("invalid_encrypted_pin")
        try:
            private_raw = base64.b64decode(
                self._ready()["command_encryption_private_key"], validate=True
            )
            ephemeral_raw = base64.b64decode(
                _bounded_string(authorization.get("ephemeral_public_key"), 128),
                validate=True,
            )
            nonce = base64.b64decode(
                _bounded_string(authorization.get("nonce"), 64), validate=True
            )
            ciphertext = base64.b64decode(
                _bounded_string(authorization.get("ciphertext"), 256), validate=True
            )
            if len(private_raw) != 32 or len(ephemeral_raw) != 32 or len(nonce) != 12:
                raise ValueError
            shared = x25519.X25519PrivateKey.from_private_bytes(private_raw).exchange(
                x25519.X25519PublicKey.from_public_bytes(ephemeral_raw)
            )
            key = HKDF(
                algorithm=hashes.SHA256(), length=32, salt=None,
                info=b"rubise-direct-command-v1",
            ).derive(shared)
            pin = AESGCM(key).decrypt(nonce, ciphertext, canonical).decode("ascii")
        except (
            KeyError, TypeError, ValueError, UnicodeError, binascii.Error,
            InvalidTag,
        ):
            raise ProfileAuthError("invalid_encrypted_pin") from None
        if not is_valid_user_pin(pin):
            raise ProfileAuthError("invalid_encrypted_pin")
        return pin

    def decrypt_command_owner_credential(self, authorization: dict, canonical: bytes) -> str:
        """Open a bounded owner credential; never persist the plaintext."""
        if authorization.get("encryption") != "x25519_aesgcm_v1":
            raise ProfileAuthError("invalid_owner_credential")
        try:
            private = x25519.X25519PrivateKey.from_private_bytes(base64.b64decode(
                self._ready()["command_encryption_private_key"], validate=True,
            ))
            ephemeral = x25519.X25519PublicKey.from_public_bytes(base64.b64decode(
                _bounded_string(authorization.get("ephemeral_public_key"), 128), validate=True,
            ))
            nonce = base64.b64decode(_bounded_string(authorization.get("nonce"), 64), validate=True)
            ciphertext = base64.b64decode(
                _bounded_string(authorization.get("ciphertext"), 2048), validate=True,
            )
            if len(nonce) != 12:
                raise ValueError
            key = HKDF(algorithm=hashes.SHA256(), length=32, salt=None,
                       info=b"rubise-owner-command-v1").derive(private.exchange(ephemeral))
            credential = AESGCM(key).decrypt(nonce, ciphertext, canonical).decode("utf-8")
            return _bounded_string(credential, 256)
        except (KeyError, TypeError, ValueError, UnicodeError, binascii.Error, InvalidTag):
            raise ProfileAuthError("invalid_owner_credential") from None

    @asynccontextmanager
    async def _owner_command_lock(self, deadline):
        if deadline is None:
            await self._lock.acquire()
        else:
            remaining = deadline - self._clock()
            if remaining <= 0:
                raise ProfileAuthError("command_expired")
            try:
                await asyncio.wait_for(self._lock.acquire(), remaining)
            except asyncio.TimeoutError:
                raise ProfileAuthError("command_expired") from None
        try:
            yield
        finally:
            self._lock.release()

    def _command_owner_context(self, record: dict):
        """Capture the personal phone's authority independently of its operator."""
        device_id = str(record.get("device_id") or "")
        user_id = str(record.get("assigned_user_id") or "")
        if record.get("usage_profile") != "personal" or not self.has_device_authority(device_id):
            raise ProfileAuthError("profile_login_required")
        fields = ("device_id", "profile_id", "installation_id", "ha_user_id",
                  "assigned_user_id", "usage_profile", "security_epoch", "status")

        def current_owner():
            current = self.devices.get_by_profile(record["profile_id"])
            return isinstance(current, dict) and all(
                current.get(key) == record.get(key) for key in fields
            ) and current.get("assigned_user_id") == user_id

        if not current_owner():
            raise ProfileAuthError("user_authority_changed")
        binding = self._binding(record["profile_id"], record["ha_user_id"], record["installation_id"])

        def version():
            return _fingerprint({
                "user": self._user_version(self._user(user_id)),
                "account": self._account(user_id),
                "sessions": sorted(session.get("authority_id", key) for key, session in self._ready()["sessions"].items()
                                   if session.get("binding", {}).get("device_id") == device_id),
            })

        verified_version = version()
        verification = _fingerprint({"version": verified_version, "binding": binding})

        def guard():
            try:
                if (not current_owner() or not self.has_device_authority(device_id)
                        or self._binding(record["profile_id"], record["ha_user_id"],
                                         record["installation_id"]) != binding
                        or version() != verified_version):
                    return "user_authority_changed"
            except (ProfileAuthError, MobileDeviceError, KeyError, TypeError):
                return "user_authority_changed"
            return None

        return user_id, verification, guard

    async def async_verify_command_owner(self, record: dict, credential: str, *,
                                        request_digest: str | None = None, deadline: float | None = None):
        """Verify only this personal device's owner, with durable login throttling."""
        async with self._owner_command_lock(deadline):
            if deadline is not None and self._clock() >= deadline:
                raise ProfileAuthError("command_expired")
            user_id, verification, guard = self._command_owner_context(record)
            request_key = "owner-command:" + request_digest if request_digest else None
            previous = self._ready()["attempts"].get(request_key) if request_key else None
            if (isinstance(previous, dict) and previous.get("until", 0) > self._clock()
                    and previous.get("owner_verified_version") == verification):
                if guard():
                    raise ProfileAuthError("user_authority_changed")
                return self._user(user_id), guard
            await self._charge_attempt(user_id, record["ha_user_id"],
                                       owner_request_digest=request_digest, owner_deadline=deadline,
                                       owner_source=True)
            await self._verify_credential(user_id, _bounded_string(credential, 256))
            if guard():
                raise ProfileAuthError("user_authority_changed")
            await self._async_clear_attempts(user_id, owner_request_key=request_key,
                                             owner_verified_version=verification)
            if guard():
                raise ProfileAuthError("user_authority_changed")
            return self._user(user_id), guard

    async def async_verify_command_alarm_pin(self, record: dict, pin: str, *,
                                             alarm, action: str, request_digest: str,
                                             deadline: float):
        """Use panel PIN/SOS policy without granting more authority to the phone."""
        async with self._owner_command_lock(deadline):
            if not is_valid_user_pin(pin):
                raise ProfileAuthError("invalid_encrypted_pin")
            user_id, verification, owner_guard = self._command_owner_context(record)
            permission = "disarm" if action in {"disarm", "silence_siren", "false_alarm"} else "arm"

            def device_guard():
                if reason := owner_guard():
                    return reason
                try:
                    if not user_can(self._user(user_id), permission):
                        return "permission_denied"
                except ProfileAuthError:
                    return "user_authority_changed"
                return None

            if reason := device_guard():
                raise ProfileAuthError(reason)

            def actor_version(actor):
                if actor.get("_sos") is True and actor.get("id") == "sos_duress":
                    return _fingerprint({key: value for key, value in self.storage.get_sos_config().items()
                                         if key != "active_incident_id"})
                return self._user_version(self._user(str(actor.get("id") or "")))

            def actor_guard(actor, version):
                def guard():
                    if reason := device_guard():
                        return reason
                    try:
                        if actor_version(actor) != version:
                            return "user_authority_changed"
                        if actor.get("_sos") is True:
                            cfg = self.storage.get_sos_config()
                            if not cfg.get("enabled") or (
                                self.storage.get_lockout_state()["locked"]
                                and not cfg.get("allow_lockout_bypass", True)
                            ):
                                return "permission_denied"
                        else:
                            current = self._user(actor["id"])
                            if not user_can(current, permission):
                                return "permission_denied"
                            if current.get("role") != "admin" and self.storage.get_lockout_state()["locked"]:
                                return "lockout_active"
                    except (ProfileAuthError, KeyError, TypeError, ValueError):
                        return "user_authority_changed"
                    return None
                return guard

            now = self._clock()
            if now >= deadline:
                raise ProfileAuthError("command_expired")
            key = "alarm-pin-command:" + request_digest
            previous = self._ready()["attempts"].get(key)
            if isinstance(previous, dict) and previous.get("until", 0) > now:
                descriptor = previous.get("alarm_pin_actor", {})
                actor = (alarm._sos_auth_user(descriptor["sos_profile"])
                         if descriptor.get("sos_profile") in {"sos", "duress"}
                         else self._user(descriptor["user_id"]) if descriptor.get("user_id") else None)
                if actor is not None and previous.get("owner_verified_version") == verification:
                    guard = actor_guard(actor, previous.get("alarm_pin_actor_version"))
                    if reason := guard():
                        raise ProfileAuthError(reason)
                    return actor, guard
                raise ProfileAuthError("alarm_pin_already_attempted")
            state = copy.deepcopy(self._ready())
            for item, value in list(state["attempts"].items()):
                if value["until"] <= now:
                    state["attempts"].pop(item)
            if len(state["attempts"]) >= MAX_THROTTLE_BUCKETS:
                raise ProfileAuthError("profile_login_throttled")
            # Reserve before validation: a lost reply must not charge the panel
            # lockout counters twice for the same signed envelope.
            state["attempts"][key] = {"count": 1, "until": deadline}
            await self._commit(state)
            if self._clock() >= deadline:
                raise ProfileAuthError("command_expired")
            if reason := device_guard():
                raise ProfileAuthError(reason)
        # Panel authentication persists global PIN counters. Do not hold the
        # private profile lock while it acquires configuration persistence.
        actor = await alarm._authenticate_code(
            pin, "disarm" if action in {"silence_siren", "false_alarm"} else action,
        )
        async with self._owner_command_lock(deadline):
            if actor is None:
                raise ProfileAuthError("lockout_active" if self.storage.get_lockout_state()["locked"] else "invalid_code")
            version = actor_version(actor)
            guard = actor_guard(actor, version)
            if reason := guard():
                raise ProfileAuthError(reason)
            state = copy.deepcopy(self._ready())
            state["attempts"][key].update({
                "owner_verified_version": verification,
                "alarm_pin_actor_version": version,
                "alarm_pin_actor": ({"sos_profile": actor.get("_sos_profile")}
                                    if actor.get("_sos") is True else {"user_id": actor["id"]}),
            })
            await self._commit(state)
            if reason := guard():
                raise ProfileAuthError(reason)
            return actor, guard

    async def _commit(self, state: dict) -> None:
        # Publish only after durable storage accepts the complete transaction.
        try:
            await self._save(state)
        except BaseException:
            # A failed write may already be durable. Never keep accepting
            # old authority after an uncertain revocation write.
            self._state = None
            self._clear_challenges()
            self._uncertain.append(copy.deepcopy(state))
            self._schedule_recovery()
            raise
        self._state = state
        self._uncertain.clear()

    async def _save(self, state: dict) -> None:
        """Finish the write even when the caller is cancelled.

        A phone that hangs up cancels its request. The cancellation is handed
        back at the caller's next await, after the state has been published.
        """
        write = asyncio.create_task(self._store.async_save(copy.deepcopy(state)))
        caller = asyncio.current_task()
        cancelled = 0
        while not write.done():
            try:
                await asyncio.wait({write})
            except asyncio.CancelledError:
                cancelled += 1
        for _ in range(cancelled):
            caller.uncancel()
            caller.cancel()
        write.result()

    def _user(self, user_id: str) -> dict:
        for user in self.storage.data.get("users", []):
            if isinstance(user, dict) and user.get("id") == user_id:
                if not self.storage.evaluate_user_access_window(user).get("allowed"):
                    break
                return user
        raise ProfileAuthError()

    @staticmethod
    def _user_version(user: dict) -> str:
        return _fingerprint({key: user.get(key) for key in (
            "id", "enabled", "role", "pin_hash", "temporary_access"
        )})

    def _account(self, user_id: str) -> dict:
        account = self._ready()["accounts"].get(user_id, {})
        if not isinstance(account, dict):
            raise ProfileAuthError("profile_auth_storage_invalid")
        return account

    async def _log_activity(self, user_id: str, action: str, device_id: str,
                            *, extra: dict | None = None) -> None:
        logger = getattr(self.storage, "log_user_activity", None)
        if not callable(logger):
            return
        fields = {
            "actor_user_id": user_id,
            "subject_user_id": user_id,
            "source_channel": "mobile_app",
            "source_device_id": device_id,
            **(extra or {}),
        }
        try:
            await logger(self._user(user_id), action, "success", extra=fields,
                         defer_save=True)
        except Exception:
            _LOGGER.warning("RUBISE profile activity recording deferred", exc_info=True)

    def discovery(self) -> list[dict]:
        result = []
        for candidate in self.storage.data.get("users", []):
            if not isinstance(candidate, dict):
                continue
            try:
                user = self._user(candidate.get("id"))
            except ProfileAuthError:
                continue
            account = self._account(user["id"])
            if account.get("setup_required") or (
                self.is_admin(user) and not account.get("password_hash")
            ):
                method = "setup"
            else:
                method = "password" if account.get("password_hash") else "pin"
            result.append({"user_id": user["id"], "name": user.get("name", ""),
                           "login_method": method})
        return result

    def admin_profile_status(self, user_id: str) -> dict:
        self._user(user_id)
        account = self._account(user_id)
        return {
            "password_configured": bool(account.get("password_hash")),
            "password_setup_required": bool(account.get("setup_required")),
            "password_required": self.password_required(user_id),
            "linked_ha_user_ids": sorted(
                ha_user_id for ha_user_id, linked_user_id in self._ready()["ha_links"].items()
                if linked_user_id == user_id
            ),
        }

    def _binding(self, profile_id: str, ha_user_id: str, installation_id: str) -> dict:
        record = self.devices.require_for_connection(
            _bounded_string(profile_id), _bounded_string(ha_user_id)
        )
        if record.get("installation_id") != _bounded_string(installation_id):
            raise ProfileAuthError()
        if record.get("status") not in {"pending", "active", "signed_out"}:
            raise ProfileAuthError()
        if (record.get("role_request") or {}).get("status") == "pending_approval":
            raise ProfileAuthError("profile_device_approval_required")
        key = record.get("device_anchor_key")
        if not isinstance(key, dict) or not key.get("public_key"):
            raise ProfileAuthError("profile_device_proof_required")
        return {
            "device_id": record["device_id"], "profile_id": profile_id,
            "ha_user_id": ha_user_id, "installation_id": installation_id,
            "device_epoch": int(record.get("security_epoch", 0)),
            "server_generation": self.devices.server_generation,
            "key_digest": _fingerprint(key),
        }

    def challenge(self, *, profile_id: str, ha_user_id: str, installation_id: str,
                  operation: str, user_id: str = "") -> dict:
        self._ready()
        if operation not in {"login", "linked_login", "renew", "shared_terminal", "panel_enroll", "setup",
                             "notification_sync", "notification_catchup", "notification_action",
                             "location_activation"}:
            raise ProfileAuthError()
        if not isinstance(user_id, str) or len(user_id) > 128:
            raise ProfileAuthError()
        binding = self._binding(profile_id, ha_user_id, installation_id)
        now = self._clock()
        for key, value in list(self._challenges.items()):
            if value["expires_at"] <= now:
                self._challenges.pop(key, None)
        challenge_id = secrets.token_urlsafe(24)
        payload = {"schema_version": 1, "operation": f"profile_{operation}",
                   "challenge_id": challenge_id, "binding": binding,
                   "user_id": user_id, "expires_at": now + CHALLENGE_TTL}
        canonical = json.dumps(payload, sort_keys=True, separators=(",", ":")).encode()
        device_id = binding["device_id"]
        own = [key for key, value in self._challenges.items()
               if value["binding"]["device_id"] == device_id]
        for key in own[:max(0, len(own) - MAX_CHALLENGES_PER_DEVICE + 1)]:
            self._challenges.pop(key, None)
        self._challenges[challenge_id] = {**payload, "canonical": canonical}
        while len(self._challenges) > MAX_CHALLENGES:
            self._challenges.popitem(last=False)
        return {"schema_version": 1, "challenge_id": challenge_id,
                "challenge": base64.b64encode(canonical).decode("ascii"),
                "expires_at": payload["expires_at"]}

    def _proof(self, *, profile_id: str, ha_user_id: str, installation_id: str,
               operation: str, user_id: str, authorization: dict) -> dict:
        if not isinstance(authorization, dict):
            raise ProfileAuthError()
        challenge_id = _bounded_string(authorization.get("challenge_id"))
        signature = _bounded_string(authorization.get("signature"), 1024)
        challenge = self._challenges.pop(challenge_id, None)
        binding = self._binding(profile_id, ha_user_id, installation_id)
        if not challenge or any((
            challenge["expires_at"] <= self._clock(),
            challenge["binding"] != binding,
            challenge["operation"] != f"profile_{operation}",
            challenge["user_id"] != user_id,
        )):
            raise ProfileAuthError()
        record = self.devices.get_by_profile(profile_id)
        if _verify_es256(record["device_anchor_key"], challenge["canonical"], signature):
            raise ProfileAuthError()
        return binding

    def linked_user(self, *, profile_id: str, ha_user_id: str) -> str | None:
        record = self.devices.require_for_connection(profile_id, ha_user_id)
        # Role precedence is authoritative server state, never client intent.
        if record.get("usage_profile") not in {"personal", "notification_only"}:
            return None
        user_id = self._ready()["ha_links"].get(ha_user_id)
        if not user_id:
            return None
        try:
            self._user(user_id)
        except ProfileAuthError:
            return None
        # A linked account must not bypass an unfinished administrator reset.
        # Discovery still needs to reach the picker so setup can be completed.
        if self._account(user_id).get("setup_required"):
            return None
        if record.get("assigned_user_id") not in (None, user_id):
            return None
        return user_id

    def _owned_by(self, binding: dict, user_id: str) -> bool:
        """True when this proven phone is already assigned to the person."""
        record = self.devices.get_by_profile(binding["profile_id"])
        return bool(isinstance(record, dict) and record.get("status") == "active"
                    and record.get("assigned_user_id") == user_id)

    async def _charge_attempt(self, user_id: str, ha_user_id: str, *,
                              owner_request_digest: str | None = None, owner_deadline: float | None = None,
                              owner_source: bool = False) -> None:
        """Charge one credential check before it runs.

        A person gets five checks per window. The first refusal after that
        starts a lockout that doubles with each episode (5, 10, 20 minutes up
        to a day) and alerts administrators; a successful sign-in or step-up
        resets it. The per-source bucket caps one HA user trying many people.

        Checks already tied to the person (their own assigned phone or
        session) use a separate bucket, so guesses from any other phone can
        lock out new sign-ins but never the person's own phone.
        """
        state = copy.deepcopy(self._ready())
        now = self._clock()
        if owner_deadline is not None and now >= owner_deadline:
            raise ProfileAuthError("command_expired")
        attempts = state["attempts"]
        for key, value in list(attempts.items()):
            if value["until"] <= now:
                attempts.pop(key, None)
        request_key = "owner-command:" + owner_request_digest if owner_request_digest else None
        if request_key and request_key in attempts:
            raise ProfileAuthError("owner_command_already_attempted")
        prefix = "own-" if owner_source else ""
        user_key = prefix + "user:" + _digest(user_id)
        buckets = [(user_key, USER_ATTEMPT_LIMIT), ("source:" + _digest(ha_user_id), SOURCE_ATTEMPT_LIMIT)]
        user_bucket = attempts.get(user_key)
        if user_bucket and user_bucket.get("count", 0) >= USER_ATTEMPT_LIMIT and not user_bucket.get("locked"):
            episodes = attempts.setdefault(prefix + "episodes:" + _digest(user_id), {"count": 0, "until": 0})
            duration = min(MAX_LOCKOUT_SECONDS, THROTTLE_WINDOW * (2 ** min(episodes["count"], 16)))
            user_bucket.update(locked=True, until=now + duration)
            episodes["count"] += 1
            episodes["until"] = now + duration + MAX_LOCKOUT_SECONDS
            await self._commit(state)
            self._security_alert("app_sign_in_locked", user_id)
            raise ProfileAuthError("profile_login_throttled", retry_after=int(duration))
        if any(attempts.get(key, {}).get("count", 0) >= limit for key, limit in buckets):
            waits = [attempts[key].get("until", now) - now for key, limit in buckets
                     if attempts.get(key, {}).get("count", 0) >= limit]
            raise ProfileAuthError("profile_login_throttled", retry_after=max(1, int(max(waits))))
        missing = sum(key not in attempts for key, _ in buckets) + bool(request_key)
        if len(attempts) + missing > MAX_THROTTLE_BUCKETS:
            raise ProfileAuthError("profile_login_throttled")
        for key, _ in buckets:
            bucket = attempts.setdefault(key, {"count": 0, "until": now + THROTTLE_WINDOW})
            bucket["count"] += 1
        if request_key:
            attempts[request_key] = {"count": 1, "until": owner_deadline or now + 30}
        await self._commit(state)

    @staticmethod
    def _clear_attempts(state: dict, user_id: str) -> None:
        for prefix in ("", "own-"):
            state["attempts"].pop(prefix + "user:" + _digest(user_id), None)
            state["attempts"].pop(prefix + "episodes:" + _digest(user_id), None)

    async def _async_clear_attempts(self, user_id: str, *, owner_request_key=None,
                                    owner_verified_version=None) -> None:
        keys = tuple(prefix + kind + _digest(user_id)
                     for prefix in ("", "own-") for kind in ("user:", "episodes:"))
        if not any(key in self._ready()["attempts"] for key in keys):
            return
        state = copy.deepcopy(self._ready())
        self._clear_attempts(state, user_id)
        if owner_request_key:
            state["attempts"][owner_request_key]["owner_verified_version"] = owner_verified_version
        await self._commit(state)

    async def _verify_credential(self, user_id: str, credential: str, *,
                                 allow_admin_pin: bool = False) -> str:
        """Verify a password, or the alarm PIN of someone without one.

        An administrator's PIN is only accepted to confirm a change they make
        while already signed in (``allow_admin_pin``), so they can set the
        password that new sign-ins and step-ups require.
        """
        user = self._user(user_id)
        version = self._user_version(user)
        account = self._account(user_id)
        if account.get("setup_required"):
            raise ProfileAuthError()
        encoded = account.get("password_hash")
        if not encoded and self.is_admin(user) and not allow_admin_pin:
            raise ProfileAuthError("profile_password_required")
        if encoded:
            valid = await asyncio.to_thread(verify_password, credential, encoded)
            method = "password"
        else:
            _bounded_string(credential, 256)
            valid = credential.isascii() and credential.isdigit() and await asyncio.to_thread(
                verify_pin, credential, user.get("pin_hash", "")
            )
            method = "pin"
        if not valid or self._user_version(self._user(user_id)) != version:
            raise ProfileAuthError()
        return method

    def admin_credential_version(self, user_id: str) -> str:
        """Changes when this person's app password is set, changed or reset."""
        account = self._account(user_id)
        return _fingerprint({key: account.get(key) for key in (
            "epoch", "password_hash", "setup_required")})

    async def async_find_admin_by_password(self, password: str, *, prefer_user_id: str = "") -> dict | None:
        """The administrator whose app password this is, or None.

        For confirming an administrator action, never for signing in. The
        caller charges the attempt first. The person signed in on the device
        is tried first, so they are named when two people share a password.
        """
        if not is_password_shaped(password):
            return None
        admins = [user for user in list(self.storage.data.get("users", [])) if self.is_admin(user)]
        admins.sort(key=lambda user: user.get("id") != prefer_user_id)
        for candidate in admins:
            user_id = candidate.get("id")
            try:
                version = self._user_version(self._user(user_id))
                account = self._account(user_id)
                credential_version = self.admin_credential_version(user_id)
                encoded = account.get("password_hash")
                if not encoded or account.get("setup_required"):
                    continue
                if not await asyncio.to_thread(verify_password, password, encoded):
                    continue
                user = self._user(user_id)
                if (self._user_version(user) == version
                        and self.admin_credential_version(user_id) == credential_version):
                    return user
            except ProfileAuthError:
                # Disabled, outside their hours, or changed while checking.
                continue
        return None

    def _new_session(self, state: dict, user_id: str, binding: dict, method: str,
                     *, tokens: tuple[str, str, str] | None = None) -> dict:
        user = self._user(user_id)
        record = self.devices.get_by_profile(binding["profile_id"])
        if record.get("usage_profile") not in {"personal", "notification_only"}:
            raise ProfileAuthError("profile_personal_device_required")
        owner = record.get("assigned_user_id")
        if owner not in (None, user_id):
            # Reached only after this person's own credential verified, so the
            # reason names no one: the phone is assigned to a different user.
            raise ProfileAuthError("profile_device_assigned_to_other_user")
        scope = "personal" if owner == user_id and record.get("status") == "active" else "registration"
        now = self._clock()
        state.setdefault("checkins", {}).pop(binding["device_id"], None)
        for key, value in list(state["sessions"].items()):
            if value["refresh_expires_at"] <= now or value["binding"]["device_id"] == binding["device_id"]:
                state["sessions"].pop(key, None)
        if len(state["sessions"]) >= MAX_SESSIONS:
            raise ProfileAuthError("profile_session_limit")
        session_id, access, refresh = tokens or (
            secrets.token_urlsafe(24), secrets.token_urlsafe(32), secrets.token_urlsafe(32)
        )
        state["sessions"][session_id] = {
            "authority_id": session_id,
            "user_id": user_id, "binding": binding, "scope": scope, "login_method": method,
            "user_version": self._user_version(user),
            "account_epoch": state["accounts"].get(user_id, {}).get("epoch", 0),
            "access_hash": _digest(access), "refresh_hash": _digest(refresh),
            "access_expires_at": now + ACCESS_TTL,
            "refresh_expires_at": now + REMEMBER_TTL,
        }
        self._clear_attempts(state, user_id)
        return {"schema_version": 1, "user_id": user_id, "scope": scope,
                "access_token": f"{session_id}.{access}",
                "refresh_token": f"{session_id}.{refresh}",
                "access_expires_at": now + ACCESS_TTL,
                "refresh_expires_at": now + REMEMBER_TTL}

    async def async_login(self, *, user_id: str, credential: str | None = None,
                          linked: bool = False, requested_role: str | None = None,
                          **proof) -> dict:
        """Sign a person in. ``requested_role`` applies only while this sign-in
        activates the device; an active device keeps its role."""
        if requested_role not in {None, "personal", "notification_only"}:
            raise ProfileAuthError()
        async with self._lock:
            user_id = _bounded_string(user_id)
            binding = self._proof(operation="linked_login" if linked else "login",
                                  user_id=user_id, **proof)
            await self._charge_attempt(user_id, binding["ha_user_id"],
                                       owner_source=self._owned_by(binding, user_id))
            if linked:
                if self.linked_user(profile_id=binding["profile_id"], ha_user_id=binding["ha_user_id"]) != user_id:
                    raise ProfileAuthError()
                method = "ha_link"
            else:
                method = await self._verify_credential(user_id, credential)
            if self._binding(binding["profile_id"], binding["ha_user_id"], binding["installation_id"]) != binding:
                raise ProfileAuthError()
            user = self._user(user_id)
            verified_user_version = self._user_version(user)
            # Read enrollment policy under the same transaction that assigns
            # the device, so an administrator edit cannot race activation.
            async with storage_config_transaction(self.storage):
                if (self._user_version(self._user(user_id)) != verified_user_version
                        or self._binding(binding["profile_id"], binding["ha_user_id"],
                                         binding["installation_id"]) != binding):
                    raise ProfileAuthError()
                user = self._user(user_id)
                record = self.devices.get_by_profile(binding["profile_id"])
                same_owner_reactivation = (
                    record.get("usage_profile") in {"personal", "notification_only"}
                    and record.get("assigned_user_id") == user_id
                    and record.get("status") == "signed_out"
                )
                stored_transition_role = record.get("role_transition_requested")
                transition_role = (
                    stored_transition_role
                    if stored_transition_role is not None
                    else "personal"
                )
                shared_role_transition = (
                    record.get("usage_profile") == "shared_alarm_interface"
                    and record.get("assigned_user_id") is None
                    and record.get("status") == "signed_out"
                    and record.get("role_boundary_signed_out") is True
                    and transition_role in {"personal", "notification_only"}
                    and stored_transition_role in {None, "personal", "notification_only"}
                    and user.get("allow_personal_device_registration", True) is True
                )
                permitted_new_registration = (
                    record.get("usage_profile") in {"personal", "notification_only"}
                    and record.get("assigned_user_id") is None
                    and record.get("status") in {"pending", "signed_out"}
                    and user.get("allow_personal_device_registration", True) is True
                )
                if same_owner_reactivation or permitted_new_registration or shared_role_transition:
                    expected = {**binding, "device_epoch": binding["device_epoch"] + 1}
                    await self.devices.async_assign(
                        record["device_id"], assigned_user_id=user_id,
                        usage_profile=(
                            # Choosing the type needs the same permission as
                            # changing it later on the device.
                            requested_role if requested_role
                            and user.get("allow_personal_device_registration", True) is True
                            else transition_role if shared_role_transition
                            else record["usage_profile"]),
                    )
                    binding = self._binding(
                        binding["profile_id"], binding["ha_user_id"], binding["installation_id"]
                    )
                    if binding != expected:
                        raise ProfileAuthError()
            if self._binding(binding["profile_id"], binding["ha_user_id"], binding["installation_id"]) != binding:
                raise ProfileAuthError()
            record = self.devices.get_by_profile(binding["profile_id"])
            if (
                record.get("usage_profile") == "personal"
                and record.get("assigned_user_id") == user_id
                and record.get("status") == "active"
                and any(record.get(key) for key in (
                    "widget_action_key", "widget_confirmed_action_key", "widget_handle_hash"
                ))
                and not self.has_device_authority(record["device_id"])
            ):
                # The phone erases widget authority after revocation. Discard
                # orphaned server keys before the new session, not afterwards.
                expected = binding
                await self.devices.async_revoke_widget_key(
                    binding["profile_id"], binding["ha_user_id"]
                )
                binding = self._binding(
                    binding["profile_id"], binding["ha_user_id"], binding["installation_id"]
                )
                if binding != expected:
                    raise ProfileAuthError()
            # Activation and orphaned-key cleanup await device storage. Do not
            # bless credentials or permissions changed during either write.
            if self._user_version(self._user(user_id)) != verified_user_version:
                raise ProfileAuthError()
            state = copy.deepcopy(self._ready())
            new_pin_device = False
            if method == "pin":
                # Remembered per installation, so a relogin on the same phone
                # is not "new"; only a digest is stored.
                known = state["accounts"].setdefault(user_id, {}).setdefault("pin_devices", [])
                installation = _digest(binding["installation_id"])[:32]
                new_pin_device = installation not in known
                if new_pin_device:
                    known.append(installation)
                    del known[:-KNOWN_PIN_DEVICES]
            result = self._new_session(state, user_id, binding, method)
            await self._commit(state)
            await self._log_activity(user_id, "profile_login", binding["device_id"],
                                     extra={"login_method": method,
                                            **({"new_device": True} if new_pin_device else {})})
            return result

    async def async_confirm_location_activation(self, connection, **proof):
        from .storage_transaction import storage_config_transaction
        async with self._lock:
            principal = self.require_connection(connection, profile_id=proof["profile_id"])
            if principal.scope != "personal":
                raise ProfileAuthError()
            self._proof(operation="location_activation", user_id=principal.user_id, **proof)
            async with storage_config_transaction(self.storage):
                self.require_connection(connection, profile_id=proof["profile_id"])
                public = self.devices.require_for_connection(proof["profile_id"], proof["ha_user_id"])
                record = self.devices.data["devices"][public["device_id"]]
                if record.get("departure_evidence_after") and not record.get("departure_location_activated_at"):
                    from .mobile_device_manager import _utc_iso
                    record["departure_location_activated_at"] = _utc_iso()
                    try:
                        await self.storage.save(include_history=False, operation="mobile_location_activated")
                    except BaseException:
                        record.pop("departure_location_activated_at", None)
                        raise
            return {"schema_version": 1, "status": "active"}

    def bind_connection(self, connection, access_token: str, **context) -> ProfilePrincipal:
        principal = self.require_session(access_token, registration=True, **context)
        self._bind_connection(connection, {
            "token": access_token,
            "context": dict(context),
            "user_id": principal.user_id,
            "device_id": principal.device_id,
        })
        return principal

    def _bind_connection(self, connection, binding: dict) -> None:
        previous = self._connection_binding(connection)
        if previous is not None and all(previous.get(key) == binding.get(key) for key in (
                "kind", "context", "user_id", "device_id", "binding")):
            # A renewed session of the same person on the same phone keeps what
            # it opened. Every other rebind ends it.
            self._drop_connection(connection, previous)
        else:
            self.unbind_connection(connection)
        connection_id = id(connection)
        cleanup_key = object()
        entry = {
            **binding,
            "_connection": connection,
            "_cleanup_key": cleanup_key,
        }
        self._connections[connection_id] = entry
        subscriptions = getattr(connection, "subscriptions", None)
        if isinstance(subscriptions, dict):
            def cleanup() -> None:
                current = self._connections.get(connection_id)
                if current is entry:
                    self._connections.pop(connection_id, None)
                    # The phone may already be back on a newer socket.
                    self._revoke_connection_access(connection)

            subscriptions[cleanup_key] = cleanup

    def _connection_binding(self, connection) -> dict | None:
        bound = self._connections.get(id(connection))
        if isinstance(bound, dict) and bound.get("_connection") is connection:
            return bound
        return None

    def require_connection(self, connection, *, profile_id: str,
                           registration: bool = False) -> ProfilePrincipal:
        bound = self._connection_binding(connection)
        if not isinstance(bound, dict) or bound["context"].get("profile_id") != profile_id:
            raise ProfileAuthError("profile_login_required")
        if bound.get("kind") == "shared_terminal":
            binding = self._binding(
                bound["context"]["profile_id"], bound["context"]["ha_user_id"],
                bound["context"]["installation_id"]
            )
            record = self.devices.get_by_profile(profile_id)
            if (binding != bound.get("binding") or record.get("status") != "active"
                or record.get("usage_profile") != "shared_alarm_interface"
                or record.get("approved_usage_profile") != "shared_alarm_interface"
                or (record.get("role_request") or {}).get("status") == "pending_approval"):
                raise ProfileAuthError("profile_login_required")
            return ProfilePrincipal(user_id="", scope="shared_terminal",
                login_method="device", **{key: binding[key] for key in (
                    "ha_user_id", "device_id", "installation_id", "profile_id")})
        return self.require_session(bound["token"], registration=registration, **bound["context"])

    def unbind_connection(self, connection) -> None:
        bound = self._connection_binding(connection)
        if bound is None:
            return
        self._drop_connection(connection, bound)
        self._revoke_camera_media(bound["context"]["profile_id"])

    def _drop_connection(self, connection, bound: dict) -> None:
        self._connections.pop(id(connection), None)
        subscriptions = getattr(connection, "subscriptions", None)
        if isinstance(subscriptions, dict):
            subscriptions.pop(bound.get("_cleanup_key"), None)

    def _revoke_connection_access(self, connection) -> None:
        """End only what this closed socket had open."""
        hass = getattr(self.devices, "hass", None)
        media = getattr(hass, "data", {}).get("home_alarm", {}).get("mobile_camera_media")
        if media is not None:
            try:
                media.revoke_connection(connection)
            except Exception:
                _LOGGER.warning("RUBISE camera media revocation failed")
        try:
            from .mobile_panel_access import revoke_connection_panel_access

            revoke_connection_panel_access(hass, connection)
        except Exception:
            _LOGGER.warning("RUBISE panel access revocation failed")

    def _revoke_camera_media(self, profile_id: str) -> None:
        hass = getattr(self.devices, "hass", None)
        media = getattr(hass, "data", {}).get("home_alarm", {}).get("mobile_camera_media")
        if media is not None:
            try:
                media.revoke_profile(profile_id)
            except Exception:
                _LOGGER.warning("RUBISE camera media revocation failed")
        # Signing out also ends in-app Configuration/History panel access.
        try:
            from .mobile_panel_access import revoke_profile_panel_access

            revoke_profile_panel_access(hass, profile_id)
        except Exception:
            _LOGGER.warning("RUBISE panel access revocation failed")

    def _clear_connections(self) -> None:
        for binding in tuple(self._connections.values()):
            connection = binding.get("_connection")
            if connection is not None:
                self.unbind_connection(connection)
        self._connections.clear()

    def _revoke_live_connections(self, *, user_id: str | None = None,
                                 device_id: str | None = None) -> None:
        protocol = getattr(self.devices, "hass", None)
        protocol = getattr(protocol, "data", {}).get("home_alarm", {}).get(
            "mobile_protocol_manager"
        )
        for binding in list(self._connections.values()):
            connection = binding.get("_connection")
            if connection is None:
                continue
            if user_id is not None and binding.get("user_id") != user_id:
                continue
            if device_id is not None and binding.get("device_id") != device_id:
                continue
            self.unbind_connection(connection)
            if protocol is not None:
                try:
                    protocol.revoke_profile_connection(connection, reason="security_changed")
                except Exception:
                    _LOGGER.warning("RUBISE profile revocation notification failed")

    def revoke_user_connections(self, user_id: str) -> None:
        """Notify live clients after their mutation response has been queued."""
        self._revoke_live_connections(user_id=_bounded_string(user_id))

    def connection_token(self, connection, *, profile_id: str,
                         registration: bool = False) -> str:
        self.require_connection(connection, profile_id=profile_id, registration=registration)
        bound = self._connection_binding(connection)
        token = bound.get("token") if isinstance(bound, dict) else None
        if not token:
            raise ProfileAuthError("profile_personal_device_required")
        return token

    async def async_register_device_key(self, connection, message, operation):
        async with self._lock:
            async with storage_config_transaction(self.storage):
                pending = getattr(self, "_pending_key_updates", None)
                if pending is None:
                    self._pending_key_updates = pending = set()
                pending.add(id(connection))
                try:
                    task = create_config_transaction_task(self._async_register_device_key(connection, message, operation))
                    try:
                        return await asyncio.shield(task)
                    except asyncio.CancelledError:
                        await finish_config_transaction_task(task)
                        raise
                finally:
                    self._key_update_session = None
                    pending.discard(id(connection))

    def key_update_pending(self, connection):
        """A publication deferral, never permission to bypass authentication."""
        return id(connection) in getattr(self, "_pending_key_updates", ())

    async def _async_register_device_key(self, connection, message, operation):
        """Preserve only the initiating session across an authorized key rotation.

        Device authority is committed first. An interrupted private-session
        write requires ordinary login, never rollback of the committed key.
        """
        profile_id = message["profile_id"]
        token = self.connection_token(connection, profile_id=profile_id)
        bound = self._connection_binding(connection)
        context = {key: bound["context"][key] for key in ("profile_id", "ha_user_id", "installation_id")}
        session_id, session = self._session(token, refresh=False, **context)
        self._key_update_session = session
        previous = copy.deepcopy(session["binding"])
        result = await operation()
        current = self._binding(**context)
        if current == previous:
            return result
        expected = {**previous, "device_epoch": previous["device_epoch"] + 1}
        if (message["purpose"] != "action" or current != expected
                or result.get("security_epoch") != current["device_epoch"]):
            raise ProfileAuthError("profile_session_invalid", authority_reason="security_changed")
        state = copy.deepcopy(self._ready())
        continued = state["sessions"].get(session_id)
        if continued is None or continued["binding"] != previous:
            raise ProfileAuthError("profile_session_invalid")
        continued["binding"] = current
        self._validate_session_state(continued, **context)
        await self._commit(state)
        return result

    def _session(self, token: str, *, refresh: bool, profile_id: str,
                 ha_user_id: str, installation_id: str) -> tuple[str, dict]:
        token = _bounded_string(token, 256)
        if "." not in token:
            raise ProfileAuthError("profile_session_invalid")
        session_id, secret = token.split(".", 1)
        session = self._ready()["sessions"].get(session_id)
        field = "refresh" if refresh else "access"
        if not isinstance(session, dict) or not hmac.compare_digest(
            session[f"{field}_hash"], _digest(secret)
        ):
            raise ProfileAuthError("profile_session_invalid")
        if session[f"{field}_expires_at"] <= self._clock():
            raise ProfileAuthError("profile_session_invalid",
                                   authority_reason="session_invalid" if refresh else "access_expired")
        self._validate_session_state(session, profile_id=profile_id,
                                     ha_user_id=ha_user_id, installation_id=installation_id)
        return session_id, session

    def _validate_session_state(self, session: dict, *, profile_id: str,
                                ha_user_id: str, installation_id: str) -> None:
        """Validate the same principal for foreground and background authority."""
        binding = self._binding(profile_id, ha_user_id, installation_id)
        try:
            user = self._user(session["user_id"])
        except ProfileAuthError as error:
            raise ProfileAuthError(error.code, authority_reason="security_changed") from None
        account = self._account(user["id"])
        record = self.devices.get_by_profile(profile_id)
        if (session is getattr(self, "_key_update_session", None)
                and binding == {**session["binding"], "device_epoch": session["binding"]["device_epoch"] + 1}):
            # Receipt/location calls racing this small commit must retry, not
            # turn an in-progress continuation into permanent local opt-out.
            raise ProfileAuthError("profile_key_update_pending")
        if (
            binding != session["binding"]
            or session["user_version"] != self._user_version(user)
            or session["account_epoch"] != account.get("epoch", 0)
            or account.get("setup_required")
            or record.get("usage_profile") not in {"personal", "notification_only"}
            or record.get("assigned_user_id") not in (None, user["id"])
            or (session["scope"] == "personal" and (
                record.get("assigned_user_id") != user["id"] or record.get("status") != "active"
            ))
            or (session["login_method"] == "ha_link"
                and self._ready()["ha_links"].get(ha_user_id) != user["id"])
        ):
            raise ProfileAuthError("profile_session_invalid", authority_reason="security_changed")

    def require_session(self, token: str, *, registration: bool = False, **context) -> ProfilePrincipal:
        _, session = self._session(token, refresh=False, **context)
        if session["scope"] != "personal" and not registration:
            raise ProfileAuthError("profile_registration_required")
        binding = session["binding"]
        return ProfilePrincipal(
            user_id=session["user_id"], scope=session["scope"],
            login_method=session["login_method"],
            **{key: binding[key] for key in ("ha_user_id", "device_id", "installation_id", "profile_id")},
        )

    def require_notification_sync(self, refresh_token: str, *, user_id: str, **proof) -> ProfilePrincipal:
        """Validate read/receipt-only authority without rotating a profile session."""
        binding = self._proof(operation="notification_sync", user_id=user_id, **proof)
        context = {key: binding[key] for key in ("profile_id", "ha_user_id", "installation_id")}
        _, session = self._session(refresh_token, refresh=True, **context)
        if session["user_id"] != user_id or session["scope"] != "personal":
            raise ProfileAuthError("profile_session_invalid")
        return ProfilePrincipal(
            user_id=user_id, scope="notification_sync", login_method=session["login_method"],
            **{key: binding[key] for key in ("ha_user_id", "device_id", "installation_id", "profile_id")},
        )

    def require_background_departure(self, refresh_token: str, *, user_id: str, **context) -> ProfilePrincipal:
        """Validate remembered personal authority without rotating UI credentials.

        The caller must additionally verify the request-bound device signature;
        this principal alone grants no command or configuration access.
        """
        _, session = self._session(refresh_token, refresh=True, **context)
        binding = session["binding"]
        record = self.devices.get_by_profile(binding["profile_id"])
        if (session["user_id"] != user_id or session["scope"] != "personal"
                or record.get("usage_profile") != "personal"):
            raise ProfileAuthError("profile_session_invalid")
        return ProfilePrincipal(
            user_id=user_id, scope="phone_departure_wifi", login_method=session["login_method"],
            **{key: binding[key] for key in ("ha_user_id", "device_id", "installation_id", "profile_id")},
        )

    def background_departure_guard(self, refresh_token: str, *, user_id: str, **context):
        """Capture non-secret authority that survives renewal, never sign-out."""
        principal = self.require_background_departure(refresh_token, user_id=user_id, **context)
        record = self.devices.get_by_profile(principal.profile_id)
        _, _, owner_guard = self._command_owner_context(record)

        def check():
            if owner_guard():
                raise ProfileAuthError("profile_session_invalid")
            return principal

        return check

    def require_notification_action(self, refresh_token: str | None, *, user_id: str,
                                    **proof) -> ProfilePrincipal:
        """Prove the device for a PIN notification action without a live session.

        The alarm PIN authorizes the action itself; this only proves which
        registered phone is asking. A personal phone also presents its profile
        session; an alarm panel has none and proves the device alone.
        """
        binding = self._proof(operation="notification_action", user_id=user_id, **proof)
        identity = {key: binding[key] for key in ("ha_user_id", "device_id", "installation_id", "profile_id")}
        if refresh_token is None:
            self._require_alarm_panel(binding["profile_id"], user_id)
            return ProfilePrincipal(user_id="", scope="notification_action",
                                    login_method="device", **identity)
        context = {key: binding[key] for key in ("profile_id", "ha_user_id", "installation_id")}
        _, session = self._session(refresh_token, refresh=True, **context)
        if session["user_id"] != user_id or session["scope"] != "personal":
            raise ProfileAuthError("profile_session_invalid")
        return ProfilePrincipal(user_id=user_id, scope="notification_action",
                                login_method=session["login_method"], **identity)

    def _require_alarm_panel(self, profile_id: str, user_id: str) -> None:
        """An approved Alarm Panel has nobody signed in, so its device proof stands alone."""
        record = self.devices.get_by_profile(profile_id)
        if (user_id or not isinstance(record, dict) or record.get("status") != "active"
                or record.get("usage_profile") != "shared_alarm_interface"
                or record.get("approved_usage_profile") != "shared_alarm_interface"
                or (record.get("role_request") or {}).get("status") == "pending_approval"):
            raise ProfileAuthError("profile_session_invalid")

    def _checkin(self, token: str, *, user_id: str, device_id: str, **context) -> dict:
        row = self._ready().get("checkins", {}).get(device_id)
        if (not isinstance(row, dict)
                or not hmac.compare_digest(row["token_hash"], _digest(_bounded_string(token, 256)))
                or row["user_id"] != user_id
                or row["expires_at"] <= self._clock()):
            raise ProfileAuthError("profile_session_invalid")
        # The same checks as a session: key, epoch, assignment, user and link.
        self._validate_session_state(row, **context)
        return row

    async def async_notification_catchup(self, *, user_id: str, checkin_token: str | None = None,
                                         refresh_token: str | None = None,
                                         **proof) -> tuple[ProfilePrincipal, dict | None]:
        """Prove the device for one check-in, without any command authority.

        A live session issues the check-in authority. After that it slides for
        30 days per use, up to 180 days from the session that issued it. An
        alarm panel has no session, so it proves the device every time instead.
        """
        if not user_id and checkin_token is None and refresh_token is None:
            binding = self._proof(operation="notification_catchup", user_id="", **proof)
            self._require_alarm_panel(binding["profile_id"], user_id)
            return ProfilePrincipal(
                user_id="", scope="notification_catchup", login_method="device",
                **{key: binding[key] for key in ("ha_user_id", "device_id", "installation_id", "profile_id")},
            ), None
        if (checkin_token is None) == (refresh_token is None):
            raise ProfileAuthError()
        async with self._lock:
            binding = self._proof(operation="notification_catchup", user_id=user_id, **proof)
            context = {key: binding[key] for key in ("profile_id", "ha_user_id", "installation_id")}
            device_id = binding["device_id"]
            now = self._clock()
            issued = None
            login_method = None
            if checkin_token is not None:
                row = self._checkin(checkin_token, user_id=user_id, device_id=device_id, **context)
                login_method = row["login_method"]
                if now - row["extended_at"] >= CHECKIN_EXTEND_AFTER:
                    state = copy.deepcopy(self._ready())
                    state["checkins"][device_id].update(
                        expires_at=min(now + CHECKIN_TTL, row["cap_at"]), extended_at=now)
                    await self._commit(state)
            else:
                _, session = self._session(refresh_token, refresh=True, **context)
                if session["user_id"] != user_id or session["scope"] != "personal":
                    raise ProfileAuthError("profile_session_invalid")
                login_method = session["login_method"]
                token = secrets.token_urlsafe(32)
                state = copy.deepcopy(self._ready())
                rows = state.setdefault("checkins", {})
                for key, value in list(rows.items()):
                    if value.get("expires_at", 0) <= now:
                        rows.pop(key, None)
                rows[device_id] = {
                    "token_hash": _digest(token), "user_id": user_id, "binding": binding,
                    "scope": "personal", "login_method": login_method,
                    "user_version": session["user_version"], "account_epoch": session["account_epoch"],
                    "expires_at": now + CHECKIN_TTL, "cap_at": now + CHECKIN_CAP, "extended_at": now,
                }
                await self._commit(state)
                issued = {"checkin_token": token, "checkin_expires_at": now + CHECKIN_TTL}
            return ProfilePrincipal(
                user_id=user_id, scope="notification_catchup", login_method=login_method,
                **{key: binding[key] for key in ("ha_user_id", "device_id", "installation_id", "profile_id")},
            ), issued

    def recheck_notification_catchup(self, principal: ProfilePrincipal, *,
                                     checkin_token: str | None = None,
                                     refresh_token: str | None = None) -> None:
        """Recheck proven check-in authority after asynchronous work."""
        if principal.scope != "notification_catchup":
            raise ProfileAuthError("profile_session_invalid")
        context = {key: getattr(principal, key) for key in ("profile_id", "ha_user_id", "installation_id")}
        if not principal.user_id and checkin_token is None and refresh_token is None:
            if self._binding(**context)["device_id"] != principal.device_id:
                raise ProfileAuthError("profile_session_invalid")
            self._require_alarm_panel(principal.profile_id, principal.user_id)
            return
        if checkin_token is not None:
            self._checkin(checkin_token, user_id=principal.user_id,
                          device_id=principal.device_id, **context)
            return
        _, session = self._session(refresh_token, refresh=True, **context)
        if session["user_id"] != principal.user_id or session["scope"] != "personal":
            raise ProfileAuthError("profile_session_invalid")

    def recheck_notification_sync(self, refresh_token: str, principal: ProfilePrincipal) -> None:
        """Recheck previously proven notification authority after asynchronous work."""
        if principal.scope != "notification_sync":
            raise ProfileAuthError("profile_session_invalid")
        context = {key: getattr(principal, key) for key in ("profile_id", "ha_user_id", "installation_id")}
        _, session = self._session(refresh_token, refresh=True, **context)
        if session["user_id"] != principal.user_id or session["scope"] != "personal":
            raise ProfileAuthError("profile_session_invalid")

    async def async_renew(self, refresh_token: str, *, user_id: str, **proof) -> dict:
        async with self._lock:
            _bounded_string(refresh_token, 256)
            binding = self._proof(operation="renew", user_id=user_id, **proof)
            context = {key: binding[key] for key in ("profile_id", "ha_user_id", "installation_id")}
            # Recovery needs both the old client token and fresh server-only
            # entropy. An old token alone must not predict its replacement.
            previous_hash = _digest(refresh_token)
            successor = next((
                value for value in self._ready()["sessions"].values()
                if hmac.compare_digest(value.get("previous_refresh_hash", ""), previous_hash)
                and value.get("renewal_recovery_until", 0) > self._clock()
            ), None)
            nonce = (
                successor["renewal_nonce"] if successor is not None
                else secrets.token_hex(32)
            )
            tokens = tuple(
                hmac.new(bytes.fromhex(nonce),
                         b"rubise-profile-renew-v1:" + label + b":" + refresh_token.encode(),
                         hashlib.sha256).hexdigest()
                for label in (b"session", b"access", b"refresh")
            )
            if successor is not None:
                self._validate_session_state(successor, **context)
                if successor["user_id"] != user_id:
                    raise ProfileAuthError()
                return {
                    "schema_version": 1, "user_id": user_id, "scope": successor["scope"],
                    "access_token": f"{tokens[0]}.{tokens[1]}",
                    "refresh_token": f"{tokens[0]}.{tokens[2]}",
                    "access_expires_at": successor["access_expires_at"],
                    "refresh_expires_at": successor["refresh_expires_at"],
                }
            session_id, session = self._session(refresh_token, refresh=True, **context)
            if session["user_id"] != user_id:
                raise ProfileAuthError()
            state = copy.deepcopy(self._ready())
            result = self._new_session(state, user_id, binding, session["login_method"],
                                       tokens=tokens)
            state["sessions"][tokens[0]].update(
                authority_id=session.get("authority_id", session_id),
                previous_refresh_hash=previous_hash,
                renewal_nonce=nonce,
                renewal_recovery_until=self._clock() + RENEWAL_RECOVERY_TTL,
            )
            await self._commit(state)
            return result

    async def async_logout(self, token: str, **context) -> str:
        async with self._lock:
            session_id, session = self._session(token, refresh=False, **context)
            state = copy.deepcopy(self._ready())
            state["sessions"].pop(session_id, None)
            state.setdefault("checkins", {}).pop(session["binding"]["device_id"], None)
            await self._commit(state)
            await self._log_activity(session["user_id"], "profile_logout",
                                     session["binding"]["device_id"])
            return session["binding"]["device_id"]

    @staticmethod
    def _invalidate_user(state: dict, user_id: str) -> None:
        account = state["accounts"].setdefault(user_id, {})
        account["epoch"] = account.get("epoch", 0) + 1
        for key, value in list(state["sessions"].items()):
            if value["user_id"] == user_id:
                state["sessions"].pop(key, None)
        checkins = state.setdefault("checkins", {})
        for key, value in list(checkins.items()):
            if value.get("user_id") == user_id:
                checkins.pop(key, None)

    async def async_reconfirm_credential(self, *, user_id: str, ha_user_id: str,
                                         credential: str) -> str:
        """Re-verify the signed-in user's own PIN or password for a step-up.

        This never creates, renews or replaces a session. Failures are charged
        against the same throttle buckets as a login; a success clears them,
        so repeated step-ups never throttle the person's next sign-in.
        Administrators must use their password.
        """
        async with self._lock:
            await self._charge_attempt(user_id, ha_user_id, owner_source=True)
            method = await self._verify_credential(user_id, credential)
            await self._async_clear_attempts(user_id)
            return method

    async def async_charge_step_up(self, *, user_id: str, ha_user_id: str) -> None:
        """Charge a step-up checked elsewhere (an administrator's alarm PIN)."""
        async with self._lock:
            await self._charge_attempt(user_id, ha_user_id, owner_source=True)

    async def async_step_up_succeeded(self, user_id: str) -> None:
        async with self._lock:
            await self._async_clear_attempts(user_id)

    async def async_change_password(self, token: str, *, current_credential: str,
                                    password: str | None, confirm_remove: bool = False,
                                    **context) -> None:
        async with self._lock:
            _, session = self._session(token, refresh=False, **context)
            if session["scope"] != "personal":
                raise ProfileAuthError("profile_registration_required")
            user_id = session["user_id"]
            await self._charge_attempt(user_id, context["ha_user_id"], owner_source=True)
            method = await self._verify_credential(user_id, current_credential, allow_admin_pin=True)
            if password is None and (not confirm_remove or method != "password"):
                raise ProfileAuthError("profile_password_removal_confirmation_required")
            if password is None and self.is_admin(self._user(user_id)):
                # Administrators keep a password; removing it would lock them out.
                raise ProfileAuthError("profile_password_required")
            encoded = await asyncio.to_thread(hash_password, password) if password is not None else None
            self._session(token, refresh=False, **context)
            state = copy.deepcopy(self._ready())
            self._invalidate_user(state, user_id)
            self._clear_attempts(state, user_id)
            if encoded:
                state["accounts"][user_id]["password_hash"] = encoded
            else:
                state["accounts"][user_id].pop("password_hash", None)
            await self._commit(state)
            await self._log_activity(
                user_id,
                "profile_password_removed" if encoded is None else "profile_password_changed",
                session["binding"]["device_id"],
            )

    async def async_update_profile(self, token: str, *, current_credential: str,
                                   name: str | None = None, pin: str | None = None,
                                   **context) -> dict:
        """Change only the authenticated person's name/PIN after fresh auth."""
        async with self._lock:
            _, session = self._session(token, refresh=False, **context)
            if session["scope"] != "personal":
                raise ProfileAuthError("profile_registration_required")
            user_id = session["user_id"]
            await self._charge_attempt(user_id, context["ha_user_id"], owner_source=True)
            await self._verify_credential(user_id, current_credential, allow_admin_pin=True)
            self._session(token, refresh=False, **context)
            user = self._user(user_id)
            if name is None and pin is None:
                raise ProfileAuthError("profile_update_empty")
            if pin is not None and self.devices.get_by_profile(context["profile_id"]).get("usage_profile") != "personal":
                raise ProfileAuthError("profile_personal_device_required")
            clean_name = None
            if name is not None:
                if not isinstance(name, str) or not name.strip() or len(name.strip()) > 80:
                    raise ProfileAuthError("invalid_profile_name")
                clean_name = name.strip()
                if any(ord(char) < 32 or 127 <= ord(char) <= 159 for char in clean_name):
                    raise ProfileAuthError("invalid_profile_name")
            if pin is not None:
                if not is_valid_user_pin(pin):
                    raise ProfileAuthError("invalid_profile_pin")
                await async_prime_new_pin(self.storage, pin)
                self._session(token, refresh=False, **context)
                if not self.storage.is_pin_unique(pin, exclude_id=user_id):
                    # The answer confirms someone's alarm PIN: the attempt
                    # stays charged and administrators are told.
                    self._security_alert("app_pin_collision", user_id)
                    raise ProfileAuthError("profile_pin_in_use")
                if self.storage.get_sos_config().get("enabled") and self.storage.is_emergency_pin(pin):
                    raise ProfileAuthError("profile_pin_in_use")
            encoded_pin = hash_new_pin(self.storage, pin) if pin is not None else None
            self._session(token, refresh=False, **context)
            # Admin mutations may run while the expensive verifier is computed.
            if pin is not None and (
                not self.storage.is_pin_unique(pin, exclude_id=user_id)
                or (self.storage.get_sos_config().get("enabled")
                    and self.storage.is_emergency_pin(pin))
            ):
                raise ProfileAuthError("profile_pin_in_use")
            user = self._user(user_id)
            previous = copy.deepcopy(user)
            if clean_name is not None:
                user["name"] = clean_name
            if pin is not None:
                user["pin_hash"] = encoded_pin
            try:
                await self.storage.save(
                    emit_config_changed=True, changed_domains={"users", "history"},
                    change_source="mobile_profile", operation="profile_self_update",
                )
            except BaseException:
                user.clear()
                user.update(previous)
                raise
            state = copy.deepcopy(self._ready())
            # A new PIN is a credential change and ends every session. A
            # display-name change is not; keep the person signed in.
            revoke = pin is not None
            if revoke:
                self._invalidate_user(state, user_id)
            self._clear_attempts(state, user_id)
            await self._commit(state)
            await self._log_activity(
                user_id, "profile_update", session["binding"]["device_id"],
                extra={"changed_fields": [key for key, value in (("name", name), ("pin", pin)) if value is not None]},
            )
            return {"schema_version": 1, "user_id": user_id, "name": user.get("name"),
                    "session_revoked": revoke}

    @asynccontextmanager
    async def _configuration_safe_lock(self):
        # Panel callers already own configuration persistence. Do not wait in
        # reverse lock order behind a login/key operation that needs that lock.
        # The check and uncontended acquire have no intervening suspension.
        if current_config_transaction(self.storage) and self._lock.locked():
            raise ProfileAuthError("profile_auth_busy")
        async with self._lock:
            yield

    async def async_admin_link(self, *, ha_user_id: str, user_id: str | None,
                               audit_projection: dict | None = None) -> None:
        """Internal admin operation; the API caller must enforce HA admin policy."""
        async with self._configuration_safe_lock():
            _bounded_string(ha_user_id)
            if user_id is not None:
                self._user(_bounded_string(user_id))
            state = copy.deepcopy(self._ready())
            if audit_projection is not None:
                operation_id = audit_projection["id"]
                digest = audit_projection.get("digest")
                journal = state.setdefault("config_audit_journal", {})
                completed = state.setdefault("completed_config_operations", {})
                existing = journal.get(operation_id) if operation_id in journal else completed.get(operation_id)
                if operation_id in journal or operation_id in completed:
                    existing_digest = existing.get("digest") if isinstance(existing, dict) else existing
                    if existing_digest is not None and existing_digest != digest:
                        raise ProfileAuthError("operation_id_reused")
                    return
            old = state["ha_links"].get(ha_user_id)
            if old == user_id:
                return
            for affected in {old, user_id} - {None}:
                self._invalidate_user(state, affected)
            if user_id is None:
                state["ha_links"].pop(ha_user_id, None)
            else:
                state["ha_links"][ha_user_id] = user_id
            if audit_projection is not None:
                state.setdefault("config_audit_journal", {})[audit_projection["id"]] = {
                    "digest": audit_projection.get("digest"),
                    "audit": copy.deepcopy(audit_projection["audit"]),
                }
            await self._commit(state)
            for affected in {old, user_id} - {None}:
                self._revoke_live_connections(user_id=affected)

    async def async_admin_reset(self, user_id: str, *, audit_projection: dict | None = None) -> dict:
        """Issue a setup code once; no password or linked-login fallback."""
        async with self._configuration_safe_lock():
            self._user(_bounded_string(user_id))
            state = copy.deepcopy(self._ready())
            if audit_projection is not None:
                operation_id = audit_projection["id"]
                digest = audit_projection.get("digest")
                journal = state.setdefault("config_audit_journal", {})
                completed = state.setdefault("completed_config_operations", {})
                existing = journal.get(operation_id) if operation_id in journal else completed.get(operation_id)
                if operation_id in journal or operation_id in completed:
                    existing_digest = existing.get("digest") if isinstance(existing, dict) else existing
                    if existing_digest is not None and existing_digest != digest:
                        raise ProfileAuthError("operation_id_reused")
                    return {"committed": True, "setup_code_unavailable": True}
            self._invalidate_user(state, user_id)
            code = secrets.token_urlsafe(24)
            expires = self._clock() + RESET_TTL
            account = state["accounts"][user_id]
            account.update(setup_required=True, reset_hash=_digest(code), reset_expires_at=expires)
            if audit_projection is not None:
                state.setdefault("config_audit_journal", {})[audit_projection["id"]] = {
                    "digest": audit_projection.get("digest"),
                    "audit": copy.deepcopy(audit_projection["audit"]),
                }
            await self._commit(state)
            self._revoke_live_connections(user_id=user_id)
            return {"setup_code": code, "expires_at": expires}

    async def async_project_config_audits(self) -> None:
        """Caller holds the config transaction lock; replay only audit projection."""
        async with self._configuration_safe_lock():
            for operation_id, journal_entry in list(
                self._ready().get("config_audit_journal", {}).items()
            ):
                if isinstance(journal_entry, dict) and isinstance(journal_entry.get("audit"), dict):
                    audit = journal_entry["audit"]
                    digest = journal_entry.get("digest")
                else:
                    audit = journal_entry
                    digest = None
                projected = self.storage.data.get("_profile_audit_projection_ids", [])
                if operation_id not in projected:
                    before_audit = copy.deepcopy(self.storage.data.get("audit_log"))
                    before_ids = copy.deepcopy(projected)
                    try:
                        self.storage.append_config_audit(**copy.deepcopy(audit))
                        self.storage.data["_profile_audit_projection_ids"] = (projected + [operation_id])[-2048:]
                        await self.storage.save(
                            emit_config_changed=True, changed_domains={"users", "history"},
                            change_source="panel", operation_id=operation_id,
                        )
                    except BaseException:
                        if before_audit is None:
                            self.storage.data.pop("audit_log", None)
                        else:
                            self.storage.data["audit_log"] = before_audit
                        self.storage.data["_profile_audit_projection_ids"] = before_ids
                        raise
                state = copy.deepcopy(self._ready())
                state["config_audit_journal"].pop(operation_id, None)
                completed = state.setdefault("completed_config_operations", {})
                completed.pop(operation_id, None)
                completed[operation_id] = digest
                state["completed_config_operations"] = dict(list(completed.items())[-2048:])
                await self._commit(state)

    async def async_complete_reset(self, *, user_id: str, setup_code: str,
                                   password: str, **proof) -> None:
        async with self._lock:
            _bounded_string(user_id)
            binding = self._proof(operation="setup", user_id=user_id, **proof)
            record = self.devices.get_by_profile(binding["profile_id"])
            if (record.get("usage_profile") not in {"personal", "notification_only"}
                or record.get("assigned_user_id") not in (None, user_id)):
                raise ProfileAuthError()
            await self._complete_reset_locked(user_id, setup_code, password,
                ha_user_id=binding["ha_user_id"], device_id=binding["device_id"],
                binding_valid=lambda: self._binding(binding["profile_id"], binding["ha_user_id"],
                                                     binding["installation_id"]) == binding,
                owner_source=self._owned_by(binding, user_id))

    async def _complete_reset_locked(self, user_id, setup_code, password, *, ha_user_id,
                                     binding_valid, device_id="", owner_source=False):
        await self._charge_attempt(user_id, ha_user_id, owner_source=owner_source)
        version = self._user_version(self._user(user_id))
        account = self._account(user_id)
        if (not account.get("setup_required") or account.get("reset_expires_at", 0) <= self._clock()
                or not hmac.compare_digest(account.get("reset_hash", ""), _digest(_bounded_string(setup_code)))):
            raise ProfileAuthError()
        encoded = await asyncio.to_thread(hash_password, password)
        if self._user_version(self._user(user_id)) != version or not binding_valid():
            raise ProfileAuthError()
        state = copy.deepcopy(self._ready())
        self._invalidate_user(state, user_id)
        self._clear_attempts(state, user_id)
        account = state["accounts"][user_id]
        for key in ("reset_hash", "reset_expires_at", "setup_required"):
            account.pop(key, None)
        account["password_hash"] = encoded
        await self._commit(state)
        self._revoke_live_connections(user_id=user_id)
        await self._log_activity(user_id, "profile_password_reset", device_id)

    async def async_invalidate_user(self, user_id: str) -> None:
        """Call on profile security changes, including disablement and deletion."""
        async with self._lock:
            _bounded_string(user_id)
            state = copy.deepcopy(self._ready())
            self._invalidate_user(state, user_id)
            await self._commit(state)
            self._revoke_live_connections(user_id=user_id)

    async def async_invalidate_device(self, device_id: str) -> None:
        """Call on revocation to prevent sessions reviving after reapproval."""
        async with self._lock:
            _bounded_string(device_id)
            state = copy.deepcopy(self._ready())
            for key, value in list(state["sessions"].items()):
                if value["binding"]["device_id"] == device_id:
                    state["sessions"].pop(key, None)
            state.setdefault("checkins", {}).pop(device_id, None)
            await self._commit(state)
            self._revoke_live_connections(device_id=device_id)

    def has_device_authority(self, device_id: str) -> bool:
        """Return whether a personal device retains remembered authority."""
        try:
            records = getattr(self.devices, "data", {}).get("devices", {})
            record = records.get(device_id) if isinstance(records, dict) else None
            if not isinstance(record, dict):
                getter = getattr(self.devices, "get", None)
                record = getter(device_id) if callable(getter) else None
            if not isinstance(record, dict):
                return False
            if (
                record.get("status") != "active"
                or record.get("usage_profile") != "personal"
                or not record.get("assigned_user_id")
            ):
                return False
            now = self._clock()
            for session in self._ready()["sessions"].values():
                binding = session.get("binding", {})
                if (
                    session.get("scope") == "personal"
                    and session.get("user_id") == record.get("assigned_user_id")
                    and session.get("refresh_expires_at", 0) > now
                    and binding.get("device_id") == device_id
                    and binding.get("device_epoch") == int(record.get("security_epoch", 0))
                    and binding.get("server_generation") == self.devices.server_generation
                ):
                    self._validate_session_state(session, **{
                        key: binding[key] for key in (
                            "profile_id", "ha_user_id", "installation_id"
                        )
                    })
                    return True
        except (KeyError, TypeError, ProfileAuthError, MobileDeviceError):
            pass
        return False

    async def async_invalidate_all_sessions(self) -> None:
        """Required after restore; also discards all outstanding device proofs."""
        async with self._lock:
            state = copy.deepcopy(self._ready())
            state["sessions"] = {}
            state["checkins"] = {}
            await self._commit(state)
            self._clear_challenges()
            self._revoke_live_connections()
            self._clear_connections()

    async def async_export_recovery(self) -> dict:
        """Export same-install credentials without reusable session authority."""
        async with self._lock:
            state = copy.deepcopy(self._ready())
            state["sessions"] = {}
            state["checkins"] = {}
            state["attempts"] = {}
            state["reenrollment_requests"] = {}
            return state

    async def async_restore_recovery(self, payload: dict) -> None:
        """Restore private profile state and invalidate all live authority."""
        if not isinstance(payload, dict) or payload.get("version") != STORE_VERSION:
            raise ProfileAuthError("profile_auth_recovery_invalid")
        candidate = copy.deepcopy(payload)
        for key in ("accounts", "ha_links", "sessions", "attempts"):
            if not isinstance(candidate.get(key), dict):
                raise ProfileAuthError("profile_auth_recovery_invalid")
        for key in ("config_audit_journal", "completed_config_operations"):
            if key in candidate and not isinstance(candidate.get(key), dict):
                raise ProfileAuthError("profile_auth_recovery_invalid")
        candidate["sessions"] = {}
        candidate["checkins"] = {}
        candidate["attempts"] = {}
        candidate["reenrollment_requests"] = {}
        async with self._lock:
            await self._commit(candidate)
            self._clear_challenges()
            self._revoke_live_connections()
            self._clear_connections()

    def authenticate_shared_terminal(self, **proof) -> dict:
        binding = self._proof(operation="shared_terminal", user_id="", **proof)
        record = self.devices.get_by_profile(binding["profile_id"])
        if (record.get("status") != "active"
            or record.get("usage_profile") != "shared_alarm_interface"
            or record.get("approved_usage_profile") != "shared_alarm_interface"
            or (record.get("role_request") or {}).get("status") == "pending_approval"):
            raise ProfileAuthError()
        return {"kind": "shared_terminal", "binding": binding, "user_id": None}

    async def async_enroll_panel(self, connection, *, verify_admin, **proof) -> dict:
        """Make this proven device an Alarm Panel on an administrator's word.

        A panel belongs to nobody, so no RUBISE user signs in. The device
        proves its own key and ``verify_admin`` checks the credential typed
        on it. ``verify_admin`` charges the sign-in throttle, which takes this
        lock, so it runs between the proof and the change.
        """
        async with self._lock:
            binding = self._proof(operation="panel_enroll", user_id="", **proof)
        context = {key: binding[key] for key in ("profile_id", "ha_user_id", "installation_id")}
        admin = await verify_admin(ProfilePrincipal(
            user_id="", scope="shared_terminal", login_method="device",
            device_id=binding["device_id"], **context))
        async with self._lock:
            async with storage_config_transaction(self.storage):
                if self._binding(**context) != binding:
                    raise ProfileAuthError()
                await self.devices.async_enroll_panel(binding["device_id"], admin=admin)
        # The new epoch and role already refuse every earlier personal session.
        # This socket is told only after its own answer; the others right away.
        self.unbind_connection(connection)
        await self.async_invalidate_device(binding["device_id"])
        self._bind_connection(connection, {
            "kind": "shared_terminal", "binding": self._binding(**context), "context": context,
        })
        return {"schema_version": 1, "scope": "shared_terminal", "device_id": binding["device_id"]}

    def bind_shared_terminal(self, connection, **proof) -> dict:
        result = self.authenticate_shared_terminal(**proof)
        binding = result["binding"]
        self._bind_connection(connection, {
            "kind": "shared_terminal", "binding": binding,
            "context": {key: binding[key] for key in (
                "profile_id", "ha_user_id", "installation_id")},
        })
        return {"schema_version": 1, "scope": "shared_terminal"}

    def bind_registered_shared_terminal(
        self,
        connection,
        *,
        profile_id: str,
        ha_user_id: str,
        installation_id: str,
        authorization: dict | None = None,
    ) -> dict:
        """Accept terminal startup only with a current device-anchor proof.

        This compatibility path is intentionally unavailable to Personal and
        pending-role devices. The HA connection, installation registration,
        current device epoch, and existing device-anchor binding all have to
        resolve to the same already-approved shared terminal.
        """
        if authorization is None:
            raise ProfileAuthError("profile_login_required")
        binding = self._proof(
            profile_id=profile_id, ha_user_id=ha_user_id,
            installation_id=installation_id, operation="shared_terminal",
            user_id="", authorization=authorization,
        )
        record = self.devices.get_by_profile(profile_id)
        if (
            record.get("status") != "active"
            or record.get("usage_profile") != "shared_alarm_interface"
            or record.get("approved_usage_profile") != "shared_alarm_interface"
            or (record.get("role_request") or {}).get("status") == "pending_approval"
        ):
            raise ProfileAuthError("profile_login_required")
        self._bind_connection(connection, {
            "kind": "shared_terminal",
            "binding": binding,
            "context": {
                key: binding[key]
                for key in ("profile_id", "ha_user_id", "installation_id")
            },
        })
        return {"schema_version": 1, "scope": "shared_terminal"}

    async def async_teardown(self) -> None:
        from .storage_transaction import finish_config_transaction_task
        self._closing = True
        if self._recovery_task is not None:
            self._recovery_task.cancel()
        if self._teardown_task is None:
            self._teardown_task = asyncio.create_task(self._drain_teardown())
        try:
            try:
                await asyncio.wait_for(asyncio.shield(self._teardown_task), 10)
            except TimeoutError:
                _LOGGER.warning("RUBISE profile teardown is waiting for a durable operation")
                await finish_config_transaction_task(self._teardown_task)
        except asyncio.CancelledError:
            await finish_config_transaction_task(self._teardown_task)
            raise

    async def _drain_teardown(self):
        async with self._lock:
            self._clear_connections()
            self._clear_challenges()
            self._state = None
