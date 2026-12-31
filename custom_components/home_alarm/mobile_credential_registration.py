"""Register QR codes, barcodes and NFC tags from the RUBISE app.

Two ways in, one save path:

* **At the device.** An Alarm Panel, or the Personal phone of an
  administrator, gets ten minutes of admin access with an admin PIN (see
  ``mobile_admin_access``), scans a code or tag and registers it to a person.
* **From the Users panel.** A Home Assistant administrator who typed the alarm
  admin PIN starts a request on a chosen Alarm Panel; the panel shows "Scan
  for <name>" and registers the next code or tag it reads. The request itself
  carries the admin's authority, so nothing is typed on the panel.

Every write is signed with the device identity key (the same challenge and
signature as Recipes), is idempotent per ``request_id`` and stores only the
keyed hash and a masked value, never the code itself. A registered code or tag
is an ordinary tag credential: it gets the person's role permissions and each
reader's behaviour, as NFC tags do.
"""

from __future__ import annotations

import asyncio
import copy
import hashlib
import json
import secrets
import time
from collections import OrderedDict
from datetime import datetime, timedelta, timezone

from .action_tag_links import used_by_action_tag
from .const import DOMAIN
from .mobile_admin_access import admin_access_for
from .storage_compat import restore_mapping_roots_in_place, snapshot_mapping_roots

REQUEST_TTL_SECONDS = 120
MAX_RESULTS = 256
MAX_PANEL_REQUESTS = 64
FORMATS = ("rubise_opaque_v1", "ha_tag_v1", "nfc_uid_v1", "scanned_code_v1")
CAPTURES = ("camera", "nfc")
PANEL = "shared_alarm_interface"
PERSONAL = "personal"
_REGISTER_KEYS = {
    "operation", "request_id", "user_id", "credential_id", "label",
    "credential_format", "credential_value", "capture", "registration_request_id",
}
_PANEL_READER_KEYS = {"operation", "request_id", "enabled"}
_ROOTS = ("credential_identity", "credential_audit_log")
_FINAL = {"registered", "already_registered", "expired", "cancelled"}


class CredentialRegistrationError(ValueError):
    """Stable, safe error code for the app and the Users panel."""

    def __init__(self, code: str) -> None:
        super().__init__(code)
        self.code = code


def _now() -> datetime:
    return datetime.now(timezone.utc)


def _iso(value: datetime) -> str:
    return value.isoformat(timespec="seconds")


def _digest(value: dict) -> str:
    return hashlib.sha256(json.dumps(
        value, ensure_ascii=True, separators=(",", ":"), sort_keys=True
    ).encode("utf-8")).hexdigest()


def _text(value, *, maximum: int, required: bool = False) -> str | None:
    if value is None and not required:
        return None
    if not isinstance(value, str):
        raise CredentialRegistrationError("invalid_registration_request")
    value = value.strip()
    if not value:
        if required:
            raise CredentialRegistrationError("invalid_registration_request")
        return None
    if len(value) > maximum:
        raise CredentialRegistrationError("invalid_registration_request")
    return value


def _normalization(value_format: str) -> str:
    # The same profile the runtime reader uses, so the hashes match.
    return "upper_hex" if value_format == "nfc_uid" else "raw"


