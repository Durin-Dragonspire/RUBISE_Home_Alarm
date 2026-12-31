"""Bounded direct-first notification delivery; no alarm-command authority.

The ledger contains budgets and delivery identities, never notification bodies.
Cloud intent is durable before egress. Restart never replays that intent.
"""
from __future__ import annotations

import asyncio
from collections import defaultdict
from contextlib import asynccontextmanager
from copy import deepcopy
from dataclasses import dataclass
import hashlib
import logging
import time
from typing import Awaitable, Callable

ACK_SECONDS = 5.0
WAKE_GRACE_SECONDS = 8.0
# The gateway confirmed it did not send; one retry is safe and bounded.
CLOUD_RETRYABLE = frozenset({"relay_busy", "burst_limited", "security_store_unavailable", "request_timeout"})
CLOUD_RETRY_DELAY = 2.0
OFFLINE_BACKOFF = (300, 900, 1800, 3600)
MAX_PENDING = 128
# Slots only critical (alarm, SOS) deliveries may use.
CRITICAL_RESERVE = 16
# Simultaneous cloud sends: (in total, per phone). Alarms, SOS and resolves
# have their own slots, and one phone's hanging push server cannot take
# another phone's.
ROUTINE_CLOUD_SENDS = (4, 1)
URGENT_CLOUD_SENDS = (16, 2)
MAX_ATTEMPTS = 2048
MAX_DEVICES = 128
MAX_EPISODES = 256
RETENTION = 86400
# The gateway's daily general pool is shared by the household. Routine alerts
# stop at the lower mark so important visible alerts can still use the rest.
GENERAL_CONTENT_QUOTA = 400
ROUTINE_CONTENT_LIMIT = 280
OLD_GATEWAY_RETRY_SECONDS = 3600
VISIBLE_CONTENT_FEATURE = "visible_content_v1"
RESOLVE_CONTENT_FEATURE = "content_resolve_v1"
CATCHUP_FEATURE = "notification_catchup_v1"
# The app can also check in as an Alarm Panel, where nobody is signed in.
PANEL_CATCHUP_FEATURE = "panel_notification_catchup_v1"
# The app collects routine alerts itself whenever it talks to Home Assistant.
NATURAL_DELIVERY_FEATURE = "natural_delivery_v1"
# The app answers a location request carried in a high-priority push at once,
# instead of waiting for a wake's deferred background work.
LOCATION_CONTENT_FEATURE = "location_content_v1"
DELIVERY_FEATURES = frozenset({
    VISIBLE_CONTENT_FEATURE, RESOLVE_CONTENT_FEATURE, CATCHUP_FEATURE, NATURAL_DELIVERY_FEATURE,
    LOCATION_CONTENT_FEATURE, PANEL_CATCHUP_FEATURE,
})
# Gateway answers that mean nothing reached Firebase, so a wake may still go.
CLOUD_NOT_SENT = frozenset({
    "quota_general_exhausted", "burst_limited", "relay_busy", "payload_invalid", "payload_expired",
    "payload_too_large", "forwarding_paused", "security_store_unavailable", "suppressed", "expired",
})
ENTRY_DELAY_EVENTS = frozenset({
    "alarm_pending", "entry_delay", "entry_delay_started", "entry_delay_started_actionable",
})
# Mirrored in notification_targets.py, which loads without this package.
CRITICAL_EVENTS = ENTRY_DELAY_EVENTS | frozenset({
    "alarm_triggered", "alarm_triggered_actionable", "alarm_still_triggered_reminder",
    "alarm_still_triggered_reminder_actionable", "reminder_alarm_active", "alarm_still_active",
    "alarm_escalation", "sos_triggered", "sos_incident_created", "sos_incident_created_actionable",
    "sos_still_active_reminder", "sos_still_active_reminder_actionable", "sos_escalation",
    "duress_incident_created", "duress_incident_created_actionable",
    "duress_still_active_reminder", "duress_still_active_reminder_actionable",
    "duress_escalation",
})
IMPORTANT_VISIBLE_EVENTS = frozenset({
    "phone_departure_arm_success", "phone_departure_arm_blocked", "phone_departure_arm_failed",
    "armed_with_open_sensors", "sensor_tamper", "failed_pin", "locked_out",
})
_IMPORTANT_SEVERITIES = frozenset({"warning", "high", "critical", "emergency"})
# Warnings someone has to act on at once. For an app that collects its own
# alerts these, and alerts set to Critical or Emergency, still go by push;
# everything else waits for the phone's next contact.
URGENT_VISIBLE_EVENTS = frozenset({
    "armed_with_open_sensors", "phone_departure_arm_blocked", "phone_departure_arm_failed",
    "sensor_tamper", "locked_out",
})
_URGENT_SEVERITIES = frozenset({"critical", "emergency"})
# The phone's "Use push for" choice for visible alerts it did not confirm
# directly. Alarms, SOS and resolves always use push. Mirrored in
# notification_targets.PUSH_FALLBACK_LEVELS.
PUSH_FALLBACK_LEVELS = ("all", "important", "urgent")
NOTIFICATION_TEST_TITLE = "RUBISE Home Alarm test"
NOTIFICATION_TEST_BODY = "Encrypted notification delivery test. No alarm action was performed."
_LOGGER = logging.getLogger(__name__)


