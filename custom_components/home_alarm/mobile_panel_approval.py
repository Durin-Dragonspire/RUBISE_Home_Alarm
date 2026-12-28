"""Short-lived personal-phone approval for a shared mobile alarm panel."""

from __future__ import annotations

import asyncio
import base64
import hashlib
import hmac
import json
import secrets
import re
from collections import OrderedDict
from datetime import datetime, timedelta, timezone

from .mobile_secure_actions import _verify_es256


APPROVAL_SECONDS = 60
MAX_REQUESTS = 64
_ACTIONS = {
    "arm_home", "arm_away", "arm_night", "arm_vacation",
    "arm_custom_bypass", "disarm",
}
_APPROVAL_TOKEN_RE = re.compile(r"^RUBISE-APPROVAL:v1:[A-Za-z0-9_-]{43}$")


class MobilePanelApprovalError(ValueError):
    def __init__(self, code: str) -> None:
        super().__init__(code)
        self.code = code


def _now() -> datetime:
    return datetime.now(timezone.utc)


def _iso(value: datetime) -> str:
    return value.isoformat(timespec="milliseconds")


class MobilePanelApprovalService:
    def __init__(self, protocol) -> None:
        self.protocol = protocol
        self.devices = protocol.devices
        self._requests: OrderedDict[str, dict] = OrderedDict()
        self._challenges: OrderedDict[str, dict] = OrderedDict()
        self._lock = asyncio.Lock()

    def create(self, profile_id: str, ha_user_id: str, *, action: str, request_id: str) -> dict:
        panel = self.devices.require_for_connection(profile_id, ha_user_id)
        if panel.get("status") != "active" or panel.get("usage_profile") != "shared_alarm_interface":
            raise MobilePanelApprovalError("alarm_panel_required")
        action = str(action or "").strip()
        if action not in _ACTIONS:
            raise MobilePanelApprovalError("approval_action_invalid")
        snapshot = self.protocol._snapshot(panel)
        if action not in snapshot.get("supported_actions", []):
            raise MobilePanelApprovalError("action_not_available")
        self._purge()
        request_id = str(request_id or "")[:128] or secrets.token_urlsafe(16)
        existing = self._find_panel_request(panel.get("device_id"), request_id)
        if existing:
            if existing.get("action") != action:
                raise MobilePanelApprovalError("approval_request_conflict")
            result = self._public(existing)
            if existing.get("status") == "pending" and existing.get("approval_value"):
                result["approval_value"] = existing["approval_value"]
            return result
        for row in self._requests.values():
            if row.get("panel_device_id") == panel.get("device_id") and row.get("status") == "pending":
                row["status"] = "replaced"
        raw = secrets.token_urlsafe(32)
        lookup = hashlib.sha256(raw.encode()).hexdigest()
        expires = _now() + timedelta(seconds=APPROVAL_SECONDS)
        stored = self.devices.data.get("devices", {}).get(panel.get("device_id"), panel)
        row = {
            "lookup": lookup,
            "request_id": request_id,
            # Requests are runtime-only. Retaining the value in memory makes a
            # lost create response recoverable without persisting the bearer.
            "approval_value": f"RUBISE-APPROVAL:v1:{raw}",
            "panel_device_id": panel.get("device_id"),
            "panel_profile_id": panel.get("profile_id"),
            "panel_name": panel.get("device_name") or "Alarm panel",
            "panel_security_epoch": int(stored.get("security_epoch") or 0),
            "action": action,
            "alarm_revision": int(self.protocol._revision),
            "created_at": _iso(_now()),
            "expires_at": expires,
            "status": "pending",
        }
        self._requests[lookup] = row
        while len(self._requests) > MAX_REQUESTS:
            self._requests.popitem(last=False)
        return {
            **self._public(row),
            "approval_value": row["approval_value"],
        }

    def resolve(self, profile_id: str, ha_user_id: str, approval_value: str) -> dict:
        phone = self._personal(profile_id, ha_user_id)
        self._purge()
        row = self._requests.get(self._lookup(approval_value))
        if not row:
            raise MobilePanelApprovalError("approval_request_not_found")
        if row.get("status") != "pending":
            return {**self._public(row), "approver_device_id": phone.get("device_id")}
        user = self.protocol._assigned_user(phone)
        permission = "disarm" if row["action"] == "disarm" else "arm"
        if not user or not self.protocol.storage.evaluate_user_access_window(user).get("allowed"):
            raise MobilePanelApprovalError("user_unavailable")
        from .mobile_protocol import user_can
        if not user_can(user, permission):
            raise MobilePanelApprovalError("permission_denied")
        return {**self._public(row), "approver_device_id": phone.get("device_id")}

    def challenge(self, profile_id: str, ha_user_id: str, approval_value: str) -> dict:
        phone = self._personal(profile_id, ha_user_id)
        row = self._request(approval_value)
        stored = self.devices.data.get("devices", {}).get(phone.get("device_id"), {})
        if not isinstance(stored.get("action_key"), dict):
            raise MobilePanelApprovalError("action_key_unavailable")
        expires = min(row["expires_at"], _now() + timedelta(seconds=30))
        challenge_id = secrets.token_urlsafe(24)
        payload = {
            "schema_version": 1,
            "challenge_id": challenge_id,
            "request_id": row["request_id"],
            "panel_device_id": row["panel_device_id"],
            "approver_device_id": phone.get("device_id"),
            "action": row["action"],
            "alarm_revision": row["alarm_revision"],
            "panel_security_epoch": row["panel_security_epoch"],
            "approver_security_epoch": int(stored.get("security_epoch") or 0),
            "expires_at": _iso(expires),
            "nonce": secrets.token_urlsafe(24),
        }
        canonical = json.dumps(payload, ensure_ascii=True, separators=(",", ":"), sort_keys=True).encode()
        self._challenges[challenge_id] = {
            "canonical": canonical, "expires_at": expires,
            "lookup": row["lookup"], "phone_device_id": phone.get("device_id"),
            "phone_security_epoch": int(stored.get("security_epoch") or 0),
            "phone_action_key_digest": self._key_digest(stored.get("action_key")),
        }
        return {
            "schema_version": 1, "challenge_id": challenge_id,
            "challenge": base64.b64encode(canonical).decode("ascii"),
            "expires_at": _iso(expires),
        }

    async def approve(
        self, profile_id: str, ha_user_id: str, *, approval_value: str,
        challenge_id: str, signature: str,
    ) -> dict:
        phone = self._personal(profile_id, ha_user_id)
        lookup = self._lookup(approval_value)
        challenge = self._challenges.pop(str(challenge_id or ""), None)
        if not challenge or challenge.get("expires_at") <= _now():
            raise MobilePanelApprovalError("approval_challenge_expired")
        if challenge.get("lookup") != lookup or challenge.get("phone_device_id") != phone.get("device_id"):
            raise MobilePanelApprovalError("approval_challenge_mismatch")
        stored_phone = self.devices.data.get("devices", {}).get(phone.get("device_id"), {})
        reason = _verify_es256(stored_phone.get("action_key"), challenge["canonical"], signature)
        if reason:
            raise MobilePanelApprovalError(reason.replace("widget", "action"))
        async with self._lock:
            row = self._requests.get(lookup)
            if not row:
                raise MobilePanelApprovalError("approval_request_not_found")
            if row.get("status") != "pending":
                return self._public(row)
            panel = self.devices.data.get("devices", {}).get(row["panel_device_id"])
            current_phone = self.devices.data.get("devices", {}).get(phone.get("device_id"))
            if (
                not isinstance(panel, dict) or panel.get("status") != "active"
                or panel.get("usage_profile") != "shared_alarm_interface"
                or int(panel.get("security_epoch") or 0) != row["panel_security_epoch"]
                or int(self.protocol._revision) != row["alarm_revision"]
            ):
                row["status"] = "rejected"
                row["reason_code"] = "approval_context_changed"
                return self._public(row)
            if (
                not isinstance(current_phone, dict)
                or current_phone.get("status") != "active"
                or current_phone.get("usage_profile") != "personal"
                or current_phone.get("profile_id") != phone.get("profile_id")
                or int(current_phone.get("security_epoch") or 0)
                != int(challenge.get("phone_security_epoch") or -1)
                or not hmac.compare_digest(
                    self._key_digest(current_phone.get("action_key")),
                    str(challenge.get("phone_action_key_digest") or ""),
                )
            ):
                row["status"] = "rejected"
                row["reason_code"] = "approver_context_changed"
                return self._public(row)
            user = self.protocol._assigned_user(current_phone)
            permission = "disarm" if row["action"] == "disarm" else "arm"
            from .mobile_protocol import user_can
            if (
                not user or not self.protocol.storage.evaluate_user_access_window(user).get("allowed")
                or not user_can(user, permission)
            ):
                row["status"] = "rejected"
                row["reason_code"] = "permission_denied"
                return self._public(row)
            guard = self.protocol._action_execution_guard(
                panel, user=user, action=row["action"],
                revision=row["alarm_revision"], deadline=row["expires_at"],
            )
            accepted = await self.protocol.alarm.async_execute_authenticated_action(
                row["action"], user, "mobile_personal_approval",
                source_context={
                    "source": "mobile_personal_approval",
                    "managed_device_id": panel.get("device_id"),
                    "control_surface_id": panel.get("profile_id"),
                    "request_id": row["request_id"],
                    "approver_device_id": phone.get("device_id"),
                },
                execution_guard=guard,
            )
            row["status"] = "completed" if accepted else "rejected"
            row["reason_code"] = None if accepted else guard() or "action_rejected"
            row["completed_at"] = _iso(_now())
            row["operator_label"] = str(user.get("name") or "")[:80] or None
            return self._public(row)

    def status(self, profile_id: str, ha_user_id: str, request_id: str) -> dict:
        panel = self.devices.require_for_connection(profile_id, ha_user_id)
        if panel.get("status") != "active" or panel.get("usage_profile") != "shared_alarm_interface":
            raise MobilePanelApprovalError("alarm_panel_required")
        self._purge()
        row = self._find_panel_request(panel.get("device_id"), request_id)
        if not row:
            raise MobilePanelApprovalError("approval_request_not_found")
        return self._public(row)

    def cancel(self, profile_id: str, ha_user_id: str, request_id: str) -> dict:
        row = self.status(profile_id, ha_user_id, request_id)
        panel = self.devices.require_for_connection(profile_id, ha_user_id)
        stored = self._find_panel_request(panel.get("device_id"), request_id)
        if not stored:
            raise MobilePanelApprovalError("approval_request_not_found")
        if stored.get("status") == "pending":
            stored["status"] = "cancelled"
        return self._public(stored)

    def _personal(self, profile_id: str, ha_user_id: str) -> dict:
        phone = self.devices.require_for_connection(profile_id, ha_user_id)
        if phone.get("status") != "active" or phone.get("usage_profile") != "personal":
            raise MobilePanelApprovalError("personal_device_required")
        return phone

    def _lookup(self, value: str) -> str:
        raw = str(value or "").strip()
        if not _APPROVAL_TOKEN_RE.fullmatch(raw):
            raise MobilePanelApprovalError("approval_value_invalid")
        return hashlib.sha256(raw.removeprefix("RUBISE-APPROVAL:v1:").encode()).hexdigest()

    def _find_panel_request(self, panel_device_id: str, request_id: str) -> dict | None:
        return next(
            (
                item for item in self._requests.values()
                if item.get("panel_device_id") == panel_device_id
                and hmac.compare_digest(
                    str(item.get("request_id") or ""), str(request_id or "")
                )
            ),
            None,
        )

    @staticmethod
    def _key_digest(key: object) -> str:
        if not isinstance(key, dict):
            return ""
        return hashlib.sha256(
            json.dumps(key, ensure_ascii=True, separators=(",", ":"), sort_keys=True).encode()
        ).hexdigest()

    def _request(self, value: str) -> dict:
        self._purge()
        row = self._requests.get(self._lookup(value))
        if not row:
            raise MobilePanelApprovalError("approval_request_not_found")
        if row.get("expires_at") <= _now():
            row["status"] = "expired"
        if row.get("status") != "pending":
            raise MobilePanelApprovalError(f"approval_request_{row.get('status')}")
        return row

    @staticmethod
    def _public(row: dict) -> dict:
        expires = row.get("expires_at")
        return {
            "schema_version": 1, "request_id": row.get("request_id"),
            "panel_name": row.get("panel_name"), "action": row.get("action"),
            "alarm_revision": row.get("alarm_revision"), "status": row.get("status"),
            "expires_at": _iso(expires) if isinstance(expires, datetime) else expires,
            "reason_code": row.get("reason_code"),
            "operator_label": row.get("operator_label"),
        }

    def _purge(self) -> None:
        now = _now()
        for challenge_id, row in list(self._challenges.items()):
            if row.get("expires_at") <= now:
                self._challenges.pop(challenge_id, None)
        for row in self._requests.values():
            if row.get("status") == "pending" and row.get("expires_at") <= now:
                row["status"] = "expired"


def service_for(protocol) -> MobilePanelApprovalService:
    service = getattr(protocol, "_mobile_panel_approval_service", None)
    if service is None:
        service = MobilePanelApprovalService(protocol)
        protocol._mobile_panel_approval_service = service
    return service
