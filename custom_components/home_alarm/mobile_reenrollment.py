"""Explicit, credential-authenticated replacement of an installation.

Candidates live in the private profile-auth store, not the device registry.
Configuration publication and session issuance are separate, replayable commits.
"""

from __future__ import annotations

import asyncio
import base64
import copy
import hashlib
import hmac
import json
import secrets
from contextlib import AsyncExitStack
from uuid import uuid4

from cryptography.hazmat.primitives import serialization
from cryptography.hazmat.primitives.asymmetric import ec

from .mobile_device_manager import MobileDeviceError, _utc_iso
from .mobile_secure_actions import _verify_es256
from .profile_auth import ProfileAuthError, ProfilePrincipal, _bounded_string, _fingerprint
from .storage_transaction import (
    capture_containers, create_config_transaction_task, finish_config_transaction_task,
    storage_config_transaction,
)

REQUEST_TTL = 15 * 60
RESPONSE_TTL = 90
MAX_REQUESTS = 128
REPLACEMENT_DOMAINS = (
    "mobile_app", "notifications", "device_sensor_alerts", "sensor_manager",
    "sensor_alerts", "security", "escalation", "audit_log", "_history_projection_outbox",
)
OPERATIONS = frozenset({"setup", "authenticate", "enroll_panel", "preview", "commit", "status", "cancel"})


def departure_root(data):
    return data.get("sensor_manager", {}).get("recipes", {}).get(
        "smart_arm_triggers", {}).get("location_aware_arming", {})


