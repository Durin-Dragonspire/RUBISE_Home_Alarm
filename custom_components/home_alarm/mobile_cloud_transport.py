"""HA-owned gateway egress and autonomous, bounded capability renewal."""
from __future__ import annotations

import asyncio
from copy import deepcopy
import json
import logging
import secrets
import time

import jwt

from .mobile_cloud_protocol import AUDIENCE, b64, canonical, encrypt, key_from_seed, signed_request, sha
from .mobile_cloud_state import CloudStateError, HouseholdCloudState, UnavailableCloudState, is_gateway, proof_frame
from .mobile_push_services import (
    HOME_FIREBASE, RUBISE_CLOUD, UNIFIEDPUSH, PushServiceSettings, gateway_address_rules, validate_service,
)
from .mobile_delivery import (
    NOTIFICATION_TEST_TITLE as TEST_TITLE,
    NOTIFICATION_TEST_BODY as TEST_BODY,
    classify_delivery,
    is_location_request,
)

_LOGGER = logging.getLogger(__name__)


# Incident actions a cloud-delivered alarm may still offer; each one runs
# through HA after the phone reconnects and always needs the phone unlocked.
CLOUD_ACTION_SEMANTICS = frozenset({"disarm", "sos_acknowledge", "sos_clear", "silence_siren", "false_alarm"})
CLOUD_COMPACT_ACTIONS = 2


def require_unlock_for_cloud_actions(payload):
    """A copy that travelled through the cloud never runs from a locked phone."""
    native = payload.get("data", {}).get("rubise_native_envelope")
    actions = native.get("actions") if isinstance(native, dict) else None
    for action in actions if isinstance(actions, list) else ():
        if isinstance(action, dict) and action.get("authorization") == "unlocked_device_fast":
            action["authorization"] = "always_authenticate"
    return payload


def _compact_actions(source):
    privacy = source.get("privacy")
    if (not isinstance(privacy, dict) or privacy.get("actions_allowed") is not True
            or privacy.get("effective_mode", privacy.get("mode")) != "full"):
        return []
    actions = []
    for action in source.get("actions") if isinstance(source.get("actions"), list) else ():
        if (not isinstance(action, dict) or action.get("semantic_kind") not in CLOUD_ACTION_SEMANTICS
                or not str(action.get("id") or "").startswith("RUBISE_")
                or action.get("authorization") in {"status_only", "open_only"}
                or not isinstance(action.get("label"), str) or not action["label"].strip()):
            continue
        compact = {
            "id": action["id"][:80], "label": action["label"][:40],
            "semantic_kind": action["semantic_kind"],
            "authorization": "shared_pin" if action.get("authorization") == "shared_pin" else "always_authenticate",
        }
        if compact["authorization"] == "shared_pin":
            compact["input"] = "reply" if action.get("input") == "reply" else "keypad"
        actions.append(compact)
    return actions[:CLOUD_COMPACT_ACTIONS]


def compact_critical_payload(payload, *, actions=True):
    """Keep server-rendered text/privacy and incident buttons; media stays on direct HA."""
    source = payload.get("data", {}).get("rubise_native_envelope")
    if not isinstance(source, dict):
        raise CloudStateError("cloud_native_envelope_missing")
    native = {
        key: deepcopy(source[key])
        for key in (
            "schema_version", "notification_id", "delivery_id", "profile_id",
            "event_type", "created_at", "requested_severity", "presentation", "replacement_id",
            "replacement_revision", "incident_id", "title", "body", "resolve", "siren_silenced",
            # Lets the phone show an action's result in the alert it answers.
            "action_delivery_id", "action_keep_original", "action_failed",
        )
        if key in source
    }
    # A bounded fallback never weakens action authorization or carries
    # direct-only speech, context, media, target, or policy metadata.
    native["media"] = []
    native["actions"] = _compact_actions(source) if actions else []
    for key, maximum in (("title", 128), ("body", 512)):
        value = native.get(key)
        if not isinstance(value, str):
            raise CloudStateError("cloud_native_envelope_invalid")
        if len(value.encode("utf-8")) > maximum:
            native[key] = value.encode("utf-8")[:maximum - 3].decode("utf-8", errors="ignore") + "..."
    source_privacy = source.get("privacy")
    if isinstance(source_privacy, dict):
        privacy = {
            key: deepcopy(source_privacy[key])
            for key in ("mode", "effective_mode", "classification", "public_title", "public_body")
            if key in source_privacy
        }
        privacy["actions_allowed"], privacy["media_allowed"] = bool(native["actions"]), False
        for key in ("public_title", "public_body"):
            value = privacy.get(key)
            if isinstance(value, str) and len(value.encode("utf-8")) > 128:
                privacy[key] = value.encode("utf-8")[:125].decode("utf-8", errors="ignore") + "..."
        native["privacy"] = privacy
    return {"message": native["body"], "title": native["title"],
            "data": {"rubise_native_envelope": native}}


