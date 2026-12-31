"""Action tags at the readers on a wall: ESPHome, MQTT and Home Assistant.

A tag works at a reader only if an administrator chose that reader for it. A
reader has no screen to ask on. So a tag that arms, disarms, opens the house or
asks who it is waits a moment for that person's own tag or fingerprint, at the
same reader. That second scan follows every rule the reader already has.
"""

from __future__ import annotations

import logging
import time
from uuid import uuid4

from . import action_tag_runner, action_tags
from .action_tag_links import find_action_tag
from .const import CREDENTIAL_ACTIONS, DOMAIN, user_can
from .tag_memory import take_accepted_command

_LOGGER = logging.getLogger(__name__)

WAIT_SECONDS = 20
_URI_PREFIXES = {
    0x00: "", 0x01: "http://www.", 0x02: "https://www.", 0x03: "http://", 0x04: "https://",
}


# ── Which tag is this? ─────────────────────────────────────────────────────


def ndef_links(ndef_hex) -> list[str]:
    """Return the links a tag holds, as its reader sent them."""
    try:
        data = bytes.fromhex(str(ndef_hex or ""))
    except ValueError:
        return []
    found: list[str] = []
    position = 0
    while position + 3 <= len(data):
        flags, type_length = data[position], data[position + 1]
        position += 2
        if flags & 0x20:
            return found  # A chunked record. RUBISE never writes those.
        size = 1 if flags & 0x10 else 4
        length = int.from_bytes(data[position:position + size], "big")
        position += size
        id_length = 0
        if flags & 0x08:
            if position >= len(data):
                break
            id_length = data[position]
            position += 1
        kind = data[position:position + type_length]
        start = position + type_length + id_length
        payload = data[start:start + length]
        if len(payload) != length:
            break
        if flags & 0x07 == 1 and kind == b"U" and payload and payload[0] in _URI_PREFIXES:
            try:
                found.append(_URI_PREFIXES[payload[0]] + payload[1:].decode("utf-8"))
            except UnicodeDecodeError:
                pass
        position = start + length
    return found


def _codes(presentation: dict) -> list[tuple[str, str]]:
    """Every form in which the scanned tag may be known, as the app names them."""
    value = str(presentation.get("value") or "").strip()
    codes = [("scanned_code_v1", link) for link in ndef_links(presentation.get("ndef_hex"))]
    if uuid := str(presentation.get("ha_tag_uuid") or "").strip():
        codes.append(("ha_tag_v1", uuid))
    if value:
        kind = presentation.get("alias_kind")
        if kind != "hardware_uid":
            codes.append((
                "ha_tag_v1" if kind == "home_assistant_tag" else "scanned_code_v1", value))
        codes.append(("nfc_uid_v1", value))
    return codes


def find_scanned(manager, presentation: dict) -> dict | None:
    from .mobile_tags import home_assistant_tag, personal_tag

    codes = _codes(presentation)
    if any(personal_tag(manager.storage, *code) for code in codes):
        # Says who someone is, so it never says what to do.
        return None
    for code in codes:
        if raw := find_action_tag(
            manager.storage, *code,
            home_assistant_tag=home_assistant_tag(manager.hass, *code),
        ):
            return action_tags.inspect_action_tag(raw)
    return None


def for_test(manager, presentation: dict) -> dict | None:
    """Say which action tag a test has seen, and what a real scan would answer."""
    tag = find_scanned(manager, presentation)
    if tag is None:
        return None
    here = str(presentation["reader"].get("reader_id") or "") in tag["reader_ids"]
    return {
        "id": tag["id"], "name": tag["name"],
        "reason": _refusal(manager, tag) if here else "tag_not_for_this_reader",
    }


def _current(manager, tag_id: str) -> dict | None:
    from .action_tag_links import records

    return next((
        action_tags.inspect_action_tag(row) for row in records(manager.storage)
        if str(row.get("id") or "") == tag_id
    ), None)


# ── The tag itself ─────────────────────────────────────────────────────────