class MobileReenrollment:
    def __init__(self, authority):
        self.auth = authority
        self.devices = authority.devices
        self.storage = authority.storage
        # Bound to a request, not a phone: kept apart from sign-in challenges.
        self.challenges: dict[str, dict] = {}

    def _matches(self, ha_user_id, installation_id, *, committed_profile=None,
                 replace_active=False, owner=None):
        matches = [record for record in self.devices.data["devices"].values()
                   if isinstance(record, dict)
                   and record.get("installation_id") == installation_id
                   and record.get("profile_id") != committed_profile]
        if not matches or any(record.get("ha_user_id") != ha_user_id for record in matches):
            raise MobileDeviceError("installation_already_registered")
        if any(record.get("status") == "disabled" for record in matches):
            raise MobileDeviceError("device_disabled")
        for record in matches:
            if record.get("status") == "revoked":
                continue
            if replace_active and self._is_panel(record):
                # A panel belongs to nobody, so only an administrator's
                # credential may replace it, never a person's sign-in.
                if owner is not None:
                    raise MobileDeviceError("installation_already_registered")
                continue
            if (not replace_active or record.get("status") not in {"active", "signed_out"}
                    or record.get("usage_profile") not in {"personal", "notification_only"}
                    or not record.get("assigned_user_id")):
                raise MobileDeviceError("installation_already_registered")
            if ((record.get("role_request") or {}).get("status") == "pending_approval"
                    or record.get("approved_usage_profile") not in {None, record.get("usage_profile")}):
                raise MobileDeviceError("profile_device_approval_required")
            if owner is not None and record.get("assigned_user_id") != owner:
                raise ProfileAuthError("profile_authentication_failed")
        if len({row.get("usage_profile") for row in matches if row.get("status") != "revoked"}) > 1:
            raise MobileDeviceError("installation_already_registered")
        return matches

    @staticmethod
    def _is_panel(record):
        return (record.get("status") in {"active", "signed_out"}
                and record.get("usage_profile") == "shared_alarm_interface")

    def _request_matches(self, request, *, owner=None):
        matches = self._matches(request["ha_user_id"], request["installation_id"],
                                replace_active=request["metadata"].get("replace_active") is True,
                                owner=owner)
        if {row["device_id"] for row in matches} != set(request["source_ids"]):
            raise ProfileAuthError("reenrollment_revision_conflict")
        return matches

    def _requests(self):
        rows = self.auth._ready().get("reenrollment_requests", {})
        if not isinstance(rows, dict):
            raise ProfileAuthError("profile_auth_storage_invalid")
        return rows

    def pinned_device_ids(self):
        now = self.auth._clock()
        return {device_id for request in self._requests().values()
                if request.get("expires_at", 0) > now
                and request.get("server_generation") == self.devices.server_generation
                for device_id in request.get("source_ids", [])}

    def cleanup_pins(self):
        return [{"status": "pending", "installation_id": request["installation_id"],
                 "ha_registration_id": request["metadata"]["ha_registration_id"]}
                for request in self._requests().values()
                if request.get("expires_at", 0) > self.auth._clock()
                and request.get("server_generation") == self.devices.server_generation]

    def _request(self, request_id, ha_user_id):
        request = self._requests().get(_bounded_string(request_id))
        if (not isinstance(request, dict) or request.get("ha_user_id") != ha_user_id
                or request.get("server_generation") != self.devices.server_generation
                or request.get("expires_at", 0) <= self.auth._clock()):
            raise ProfileAuthError("reenrollment_expired")
        return request

    def _authorized(self, request):
        user_id = request.get("user_id")
        user = self.auth._user(user_id)
        if (request.get("user_version") != self.auth._user_version(user)
                or request.get("account_epoch") != self.auth._account(user_id).get("epoch", 0)
                or user.get("allow_personal_device_registration", True) is not True):
            raise ProfileAuthError("reenrollment_not_permitted")
        return user

    async def begin(self, *, ha_user_id, request_id, profile_id, installation_id,
                    platform, app_version, device_name, ha_registration_id, key, identity_key,
                    replace_active=False):
        async with self.auth._lock:
            if type(replace_active) is not bool:
                raise ProfileAuthError("invalid_reenrollment_request")
            for value in (request_id, profile_id, installation_id):
                _bounded_string(value)
            if platform not in {"android", "ios"}:
                raise MobileDeviceError("unsupported_platform")
            for value, maximum in ((app_version, 64), (device_name, 80), (ha_registration_id, 160)):
                _bounded_string(value, maximum)
            if not isinstance(key, dict) or set(key) != {"algorithm", "public_key", "hardware_backed", "authentication_required"}:
                raise ProfileAuthError("invalid_public_key")
            try:
                raw = base64.b64decode(_bounded_string(key["public_key"], 4096), validate=True)
                public = (serialization.load_der_public_key(raw) if key["algorithm"] == "ES256_DER"
                          else ec.EllipticCurvePublicKey.from_encoded_point(ec.SECP256R1(), raw)
                          if key["algorithm"] == "ES256_X963" else None)
                if (not isinstance(public, ec.EllipticCurvePublicKey)
                        or not isinstance(public.curve, ec.SECP256R1)
                        or key["authentication_required"] is not False
                        or type(key["hardware_backed"]) is not bool):
                    raise ValueError()
            except (ValueError, TypeError):
                raise ProfileAuthError("invalid_public_key") from None
            if (not isinstance(identity_key, dict) or set(identity_key) != set(key)
                    or identity_key.get("authentication_required") is not False
                    or type(identity_key.get("hardware_backed")) is not bool
                    or identity_key.get("algorithm") not in {"ES256_DER", "ES256_X963"}):
                raise ProfileAuthError("invalid_public_key")
            try:
                raw = base64.b64decode(_bounded_string(identity_key["public_key"], 4096), validate=True)
                public = (serialization.load_der_public_key(raw) if identity_key["algorithm"] == "ES256_DER"
                          else ec.EllipticCurvePublicKey.from_encoded_point(ec.SECP256R1(), raw))
                if not isinstance(public, ec.EllipticCurvePublicKey) or not isinstance(public.curve, ec.SECP256R1):
                    raise ValueError()
            except (ValueError, TypeError):
                raise ProfileAuthError("invalid_public_key") from None
            metadata = dict(ha_user_id=ha_user_id, profile_id=profile_id,
                            installation_id=installation_id, platform=platform,
                            app_version=app_version, device_name=device_name,
                            ha_registration_id=ha_registration_id, key=key, identity_key=identity_key)
            if replace_active:
                metadata["replace_active"] = True
            existing = self._requests().get(request_id)
            if existing:
                request = self._request(request_id, ha_user_id)
                if request["metadata"] != metadata:
                    raise ProfileAuthError("operation_id_reused")
            else:
                if self.devices.get_by_profile(profile_id) is not None:
                    raise ProfileAuthError("reenrollment_fresh_profile_required")
                matches = self._matches(ha_user_id, installation_id, replace_active=replace_active)
                now = self.auth._clock()
                state = copy.deepcopy(self.auth._ready())
                rows = state.setdefault("reenrollment_requests", {})
                for old_id, old in list(rows.items()):
                    # A finished request is kept only to replay a lost reply. Once
                    # the same phone enrolls again (for example after a reinstall,
                    # which also loses the old request id) it is dropped, so it
                    # neither blocks the phone nor holds a slot until it expires.
                    superseded = (old.get("ha_user_id") == ha_user_id
                                  and old.get("installation_id") == installation_id
                                  and self._committed(old) is not None)
                    if (superseded or old.get("expires_at", 0) <= now
                            or old.get("server_generation") != self.devices.server_generation):
                        rows.pop(old_id)
                if any(row["ha_user_id"] == ha_user_id and row["installation_id"] == installation_id
                       for row in rows.values()):
                    raise ProfileAuthError("reenrollment_already_pending")
                if len(rows) >= MAX_REQUESTS:
                    raise ProfileAuthError("reenrollment_capacity")
                rows[request_id] = dict(metadata=copy.deepcopy(metadata), ha_user_id=ha_user_id,
                                       installation_id=installation_id, profile_id=profile_id,
                                       server_generation=self.devices.server_generation,
                                       expires_at=now + REQUEST_TTL,
                                       source_ids=[row["device_id"] for row in matches])
                await self.auth._commit(state)
            sources = [self.devices.data["devices"].get(item) or {}
                       for item in self._request(request_id, ha_user_id)["source_ids"]]
            latest = max(sources, key=lambda row: str(row.get("updated_at") or ""), default={})
            return {"schema_version": 1, "profiles": self.auth.discovery(),
                    # A panel still registered can only come back as a panel.
                    "panel_only": any(self._is_panel(row) for row in sources),
                    "previous_role": latest.get("usage_profile"),
                    "request_id": request_id, "expires_at": self._request(request_id, ha_user_id)["expires_at"]}

    async def challenge(self, *, ha_user_id, request_id, operation, payload):
        async with self.auth._lock:
            request = self._request(request_id, ha_user_id)
            if operation not in OPERATIONS or not isinstance(payload, dict):
                raise ProfileAuthError()
            fields = {"setup": {"user_id", "setup_code", "password"}, "authenticate": {"user_id", "credential"}, "enroll_panel": {"method", "credential"}, "commit": {"choice", "revision"}}.get(operation, set())
            if set(payload) != fields or any(not isinstance(value, str) or len(value) > 256 for value in payload.values()):
                raise ProfileAuthError("invalid_reenrollment_request")
            now = self.auth._clock()
            challenges = self.challenges
            for key, value in list(challenges.items()):
                if value["expires_at"] <= now:
                    challenges.pop(key)
            if len(challenges) >= 128:
                raise ProfileAuthError("reenrollment_capacity")
            challenge_id = secrets.token_urlsafe(24)
            canonical = json.dumps({"schema_version": 1, "operation": "reenrollment_" + operation,
                                    "request_id": request_id, "challenge_id": challenge_id,
                                    "ha_user_id": ha_user_id, "profile_id": request["profile_id"],
                                    "installation_id": request["installation_id"],
                                    "server_generation": request["server_generation"],
                                    "key_digest": _fingerprint(request["metadata"]["key"]),
                                    "payload_digest": _fingerprint(payload), "expires_at": now + 90},
                                   sort_keys=True, separators=(",", ":")).encode()
            challenges[challenge_id] = dict(canonical=canonical, request_id=request_id,
                                            operation=operation, payload=copy.deepcopy(payload),
                                            expires_at=now + 90)
            return {"schema_version": 1, "challenge_id": challenge_id,
                    "challenge": base64.b64encode(canonical).decode(), "expires_at": now + 90}

    def _prove(self, request, request_id, operation, payload, authorization):
        if not isinstance(authorization, dict):
            raise ProfileAuthError()
        challenge = self.challenges.pop(authorization.get("challenge_id"), None)
        if (not challenge or challenge.get("request_id") != request_id
                or challenge.get("operation") != operation or challenge.get("payload") != payload
                or challenge["expires_at"] <= self.auth._clock()
                or _verify_es256(request["metadata"]["key"], challenge["canonical"], authorization.get("signature", ""))):
            raise ProfileAuthError("reenrollment_proof_invalid")

    async def enroll_panel(self, *, ha_user_id, request_id, payload, authorization, verify_admin):
        """Add a removed or reinstalled device again as an Alarm Panel.

        Nothing is restored: a panel's settings belong to the household, and
        the administrator who types the credential sets it up afresh.
        """
        async with self.auth._lock:
            request = self._request(request_id, ha_user_id)
            self._prove(request, request_id, "enroll_panel", payload, authorization)
        # Charges the sign-in throttle, which takes the lock itself.
        admin = await verify_admin(ProfilePrincipal(
            user_id="", scope="shared_terminal", login_method="device",
            device_id="installation:" + request["installation_id"], ha_user_id=ha_user_id,
            installation_id=request["installation_id"], profile_id=request["profile_id"]))
        async with self.auth._lock:
            request = self._request(request_id, ha_user_id)
            task = create_config_transaction_task(self._commit_panel(request, admin))
            try:
                await asyncio.shield(task)
            except asyncio.CancelledError:
                await finish_config_transaction_task(task)
                raise
            record = self._committed(request)
            self._retire_source_connections(request)
            return {"schema_version": 1, "status": "committed", "profile_id": request["profile_id"],
                    "device_id": record["device_id"], "choice": "fresh", "session": None}

    async def _commit_panel(self, request, admin):
        async with storage_config_transaction(self.storage):
            existing = self._committed(request)
            if existing is not None:
                if not self._is_panel(existing):
                    raise ProfileAuthError("reenrollment_already_committed")
                return
            sources = self._request_matches(request)
            if self.devices.get_by_profile(request["profile_id"]) is not None:
                raise ProfileAuthError("reenrollment_fresh_profile_required")
            rollback = capture_containers(self.storage.data, REPLACEMENT_DOMAINS)
            try:
                metadata = request["metadata"]
                now, device_id = _utc_iso(), "mobile_" + uuid4().hex
                revoked = []
                for old in sources:
                    if old.get("status") != "revoked":
                        self.devices._set_status_in_memory(old["device_id"], "revoked")
                        old["revocation_reason"] = "authenticated_replacement"
                        revoked.append(old)
                record = {key: metadata[key] for key in (
                    "profile_id", "ha_user_id", "installation_id", "platform",
                    "app_version", "device_name", "ha_registration_id")}
                target_id = "rubise_app_" + device_id
                record.update(device_id=device_id, assigned_user_id=None,
                              native_target_id=target_id, native_target_enabled=False,
                              usage_profile="shared_alarm_interface",
                              approved_usage_profile="shared_alarm_interface", status="active",
                              mobile_setup_required=True, security_epoch=1,
                              notification_setup_defaults_eligible=True,
                              device_anchor_key=copy.deepcopy(metadata["key"]),
                              identity_key=copy.deepcopy(metadata["identity_key"]),
                              created_at=now, updated_at=now, last_seen_at=now,
                              last_trusted_activity_at=now, trusted_unlocked_actions_enabled=False,
                              reenrollment={"request_digest": _fingerprint(metadata), "choice": "fresh",
                                            "committed_at": self.auth._clock()})
                self.devices.data["devices"][device_id] = record
                # A re-added device never adopts an old target, so it needs its
                # own. Reconciliation turns it on once the app is reachable.
                self.storage.data.setdefault("notifications", {}).setdefault("devices", {})[target_id] = {
                    "name": metadata["device_name"], "target_type": "rubise_native_app",
                    "source": "rubise_registration", "lifecycle_state": "active",
                    "enabled": False, "available": False, "delivery_preference_configured": False,
                    "rubise_mobile_device_id": device_id, "settings": {}}
                self._detach_targets(revoked, now)
                self.devices._audit_panel_enrolled(record, admin, before=None)
                await self.devices._persist(
                    "mobile_panel_reenrolled",
                    changed_domains=set(REPLACEMENT_DOMAINS) - {"audit_log", "_history_projection_outbox"})
            except BaseException:
                rollback()
                raise

    async def execute(self, *, ha_user_id, request_id, operation, payload, authorization):
        async with self.auth._lock:
            request = self._request(request_id, ha_user_id)
            self._prove(request, request_id, operation, payload, authorization)
            if operation == "setup":
                if self._committed(request):
                    raise ProfileAuthError("reenrollment_already_committed")
                def binding_valid():
                    self._request(request_id, ha_user_id)
                    self._request_matches(request, owner=payload["user_id"])
                    return True
                binding_valid()
                await self.auth._complete_reset_locked(_bounded_string(payload["user_id"]),
                    payload["setup_code"], payload["password"], ha_user_id=ha_user_id, binding_valid=binding_valid)
                return {"schema_version": 1, "status": "password_configured"}
            if operation == "authenticate":
                if set(payload) != {"user_id", "credential"}:
                    raise ProfileAuthError()
                user_id = _bounded_string(payload["user_id"])
                await self.auth._charge_attempt(user_id, ha_user_id)
                method = await self.auth._verify_credential(user_id, payload["credential"])
                user = self.auth._user(user_id)
                if user.get("allow_personal_device_registration", True) is not True:
                    raise ProfileAuthError("reenrollment_not_permitted")
                self._request_matches(request, owner=user_id)
                state = copy.deepcopy(self.auth._ready())
                state["reenrollment_requests"][request_id].update(
                    user_id=user_id, user_version=self.auth._user_version(user),
                    account_epoch=self.auth._account(user_id).get("epoch", 0), login_method=method,
                    expires_at=self.auth._clock() + REQUEST_TTL)
                self.auth._clear_attempts(state, user_id)
                await self.auth._commit(state)
                return self._preview(self._request(request_id, ha_user_id))
            if operation == "cancel":
                if payload:
                    raise ProfileAuthError()
                committed = self._committed(request)
                if committed and committed.get("status") != "revoked":
                    if (committed.get("assigned_user_id") != request.get("user_id")
                            or committed.get("security_epoch") != 1
                            or committed.get("device_anchor_key") != request["metadata"]["key"]):
                        raise ProfileAuthError("reenrollment_authority_changed")
                    async with storage_config_transaction(self.storage):
                        await self.devices.async_admin_manage(
                            action="revoke", device_ids=[committed["device_id"]], confirmed=True,
                            actor={"source": "mobile_reenrollment_cancel"})
                state = copy.deepcopy(self.auth._ready())
                state["reenrollment_requests"].pop(request_id)
                await self.auth._commit(state)
                return {"schema_version": 1, "status": "cancelled"}
            self._authorized(request)
            if operation == "preview" and not payload:
                return self._preview(request)
            if operation == "status" and not payload:
                return await self._result(request, request_id)
            if operation != "commit" or set(payload) != {"choice", "revision"} or payload["choice"] not in {"accept", "fresh"}:
                raise ProfileAuthError()
            task = create_config_transaction_task(self._commit(request, request_id, payload))
            try:
                await asyncio.shield(task)
            except asyncio.CancelledError:
                await finish_config_transaction_task(task)
                raise
            return await self._result(request, request_id)

    def _source_finished_setup(self, configuration):
        source = self.devices.data["devices"].get(configuration["source_id"]) or {}
        # Registrations from before mobile setup existed never needed it.
        return source.get("mobile_setup_required") is not True or bool(source.get("mobile_setup_completed_at"))

    def _committed(self, request):
        record = self.devices.get_by_profile(request["profile_id"])
        receipt = (record or {}).get("reenrollment", {})
        return record if receipt.get("request_digest") == _fingerprint(request["metadata"]) else None

    def _configuration(self, request):
        matches = self._request_matches(request, owner=request["user_id"])
        from .mobile_restoration import capture_restoration_capsule
        sources = []
        for record in matches:
            candidate = copy.deepcopy(record)
            if record.get("status") != "revoked":
                capture_restoration_capsule(self.storage.data, candidate, self.devices.server_generation)
                # A review must be stable across repeated reads, not clock ticks.
                if isinstance(candidate.get("restoration_capsule"), dict):
                    candidate["restoration_capsule"].pop("captured_at", None)
            sources.append(candidate)
        candidates = [record for record in sources
                      if isinstance(record.get("restoration_capsule"), dict)
                      and record["restoration_capsule"].get("owner_user_id") == request["user_id"]
                      and record["restoration_capsule"].get("ha_user_id") == request["ha_user_id"]
                      and record["restoration_capsule"].get("installation_id") == request["installation_id"]
                      and record["restoration_capsule"].get("server_generation") == self.devices.server_generation]
        source = max(candidates, key=lambda row: (row.get("status") != "revoked",
                     row.get("revoked_at") or row.get("created_at") or "", row["device_id"]), default=None)
        source_id = (source or {}).get("device_id")
        alerts = [row for row in self.storage.data.get("device_sensor_alerts", {}).get("rules", {}).values()
                  if source_id and isinstance(row, dict) and row.get("owner_device_id") == source_id]
        departure = [row for row in departure_root(self.storage.data).get("profiles", [])
                     if source_id and isinstance(row, dict) and row.get("owner_device_id") == source_id]
        notifications = self.storage.data.get("notifications", {})
        capsule = (source or {}).get("restoration_capsule") or {}
        groups = []
        for saved in capsule.get("groups", []):
            group_id = saved["id"]
            members = notifications.get("groups", {}).get(group_id)
            policy = notifications.get("group_metadata", {}).get(group_id, {})
            eligible = (group_id not in {"all", "security_admin"} and policy.get("self_join") is True
                        and isinstance(members, list)
                        and [member for member in members if member != capsule.get("target_id")] == saved["members_after"])
            groups.append({"id": group_id, "name": notifications.get("group_labels", {}).get(group_id, group_id) if eligible else group_id,
                           "available": eligible, "members": copy.deepcopy(members), "policy": copy.deepcopy(policy)})
        authority_fields = ("device_id", "profile_id", "status", "assigned_user_id", "usage_profile", "approved_usage_profile",
                            "security_epoch", "ha_registration_id", "native_target_id",
                            "device_anchor_key", "identity_key", "action_key", "recovery_key")
        replacement_role = next((row["usage_profile"] for row in matches if row.get("status") != "revoked"), "personal")
        return {"source_id": source_id, "capsule": copy.deepcopy((source or {}).get("restoration_capsule")),
                "replacement_role": replacement_role,
                "authorities": [{field: copy.deepcopy(row.get(field)) for field in authority_fields}
                                for row in sorted(matches, key=lambda row: row["device_id"])],
                "alerts": copy.deepcopy(alerts), "departure": copy.deepcopy(departure), "groups": groups}

    def _preview(self, request):
        self._authorized(request)
        configuration = self._configuration(request)
        # Include policy and source state, not just the displayed rule names.
        revision = _fingerprint({"configuration": configuration, "generation": request["server_generation"],
                                 "user": self.auth._user(request["user_id"]),
                                 "source_ids": request["source_ids"]})
        capsule = configuration["capsule"] or {}
        return {"schema_version": 1, "status": "review", "revision": revision,
                "can_accept": bool(configuration["capsule"]),
                "configuration": {"usage_profile": configuration["replacement_role"],
                                  "settings": capsule.get("settings", {}),
                                  "notification_enabled": capsule.get("notification_enabled", False),
                                  "location_reporting": capsule.get("location_reporting"),
                                  "notification_groups": [{"id": row["id"], "name": row["name"], "available": row["available"]} for row in configuration["groups"]],
                                  "sensor_alerts": [{"id": row["id"], "name": row.get("name", ""), "enabled": row.get("enabled") is True} for row in configuration["alerts"]],
                                  "phone_departure": [{"id": row["id"], "name": row.get("name", ""), "enabled": row.get("enabled") is True} for row in configuration["departure"]]},
                "legacy_unavailable": not bool(configuration["capsule"]),
                "native_setup_required": True}

    async def _commit(self, request, request_id, payload):
        async with storage_config_transaction(self.storage):
            # A restore or expiry can happen while waiting for the config writer.
            self._request(request_id, request["ha_user_id"])
            async with AsyncExitStack() as locks:
                alert_store = getattr(self.storage, "_device_alert_store", None)
                if alert_store is not None:
                    await locks.enter_async_context(alert_store._lock)
                self._authorized(request)
                existing = self._committed(request)
                if existing:
                    if existing["reenrollment"]["choice"] != payload["choice"] or existing["reenrollment"]["revision"] != payload["revision"]:
                        raise ProfileAuthError("operation_id_reused")
                    return
                preview = self._preview(request)
                if preview["revision"] != payload["revision"]:
                    raise ProfileAuthError("reenrollment_revision_conflict")
                if payload["choice"] == "accept" and not preview["can_accept"]:
                    raise ProfileAuthError("reenrollment_configuration_unavailable")
                configuration = self._configuration(request)
                if self.devices.get_by_profile(request["profile_id"]) is not None:
                    raise ProfileAuthError("reenrollment_fresh_profile_required")
                rollback = capture_containers(self.storage.data, REPLACEMENT_DOMAINS)
                try:
                    metadata = request["metadata"]
                    now, device_id = _utc_iso(), "mobile_" + uuid4().hex
                    revoked = []
                    for old in self._request_matches(request, owner=request["user_id"]):
                        if old.get("status") != "revoked":
                            self.devices._set_status_in_memory(old["device_id"], "revoked")
                            old["revocation_reason"] = "authenticated_replacement"
                            revoked.append(old)
                    record = {key: metadata[key] for key in (
                        "profile_id", "ha_user_id", "installation_id", "platform",
                        "app_version", "device_name", "ha_registration_id")}
                    target_id = "rubise_app_" + device_id
                    record.update(device_id=device_id, assigned_user_id=request["user_id"],
                                  usage_profile=configuration["replacement_role"],
                                  approved_usage_profile=configuration["replacement_role"], status="active",
                                  mobile_setup_required=True, security_epoch=1,
                                  notification_setup_defaults_eligible=payload["choice"] == "fresh",
                                  device_anchor_key=copy.deepcopy(metadata["key"]),
                                  identity_key=copy.deepcopy(metadata["identity_key"]),
                                  native_target_id=target_id, native_target_enabled=False,
                                  created_at=now, updated_at=now, last_seen_at=now,
                                  trusted_unlocked_actions_enabled=False,
                                  reenrollment={"request_id": request_id,
                                                "request_digest": _fingerprint(metadata),
                                                "choice": payload["choice"], "revision": payload["revision"],
                                                "committed_at": self.auth._clock(),
                                                "source_id": configuration["source_id"],
                                                "rule_ids": [row["id"] for row in configuration["departure"]] if payload["choice"] == "accept" else [],
                                                "runtime_pending": True})
                    if payload["choice"] == "accept" and self._source_finished_setup(configuration):
                        # Accepting restores the reviewed configuration, so
                        # setup is done: the phone must not be sent through
                        # the guided setup again. Anything only the phone can
                        # give back (permissions, location consent) shows as a
                        # readiness warning with its own fix. A phone whose
                        # previous registration never finished setup still
                        # goes through it, because there is nothing to restore.
                        record["mobile_setup_completed_at"] = self.auth._clock()
                    self.devices.data["devices"][device_id] = record
                    capsule = configuration["capsule"] or {}
                    target = {"name": metadata["device_name"], "target_type": "rubise_native_app",
                              "source": "rubise_registration", "lifecycle_state": "active",
                              "enabled": False, "available": False, "delivery_preference_configured": True,
                              "rubise_mobile_device_id": device_id, "settings": {}}
                    self.storage.data.setdefault("notifications", {}).setdefault("devices", {})[target_id] = target
                    if payload["choice"] == "accept":
                        target["settings"] = copy.deepcopy(capsule.get("settings", {}))
                        target["enabled"] = capsule.get("notification_enabled") is True
                        record["location_reporting"] = copy.deepcopy(capsule.get("location_reporting"))
                        if type(capsule.get("departure_grace_meters")) is int:
                            record["departure_grace_meters"] = capsule["departure_grace_meters"]
                        for group in configuration["groups"]:
                            if group["available"]:
                                members = self.storage.data["notifications"]["groups"][group["id"]]
                                members[:] = [member for member in members if member != capsule.get("target_id")]
                                if target_id not in members:
                                    members.append(target_id)
                        for row in configuration["alerts"]:
                            current = self.storage.data["device_sensor_alerts"]["rules"][row["id"]]
                            current["owner_device_id"] = device_id
                            current["revision"] = int(current.get("revision", 0)) + 1
                            # Old delivery receipts/notices stay bound to the old owner.
                            for field in ("last_triggered_at", "last_triggered", "last_triggered_by_source", "last_delivered_at", "runtime"):
                                current.pop(field, None)
                        for row in departure_root(self.storage.data).get("profiles", []):
                            if row.get("owner_device_id") == configuration["source_id"]:
                                old_target = capsule.get("target_id")
                                saved_route = capsule.get("departure_routes", {}).get(row["id"], {})
                                route = row.get("notification_target")
                                previous_route = saved_route.get("notification_target")
                                if isinstance(route, dict):
                                    members = route.get("devices", [])
                                    if old_target and old_target in members:
                                        route["devices"] = [target_id if item == old_target else item for item in members]
                                    elif (old_target and isinstance(previous_route, dict)
                                          and old_target in previous_route.get("devices", [])
                                          and members == [item for item in previous_route.get("devices", []) if item != old_target]
                                          and route.get("groups", []) == previous_route.get("groups", [])):
                                        route["devices"] = [*members, target_id]
                                if old_target and (row.get("quick_arm_device_id") == old_target
                                    or (not row.get("quick_arm_device_id") and saved_route.get("quick_arm_device_id") == old_target)):
                                    row["quick_arm_device_id"] = target_id
                                row.update(owner_device_id=device_id, revision=int(row.get("revision", 0)) + 1)
                        record["departure_evidence_after"] = now
                    # Transfer only reviewed routes first, then detach all remaining
                    # references to obsolete authority, including administrator routes.
                    self._detach_targets(revoked, now)
                    self.devices._mark_departure_reconciliation_pending()
                    self.devices.data["revision"] += 1
                    audit = getattr(self.storage, "append_config_audit", None)
                    if callable(audit):
                        audit(category="mobile_app", action="device_reenrolled", actor=self.auth._user(request["user_id"]),
                              target_id=device_id, target_name=metadata["device_name"],
                              after={"choice": payload["choice"], "source_id": configuration["source_id"]}, force=True)
                    await self.storage.save(include_history=False, emit_config_changed=True,
                                            changed_domains=set(REPLACEMENT_DOMAINS) - {"audit_log", "_history_projection_outbox"},
                                            change_source="mobile_reenrollment", operation="mobile_device_reenrolled")
                    self._retire_source_connections(request)
                except BaseException:
                    # An atomic Store write can reach disk before its wrapper
                    # raises. Do not make a durable replacement disappear from
                    # memory; leave it retryable without acknowledging success.
                    durable = False
                    store = getattr(self.storage, "_store", None)
                    if store is not None and "record" in locals():
                        try:
                            persisted = await store.async_load()
                            durable = (
                                all(persisted.get(domain) == self.storage.data.get(domain)
                                    for domain in REPLACEMENT_DOMAINS
                                    if domain != "_history_projection_outbox")
                            )
                            if durable and "_panel_sync" in persisted:
                                self.storage.data["_panel_sync"] = persisted["_panel_sync"]
                        except Exception:
                            pass
                    if not durable:
                        rollback()
                    else:
                        self._retire_source_connections(request)
                    raise

    def _detach_targets(self, revoked, now):
        from .notification_device_lifecycle import exclude_notification_target
        for old in revoked:
            old_target_id = old.get("native_target_id")
            old_target = self.storage.data.get("notifications", {}).get("devices", {}).get(old_target_id)
            if not isinstance(old_target, dict):
                continue
            exclude_notification_target(self.storage.data, old_target_id, excluded_at=now)
            old_target.update(available=False, rubise_mobile_status="revoked",
                              availability_reason="rubise_mobile_device_revoked")
            security = old_target.get("companion_security")
            if isinstance(security, dict):
                security.update(assigned_user_id="", usage_profile="notification_only",
                                secure_action_enabled=False, default_policy="inherit",
                                pin_fallback=False, action_overrides={},
                                assigned_at=None, updated_at=now)
            for field in ("rubise_mobile_device_id", "rubise_profile_id", "rubise_installation_id",
                          "rubise_assigned_user_id", "rubise_usage_profile", "mobile_app_device_id",
                          "mobile_app_webhook_id", "push_registration_linked"):
                old_target.pop(field, None)

    def _retire_source_connections(self, request):
        for source_id in request["source_ids"]:
            record = self.devices.data["devices"].get(source_id)
            if isinstance(record, dict) and record.get("status") == "revoked":
                self.auth._revoke_live_connections(device_id=source_id)
                self.auth._revoke_camera_media(record["profile_id"])

    async def _result(self, request, request_id):
        record = self._committed(request)
        if record is None:
            return self._preview(request)
        self.devices.require_for_connection(request["profile_id"], request["ha_user_id"])
        if (record.get("assigned_user_id") != request["user_id"]
                or record.get("security_epoch") != 1
                or record.get("device_anchor_key") != request["metadata"]["key"]):
            raise ProfileAuthError("reenrollment_authority_changed")
        receipt = record["reenrollment"]
        self._retire_source_connections(request)
        self.devices._ensure_departure_reconciliation_runner()
        result = {"schema_version": 1, "status": "committed", "profile_id": request["profile_id"],
                  "device_id": record["device_id"], "choice": receipt["choice"], "session": None,
                  "location_reporting": copy.deepcopy(record.get("location_reporting")),
                  "source_profile_id": (self.devices.data["devices"].get(receipt.get("source_id")) or {}).get("profile_id")}
        if receipt["committed_at"] + RESPONSE_TTL <= self.auth._clock():
            result["login_required"] = True
            return result
        state = copy.deepcopy(self.auth._ready())
        saved = state["reenrollment_requests"][request_id]
        nonce = saved.get("issuance_nonce") or secrets.token_hex(32)
        tokens = tuple(hmac.new(bytes.fromhex(nonce),
                               b"rubise-reenroll-v1:" + label + b":" + request_id.encode(),
                               hashlib.sha256).hexdigest() for label in (b"session", b"access", b"refresh"))
        binding = self.auth._binding(request["profile_id"], request["ha_user_id"], request["installation_id"])
        session = state["sessions"].get(tokens[0])
        if saved.get("issuance_nonce"):
            if session is None:
                result["login_required"] = True
                return result
            self.auth._validate_session_state(session, profile_id=request["profile_id"],
                                              ha_user_id=request["ha_user_id"], installation_id=request["installation_id"])
            result["session"] = {"schema_version": 1, "user_id": request["user_id"], "scope": session["scope"],
                                 "access_token": tokens[0] + "." + tokens[1], "refresh_token": tokens[0] + "." + tokens[2],
                                 "access_expires_at": session["access_expires_at"], "refresh_expires_at": session["refresh_expires_at"]}
        else:
            result["session"] = self.auth._new_session(state, request["user_id"], binding, request["login_method"], tokens=tokens)
            saved["issuance_nonce"] = nonce
            await self.auth._commit(state)
        self.devices._ensure_departure_reconciliation_runner()
        return result