class CloudGatewayClient:
    """One RUBISE-protocol gateway, as a phone declared it when it enrolled."""

    def __init__(self, session, service, clock=time.time):
        service = validate_service(service)
        if service["type"] != RUBISE_CLOUD:
            raise CloudStateError("push_service_invalid")
        gateway_address_rules(service["gateway_url"], service["jwks_url"])
        # ``session`` may be a callable, so HA's shared session is fetched only when used.
        self._session = session if callable(session) else (lambda: session)
        self.clock = clock
        self.gateway_url, self.jwks_url = service["gateway_url"], service["jwks_url"]
        self.project_id, self.issuer = service["project_id"], service["issuer"]
        self.keys, self.keys_expire = {}, 0.0
        self.key_lock = asyncio.Lock()

    async def _json(self, response, maximum=16384):
        data = bytearray()
        async for chunk in response.content.iter_chunked(4096):
            data.extend(chunk)
            if len(data) > maximum:
                raise CloudStateError("cloud_response_invalid")
        value = json.loads(data)
        if not isinstance(value, dict):
            raise CloudStateError("cloud_response_invalid")
        return value

    async def verify_capability(self, token):
        if not isinstance(token, str) or len(token) > 8192:
            raise CloudStateError("cloud_capability_invalid")
        try:
            header = jwt.get_unverified_header(token)
            if set(header) != {"alg", "kid", "typ"} or header["alg"] != "RS256" or header["typ"] != "JWT":
                raise ValueError()
            async with self.key_lock:
                if self.keys_expire <= self.clock():
                    async with asyncio.timeout(8):
                        async with self._session().get(self.jwks_url, allow_redirects=False) as response:
                            if response.status != 200:
                                raise ValueError()
                            jwks = await self._json(response)
                    if set(jwks) != {"keys"} or not isinstance(jwks["keys"], list) or not 1 <= len(jwks["keys"]) <= 4:
                        raise ValueError()
                    keys = {}
                    for raw in jwks["keys"]:
                        if set(raw) != {"kid", "kty", "n", "e", "alg", "use"} or raw["alg"] != "RS256" or raw["kty"] != "RSA" or raw["use"] != "sig":
                            raise ValueError()
                        key = jwt.PyJWK.from_dict(raw, algorithm="RS256").key
                        if not 2048 <= key.key_size <= 4096 or raw["kid"] in keys:
                            raise ValueError()
                        keys[raw["kid"]] = key
                    self.keys, self.keys_expire = keys, self.clock() + 3600
                key = self.keys[header["kid"]]
            claims = jwt.decode(token, key, algorithms=["RS256"], issuer=self.issuer, audience=AUDIENCE,
                                options={"require": ["exp", "iat", "nbf", "sub", "jti", "authorization_family"],
                                         "verify_exp": False, "verify_iat": False, "verify_nbf": False})
            now = int(self.clock())
            if (type(claims["iat"]) is not int or type(claims["exp"]) is not int
                    or claims["iat"] > now + 30 or claims["exp"] <= now or claims["nbf"] != claims["iat"]
                    or claims["exp"] > claims["iat"] + 30 * 86400
                    or claims.get("firebase_project") != self.project_id
                    or claims.get("schema") != "rubise_delivery_capability_v3"
                    or claims.get("scopes") != ["push:send", "capability:renew", "capability:revoke"]
                    or claims.get("allowed_classes") != ["general", "critical"] or claims.get("policy_version") != 1):
                raise ValueError()
            return claims
        except Exception:
            raise CloudStateError("cloud_capability_invalid") from None

    async def call(self, path, body, capability, sender_seed):
        if path not in {"/v3/push", "/v3/capabilities/renew", "/v3/capabilities/revoke"}:
            raise CloudStateError("cloud_operation_invalid")
        now = int(self.clock())
        prepared = {**body, "issued_at": now, "expires_at": now + 60,
                    "sender_key": b64(key_from_seed(sender_seed).public_key().public_bytes_raw())}
        signed = signed_request(path, prepared, capability, sender_seed)
        async with asyncio.timeout(15):
            async with self._session().post(self.gateway_url + path, data=canonical(signed), allow_redirects=False,
                    headers={"Authorization": "Bearer " + capability, "X-Rubise-Capability": capability,
                             "Content-Type": "application/json", "Accept": "application/json"}) as response:
                result = await self._json(response)
                if response.status != 200:
                    # Preserve bounded rejection facts for history, without
                    # interpreting provider acceptance or raw errors as receipt.
                    if (path == "/v3/push" and result.get("schema") == "rubise_gateway_result_v3"
                            and result.get("device_receipt") is False and result.get("status") in {
                                "quota_general_exhausted", "quota_critical_exhausted", "burst_limited",
                                "revoked", "forwarding_paused", "relay_busy", "payload_invalid",
                                "payload_expired", "payload_too_large", "authorization_invalid",
                                "invalid_proof", "idempotency_conflict", "security_store_unavailable",
                                "submission_unconfirmed", "request_timeout"}):
                        return {"status": result["status"], "device_receipt": False}
                    raise CloudStateError("cloud_request_rejected")
                return result