def _alarm(manager):
    return manager.hass.data.get(DOMAIN, {}).get("alarm_entity")


def _refusal(manager, tag: dict) -> str | None:
    alarm = _alarm(manager)
    if alarm is None:
        return "tag_unavailable"
    state = getattr(alarm, "_state", None)
    return action_tags.refusal(
        tag, engine=manager.hass.data.get(DOMAIN, {}).get("recipe_engine"),
        alarm_mode="disarmed" if state == "disarmed" else getattr(alarm, "_mode", None),
    )


async def handle_scan(manager, presentation: dict) -> bool:
    """Use an action tag scanned at a reader. False: it isn't one for here."""
    reader = presentation["reader"]
    reader_id = str(reader.get("reader_id") or "")
    manager._waiting_action_tags.pop(reader_id, None)
    if (
        reader.get("source_type") not in action_tags.READER_SOURCES
        # Someone chose an action on a keypad and has to show who they are.
        or presentation.get("requested_action") or presentation.get("pending_action_id")
    ):
        return False
    tag = find_scanned(manager, presentation)
    if tag is None or reader_id not in tag["reader_ids"]:
        return False

    async def answer(result: str, reason: str, message: str, seconds: int = 0) -> bool:
        if result == "rejected":
            await _audit(
                manager, presentation, reason, credential_type="action_tag",
                identity={"credential_id": tag["id"], "label": tag["name"]},
            )
        await manager._send_reader_feedback(
            presentation, result=result, reason=reason, message=message,
            remaining_seconds=seconds, action="tag_run",
        )
        return True

    if reason := _refusal(manager, tag):
        return await answer("rejected", reason, "Tag can't be used now")
    if action_tag_runner.scanned_again(manager.hass, tag):
        return await answer("rejected", "tag_scanned_again", "Tag already used")
    alarm = _alarm(manager)
    action, _already = action_tags.alarm_change(
        tag, getattr(alarm, "_state", None), getattr(alarm, "_mode", None))
    if action or action_tags.asks_who(tag) or action_tags.needs_confirmation(manager.hass, tag):
        manager._waiting_action_tags[reader_id] = {
            "tag": tag, "action": action,
            "state": getattr(alarm, "_state", None), "until": time.monotonic() + WAIT_SECONDS,
            "reported": _reported(presentation),
        }
        return await answer(
            "pin_required", "personal_tag_required", "Now scan your own tag", WAIT_SECONDS)
    _run(manager, tag, reader, user=None, reported=_reported(presentation))
    return await answer("accepted", "tag_run", tag["name"])


def _reported(presentation: dict) -> str | None:
    """The tag Home Assistant told RUBISE about, and so already handled."""
    if presentation.get("alias_kind") != "home_assistant_tag":
        return None
    return str(presentation.get("value") or "") or None


# ── The person ─────────────────────────────────────────────────────────────


def take_waiting(manager, presentation: dict) -> dict | None:
    """Return the tag that waits for this person, if it still does."""
    waiting = manager._waiting_action_tags.pop(
        str(presentation["reader"].get("reader_id") or ""), None)
    if (
        not waiting
        or time.monotonic() > waiting["until"]
        or presentation.get("requested_action") or presentation.get("pending_action_id")
        # An alarm that has gone off in the meantime comes first.
        or waiting["state"] != getattr(_alarm(manager), "_state", None)
    ):
        return None
    return waiting


