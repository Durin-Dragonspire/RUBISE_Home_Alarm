"""Absent household members.

A RUBISE user can be marked Absent until a date and time, or until someone
ends it. While absent:

- their phones and notification targets receive no alarm-system
  notifications, except SOS and duress, which still reach them;
- phone departure ignores them: their own rules are paused, and they neither
  block the household check nor get asked for a location.

Their phones keep the live alarm state and their PIN keeps working. Nothing
else is changed while a person is absent, so ending the absence restores
everything by itself. Every check reads the stored end time, so the answer
never depends on the timer having run.

Household safeguard (on unless an administrator turns it off): while every
household member is marked Absent, Absent is on hold and nobody counts as
absent, so an empty house never goes unwatched because of it. The household
is everyone enabled, with access now, who owns a phone or notification target;
with no owned targets at all, every such user. The stored absences are kept
and work again as soon as one of them ends.

An alarm, entry delay or critical Sensor Alert whose only remaining recipients
are absent still goes to them while the safeguard is on (``absence_covers``).

A person who is switched off, or outside their temporary access window, gets
nothing at all on any app (``no_access_target_codes``).
"""

from __future__ import annotations

import logging
from datetime import datetime, timezone
from typing import Any, Iterable, Mapping

try:
    from .notification_targets import replaced_companion_id
except ImportError:  # loaded on its own (tests, scripts)
    from notification_targets import replaced_companion_id

_LOGGER = logging.getLogger(__name__)

ABSENCE_KEY = "absence"
POLICY_KEY = "absence_policy"
ABSENCE_EVENT = "home_alarm_user_absence_changed"
ABSENCE_STARTED_NOTICE = "user_absence_started"
ABSENCE_ENDED_NOTICE = "user_absence_ended"

# Notification events that still reach an absent person.
SOS_DELIVERY_EVENTS = frozenset({
    "sos_triggered", "sos_escalation", "duress_escalation",
    ABSENCE_STARTED_NOTICE, ABSENCE_ENDED_NOTICE,
})


def _utcnow() -> datetime:
    return datetime.now(timezone.utc)


def parse_absence_time(value: Any) -> datetime | None:
    """An aware UTC datetime from an ISO string, or None."""
    if isinstance(value, datetime):
        parsed = value
    elif isinstance(value, str) and value.strip():
        try:
            parsed = datetime.fromisoformat(value.strip().replace("Z", "+00:00"))
        except ValueError:
            return None
    else:
        return None
    if parsed.tzinfo is None:
        parsed = parsed.replace(tzinfo=timezone.utc)
    return parsed.astimezone(timezone.utc)


def _users(storage) -> list[dict]:
    data = getattr(storage, "data", None)
    users = data.get("users") if isinstance(data, Mapping) else None
    return [user for user in users or () if isinstance(user, dict)]


def user_absence(user: Mapping | None, now: datetime | None = None) -> dict | None:
    """The user's active absence record, or None when not absent now."""
    if not isinstance(user, Mapping):
        return None
    record = user.get(ABSENCE_KEY)
    if not isinstance(record, Mapping):
        return None
    until = parse_absence_time(record.get("until"))
    if record.get("until") not in (None, "") and until is None:
        return None  # Malformed end time: treat as not absent (fail open to alerts).
    if until is not None and until <= (now or _utcnow()):
        return None
    return dict(record)


def recorded_absent_user_ids(storage, now: datetime | None = None) -> frozenset[str]:
    """Everyone marked Absent now, whether or not the safeguard holds it."""
    moment = now or _utcnow()
    return frozenset(
        str(user.get("id"))
        for user in _users(storage)
        if user.get("id") and user_absence(user, moment) is not None
    )


def _data(storage) -> Mapping:
    data = getattr(storage, "data", None)
    return data if isinstance(data, Mapping) else {}


def household_safeguard_enabled(storage) -> bool:
    """On unless an administrator turned it off."""
    policy = _data(storage).get(POLICY_KEY)
    return not (isinstance(policy, Mapping) and policy.get("household_safeguard") is False)