class HouseholdCloudTransport:
    def __init__(self, manager, state, client, *, settings=None, senders=None):
        """``client`` replaces every phone's own gateway client (tests only)."""
        self.manager, self.state, self.client = manager, state, client
        self.settings = settings or PushServiceSettings()
        self.clients = {}
        self.senders = dict(senders or {})
        self.task = None
        self.closed = False

    @classmethod
    async def create(cls, manager):
        settings = await PushServiceSettings.create(manager.hass)
        try:
            state = await HouseholdCloudState.create(manager.hass)
        except CloudStateError:
            # An invalid cloud state must not take direct delivery down with it.
            _LOGGER.error(
                "RUBISE cloud delivery state is invalid and was left untouched; cloud "
                "delivery is off while direct delivery to phones continues. Repair or "
                "remove home_alarm.cloud_transport_secrets_v3 to restore it."
            )
            return cls(manager, UnavailableCloudState(), None, settings=settings)
        service = cls(manager, state, None, settings=settings)
        service.task = asyncio.create_task(service.renewals())
        return service

    def _session(self):
        from homeassistant.helpers.aiohttp_client import async_get_clientsession
        return async_get_clientsession(self.manager.hass)

    def gateway(self, service):
        """The client for a RUBISE-protocol gateway, or None if unusable."""
        if self.client is not None:
            return self.client
        try:
            service = validate_service(service)
            if service["type"] != RUBISE_CLOUD:
                return None
            key = canonical(service)
            if key not in self.clients:
                while len(self.clients) >= 8:
                    self.clients.pop(next(iter(self.clients)))
                self.clients[key] = CloudGatewayClient(self._session, service)
            return self.clients[key]
        except CloudStateError:
            return None

    def sender(self, kind):
        if kind not in self.senders:
            if kind == HOME_FIREBASE:
                from .mobile_home_firebase import HomeFirebaseSender
                self.senders[kind] = HomeFirebaseSender(self._session, lambda: self.settings.home_firebase)
            elif kind == UNIFIEDPUSH:
                from .mobile_unifiedpush import UnifiedPushSender
                self.senders[kind] = UnifiedPushSender(self._session)
            else:
                return None
        return self.senders[kind]

    async def set_home_firebase(self, service_account, google_services):
        """Save the household's Firebase project once Google accepts its key."""
        from .mobile_home_firebase import check_settings
        from .mobile_push_services import home_firebase_settings
        await check_settings(self._session, home_firebase_settings(service_account, google_services))
        await self.settings.set_home_firebase(service_account, google_services)

    def available(self, service):
        """Whether HA can carry alerts through this service right now."""
        if not isinstance(service, dict) or not self.settings.offers(service):
            return False
        if service["type"] == RUBISE_CLOUD:
            return self.gateway(service) is not None
        return self.sender(service["type"]) is not None

    def phone_services(self):
        """Each enrolled phone's push service, for the admin panel; no addresses or keys."""
        phones = []
        for row in self.state.data["destinations"].values():
            record = self.manager.devices.get_by_profile(row["profile"]) or {}
            if record.get("device_id") != row["device"]:
                continue
            phones.append({"device_id": row["device"], "name": record.get("device_name") or "",
                           "push_service": row["service"]["type"] if row["mode"] != "local_only" else "local_only",
                           "status": self.status(row["profile"], row["device"])["status"],
                           "available": row["mode"] == "local_only" or self.available(row["service"])})
        return sorted(phones, key=lambda phone: (phone["name"].casefold(), phone["device_id"]))

    def offers(self):
        """The services this household lets a phone choose, for the app."""
        services = [RUBISE_CLOUD]
        if self.settings.unifiedpush_allowed:
            services.append(UNIFIEDPUSH)
        client = self.settings.client_settings()
        if client:
            services.append(HOME_FIREBASE)
        return {"services": services, **({"home_firebase": client} if client else {})}

    def authorized(self, profile, device):
        return self.access(profile, device) == "allowed"

    def access(self, profile, device):
        """"allowed", "held" (temporary: access window, target or global
        switch off) or "lost" (device or user no longer entitled)."""
        record = self.manager.devices.get_by_profile(profile)
        if not record or record.get("status") != "active" or record.get("device_id") != device:
            return "lost"
        user_id = record.get("assigned_user_id")
        held = False
        if user_id:
            user = next((user for user in self.manager.storage.data.get("users", [])
                         if isinstance(user, dict) and user.get("id") == user_id), None)
            if not user or user.get("enabled", True) is not True:
                return "lost"
            evaluate = getattr(self.manager.storage, "evaluate_user_access_window", None)
            if not callable(evaluate):
                return "lost"
            held = evaluate(user).get("allowed") is not True
        elif record.get("usage_profile") == "personal":
            return "lost"
        notifications = self.manager.storage.data.get("notifications", {})
        if notifications.get("enabled", True) is not True:
            held = True
        targets = notifications.get("devices", {})
        # A missing, retired or reassigned target is lost; a switched-off one is held.
        owned = [target for target in targets.values()
                 if isinstance(target, dict)
                 and target.get("lifecycle_state", "active") == "active"
                 and target.get("rubise_mobile_device_id") == device
                 and target.get("rubise_profile_id") == profile
                 and ("rubise_assigned_user_id" not in target
                      or (target.get("rubise_assigned_user_id") or None) == user_id)
                 ] if isinstance(targets, dict) else []
        if not owned:
            return "lost"
        if not any(target.get("enabled") is True for target in owned):
            held = True
        return "held" if held else "allowed"

    def policy(self, profile, device, *, allow_held=False):
        """Whether the cloud may carry a delivery; ``allow_held`` (an incident
        resolve only) also reaches a phone whose access is held, never lost."""
        enabled, epoch = self.state.policy(profile, device)
        row = self.state.row(profile, device)
        reachable = (self.access(profile, device) in {"allowed", "held"}) if allow_held else self.authorized(profile, device)
        return (enabled and reachable and bool(row) and self.available(row["service"])
                and row["authority"] == self.authority(profile, device)), epoch

    def authority(self, profile, device):
        record = self.manager.devices.get_by_profile(profile)
        if not record or record.get("device_id") != device:
            return None
        return sha(canonical({key: record.get(key) for key in (
            "device_id", "profile_id", "assigned_user_id", "usage_profile", "approved_usage_profile",
            "security_epoch", "ha_user_id", "installation_id", "device_anchor_key")}))

    def status(self, profile, device):
        result = self.state.status(profile, device)
        row = self.state.row(profile, device)
        if row and row["mode"] == "cloud" and row["authority"] != self.authority(profile, device):
            result["status"] = "reenrollment_required"
        return result

    async def commit(self, profile, device, epoch, capability=None, challenge=None):
        row = self.state.row(profile, device)
        if not row:
            raise CloudStateError("cloud_policy_changed")
        if not is_gateway(row):
            if not self.authorized(profile, device) or row["authority"] != self.authority(profile, device):
                raise CloudStateError("cloud_authority_changed")
            family = await self.state.install_direct(profile=profile, device=device, expected_epoch=epoch,
                                                     challenge=challenge)
            return {**self.status(profile, device), "authorization_family": family}
        client = self.gateway(row["service"])
        if client is None:
            raise CloudStateError("cloud_release_unavailable")
        claims = await client.verify_capability(capability)
        if claims.get("firebase_app_id") != row["service"]["app_id"]:
            raise CloudStateError("cloud_capability_invalid")
        row = self.state.row(profile, device)
        if not self.authorized(profile, device) or not row or row["authority"] != self.authority(profile, device):
            raise CloudStateError("cloud_authority_changed")
        await self.state.install(profile=profile, device=device, expected_epoch=epoch, capability=capability, claims=claims)
        return self.status(profile, device)

    async def send_proof(self, profile, device):
        """Push the enrollment proof through a direct service. Raises when the
        service refused it, so the phone learns at once that its setup is wrong."""
        row = self.state.row(profile, device)
        if not row or row["mode"] != "cloud_pending" or is_gateway(row) or not row["proof"]:
            raise CloudStateError("cloud_policy_changed")
        sender = self.sender(row["service"]["type"])
        if sender is None:
            raise CloudStateError("cloud_enrollment_unavailable")
        ttl = max(1, row["proof"]["expires_at"] - int(self.state.clock()))
        result = await sender.send(row["destination"], proof_frame(row), priority="high", ttl=ttl)
        status = result.get("status") if isinstance(result, dict) else None
        if status not in {"accepted_by_fcm", "accepted_by_push_server"}:
            raise CloudStateError("destination_unreachable" if status in {
                "invalid_destination", "provider_temporarily_unavailable", "provider_outcome_unknown"}
                else "push_service_rejected")

    async def resume(self, profile, device, epoch, destination, app_key, content_key):
        row = self.state.row(profile, device)
        if not row or not self.available(row["service"]):
            raise CloudStateError("cloud_release_unavailable")
        if not self.authorized(profile, device):
            raise CloudStateError("cloud_resume_unavailable")
        await self.state.resume(profile=profile, device=device, expected_epoch=epoch, destination=destination,
                                app_key=app_key, content_key=content_key,
                                authority=self.authority(profile, device) or "")
        return self.status(profile, device)

    async def send(self, item, kind, attempt):
        delivery_class = classify_delivery(item)
        location = kind == "content" and delivery_class == "background" and is_location_request(item)
        if kind not in {"wake", "content"} or (kind == "content" and delivery_class == "background" and not location):
            return {"status": "suppressed"}
        # A temporary hold can still receive the signal that clears or silences an old alert.
        allow_held = delivery_class == "resolve"
        enabled, epoch = self.policy(item.profile, item.device, allow_held=allow_held)
        if not enabled or epoch != item.policy_epoch:
            return {"status": "suppressed"}
        row = self.state.row(item.profile, item.device)
        now = int(self.state.clock())
        expires = min(int(item.expires_at), now + (90 if kind == "wake" else 600))
        if expires <= now:
            return {"status": "expired"}
        clear = {
            "schema": "rubise_notification_transport_v3", "kind": kind,
            "profile_id": item.profile, "notification_id": item.notification,
            "delivery_id": item.delivery, "attempt_id": attempt, "notification_revision": item.revision,
            "policy_epoch": epoch, "destination_generation": row["generation"], "key_generation": row["generation"],
            "authorization_family": row["claims"]["authorization_family"], "episode_id": item.episode,
            "expires_at": expires, "alarm_revision": self.manager._revision,
            "server_generation": self.manager.devices.server_generation,
        }
        if kind == "content" and delivery_class == "visible":
            clear["visible"] = True
        if kind == "content":
            if getattr(item, "test_mode", None) == "critical_content":
                diagnostic = compact_critical_payload(item.payload)
                native = diagnostic["data"]["rubise_native_envelope"]
                if (native.get("event_type") != "notification_test"
                        or native.get("profile_id") != item.profile
                        or native.get("notification_id") != item.notification
                        or native.get("delivery_id") != item.delivery
                        or native.get("title") != TEST_TITLE or native.get("body") != TEST_BODY):
                    return {"status": "suppressed"}
                if isinstance(native.get("privacy"), dict):
                    native["privacy"].update(public_title=TEST_TITLE, public_body=TEST_BODY)
                clear["diagnostic"] = True
                clear["payload"] = diagnostic
            elif location:
                # Silent: the app answers it from the push and shows nothing.
                clear["payload"] = {"data": {"rubise_envelope": deepcopy(item.payload["request"])}}
            else:
                clear["payload"] = require_unlock_for_cloud_actions(deepcopy(item.payload))
        envelope = encrypt(clear, row["content_key"], row["registration_binding"], item.notification)
        if len(canonical(envelope)) > 3500 and kind == "content":
            clear["payload"] = compact_critical_payload(item.payload)
            envelope = encrypt(clear, row["content_key"], row["registration_binding"], item.notification)
        if len(canonical(envelope)) > 3500 and kind == "content":
            # Text first: an alarm without buttons beats no alarm at all.
            clear["payload"] = compact_critical_payload(item.payload, actions=False)
            envelope = encrypt(clear, row["content_key"], row["registration_binding"], item.notification)
        if len(canonical(envelope)) > 3500:
            return {"status": "payload_too_large"}
        body = {"schema": "rubise_gateway_delivery_v3", "request_id": attempt,
                "destination": row["destination"], "kind": kind,
                # Routine alerts can never spend the capacity reserved for alarms.
                "quota_class": "critical" if delivery_class in {"alarm", "resolve"} else "general",
                "content_expires_at": expires,
                "envelope": envelope, "transport": {"priority": "normal" if kind == "wake" else "high",
                    "ttl": expires - now, "collapse_id": "rubise_sync_v3" if kind == "wake" else None}}
        # Recheck epoch after preparing the encrypted body, immediately before egress.
        if self.policy(item.profile, item.device, allow_held=allow_held) != (True, epoch):
            return {"status": "suppressed"}
        if is_gateway(row):
            return await self.gateway(row["service"]).call("/v3/push", body, row["capability"], self.state.data["sender_seed"])
        transport = body["transport"]
        result = await self.sender(row["service"]["type"]).send(
            row["destination"], envelope, priority=transport["priority"], ttl=transport["ttl"],
            collapse=transport["collapse_id"])
        if isinstance(result, dict) and result.get("status") == "invalid_destination":
            # The phone's token or address is gone. Dropping the enrollment
            # shows the phone it must enroll again the next time it connects.
            try:
                await self.state.disable(item.profile, item.device, epoch)
            except CloudStateError:
                pass
        return result

    async def renewals(self):
        while not self.closed:
            self.state.changed.clear()
            try:
                next_due = await self._control_pass()
            except Exception:
                # A failed local write must not kill maintenance or create a retry storm.
                _LOGGER.warning("RUBISE cloud control persistence unavailable; retry deferred")
                next_due = self.state.clock() + 300
            try:
                await asyncio.wait_for(self.state.changed.wait(), max(1, next_due - self.state.clock()))
            except TimeoutError:
                pass

    async def _control_pass(self):
        now = int(self.state.clock())
        held_rows = False
        for row in tuple(deepcopy(self.state.data["destinations"]).values()):
            if row["mode"] == "local_only":
                continue
            profile, device = row["profile"], row["device"]
            access = self.access(profile, device)
            if access == "lost" or row["authority"] != self.authority(profile, device):
                await self.state.disable(profile, device, row["epoch"])
            elif row["mode"] == "paused" and row["paused_until"] <= now:
                # An unused pause ends as a full removal and remote revoke.
                await self.state.disable(profile, device, row["epoch"])
            elif access == "held":
                # Temporary loss keeps the enrollment; nothing is sent meanwhile.
                await self.state.pause(profile, device, row["epoch"], reason="authorization")
                held_rows = True
            elif row["mode"] == "paused" and row["pause_reason"] == "authorization":
                await self.state.resume_held(profile, device, row["epoch"], self.authority(profile, device))
        for row in tuple(deepcopy(self.state.data["destinations"]).values()):
            if row["revoke_at"] > now:
                continue
            pending = list(row["retired"])
            if row["remote_revoke_pending"] and row["capability"]:
                pending.append({"capability": row["capability"], "expires_at": row["claims"].get("exp", 0)})
            for item in pending:
                try:
                    client = self.gateway(item.get("service", row["service"]))
                    if item["expires_at"] > now and client is not None:
                        await client.call("/v3/capabilities/revoke",
                            {"schema": "rubise_capability_revocation_v3", "request_id": secrets.token_urlsafe(24),
                             "actor": "sender", "scope": "family"}, item["capability"], self.state.data["sender_seed"])
                    await self.state.revoked(row["profile"], row["device"], item["capability"])
                except Exception:
                    await self.state.revocation_failed(row["profile"], row["device"])
                    break
        rows = [deepcopy(row) for row in self.state.data["destinations"].values()
                if is_gateway(row) and self.policy(row["profile"], row["device"])[0]]
        for row in rows:
            if row["renew_at"] > self.state.clock():
                continue
            try:
                result = await self.gateway(row["service"]).call("/v3/capabilities/renew",
                    {"schema": "rubise_capability_renewal_v3", "request_id": secrets.token_urlsafe(24)},
                    row["capability"], self.state.data["sender_seed"])
                await self.commit(row["profile"], row["device"], row["epoch"], result["capability"])
            except Exception:
                await self.state.renewal_failed(row["profile"], row["device"], row["epoch"])
        next_due = min((row["renew_at"] for row in self.state.data["destinations"].values()
                        if is_gateway(row) and self.policy(row["profile"], row["device"])[0]), default=now + 86400)
        revoke_due = min((row["revoke_at"] for row in self.state.data["destinations"].values()
                          if row["retired"] or row["remote_revoke_pending"]), default=next_due)
        pause_due = min((row["paused_until"] for row in self.state.data["destinations"].values()
                         if row["mode"] == "paused"), default=next_due)
        # Access windows change with time alone; look again soon while held.
        hold_due = now + 60 if held_rows else next_due
        return min(next_due, revoke_due, pause_due, hold_due)

    async def close(self):
        self.closed = True
        if self.task:
            self.task.cancel()
            await asyncio.gather(self.task, return_exceptions=True)