async def answer_waiting(
    manager, waiting: dict, presentation: dict, *, user: dict, identity: dict, alias: dict | None,
    credential: dict, credential_type: str, event_data: dict | None, action_payload: dict | None,
    pin_required: bool, deny,
) -> bool:
    """Run the waiting tag for the person who has just shown who they are."""
    tag, action = waiting["tag"], waiting["action"]
    reader = presentation["reader"]
    reader_id = str(reader.get("reader_id") or "")
    if pin_required:
        return await deny("credential_then_pin", "This reader also asks for a PIN")
    if not action_tags.same_settings(_current(manager, tag["id"]), tag):
        return await deny("tag_changed", "Tag was changed")
    if reason := _refusal(manager, tag):
        return await deny(reason, "Tag can't be used now")
    if tag["user_ids"] and user.get("id") not in tag["user_ids"]:
        return await deny("tag_not_for_this_person", "Not allowed for you")
    if not user_can(user, "arm"):
        return await deny("permission_denied", "Not allowed for you")
    if action:
        if action not in CREDENTIAL_ACTIONS:
            return await deny("action_not_available", "Action not available")
        request_id = f"tag_{uuid4().hex}"
        accepted = await manager._handle_authenticated_credential(
            {
                "managed_id": "", "esphome_node_name": None,
                "source_device_id": presentation.get("source_device_id"),
                **(event_data or {}),
                "credential_reader_id": reader_id,
                "credential_reader_name": reader.get("name"),
            },
            {
                **(action_payload or {}),
                "pending_action_id": request_id, "expires_at": None,
                "authority_guard": lambda: (
                    None if action_tags.same_settings(_current(manager, tag["id"]), tag)
                    else "tag_changed"),
            },
            credential_type=credential_type, user=user, credential=credential,
            requested_action=action, pending_action_id=request_id,
            source=presentation.get("source") or presentation.get("source_type"),
        )
        confirmed = accepted and take_accepted_command(
            manager.hass, request_id, str((event_data or {}).get("managed_id") or ""))
        await manager._send_reader_feedback(
            presentation, result="accepted" if accepted else "rejected",
            reason="action_authorized" if accepted else "action_not_allowed",
            message=tag["name"] if accepted else "Action denied", action=action,
            feedback_profile="success" if accepted else "failure",
        )
        if not confirmed:
            return True
    else:
        manager.storage.mark_credential_identity_used(identity, alias, reader_id)
        await manager.storage.save(emit_event=False)
        await _audit(manager, presentation, None, user=user, identity=identity, alias=alias,
                     credential_type=credential_type)
        await manager._send_reader_feedback(
            presentation, result="accepted", reason="tag_run", message=tag["name"],
            action="tag_run", feedback_profile="success",
        )
    _run(manager, tag, reader, user=user, alarm_action=action, reported=waiting["reported"])
    return True


# ── Run it ─────────────────────────────────────────────────────────────────


def _run(manager, tag, reader, *, user, reported, alarm_action=None) -> None:
    """Start the actions on their own: the reader must not wait for them."""
    hass = manager.hass
    second = action_tag_runner.start(hass, tag, alarm_action)
    binding = reader.get("source_binding") if isinstance(reader.get("source_binding"), dict) else {}

    async def run() -> None:
        try:
            await action_tag_runner.run(
                hass, manager.storage, tag, second=second, user=user, alarm_action=alarm_action,
                place=reader.get("name"),
                history={"source": "credential_reader", "credential_reader_id": reader.get("reader_id")},
                ha_device_id=lambda: (
                    str(binding.get("device_id") or "") or None
                    if reader.get("source_type") == "home_assistant_tag" else None),
                reported_tag_id=reported,
            )
        except Exception:
            _LOGGER.exception("home_alarm: running a tag from a reader failed")

    hass.async_create_task(run())


async def _audit(manager, presentation: dict, reason: str | None, **person) -> None:
    reader = presentation["reader"]
    await manager._audit_identity_scan(
        action="credential_identity_denied" if reason else "credential_identity_seen",
        result="failure" if reason else "success", reason=reason, reader=reader,
        source_type=str(presentation.get("source_type") or "unknown"),
        alias_kind=str(presentation.get("alias_kind") or "external_uid"),
        alias_format=str(presentation.get("alias_format") or "external_uid"),
        masked_value=manager.storage.mask_credential_value(
            presentation.get("value"), presentation.get("normalization") or "raw"),
        source_device_id=presentation.get("source_device_id"), **person,
    )