def user_no_access_code(user: Mapping | None, now: datetime | None = None) -> str:
    """Why this person may not use RUBISE now, or "" when they may."""
    if not isinstance(user, Mapping) or user.get("enabled", True) is False:
        return "user_disabled"
    window = user.get("temporary_access")
    if not isinstance(window, Mapping) or window.get("enabled") is not True:
        return ""
    moment = now or _utcnow()
    starts, ends = parse_absence_time(window.get("starts_at")), parse_absence_time(window.get("ends_at"))
    if ends is None or moment >= ends or (starts is not None and moment < starts):
        return "user_access_ended"
    return ""


def household_member_ids(storage, now: datetime | None = None) -> frozenset[str]:
    """The people RUBISE can alert: users with access now who own a phone or target.

    With no owned targets at all, every user with access counts.
    """
    moment = now or _utcnow()
    enabled = {
        str(user.get("id")) for user in _users(storage)
        if user.get("id") and not user_no_access_code(user, moment)
    }
    data = _data(storage)
    owners: set[str] = set()
    notifications = data.get("notifications") if isinstance(data.get("notifications"), Mapping) else {}
    targets = notifications.get("devices") if isinstance(notifications.get("devices"), Mapping) else {}
    for device in targets.values():
        if isinstance(device, Mapping) and device.get("enabled", True) is not False:
            owner = target_owner(device)
            if owner:
                owners.add(owner)
    mobile = data.get("mobile_app") if isinstance(data.get("mobile_app"), Mapping) else {}
    phones = mobile.get("devices") if isinstance(mobile.get("devices"), Mapping) else {}
    for record in phones.values():
        if (isinstance(record, Mapping) and record.get("assigned_user_id")
                and record.get("status", "active") not in ("revoked", "disabled", "signed_out")):
            owners.add(str(record.get("assigned_user_id")))
    members = enabled & owners
    return frozenset(members or enabled)


def household_absent(storage, now: datetime | None = None, *, extra_absent: Iterable[str] = (),
                     present: Iterable[str] = ()) -> bool:
    """True when every household member is (or would be) marked Absent."""
    marked = (set(recorded_absent_user_ids(storage, now)) | {str(item) for item in extra_absent}) - {
        str(item) for item in present}
    members = household_member_ids(storage, now)
    return bool(members) and members <= marked


def absence_on_hold(storage, now: datetime | None = None, **change) -> bool:
    """True while the safeguard holds Absent because the whole household is."""
    return household_safeguard_enabled(storage) and household_absent(storage, now, **change)


def alarm_alerts_uncovered(storage, now: datetime | None = None, **change) -> bool:
    """True when nobody in the household would be told the alarm went off."""
    return not household_safeguard_enabled(storage) and household_absent(storage, now, **change)


def absent_user_ids(storage, now: datetime | None = None) -> frozenset[str]:
    """Everyone whose absence is in effect now: empty while it is on hold."""
    marked = recorded_absent_user_ids(storage, now)
    if marked and absence_on_hold(storage, now):
        return frozenset()
    return marked


def absence_policy_payload(storage, now: datetime | None = None) -> dict:
    """The safeguard setting and what it means right now, for panel and app."""
    return {
        "household_safeguard": household_safeguard_enabled(storage),
        "household_member_ids": sorted(household_member_ids(storage, now)),
        "on_hold": absence_on_hold(storage, now),
        "alarm_alerts_uncovered": alarm_alerts_uncovered(storage, now),
        "security_alerts_uncovered": security_alerts_uncovered(storage, now),
    }


def absent_user_names(storage, now: datetime | None = None) -> list[str]:
    """Names of everyone whose absence is in effect, for automations."""
    absent = absent_user_ids(storage, now)
    return [
        str(user.get("name") or user.get("id"))
        for user in _users(storage)
        if str(user.get("id")) in absent
    ]