@dataclass(frozen=True)
class NotificationDelivery:
    profile: str
    device: str
    notification: str
    delivery: str
    revision: int
    payload: dict
    critical: bool = False
    episode: str | None = None
    expires_at: float = 0
    policy_epoch: int = 0
    test_mode: str | None = None
    test_delay_seconds: float = 0
    authority: str | None = None
    # Entry-delay notices may use only one of an incident's cloud opportunities.
    low_priority: bool = False
    # Which unconfirmed visible alerts this phone wants by push.
    push_fallback: str = "important"


@dataclass
class Pending:
    item: NotificationDelivery
    acknowledged: asyncio.Event
    generation: str | None = None
    pull_generation: str | None = None
    task: asyncio.Task | None = None
    persisted: bool = False
    cloud_allowed: bool = True
    superseded: bool = False
    # The phone received it but its settings kept it from being shown.
    device_suppressed: bool = False
    # The incident ended before this reached the phone, so it was still missed.
    superseded_by_resolve: bool = False
    # A phone receipt confirmed presentation without identifying the transport.
    receipt_confirmed: bool = False
    # A gateway without general content refused this copy.
    content_rejected: bool = False
    queued_for_collection: bool = False


def opaque_key(*parts: str) -> str:
    return hashlib.sha256("\0".join(parts).encode()).hexdigest()


def _native_envelope(item: NotificationDelivery) -> dict:
    payload = getattr(item, "payload", None)
    data = payload.get("data") if isinstance(payload, dict) else None
    envelope = data.get("rubise_native_envelope") if isinstance(data, dict) else None
    return envelope if isinstance(envelope, dict) else {}


def is_resolve_delivery(item: NotificationDelivery) -> bool:
    """A message that only removes an ended incident's notification."""
    envelope = _native_envelope(item)
    return envelope.get("resolve") is True and envelope.get("event_type") == "incident_resolved"


def is_location_request(item: NotificationDelivery) -> bool:
    """A time-bound request for the phone's location; never shown to anyone."""
    payload = getattr(item, "payload", None)
    return (isinstance(payload, dict) and payload.get("control") == "location_request"
            and isinstance(payload.get("request"), dict))


def classify_delivery(item: NotificationDelivery) -> str:
    """alarm, resolve, visible or background; derived so it is never persisted."""
    payload = getattr(item, "payload", None)
    if isinstance(payload, dict) and "control" in payload:
        return "background"
    if is_resolve_delivery(item):
        return "resolve"
    return "alarm" if item.critical else "visible"


def is_important_visible(item: NotificationDelivery) -> bool:
    envelope = _native_envelope(item)
    return (envelope.get("event_type") in IMPORTANT_VISIBLE_EVENTS
            or str(envelope.get("requested_severity") or "").lower() in _IMPORTANT_SEVERITIES)


def is_urgent_visible(item: NotificationDelivery) -> bool:
    envelope = _native_envelope(item)
    return (envelope.get("event_type") in URGENT_VISIBLE_EVENTS
            or str(envelope.get("requested_severity") or "").lower() in _URGENT_SEVERITIES)


def wants_push(item: NotificationDelivery) -> bool:
    """Whether the phone's choice sends this unconfirmed visible alert by push."""
    level = getattr(item, "push_fallback", "important")
    if level == "urgent":
        return is_urgent_visible(item)
    if level == "important":
        return (_native_envelope(item).get("event_type") == "sensor_alert"
                or is_important_visible(item) or is_urgent_visible(item))
    return True


def collects_routine_alerts(features) -> bool:
    """The app picks up routine alerts at its next contact instead of by push."""
    return NATURAL_DELIVERY_FEATURE in features and CATCHUP_FEATURE in features


