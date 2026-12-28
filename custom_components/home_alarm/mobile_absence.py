"""Absent household members from the RUBISE app.

Every phone may read whether its own RUBISE user is marked Absent. Reading
everyone's absence, and starting or ending anyone's (also one's own), needs
the shared app admin access (``mobile_admin_access``) proven by a named
administrator, with their alarm PIN or app password. The shared Config Lock
password is not enough here: the server refuses it with
``absence_admin_pin_required`` and the app asks for an administrator, whose
access replaces that grant.

The absence itself is kept and enforced by ``user_absence``; this module only
checks who may see and change it.
"""

from __future__ import annotations

from datetime import datetime, timezone

from .mobile_admin_access import admin_access_for
from .user_absence import (
    AbsenceError,
    absence_on_hold,
    alarm_alerts_uncovered,
    describe_absences,
    household_member_ids,
    household_safeguard_enabled,
    manager_for,
    security_alerts_uncovered,
    user_absence,
)

ADMIN_METHODS = frozenset({"admin_pin", "own_credential"})
MAX_UNTIL_LENGTH = 64
# AbsenceError codes from user_absence and what the app is told.
_ERROR_CODES = {
    "user_not_found": "absence_user_not_found",
    "absence_until_invalid": "absence_until_invalid",
    "absence_until_past": "absence_until_past",
}


class MobileAbsenceError(ValueError):
    def __init__(self, code: str):
        super().__init__(code)
        self.code = code


def _utcnow() -> datetime:
    return datetime.now(timezone.utc)


class MobileAbsenceService:
    """Mobile entry point for absent household members."""

    def __init__(self, protocol, *, clock=_utcnow):
        self.protocol = protocol
        self.hass = protocol.hass
        self.storage = protocol.storage
        self.clock = clock
        self.access = admin_access_for(protocol, error=MobileAbsenceError)

    # --- identity -----------------------------------------------------------

    def _device(self, profile_id: str, ha_user_id: str) -> dict:
        record = self.protocol.devices.require_for_connection(profile_id, ha_user_id)
        if record.get("status") != "active":
            raise MobileAbsenceError("absence_approval_required")
        return record

    def _admin_grant(self, profile_id: str, record: dict, connection) -> dict | None:
        """The admin grant, only when an administrator proved it themselves."""
        grant = self.access.grant(profile_id, record["device_id"], connection)
        if grant is None or grant.get("method") not in ADMIN_METHODS:
            return None
        return grant

    def _own(self, record: dict, now: datetime) -> dict | None:
        """The phone's own RUBISE user; None for shared phones."""
        if record.get("usage_profile") != "personal":
            return None
        user_id = str(record.get("assigned_user_id") or "")
        if not user_id:
            return None
        users = (getattr(self.storage, "data", {}) or {}).get("users") or []
        user = next((item for item in users if isinstance(item, dict) and str(item.get("id")) == user_id), None)
        absence = user_absence(user, now)
        return {
            "absent": absence is not None,
            "since": absence.get("since") if absence else None,
            "until": absence.get("until") if absence else None,
            "on_hold": absence is not None and absence_on_hold(self.storage, now),
        }

    # --- read ---------------------------------------------------------------

    def _status(self, profile_id: str, record: dict, connection) -> dict:
        now = self.clock()
        admin = self._admin_grant(profile_id, record, connection) is not None
        result = {
            "schema_version": 1,
            "own": self._own(record, now),
            "admin": admin,
            "admin_password_accepted": self.access.admin_password_accepted(),
        }
        if admin:
            members = household_member_ids(self.storage, now)
            result["users"] = [
                {**row, "household_member": row["user_id"] in members}
                for row in describe_absences(self.storage, now)
            ]
            result["security_alerts_uncovered"] = security_alerts_uncovered(self.storage, now)
            result["household_safeguard"] = household_safeguard_enabled(self.storage)
            result["on_hold"] = absence_on_hold(self.storage, now)
            result["alarm_alerts_uncovered"] = alarm_alerts_uncovered(self.storage, now)
        return result

    def status(self, profile_id: str, ha_user_id: str, connection=None) -> dict:
        return self._status(profile_id, self._device(profile_id, ha_user_id), connection)

    # --- change -------------------------------------------------------------

    @staticmethod
    def _validate(user_id, until, end) -> None:
        if not isinstance(user_id, str) or not 1 <= len(user_id) <= 128:
            raise MobileAbsenceError("invalid_absence_request")
        if end is not None and end is not True:
            raise MobileAbsenceError("invalid_absence_request")
        if end is True and until is not None:
            raise MobileAbsenceError("invalid_absence_request")
        if until is not None and (not isinstance(until, str) or not 1 <= len(until) <= MAX_UNTIL_LENGTH):
            raise MobileAbsenceError("absence_until_invalid")

    async def set(self, profile_id: str, ha_user_id: str, connection, *, user_id: str,
                  until: str | None = None, end: bool | None = None) -> dict:
        """Start (``until`` an ISO time, or None for until ended) or end an absence."""
        self._validate(user_id, until, end)
        record = self._device(profile_id, ha_user_id)
        grant = self._admin_grant(profile_id, record, connection)
        if grant is None:
            raise MobileAbsenceError("absence_admin_pin_required")
        manager = manager_for(self.hass)
        if manager is None:
            raise MobileAbsenceError("absence_unavailable")
        try:
            actor = grant.get("admin_user_id") or None
            if end is True:
                await manager.async_end(user_id, ended_by=actor, source="app")
            else:
                await manager.async_start(user_id, until, set_by=actor, source="app")
        except AbsenceError as error:
            raise MobileAbsenceError(_ERROR_CODES.get(str(error), "absence_request_failed")) from None
        return self._status(profile_id, record, connection)


def service_for(protocol) -> MobileAbsenceService:
    service = getattr(protocol, "_absence_mobile_service", None)
    if service is None:
        service = MobileAbsenceService(protocol)
        protocol._absence_mobile_service = service
    return service
