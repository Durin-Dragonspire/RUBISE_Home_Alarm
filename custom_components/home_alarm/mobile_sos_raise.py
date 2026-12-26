"""The phone SOS button's server side.

Hidden by default. A phone can raise SOS only when an administrator turned the
button on for that exact phone. The command is signed by the phone's identity
key over a one-use challenge. It raises an ordinary SOS and grants nothing else.
"""

from __future__ import annotations

import asyncio
import time

from .mobile_device_manager import role_controls_paused, sos_button_granted
from .mobile_protocol import PROTOCOL_VERSION, MobileProtocolError, _required_text
from .mobile_secure_actions import MobileSecureActionAuthority

SOS_RAISE_ACTION = "sos_raise"
SOS_BUTTON_SOURCE = "rubise_mobile_sos_button"
SOS_BUTTON_TRIGGER = "mobile_button"
# The button may never choose a duress behavior, whatever the PIN setting is.
_ALLOWED_BEHAVIORS = frozenset({"loud_panic", "incident_only", "trigger_alarm", "standalone_sos"})
_DEFAULT_BEHAVIOR = "loud_panic"
_SILENT_FALLBACK = "incident_only"
# While an incident is active, one phone re-alerts people at most this often.
REPEAT_ALERT_SECONDS = 30
_MAX_CHALLENGES_PER_DEVICE = 4
_LOCK_TIMEOUT_SECONDS = 2.0


def sos_button_behavior(sos_config: dict) -> str:
    """The configured SOS behavior, never one that disarms or acts as duress."""
    configured = sos_config.get("sos_behavior")
    if configured is None or configured == "":
        return _DEFAULT_BEHAVIOR
    return configured if configured in _ALLOWED_BEHAVIORS else _SILENT_FALLBACK


