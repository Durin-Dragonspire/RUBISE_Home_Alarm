"""Tags scanned with the RUBISE app, on a phone or an Alarm Panel.

A personal tag says who someone is; every other tag only says what to do. So a
tag that runs something never proves who scanned it: a phone answers for its
own person, and an Alarm Panel asks for a PIN or a personal tag.

This module never arms or disarms. A personal tag on a phone only tells the
app that it belongs to that phone's person, and an action tag only tells the
app what to arm or disarm. The app then uses the same command as its buttons,
and an action tag's steps follow only after the alarm accepted it.
"""

from __future__ import annotations

import logging
import re
import time
from collections import OrderedDict, deque
from typing import Any
from urllib.parse import unquote, urlsplit

from . import action_tag_runner, action_tags
from .action_tag_links import find_action_tag, home_assistant_has_tag, home_assistant_tags
from .const import DOMAIN, user_can
from .mobile_credential_readers import (
    MobileCredentialReaderError,
    MobileCredentialReaderService,
    service_for as reader_service_for,
)
from .mobile_device_manager import role_controls_paused
from .pin_checks import async_prime_pin
from .tag_memory import take_accepted_command


_LOGGER = logging.getLogger(__name__)

SCHEMA_VERSION = 1
MAX_CODE_LENGTH = 2048
# Enough for someone trying a pile of tags, far too few to guess a code.
RESOLVE_LIMIT = 30
RESOLVE_WINDOW_SECONDS = 60
MAX_TRACKED_DEVICES = 64
_HA_TAG_HOSTS = frozenset({"www.home-assistant.io", "home-assistant.io"})
_UID_TAG_ID_RE = re.compile(r"[0-9A-Fa-f]{2}(?:[-: ]?[0-9A-Fa-f]{2}){3,9}")
_REQUEST_ID_RE = re.compile(r"[A-Za-z0-9_-]{8,128}")


class MobileTagError(ValueError):
    """Stable, safe tag error."""

    def __init__(self, code: str) -> None:
        super().__init__(code)
        self.code = code


def _ha_tag_candidates(value: str) -> list[str]:
    """Return the Home Assistant tag IDs that a scanned text may stand for."""
    found = [value]
    try:
        parsed = urlsplit(value)
        port = parsed.port
    except ValueError:
        parsed = None
    if (
        parsed is not None
        and parsed.scheme == "https"
        and parsed.hostname in _HA_TAG_HOSTS
        and parsed.username is None
        and parsed.password is None
        and port in (None, 443)
        and parsed.path.startswith("/tag/")
    ):
        tag_id = unquote(parsed.path[len("/tag/"):]).strip("/")
        found = [tag_id] if tag_id else []
    return [*found, *(text.lower() for text in found if text.lower() != text)]


def personal_tag(storage, credential_format: str, value: str) -> dict[str, Any] | None:
    """Return whose personal tag this is, and whether it still works."""
    lookups, kind, normalized = [], None, ""
    try:
        kind, value_format, normalized = MobileCredentialReaderService._decode_credential(
            credential_format, value
        )
        lookups.append(
            (kind, value_format, normalized, "upper_hex" if kind == "hardware_uid" else "raw"))
    except MobileCredentialReaderError:
        pass
    if credential_format in ("ha_tag_v1", "scanned_code_v1"):
        # Home Assistant accepts any text as a tag's ID, not only a UUID.
        lookups += [
            ("home_assistant_tag", "ha_tag_id", tag_id, "raw") for tag_id in _ha_tag_candidates(value)
        ]
    for lookup in dict.fromkeys(lookups):
        user, identity, _alias = storage.find_credential_identity_by_alias(*lookup)
        if user and identity:
            return {"user_id": str(user.get("id") or ""), "active": True}
        if inactive := storage.find_inactive_credential_by_alias(*lookup):
            return {"user_id": str(inactive[0].get("id") or ""), "active": False}
    if kind == "hardware_uid" and (
        # The same tag registered at another kind of reader.
        identity := storage.find_other_tag_uid_owner(normalized, user_id=None)
    ):
        return {
            "user_id": str(identity.get("user_id") or ""),
            "active": identity.get("enabled", True) is not False,
        }
    return None


