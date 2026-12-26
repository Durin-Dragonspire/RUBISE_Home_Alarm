"""Acceptance of the safety notice and disclaimer (DISCLAIMER.md).

Setting up the integration asks the administrator to accept it, and the
config entry keeps the version and time accepted. An installation set up
before that step gets one Repairs issue until someone accepts. Acceptance is
asked once: a later version of the notice applies from publication without
asking again. An unaccepted notice never limits the alarm.
"""

from __future__ import annotations

from datetime import datetime, timezone

from homeassistant.helpers import issue_registry as ir

from .const import DOMAIN

DISCLAIMER_VERSION = "1.0"
DISCLAIMER_URL = "https://github.com/Durin-Dragonspire/RUBISE_Home_Alarm/blob/main/DISCLAIMER.md"
ISSUE_ID = "safety_disclaimer_acceptance"
VERSION_KEY = "disclaimer_version"
ACCEPTED_AT_KEY = "disclaimer_accepted_at"


def acceptance_record(now: datetime | None = None) -> dict[str, str]:
    """The entry data that records acceptance of the current notice."""
    moment = (now or datetime.now(timezone.utc)).astimezone(timezone.utc)
    return {VERSION_KEY: DISCLAIMER_VERSION, ACCEPTED_AT_KEY: moment.isoformat(timespec="seconds")}


def accepted(entry) -> dict[str, str] | None:
    """The version and time this installation accepted, or None if it never did."""
    data = getattr(entry, "data", None) or {}
    version, accepted_at = data.get(VERSION_KEY), data.get(ACCEPTED_AT_KEY)
    if isinstance(version, str) and version and isinstance(accepted_at, str) and accepted_at:
        return {"version": version, "accepted_at": accepted_at}
    return None


def status(entry) -> dict:
    """What the admin panel shows about the notice."""
    record = accepted(entry) if entry is not None else None
    return {
        "current_version": DISCLAIMER_VERSION,
        "url": DISCLAIMER_URL,
        "accepted": record is not None,
        "accepted_version": record["version"] if record else None,
        "accepted_at": record["accepted_at"] if record else None,
    }


def refresh_issue(hass, entry) -> None:
    """Raise the Repairs issue only for an installation that never accepted."""
    if accepted(entry) is not None:
        ir.async_delete_issue(hass, DOMAIN, ISSUE_ID)
        return
    ir.async_create_issue(
        hass,
        DOMAIN,
        ISSUE_ID,
        is_fixable=True,
        is_persistent=False,
        severity=ir.IssueSeverity.WARNING,
        translation_key=ISSUE_ID,
        translation_placeholders={"url": DISCLAIMER_URL},
    )


def record_acceptance(hass, entry, now: datetime | None = None) -> None:
    """Store acceptance on the config entry and clear the Repairs issue."""
    data = dict(getattr(entry, "data", None) or {})
    data.update(acceptance_record(now))
    hass.config_entries.async_update_entry(entry, data=data)
    ir.async_delete_issue(hass, DOMAIN, ISSUE_ID)