class MobileCredentialRegistrationService:
    """Admin-only registration of scanned credentials."""

    def __init__(self, protocol, *, clock=time.monotonic) -> None:
        from .mobile_secure_actions import MobileRegistrationRecoveryAuthority

        self.protocol = protocol
        self.hass = protocol.hass
        self.storage = protocol.storage
        self.devices = protocol.devices
        self.authority = MobileRegistrationRecoveryAuthority(
            protocol.devices, operation="credential_registration"
        )
        self.access = admin_access_for(protocol)
        self._clock = clock
        self._lock = asyncio.Lock()
        self._results: OrderedDict[tuple[str, str], dict] = OrderedDict()
        self._requests: OrderedDict[str, dict] = OrderedDict()

    # --- who may register -------------------------------------------------

    def _device(self, profile_id: str, ha_user_id: str, connection) -> dict:
        from .mobile_device_manager import role_controls_paused

        record = self.devices.require_for_connection(profile_id, ha_user_id)
        if record.get("status") != "active" or role_controls_paused(record):
            raise CredentialRegistrationError("credential_registration_unavailable")
        usage = record.get("usage_profile")
        if usage == PANEL:
            return record
        if usage == PERSONAL and self._personal_admin(connection, profile_id):
            return record
        raise CredentialRegistrationError("credential_registration_unavailable")

    def _personal_admin(self, connection, profile_id: str) -> bool:
        """A phone of an HA administrator or of a RUBISE administrator."""
        if getattr(getattr(connection, "user", None), "is_admin", False) is True:
            return True
        principal = self.access._principal(connection, profile_id)
        user_id = str(getattr(principal, "user_id", "") or "")
        user = self.storage.find_user_by_id(user_id) if user_id else None
        return isinstance(user, dict) and user.get("role") == "admin" and user.get("enabled", True) is not False

    def _grant(self, profile_id: str, record: dict, connection) -> dict | None:
        return self.access.grant(profile_id, record["device_id"], connection, include_shared=True)

    def _require_grant(self, profile_id: str, record: dict, connection) -> dict:
        grant = self._grant(profile_id, record, connection)
        if grant is None:
            raise CredentialRegistrationError("credential_registration_admin_required")
        return grant

    # --- read ---------------------------------------------------------------

    def options(self, profile_id: str, ha_user_id: str, connection) -> dict:
        record = self._device(profile_id, ha_user_id, connection)
        panel = record.get("usage_profile") == PANEL
        grant = self._grant(profile_id, record, connection)
        request = self._active_request_for_device(record["device_id"]) if panel else None
        result = {
            "schema_version": 1,
            "device_kind": "panel" if panel else "personal",
            "formats": list(FORMATS),
            "admin": self.access.view(profile_id, record["device_id"], connection, include_shared=True),
            "people": self._people() if grant else [],
            "panel_request": self._request_view(request, for_panel=True) if request else None,
        }
        if panel:
            result["panel_readers"] = self._panel_readers(record)
        return result

    def _people(self) -> list[dict]:
        users = self.storage.data.get("users", [])
        if isinstance(users, dict):
            users = list(users.values())
        registry = self.storage.get_credential_identity_registry()
        identities = [row for row in registry.get("identities", []) or [] if isinstance(row, dict)]
        people = []
        for user in users if isinstance(users, list) else []:
            if not isinstance(user, dict) or not user.get("id") or user.get("enabled", True) is False:
                continue
            credentials = [
                {
                    "credential_id": identity.get("credential_id"),
                    "label": identity.get("label"),
                    "credential_type": identity.get("credential_type"),
                    "alias_count": sum(
                        1 for alias in identity.get("aliases", []) or []
                        if isinstance(alias, dict) and not alias.get("revoked")
                    ),
                }
                for identity in identities
                if str(identity.get("user_id")) == str(user.get("id"))
                and not identity.get("revoked")
                and identity.get("credential_type") in {"tag", "rfid"}
            ][:50]
            people.append({
                "user_id": user.get("id"),
                "name": user.get("name") or "",
                "role": user.get("role") or "user",
                "credentials": credentials,
            })
        return people[:200]

    def _panel_readers(self, record: dict) -> dict:
        from .mobile_credential_readers import service_for as readers_for

        readers = readers_for(self.protocol)
        out = {}
        for channel in ("qr", "nfc"):
            projection = readers._reader_projection(record, readers._reader(record, channel))
            out[channel] = {
                "enabled": bool(projection.get("enabled")),
                "trusted": bool(projection.get("server_authorized")),
            }
        out["enabled"] = all(item["trusted"] for item in (out["qr"], out["nfc"]))
        return out

    # --- signed writes ------------------------------------------------------

    @staticmethod
    def _validate(request) -> dict:
        if not isinstance(request, dict):
            raise CredentialRegistrationError("invalid_registration_request")
        operation = request.get("operation")
        keys = {"register": _REGISTER_KEYS, "panel_readers": _PANEL_READER_KEYS}.get(operation)
        if keys is None or set(request) - keys:
            raise CredentialRegistrationError("invalid_registration_request")
        request_id = request.get("request_id")
        if not isinstance(request_id, str) or not 8 <= len(request_id) <= 128:
            raise CredentialRegistrationError("invalid_request_id")
        if operation == "panel_readers":
            if not isinstance(request.get("enabled"), bool):
                raise CredentialRegistrationError("invalid_registration_request")
            return request
        if request.get("credential_format") not in FORMATS:
            raise CredentialRegistrationError("credential_format_unsupported")
        _text(request.get("credential_value"), maximum=2048, required=True)
        if request.get("capture") is not None and request.get("capture") not in CAPTURES:
            raise CredentialRegistrationError("invalid_registration_request")
        panel_request = _text(request.get("registration_request_id"), maximum=128)
        _text(request.get("user_id"), maximum=128, required=panel_request is None)
        _text(request.get("credential_id"), maximum=128)
        _text(request.get("label"), maximum=120)
        return request

    def challenge(self, profile_id: str, ha_user_id: str, connection, request: dict) -> dict:
        self._validate(request)
        record = self._device(profile_id, ha_user_id, connection)
        return self.authority.issue(
            record=record, ha_user_id=ha_user_id,
            server_generation=self.devices.server_generation, candidate=request,
        )

    async def execute(self, profile_id: str, ha_user_id: str, connection, request: dict,
                      authorization: dict) -> dict:
        self._validate(request)
        record = self._device(profile_id, ha_user_id, connection)
        reason = self.authority.verify(
            record=record, ha_user_id=ha_user_id,
            server_generation=self.devices.server_generation, candidate=request,
            authorization=authorization if isinstance(authorization, dict) else {},
        )
        if reason:
            raise CredentialRegistrationError(reason)
        async with self._lock:
            key = (str(record["device_id"]), request["request_id"])
            digest = _digest(request)
            cached = self._results.get(key)
            if cached is not None:
                if cached["digest"] != digest:
                    raise CredentialRegistrationError("credential_registration_request_conflict")
                return copy.deepcopy(cached["result"])
            if request["operation"] == "panel_readers":
                self._require_grant(profile_id, record, connection)
                result = await self._set_panel_readers(record, request["enabled"])
            else:
                result = await self._register_from_device(profile_id, record, connection, request)
            self._results[key] = {"digest": digest, "result": copy.deepcopy(result)}
            while len(self._results) > MAX_RESULTS:
                self._results.popitem(last=False)
            return result

    async def _register_from_device(self, profile_id: str, record: dict, connection, request: dict) -> dict:
        from .mobile_credential_readers import MobileCredentialReaderError, MobileCredentialReaderService

        panel_request = None
        if request.get("registration_request_id"):
            if record.get("usage_profile") != PANEL:
                raise CredentialRegistrationError("registration_request_not_found")
            panel_request = self._waiting_request(
                request["registration_request_id"].strip(), record["device_id"]
            )
            user_id = panel_request["user_id"]
            credential_id = panel_request.get("credential_id")
            label = panel_request.get("label") or _text(request.get("label"), maximum=120)
            actor = panel_request["initiated_by"]
        else:
            grant = self._require_grant(profile_id, record, connection)
            user_id = request["user_id"].strip()
            credential_id = _text(request.get("credential_id"), maximum=128)
            label = _text(request.get("label"), maximum=120)
            admin = self.storage.find_user_by_id(grant.get("admin_user_id")) if grant.get("admin_user_id") else None
            actor = str((admin or {}).get("name") or "RUBISE app admin")
        try:
            kind, value_format, value = MobileCredentialReaderService._decode_credential(
                request["credential_format"], request["credential_value"].strip()
            )
        except MobileCredentialReaderError as error:
            if panel_request is not None:
                self._fire("home_alarm_credential_enrollment_failed", panel_request, reason=error.code)
            raise CredentialRegistrationError(error.code) from None
        if panel_request is not None:
            # From here on a cancel can no longer stop the save.
            panel_request["saving"] = True
        try:
            result = await self.async_register_credential_value(
                user_id=user_id,
                credential_id=credential_id,
                label=label,
                kind=kind,
                value_format=value_format,
                value=value,
                actor=actor,
                device_id=str(record["device_id"]),
                capture=request.get("capture"),
            )
        except BaseException:
            if panel_request is not None:
                panel_request["saving"] = False
                if reason := panel_request.pop("cancel_reason", None):
                    self._cancel_request(panel_request, reason)
            raise
        if panel_request is not None:
            panel_request.update(
                saving=False,
                status=result["status"],
                owner=result.get("owner"),
                masked_value=result.get("masked_value"),
                credential_id=result.get("credential_id") or panel_request.get("credential_id"),
                finished_at=_iso(_now()),
            )
            self._publish(panel_request["device_id"])
        return result

    async def async_register_credential_value(
        self,
        *,
        user_id: str,
        credential_id: str | None,
        label: str | None,
        kind: str,
        value_format: str,
        value: str,
        actor: str,
        device_id: str,
        capture: str | None = None,
    ) -> dict:
        """Add one decoded code or tag to a person, refusing duplicates.

        A new tag credential is created unless ``credential_id`` names one of
        this person's credentials, which then gains the code as an alias.
        Storage is restored if anything fails before the save completes.
        """
        storage = self.storage
        user = storage.find_user_by_id(user_id)
        if not isinstance(user, dict) or user.get("enabled", True) is False:
            raise CredentialRegistrationError("user_not_found")
        normalization = _normalization(value_format)
        value_hash = storage.credential_value_hash(kind, value_format, value, normalization)
        if not value_hash:
            raise CredentialRegistrationError("credential_registry_unavailable")
        if used_by_action_tag(storage, kind, value_format, value_hash, normalization) is not None:
            # A sticker on the wall must never pass for a person.
            raise CredentialRegistrationError("credential_used_by_action_tag")
        masked = storage.mask_credential_value(value, normalization)
        existing, known_alias = storage.find_credential_alias_by_hash(kind, value_format, value_hash, normalization)
        # Linking a revoked tag to its own credential makes it work again.
        restore_alias_id = (
            known_alias["alias_id"]
            if existing
            and credential_id
            and existing.get("credential_id") == credential_id
            and str(existing.get("user_id")) == str(user.get("id"))
            and known_alias.get("revoked")
            and not existing.get("revoked")
            else None
        )
        if not existing and kind == "hardware_uid":
            existing = storage.find_other_tag_uid_owner(value, user_id=user.get("id"))
        if existing and not restore_alias_id:
            same = str(existing.get("user_id")) == str(user.get("id"))
            result = {
                "schema_version": 1,
                "status": "already_registered",
                "owner": "same_user" if same else "other_user",
                "masked_value": masked,
            }
            if same:
                result.update(credential_id=existing.get("credential_id"), label=existing.get("label"))
            self._fire_bus("home_alarm_credential_enrollment_failed", {
                "user_id": user.get("id"),
                "credential_type": "tag_identity",
                "masked_value": masked,
                "reason": "credential_already_assigned_same_user" if same else "credential_already_assigned_other_user",
                "source": "mobile_registration",
            })
            return result
        snapshot = snapshot_mapping_roots(storage.data, _ROOTS)
        try:
            if credential_id:
                identity = storage.get_credential_identity_by_id(credential_id)
                if (
                    not isinstance(identity, dict)
                    or identity.get("revoked")
                    or str(identity.get("user_id")) != str(user.get("id"))
                    or identity.get("credential_type") not in {"tag", "rfid"}
                ):
                    raise CredentialRegistrationError("credential_not_found")
            else:
                default = "NFC tag" if capture == "nfc" or value_format == "nfc_uid" else "Scanned code"
                identity = storage.add_credential_identity(
                    str(user.get("id")), label=(label or default)[:120], credential_type="tag",
                )
            if restore_alias_id:
                alias = storage.restore_credential_alias(restore_alias_id)
            else:
                alias = storage.add_credential_alias_hash(
                    identity["credential_id"],
                    kind=kind,
                    value_format=value_format,
                    value_hash=value_hash,
                    masked_value=masked,
                    normalization=normalization,
                    source="mobile_registration",
                    reader_id=None,
                    verified=True,
                )
            payload = {
                "credential_type": "tag_identity",
                "credential_id": identity.get("credential_id"),
                "alias_id": alias.get("alias_id"),
                "alias_kind": alias.get("kind"),
                "alias_format": alias.get("format"),
                "masked_value": alias.get("masked_value"),
                "user_id": user.get("id"),
                "user_name": user.get("name"),
                "confirmed_by": actor,
                "source": "mobile_registration",
                "source_device_id": device_id,
                "capture": capture if capture in CAPTURES else None,
                "ts": _iso(_now()),
            }
            await storage.log_credential_audit(
                "credential_enrollment_completed",
                extra=payload,
                emit_config_changed=True,
                changed_domains={"users", "credentials"},
                change_source="mobile_credential_registration",
            )
        except CredentialRegistrationError:
            restore_mapping_roots_in_place(storage.data, snapshot, _ROOTS)
            raise
        except (KeyError, ValueError):
            restore_mapping_roots_in_place(storage.data, snapshot, _ROOTS)
            raise CredentialRegistrationError("credential_format_invalid") from None
        except Exception:
            restore_mapping_roots_in_place(storage.data, snapshot, _ROOTS)
            raise
        self._fire_bus("home_alarm_credential_enrollment_completed", payload)
        return {
            "schema_version": 1,
            "status": "registered",
            "credential_id": identity.get("credential_id"),
            "alias_id": alias.get("alias_id"),
            "label": identity.get("label"),
            "masked_value": alias.get("masked_value"),
            "new_credential": not credential_id,
        }

    async def _set_panel_readers(self, record: dict, enabled: bool) -> dict:
        """Turn this panel's camera and NFC readers on and trust them, or off.

        The same fields the Readers tab sets for "Authentication"; the reader
        keeps its behaviour (authorize the next action by default).
        """
        from .mobile_credential_readers import service_for as readers_for

        if record.get("usage_profile") != PANEL:
            raise CredentialRegistrationError("alarm_panel_required")
        readers = readers_for(self.protocol)
        storage = self.storage
        snapshot = snapshot_mapping_roots(storage.data, _ROOTS)
        reader_ids = set()
        try:
            for channel in ("qr", "nfc"):
                reader = copy.deepcopy(readers._reader(record, channel, create=True))
                if str(reader.get("lifecycle_state") or "active") in {"removed", "orphaned", "replaced"}:
                    raise CredentialRegistrationError("reader_removed")
                policy = dict(reader.get("authorization_policy") or {})
                policy["trust_level"] = "trusted_authentication" if enabled else "untrusted"
                policy["security_capability"] = "authentication" if enabled else "untrusted"
                policy.setdefault("behavior", "authorize_next_action")
                reader.update(
                    enabled=enabled,
                    lifecycle_state="active" if enabled else "disabled",
                    security_capability="authentication" if enabled else "untrusted",
                    trust_level="trusted" if enabled else "untrusted",
                    authorization_policy=policy,
                )
                storage.upsert_credential_reader(reader)
                reader_ids.add(str(reader.get("reader_id") or ""))
            await storage.log_credential_audit(
                "credential_reader_policy_changed",
                extra={
                    "reader_ids": sorted(reader_ids),
                    "enabled": enabled,
                    "source": "mobile_registration",
                    "source_device_id": str(record.get("device_id") or ""),
                    "ts": _iso(_now()),
                },
                emit_config_changed=True,
                changed_domains={"users", "credentials"},
                change_source="mobile_credential_registration",
            )
        except CredentialRegistrationError:
            restore_mapping_roots_in_place(storage.data, snapshot, _ROOTS)
            raise
        except (KeyError, ValueError):
            restore_mapping_roots_in_place(storage.data, snapshot, _ROOTS)
            raise CredentialRegistrationError("reader_update_failed") from None
        except Exception:
            restore_mapping_roots_in_place(storage.data, snapshot, _ROOTS)
            raise
        manager = self.hass.data.get(DOMAIN, {}).get("credential_manager")
        invalidate = getattr(manager, "async_invalidate_credential_auth_session_for_readers", None)
        if callable(invalidate):
            await invalidate(reader_ids, "credential_reader_configuration_changed")
        return {"schema_version": 1, "status": "updated", "panel_readers": self._panel_readers(record)}

    # --- requests started from the Users panel ------------------------------

    def panels(self) -> list[dict]:
        """Active Alarm Panels a scan can be started on."""
        from .mobile_credential_readers import service_for as readers_for

        readers = readers_for(self.protocol)
        out = []
        for device_id, record in (self.devices.data.get("devices", {}) or {}).items():
            if (
                not isinstance(record, dict)
                or record.get("status") != "active"
                or record.get("usage_profile") != PANEL
            ):
                continue
            capabilities = {}
            for channel in ("qr", "nfc"):
                reader = readers._reader(record, channel) or {}
                report = (reader.get("capabilities") or {}).get("mobile_report") or {}
                capabilities[channel] = {
                    "hardware": report.get("hardware") or "unknown",
                    "readiness": report.get("readiness") or "unknown",
                    "trusted": bool(readers._reader_projection(record, reader or None).get("server_authorized")),
                }
            request = self._active_request_for_device(str(device_id))
            out.append({
                "device_id": str(device_id),
                "name": record.get("device_name") or "Alarm Panel",
                "camera": capabilities["qr"],
                "nfc": capabilities["nfc"],
                "busy": request is not None,
            })
        out.sort(key=lambda row: str(row["name"]).lower())
        return out[:100]

    def start(self, *, device_id: str, user_id: str, credential_id: str | None,
              label: str | None, initiated_by: str, owner_ha_user_id: str) -> dict:
        record = (self.devices.data.get("devices", {}) or {}).get(str(device_id or ""))
        if not isinstance(record, dict) or record.get("status") != "active" or record.get("usage_profile") != PANEL:
            raise CredentialRegistrationError("alarm_panel_not_found")
        user = self.storage.find_user_by_id(str(user_id or ""))
        if not isinstance(user, dict) or user.get("enabled", True) is False:
            raise CredentialRegistrationError("user_not_found")
        if credential_id:
            identity = self.storage.get_credential_identity_by_id(credential_id)
            if (
                not isinstance(identity, dict)
                or identity.get("revoked")
                or str(identity.get("user_id")) != str(user.get("id"))
                or identity.get("credential_type") not in {"tag", "rfid"}
            ):
                raise CredentialRegistrationError("credential_not_found")
        self._purge()
        # One request per panel: a new one replaces the old.
        previous = self._active_request_for_device(str(device_id))
        if previous is not None:
            self._cancel_request(previous, "replaced", publish=False)
        expires = _now() + timedelta(seconds=REQUEST_TTL_SECONDS)
        request = {
            "request_id": secrets.token_urlsafe(18),
            "device_id": str(device_id),
            "device_name": record.get("device_name") or "Alarm Panel",
            "user_id": str(user.get("id")),
            "user_name": user.get("name") or "",
            "credential_id": credential_id or None,
            "label": (label or "")[:120] or None,
            "status": "waiting",
            "created_at": _iso(_now()),
            "expires_at": _iso(expires),
            "deadline": self._clock() + REQUEST_TTL_SECONDS,
            "initiated_by": str(initiated_by or "Home Assistant admin")[:128],
            "owner_ha_user_id": str(owner_ha_user_id or ""),
        }
        self._requests[request["request_id"]] = request
        while len(self._requests) > MAX_PANEL_REQUESTS:
            self._requests.popitem(last=False)
        self._fire("home_alarm_credential_enrollment_started", request)
        self._publish(request["device_id"])
        return self._request_view(request)

    def status(self, request_id: str) -> dict:
        self._purge()
        request = self._requests.get(str(request_id or ""))
        if request is None:
            raise CredentialRegistrationError("registration_request_not_found")
        return self._request_view(request)

    def cancel(self, request_id: str, *, reason: str = "cancelled") -> dict:
        self._purge()
        request = self._requests.get(str(request_id or ""))
        if request is None:
            raise CredentialRegistrationError("registration_request_not_found")
        self._cancel_request(request, reason)
        return self._request_view(request)

    def _cancel_request(self, request: dict, reason: str, *, publish: bool = True) -> None:
        """Cancel a waiting request, unless its scan is already being saved.

        Then the request stays open until the save ends and reports what
        really happened. If the save fails, it is cancelled after all.
        """
        if request["status"] != "waiting":
            return
        if request.get("saving"):
            request["cancel_reason"] = reason
            return
        request.update(status="cancelled", finished_at=_iso(_now()))
        self._fire("home_alarm_credential_enrollment_cancelled", request, reason=reason)
        if publish:
            self._publish(request["device_id"])

    def device_policy(self, record: dict) -> dict | None:
        """What this panel should show; None when it has no waiting request.

        Called while a snapshot is built, so it only reads: an expired
        request is simply not shown.
        """
        if record.get("usage_profile") != PANEL:
            return None
        request = self._active_request_for_device(str(record.get("device_id") or ""), purge=False)
        return self._request_view(request, for_panel=True) if request else None

    def _waiting_request(self, request_id: str, device_id: str) -> dict:
        self._purge()
        request = self._requests.get(request_id)
        if request is None or request["device_id"] != str(device_id):
            raise CredentialRegistrationError("registration_request_not_found")
        if request["status"] == "expired":
            raise CredentialRegistrationError("registration_request_expired")
        if request["status"] != "waiting":
            raise CredentialRegistrationError("registration_request_closed")
        return request

    def _active_request_for_device(self, device_id: str, *, purge: bool = True) -> dict | None:
        if purge:
            self._purge()
        now = self._clock()
        return next(
            (row for row in reversed(self._requests.values())
             if row["device_id"] == device_id and row["status"] == "waiting" and row["deadline"] > now),
            None,
        )

    def _purge(self) -> None:
        now = self._clock()
        for request in list(self._requests.values()):
            if request.get("saving"):
                continue
            if request["status"] == "waiting" and request["deadline"] <= now:
                request.update(status="expired", finished_at=_iso(_now()))
                self._fire("home_alarm_credential_enrollment_cancelled", request, reason="timeout")
                self._publish(request["device_id"])
            elif request["status"] in _FINAL and request["deadline"] + REQUEST_TTL_SECONDS <= now:
                # Results stay readable for a while after they finish.
                self._requests.pop(request["request_id"], None)

    def _request_view(self, request: dict, *, for_panel: bool = False) -> dict:
        view = {
            "request_id": request["request_id"],
            "status": request["status"],
            "user_name": request["user_name"],
            "label": request.get("label"),
            "expires_at": request["expires_at"],
            "remaining_seconds": max(0, int(request["deadline"] - self._clock())),
        }
        if not for_panel:
            view.update(
                device_id=request["device_id"],
                device_name=request["device_name"],
                user_id=request["user_id"],
                credential_id=request.get("credential_id"),
                owner=request.get("owner"),
                masked_value=request.get("masked_value"),
            )
        return view

    # --- delivery and events ------------------------------------------------

    def _publish(self, device_id: str) -> None:
        publish = getattr(self.protocol, "publish_credential_registration", None)
        if callable(publish):
            try:
                publish(device_id)
            except Exception:  # noqa: BLE001 - the panel also sees it on its next snapshot
                pass

    def _fire(self, event: str, request: dict, **extra) -> None:
        self._fire_bus(event, {
            "credential_type": "tag_identity",
            "user_id": request.get("user_id"),
            "user_name": request.get("user_name"),
            "source": "mobile_registration_request",
            "source_device_id": request.get("device_id"),
            "request_id": request.get("request_id"),
            "initiated_by": request.get("initiated_by"),
            **extra,
            "ts": _iso(_now()),
        })

    def _fire_bus(self, event: str, payload: dict) -> None:
        bus = getattr(self.hass, "bus", None)
        if bus is not None:
            bus.async_fire(event, payload)


def service_for(protocol) -> MobileCredentialRegistrationService:
    service = getattr(protocol, "_rubise_credential_registration", None)
    if service is None:
        service = MobileCredentialRegistrationService(protocol)
        protocol._rubise_credential_registration = service
    return service
