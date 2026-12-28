"""Settings > Advanced > Active incidents: the phone's deliberate clear path.

An incident can outlive every screen that shows it. This lets a person who may
clear incidents find it after unlocking the phone, and clear it through the
same server path the panel uses.

The list is only computed for a signed review, so nothing about a live incident
reaches a phone before that. A duress incident is never shown to a phone that
raised it or might have: that phone gets the answer it would get if nothing
were live, from the same code path.
"""

from __future__ import annotations

import asyncio
import logging
from datetime import datetime, timezone

from .pin_checks import async_prime_pin
from .mobile_device_manager import role_controls_paused
from .mobile_protocol import PROTOCOL_VERSION, MobileProtocolError, _required_text
from .mobile_secure_actions import MobileSecureActionAuthority

_LOGGER = logging.getLogger(__name__)

FEATURE = "active_incidents_v1"
_REVIEW_ACTION = "active_incidents_review"
_CLEAR_ACTION = "active_incidents_clear"
# A damaged runtime can lose its id and still be sending reminders.
UNIDENTIFIED_INCIDENT = "incident_unidentified"
_MAX_CHALLENGES_PER_DEVICE = 4
_LOCK_TIMEOUT_SECONDS = 2.0
_MAX_INCIDENT_ID = 160


def _mapping(value) -> dict:
    return value if isinstance(value, dict) else {}


def _is_protected(runtime: dict) -> bool:
    """Anything not plainly an ordinary SOS gets duress handling."""
    profile = str(runtime.get("sos_profile") or "").strip().lower()
    behavior = str(runtime.get("sos_behavior") or "").strip().lower()
    return profile != "sos" or behavior in {"silent_duress", "silent_disarm"}


