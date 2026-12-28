"""Validated HA-local transport secrets and consent epochs, never cloud accounts."""
from __future__ import annotations

import asyncio
from copy import deepcopy
import secrets
import time

import hmac

from .mobile_cloud_protocol import LEGACY_RUBISE_CLOUD, b64, canonical, consent, key_from_seed, sha, unb64

MAX_DESTINATIONS = 128
# Pausing keeps the enrollment so turning cloud delivery back on needs no new
# provider token, attestation or gateway enrollment; it expires into a revoke.
PAUSE_SECONDS = 7 * 86400
# Full enrollments cost a provider token, an attestation and a gateway
# enrollment, so they are bounded per device. Resume only flips local state.
PREPARE_LIMIT = 6
PREPARE_WINDOW = 86400
PREPARE_INTERVAL = 30
RESUME_LIMIT = 60
DEVICE_FIELDS = {"profile", "device", "mode", "epoch", "generation", "registration_binding", "content_key",
                 "destination", "app_key", "transcript", "capability", "claims", "renew_at", "renew_failures",
                 "remote_revoke_pending", "retired", "revoke_at", "revoke_failures", "authority",
                 "paused_until", "pause_reason", "prepares", "resumes", "service", "proof"}
# Phones on a direct service (their own Firebase project or UnifiedPush) hold
# no gateway capability, so nothing expires or renews for them.
DIRECT_EXPIRY = 2**31 - 1
PROOF_SECONDS = 300
# "user": the phone asked for it. "authorization": HA holds delivery while an
# access window, target or global switch is off, and resumes it on its own.
PAUSE_REASONS = {"", "user", "authorization"}


class CloudStateError(ValueError):
    pass


class CloudRateLimited(CloudStateError):
    def __init__(self, retry_after):
        super().__init__("cloud_enrollment_rate_limited")
        self.retry_after = max(1, int(retry_after))


def is_gateway(row):
    return row["service"]["type"] == "rubise_cloud"


def expiry(row):
    """When this enrollment stops carrying alerts (0 when it never did)."""
    if is_gateway(row):
        return row["claims"].get("exp", 0)
    return DIRECT_EXPIRY if row["claims"].get("authorization_family") else 0


def proof_frame(row):
    """The destination proof HA itself sends for a direct service; the app
    treats it exactly like the gateway's."""
    digest = sha(canonical(row["transcript"]))
    return {"schema": "rubise_destination_proof_v3", "ticket": sha(("ticket\0" + digest).encode()),
            "transcript_hash": digest, "challenge": row["proof"]["challenge"]}