def home_assistant_tag(hass, credential_format: str, value: str) -> str | None:
    """Return the ID of a tag that Home Assistant already has.

    Home Assistant creates a tag for every ID it is given, so an unknown
    code must never reach it.
    """
    if hass is None:
        return None
    if credential_format == "nfc_uid_v1":
        # Tags without content, which ESPHome readers name by their UID.
        uid = re.sub(r"[^0-9A-Fa-f]", "", value).upper()
        return next(
            (
                tag_id
                for tag_id in (str(entry.unique_id) for entry in home_assistant_tags(hass))
                if _UID_TAG_ID_RE.fullmatch(tag_id)
                and re.sub(r"[-: ]", "", tag_id).upper() == uid
            ),
            None,
        )
    return next(
        (item for item in _ha_tag_candidates(value) if home_assistant_has_tag(hass, item)), None
    )


def home_assistant_tag_name(hass, tag_id: str) -> str | None:
    """Return the name someone gave the tag; the default one is only its ID."""
    try:
        from homeassistant.helpers import entity_registry as er

        registry = er.async_get(hass)
        entry = registry.async_get(registry.async_get_entity_id("tag", "tag", tag_id) or "")
    except Exception:  # noqa: BLE001 - the name is only shown
        _LOGGER.debug("home_alarm: tag name lookup failed", exc_info=True)
        return None
    name = str(getattr(entry, "name", None) or "").strip()
    return name[:120] or None


# The app asks for something first, or one tap was read twice.
_ASKED_AGAIN = frozenset({
    "alarm_action_required", "confirmation_required", "tag_scanned_again",
})