class DeliveryLedger:
    """One small HA-owned store, separate from canonical settings/history."""
    _ROW_LIMITS = {
        "devices": MAX_DEVICES,
        "episodes": MAX_EPISODES,
        "attempts": MAX_ATTEMPTS,
        "alarm_recipients": MAX_DEVICES,
    }

    def __init__(self, data: dict, save: Callable[[dict], Awaitable[None]], clock=time.time):
        required = {"version", "devices", "episodes", "attempts"}
        if (not isinstance(data, dict) or data.get("version") != 3
                or not required <= data.keys() or data.keys() - required - {"alarm_recipients"}):
            raise ValueError("delivery_ledger_invalid")
        for name, limit in self._ROW_LIMITS.items():
            rows = data.get(name, {})
            if not isinstance(rows, dict) or len(rows) > limit or any(not isinstance(row, dict) for row in rows.values()):
                raise ValueError("delivery_ledger_invalid")
        self.data, self.save, self.clock = deepcopy(data), save, clock
        self.data.setdefault("alarm_recipients", {})
        self.lock = asyncio.Lock()
        self.protected_episodes = lambda: set()
        # Rows dropped while loading a damaged store, and failed saves since start.
        self.quarantined = 0
        self.save_failures = 0

    @classmethod
    def load(cls, data, save, clock=time.time):
        """Keep delivery working when the stored ledger is damaged.

        Bad rows only cost budget bookkeeping; a damaged file must never
        disable native notifications.
        """
        try:
            return cls(data if data is not None else cls.empty(), save, clock)
        except ValueError:
            pass
        repaired, dropped = cls.empty(), 0
        if isinstance(data, dict):
            for name, limit in cls._ROW_LIMITS.items():
                rows = data.get(name, {} if name == "alarm_recipients" else None)
                if not isinstance(rows, dict):
                    dropped += 1
                    continue
                for key, row in rows.items():
                    if isinstance(key, str) and isinstance(row, dict) and len(repaired[name]) < limit:
                        repaired[name][key] = row
                    else:
                        dropped += 1
        else:
            dropped = 1
        ledger = cls(repaired, save, clock)
        ledger.quarantined = max(1, dropped)
        _LOGGER.warning("RUBISE native delivery ledger was damaged; %s entries were discarded", ledger.quarantined)
        return ledger

    @classmethod
    async def create(cls, hass):
        from homeassistant.helpers.storage import Store
        store = Store(hass, 1, "home_alarm.native_notification_delivery_v3")
        data = await store.async_load()
        return cls.load(data, store.async_save)

    async def _commit(self, updated):
        """Apply in memory first: budgets keep working even if the disk write fails."""
        self.data = updated
        try:
            await self.save(updated)
        except Exception:
            self.save_failures += 1
            _LOGGER.warning("RUBISE native delivery ledger could not be saved; delivery continues")

    @staticmethod
    def empty():
        return {"version": 3, "devices": {}, "episodes": {}, "attempts": {}, "alarm_recipients": {}}

    def alarm_recipient_authority(self, profile: str, device: str, incident: str) -> str | None:
        row = self.data["alarm_recipients"].get(opaque_key(profile, device, incident), {})
        authority = row.get("authority")
        return authority if isinstance(authority, str) else None

    async def remember_alarm_recipients(
        self, incident: str, authorities: dict[tuple[str, str], str],
        is_current: Callable[[], bool], *, preserve_existing: bool = False,
    ) -> None:
        """Keep the active alarm's delivery authority beyond ACK and history retention."""
        if not incident or not authorities:
            return
        incident_key = opaque_key(incident)
        async with self.lock:
            if not is_current():
                return
            previous = self.data["alarm_recipients"]
            recipients = {
                recipient: value for recipient, value in previous.items()
                if value.get("incident") == incident_key
            }
            for (profile, device), authority in authorities.items():
                key = opaque_key(profile, device, incident)
                if key in recipients and preserve_existing:
                    continue
                if key in recipients or len(recipients) < MAX_DEVICES:
                    recipients[key] = {"incident": incident_key, "authority": authority}
            if recipients != previous:
                await self._commit({**self.data, "alarm_recipients": recipients})

    def attempted(self, item: NotificationDelivery) -> bool:
        """Whether any cloud attempt was ever reserved for this delivery."""
        now = self.clock()
        for kind in ("wake", "content", "wake_retry", "content_retry"):
            row = self.data["attempts"].get(opaque_key(item.profile, item.device, item.delivery, kind))
            if row and row.get("expires_at", 0) > now:
                return True
        return False

    def recovery_available(self, profile: str, device: str, check_in: float) -> bool:
        row = self.data["devices"].get(opaque_key(profile, device), {})
        previous = row.get("recovery_check_in")
        return type(previous) not in (int, float) or previous < check_in

    async def reserve(self, item: NotificationDelivery, kind: str, *, retry: bool = False,
                      recovery_check_in: float | None = None) -> str | None:
        """No rollback after egress uncertainty; each kind gets one stable ID.

        A retry has its own ID and still spends the incident budget.
        """
        async with self.lock:
            now = self.clock()
            if item.expires_at <= now:
                return None
            updated = deepcopy(self.data)
            protected = self.protected_episodes()
            for name in ("devices", "episodes", "attempts"):
                updated[name] = {k: v for k, v in updated[name].items()
                                 if v.get("expires_at", 0) > now or (name == "episodes" and k in protected)}
            device_key = opaque_key(item.profile, item.device)
            attempt_key = opaque_key(item.profile, item.device, item.delivery,
                                     kind + ("_retry" if retry else ""))
            if attempt_key in updated["attempts"] or len(updated["attempts"]) >= MAX_ATTEMPTS:
                return None
            device = updated["devices"].get(device_key, {})
            if recovery_check_in is not None and not self.recovery_available(
                    item.profile, item.device, recovery_check_in):
                return None
            # Clearing an ended alarm is never held back by an offline backoff
            # or by the attempts its own incident already spent.
            delivery_class = classify_delivery(item)
            resolve = delivery_class == "resolve"
            background = delivery_class == "background"
            # A location request that goes unanswered must not hold back alerts.
            wake_field = "next_location_wake_at" if background else "next_wake_at"
            location_content = kind == "content" and background and is_location_request(item)
            # The wake that follows a location push the gateway refused is the
            # same contact, already counted against the backoff.
            content_tried = (kind == "wake" and background and opaque_key(
                item.profile, item.device, item.delivery, "content") in updated["attempts"])
            if (((kind == "wake" and not resolve and not content_tried) or location_content)
                    and device.get(wake_field, 0) > now):
                return None
            if kind == "content" and background and not location_content:
                return None
            if kind not in {"wake", "content"}:
                raise ValueError("delivery_kind_invalid")
            if device_key not in updated["devices"] and len(updated["devices"]) >= MAX_DEVICES:
                return None
            episode_key = opaque_key(item.profile, item.device, item.episode) if item.episode else None
            if item.critical and not episode_key:
                return None
            # Only the alarm itself spends its incident's attempts; a routine
            # alert that mentions the incident must not use them up.
            if episode_key and item.critical:
                episode = updated["episodes"].get(episode_key, {})
                # A prior unconfirmed general wake belongs to this same offline
                # window and conservatively consumes one incident opportunity.
                # An entry delay has only one, so it must not lose it that way.
                inherited = (int(device.get("wake_unconfirmed", False))
                             if not episode and not item.low_priority else 0)
                used = episode.get("used", inherited)
                if used >= 3 or (not episode and len(updated["episodes"]) >= MAX_EPISODES):
                    return None
                # The retry of this delivery's own attempt is not a second notice.
                if item.low_priority and used >= 1 and not retry:
                    return None
                updated["episodes"][episode_key] = {**episode, "used": used + 1, "expires_at": now + RETENTION}
            if content_tried:
                device = {**device, "expires_at": now + RETENTION}
            elif (kind == "wake" and background) or location_content:
                level = min(int(device.get("location_backoff", 0)), len(OFFLINE_BACKOFF) - 1)
                device = {**device, "next_location_wake_at": now + OFFLINE_BACKOFF[level],
                          "location_backoff": min(level + 1, len(OFFLINE_BACKOFF) - 1),
                          "expires_at": now + RETENTION}
            elif kind == "wake" and not resolve:
                level = min(int(device.get("backoff", 0)), len(OFFLINE_BACKOFF) - 1)
                device = {**device, "next_wake_at": now + OFFLINE_BACKOFF[level],
                          "wake_at": now, "backoff": min(level + 1, len(OFFLINE_BACKOFF) - 1),
                          "wake_unconfirmed": True, "wake_pending": True,
                          "offline_backoff_until": now + OFFLINE_BACKOFF[level],
                          "expires_at": now + RETENTION}
            else:
                device = {**device, "expires_at": now + RETENTION}
            if recovery_check_in is not None:
                device["recovery_check_in"] = recovery_check_in
            updated["devices"][device_key] = device
            attempt = {"expires_at": max(now, item.expires_at) + RETENTION}
            if recovery_check_in is not None:
                previous = self.data["devices"].get(device_key, {}).get("recovery_check_in")
                attempt.update(recovery_check_in=recovery_check_in, previous_check_in=previous)
            updated["attempts"][attempt_key] = attempt
            await self._commit(updated)
            return attempt_key

    async def cancel_unsent_recovery(self, item: NotificationDelivery, attempt: str, check_in: float) -> None:
        """Release a recovery reservation when the provider was never invoked."""
        async with self.lock:
            row = self.data["attempts"].get(attempt, {})
            if row.get("recovery_check_in") != check_in:
                return
            updated = deepcopy(self.data)
            updated["attempts"].pop(attempt)
            device = updated["devices"].get(opaque_key(item.profile, item.device), {})
            if device.get("recovery_check_in") == check_in:
                previous = row.get("previous_check_in")
                if previous is None:
                    device.pop("recovery_check_in", None)
                else:
                    device["recovery_check_in"] = previous
            await self._commit(updated)

    async def episode_delivered(self, item: NotificationDelivery) -> None:
        """The phone has this incident's alert.

        Only attempts the phone never answered count toward the incident's
        limit, so a long alarm keeps reaching a phone that is listening. The
        phone is also known to have been told, so missing a later reminder is
        not reported to it as an alarm it never heard about.
        """
        if not item.critical or not item.episode:
            return
        async with self.lock:
            now = self.clock()
            key = opaque_key(item.profile, item.device, item.episode)
            row = self.data["episodes"].get(key)
            if row is None and len(self.data["episodes"]) >= MAX_EPISODES:
                return
            current = row or {}
            replacement = {**current, "used": 0, "delivered": True,
                           "expires_at": max(now + RETENTION, current.get("expires_at", 0))}
            updated = deepcopy(self.data)
            updated["episodes"][key] = replacement
            await self._commit(updated)

    def episode_was_delivered(self, profile: str, device: str, episode) -> bool:
        if not episode:
            return False
        row = self.data["episodes"].get(opaque_key(profile, device, episode), {})
        return row.get("delivered") is True and row.get("expires_at", 0) > self.clock()

    def wake_grace_remaining(self, item):
        device = self.data["devices"].get(opaque_key(item.profile, item.device), {})
        return max(0.0, device.get("wake_at", 0) + WAKE_GRACE_SECONDS - self.clock())

    async def recovered(self, profile: str, device: str):
        async with self.lock:
            key = opaque_key(profile, device)
            updated = deepcopy(self.data)
            if key not in updated["devices"] and len(updated["devices"]) >= MAX_DEVICES:
                updated["devices"] = {k: v for k, v in updated["devices"].items()
                                      if v.get("expires_at", 0) > self.clock()}
                if len(updated["devices"]) >= MAX_DEVICES:
                    return
            row = updated["devices"].get(key, {})
            updated["devices"][key] = {
                **row, "direct_state": "connected", "last_direct_confirmation_at": self.clock(),
                "wake_pending": False, "wake_unconfirmed": False, "next_wake_at": 0,
                "next_location_wake_at": 0, "location_backoff": 0,
                "offline_backoff_until": 0, "backoff": 0, "expires_at": self.clock() + RETENTION,
            }
            await self._commit(updated)

    async def direct_state(self, profile: str, device: str, state: str, *, reconnect=False):
        if state not in {"connected", "disconnected", "stale"}:
            raise ValueError("direct_state_invalid")
        async with self.lock:
            key, now = opaque_key(profile, device), self.clock()
            updated = deepcopy(self.data)
            if key not in updated["devices"] and len(updated["devices"]) >= MAX_DEVICES:
                updated["devices"] = {k: v for k, v in updated["devices"].items()
                                      if v.get("expires_at", 0) > now}
                if len(updated["devices"]) >= MAX_DEVICES:
                    return
            row = updated["devices"].get(key, {})
            updated["devices"][key] = {
                **row, "direct_state": state,
                "last_reconnect_at": now if reconnect else row.get("last_reconnect_at", 0),
                "wake_pending": bool(row.get("wake_pending", False)),
                "offline_backoff_until": row.get("offline_backoff_until", 0),
                "expires_at": now + RETENTION,
            }
            await self._commit(updated)

    async def registration_repaired(self, profile: str, device: str):
        async with self.lock:
            key = opaque_key(profile, device)
            if key not in self.data["devices"]:
                return
            updated = deepcopy(self.data)
            row = updated["devices"][key]
            updated["devices"][key] = {
                **row, "backoff": 0, "next_wake_at": 0, "offline_backoff_until": 0,
                "next_location_wake_at": 0, "location_backoff": 0,
                "wake_pending": False, "wake_unconfirmed": False,
                "expires_at": self.clock() + RETENTION,
            }
            await self._commit(updated)

    def availability(self, profile: str, device: str) -> dict:
        row = self.data["devices"].get(opaque_key(profile, device), {})
        return {
            "direct_state": row.get("direct_state", "disconnected"),
            "last_direct_confirmation_at": row.get("last_direct_confirmation_at"),
            "last_reconnect_at": row.get("last_reconnect_at"),
            "cloud_wake_pending": bool(row.get("wake_pending", False)),
            "offline_backoff_until": row.get("offline_backoff_until") or None,
        }