def is_user_absent(storage, user_id: str | None, now: datetime | None = None) -> bool:
    return bool(user_id) and str(user_id) in absent_user_ids(storage, now)


def target_owner(device: Mapping | None) -> str | None:
    """The RUBISE user a notification target belongs to, if any."""
    if not isinstance(device, Mapping):
        return None
    security = device.get("companion_security")
    owner = security.get("assigned_user_id") if isinstance(security, Mapping) else None
    owner = owner or device.get("rubise_assigned_user_id")
    return str(owner) if owner else None


def is_sos_delivery(event_type: str | None, context: Mapping | None = None) -> bool:
    """Whether this notification must still reach an absent person."""
    event = str(event_type or "")
    if event in SOS_DELIVERY_EVENTS or event.startswith(("sos_action_", "duress_")):
        return True
    ctx = context if isinstance(context, Mapping) else {}
    if ctx.get("source") == "sos_safe_test":
        return True
    return event.startswith("sos_")


def absent_target_ids(storage, devices: Mapping | None, now: datetime | None = None) -> frozenset[str]:
    """Notification targets of someone who is absent now."""
    return _targets_of(devices, absent_user_ids(storage, now))


def _targets_of(devices: Mapping | None, user_ids: Iterable[str]) -> frozenset[str]:
    """These people's targets, with the unassigned Companion copy on their phones."""
    if not user_ids or not isinstance(devices, Mapping):
        return frozenset()
    found = {str(target_id) for target_id, device in devices.items() if target_owner(device) in user_ids}
    for target_id in tuple(found):
        companion_id = replaced_companion_id(devices, target_id)
        if companion_id and target_owner(devices.get(companion_id)) is None:
            found.add(companion_id)
    return frozenset(found)


def no_access_target_codes(storage, devices: Mapping | None, now: datetime | None = None) -> dict[str, str]:
    """{target id: reason} for targets of people who may not use RUBISE now."""
    moment = now or _utcnow()
    people: dict[str, set[str]] = {}
    for user in _users(storage):
        code = user_no_access_code(user, moment)
        if code and user.get("id"):
            people.setdefault(code, set()).add(str(user["id"]))
    return {target_id: code for code, ids in people.items() for target_id in _targets_of(devices, ids)}


def _incident_id(context: Mapping | None) -> str:
    ctx = context if isinstance(context, Mapping) else {}
    return str(ctx.get("alarm_incident_id") or ctx.get("incident_id") or "")


def remember_absence_cover(storage, context: Mapping | None, target_ids: Iterable[str]) -> None:
    """Keep telling these absent people about this alarm until it ends."""
    incident = _incident_id(context)
    notifications = _data(storage).get("notifications")
    if not incident or not isinstance(notifications, dict):
        return
    runtime = notifications.setdefault("runtime", {})
    if not isinstance(runtime, dict):
        return
    kept = covered_target_ids(storage, incident)
    runtime["absence_cover"] = {
        "incident_id": incident, "target_ids": sorted(kept | {str(item) for item in target_ids}),
    }


def covered_target_ids(storage, incident_id: str | None) -> frozenset[str]:
    """Absent people's targets that this alarm was sent to because nobody else was left."""
    notifications = _data(storage).get("notifications")
    runtime = notifications.get("runtime") if isinstance(notifications, Mapping) else None
    record = runtime.get("absence_cover") if isinstance(runtime, Mapping) else None
    if not incident_id or not isinstance(record, Mapping) or record.get("incident_id") != incident_id:
        return frozenset()
    return frozenset(str(item) for item in record.get("target_ids") or ())


def absence_skipped_target_ids(storage, devices: Mapping | None, event_type: str,
                               context: Mapping | None) -> frozenset[str]:
    """Targets this notification must skip because their person is absent."""
    if is_sos_delivery(event_type, context):
        return frozenset()
    absent = absent_target_ids(storage, devices)
    return absent - covered_target_ids(storage, _incident_id(context)) if absent else absent