class MobileTagService:
    """Says what a scanned tag is, and runs the ones that may run."""

    def __init__(self, protocol) -> None:
        self.protocol = protocol
        self.devices = protocol.devices
        self.storage = protocol.storage
        self.hass = protocol.hass
        self._resolves: OrderedDict[str, deque[float]] = OrderedDict()

    # ── What is this tag? ──────────────────────────────────────────────────

    def resolve(
        self, profile_id: str, ha_user_id: str, *, credential_format: str, value: str
    ) -> dict:
        """Say what kind of tag this is, and what the app has to ask for."""
        record = self._record(profile_id, ha_user_id)
        value = self._code(value)
        self._limit_resolves(str(record.get("device_id")))
        shared = record.get("usage_profile") == "shared_alarm_interface"
        found = self._find(credential_format, value)
        result: dict[str, Any] = {"schema_version": SCHEMA_VERSION, "kind": found["kind"]}
        if found["kind"] == "personal":
            if not shared:
                # Never say whose it is: whoever finds a tag could look it up.
                mine = bool(found["user_id"]) and found["user_id"] == str(
                    record.get("assigned_user_id") or ""
                )
                result["mine"] = mine
                if mine:
                    result["active"] = found["active"]
        elif found["kind"] == "home_assistant":
            result["name"] = found["name"]
            result["requires"] = "identity" if shared else "none"
        elif found["kind"] == "action":
            result.update(self.plan(found["record"], record))
        else:
            # Whether to offer setting it up. That still needs admin access.
            result["can_set_up"] = shared or (
                self.protocol._assigned_user(record) or {}
            ).get("role") == "admin"
        return result

    async def log_refusal(
        self, profile_id: str, ha_user_id: str, tag_id: str, name: str, reason: str
    ) -> None:
        """List a refused action tag in the credential activity, as readers do."""
        record = self._record(profile_id, ha_user_id)
        await action_tag_runner.log_scan(
            self.storage, {"id": tag_id, "name": name}, reason=reason,
            place=record.get("device_name"), source="rubise_mobile_app",
            # On a panel nobody has said who they are yet.
            user=None if record.get("usage_profile") == "shared_alarm_interface"
            else self.protocol._assigned_user(record),
        )

    def plan(self, tag: dict, record: dict) -> dict:
        """Say what an action tag would do now on this device, without doing it."""
        shared = record.get("usage_profile") == "shared_alarm_interface"
        alarm = self.protocol.alarm
        state, mode = getattr(alarm, "_state", None), getattr(alarm, "_mode", None)
        action, already = action_tags.alarm_change(tag, state, mode)
        reason = self._tag_refusal(tag, record) or (
            None if shared else self._person_refusal(tag, self.protocol._assigned_user(record))
        )
        if not reason and action and action not in (
            self.protocol._snapshot(record).get("supported_actions") or ()
        ):
            reason = "action_not_available"
        return {
            "tag_id": tag["id"],
            "name": tag["name"],
            "alarm_action": action,
            "alarm_already": already,
            "step_count": len(tag[
                "second_actions"
                if action_tag_runner.second_is_next(self.hass, tag, action) else "actions"
            ]),
            # The alarm's own check already says who it is.
            "requires": "alarm" if action
            else "identity" if shared and action_tags.asks_who(tag)
            else "none",
            "confirm": action_tags.needs_confirmation(self.hass, tag),
            "reason": reason,
        }

    def _engine(self):
        return self.hass.data.get(DOMAIN, {}).get("recipe_engine")

    def _tag_refusal(self, tag: dict, record: dict, *, check_mode: bool = True) -> str | None:
        alarm = self.protocol.alarm
        state = getattr(alarm, "_state", None)
        reason = action_tags.refusal(
            tag, engine=self._engine(), check_mode=check_mode,
            alarm_mode="disarmed" if state == "disarmed" else getattr(alarm, "_mode", None),
        )
        if not reason and tag["device_ids"] and record.get("device_id") not in tag["device_ids"]:
            reason = "tag_not_for_this_device"
        return reason

    @staticmethod
    def _person_refusal(tag: dict, user: dict | None) -> str | None:
        """Why this person may not use the tag. A duress PIN always may."""
        if user is None:
            return "user_unavailable"
        if user.get("_sos"):
            return None
        if tag["user_ids"] and user.get("id") not in tag["user_ids"]:
            return "tag_not_for_this_person"
        return None if user_can(user, "arm") else "permission_denied"

    def _record(self, profile_id: str, ha_user_id: str) -> dict:
        record = self.devices.require_for_connection(profile_id, ha_user_id)
        if record.get("status") != "active":
            raise MobileTagError("device_not_active")
        if role_controls_paused(record):
            raise MobileTagError("role_change_pending")
        if record.get("usage_profile") == "shared_alarm_interface":
            if not self.protocol.is_approved_wall_panel(record):
                raise MobileTagError("alarm_panel_required")
        elif record.get("usage_profile") != "personal":
            raise MobileTagError("action_not_available")
        return record

    @staticmethod
    def _code(value: Any) -> str:
        text = str(value or "").strip()
        if not text or len(text) > MAX_CODE_LENGTH or not text.isprintable():
            raise MobileTagError("credential_format_unsupported")
        return text

    def _limit_resolves(self, device_id: str) -> None:
        now = time.monotonic()
        recent = self._resolves.setdefault(device_id, deque())
        self._resolves.move_to_end(device_id)
        while len(self._resolves) > MAX_TRACKED_DEVICES:
            self._resolves.popitem(last=False)
        while recent and recent[0] <= now - RESOLVE_WINDOW_SECONDS:
            recent.popleft()
        if len(recent) >= RESOLVE_LIMIT:
            raise MobileTagError("tag_scan_limit")
        recent.append(now)

    def _find(self, credential_format: str, value: str) -> dict[str, Any]:
        # A personal tag always stays personal, also when Home Assistant knows
        # the same tag, so its owner's credential never runs as a plain tag.
        if personal := personal_tag(self.storage, credential_format, value):
            return {"kind": "personal", **personal}
        tag_id = home_assistant_tag(self.hass, credential_format, value)
        if raw := find_action_tag(
            self.storage, credential_format, value, home_assistant_tag=tag_id
        ):
            return {"kind": "action", "record": action_tags.inspect_action_tag(raw)}
        if tag_id is not None:
            return {
                "kind": "home_assistant",
                "tag_id": tag_id,
                "name": home_assistant_tag_name(self.hass, tag_id),
            }
        return {"kind": "unknown"}

    # ── Run it ─────────────────────────────────────────────────────────────

    async def run(
        self,
        profile_id: str,
        ha_user_id: str,
        *,
        run_id: str,
        credential_format: str,
        value: str,
        authorization: dict | None = None,
        command_id: str | None = None,
        confirmed: bool = False,
    ) -> dict:
        """Run a tag once, for the person this device can vouch for.

        ``command_id`` names the arm or disarm that this tag asked for and the
        alarm has just accepted.
        """
        value = self._code(value)
        if not _REQUEST_ID_RE.fullmatch(str(run_id or "")):
            raise MobileTagError("invalid_run_id")
        protocol = self.protocol
        async with protocol._command_lock:
            record = self._record(profile_id, ha_user_id)
            key = f"tag_run:{record['device_id']}:{run_id}"
            # The code itself is never stored, only the keyed hash that
            # personal tags use too.
            request = {
                "purpose": "tag_run",
                "device_id": record["device_id"],
                "ha_user_id": ha_user_id,
                "generation": self.devices.server_generation,
                "security_epoch": record.get("security_epoch"),
                "tag": self.storage.credential_value_hash(
                    "external_uid", str(credential_format or "")[:40], value, "raw"
                ),
            }
            previous = protocol._cached_action_result(key, run_id, request)
            if previous is not None:
                return previous

            def finish(status: str, reason: str | None = None, **extra) -> dict:
                return {
                    "schema_version": SCHEMA_VERSION, "run_id": run_id,
                    "status": status, "reason": reason, **extra,
                }

            # Written first, so that a repeat after an interruption neither
            # runs the tag twice nor counts the same wrong PIN twice.
            await protocol._remember(key, run_id, finish("pending"), request_context=request)
            steps = None
            try:
                found = self._find(credential_format, value)
                if found["kind"] == "action":
                    result, steps = await self._start_action_tag(
                        found["record"], record, ha_user_id, run_id, credential_format, value,
                        authorization or {}, finish, command_id=command_id, confirmed=confirmed,
                    )
                else:
                    result = await self._run(found, record, ha_user_id, run_id, credential_format,
                                             value, authorization or {}, finish)
            except Exception:
                _LOGGER.exception("home_alarm: running a tag failed")
                result = finish("failed", "tag_run_failed")
            if steps is None:
                await protocol._remember(key, run_id, result)
                if result.get("kind") == "action" and result["reason"] not in _ASKED_AGAIN:
                    await self.log_refusal(
                        profile_id, ha_user_id, found["record"]["id"], result["name"],
                        result["reason"],
                    )
                return result
        # Steps can take a while. Arming and disarming must not wait for them.
        try:
            result = await steps()
        except Exception:
            _LOGGER.exception("home_alarm: running a tag failed")
            result = finish("failed", "tag_run_failed")
        async with protocol._command_lock:
            await protocol._remember(key, run_id, result)
        return result

    async def _start_action_tag(
        self, tag, record, ha_user_id, run_id, credential_format, value, authorization, finish,
        *, command_id, confirmed,
    ):
        """Check everything, then return (refusal, None) or (None, the steps to run)."""
        def refuse(reason: str, **extra):
            return finish("rejected", reason, kind="action", name=tag["name"], **extra), None

        accepted = None
        if command_id:
            accepted = take_accepted_command(self.hass, command_id, record["device_id"])
            if accepted is None or accepted["action"] not in action_tags.possible_alarm_actions(tag):
                return refuse("alarm_action_required")
        # The accepted command has just changed the mode this tag asks for.
        if reason := self._tag_refusal(tag, record, check_mode=accepted is None):
            return refuse(reason)
        if accepted is None:
            alarm = self.protocol.alarm
            if action_tags.alarm_change(
                tag, getattr(alarm, "_state", None), getattr(alarm, "_mode", None)
            )[0]:
                return refuse("alarm_action_required")
        # Arming needs no proof on a phone, so it never confirms the steps.
        if action_tags.needs_confirmation(self.hass, tag) and confirmed is not True:
            return refuse("confirmation_required")
        if accepted is None and action_tag_runner.scanned_again(self.hass, tag):
            return refuse("tag_scanned_again")

        shared = record.get("usage_profile") == "shared_alarm_interface"
        if accepted is not None:
            user = accepted["user"]
        elif shared and not action_tags.asks_who(tag):
            user = None
        else:
            user, reason = await self._person(record, ha_user_id, run_id, authorization)
            if reason:
                return refuse(reason, **self._retry_after(reason))
        if user is not None or not shared:
            if reason := self._person_refusal(tag, user):
                return refuse(reason)
        # Checking a PIN takes time. Nothing that allowed this may have changed.
        if reason := self.protocol._action_execution_guard(record, user=user, action="tag_run")():
            return refuse(reason)
        found = self._find(credential_format, value)
        if found["kind"] != "action" or not action_tags.same_settings(found["record"], tag):
            return refuse("tag_changed")
        alarm_action = (accepted or {}).get("action")
        second = action_tag_runner.start(self.hass, tag, alarm_action)

        async def steps() -> dict:
            outcome = await action_tag_runner.run(
                self.hass, self.storage, tag, second=second, user=user, alarm_action=alarm_action,
                place=record.get("device_name"),
                history={"source": "rubise_mobile_app", "managed_device_id": record["device_id"]},
                ha_device_id=lambda: self._ha_device_id(record), ha_user_id=ha_user_id,
            )
            failed = outcome["failed"]
            return finish(
                "failed" if failed else "completed", "tag_steps_failed" if failed else None,
                kind="action", name=tag["name"], alarm_action=alarm_action,
                steps_done=outcome["done"], steps_failed=failed,
            )

        return None, steps

    def _retry_after(self, reason: str) -> dict:
        if reason != "lockout_active":
            return {}
        retry_after = self.storage.get_lockout_state().get("retry_after")
        if type(retry_after) is int and 0 < retry_after <= 86_400:
            return {"retry_after": retry_after}
        return {}

    async def _run(
        self, found, record, ha_user_id, run_id, credential_format, value, authorization, finish
    ) -> dict:
        if found["kind"] != "home_assistant":
            return finish("rejected", "tag_not_set_up")
        user, reason = await self._person(record, ha_user_id, run_id, authorization)
        if reason:
            return finish("rejected", reason, **self._retry_after(reason))
        # Checking a PIN takes time. The device, the person and the tag must
        # still be what they were.
        if reason := self.protocol._action_execution_guard(record, user=user, action="tag_run")():
            return finish("rejected", reason)
        if self._find(credential_format, value).get("tag_id") != found["tag_id"]:
            return finish("rejected", "tag_not_set_up")
        await action_tag_runner.report_scan(
            self.hass, found["tag_id"], self._ha_device_id(record), ha_user_id)
        try:
            await self.storage.log_user_activity(
                # A duress PIN must look like any other here.
                None if user.get("_sos") else user,
                "tag_run",
                "success",
                details=found["name"] or "Home Assistant tag",
                extra={
                    "source": "rubise_mobile_app",
                    "tag_kind": "home_assistant",
                    "managed_device_id": record["device_id"],
                    "device_name": record.get("device_name"),
                },
            )
        except Exception:  # noqa: BLE001 - the tag has already run
            _LOGGER.exception("home_alarm: tag history persistence failed")
        return finish("completed", kind="home_assistant", name=found["name"])

    async def _person(
        self, record, ha_user_id, run_id, authorization
    ) -> tuple[dict | None, str | None]:
        """Return who runs this tag, or why nobody may."""
        if record.get("usage_profile") == "personal":
            user = self.protocol._assigned_user(record)
            if user is None:
                return None, "user_unavailable"
        else:
            method = authorization.get("method")
            if method == "pin":
                user, reason = await self._person_by_pin(record, authorization.get("pin"))
            elif method == "credential":
                user, reason = await self._person_by_tag(record, ha_user_id, run_id, authorization)
            else:
                user, reason = None, "authorization_required"
            if reason:
                return None, reason
        if not user_can(user, "arm"):
            return None, "permission_denied"
        return user, None

    async def _person_by_pin(self, record, pin) -> tuple[dict | None, str | None]:
        if not isinstance(pin, str) or not pin.isdigit() or not 4 <= len(pin) <= 10:
            return None, "invalid_pin"
        alarm = self.protocol.alarm
        await async_prime_pin(self.storage, pin, "emergency")
        if (match := self.storage.match_emergency_pin(pin)) and (
            not self.storage.get_lockout_state().get("locked")
            or self.storage.get_sos_config().get("allow_lockout_bypass", True)
        ):
            # Call for help as this PIN does for arming. The person at the
            # wall sees the tag run normally.
            user = alarm._sos_auth_user(str(match.get("profile") or "duress"))
            await alarm.async_execute_authenticated_action(
                "tag_run", user, "pin",
                source_context={
                    "source": "mobile_tag_run",
                    "managed_device_id": record["device_id"],
                },
            )
            return user, None
        user = await alarm._authenticate_code(pin, "tag_run")
        if user is None:
            locked = self.storage.get_lockout_state().get("locked") is True
            return None, "lockout_active" if locked else "invalid_pin"
        return user, None

    async def _person_by_tag(
        self, record, ha_user_id, run_id, authorization
    ) -> tuple[dict | None, str | None]:
        try:
            return await reader_service_for(self.protocol).identify(
                str(record.get("profile_id") or ""),
                ha_user_id,
                run_id=run_id,
                session_id=str(authorization.get("reader_session_id") or ""),
                presentation_id=str(authorization.get("presentation_id") or ""),
                credential_format=str(authorization.get("credential_format") or ""),
                credential_value=str(authorization.get("credential_value") or ""),
                challenge_id=str(authorization.get("challenge_id") or ""),
                signature=str(authorization.get("signature") or ""),
            )
        except MobileCredentialReaderError as error:
            return None, error.code

    def _ha_device_id(self, record: dict) -> str | None:
        """Return this app's device in Home Assistant, for automations that ask."""
        webhook_id = str(record.get("ha_registration_id") or "")
        if not webhook_id:
            return None
        try:
            from homeassistant.helpers import device_registry as dr

            from .mobile_ha_registrations import rubise_app_entries

            entry = next(
                (
                    item for item in rubise_app_entries(self.hass)
                    if str(item.data.get("webhook_id") or "") == webhook_id
                ),
                None,
            )
            if entry is None:
                return None
            devices = dr.async_entries_for_config_entry(dr.async_get(self.hass), entry.entry_id)
            return devices[0].id if devices else None
        except Exception:  # noqa: BLE001 - the scan works without a device
            _LOGGER.debug("home_alarm: tag scan device lookup failed", exc_info=True)
            return None


def service_for(protocol) -> MobileTagService:
    service = getattr(protocol, "_mobile_tag_service", None)
    if service is None:
        service = MobileTagService(protocol)
        protocol._mobile_tag_service = service
    return service