class SosRaiseService:
    """Decide visibility and execute the one action this button can do."""

    def __init__(self, protocol) -> None:
        self.protocol = protocol
        # Separate from the action-key challenges: a SOS challenge cannot
        # authorize a disarm, and other traffic cannot evict one.
        self._challenges = MobileSecureActionAuthority(
            protocol.devices,
            key_purpose="identity",
            max_per_device=_MAX_CHALLENGES_PER_DEVICE,
        )
        self._last_raised: dict[str, float] = {}

    def visible(self, record: dict) -> bool:
        """Whether this phone may show and use the button right now."""
        # First, so a phone without the setting costs nothing and reads nothing.
        if not sos_button_granted(record):
            return False
        if record.get("status") != "active" or role_controls_paused(record):
            return False
        protocol = self.protocol
        stored = protocol.devices.data.get("devices", {}).get(record.get("device_id"), {})
        if not isinstance(stored, dict) or not isinstance(stored.get("identity_key"), dict):
            return False
        if protocol.storage.get_sos_config().get("enabled") is not True:
            return False
        if protocol._assigned_user(record) is None:
            return False
        authority = protocol.hass.data.get("home_alarm", {}).get("profile_auth")
        return authority is not None and authority.has_device_authority(record["device_id"]) is True

    def challenge(self, message: dict, ha_user_id: str) -> dict:
        if message.get("schema_version") != PROTOCOL_VERSION:
            raise MobileProtocolError("unsupported_schema")
        profile_id = _required_text(message, "profile_id", 128)
        record = self.protocol.devices.require_for_connection(profile_id, ha_user_id)
        if not self.visible(record):
            raise MobileProtocolError("action_not_available")
        return self._challenges.issue(
            record=record,
            ha_user_id=ha_user_id,
            server_generation=self.protocol.devices.server_generation,
            alarm_revision=0,  # An alarm change must not void an emergency.
            action=SOS_RAISE_ACTION,
        )

    async def async_raise(self, message: dict, ha_user_id: str) -> dict:
        protocol = self.protocol
        if message.get("schema_version") != PROTOCOL_VERSION:
            raise MobileProtocolError("unsupported_schema")
        command_id = _required_text(message, "command_id", 128)
        idempotency_key = _required_text(message, "idempotency_key", 128)
        profile_id = _required_text(message, "profile_id", 128)
        generation = _required_text(message, "server_generation", 128)
        if generation != protocol.devices.server_generation:
            raise MobileProtocolError("server_generation_mismatch")
        try:
            await asyncio.wait_for(protocol._command_lock.acquire(), timeout=_LOCK_TIMEOUT_SECONDS)
        except asyncio.TimeoutError:
            return protocol._result(command_id, "rejected", "server_busy")
        try:
            return await self._raise_locked(
                message, ha_user_id, command_id, idempotency_key, profile_id, generation,
            )
        finally:
            protocol._command_lock.release()

    async def _raise_locked(
        self, message, ha_user_id, command_id, idempotency_key, profile_id, generation,
    ) -> dict:
        protocol = self.protocol
        record = protocol.devices.require_for_connection(profile_id, ha_user_id)
        request_context = {
            "device_id": record["device_id"],
            "ha_user_id": ha_user_id,
            "action": SOS_RAISE_ACTION,
            "generation": generation,
        }
        previous = protocol._cached_action_result(idempotency_key, command_id, request_context)
        if previous is not None:
            return previous
        if not self.visible(record):
            return protocol._result(command_id, "rejected", "action_not_available")
        authorization = message.get("authorization")
        if not isinstance(authorization, dict) or authorization.get("method") != "signature":
            return protocol._result(command_id, "rejected", "authorization_required")
        deadline = self._challenges.challenge_deadline(authorization.get("challenge_id"))
        reason = self._challenges.verify(
            record=record,
            ha_user_id=ha_user_id,
            server_generation=generation,
            alarm_revision=0,
            action=SOS_RAISE_ACTION,
            authorization=authorization,
        )
        if reason is not None:
            return protocol._result(command_id, "rejected", reason)
        user = protocol._assigned_user(record)
        if user is None:
            return protocol._result(command_id, "rejected", "user_unavailable")

        # Persisted before the incident, so a retry can never raise it twice.
        await protocol._remember(
            idempotency_key,
            command_id,
            protocol._result(command_id, "pending", None),
            request_context=request_context,
        )
        device_id = record["device_id"]
        runtime = protocol.storage.get_sos_runtime()
        last = self._last_raised.get(device_id)
        if (
            runtime.get("sos_active") is True
            and last is not None
            and time.monotonic() - last < REPEAT_ALERT_SECONDS
        ):
            # Already raised from here and still active. The answer is the same
            # as a fresh raise, so it cannot reveal what kind of incident it is.
            result = protocol._result(command_id, "completed", None)
            await protocol._remember(idempotency_key, command_id, result)
            return result

        guard = protocol._action_execution_guard(
            record, user=user, action=SOS_RAISE_ACTION, deadline=deadline,
        )

        def execution_guard():
            if reason := guard():
                return reason
            current = protocol.devices.get_by_profile(profile_id)
            return None if current and self.visible(current) else "action_not_available"

        behavior = sos_button_behavior(protocol.storage.get_sos_config())
        source = {
            "source": SOS_BUTTON_SOURCE,
            "kind": "sos",
            "label": str(record.get("admin_alias") or record.get("device_name") or "Phone")[:80],
            "profile": "sos",
            "behavior": behavior,
        }
        try:
            accepted = await protocol.alarm._trigger_sos(
                SOS_BUTTON_TRIGGER,
                source,
                behavior,
                initiated_by=SOS_BUTTON_TRIGGER,
                execution_guard=execution_guard,
            )
        except asyncio.TimeoutError:
            result = protocol._result(command_id, "outcome_unknown", "server_busy")
        except asyncio.CancelledError:
            raise
        except Exception:  # noqa: BLE001 - the phone must learn it is unconfirmed
            result = protocol._result(command_id, "outcome_unknown", "execution_interrupted")
        else:
            if accepted:
                self._last_raised[device_id] = time.monotonic()
                result = protocol._result(command_id, "completed", None)
            else:
                result = protocol._result(
                    command_id, "rejected", execution_guard() or "action_rejected",
                )
        await protocol._remember(idempotency_key, command_id, result)
        return result


def service_for(protocol) -> SosRaiseService:
    service = getattr(protocol, "_sos_raise_service", None)
    if service is None:
        service = protocol._sos_raise_service = SosRaiseService(protocol)
    return service