class ActiveIncidentsService:
    def __init__(self, protocol) -> None:
        self.protocol = protocol
        # Its own challenges: these cannot authorize a disarm or an SOS.
        self._challenges = MobileSecureActionAuthority(
            protocol.devices,
            key_purpose="action",
            max_per_device=_MAX_CHALLENGES_PER_DEVICE,
        )

    # ── Who may use this ─────────────────────────────────────────────────

    def _clear_settings(self) -> dict:
        protocol = self.protocol
        notifications = protocol.storage.data.get("notifications", {})
        actionable = protocol.storage.ensure_notification_actionable_schema(
            notifications if isinstance(notifications, dict) else {}
        )
        return _mapping(_mapping(actionable).get("sos"))

    def _trusted(self, record: dict, settings: dict) -> bool:
        target = str(record.get("native_target_id") or "")
        return bool(target) and target in {
            str(value) for value in settings.get("trusted_clear_devices", [])
            if isinstance(value, str)
        }

    def eligible(self, record: dict) -> bool:
        """Whether this phone may clear. Never depends on anything being live."""
        protocol = self.protocol
        if (
            record.get("status") != "active"
            or record.get("usage_profile") != "personal"
            or role_controls_paused(record)
        ):
            return False
        stored = _mapping(protocol.devices.data.get("devices", {}).get(record.get("device_id")))
        # The key the platform releases only after the device unlock.
        if _mapping(stored.get("action_key")).get("authentication_required") is not True:
            return False
        user = protocol._assigned_user(record)
        if user is None:
            return False
        authority = protocol.hass.data.get("home_alarm", {}).get("profile_auth")
        if authority is None or authority.has_device_authority(record["device_id"]) is not True:
            return False
        try:
            settings = self._clear_settings()
        except (AttributeError, TypeError, ValueError):
            return False
        policy = str(settings.get("clear_policy") or "admin_pin").strip().lower()
        if settings.get("show_clear", True) is False or policy == "disabled":
            return False
        if user.get("role") == "admin":
            return True
        return (
            policy == "trusted_device_no_pin"
            and not protocol._sos_policy_requires_pin("sos_clear")
            and self._trusted(record, settings)
        )

    def _may_be_origin(self, record: dict, user: dict, runtime: dict) -> bool:
        """Fails closed: an unidentified origin could be any phone."""
        if runtime.get("sos_origin_identified") is not True:
            return True
        notifications = _mapping(self.protocol.storage.data.get("notifications"))
        targets = _mapping(notifications.get("devices"))
        device_id = str(record.get("device_id") or "")
        user_id = str(user.get("id") or "")
        origins = {
            str(value)
            for key in ("sos_origin_target_ids", "sos_origin_unalerted_target_ids")
            for value in (runtime.get(key) or ())
        }
        for origin in origins:
            row = _mapping(targets.get(origin))
            if not row:
                # Its owner can no longer be ruled out.
                return True
            security = _mapping(row.get("companion_security"))
            owner = str(row.get("rubise_assigned_user_id") or security.get("assigned_user_id") or "")
            if (
                not owner
                or owner == user_id
                or str(row.get("rubise_mobile_device_id") or "") == device_id
                or origin == str(record.get("native_target_id") or "")
            ):
                return True
        source = _mapping(runtime.get("sos_trigger_source"))
        managed = str(source.get("managed_device_id") or "")
        if managed:
            if managed == device_id:
                return True
            other = _mapping(self.protocol.devices.data.get("devices", {}).get(managed))
            if not other or str(other.get("assigned_user_id") or "") == user_id:
                return True
        return False

    # ── What is live ─────────────────────────────────────────────────────

    def _pending_escalation(self, key: str) -> bool:
        escalation = _mapping(self.protocol.storage.data.get("escalation"))
        records = _mapping(_mapping(escalation.get("runtime")).get(key))
        return any(isinstance(row, dict) and (row.get("next_at") or row.get("retry_targets"))
                   for row in records.values())

    def _sos_row(self, record: dict, user: dict) -> dict | None:
        storage = self.protocol.storage
        runtime = _mapping(storage.get_sos_runtime())
        if runtime.get("sos_active") is not True:
            return None
        protected = _is_protected(runtime)
        if protected and (
            user.get("role") != "admin" or self._may_be_origin(record, user, runtime)
        ):
            return None
        settings = self._clear_settings()
        policy = str(settings.get("clear_policy") or "admin_pin").strip().lower()
        no_pin = (
            policy == "trusted_device_no_pin"
            and self._trusted(record, settings)
            and not self.protocol._sos_policy_requires_pin("sos_clear")
        )
        acknowledged = bool(runtime.get("sos_acknowledged_at")) or (
            runtime.get("sos_incident_state") == "acknowledged"
        )
        doing: list[str] = []
        if runtime.get("sos_next_notification_at"):
            doing.append("reminders")
        if self._pending_escalation("active_sos_escalations"):
            doing.append("escalation")
        incident_id = str(runtime.get("sos_incident_id") or "").strip()[:_MAX_INCIDENT_ID]
        started = runtime.get("sos_triggered_at")
        return {
            # One word for every kind, so the row cannot say which it is.
            "kind": "incident",
            "incident_id": incident_id or UNIDENTIFIED_INCIDENT,
            "state": "acknowledged" if acknowledged else "active",
            "started_at": started if isinstance(started, str) and started else None,
            "still_doing": doing,
            "can_clear": True,
            "requires_pin": protected or not no_pin,
            "clear_path": "clear",
        }

    def _alarm_row(self) -> dict | None:
        alarm = self.protocol.alarm
        if str(getattr(alarm, "alarm_state", None) or "") != "triggered":
            return None
        incident = getattr(alarm, "_alarm_incident_id", None)
        started = getattr(alarm, "_trigger_started_at", None)
        doing: list[str] = []
        if not incident or getattr(alarm, "_siren_silenced_incident", None) != incident:
            doing.append("sounding")
        if self._pending_escalation("active_alarm_escalations"):
            doing.append("escalation")
        return {
            "kind": "alarm",
            "incident_id": str(incident or "alarm")[:_MAX_INCIDENT_ID],
            "state": "triggered",
            "started_at": started.isoformat(timespec="seconds") if isinstance(started, datetime) else None,
            "still_doing": doing,
            "can_clear": False,
            "requires_pin": False,
            # Only an authorized disarm ends a triggered alarm.
            "clear_path": "disarm",
        }

    def _rows(self, record: dict, user: dict) -> list[dict]:
        return [row for row in (self._sos_row(record, user), self._alarm_row()) if row]

    # ── Commands ─────────────────────────────────────────────────────────

    def challenge(self, message: dict, ha_user_id: str) -> dict:
        protocol = self.protocol
        if message.get("schema_version") != PROTOCOL_VERSION:
            raise MobileProtocolError("unsupported_schema")
        profile_id = _required_text(message, "profile_id", 128)
        purpose = message.get("purpose")
        if purpose == "review":
            action = _REVIEW_ACTION
        elif purpose == "clear":
            # Any id gets a challenge, so asking cannot test whether one exists.
            action = f"{_CLEAR_ACTION}:{_required_text(message, 'incident_id', _MAX_INCIDENT_ID)}"
        else:
            raise MobileProtocolError("invalid_purpose")
        record = protocol.devices.require_for_connection(profile_id, ha_user_id)
        if not self.eligible(record):
            raise MobileProtocolError("action_not_available")
        return self._challenges.issue(
            record=record,
            ha_user_id=ha_user_id,
            server_generation=protocol.devices.server_generation,
            alarm_revision=0,  # A reminder tick must not void the person's unlock.
            action=action,
        )

    async def async_review(self, message: dict, ha_user_id: str) -> dict:
        protocol = self.protocol
        if message.get("schema_version") != PROTOCOL_VERSION:
            raise MobileProtocolError("unsupported_schema")
        profile_id = _required_text(message, "profile_id", 128)
        generation = _required_text(message, "server_generation", 128)
        if generation != protocol.devices.server_generation:
            raise MobileProtocolError("server_generation_mismatch")
        record = protocol.devices.require_for_connection(profile_id, ha_user_id)
        if not self.eligible(record):
            raise MobileProtocolError("action_not_available")
        authorization = message.get("authorization")
        if not isinstance(authorization, dict) or authorization.get("method") != "signature":
            raise MobileProtocolError("authorization_required")
        reason = self._challenges.verify(
            record=record,
            ha_user_id=ha_user_id,
            server_generation=generation,
            alarm_revision=0,
            action=_REVIEW_ACTION,
            authorization=authorization,
        )
        if reason is not None:
            raise MobileProtocolError(reason)
        user = protocol._assigned_user(record)
        if user is None:
            raise MobileProtocolError("action_not_available")
        return {"schema_version": PROTOCOL_VERSION, "incidents": self._rows(record, user)}

    async def async_clear(self, message: dict, ha_user_id: str) -> dict:
        protocol = self.protocol
        if message.get("schema_version") != PROTOCOL_VERSION:
            raise MobileProtocolError("unsupported_schema")
        command_id = _required_text(message, "command_id", 128)
        idempotency_key = _required_text(message, "idempotency_key", 128)
        profile_id = _required_text(message, "profile_id", 128)
        generation = _required_text(message, "server_generation", 128)
        incident_id = _required_text(message, "incident_id", _MAX_INCIDENT_ID)
        if generation != protocol.devices.server_generation:
            raise MobileProtocolError("server_generation_mismatch")
        try:
            await asyncio.wait_for(protocol._command_lock.acquire(), timeout=_LOCK_TIMEOUT_SECONDS)
        except asyncio.TimeoutError:
            return self._answer(command_id, "rejected", "server_busy")
        try:
            return await self._clear_locked(
                message, ha_user_id, command_id, idempotency_key, profile_id, generation, incident_id,
            )
        finally:
            protocol._command_lock.release()

    def _answer(self, command_id: str, status: str, reason: str | None, outcome: str | None = None) -> dict:
        return {**self.protocol._result(command_id, status, reason), "outcome": outcome}

    async def _durable(self, command_id: str, outcome: str) -> dict:
        """A clear that a restart would undo is not reported as done."""
        try:
            saved = await self.protocol.storage.save(
                emit_config_changed=False, operation="active_incident_clear",
            )
        except asyncio.CancelledError:
            raise
        except Exception:  # noqa: BLE001 - reported to the phone as unconfirmed
            _LOGGER.exception("home_alarm: active incident clear was not saved")
            saved = False
        if saved is False:
            return self._answer(command_id, "outcome_unknown", "clear_not_saved")
        return self._answer(command_id, "completed", None, outcome)

    async def _clear_locked(
        self, message, ha_user_id, command_id, idempotency_key, profile_id, generation, incident_id,
    ) -> dict:
        protocol = self.protocol
        record = protocol.devices.require_for_connection(profile_id, ha_user_id)
        action = f"{_CLEAR_ACTION}:{incident_id}"
        request_context = {
            "device_id": record["device_id"],
            "ha_user_id": ha_user_id,
            "action": action,
            "generation": generation,
        }
        previous = protocol._cached_action_result(idempotency_key, command_id, request_context)
        if previous is not None:
            return {"outcome": None, **previous}
        if not self.eligible(record):
            return self._answer(command_id, "rejected", "action_not_available")
        authorization = message.get("authorization")
        if not isinstance(authorization, dict) or authorization.get("method") != "signature":
            return self._answer(command_id, "rejected", "authorization_required")
        deadline = self._challenges.challenge_deadline(authorization.get("challenge_id"))
        reason = self._challenges.verify(
            record=record,
            ha_user_id=ha_user_id,
            server_generation=generation,
            alarm_revision=0,
            action=action,
            authorization=authorization,
        )
        if reason is not None:
            return self._answer(command_id, "rejected", reason)
        user = protocol._assigned_user(record)
        if user is None:
            return self._answer(command_id, "rejected", "user_unavailable")
        await protocol._remember(
            idempotency_key, command_id,
            self._answer(command_id, "pending", None),
            request_context=request_context,
        )
        try:
            result = await self._execute(record, user, incident_id, authorization, command_id, deadline)
        except asyncio.CancelledError:
            raise
        except Exception:  # noqa: BLE001 - the phone must learn it is unconfirmed
            _LOGGER.exception("home_alarm: active incident clear failed")
            result = self._answer(command_id, "outcome_unknown", "execution_interrupted")
        await protocol._remember(idempotency_key, command_id, result)
        return result

    async def _execute(self, record, user, incident_id, authorization, command_id, deadline) -> dict:
        protocol = self.protocol
        row = next((item for item in self._rows(record, user) if item["incident_id"] == incident_id), None)
        if row is None:
            # Nothing here for this phone: either nothing is live or it may not
            # know. The same answer, and the same save, for both.
            return await self._durable(command_id, "already_clear")
        if not row["can_clear"]:
            return self._answer(command_id, "rejected", "use_disarm")

        pin_value = authorization.get("pin")
        pin = pin_value if isinstance(pin_value, str) and pin_value else None
        base_guard = protocol._action_execution_guard(
            record, user=None, action="sos_clear", deadline=deadline,
            incident_identity=protocol._current_incident_identity(),
        )

        def guard():
            if reason := base_guard():
                return reason
            current = protocol.devices.get_by_profile(record["profile_id"])
            return None if current and self.eligible(current) else "action_not_available"

        if pin is not None and await self._handle_duress_pin(record, pin, guard):
            return self._answer(command_id, "completed", None, "cleared")
        if row["requires_pin"] and pin is None:
            return self._answer(command_id, "rejected", "authorization_required")
        if pin is not None and not row["requires_pin"]:
            await protocol.storage.async_count_unknown_pin(pin)
            return self._answer(command_id, "rejected", "authorization_method_not_allowed")

        source_context = {
            "source": "rubise_mobile_app",
            "managed_device_id": record["device_id"],
            "control_surface_id": record["device_id"],
            "request_id": command_id,
        }
        code, authenticated = None, user
        protected = _is_protected(_mapping(protocol.storage.get_sos_runtime()))
        if pin is not None:
            if protocol._sos_policy_requires_pin("sos_clear") and not protected:
                # The existing path checks the admin or incident-control PIN.
                code, authenticated = pin, None
            else:
                # A protected incident needs a real admin PIN, whatever the
                # policy says, so neither a waiver nor a control PIN ends it.
                authenticated = await protocol.alarm._authenticate_code(pin, "mobile_sos_clear")
                if authenticated is None:
                    locked = protocol.storage.get_lockout_state().get("locked")
                    return self._answer(command_id, "rejected", "lockout_active" if locked else "invalid_code")
                if authenticated.get("role") != "admin":
                    return self._answer(command_id, "rejected", "permission_denied")
        control = await protocol.alarm._handle_card_sos_incident_command(
            "sos_clear",
            code,
            source_context=source_context,
            request_id=command_id,
            timestamp=datetime.now(timezone.utc).isoformat(timespec="seconds"),
            authenticated_user=authenticated,
            execution_guard=guard,
        )
        if control.get("accepted"):
            return await self._durable(command_id, "cleared")
        reason = str(control.get("reason") or "action_rejected")
        if reason == "no_active_sos_incident":
            return await self._durable(command_id, "already_clear")
        return self._answer(command_id, "rejected", reason)

    async def _handle_duress_pin(self, record: dict, pin: str, guard) -> bool:
        """A duress PIN keeps its meaning: it looks accepted and raises duress."""
        protocol = self.protocol
        storage = protocol.storage
        await async_prime_pin(storage, pin, "emergency")
        match = storage.match_emergency_pin(pin)
        if not match or match.get("profile") != "duress":
            return False
        if storage.get_lockout_state().get("locked") and not storage.get_sos_config().get(
            "allow_lockout_bypass", True
        ):
            return False
        try:
            # Marks this phone as an origin, so the incident leaves its list.
            await protocol.alarm._trigger_sos(
                "pin",
                {
                    "action": "sos_clear",
                    "profile": "duress",
                    "source": "rubise_mobile_direct",
                    "managed_device_id": record["device_id"],
                },
                "standalone_sos",
                initiated_by="sos_pin",
                execution_guard=guard,
            )
        except asyncio.CancelledError:
            raise
        except Exception:  # noqa: BLE001 - the answer must not change
            _LOGGER.exception("home_alarm: could not record emergency PIN use")
        return True


def service_for(protocol) -> ActiveIncidentsService:
    service = getattr(protocol, "_active_incidents_service", None)
    if service is None:
        service = protocol._active_incidents_service = ActiveIncidentsService(protocol)
    return service
