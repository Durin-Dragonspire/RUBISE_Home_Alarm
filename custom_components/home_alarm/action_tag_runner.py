"""Runs an action tag's actions, wherever it was scanned.

The app (``mobile_tags``) and the readers on the wall (``action_tag_readers``)
decide who may run a tag. What happens then is the same for both, so it lives
here: which set of actions is next, the history, the alert and the event.
"""

from __future__ import annotations

import logging
import time
from collections import OrderedDict

from . import action_tags
from .action_tag_links import home_assistant_has_tag
from .const import DOMAIN
from .tag_memory import remember_reported_scan

_LOGGER = logging.getLogger(__name__)

MAX_TRACKED_TAGS = 256
_KEY = "action_tag_runs"


def _runs(hass) -> OrderedDict:
    return hass.data.setdefault(DOMAIN, {}).setdefault(_KEY, OrderedDict())


def scanned_again(hass, tag: dict) -> bool:
    """Whether the tag ran so recently that this is the same scan."""
    last = _runs(hass).get(tag["id"])
    return last is not None and time.monotonic() - last["at"] < tag["cooldown_seconds"]


def second_is_next(hass, tag: dict, alarm_action: str | None = None) -> bool:
    """Whether the tag's other actions are the ones to run now."""
    # A scan can come while the last one is still running, before its result
    # is stored.
    running = _runs(hass).get(tag["id"]) or {}
    return action_tags.uses_second_actions(tag, alarm_action, running.get("turn"))


def start(hass, tag: dict, alarm_action: str | None = None) -> bool:
    """Take this tag's turn. Call it right before its actions run."""
    second = second_is_next(hass, tag, alarm_action)
    runs = _runs(hass)
    runs[tag["id"]] = {
        "at": time.monotonic(),
        "turn": (2 if second else 1) if tag["second_actions"] else None,
    }
    runs.move_to_end(tag["id"])
    while len(runs) > MAX_TRACKED_TAGS:
        runs.popitem(last=False)
    return second


def step_name(hass, action: dict) -> str:
    entity_id = str(action.get("entity_id") or action.get("event_type") or "")
    states = getattr(hass, "states", None)
    state = states.get(entity_id) if hasattr(states, "get") else None
    name = (getattr(state, "attributes", None) or {}).get("friendly_name")
    return str(name or entity_id)[:120]


async def log_scan(
    storage, tag: dict, *, user: dict | None, place: str | None, source: str,
    reader_id: str | None = None, reason: str | None = None, ok: bool = True,
) -> None:
    """Add the scan to the credential activity, next to the personal tags."""
    # A duress PIN must look like any other here.
    person = None if user is None or user.get("_sos") else user
    try:
        await storage.log_credential_audit(
            "credential_identity_denied" if reason else "tag_run",
            result="success" if ok and not reason else "failure",
            extra={
                "credential_type": "action_tag",
                "credential_id": tag["id"], "credential_label": tag["name"],
                "reader_id": reader_id, "reader_name": place, "source_type": source,
                "user_id": (person or {}).get("id"), "user_name": (person or {}).get("name"),
                "reason": reason,
            },
        )
    except Exception:  # noqa: BLE001 - the scan itself is already answered
        _LOGGER.exception("home_alarm: tag activity persistence failed")


async def report_scan(hass, tag_id: str, device_id: str | None, ha_user_id: str | None = None) -> None:
    """Tell Home Assistant about the scan, so that its automations run."""
    from homeassistant.components.tag import async_scan_tag
    from homeassistant.core import Context

    context = Context(user_id=ha_user_id)
    # RUBISE listens for scans too and must not take this one for a reader.
    remember_reported_scan(hass, context)
    await async_scan_tag(hass, tag_id, device_id, context)