class HouseholdCloudState:
    def __init__(self, data, save, clock=time.time):
        data = deepcopy(data)
        for row in data.get("destinations", {}).values():
            if isinstance(row, dict):
                row.setdefault("retired", [])
                row.setdefault("revoke_at", 0)
                row.setdefault("revoke_failures", 0)
                row.setdefault("authority", "")
                row.setdefault("paused_until", 0)
                row.setdefault("pause_reason", "user" if row.get("mode") == "paused" else "")
                row.setdefault("prepares", [])
                row.setdefault("resumes", [0, 0])
                row.setdefault("service", deepcopy(LEGACY_RUBISE_CLOUD))
                row.setdefault("proof", {})
                if "content_token" in row:
                    capability = row.get("capability", "")
                    expires_at = row.get("claims", {}).get("exp", 0)
                    retired = list(row.get("retired", []))
                    if capability and expires_at > clock():
                        retired.append({"capability": capability, "expires_at": expires_at})
                    row["content_key"] = b64(bytes(32))
                    row.pop("content_token", None)
                    row.update(mode="local_only", capability="", claims={}, renew_at=0,
                               remote_revoke_pending=False, retired=retired[-8:],
                               revoke_at=int(clock()) if retired else 0)
        self.validate(data)
        self.data, self.save, self.clock = deepcopy(data), save, clock
        self.lock = asyncio.Lock()
        self.changed = asyncio.Event()

    @staticmethod
    def empty():
        return {"version": 3, "root_seed": b64(secrets.token_bytes(32)),
                "sender_seed": b64(secrets.token_bytes(32)), "destinations": {}}

    @classmethod
    async def create(cls, hass):
        from homeassistant.helpers.storage import Store
        store = Store(hass, 1, "home_alarm.cloud_transport_secrets_v3", private=True)
        data = await store.async_load()
        if data is None:
            data = cls.empty()
            await store.async_save(data)
        service = cls(data, store.async_save)
        if service.data != data:
            await store.async_save(service.data)
        return service

    @staticmethod
    def validate(data):
        if (not isinstance(data, dict) or set(data) != {"version", "root_seed", "sender_seed", "destinations"}
                or data["version"] != 3 or len(unb64(data["root_seed"], 64)) != 32
                or len(unb64(data["sender_seed"], 64)) != 32):
            raise CloudStateError("cloud_state_invalid")
        rows = data["destinations"]
        if not isinstance(rows, dict) or len(rows) > MAX_DESTINATIONS:
            raise CloudStateError("cloud_state_invalid")
        for device, row in rows.items():
            if (not isinstance(device, str) or not 1 <= len(device) <= 160 or not isinstance(row, dict)
                    or set(row) != DEVICE_FIELDS or row["device"] != device
                    or row["mode"] not in {"local_only", "cloud_pending", "cloud", "paused"}
                    or type(row["epoch"]) is not int or not 0 <= row["epoch"] <= 2**31 - 1
                    or type(row["generation"]) is not int or not 1 <= row["generation"] <= 2**31 - 1
                    or not isinstance(row["profile"], str) or not 1 <= len(row["profile"]) <= 128
                    or not isinstance(row["authority"], str) or len(row["authority"]) not in {0, 64}
                    or not isinstance(row["destination"], str) or not 16 <= len(row["destination"]) <= 4096
                    or len(unb64(row["app_key"], 64)) != 32
                    or not isinstance(row["capability"], str) or len(row["capability"]) > 8192
                    or not isinstance(row["claims"], dict) or not isinstance(row["transcript"], dict)
                    or type(row["remote_revoke_pending"]) is not bool
                    or type(row["revoke_at"]) is not int or row["revoke_at"] < 0
                    or type(row["revoke_failures"]) is not int or not 0 <= row["revoke_failures"] <= 10
                    or not isinstance(row["retired"], list) or len(row["retired"]) > 8
                    or type(row["renew_failures"]) is not int or not 0 <= row["renew_failures"] <= 10
                    or type(row["renew_at"]) is not int or row["renew_at"] < 0
                    or type(row["paused_until"]) is not int or row["paused_until"] < 0
                    or (row["mode"] == "paused") != (row["paused_until"] > 0)
                    or row["pause_reason"] not in PAUSE_REASONS
                    or (row["mode"] == "paused") != (row["pause_reason"] != "")
                    or not isinstance(row["prepares"], list) or len(row["prepares"]) > PREPARE_LIMIT
                    or any(type(item) is not int or item < 0 for item in row["prepares"])
                    or not isinstance(row["resumes"], list) or len(row["resumes"]) != 2
                    or any(type(item) is not int or item < 0 for item in row["resumes"])):
                raise CloudStateError("cloud_state_invalid")
            from .mobile_push_services import validate_service
            try:
                if validate_service(row["service"]) != row["service"]:
                    raise CloudStateError("cloud_state_invalid")
            except CloudStateError:
                raise CloudStateError("cloud_state_invalid") from None
            proof = row["proof"]
            if (not isinstance(proof, dict)
                    or (proof and (set(proof) != {"challenge", "expires_at"} or not isinstance(proof["challenge"], str)
                                   or len(unb64(proof["challenge"], 64)) != 32
                                   or type(proof["expires_at"]) is not int or proof["expires_at"] < 0))
                    or (not is_gateway(row) and row["capability"])):
                raise CloudStateError("cloud_state_invalid")
            for retired in row["retired"]:
                # A capability retired when a phone left the RUBISE cloud keeps
                # the gateway it came from, so it can still be revoked there.
                if (not isinstance(retired, dict) or not {"capability", "expires_at"} <= set(retired) <= {"capability", "expires_at", "service"}
                        or not isinstance(retired["capability"], str) or not 1 <= len(retired["capability"]) <= 8192
                        or type(retired["expires_at"]) is not int or retired["expires_at"] < 0
                        or ("service" in retired and (not isinstance(retired["service"], dict)
                                                      or retired["service"].get("type") != "rubise_cloud"
                                                      or validate_service(retired["service"]) != retired["service"]))):
                    raise CloudStateError("cloud_state_invalid")
            if len(unb64(row["content_key"], 64)) != 32:
                raise CloudStateError("cloud_state_invalid")

    async def _commit(self, updated):
        self.validate(updated)
        await self.save(updated)
        self.data = updated
        self.changed.set()

    def row(self, profile, device):
        row = self.data["destinations"].get(device)
        return deepcopy(row) if row and row["profile"] == profile else None

    def status(self, profile, device):
        row = self.row(profile, device)
        if row is None:
            return {"mode": "local_only", "policy_epoch": 0, "status": "local_only"}
        status = row["mode"]
        if status == "cloud":
            status = "expired" if expiry(row) <= self.clock() else "renewal_degraded" if row["renew_failures"] else "ready"
        result = {"mode": row["mode"], "policy_epoch": row["epoch"], "status": status, "push_service": row["service"]["type"],
                  "destination_generation": row["generation"], "remote_revoke_pending": row["remote_revoke_pending"]}
        if row["mode"] == "paused":
            result["paused_until"] = row["paused_until"]
            result["pause_reason"] = row["pause_reason"]
        retry = self.prepare_retry_after(row)
        if retry:
            result["enrollment_retry_after"] = retry
        return result

    def prepare_retry_after(self, row):
        """Seconds until another full enrollment is allowed (0 when allowed)."""
        now = int(self.clock())
        recent = [item for item in (row or {}).get("prepares", []) if item > now - PREPARE_WINDOW]
        waits = []
        if recent and recent[-1] + PREPARE_INTERVAL > now:
            waits.append(recent[-1] + PREPARE_INTERVAL - now)
        if len(recent) >= PREPARE_LIMIT:
            waits.append(recent[-PREPARE_LIMIT] + PREPARE_WINDOW - now)
        return max(waits, default=0)

    def policy(self, profile, device):
        row = self.row(profile, device)
        return (bool(row and row["mode"] == "cloud" and expiry(row) > self.clock()),
                row["epoch"] if row else 0)

    async def prepare(self, *, profile, device, destination, app_key, content_key, platform, expected_epoch,
                      authority="", service=None):
        from .mobile_push_services import UNIFIEDPUSH, unifiedpush_endpoint, validate_service
        if platform != "android" or len(unb64(app_key, 64)) != 32 or len(unb64(content_key, 64)) != 32:
            raise CloudStateError("cloud_platform_unavailable")
        if not isinstance(destination, str) or not 16 <= len(destination) <= 4096 or any(ord(c) < 33 or ord(c) > 126 for c in destination):
            raise CloudStateError("destination_invalid")
        service = validate_service(service)
        if service["type"] == UNIFIEDPUSH:
            try:
                unifiedpush_endpoint(destination)
            except CloudStateError:
                raise CloudStateError("destination_invalid") from None
        async with self.lock:
            now = int(self.clock())
            previous = self.row(profile, device)
            if device in self.data["destinations"] and previous is None:
                raise CloudStateError("cloud_profile_mismatch")
            if (previous and previous["mode"] == "cloud_pending" and previous["destination"] == destination
                    and previous["authority"] == authority
                    and previous["app_key"] == app_key and previous["content_key"] == content_key
                    and previous["service"] == service
                    and previous["transcript"].get("expires_at", 0) > now
                    and expected_epoch in {previous["epoch"], previous["epoch"] - 1}):
                return self.handoff(previous)
            if expected_epoch != (previous["epoch"] if previous else 0):
                raise CloudStateError("cloud_policy_changed")
            if previous is None and len(self.data["destinations"]) >= MAX_DESTINATIONS:
                raise CloudStateError("cloud_destination_capacity")
            retry = self.prepare_retry_after(previous)
            if retry:
                raise CloudRateLimited(retry)
            prepares = [item for item in previous["prepares"] if item > now - PREPARE_WINDOW] if previous else []
            prepares = (prepares + [now])[-PREPARE_LIMIT:]
            retired = [item for item in previous["retired"] if item["expires_at"] > now] if previous else []
            if previous and previous["capability"] and previous["claims"].get("exp", 0) > now:
                old = {"capability": previous["capability"], "expires_at": previous["claims"]["exp"]}
                if previous["service"] != service:
                    old["service"] = previous["service"]
                retired.append(old)
            if len(retired) > 8:
                raise CloudStateError("cloud_revocation_pending")
            epoch = expected_epoch + 1
            generation = previous["generation"] + 1 if previous else 1
            binding = secrets.token_urlsafe(24)
            unsigned = {
                "schema": "rubise_enrollment_consent_v3", "request_id": secrets.token_urlsafe(24),
                "issued_at": now, "expires_at": now + PROOF_SECONDS,
                "root_key": b64(key_from_seed(self.data["root_seed"]).public_key().public_bytes_raw()),
                "sender_key": b64(key_from_seed(self.data["sender_seed"]).public_key().public_bytes_raw()),
                "app_key": app_key, "destination_hash": sha(destination.encode()),
                "destination_generation": generation, "registration_binding": binding,
                "content_key_digest": sha(unb64(content_key, 64)), "platform": platform,
                "firebase_app_id": service.get("app_id", ""), "policy_epoch": epoch, "nonce": secrets.token_urlsafe(24),
            }
            if service["type"] != "rubise_cloud":
                # The gateway's transcript stays exactly as it was; only direct
                # services, which new apps alone can ask for, name themselves.
                unsigned["push_service"] = service["type"]
            transcript = consent(unsigned, self.data["root_seed"])
            proof = ({} if service["type"] == "rubise_cloud"
                     else {"challenge": b64(secrets.token_bytes(32)), "expires_at": now + PROOF_SECONDS})
            row = {"profile": profile, "device": device, "mode": "cloud_pending", "epoch": epoch,
                   "generation": generation, "registration_binding": binding, "content_key": content_key,
                   "destination": destination, "app_key": app_key, "transcript": transcript,
                   "capability": "", "claims": {}, "renew_at": 0, "renew_failures": 0,
                   "remote_revoke_pending": False, "retired": retired, "revoke_at": now if retired else 0,
                   "revoke_failures": 0, "authority": authority, "paused_until": 0, "pause_reason": "", "prepares": prepares,
                   "resumes": previous["resumes"] if previous else [0, 0], "service": service, "proof": proof}
            updated = deepcopy(self.data)
            updated["destinations"][device] = row
            await self._commit(updated)
            return self.handoff(row)

    @staticmethod
    def handoff(row):
        return {"transcript": deepcopy(row["transcript"]), "policy_epoch": row["epoch"]}

    async def install(self, *, profile, device, expected_epoch, capability, claims):
        """Caller must verify publisher signature before passing these claims."""
        async with self.lock:
            row = self.row(profile, device)
            if not row or row["epoch"] != expected_epoch or row["mode"] in {"local_only", "paused"}:
                raise CloudStateError("cloud_policy_changed")
            consent = row["transcript"]
            expected = {
                "sub": sha(unb64(consent["root_key"], 64)),
                "sender_key_thumbprint": sha(unb64(consent["sender_key"], 64)),
                "app_key_thumbprint": sha(unb64(consent["app_key"], 64)),
                **{key: consent[key] for key in ("destination_hash", "destination_generation", "registration_binding",
                                                "content_key_digest", "policy_epoch", "platform", "firebase_app_id")},
            }
            if any(claims.get(key) != value for key, value in expected.items()):
                raise CloudStateError("cloud_capability_binding_mismatch")
            if row["claims"] and claims.get("authorization_family") != row["claims"].get("authorization_family"):
                raise CloudStateError("cloud_capability_binding_mismatch")
            if claims.get("exp", 0) <= self.clock() or claims.get("iat", 0) < row["claims"].get("iat", 0):
                raise CloudStateError("cloud_capability_expired")
            # Stable bounded jitter avoids a fresh renewal storm on restart.
            jitter = int(sha(row["registration_binding"].encode())[:4], 16) % 3601
            updated = deepcopy(self.data)
            updated["destinations"][device] = {**row, "mode": "cloud", "capability": capability,
                "claims": deepcopy(claims), "renew_at": claims["iat"] + 7 * 86400 + jitter, "renew_failures": 0}
            await self._commit(updated)

    async def install_direct(self, *, profile, device, expected_epoch, challenge):
        """Finish a direct-service enrollment once the phone returns the proof
        HA pushed through that service."""
        async with self.lock:
            row = self.row(profile, device)
            now = int(self.clock())
            if not row or row["epoch"] != expected_epoch or row["mode"] != "cloud_pending" or is_gateway(row):
                raise CloudStateError("cloud_policy_changed")
            proof = row["proof"]
            if (not proof or proof["expires_at"] <= now or not isinstance(challenge, str)
                    or not hmac.compare_digest(challenge.encode(), proof["challenge"].encode())):
                raise CloudStateError("destination_proof_invalid")
            family = secrets.token_hex(32)
            updated = deepcopy(self.data)
            updated["destinations"][device] = {**row, "mode": "cloud", "proof": {}, "renew_at": 0, "renew_failures": 0,
                "claims": {"authorization_family": family, "iat": now}}
            await self._commit(updated)
            return family

    async def disable(self, profile, device, expected_epoch):
        async with self.lock:
            row = self.row(profile, device)
            if row is None:
                return
            if row["epoch"] != expected_epoch:
                raise CloudStateError("cloud_policy_changed")
            updated = deepcopy(self.data)
            updated["destinations"][device] = {**row, "mode": "local_only", "epoch": row["epoch"] + 1,
                "remote_revoke_pending": bool(row["capability"]), "renew_at": 0,
                "revoke_at": int(self.clock()), "revoke_failures": 0, "paused_until": 0, "pause_reason": "", "proof": {}}
            await self._commit(updated)

    async def pause(self, profile, device, expected_epoch, *, reason="user"):
        """Stop cloud delivery now but keep the enrollment for a quick resume.

        The epoch is unchanged because the capability is bound to it; sending
        stops because ``policy`` requires ``mode == "cloud"``. Anything that is
        not an active enrollment is removed instead.
        """
        async with self.lock:
            row = self.row(profile, device)
            if row is None:
                return
            if row["epoch"] != expected_epoch:
                raise CloudStateError("cloud_policy_changed")
            if reason not in {"user", "authorization"}:
                raise CloudStateError("cloud_pause_invalid")
            if row["mode"] == "paused":
                if reason == "user" and row["pause_reason"] != "user":
                    # The phone's own pause must not be undone by HA later.
                    updated = deepcopy(self.data)
                    updated["destinations"][device] = {**row, "pause_reason": "user"}
                    await self._commit(updated)
                return
            now = int(self.clock())
            until = min(now + PAUSE_SECONDS, int(expiry(row)) - 86400)
            updated = deepcopy(self.data)
            if row["mode"] != "cloud" or (is_gateway(row) and not row["capability"]) or until <= now:
                updated["destinations"][device] = {**row, "mode": "local_only", "epoch": row["epoch"] + 1,
                    "remote_revoke_pending": bool(row["capability"]), "renew_at": 0,
                    "revoke_at": now, "revoke_failures": 0, "paused_until": 0, "pause_reason": ""}
            else:
                updated["destinations"][device] = {**row, "mode": "paused", "paused_until": until,
                                                   "pause_reason": reason}
            await self._commit(updated)

    async def resume(self, *, profile, device, expected_epoch, destination, app_key, content_key, authority):
        """Return a paused enrollment to cloud delivery without re-enrolling."""
        async with self.lock:
            row = self.row(profile, device)
            now = int(self.clock())
            if (not row or row["mode"] != "paused" or row["epoch"] != expected_epoch
                    or row["paused_until"] <= now or expiry(row) <= now
                    or (is_gateway(row) and not row["capability"]) or row["authority"] != authority
                    or row["destination"] != destination or row["app_key"] != app_key
                    or row["content_key"] != content_key):
                raise CloudStateError("cloud_resume_unavailable")
            start, count = row["resumes"]
            if start > now - PREPARE_WINDOW and count >= RESUME_LIMIT:
                raise CloudRateLimited(start + PREPARE_WINDOW - now)
            resumes = [start, count + 1] if start > now - PREPARE_WINDOW else [now, 1]
            updated = deepcopy(self.data)
            updated["destinations"][device] = {**row, "mode": "cloud", "paused_until": 0, "pause_reason": "",
                                               "resumes": resumes}
            await self._commit(updated)

    async def resume_held(self, profile, device, expected_epoch, authority):
        """End an HA authorization hold; a phone's own pause is left alone."""
        async with self.lock:
            row = self.row(profile, device)
            now = int(self.clock())
            if (not row or row["mode"] != "paused" or row["pause_reason"] != "authorization"
                    or row["epoch"] != expected_epoch or row["paused_until"] <= now
                    or expiry(row) <= now or (is_gateway(row) and not row["capability"])
                    or row["authority"] != authority):
                return False
            updated = deepcopy(self.data)
            updated["destinations"][device] = {**row, "mode": "cloud", "paused_until": 0, "pause_reason": ""}
            await self._commit(updated)
            return True

    async def revoked(self, profile, device, capability):
        async with self.lock:
            row = self.row(profile, device)
            if row is None:
                return
            row["retired"] = [item for item in row["retired"] if item["capability"] != capability]
            if row["mode"] == "local_only" and row["capability"] == capability:
                row.update(capability="", claims={}, remote_revoke_pending=False)
            row.update(revoke_failures=0, revoke_at=0)
            updated = deepcopy(self.data)
            updated["destinations"][device] = row
            await self._commit(updated)

    async def revocation_failed(self, profile, device):
        async with self.lock:
            row = self.row(profile, device)
            if row is None:
                return
            count = min(row["revoke_failures"] + 1, 10)
            row.update(revoke_failures=count,
                       revoke_at=int(self.clock()) + (300, 3600, 21600, 86400)[min(count - 1, 3)])
            updated = deepcopy(self.data)
            updated["destinations"][device] = row
            await self._commit(updated)

    async def renewal_failed(self, profile, device, epoch):
        async with self.lock:
            row = self.row(profile, device)
            if not row or row["mode"] != "cloud" or row["epoch"] != epoch:
                return
            count = min(row["renew_failures"] + 1, 10)
            delay = (300, 3600, 21600, 86400)[min(count - 1, 3)]
            updated = deepcopy(self.data)
            updated["destinations"][device] = {**row, "renew_failures": count, "renew_at": int(self.clock()) + delay}
            await self._commit(updated)


class UnavailableCloudState(HouseholdCloudState):
    """Stands in when the stored cloud state fails validation.

    Cloud delivery is off and every change is refused, but the stored file is
    never read again or overwritten, so it can be repaired. Direct delivery to
    phones does not depend on it and keeps working."""

    def __init__(self, clock=time.time):
        async def refuse(_data):
            raise CloudStateError("cloud_state_unavailable")
        super().__init__(self.empty(), refuse, clock)