def absent_mobile_device_ids(storage, now: datetime | None = None) -> frozenset[str]:
    """RUBISE app phone records assigned to someone who is absent now."""
    absent = absent_user_ids(storage, now)
    if not absent:
        return frozenset()
    devices = ((getattr(storage, "data", {}) or {}).get("mobile_app") or {}).get("devices") or {}
    return frozenset(
        str(device_id)
        for device_id, record in devices.items()
        if isinstance(record, Mapping) and str(record.get("assigned_user_id") or "") in absent
    )


def _person_trackers(state) -> set[str]:
    attributes = getattr(state, "attributes", None) or {}
    trackers = attributes.get("device_trackers") or []
    if isinstance(trackers, str):
        trackers = [trackers]
    result = {str(item) for item in trackers if isinstance(item, str)}
    source = attributes.get("source")
    if isinstance(source, str):
        result.add(source)
    return result


def absent_entities(hass, storage, now: datetime | None = None) -> frozenset[str]:
    """HA presence entities that belong to someone who is absent now.

    Their personal RUBISE phones' trackers, every person.* that lists one of
    those trackers, and every person.* whose Home Assistant user is linked to
    the absent RUBISE user.
    """
    absent = absent_user_ids(storage, now)
    if not absent:
        return frozenset()
    domain_data = (getattr(hass, "data", {}) or {}).get("home_alarm", {}) or {}
    entities: set[str] = set()
    protocol = domain_data.get("mobile_protocol_manager")
    devices = ((getattr(storage, "data", {}) or {}).get("mobile_app") or {}).get("devices") or {}
    for record in devices.values():
        if not isinstance(record, Mapping) or str(record.get("assigned_user_id") or "") not in absent:
            continue
        if record.get("usage_profile") not in (None, "personal"):
            continue
        tracker = None
        resolver = getattr(protocol, "_dedicated_mobile_tracker", None)
        if callable(resolver):
            try:
                tracker = resolver(record, domain_data)
            except Exception:  # noqa: BLE001 - an unresolved phone just adds nothing
                tracker = None
        if tracker:
            entities.add(tracker)
    linked_ha_users: set[str] = set()
    profile_auth = domain_data.get("profile_auth")
    for user_id in absent:
        try:
            status = profile_auth.admin_profile_status(user_id) if profile_auth else {}
        except Exception:  # noqa: BLE001 - an unknown user has no links
            status = {}
        linked_ha_users.update(str(item) for item in status.get("linked_ha_user_ids") or ())
    states = getattr(hass, "states", None)
    persons = states.async_all("person") if states is not None and hasattr(states, "async_all") else []
    for person in persons:
        attributes = getattr(person, "attributes", None) or {}
        trackers = _person_trackers(person)
        if trackers & entities or str(attributes.get("user_id") or "") in linked_ha_users:
            entities.add(person.entity_id)
            entities.update(trackers)
    return frozenset(entities)


def describe_absences(storage, now: datetime | None = None) -> list[dict]:
    """Each user with their absence, for the panel and the app."""
    moment = now or _utcnow()
    rows = []
    for user in _users(storage):
        record = user_absence(user, moment)
        rows.append({
            "user_id": str(user.get("id") or ""),
            "name": str(user.get("name") or user.get("id") or ""),
            "role": user.get("role"),
            "absent": record is not None,
            "since": record.get("since") if record else None,
            "until": record.get("until") if record else None,
        })
    return rows


def security_alerts_uncovered(storage, now: datetime | None = None, *, extra_absent: Iterable[str] = (),
                              present: Iterable[str] = ()) -> bool:
    """True when every enabled admin would be absent (security alerts go unseen).

    Never while Absent is on hold, because then everyone gets alerts.
    """
    if absence_on_hold(storage, now, extra_absent=extra_absent, present=present):
        return False
    absent = (set(recorded_absent_user_ids(storage, now)) | {str(item) for item in extra_absent}) - {
        str(item) for item in present}
    admins = [
        user for user in _users(storage)
        if user.get("role") == "admin" and not user_no_access_code(user, now)
    ]
    return bool(admins) and all(str(user.get("id")) in absent for user in admins)


