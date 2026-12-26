"""Bounded per-phone record of alerts that never reached it.

A row exists only after a delivery ended unconfirmed. It is rebuildable,
never part of a portable backup, and is readable only by the same assigned
person on the same device security epoch.
"""
from __future__ import annotations

import asyncio
from copy import deepcopy
import time

from .mobile_delivery import NotificationDelivery, opaque_key

MAX_ROWS = 24
MAX_DEVICES = 64
RETENTION = 86400
# A clear holds no message text, and a ringing alarm must still be stopped
# when the phone comes back after several days away.
CLEAR_RETENTION = 7 * 86400
MIN_CHECK_IN_SECONDS = 20
CHECK_IN_WRITE_SECONDS = 900
CHECK_IN_RECOVERY_INTERVALS = 2
OVERDUE_INTERVALS = 3
# Android can hold background work for a long time while a phone sits idle.
OVERDUE_MINIMUM_SECONDS = 7200
STORE_KEY = "home_alarm.notification_catchup_v1"
_ROW_FIELDS = frozenset({
    "delivery", "notification", "owner", "event_type", "critical", "incident",
    "replacement", "created_at", "expires_at", "title", "body", "presentation", "privacy",
})
_PRESENTATION_TEXT = ("severity", "behavior", "style")
_PRESENTATION_FLAGS = ("persistent", "insistent", "alarm_sound", "alarm_stream")
_INTENT_FIELDS = ("v", "q", "s", "k", "f", "o")


def _text(value, maximum: int) -> str | None:
    if not isinstance(value, str) or not value:
        return None
    encoded = value.encode("utf-8")
    if len(encoded) <= maximum:
        return value
    return encoded[:maximum - 3].decode("utf-8", errors="ignore") + "..."


def _envelope(item: NotificationDelivery) -> dict:
    data = item.payload.get("data") if isinstance(item.payload, dict) else None
    envelope = data.get("rubise_native_envelope") if isinstance(data, dict) else None
    return envelope if isinstance(envelope, dict) else {}


def is_duress(envelope: dict) -> bool:
    privacy = envelope.get("privacy")
    return (str(envelope.get("event_type") or "").startswith("duress_")
            or (isinstance(privacy, dict) and privacy.get("classification") == "duress"))


def _safe_presentation(value) -> dict | None:
    """How the alert should behave; a discreet alert must stay discreet."""
    if not isinstance(value, dict):
        return None
    safe = {key: value[key] for key in _PRESENTATION_TEXT
            if isinstance(value.get(key), str) and len(value[key]) <= 32}
    safe.update({key: value[key] for key in _PRESENTATION_FLAGS if type(value.get(key)) is bool})
    # Without this the phone cannot apply a setting changed while it was offline.
    intent = value.get("intent")
    if isinstance(intent, dict):
        fields = {key: intent[key] for key in _INTENT_FIELDS if key in intent and (
            intent[key] is None or type(intent[key]) is int
            or (isinstance(intent[key], str) and len(intent[key]) <= 64))}
        if fields.get("v") == 1:
            safe["intent"] = fields
    return safe or None


def _safe_privacy(envelope: dict, duress: bool) -> dict | None:
    """The original lock-screen rule, without its classification or buttons."""
    privacy = envelope.get("privacy")
    if duress or not isinstance(privacy, dict):
        return None
    fields = {key: _text(privacy.get(key), 240) for key in (
        "mode", "effective_mode", "public_title", "public_body")}
    if any(value is None for value in fields.values()):
        return None
    classification = "sensitive" if privacy.get("classification") == "sensitive" else "ordinary"
    return {**fields, "classification": classification, "actions_allowed": False, "media_allowed": False}


def missed_row(item: NotificationDelivery, *, owner: str, previews: bool, now: float) -> dict:
    """Text is kept only where History keeps it; duress details never are."""
    envelope = _envelope(item)
    duress = is_duress(envelope)
    keep_text = previews and not duress
    clear = envelope.get("resolve") is True and envelope.get("event_type") == "incident_resolved"
    return {
        "delivery": item.delivery,
        "notification": item.notification,
        "owner": owner,
        "event_type": "security_alert" if duress else (_text(envelope.get("event_type"), 80) or "notification"),
        "critical": bool(item.critical),
        "incident": item.episode if item.critical else None,
        "replacement": _text(envelope.get("replacement_id"), 160),
        "created_at": _text(envelope.get("created_at"), 64),
        "expires_at": now + (CLEAR_RETENTION if clear else RETENTION),
        "title": _text(envelope.get("title"), 128) if keep_text and not clear else None,
        "body": _text(envelope.get("body"), 512) if keep_text and not clear else None,
        # A duress alert is always shown quietly, so its behavior is not kept.
        "presentation": None if duress or clear else _safe_presentation(envelope.get("presentation")),
        "privacy": _safe_privacy(envelope, duress),
    }