class DirectFirstDelivery:
    """Single fallback owner with bounded pending tasks and authenticated ACKs.

    direct(item) returns a connection generation only after queuing on a ready,
    authenticated subscription. cloud never points at HA's generic push_url.
    policy(item) returns (cloud_enabled, current_policy_epoch).
    """
    def __init__(self, ledger: DeliveryLedger, direct, cloud, policy, *, clock=time.time,
                 ack_seconds=ACK_SECONDS, grace_seconds=WAKE_GRACE_SECONDS, outbox=None, observe=None,
                 retry_delay=CLOUD_RETRY_DELAY, features=None, missed=None, collect=None, discard_collected=None):
        if not 0 < ack_seconds <= 8 or not 0 <= grace_seconds <= 8 or not 0 <= retry_delay <= 10:
            raise ValueError("delivery_deadline_invalid")
        self.ledger, self.direct, self.cloud, self.policy = ledger, direct, cloud, policy
        self.clock, self.ack_seconds, self.grace_seconds = clock, ack_seconds, grace_seconds
        self.outbox = outbox
        self.observe = observe
        self.retry_delay = retry_delay
        # What this phone's installed app can receive; empty keeps legacy routing.
        self.features = features or (lambda _item: frozenset())
        # Keeps a delivery that ended unconfirmed for the phone's next check-in.
        self.missed = missed
        self.collect = collect
        self.discard_collected = discard_collected
        self.general_used = 0
        self.general_day = -1
        self.general_blocked_until = 0.0
        self.visible_wake_until = 0.0
        self.suppressed_devices: set[tuple[str, str]] = set()
        self.pending: dict[tuple[str, str, str], Pending] = {}
        self.cloud_slots = {
            urgent: (asyncio.Semaphore(total), defaultdict(lambda each=each: asyncio.Semaphore(each)))
            for urgent, (total, each) in ((False, ROUTINE_CLOUD_SENDS), (True, URGENT_CLOUD_SENDS))
        }
        self.closed = False

    def submit(self, item: NotificationDelivery, *, direct_only=False) -> dict:
        key = (item.profile, item.device, item.delivery)
        if key in self.pending:
            return {"accepted": True, "status": "duplicate_pending"}
        resolve = is_resolve_delivery(item)
        replaced = []
        if item.episode and item.test_mode is None:
            # Reminders and repeats for the same incident replace older pending
            # copies for this phone instead of piling up. A routine alert that
            # only mentions the incident must never cancel the alarm itself, and
            # nothing but a newer clear may replace a queued clear.
            replaced = [other for other in self.pending.values()
                        if other.item.profile == item.profile and other.item.device == item.device
                        and other.item.episode == item.episode and other.item.test_mode is None
                        and not other.acknowledged.is_set()
                        and (item.critical or resolve or not other.item.critical)
                        and (resolve or not is_resolve_delivery(other.item))]
        replaced_ids = {id(other) for other in replaced}
        # Routine traffic never takes the last slots from an alarm, an SOS, or
        # the message that stops one ringing.
        limit = MAX_PENDING if item.critical or resolve else MAX_PENDING - CRITICAL_RESERVE
        active = sum(1 for other in self.pending.values()
                     if not other.superseded and id(other) not in replaced_ids)
        if self.closed or active >= limit or len(self.pending) >= MAX_PENDING + CRITICAL_RESERVE:
            # A refused replacement must leave the older alert running.
            return {"accepted": False, "status": "delivery_busy"}
        for other in replaced:
            other.superseded_by_resolve = resolve and not is_resolve_delivery(other.item)
            other.superseded = True
            other.acknowledged.set()
        pending = Pending(item, asyncio.Event(), persisted=self.outbox is None,
                          cloud_allowed=not direct_only)
        self.pending[key] = pending
        task = asyncio.create_task(self._persist_and_run(pending))
        pending.task = task
        def finished(completed):
            self._forget(pending)
            if not completed.cancelled():
                error = completed.exception()
                if error is not None:
                    _LOGGER.warning("Native notification delivery task failed (%s); no automatic cloud replay", type(error).__name__)
        task.add_done_callback(finished)
        return {"accepted": True, "status": "queued"}

    def _forget(self, pending) -> None:
        """Stop accepting confirmations, unless the same alert was sent again since."""
        key = (pending.item.profile, pending.item.device, pending.item.delivery)
        if self.pending.get(key) is pending:
            del self.pending[key]

    def acknowledge(self, *, profile, device, notification, delivery, revision, generation,
                    suppressed=False) -> bool:
        pending = self.pending.get((profile, device, delivery))
        if (pending is None or not pending.persisted or pending.item.notification != notification
                or pending.item.revision != revision or not generation
                or generation not in (pending.generation, pending.pull_generation)):
            return False
        if pending.acknowledged.is_set():
            return not pending.superseded
        # A cloud copy would reach the same blocked channel, so stop here and
        # report it instead.
        pending.device_suppressed = bool(suppressed)
        # High-priority pushes must end in something the person can see.
        if suppressed:
            self.suppressed_devices.add((profile, device))
        else:
            self.suppressed_devices.discard((profile, device))
        pending.acknowledged.set()
        return True

    def confirm_receipt(self, *, profile, device, notification, delivery) -> bool:
        """Settle a displayed notification without attributing it to a transport."""
        pending = self.pending.get((profile, device, delivery))
        # Native receipts only know the delivery, and report it as both IDs.
        if (pending is None or not pending.persisted
                or notification not in {pending.item.notification, delivery}
                or classify_delivery(pending.item) == "background"):
            return False
        if pending.acknowledged.is_set():
            return not pending.superseded
        pending.receipt_confirmed = True
        pending.acknowledged.set()
        return True

    async def _mark_recovered(self, pending):
        item = pending.item
        await self.ledger.episode_delivered(item)
        if pending.receipt_confirmed:
            await self.ledger.registration_repaired(item.profile, item.device)
        else:
            await self.ledger.recovered(item.profile, item.device)

    def _cloud_route(self, item, *, allow_collection=True) -> str:
        """content, none, or legacy (wake first, as older apps expect)."""
        delivery_class = classify_delivery(item)
        features = self.features(item)
        if delivery_class == "alarm":
            return "content" if VISIBLE_CONTENT_FEATURE in features else "legacy"
        if delivery_class == "resolve":
            return "content" if RESOLVE_CONTENT_FEATURE in features else "legacy"
        if delivery_class == "background":
            # A location request is time-sensitive: a wake goes at normal
            # priority and its background work can wait for Doze, so a phone
            # that can answer from the push itself gets the request directly.
            if not is_location_request(item) or LOCATION_CONTENT_FEATURE not in features:
                return "legacy"
            now = self.clock()
            if int(now // 86400) != self.general_day:
                self.general_day, self.general_used = int(now // 86400), 0
            if now < self.general_blocked_until or self.general_used >= GENERAL_CONTENT_QUOTA:
                return "legacy"
            return "content"
        if delivery_class != "visible" or VISIBLE_CONTENT_FEATURE not in features:
            return "legacy"
        if allow_collection and collects_routine_alerts(features) and not wants_push(item):
            # The person chose to have this kind of alert wait: the phone gets
            # it when it next checks in, reports, or is opened.
            return "none"
        now = self.clock()
        if now < self.visible_wake_until:
            return "legacy"
        if (item.profile, item.device) in self.suppressed_devices or now < self.general_blocked_until:
            return "none"
        if int(now // 86400) != self.general_day:
            self.general_day, self.general_used = int(now // 86400), 0
        limit = GENERAL_CONTENT_QUOTA if is_important_visible(item) else ROUTINE_CONTENT_LIMIT
        return "content" if self.general_used < limit else "none"

    def _note_gateway_result(self, pending, kind, result, status):
        if isinstance(result, dict) and type(result.get("general_used")) is int:
            day = int(self.clock() // 86400)
            self.general_used = result["general_used"] if day != self.general_day else max(
                self.general_used, result["general_used"])
            self.general_day = day
        if kind == "content" and status == "quota_general_exhausted" and is_location_request(pending.item):
            self.general_blocked_until = (int(self.clock() // 86400) + 1) * 86400
            return
        if kind != "content" or classify_delivery(pending.item) != "visible":
            return
        # An admitted request reports its quota, so its payload_invalid only
        # means it expired. An old gateway refuses before admission.
        if status == "payload_invalid" and "general_used" not in result:
            pending.content_rejected = True
            self.visible_wake_until = self.clock() + OLD_GATEWAY_RETRY_SECONDS
        elif status == "quota_general_exhausted":
            self.general_blocked_until = (int(self.clock() // 86400) + 1) * 86400

    def replay_pending(self, profile: str, device: str):
        """A ready authenticated connection drains only this live outbox."""
        for pending in tuple(self.pending.values()):
            item = pending.item
            if (pending.persisted and item.profile == profile and item.device == device
                    and item.expires_at > self.clock()
                    and not pending.acknowledged.is_set() and not pending.superseded):
                pending.generation = self.direct(item)

    async def _wait(self, pending, seconds):
        """True only for a real device acknowledgement (never a supersession)."""
        if pending.acknowledged.is_set():
            return not pending.superseded
        remaining = min(seconds, max(0.0, pending.item.expires_at - self.clock()))
        if remaining <= 0:
            return False
        try:
            await asyncio.wait_for(pending.acknowledged.wait(), remaining)
            return not pending.superseded
        except TimeoutError:
            return False

    def _eligible(self, pending):
        enabled, epoch = self.policy(pending.item)
        return (pending.cloud_allowed and enabled and epoch == pending.item.policy_epoch
                and not pending.acknowledged.is_set()
                and pending.item.expires_at > self.clock() and not self.closed)

    async def recover_routine(self, item, check_in, still_due) -> bool:
        """Send one pending visible alert so an overdue phone can check in."""
        key = (item.profile, item.device, item.delivery)
        pending = self.pending.get(key)
        if (classify_delivery(item) != "visible" or is_urgent_visible(item)
                or (pending is not None and not pending.queued_for_collection)
                or self.ledger.attempted(item)
                or self._cloud_route(item, allow_collection=False) != "content"
                or self.general_used >= ROUTINE_CONTENT_LIMIT):
            return False
        if pending is None:
            pending = Pending(item, asyncio.Event(), persisted=True)
        if not self._eligible(pending):
            return False
        return await self._send_once(
            pending, "content", retry=False, recovery_check_in=check_in, still_due=still_due,
        ) is not None

    async def _send(self, pending, kind):
        if pending.superseded:
            return False
        status = await self._send_once(pending, kind, retry=False)
        if status is None:
            return False
        if (kind == "content" and status in CLOUD_RETRYABLE
                and (classify_delivery(pending.item) in {"alarm", "resolve"}
                     or is_important_visible(pending.item))):
            # Alarm content gets one more try when the gateway said it did not send.
            delay = min(self.retry_delay, max(0.0, pending.item.expires_at - self.clock()))
            if await self._wait(pending, delay) or pending.superseded:
                return True
            await self._send_once(pending, kind, retry=True)
        return True

    @asynccontextmanager
    async def _cloud_slot(self, item):
        shared, phones = self.cloud_slots[item.critical or is_resolve_delivery(item)]
        # Wait for this phone's own turn first, without holding a shared slot.
        # Registered phones are few, so their entries are kept.
        async with phones[(item.profile, item.device)], shared:
            yield

    async def _send_once(self, pending, kind, *, retry, recovery_check_in=None, still_due=None):
        """Returns the cloud status, or None when nothing was sent."""
        async with self._cloud_slot(pending.item):
            if still_due is not None and not still_due():
                return None
            if not self._eligible(pending):
                await self._observe(pending, kind, "suppressed")
                return None
            attempt = await self.ledger.reserve(
                pending.item, kind, retry=retry, recovery_check_in=recovery_check_in,
            )
            if not attempt:
                await self._observe(pending, kind, "budget_or_coalesced")
                return None
            if not self._eligible(pending) or (still_due is not None and not still_due()):
                if recovery_check_in is not None:
                    await self.ledger.cancel_unsent_recovery(pending.item, attempt, recovery_check_in)
                await self._observe(pending, kind, "suppressed")
                return None
            # From here the provider outcome may be uncertain. Keep the reservation.
            try:
                result = await self.cloud(pending.item, kind, attempt)
                status = result.get("status") if isinstance(result, dict) else None
                self._note_gateway_result(pending, kind, result, status)
            except Exception:
                status = "provider_outcome_unknown"
            await self._observe(pending, kind, status)
            return status or "sent"

    async def _observe(self, pending, channel, status):
        if self.observe is not None:
            try:
                await self.observe(pending.item, channel, status)
            except Exception:
                _LOGGER.warning("Notification attempt history unavailable; delivery is not retried")

    async def _persist_and_run(self, pending):
        durable = False
        if self.outbox is not None:
            try:
                await self.outbox.retain(pending.item)
                durable = True
            except Exception as error:
                # A storage problem must never stop the live send; the item
                # just won't survive an HA restart.
                _LOGGER.warning("RUBISE notification outbox write failed (%s); sending without restart recovery",
                                type(error).__name__)
                await self._observe(pending, "direct", "persistence_failed")
            pending.persisted = True
        await self._run(pending)
        answered = pending.acknowledged.is_set()
        await self._observe_outcome(pending)
        if pending.queued_for_collection:
            if self.discard_collected is not None and (pending.acknowledged.is_set() or pending.superseded):
                try:
                    await self.discard_collected(pending.item)
                except Exception:
                    _LOGGER.warning("RUBISE could not clear a collected notification")
        # A blocked alarm is kept too, so it can appear once alerts are allowed again.
        elif self.missed is not None and (
                pending.superseded_by_resolve
                or (pending.device_suppressed and pending.item.critical)
                or (not pending.superseded and not pending.acknowledged.is_set())):
            try:
                await self.missed(pending.item)
            except Exception:
                _LOGGER.warning("RUBISE could not keep a missed alert for this phone's next check-in")
        # Cancellation during reload preserves pending direct recovery. Cloud
        # attempts remain separately reserved, so restart cannot repeat them.
        if durable:
            try:
                await self.outbox.remove(pending.item)
            except Exception:
                _LOGGER.warning("RUBISE notification outbox cleanup failed; the entry expires on its own")
        if not answered and pending.acknowledged.is_set() and not pending.superseded:
            await self._answered_late(pending)
        # Nothing may wait between that check and this line: a confirmation
        # accepted in between would be lost and the alert sent again.
        self._forget(pending)

    async def _observe_outcome(self, pending):
        channel = "device" if pending.receipt_confirmed else "direct"
        await self._observe(pending, channel, "superseded" if pending.superseded
                            else "device_suppressed" if pending.device_suppressed
                            else "handled" if pending.acknowledged.is_set() else "unconfirmed")

    async def _answered_late(self, pending):
        """The phone answered while its alert was being recorded as unconfirmed."""
        await self._mark_recovered(pending)
        await self._observe_outcome(pending)
        # A blocked alert was still missed and stays available for a check-in.
        if self.discard_collected is not None and not pending.device_suppressed:
            try:
                await self.discard_collected(pending.item)
            except Exception:
                _LOGGER.warning("RUBISE could not clear a confirmed notification from the missed list")

    async def _run(self, pending):
        item = pending.item
        if item.expires_at <= self.clock() or pending.superseded:
            return
        if item.test_mode is not None and pending.cloud_allowed:
            await self._observe(pending, "direct", "test_bypassed")
            if item.test_delay_seconds:
                await asyncio.sleep(min(
                    item.test_delay_seconds,
                    max(0.0, item.expires_at - self.clock()),
                ))
            if item.test_mode == "critical_content":
                await self._send(pending, "wake")
                if await self._wait(pending, self.grace_seconds):
                    await self._mark_recovered(pending)
                    return
                await self._send(pending, "content")
            else:
                await self._send(pending, "wake")
            # A diagnostic has one bounded sequence. Expiry never schedules
            # another cloud send, including when the device remains offline.
            if await self._wait(pending, item.expires_at - self.clock()):
                await self._mark_recovered(pending)
            return
        pending.generation = self.direct(item)
        await self.ledger.direct_state(
            item.profile, item.device, "connected" if pending.generation else "disconnected"
        )
        await self._observe(pending, "direct", "queued" if pending.generation else "unavailable")
        if pending.generation and await self._wait(pending, self.ack_seconds):
            await self._mark_recovered(pending)
            return
        if pending.superseded:
            # A newer delivery for this incident took over; nothing to judge.
            return
        if pending.generation:
            await self.ledger.direct_state(item.profile, item.device, "stale")
        if not self._eligible(pending):
            await self._observe(pending, "wake", "suppressed")
            # Local Only still retains the direct outbox until its deadline.
            await self._wait(pending, item.expires_at - self.clock())
            return
        route = self._cloud_route(item)
        features = self.features(item)
        context = _native_envelope(item).get("context")
        # Collection is the last tier: the person chose to wait for this kind
        # of alert, or the push budget or gateway kept it from going.
        if (route == "none" and self.collect is not None
                and classify_delivery(item) == "visible" and VISIBLE_CONTENT_FEATURE in features
                and collects_routine_alerts(features)
                and not (isinstance(context, dict) and context.get("test") is True)):
            try:
                pending.queued_for_collection = await self.collect(item)
            except Exception:
                _LOGGER.warning("RUBISE could not queue a routine alert for collection; trying push")
            if not pending.queued_for_collection:
                route = self._cloud_route(item, allow_collection=False)
        if route == "content" and is_location_request(item):
            # The request itself goes by high-priority push. If the gateway
            # sent nothing, the older wake is still worth trying.
            status = await self._send_once(pending, "content", retry=False)
            if (status is None or status in CLOUD_NOT_SENT) and not pending.acknowledged.is_set():
                await self._send(pending, "wake")
        elif route == "content":
            # The phone has no live connection: the alert itself goes by
            # high-priority push instead of a wake that Doze can hold back.
            await self._send(pending, "content")
            if pending.content_rejected:
                await self._send(pending, "wake")
        elif route == "legacy":
            # Entry-delay deadlines may make a wake/grace cycle counterproductive.
            urgent = item.critical and item.expires_at - self.clock() <= self.grace_seconds
            if not urgent:
                await self._send(pending, "wake")
            if item.critical:
                grace = min(self.grace_seconds, self.ledger.wake_grace_remaining(item))
                if await self._wait(pending, grace):
                    await self._mark_recovered(pending)
                    return
                await self._send(pending, "content")
        if await self._wait(pending, item.expires_at - self.clock()):
            await self._mark_recovered(pending)

    async def close(self):
        self.closed = True
        tasks = [p.task for p in self.pending.values() if p.task]
        for task in tasks:
            task.cancel()
        await asyncio.gather(*tasks, return_exceptions=True)