class AbsenceError(ValueError):
    """A refused absence change; the message is a stable code."""


class AbsenceManager:
    """Starts and ends absences, and ends them on time, also after a restart."""

    def __init__(self, hass, storage, *, clock=_utcnow):
        self.hass = hass
        self.storage = storage
        self.clock = clock
        self._unsub = None

    async def async_setup(self) -> None:
        await self._expire_overdue()
        self._schedule()

    async def async_unload(self) -> None:
        if self._unsub is not None:
            self._unsub()
            self._unsub = None

    def _user(self, user_id: str) -> dict:
        for user in _users(self.storage):
            if str(user.get("id")) == str(user_id):
                return user
        raise AbsenceError("user_not_found")

    def _find(self, user_id: str | None) -> dict | None:
        try:
            return self._user(str(user_id)) if user_id else None
        except AbsenceError:
            return None

    async def async_start(self, user_id: str, until: str | datetime | None, *, set_by: str | None = None,
                          source: str = "panel") -> dict:
        user = self._user(user_id)
        now = self.clock()
        end = None
        if until not in (None, ""):
            end = parse_absence_time(until)
            if end is None:
                raise AbsenceError("absence_until_invalid")
            if end <= now:
                raise AbsenceError("absence_until_past")
        record = {
            "since": (user_absence(user, now) or {}).get("since") or now.isoformat(timespec="seconds"),
            "until": end.isoformat(timespec="seconds") if end else None,
            "set_by": set_by,
        }
        was_absent = user_absence(user, now) is not None
        user[ABSENCE_KEY] = record
        await self._save("user_absence_started")
        self._schedule()
        reason = "changed" if was_absent else "started"
        on_hold = absence_on_hold(self.storage, now)
        await self._log(set_by, "user_absence_changed" if was_absent else "user_absence_set", user,
                        until=record["until"], source=source, on_hold=on_hold)
        await self._announce(user, reason, record, notice=not on_hold)
        if not was_absent and not on_hold:
            self._drop_queued(user)
        return record

    async def async_end(self, user_id: str, *, reason: str = "ended", ended_by: str | None = None,
                        source: str = "panel") -> bool:
        user = self._user(user_id)
        record = user.pop(ABSENCE_KEY, None)
        if record is None:
            return False
        await self._save("user_absence_ended")
        self._schedule()
        await self._log(ended_by, "user_absence_expired" if reason == "expired" else "user_absence_ended", user,
                        source="schedule" if reason == "expired" else source)
        await self._announce(user, reason, record)
        return True

    async def async_set_household_safeguard(self, enabled: bool, *, set_by: str | None = None,
                                            source: str = "panel") -> bool:
        """Turn the household safeguard on or off. Returns whether it changed."""
        enabled = enabled is True
        if household_safeguard_enabled(self.storage) == enabled:
            return False
        data = getattr(self.storage, "data", None)
        if not isinstance(data, dict):
            return False
        policy = data.get(POLICY_KEY) if isinstance(data.get(POLICY_KEY), dict) else {}
        policy["household_safeguard"] = enabled
        data[POLICY_KEY] = policy
        await self._save("user_absence_safeguard")
        await self._log(set_by, "absence_safeguard_on" if enabled else "absence_safeguard_off", None,
                        source=source)
        await self._react()
        return True

    async def _expire_overdue(self) -> None:
        now = self.clock()
        for user in _users(self.storage):
            if isinstance(user.get(ABSENCE_KEY), Mapping) and user_absence(user, now) is None:
                try:
                    await self.async_end(str(user.get("id")), reason="expired")
                except Exception:  # noqa: BLE001 - one bad record must not stop the rest
                    _LOGGER.exception("home_alarm: ending an absence failed")

    def _schedule(self) -> None:
        if self._unsub is not None:
            self._unsub()
            self._unsub = None
        now = self.clock()
        ends = [
            parse_absence_time(record.get("until"))
            for user in _users(self.storage)
            if (record := user_absence(user, now)) and record.get("until")
        ]
        ends = [end for end in ends if end is not None]
        if not ends:
            return
        try:
            from homeassistant.helpers.event import async_track_point_in_time
        except ImportError:  # Unit tests without Home Assistant.
            return

        async def _fire(_now):
            self._unsub = None
            await self._expire_overdue()
            self._schedule()

        self._unsub = async_track_point_in_time(self.hass, _fire, min(ends))

    async def _save(self, operation: str) -> None:
        save = getattr(self.storage, "save", None)
        if callable(save):
            await save(
                emit_config_changed=True,
                changed_domains={"users"},
                change_source="user_absence",
                operation=operation,
            )

    async def _log(self, actor_id: str | None, action: str, user: Mapping | None, **extra) -> None:
        """One activity log row for every change, whoever or whatever made it."""
        log = getattr(self.storage, "log_user_activity", None)
        if not callable(log):
            return
        details = {key: value for key, value in extra.items() if value is not None}
        if user is not None:
            details["user_id"] = str(user.get("id"))
            details["user_name"] = str(user.get("name") or user.get("id"))
        try:
            await log(self._find(actor_id), action, "success", extra=details)
        except Exception:  # noqa: BLE001 - the log row never undoes the change
            _LOGGER.debug("home_alarm: absence activity row failed", exc_info=True)

    async def _react(self) -> None:
        """Bring phone departure and the alarm entity up to date."""
        domain = (getattr(self.hass, "data", {}) or {}).get("home_alarm", {}) or {}
        departure = getattr(domain.get("smart_arm_triggers"), "async_absence_changed", None)
        if callable(departure):
            try:
                await departure()
            except Exception:  # noqa: BLE001 - its own rechecks still catch up
                _LOGGER.exception("home_alarm: phone departure did not react to an absence change")
        alarm = domain.get("alarm_entity")
        write = getattr(alarm, "async_write_ha_state", None)
        if callable(write) and getattr(alarm, "hass", None) is not None:
            try:
                write()
            except Exception:  # noqa: BLE001 - attributes refresh on the next state write
                _LOGGER.debug("home_alarm: alarm entity absence refresh failed", exc_info=True)

    async def _announce(self, user: dict, reason: str, record: Mapping, *, notice: bool = True) -> None:
        payload = {
            "user_id": str(user.get("id")),
            "name": str(user.get("name") or ""),
            "reason": reason,
            "since": record.get("since"),
            "until": record.get("until") if reason in ("started", "changed") else None,
            # The whole household is marked Absent, so the safeguard holds it.
            "on_hold": absence_on_hold(self.storage, self.clock()),
        }
        try:
            self.hass.bus.async_fire(ABSENCE_EVENT, payload)
        except Exception:  # noqa: BLE001 - observers are optional
            _LOGGER.exception("home_alarm: absence event publication failed")
        manager = (getattr(self.hass, "data", {}) or {}).get("home_alarm", {}).get("notification_manager")
        notify = getattr(manager, "async_send_absence_notice", None)
        # While on hold their alerts are not paused, so "paused" would be wrong.
        if notice and callable(notify):
            try:
                await notify(user, reason, record)
            except Exception:  # noqa: BLE001 - a notice must not undo the change
                _LOGGER.exception("home_alarm: absence notice failed")
        await self._react()

    def _drop_queued(self, user: dict) -> None:
        bridge = (getattr(self.hass, "data", {}) or {}).get("home_alarm", {}).get("native_delivery_manager")
        drop = getattr(bridge, "drop_queued_for_absence", None)
        if callable(drop):
            try:
                drop(str(user.get("id")))
            except Exception:  # noqa: BLE001 - queued items also expire on their own
                _LOGGER.exception("home_alarm: dropping queued alerts for an absent user failed")


def manager_for(hass) -> AbsenceManager | None:
    return ((getattr(hass, "data", {}) or {}).get("home_alarm", {}) or {}).get("absence_manager")