def check_in_overdue(now: float, last: float, interval: int | None) -> bool:
    """A dead phone cannot report itself, so Home Assistant measures the silence."""
    if not interval or not last:
        return False
    return now - last > max(OVERDUE_INTERVALS * interval, OVERDUE_MINIMUM_SECONDS)


def _valid_row(row) -> bool:
    return (isinstance(row, dict) and set(row) - {"recovery"} == _ROW_FIELDS
            and all(isinstance(row[key], str) and row[key] for key in ("delivery", "notification", "owner", "event_type"))
            and type(row["critical"]) is bool
            and type(row["expires_at"]) in (int, float)
            and all(row[key] is None or isinstance(row[key], str)
                    for key in ("incident", "replacement", "created_at", "title", "body"))
            and all(row[key] is None or isinstance(row[key], dict) for key in ("presentation", "privacy")))


def _valid_recovery(value) -> bool:
    return (isinstance(value, dict) and set(value) == {"authority", "epoch", "revision"}
            and isinstance(value["authority"], str) and 0 < len(value["authority"]) <= 64
            and type(value["epoch"]) is int and value["epoch"] >= 0
            and type(value["revision"]) is int and value["revision"] >= 1)


class MissedAlertStore:
    def __init__(self, data, save, clock=time.time):
        self.save, self.clock = save, clock
        self.lock = asyncio.Lock()
        self.data = self._clean(data)
        # Check-ins update memory; disk follows at most every CHECK_IN_WRITE_SECONDS.
        self.seen: dict[str, float] = {
            key: row["last_check_in_at"] for key, row in self.data["devices"].items()
            if row.get("last_check_in_at")
        }
        self.requests: dict[str, float] = {}
        # Give phones a clean startup window before raising a repair notice.
        self.started_at = clock()

    @staticmethod
    def _clean(data) -> dict:
        """This store is rebuildable, so damage costs rows rather than delivery."""
        devices = data.get("devices") if isinstance(data, dict) and data.get("version") == 1 else None
        clean = {}
        for key, device in (devices.items() if isinstance(devices, dict) else ()):
            if not isinstance(key, str) or not isinstance(device, dict) or len(clean) >= MAX_DEVICES:
                continue
            rows = device.get("rows")
            last = device.get("last_check_in_at", 0)
            interval = device.get("interval_seconds")
            kept = []
            for row in rows if isinstance(rows, list) else ():
                if _valid_row(row):
                    clean_row = dict(row)
                    clean_row["privacy"] = _safe_privacy(clean_row, is_duress(clean_row))
                    if not _valid_recovery(clean_row.get("recovery")):
                        clean_row.pop("recovery", None)
                    kept.append(clean_row)
            clean[key] = {
                "interval_seconds": interval if type(interval) is int and 30 <= interval <= 3600 else None,
                "rows": kept[-MAX_ROWS:],
                "last_check_in_at": last if type(last) in (int, float) and last >= 0 else 0,
            }
        return {"version": 1, "devices": clean}

    @classmethod
    async def create(cls, hass):
        from homeassistant.helpers.storage import Store
        store = Store(hass, 1, STORE_KEY)
        return cls(await store.async_load(), store.async_save)

    async def add(self, item: NotificationDelivery, *, owner: str, previews: bool,
                  allow_recovery: bool = False) -> None:
        async with self.lock:
            now = self.clock()
            key = opaque_key(item.profile, item.device)
            updated = deepcopy(self.data)
            if key not in updated["devices"] and len(updated["devices"]) >= MAX_DEVICES:
                return
            device = updated["devices"].setdefault(
                key, {"rows": [], "last_check_in_at": 0, "interval_seconds": None})
            rows = [row for row in device["rows"] if row["expires_at"] > now]
            if any(row["delivery"] == item.delivery for row in rows):
                return
            missed = missed_row(item, owner=owner, previews=previews, now=now)
            recovery = {"authority": item.authority, "epoch": item.policy_epoch, "revision": item.revision}
            if allow_recovery and _valid_recovery(recovery):
                missed["recovery"] = recovery
            rows.append(missed)
            while len(rows) > MAX_ROWS:
                # Routine alerts give way first, so a burst cannot erase an alarm.
                victim = next((row for row in rows if not row["critical"]
                               and row["event_type"] != "incident_resolved"), rows[0])
                rows.remove(victim)
            device["rows"] = rows
            await self.save(updated)
            self.data = updated

    def rows(self, profile: str, device: str, owner: str) -> list[dict]:
        now = self.clock()
        stored = self.data["devices"].get(opaque_key(profile, device), {}).get("rows", [])
        return [deepcopy(row) for row in stored if row["owner"] == owner and row["expires_at"] > now]

    def contains(self, profile: str, device: str, owner: str, delivery: str) -> bool:
        now = self.clock()
        stored = self.data["devices"].get(opaque_key(profile, device), {}).get("rows", [])
        return any(row["owner"] == owner and row["delivery"] == delivery and row["expires_at"] > now
                   for row in stored)

    async def remove(self, profile: str, device: str, deliveries) -> None:
        wanted = set(deliveries)
        if not wanted:
            return
        async with self.lock:
            key = opaque_key(profile, device)
            row = self.data["devices"].get(key)
            if row is None or not any(item["delivery"] in wanted for item in row["rows"]):
                return
            updated = deepcopy(self.data)
            updated["devices"][key]["rows"] = [
                item for item in row["rows"] if item["delivery"] not in wanted]
            await self.save(updated)
            self.data = updated

    async def prune(self, owners: dict[str, str]) -> None:
        """Delete expired text and anything a phone's current owner may not read."""
        async with self.lock:
            now = self.clock()
            devices = {}
            for key, device in self.data["devices"].items():
                owner = owners.get(key)
                if owner is not None:
                    devices[key] = {**device, "rows": [
                        row for row in device["rows"]
                        if row["expires_at"] > now and row["owner"] == owner]}
            if devices == self.data["devices"]:
                return
            updated = {"version": 1, "devices": devices}
            await self.save(updated)
            self.data = updated
            self.seen = {key: value for key, value in self.seen.items() if key in devices}

    def retry_after(self, profile: str, device: str) -> int:
        """Seconds until this phone may check in again; records an allowed request."""
        key, now = opaque_key(profile, device), self.clock()
        wait = self.requests.get(key, 0) + MIN_CHECK_IN_SECONDS - now
        if wait > 0:
            return max(1, int(wait + 0.999))
        if key not in self.requests and len(self.requests) >= MAX_DEVICES:
            self.requests = {k: v for k, v in self.requests.items()
                             if v + MIN_CHECK_IN_SECONDS > now}
            if len(self.requests) >= MAX_DEVICES:
                return MIN_CHECK_IN_SECONDS
        self.requests[key] = now
        return 0

    def last_check_in(self, profile: str, device: str) -> float:
        return self.seen.get(opaque_key(profile, device), 0)

    def recovery_check_in(self, profile: str, device: str) -> float | None:
        """Identify the missed check-in window eligible for a recovery push."""
        key = opaque_key(profile, device)
        last = self.seen.get(key)
        interval = self.data["devices"].get(key, {}).get("interval_seconds")
        now = self.clock()
        # Let a new request finish. A failed request must not restart the check-in clock.
        if now < self.requests.get(key, 0) + MIN_CHECK_IN_SECONDS:
            return None
        if last and interval and now >= last + CHECK_IN_RECOVERY_INTERVALS * interval:
            return last
        return None

    def is_overdue(self, profile: str, device: str) -> bool:
        key = opaque_key(profile, device)
        row = self.data["devices"].get(key)
        last = self.seen.get(key, 0)
        if row is None or not last:
            return False
        return check_in_overdue(self.clock(), max(last, self.started_at), row.get("interval_seconds"))

    async def checked_in(self, profile: str, device: str, interval_seconds: int | None = None) -> None:
        """An empty check-in normally writes nothing."""
        key, now = opaque_key(profile, device), self.clock()
        self.seen[key] = now
        async with self.lock:
            row = self.data["devices"].get(key)
            interval = interval_seconds if interval_seconds is not None else (row or {}).get("interval_seconds")
            if (row is not None and row.get("interval_seconds") == interval
                    and now - row["last_check_in_at"] < CHECK_IN_WRITE_SECONDS):
                return
            if row is None and len(self.data["devices"]) >= MAX_DEVICES:
                return
            updated = deepcopy(self.data)
            target = updated["devices"].setdefault(key, {"rows": [], "last_check_in_at": 0})
            target.update(last_check_in_at=now, interval_seconds=interval)
            await self.save(updated)
            self.data = updated
