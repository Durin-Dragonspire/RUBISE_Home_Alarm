"""What RUBISE remembers for a moment about scanned tags.

* Which arm and disarm commands the alarm has just accepted. A tag's steps may
  follow only such a command, once, and soon after it.
* Which scans RUBISE itself reported to Home Assistant, so that it doesn't
  take them for a scan at a reader.

Kept in memory only: after a restart nothing is waiting any more.
"""

from __future__ import annotations

import time
from collections import OrderedDict, deque

from .const import DOMAIN

ACCEPTED_COMMAND_SECONDS = 60
MAX_ACCEPTED_COMMANDS = 64
MAX_REPORTED_SCANS = 64
_KEY = "accepted_alarm_commands"
_REPORTED_SCANS_KEY = "reported_tag_scans"
_ACTIONS = frozenset({
    "arm_home", "arm_away", "arm_night", "arm_vacation", "arm_custom_bypass", "disarm",
})


def remember_accepted_command(hass, source_context: dict | None, action: str, user: dict | None) -> None:
    """Note an accepted arm or disarm, with the person it was accepted from."""
    context = source_context or {}
    request_id = str(context.get("request_id") or context.get("pending_action_id") or "")
    if not request_id or action not in _ACTIONS:
        return
    accepted = hass.data.setdefault(DOMAIN, {}).setdefault(_KEY, OrderedDict())
    accepted[request_id] = {
        "action": action, "user": user, "at": time.monotonic(),
        "device_id": str(context.get("managed_device_id") or ""),
    }
    while len(accepted) > MAX_ACCEPTED_COMMANDS:
        accepted.popitem(last=False)


def take_accepted_command(hass, request_id: str, device_id: str) -> dict | None:
    """Return and use up the accepted command with this ID, if it is recent."""
    accepted = hass.data.get(DOMAIN, {}).get(_KEY) or {}
    found = accepted.get(str(request_id or ""))
    if (
        not found
        or found["device_id"] not in ("", device_id)
        or time.monotonic() - found["at"] > ACCEPTED_COMMAND_SECONDS
    ):
        return None
    return accepted.pop(str(request_id))


def is_reported_tag_scan(hass, context) -> bool:
    """Return whether RUBISE itself reported this scan to Home Assistant."""
    context_id = getattr(context, "id", None)
    reported = hass.data.get(DOMAIN, {}).get(_REPORTED_SCANS_KEY)
    return bool(context_id and reported and context_id in reported)


def remember_reported_scan(hass, context) -> None:
    hass.data.setdefault(DOMAIN, {}).setdefault(
        _REPORTED_SCANS_KEY, deque(maxlen=MAX_REPORTED_SCANS)
    ).append(context.id)