async def run(
    hass, storage, tag: dict, *, second: bool, user: dict | None, alarm_action: str | None,
    place: str | None, history: dict, ha_device_id=None, ha_user_id: str | None = None,
    reported_tag_id: str | None = None,
) -> dict:
    """Run the actions ``start`` chose, and say how each went.

    ``user`` is None when the tag is open to anyone. ``reported_tag_id`` is the
    scan Home Assistant itself told us about, which it already knows.
    """
    engine = hass.data.get(DOMAIN, {}).get("recipe_engine")
    actions = tag["second_actions"] if second else tag["actions"]
    failed: list[dict] = []
    done = 0
    if actions:
        outcome = await engine.execute_recipe_actions(
            actions, context={"reason": "action_tag", "tag_id": tag["id"]})
        for action, item in zip(actions, outcome.get("results") or []):
            if item.get("ok"):
                done += 1
            else:
                failed.append({
                    "name": step_name(hass, action),
                    "error": str(item.get("error") or "action_failed")[:80],
                })
    link = tag["link"] or {}
    linked = link.get("type") == "home_assistant"
    tag_id = (
        link["value"] if linked
        else action_tags.home_assistant_tag_id(tag["id"]) if tag["start_home_assistant"]
        else None
    )
    if tag_id is not None and tag_id != reported_tag_id:
        # Home Assistant creates a tag for any ID it doesn't know. That is how
        # RUBISE's own get there when no panel has added them, but one that
        # somebody deleted in Home Assistant must not come back.
        known = not linked or home_assistant_has_tag(hass, tag_id)
        if known:
            try:
                await report_scan(hass, tag_id, ha_device_id() if ha_device_id else None, ha_user_id)
            except Exception:  # noqa: BLE001 - said in the answer, the steps did run
                _LOGGER.warning("home_alarm: Home Assistant did not take a tag scan", exc_info=True)
                known = False
        if not known:
            failed.append({"name": "Home Assistant", "error": "tag_not_in_home_assistant"})
    # A duress PIN must look like any other here.
    person = None if user is None or user.get("_sos") else user
    # When nothing worked, the next scan tries the same actions again.
    turn = 2 if second else 1
    if actions and not done:
        turn = 1 if second else 2 if tag["second_actions"] else 1
    summary = {
        "ok": not failed, "alarm_action": alarm_action, "succeeded": done, "failed": len(failed),
        "user_name": (person or {}).get("name"), "device_name": place,
    }
    if tag["second_actions"]:
        summary["turn"] = turn
        if tag["id"] in _runs(hass):
            _runs(hass)[tag["id"]]["turn"] = turn
    if failed:
        summary["error"] = failed[0]["error"]
    try:
        await storage.log_user_activity(
            person, "tag_run", "failure" if failed else "success", details=tag["name"],
            extra={"tag_kind": "action", "tag_id": tag["id"], "device_name": place, **history},
        )
    except Exception:  # noqa: BLE001 - the tag has already run
        _LOGGER.exception("home_alarm: tag history persistence failed")
    await log_scan(
        storage, tag, user=person, place=place, ok=not failed,
        source=str(history.get("source") or ""), reader_id=history.get("credential_reader_id"),
    )
    try:
        await engine.async_record_action_tag_result(tag["id"], summary)
    except Exception:  # noqa: BLE001 - the tag has already run
        _LOGGER.exception("home_alarm: tag result persistence failed")
    hass.bus.async_fire("home_alarm_tag_run", {
        "tag_id": tag["id"], "name": tag["name"], "ok": not failed,
        "alarm_action": alarm_action, "user_id": (person or {}).get("id"),
        "user_name": (person or {}).get("name"), "device_name": place,
    })
    if tag["notify_admins"]:
        _tell_administrators(hass, tag, person, place)
    return {"done": done, "failed": failed}


def _tell_administrators(hass, tag: dict, person: dict | None, place: str | None) -> None:
    """Send the alert on its own: whoever scanned doesn't wait for it."""
    manager = hass.data.get(DOMAIN, {}).get("notification_manager")
    notify = getattr(manager, "async_send_tag_used_notice", None)
    if not callable(notify):
        return

    async def send() -> None:
        try:
            await notify(tag["name"], (person or {}).get("name"), place)
        except Exception:  # noqa: BLE001 - the tag has already run
            _LOGGER.exception("home_alarm: tag alert failed")

    hass.async_create_task(send())
