"""Native notifications on the existing authenticated RUBISE subscription."""
from __future__ import annotations

import asyncio
from copy import deepcopy
from dataclasses import replace
from datetime import datetime, timezone
import logging
import secrets
import time

from .mobile_cloud_diagnostics import CloudTestLedger, CloudTestLimitError
from .mobile_delivery import (
    CATCHUP_FEATURE, CRITICAL_EVENTS, DELIVERY_FEATURES, ENTRY_DELAY_EVENTS, NATURAL_DELIVERY_FEATURE,
    PANEL_CATCHUP_FEATURE, PUSH_FALLBACK_LEVELS, VISIBLE_CONTENT_FEATURE,
    _native_envelope, classify_delivery, collects_routine_alerts, is_urgent_visible,
    DeliveryLedger, DirectFirstDelivery, NotificationDelivery, opaque_key,
    NOTIFICATION_TEST_TITLE as TEST_TITLE, NOTIFICATION_TEST_BODY as TEST_BODY,
)
from .mobile_delivery_catchup import is_duress
from .mobile_delivery_outbox import DeliveryOutbox
from .user_absence import covered_target_ids, is_sos_delivery, is_user_absent
from .mobile_protocol import MobileProtocolError
from .storage_transaction import storage_config_transaction

_LOGGER = logging.getLogger(__name__)

TEST_MODES = frozenset({"wake_recovery", "critical_content", "offline_guard"})
# Consecutive alarm alerts a phone leaves unconfirmed before the admin is told.
UNCONFIRMED_ALERT_THRESHOLD = 3
# A phone's clock may differ a little from Home Assistant's.
RECEIPT_CLOCK_GRACE_SECONDS = 60
# Repair notices about one phone; each ends in the phone's opaque key.
PHONE_NOTICES = (
    "native_notifications_unconfirmed_", "native_phone_check_in_overdue_", "native_phone_replaced_",
    "native_notifications_blocked_", "native_alarm_channel_blocked_", "native_location_approximate_",
)


CHECK_IN_WATCH_SECONDS = 300
# How long a phone that reconnected during an alarm has to confirm the alert.
REOFFER_SECONDS = 300
MAX_OPEN_ALERTS = 128
# Routine alerts kept in full per phone until it next checks in; the stored
# catch-up row holds no more than 24 either.
MAX_ROUTINE_WAITING = 24
# Older than this, a routine alert arrives quietly as an earlier alert.
ROUTINE_FRESH_SECONDS = 7200


def _is_test_delivery(payload) -> bool:
    """A test send: it belongs to no incident and is never a missed alert."""
    data = payload.get("data") if isinstance(payload, dict) else None
    envelope = data.get("rubise_native_envelope") if isinstance(data, dict) else None
    context = envelope.get("context") if isinstance(envelope, dict) else None
    return isinstance(context, dict) and context.get("test") is True


def _recent(created_at, now: float) -> bool:
    """Young enough to be shown as a fresh alert rather than an old one."""
    try:
        created = datetime.fromisoformat(str(created_at).replace("Z", "+00:00"))
    except ValueError:
        return False
    if created.tzinfo is None:
        return False
    return now - created.timestamp() <= ROUTINE_FRESH_SECONDS


def _is_resolve_payload(payload) -> bool:
    """An incident resolve: it removes an alert and can never raise one."""
    data = payload.get("data") if isinstance(payload, dict) else None
    envelope = data.get("rubise_native_envelope") if isinstance(data, dict) else None
    return (isinstance(envelope, dict) and envelope.get("resolve") is True
            and envelope.get("event_type") == "incident_resolved")


def _parsed(value) -> datetime | None:
    try:
        parsed = datetime.fromisoformat(str(value).replace("Z", "+00:00"))
    except ValueError:
        return None
    return parsed if parsed.tzinfo else None


def _replaces(newer, older) -> bool:
    """Whether one person's phone came back as ``newer`` and ``older`` went silent before that."""
    if newer is older or older.get("usage_profile") != "personal" or not older.get("assigned_user_id"):
        return False
    if any(newer.get(field) != older.get(field) for field in (
            "device_name", "platform", "usage_profile", "assigned_user_id", "ha_user_id")):
        return False
    silent_since, added, seen = (
        _parsed(older.get("last_seen_at")), _parsed(newer.get("created_at")), _parsed(newer.get("last_seen_at")))
    return bool(silent_since and added and seen and silent_since < added <= seen)


class NativeDeliveryBridge:
    def __init__(self, manager):
        self.manager = manager
        self.coordinator = None
        self.lock = asyncio.Lock()
        self._closed = False
        self.enabled_profiles: set[str] = set()
        self.cloud = None
        self.test_ledger = None
        self.catchup_store = None
        self.check_in_watch = None
        self.overdue_phones: set[tuple[str, str]] = set()
        # Phones whose own check-in says Android is hiding their alarm alerts.
        self.alarm_channel_blocked: set[tuple[str, str]] = set()
        # Phones whose own check-in says RUBISE has approximate location only.
        # Kept in memory: the next check-in restores it after a restart.
        self.location_approximate: set[tuple[str, str]] = set()
        self.location_approximate_notices: set[tuple[str, str]] = set()
        self.activity_recorded: dict[tuple[str, str], float] = {}
        self.test_grants = {}
        self.ready_sequence = 0
        # Alarm alerts in a row that ended unconfirmed, and when each expired.
        self.unconfirmed_alerts: dict[tuple[str, str], dict[str, float]] = {}
        self.unconfirmed_notices: dict[tuple[str, str], str] = {}
        # A notice can outlive a reload of RUBISE, but this memory doesn't.
        self.confirmed_phones: set[tuple[str, str]] = set()
        self.replaced_phones: set[tuple[str, str]] = set()
        # The newest unconfirmed alarm per phone and incident. Only a phone
        # that was sent the incident has an entry, so a reconnect cannot widen
        # who receives it.
        self.open_alerts: dict[tuple[str, str, str], NotificationDelivery] = {}
        self._missed_tasks: set[asyncio.Task] = set()
        # Routine alerts waiting for an app that collects them itself, exactly
        # as a push would have carried them. Memory only: after a restart the
        # stored row still arrives, in its quieter catch-up form.
        self.routine_deliveries: dict[tuple[str, str], dict[str, NotificationDelivery]] = {}

    async def initialize(self):
        async with self.lock:
            if self._closed:
                raise MobileProtocolError("notification_delivery_unavailable")
            if self.coordinator is not None:
                return
            try:
                ledger = await DeliveryLedger.create(self.manager.hass)
                from .mobile_cloud_transport import HouseholdCloudTransport
                self.cloud = await HouseholdCloudTransport.create(self.manager)
                self.enabled_profiles.update(row["profile"] for row in self.cloud.state.data["destinations"].values())
                ledger.protected_episodes = self.active_episode_keys
                outbox = await DeliveryOutbox.create(self.manager.hass)
                self.test_ledger = await CloudTestLedger.create(self.manager.hass)
                self.coordinator = DirectFirstDelivery(ledger, self.direct, self.send_cloud, self.policy,
                                                       outbox=outbox, observe=self.record_attempt,
                                                       features=self.delivery_features,
                                                       missed=self.remember_missed,
                                                       collect=self.remember_missed,
                                                       discard_collected=self._discard_collected)
                from .mobile_delivery_catchup import MissedAlertStore
                try:
                    self.catchup_store = await MissedAlertStore.create(self.manager.hass)
                except Exception:  # noqa: BLE001 - delivery must survive without catch-up
                    _LOGGER.warning("RUBISE missed-alert store is unavailable")
                else:
                    self.check_in_watch = asyncio.create_task(self._watch_check_ins())
                self._report_store_health(ledger, outbox)
                # Anything that expired while HA was down never got its outcome.
                for item in outbox.expired():
                    self._remember_open_alert(item)
                    await self._retire_outbox_item(outbox, item)
                await self._prune_missed()
                for item in outbox.restore():
                    record = self.manager.devices.get_by_profile(item.profile)
                    if (record and record.get("status") == "active" and record.get("device_id") == item.device
                            and self.relevant(item) and self.cloud.authorized(item.profile, item.device)):
                        # Restart never repeats a cloud attempt or a diagnostic.
                        # An alarm that never reached its cloud step still gets one.
                        self.coordinator.submit(item, direct_only=(
                            item.test_mode is not None or ledger.attempted(item)
                            or (not item.critical and self.coordinator._cloud_route(item) != "content")))
                        self._remember_open_alert(item)
                    else:
                        # An alarm that ended during the restart was still missed.
                        await self._retire_outbox_item(outbox, item)
                try:
                    await self._seed_alarm_recipients_from_history(ledger)
                except Exception:  # noqa: BLE001 - history must not hold up native delivery
                    _LOGGER.warning("RUBISE could not recover recipients for the active alarm")
            except BaseException:
                await self._close_resources()
                raise

    async def _retire_outbox_item(self, outbox, item) -> None:
        await self._remember_alarm_recipient(item)
        await self._keep_missed(item)
        try:
            await outbox.remove(item)
        except Exception:  # noqa: BLE001 - unrelated alerts must still be deliverable
            _LOGGER.warning("RUBISE could not remove a retired notification from the outbox")

    async def _keep_missed(self, item) -> None:
        try:
            await self.remember_missed(item)
        except Exception:  # noqa: BLE001 - startup must not depend on catch-up
            _LOGGER.warning("RUBISE could not keep a missed alert for this phone's next check-in")

    def _report_store_health(self, ledger, outbox):
        """Tell the admin when a damaged delivery store had to be repaired."""
        dropped = int(getattr(ledger, "quarantined", 0) or 0) + int(getattr(outbox, "quarantined", 0) or 0)
        try:
            from homeassistant.helpers import issue_registry as ir

            if dropped:
                ir.async_create_issue(
                    self.manager.hass, "home_alarm", "native_notification_store_recovered",
                    is_fixable=False, severity=ir.IssueSeverity.WARNING,
                    translation_key="native_notification_store_recovered",
                    translation_placeholders={"dropped": str(dropped)},
                )
            else:
                ir.async_delete_issue(self.manager.hass, "home_alarm", "native_notification_store_recovered")
        except Exception:
            _LOGGER.warning("RUBISE could not update the notification store repair notice")

    def active_episode_keys(self):
        alarm, sos, _ = self.manager._current_incident_identity()
        return {opaque_key(row["profile"], row["device"], episode)
                for row in self.cloud.state.data["destinations"].values()
                for episode in (alarm, sos) if episode}

    def relevant(self, item):
        if not item.authority or item.authority != self.delivery_authority(item.profile, item.device):
            return False
        if item.test_mode in TEST_MODES:
            return True
        if not item.critical:
            return True
        alarm, sos, _ = self.manager._current_incident_identity()
        return bool(item.episode and item.episode in (alarm, sos))

    def delivery_authority(self, profile, device):
        authority = self.cloud.authority(profile, device) if self.cloud else None
        return opaque_key(authority, self.manager.devices.server_generation) if authority else None

    async def async_setup(self):
        await self.initialize()

    async def async_teardown(self):
        async with self.lock:
            await self._close_resources()

    def features_for(self, profile, device_id) -> frozenset:
        """What the installed app declared; a changed app version clears it."""
        record = self.manager.devices.get_by_profile(profile)
        if not isinstance(record, dict) or record.get("device_id") != device_id:
            return frozenset()
        stored = record.get("delivery_features")
        if not isinstance(stored, dict) or not stored.get("app_version") \
                or stored.get("app_version") != record.get("app_version"):
            return frozenset()
        features = stored.get("features")
        features = frozenset(value for value in features if value in DELIVERY_FEATURES) \
            if isinstance(features, list) else frozenset()
        if record.get("usage_profile") == "shared_alarm_interface" and PANEL_CATCHUP_FEATURE not in features:
            # Older apps announce check-ins on an Alarm Panel too, but can't do them there.
            return features - {CATCHUP_FEATURE, NATURAL_DELIVERY_FEATURE}
        return features

    def delivery_features(self, item) -> frozenset:
        features = self.features_for(item.profile, item.device)
        # A collecting phone still needs push if we cannot keep its alerts.
        if self.catchup_store is None:
            return features - {NATURAL_DELIVERY_FEATURE}
        return features

    async def _remember_delivery_features(self, device_id, features) -> None:
        storage = self.manager.storage
        async with storage_config_transaction(storage):
            record = self.manager.devices.data.get("devices", {}).get(device_id)
            if not isinstance(record, dict) or not record.get("app_version"):
                return
            value = {"app_version": record["app_version"],
                     "features": sorted(set(features) & DELIVERY_FEATURES)}
            previous = record.get("delivery_features")
            if previous == value:
                return
            record["delivery_features"] = value
            try:
                await storage.save(emit_config_changed=False, include_history=False,
                                   changed_domains={"mobile_app"}, change_source="mobile_delivery",
                                   operation="mobile_delivery_features")
            except Exception:
                if previous is None:
                    record.pop("delivery_features", None)
                else:
                    record["delivery_features"] = previous
                raise

    @staticmethod
    def _missed_owner(record) -> str:
        """Missed alerts stay with this person on this device epoch."""
        return opaque_key(str(record.get("assigned_user_id") or ""), str(record.get("security_epoch", 0)))

    def _history_previews(self) -> bool:
        notifications = self.manager.storage.data.get("notifications")
        history = notifications.get("history") if isinstance(notifications, dict) else None
        return isinstance(history, dict) and history.get("store_message_preview") is True

    async def remember_missed(self, item) -> bool:
        store = self.catchup_store
        if (store is None or item.test_mode is not None or _is_test_delivery(item.payload)
                or classify_delivery(item) == "background"
                or CATCHUP_FEATURE not in self.features_for(item.profile, item.device)):
            return False
        record = self.manager.devices.get_by_profile(item.profile)
        if not record or record.get("status") != "active" or record.get("device_id") != item.device:
            return False
        # The label below is the phone's current owner, so an alert sent under
        # an earlier assignment must not be stored with it.
        if item.authority != self.delivery_authority(item.profile, item.device):
            return False
        routine = self._collected_routine(item)
        owner = self._missed_owner(record)
        await store.add(item, owner=owner, previews=self._history_previews(),
                        allow_recovery=routine and not is_urgent_visible(item))
        stored = self.catchup_store is store and store.contains(
            item.profile, item.device, owner, item.delivery,
        )
        if stored and routine:
            waiting = self.routine_deliveries.setdefault((item.profile, item.device), {})
            waiting[item.delivery] = item
            while len(waiting) > MAX_ROUTINE_WAITING:
                waiting.pop(next(iter(waiting)))
        return stored

    def _collected_routine(self, item) -> bool:
        """A routine alert this phone's app collects itself at its next contact."""
        return (not item.critical and classify_delivery(item) == "visible"
                and item.test_mode is None and not _is_test_delivery(item.payload)
                and not is_duress(_native_envelope(item))
                and collects_routine_alerts(self.features_for(item.profile, item.device)))

    def _routine_envelopes(self, profile, device_id, owner, rows) -> dict[str, dict]:
        """Full alerts for the routine rows in this answer; forgets the rest.

        Only alerts still stored for this phone's current owner are kept, so a
        reassigned phone never receives the previous person's alerts.
        """
        key = (profile, device_id)
        waiting = self.routine_deliveries.get(key, {})
        wanted = {row["delivery"] for row in rows}
        found = {delivery: _native_envelope(item) for delivery, item in waiting.items() if delivery in wanted}
        if self.coordinator is not None:
            for pending in tuple(self.coordinator.pending.values()):
                item = pending.item
                if (item.profile, item.device) == key and item.delivery in wanted \
                        and self._collected_routine(item):
                    found.setdefault(item.delivery, deepcopy(_native_envelope(item)))
        stored = {row["delivery"] for row in self.catchup_store.rows(profile, device_id, owner)} \
            if waiting else set()
        kept = {delivery: item for delivery, item in waiting.items() if delivery in stored}
        if kept:
            self.routine_deliveries[key] = kept
        else:
            self.routine_deliveries.pop(key, None)
        return found

    async def _keep_phone_registered(self, record) -> None:
        """A signed check-in is real use, so maintenance must not retire this phone."""
        key = (record.get("profile_id"), record.get("device_id"))
        now = self.catchup_store.clock()
        try:
            days = int(self.manager.devices.registration_settings()["inactive_days"])
        except Exception:  # noqa: BLE001 - the shortest allowed window is the safe choice
            days = 1
        if now - self.activity_recorded.get(key, 0) < min(43200, days * 43200):
            return
        try:
            await self.manager.devices.async_record_trusted_activity(
                record["profile_id"], record["ha_user_id"], operation="notification_check_in")
            self.activity_recorded[key] = now
        except Exception:  # noqa: BLE001 - the check-in itself still succeeded
            _LOGGER.debug("RUBISE could not record this phone's check-in as activity")

    async def forget_missed(self, profile, device, delivery) -> None:
        """A receipt proved the phone has this alert, however late it arrived."""
        self._close_open_alert(profile, device, delivery)
        key = (profile, device)
        waiting = self.routine_deliveries.get(key)
        if waiting is not None:
            waiting.pop(delivery, None)
            if not waiting:
                self.routine_deliveries.pop(key, None)
        if self.catchup_store is not None:
            await self.catchup_store.remove(profile, device, [delivery])

    async def _discard_collected(self, item) -> None:
        await self.forget_missed(item.profile, item.device, item.delivery)

    async def _watch_check_ins(self) -> None:
        while True:
            await asyncio.sleep(CHECK_IN_WATCH_SECONDS)
            await self._prune_missed()
            try:
                self.refresh_phone_notices()
                self.refresh_check_in_issues()
                self._drop_stale_notices()
            except Exception:  # noqa: BLE001 - a repair notice never affects delivery
                _LOGGER.debug("RUBISE could not review phone check-ins")
            try:
                await self._recover_overdue_check_ins()
            except Exception:
                _LOGGER.debug("RUBISE could not recover overdue phone check-ins")

    async def _recover_overdue_check_ins(self) -> None:
        store, coordinator = self.catchup_store, self.coordinator
        if store is None or coordinator is None:
            return
        devices = self.manager.devices.data.get("devices", {})
        for record in tuple(devices.values()):
            if not isinstance(record, dict) or record.get("status") != "active":
                continue
            profile, device = record.get("profile_id"), record.get("device_id")
            if not profile or not device or not collects_routine_alerts(self.features_for(profile, device)):
                continue
            check_in = store.recovery_check_in(profile, device)
            if check_in is None or not coordinator.ledger.recovery_available(profile, device, check_in):
                continue
            owner = self._missed_owner(record)
            waiting = self.routine_deliveries.get((profile, device), {})
            for row in reversed(store.rows(profile, device, owner)):
                if row["critical"] or not row["created_at"]:
                    continue
                now = store.clock()
                fresh = _recent(row["created_at"], now)
                item = waiting.get(row["delivery"]) if fresh else None
                if item is None:
                    item = self._recovery_summary(profile, device, row, fresh)
                if item is None or not self._collected_routine(item) or is_urgent_visible(item):
                    continue
                # Already sent by push when it happened; another would repeat it.
                if coordinator.ledger.attempted(item):
                    continue

                def still_due():
                    return (self.catchup_store is store
                            and store.contains(profile, device, owner, item.delivery)
                            and store.recovery_check_in(profile, device) == check_in)

                recovery = replace(item, expires_at=now + CHECK_IN_WATCH_SECONDS)
                if await coordinator.recover_routine(recovery, check_in, still_due):
                    break

    def _recovery_summary(self, profile, device, row, fresh) -> NotificationDelivery | None:
        recovery = row.get("recovery")
        if recovery is None:
            return None
        privacy = row.get("privacy") or {
            "mode": "generic", "effective_mode": "generic", "classification": "ordinary",
            "public_title": "RUBISE Home Alarm", "public_body": "Open RUBISE for a pending alert.",
            "actions_allowed": False, "media_allowed": False,
        }
        previews = self._history_previews()
        title = (row["title"] if previews else None) or privacy["public_title"]
        body = (row["body"] if previews else None) or privacy["public_body"]
        presentation = row["presentation"] if fresh else {
            "severity": "info", "behavior": "silent", "alarm_stream": False,
        }
        envelope = {
            "schema_version": 2, "profile_id": profile, "notification_id": row["notification"],
            "delivery_id": row["delivery"], "event_type": row["event_type"],
            "created_at": row["created_at"], "title": title, "body": body,
            "privacy": privacy, "presentation": presentation,
        }
        return NotificationDelivery(
            profile, device, row["notification"], row["delivery"], recovery["revision"],
            {"title": title, "message": body, "data": {"rubise_native_envelope": envelope}},
            policy_epoch=recovery["epoch"], authority=recovery["authority"],
        )

    async def _prune_missed(self) -> None:
        store = self.catchup_store
        if store is None:
            return
        try:
            owners = {
                (record["profile_id"], record["device_id"]): self._missed_owner(record)
                for record in self.manager.devices.data.get("devices", {}).values()
                if isinstance(record, dict) and record.get("status") == "active"
                and record.get("profile_id") and record.get("device_id")
            }
            for key, waiting in tuple(self.routine_deliveries.items()):
                owner = owners.get(key)
                stored = {row["delivery"] for row in store.rows(*key, owner)} if owner is not None else set()
                for delivery in waiting.keys() - stored:
                    del waiting[delivery]
                if not waiting:
                    self.routine_deliveries.pop(key, None)
            await store.prune({opaque_key(*key): owner for key, owner in owners.items()})
        except Exception:  # noqa: BLE001 - cleanup is retried on the next pass
            _LOGGER.debug("RUBISE could not clean up stored missed alerts")

    def _pending_rows(self, profile, device_id, owner, known) -> list[dict]:
        """Alerts still in their delivery window; a check-in must not wait for expiry.

        A plain test send from the panel is included while it is still pending,
        so "Send test" shows what a real alert would do on a phone with no live
        connection. It is never kept once its window ends, and an alarm test or
        a diagnostic sequence never comes this way, so a test cannot ring later.
        """
        if self.coordinator is None:
            return []
        from .mobile_delivery_catchup import missed_row

        authority = self.delivery_authority(profile, device_id)
        now = self.catchup_store.clock()
        return [
            missed_row(pending.item, owner=owner, previews=True, now=now)
            for pending in tuple(self.coordinator.pending.values())
            if pending.item.profile == profile and pending.item.device == device_id
            and pending.item.test_mode is None
            and not (_is_test_delivery(pending.item.payload) and pending.item.critical)
            and pending.persisted
            and not pending.acknowledged.is_set() and pending.item.delivery not in known
            and authority and pending.item.authority == authority
            and classify_delivery(pending.item) != "background"
        ]

    def _live_incident_actions(self, profile, device_id) -> dict[str, list]:
        """Buttons of the incident alerts this phone has not confirmed yet.

        They are read from the live alert, never stored with a missed row, so a
        check-in shows the same alert a push would have shown. After a restart
        the stored alert simply has no buttons.
        """
        authority = self.delivery_authority(profile, device_id)
        if not authority:
            return {}
        waiting = [pending.item for pending in tuple(self.coordinator.pending.values())] if self.coordinator else []
        found = {}
        for item in (*self.open_alerts.values(), *waiting):
            envelope = _native_envelope(item)
            privacy, actions = envelope.get("privacy"), envelope.get("actions")
            if ((item.profile, item.device, item.authority) != (profile, device_id, authority)
                    or not item.critical or item.test_mode is not None or is_duress(envelope)
                    or not isinstance(privacy, dict) or privacy.get("actions_allowed") is not True
                    or privacy.get("effective_mode") != "full"
                    or not isinstance(actions, list) or not actions):
                continue
            found[item.delivery] = deepcopy(actions)
        return found

    def refresh_check_in_issues(self) -> None:
        if self.catchup_store is None:
            return
        current = set()
        for record in self.manager.devices.data.get("devices", {}).values():
            if not isinstance(record, dict) or record.get("status") != "active":
                continue
            profile, device = record.get("profile_id"), record.get("device_id")
            if (profile, device) in self.replaced_phones:
                continue
            if (profile and device and CATCHUP_FEATURE in self.features_for(profile, device)
                    and self.catchup_store.is_overdue(profile, device)):
                current.add((profile, device))
                if (profile, device) not in self.overdue_phones:
                    self._report_check_in_overdue(profile, device, True)
        for profile, device in self.overdue_phones - current:
            self._report_check_in_overdue(profile, device, False)
        self.overdue_phones = current
        active = {(record.get("profile_id"), record.get("device_id"))
                  for record in self.manager.devices.data.get("devices", {}).values()
                  if isinstance(record, dict) and record.get("status") == "active"}
        for profile, device in self.alarm_channel_blocked - active:
            self.alarm_channel_blocked.discard((profile, device))
            self._report_alarm_channel_blocked(profile, device, False)
        self.refresh_location_precision_issues()

    def _report_check_in_overdue(self, profile, device, active) -> None:
        issue_id = "native_phone_check_in_overdue_" + opaque_key(device)[:16]
        try:
            from homeassistant.helpers import issue_registry as ir

            if active:
                record = self.manager.devices.get_by_profile(profile) or {}
                ir.async_create_issue(
                    self.manager.hass, "home_alarm", issue_id,
                    is_fixable=False, severity=ir.IssueSeverity.WARNING,
                    translation_key="native_phone_check_in_overdue",
                    translation_placeholders={"device": str(record.get("device_name") or "RUBISE app")[:80]},
                )
            else:
                ir.async_delete_issue(self.manager.hass, "home_alarm", issue_id)
        except Exception:  # noqa: BLE001 - a repair notice never affects delivery
            _LOGGER.debug("RUBISE could not update the phone check-in repair notice")

    def _apply_alarm_channel_state(self, profile, device, state) -> None:
        """Only a phone that reports its channel can raise or clear this notice."""
        key = (profile, device)
        if state == "blocked" and key not in self.alarm_channel_blocked:
            self.alarm_channel_blocked.add(key)
            self._report_alarm_channel_blocked(profile, device, True)
        elif state == "ok" and key in self.alarm_channel_blocked:
            self.alarm_channel_blocked.discard(key)
            self._report_alarm_channel_blocked(profile, device, False)

    def _report_alarm_channel_blocked(self, profile, device, active) -> None:
        issue_id = "native_alarm_channel_blocked_" + opaque_key(device)[:16]
        try:
            from homeassistant.helpers import issue_registry as ir

            if active:
                record = self.manager.devices.get_by_profile(profile) or {}
                ir.async_create_issue(
                    self.manager.hass, "home_alarm", issue_id,
                    is_fixable=False, severity=ir.IssueSeverity.WARNING,
                    translation_key="native_alarm_channel_blocked",
                    translation_placeholders={"device": str(record.get("device_name") or "RUBISE app")[:80]},
                )
            else:
                ir.async_delete_issue(self.manager.hass, "home_alarm", issue_id)
        except Exception:  # noqa: BLE001 - a repair notice never affects delivery
            _LOGGER.debug("RUBISE could not update the blocked alarm channel repair notice")

    def _location_precision_rule_ids(self, record) -> list[str]:
        from .phone_departure_mobile import service_for as departure_service

        return departure_service(self.manager).location_precision_rule_ids(record)

    def _apply_location_precision(self, profile, device, precision) -> None:
        """Only a phone that reports its precision can change this state."""
        if precision == "approximate":
            self.location_approximate.add((profile, device))
        elif precision in ("precise", "unavailable"):
            self.location_approximate.discard((profile, device))
        else:
            return
        self.refresh_location_precision_issues()

    def refresh_location_precision_issues(self) -> None:
        """A notice exists only while an enabled rule depends on an approximate phone."""
        records = {(record.get("profile_id"), record.get("device_id")): record
                   for record in self.manager.devices.data.get("devices", {}).values()
                   if isinstance(record, dict) and record.get("status") == "active"}
        self.location_approximate &= set(records)
        current = set()
        for key in self.location_approximate:
            try:
                if self._location_precision_rule_ids(records[key]):
                    current.add(key)
            except Exception:  # noqa: BLE001 - keep the notice until this can be read
                _LOGGER.debug("RUBISE could not read which rules depend on this phone")
                if key in self.location_approximate_notices:
                    current.add(key)
        for profile, device in current - self.location_approximate_notices:
            self._report_location_approximate(profile, device, True)
        for profile, device in self.location_approximate_notices - current:
            self._report_location_approximate(profile, device, False)
        self.location_approximate_notices = current

    def _report_location_approximate(self, profile, device, active) -> None:
        issue_id = "native_location_approximate_" + opaque_key(device)[:16]
        try:
            from homeassistant.helpers import issue_registry as ir

            if active:
                record = self.manager.devices.get_by_profile(profile) or {}
                ir.async_create_issue(
                    self.manager.hass, "home_alarm", issue_id,
                    is_fixable=False, severity=ir.IssueSeverity.WARNING,
                    translation_key="native_location_approximate",
                    translation_placeholders={"device": str(record.get("device_name") or "RUBISE app")[:80]},
                )
            else:
                ir.async_delete_issue(self.manager.hass, "home_alarm", issue_id)
        except Exception:  # noqa: BLE001 - a repair notice never affects delivery
            _LOGGER.debug("RUBISE could not update the approximate location repair notice")

    async def catch_up(self, profile, device_id, acknowledged, interval_seconds=None,
                       visible_incidents=(), channel_state=None, location_precision=None) -> dict:
        """What this phone missed, with each alert's current relevance."""
        record = self.manager.devices.get_by_profile(profile)
        if (self.catchup_store is None or not record or record.get("status") != "active"
                or record.get("device_id") != device_id):
            raise MobileProtocolError("notification_catchup_unavailable")
        wait = self.catchup_store.retry_after(profile, device_id)
        if wait:
            return {"retry_after": wait}
        await self.catchup_store.remove(profile, device_id, acknowledged)
        for delivery in acknowledged:
            self._close_open_alert(profile, device_id, delivery)
        if self.coordinator is not None:
            for delivery in acknowledged:
                self.confirm_receipt(profile, device_id, delivery, delivery)
        alarm, sos, _ = self.manager._current_incident_identity()
        active = {episode for episode in (alarm, sos) if episode}
        missed = []
        owner = self._missed_owner(record)
        rows = self.catchup_store.rows(profile, device_id, owner)
        rows.extend(self._pending_rows(profile, device_id, owner, {row["delivery"] for row in rows}))
        if self._owner_absent(record):
            # An absent person still gets SOS and the clears that stop an
            # alert, nothing else the alarm system missed.
            rows = [row for row in rows
                    if row["event_type"] == "incident_resolved" or is_sos_delivery(row["event_type"])
                    or (row["critical"] and self._absence_covered(device_id, row["incident"]))]
        # A running alarm first, then clears, which stop an alert still ringing,
        # then older alarms, so a long backlog can never push any of them out.
        def priority(row) -> int:
            if row["critical"] and row["incident"] in active:
                return 0
            if row["event_type"] == "incident_resolved":
                return 1
            return 2 if row["critical"] else 3
        rows = sorted(rows, key=priority)[:24]
        # An entry delay that was disarmed is a normal arrival home, not an alarm.
        real_alarms = {row["incident"] for row in rows
                       if row["critical"] and row["event_type"] not in ENTRY_DELAY_EVENTS}
        ledger = getattr(self.coordinator, "ledger", None)
        routine = self._routine_envelopes(profile, device_id, owner, rows)
        incident_actions = self._live_incident_actions(profile, device_id)
        now = self.catchup_store.clock()
        for row in rows:
            state = "past"
            envelope = routine.get(row["delivery"]) if not row["critical"] else None
            if envelope is not None and _recent(row.get("created_at"), now):
                # Shown as if it had just arrived, buttons included.
                missed.append({key: row[key] for key in ("delivery", "notification", "event_type", "critical")}
                              | {"incident": None, "state": "new", "envelope": envelope})
                continue
            if row["event_type"] == "incident_resolved":
                state = "cleared"
            elif row["critical"]:
                if row["incident"] in active:
                    state = "active"
                elif row["event_type"] in ENTRY_DELAY_EVENTS and row["incident"] not in real_alarms:
                    state = "cleared"
                elif ledger is not None and ledger.episode_was_delivered(profile, device_id, row["incident"]):
                    # This phone already had this alarm, so a reminder it
                    # missed is not news: clear it without a summary.
                    state = "cleared"
                else:
                    state = "ended"
            missed.append({key: row[key] for key in (
                "delivery", "notification", "event_type", "critical", "replacement",
                "created_at", "title", "body", "presentation", "privacy")}
                | {"incident": row["incident"], "state": state})
            actions = incident_actions.get(row["delivery"]) if state == "active" else None
            if actions and row["privacy"] and row["privacy"]["effective_mode"] == "full":
                missed[-1] |= {"actions": actions, "privacy": {**row["privacy"], "actions_allowed": True}}
        await self.catchup_store.checked_in(profile, device_id, interval_seconds)
        if (profile, device_id) in self.overdue_phones:
            self.overdue_phones.discard((profile, device_id))
            self._report_check_in_overdue(profile, device_id, False)
        self._apply_alarm_channel_state(profile, device_id, channel_state)
        self._apply_location_precision(profile, device_id, location_precision)
        await self._keep_phone_registered(record)
        result = {
            "alarm_state": str(getattr(getattr(self.manager, "alarm", None), "alarm_state", None) or "unavailable"),
            "alarm_revision": int(getattr(self.manager, "_revision", 0) or 0),
            "missed": missed,
        }
        if visible_incidents:
            result["ended_incidents"] = self._ended_incidents(visible_incidents)
            # An older app ignores this; a newer one stops its own siren for these.
            result["silenced_incidents"] = self._silenced_incidents(visible_incidents)
            result["checked_at"] = datetime.fromtimestamp(self.catchup_store.clock(), timezone.utc).isoformat(
                timespec="seconds")
        return result

    def _ended_incidents(self, visible) -> list[str]:
        """Which of the incident alerts this phone is showing have ended.

        It only ever repeats IDs the phone named, so it reveals no incident to
        a phone that was never told about one. An alarm alert stays while any
        alarm runs, because a restart can give a running alarm a new ID. An
        unknown state clears nothing.
        """
        from .notification_targets import native_incident_replacement_id

        state = str(getattr(getattr(self.manager, "alarm", None), "alarm_state", None) or "")
        alarm_settled = state == "disarmed" or state.startswith(("armed_", "arming"))
        sos_known, live_sos = False, ""
        try:
            runtime = self.manager.storage.get_sos_runtime()
            if isinstance(runtime, dict):
                if runtime.get("sos_active") is not True:
                    sos_known = True
                elif runtime.get("sos_incident_id"):
                    sos_known = True
                    live_sos = native_incident_replacement_id("sos_triggered", runtime["sos_incident_id"])
        except (AttributeError, TypeError, ValueError):
            sos_known = False
        ended = []
        for replacement in dict.fromkeys(visible):
            if replacement.startswith("rubise_incident_alarm_"):
                certain = alarm_settled
            elif replacement.startswith("rubise_incident_sos_"):
                certain = sos_known and replacement != live_sos
            else:
                certain = False
            if certain:
                ended.append(replacement)
        return ended

    def _silenced_incidents(self, visible) -> list[str]:
        """Which alarm alerts this phone named belong to a still-triggered
        alarm whose siren the household silenced. Like `_ended_incidents` it
        only repeats IDs the phone named."""
        from .notification_targets import native_incident_replacement_id

        alarm = getattr(self.manager, "alarm", None)
        incident = getattr(alarm, "_alarm_incident_id", None)
        if (str(getattr(alarm, "alarm_state", None) or "") != "triggered" or not incident
                or getattr(alarm, "_siren_silenced_incident", None) != incident):
            return []
        silenced = native_incident_replacement_id("alarm_triggered", incident)
        return [silenced] if silenced and silenced in visible else []

    def confirm_receipt(self, profile, device, notification, delivery, displayed_at=None) -> bool:
        """The phone displayed the alert via a route it did not identify."""
        self._forgive_late_receipt((profile, device), delivery, displayed_at)
        if self.coordinator is None:
            return False
        return self.coordinator.confirm_receipt(
            profile=profile, device=device, notification=notification, delivery=delivery)

    async def ready(self, connection, profile, ha_user_id, delivery_features=None):
        device = self.manager.devices.require_for_connection(profile, ha_user_id)
        if device.get("status") != "active":
            raise MobileProtocolError("device_not_active")
        self.manager._require_subscription_authority(connection, profile)
        subscriptions = self.manager._subscriptions.get(connection, {})
        matches = [row for row in subscriptions.values()
                   if row.get("profile_id") == profile and row.get("device_id") == device["device_id"]]
        if len(matches) != 1:
            raise MobileProtocolError("notification_subscription_required")
        await self.initialize()
        if delivery_features is not None:
            try:
                await self._remember_delivery_features(device["device_id"], delivery_features)
            except Exception:  # noqa: BLE001 - legacy routing still delivers
                _LOGGER.warning("RUBISE could not store this phone's delivery features")
        generation = secrets.token_urlsafe(24)
        matches[0]["notification_generation"] = generation
        matches[0]["notification_ha_user_id"] = ha_user_id
        self.ready_sequence += 1
        matches[0]["notification_ready_sequence"] = self.ready_sequence
        self.enabled_profiles.add(profile)
        await self.coordinator.ledger.direct_state(
            profile, device["device_id"], "connected", reconnect=True
        )
        self.coordinator.replay_pending(profile, device["device_id"])
        self._offer_open_alerts(profile, device["device_id"])
        return {"protocol": "direct_first_notifications_v3", "connection_generation": generation,
                "availability": self.coordinator.ledger.availability(profile, device["device_id"])}

    def _remember_open_alert(self, item) -> bool:
        """Keep the newest alarm for this phone until it confirms one.

        Duress stays quiet, so it is left to the silent check-in path. An
        entry delay has its own deadline and is replaced when the alarm fires.
        """
        from .mobile_delivery_catchup import is_duress

        if (not item.critical or not item.episode or item.test_mode is not None
                or item.low_priority or classify_delivery(item) != "alarm"
                or is_duress(_native_envelope(item))):
            return False
        key = (item.profile, item.device, item.episode)
        self.open_alerts.pop(key, None)
        while len(self.open_alerts) >= MAX_OPEN_ALERTS:
            self.open_alerts.pop(next(iter(self.open_alerts)))
        self.open_alerts[key] = item
        return True

    def _close_open_alert(self, profile, device, delivery) -> None:
        for key, item in tuple(self.open_alerts.items()):
            if key[:2] == (profile, device) and item.delivery == delivery:
                del self.open_alerts[key]

    async def _remember_alarm_recipient(self, item) -> None:
        event = str(_native_envelope(item).get("event_type") or "")
        if (self.coordinator is None or not item.critical or item.low_priority
                or not item.episode or not item.authority
                or not event.startswith(("alarm_", "reminder_alarm_"))
                or item.test_mode is not None or _is_test_delivery(item.payload)):
            return

        def is_current():
            alarm, _, _ = self.manager._current_incident_identity()
            return (alarm == item.episode
                    and item.authority == self.delivery_authority(item.profile, item.device))

        await self.coordinator.ledger.remember_alarm_recipients(
            item.episode, {(item.profile, item.device): item.authority}, is_current,
        )

    async def _seed_alarm_recipients_from_history(self, ledger) -> None:
        """Carry forward an alarm already active when this ledger is upgraded."""
        alarm, _, _ = self.manager._current_incident_identity()
        if not alarm:
            return
        from .notification_history import incident_recipient_ids
        from .notification_targets import TARGET_RUBISE_NATIVE_APP, normalize_target_type

        storage = self.manager.storage
        devices = (storage.data.get("notifications") or {}).get("devices") or {}
        authorities = {}
        for target_id in incident_recipient_ids(storage, alarm):
            target = devices.get(target_id)
            if (not isinstance(target, dict)
                    or normalize_target_type(target.get("target_type")) != TARGET_RUBISE_NATIVE_APP):
                continue
            profile = target.get("rubise_profile_id")
            device = target.get("rubise_mobile_device_id")
            authority = self.delivery_authority(profile, device) if profile and device else None
            if authority:
                authorities[profile, device] = authority
        await ledger.remember_alarm_recipients(
            alarm, authorities, lambda: self.manager._current_incident_identity()[0] == alarm,
            preserve_existing=True,
        )

    def has_incident_delivery(self, target, incident, *, legacy_recipient=False) -> bool:
        """Match queued or persisted delivery to the phone's current authority."""
        profile = target.get("rubise_profile_id")
        device = target.get("rubise_mobile_device_id")
        if not profile or not device:
            return False
        authority = self.delivery_authority(profile, device)
        if not authority:
            return False
        item = self.open_alerts.get((profile, device, incident))
        if item is not None and item.authority == authority:
            return True
        if self.coordinator is None:
            return legacy_recipient
        if any(
            delivery.item.profile == profile and delivery.item.device == device
            and delivery.item.episode == incident and delivery.item.authority == authority
            and delivery.item.test_mode is None and not _is_test_delivery(delivery.item.payload)
            and not _is_resolve_payload(delivery.item.payload)
            and (delivery.item.critical or delivery.item.low_priority)
            for delivery in self.coordinator.pending.values()
        ):
            return True
        recorded = self.coordinator.ledger.alarm_recipient_authority(profile, device, incident)
        return recorded == authority if recorded is not None else legacy_recipient

    def _offer_open_alerts(self, profile, device) -> None:
        """Offer a returning phone the alarm it may have missed.

        The original delivery ID is kept, so a phone that already got this
        alert by push or check-in drops it, and the replacement ID keeps it to
        one notification. It goes over the live connection only.
        """
        alarm, sos, _ = self.manager._current_incident_identity()
        # The incident ID outlives an alarm that reset itself to armed, so
        # only a siren that is still triggered counts as live.
        triggered = getattr(getattr(self.manager, "alarm", None), "alarm_state", None) == "triggered"
        active = {episode for episode in (alarm if triggered else None, sos) if episode}
        self.open_alerts = {key: item for key, item in self.open_alerts.items() if key[2] in active}
        waiting = {pending.item.episode for pending in self.coordinator.pending.values()
                   if pending.item.profile == profile and pending.item.device == device
                   and pending.item.critical and not pending.acknowledged.is_set()}
        absent = self._owner_absent(self.manager.devices.get_by_profile(profile))
        for key, item in tuple(self.open_alerts.items()):
            if key[:2] != (profile, device) or key[2] in waiting:
                continue
            envelope = _native_envelope(item)
            if (absent and not is_sos_delivery(envelope.get("event_type"), envelope.get("context"))
                    and not self._absence_covered(device, key[2])):
                continue
            fresh = replace(item, expires_at=time.time() + REOFFER_SECONDS)
            if self.relevant(fresh):
                self.coordinator.submit(fresh, direct_only=True)

    def _reachable(self, profile, device, *, resolve=False) -> bool:
        """Allowed phones get everything; a held phone only an incident resolve."""
        if self.cloud is None:
            return False
        access = getattr(self.cloud, "access", None)
        if resolve and callable(access):
            return access(profile, device) in {"allowed", "held"}
        return self.cloud.authorized(profile, device)

    def handles(self, target):
        profile = target.get("rubise_profile_id")
        return bool(profile and (profile in self.enabled_profiles
                                 or self.manager.devices.get_by_profile(profile) is not None))

    def _owner_absent(self, record) -> bool:
        user_id = (record or {}).get("assigned_user_id") if isinstance(record, dict) else None
        return bool(user_id) and is_user_absent(self.manager.storage, str(user_id))

    def _absence_covered(self, device_id, incident) -> bool:
        """Whether this alarm was sent to this absent person because nobody else was left."""
        covered = covered_target_ids(self.manager.storage, incident)
        devices = (self.manager.storage.data.get("notifications") or {}).get("devices") or {} if covered else {}
        return any(
            isinstance(devices.get(target_id), dict)
            and devices[target_id].get("rubise_mobile_device_id") == device_id
            for target_id in covered
        )

    def drop_queued_for_absence(self, user_id: str) -> int:
        """Stop alerts still queued for a person who just became absent.

        SOS, duress, clears and location requests stay.
        """
        if self.coordinator is None:
            return 0
        devices = (self.manager.devices.data or {}).get("devices", {}) if hasattr(self.manager, "devices") else {}
        phones = {
            str(device_id) for device_id, record in (devices or {}).items()
            if isinstance(record, dict) and str(record.get("assigned_user_id") or "") == str(user_id)
        }
        dropped = 0
        for pending in tuple(self.coordinator.pending.values()):
            item = pending.item
            if item.device not in phones or pending.acknowledged.is_set():
                continue
            payload = item.payload if isinstance(item.payload, dict) else {}
            if "control" in payload or _is_resolve_payload(payload):
                continue
            envelope = (payload.get("data") or {}).get("rubise_native_envelope") or {}
            if is_sos_delivery(str(envelope.get("event_type") or ""), envelope.get("context")):
                continue
            pending.superseded = True
            pending.acknowledged.set()
            dropped += 1
        return dropped

    def pull(self, profile, device, acknowledgments, *, acknowledgments_only=False, notification_only=False):
        """Authenticated background wake recovery, never notification history replay."""
        if self.coordinator is None:
            return {"deliveries": []}
        if self.cloud is None or not self._reachable(profile, device, resolve=True):
            return {"deliveries": []}
        # A held phone may only collect incident resolves.
        held = not self.cloud.authorized(profile, device)
        for ack in acknowledgments:
            pending = self.coordinator.pending.get((profile, device, ack["delivery_id"]))
            if notification_only and pending is not None and "control" in pending.item.payload:
                continue
            self.coordinator.acknowledge(profile=profile, device=device,
                notification=ack["notification_id"], delivery=ack["delivery_id"],
                revision=ack["notification_revision"], generation=ack["connection_generation"])
        if acknowledgments_only:
            return {"deliveries": []}
        deliveries = []
        for pending in tuple(self.coordinator.pending.values()):
            item = pending.item
            if (not pending.persisted or item.profile != profile or item.device != device or item.expires_at <= time.time()
                    or pending.acknowledged.is_set() or not self.relevant(item)
                    or (notification_only and "control" in item.payload)
                    or (held and not _is_resolve_payload(item.payload))):
                continue
            pending.pull_generation = secrets.token_urlsafe(24)
            if item.payload.get("control") == "location_request":
                deliveries.append({"schema_version": 1, "event_type": "location_request",
                    "profile_id": profile, "connection_generation": pending.pull_generation,
                    "notification_id": item.notification, "delivery_id": item.delivery,
                    "notification_revision": item.revision, "request": deepcopy(item.payload["request"])})
                if len(deliveries) == 8:
                    break
                continue
            deliveries.append({"schema_version": 1, "event_type": "notification_delivery",
                "profile_id": profile, "connection_generation": pending.pull_generation,
                "notification_revision": item.revision, "payload": item.payload,
                "expires_at": int(item.expires_at * 1000)})
            if len(deliveries) == 8:
                break
        return {"deliveries": deliveries}

    def direct(self, item):
        if (not self.relevant(item) or self.cloud is None
                or not self._reachable(item.profile, item.device, resolve=_is_resolve_payload(item.payload))):
            return None
        candidates = [(connection, subscription_id, row)
                      for connection, subscriptions in tuple(self.manager._subscriptions.items())
                      for subscription_id, row in tuple(subscriptions.items())
                      if row.get("profile_id") == item.profile and row.get("device_id") == item.device
                      and row.get("notification_generation")]
        # After a network change the oldest socket may be half-open; the most
        # recently readied one is the phone's live connection.
        candidates.sort(key=lambda entry: entry[2].get("notification_ready_sequence", 0), reverse=True)
        for connection, subscription_id, row in candidates:
            try:
                self.manager._require_subscription_authority(connection, item.profile)
                record = self.manager.devices.require_for_connection(item.profile, row["notification_ha_user_id"])
                if record.get("status") != "active" or record["device_id"] != item.device:
                    continue
                frame = {
                    "schema_version": 1, "event_type": "notification_delivery",
                    "profile_id": item.profile, "connection_generation": row["notification_generation"],
                    "notification_revision": item.revision, "payload": item.payload,
                    "expires_at": int(item.expires_at * 1000),
                }
                if item.payload.get("control") == "location_request":
                    frame = {"schema_version": 1, "event_type": "location_request",
                             "request": deepcopy(item.payload["request"])}
                connection.send_event(subscription_id, frame)
                return row["notification_generation"]
            except Exception:
                row.pop("notification_generation", None)
        return None

    def acknowledge(self, connection, message, ha_user_id):
        profile = message["profile_id"]
        device = self.manager.devices.require_for_connection(profile, ha_user_id)
        self.manager._require_subscription_authority(connection, profile)
        generation = message["connection_generation"]
        if device.get("status") != "active" or not any(
                row.get("profile_id") == profile and row.get("device_id") == device["device_id"]
                and row.get("notification_generation") == generation
                for row in self.manager._subscriptions.get(connection, {}).values()):
            raise MobileProtocolError("notification_receipt_scope_mismatch")
        suppressed = message.get("presentation") == "suppressed"
        accepted = self.coordinator is not None and self.coordinator.acknowledge(
            profile=profile, device=device["device_id"], notification=message["notification_id"],
            delivery=message["delivery_id"], revision=message["notification_revision"], generation=generation,
            suppressed=suppressed,
        )
        if accepted:
            self._report_device_presentation(device, suppressed)
        return {"accepted": accepted, "handled": accepted and not suppressed, "display_confirmed": False}

    def _report_device_presentation(self, device, suppressed):
        """Tell the admin when a phone's settings hide RUBISE notifications."""
        issue_id = "native_notifications_blocked_" + opaque_key(device["device_id"])[:16]
        try:
            from homeassistant.helpers import issue_registry as ir

            if suppressed:
                ir.async_create_issue(
                    self.manager.hass, "home_alarm", issue_id,
                    is_fixable=False, severity=ir.IssueSeverity.WARNING,
                    translation_key="native_notifications_blocked",
                    translation_placeholders={"device": str(device.get("device_name") or "RUBISE app")[:80]},
                )
            else:
                ir.async_delete_issue(self.manager.hass, "home_alarm", issue_id)
        except Exception:
            _LOGGER.debug("RUBISE could not update the blocked-notifications repair notice")

    def policy(self, item):
        record = self.manager.devices.get_by_profile(item.profile)
        if not record or record.get("device_id") != item.device or record.get("status") != "active":
            return False, -1
        if self.cloud is None:
            return False, 0
        if _is_resolve_payload(item.payload) and not self.cloud.authorized(item.profile, item.device):
            # A held phone still gets the resolve of an incident it was sent.
            enabled, epoch = self.cloud.policy(item.profile, item.device, allow_held=True)
        else:
            enabled, epoch = self.cloud.policy(item.profile, item.device)
        return enabled and self.relevant(item), epoch

    async def send_cloud(self, item, kind, attempt):
        if self.cloud is not None:
            return await self.cloud.send(item, kind, attempt)
        return {"status": "suppressed"}

    async def record_attempt(self, item, channel, status):
        # The pending delivery covers routing until it settles. Persist the
        # recipient before removing that delivery from the outbox.
        if channel in {"direct", "device"} and status in {"handled", "device_suppressed", "unconfirmed"}:
            await self._remember_alarm_recipient(item)
        if channel in {"direct", "device"} and status == "handled":
            self._close_open_alert(item.profile, item.device, item.delivery)
        # Receipt-only confirmations belong to the receipt timeline. They
        # carry neither a WebSocket/pull acknowledgment nor Firebase provenance.
        if channel != "device":
            from .notification_history import record_notification_delivery_attempt
            await record_notification_delivery_attempt(
                self.manager.storage, item.delivery, channel, status)
        self._track_alert_confirmation(item, channel, status)

    def _track_alert_confirmation(self, item, channel, status):
        """Tell the admin when a phone stops confirming real alarm alerts."""
        if channel not in {"direct", "device"} or item.test_mode is not None:
            return
        key = (item.profile, item.device)
        if status == "handled":
            self.unconfirmed_alerts.pop(key, None)
            if key in self.unconfirmed_notices or key not in self.confirmed_phones:
                self._report_unconfirmed_alerts(key, None)
            self.confirmed_phones.add(key)
        elif status == "unconfirmed" and item.critical:
            missed = self.unconfirmed_alerts.setdefault(key, {})
            missed[item.delivery] = item.expires_at
            while len(missed) > UNCONFIRMED_ALERT_THRESHOLD:
                del missed[next(iter(missed))]
            if len(missed) == UNCONFIRMED_ALERT_THRESHOLD and key not in self.unconfirmed_notices:
                self._review_replaced_phones()
                if key not in self.replaced_phones:
                    self._report_unconfirmed_alerts(key, self._unconfirmed_reason(key))

    def _forgive_late_receipt(self, key, delivery, displayed_at) -> None:
        """An alert shown in time counts, even when its receipt came late.

        One that was only shown afterwards stays counted: the person did miss it.
        """
        missed = self.unconfirmed_alerts.get(key)
        if not missed or delivery not in missed or displayed_at is None:
            return
        if displayed_at > missed[delivery] + RECEIPT_CLOCK_GRACE_SECONDS:
            return
        del missed[delivery]
        if key in self.unconfirmed_notices:
            self._report_unconfirmed_alerts(key, None)

    def _push_is_off(self, key) -> bool:
        state = getattr(self.cloud, "state", None)
        return state is not None and state.policy(*key)[0] is not True

    def _unconfirmed_reason(self, key) -> str:
        return "native_notifications_push_off" if self._push_is_off(key) else "native_notifications_unconfirmed"

    def _report_unconfirmed_alerts(self, key, reason):
        """Show why this phone doesn't confirm alarms, or clear that with ``None``."""
        profile, device = key
        issue_id = "native_notifications_unconfirmed_" + opaque_key(device)[:16]
        if reason:
            self.unconfirmed_notices[key] = reason
        else:
            self.unconfirmed_notices.pop(key, None)
        try:
            from homeassistant.helpers import issue_registry as ir

            if reason:
                record = self.manager.devices.get_by_profile(profile) or {}
                ir.async_create_issue(
                    self.manager.hass, "home_alarm", issue_id,
                    is_fixable=False, severity=ir.IssueSeverity.WARNING,
                    translation_key=reason,
                    translation_placeholders={"device": str(record.get("device_name") or "RUBISE app")[:80]},
                )
            else:
                ir.async_delete_issue(self.manager.hass, "home_alarm", issue_id)
        except Exception:
            _LOGGER.debug("RUBISE could not update the unconfirmed-alerts repair notice")

    def _active_records(self) -> dict[tuple[str, str], dict]:
        return {(record.get("profile_id"), record.get("device_id")): record
                for record in self.manager.devices.data.get("devices", {}).values()
                if isinstance(record, dict) and record.get("status") == "active"
                and record.get("profile_id") and record.get("device_id")}

    def refresh_phone_notices(self) -> None:
        """Drop notices that no longer apply, and explain an old registration."""
        active = self._active_records()
        for key in self.unconfirmed_alerts.keys() - active.keys():
            del self.unconfirmed_alerts[key]
        self.confirmed_phones &= active.keys()
        self._review_replaced_phones(active)
        for key, reason in tuple(self.unconfirmed_notices.items()):
            if key not in active or key in self.replaced_phones:
                self._report_unconfirmed_alerts(key, None)
            elif reason not in ("native_notifications_unconfirmed", self._unconfirmed_reason(key)):
                # Its push service or role was changed, so start counting again.
                self.unconfirmed_alerts.pop(key, None)
                self._report_unconfirmed_alerts(key, None)

    def _drop_stale_notices(self) -> None:
        """Remove notices left by a removed phone, or from before a reload of RUBISE."""
        from homeassistant.helpers import issue_registry as ir

        active = set(self._active_records())
        valid = dict.fromkeys(PHONE_NOTICES, active)
        valid["native_notifications_unconfirmed_"] = active - self.replaced_phones
        valid["native_phone_replaced_"] = self.replaced_phones
        if self.catchup_store is not None:
            valid["native_phone_check_in_overdue_"] = self.overdue_phones
        current = {prefix + opaque_key(device)[:16] for prefix, keys in valid.items() for _profile, device in keys}
        for domain, issue_id in tuple(ir.async_get(self.manager.hass).issues):
            if domain == "home_alarm" and issue_id.startswith(PHONE_NOTICES) and issue_id not in current:
                ir.async_delete_issue(self.manager.hass, "home_alarm", issue_id)

    def _review_replaced_phones(self, active=None) -> None:
        """Find registrations left behind when the app was installed again.

        RUBISE keeps sending alarms to both, because it can't be sure: a person
        may own two phones of the same model. So it only says what to check.
        """
        if active is None:
            active = self._active_records()
        current = {key: record for key, record in active.items()
                   if any(_replaces(other, record) for other in active.values())}
        for key in self.replaced_phones - current.keys():
            self._report_replaced_phone(key, None)
        for key in current.keys() - self.replaced_phones:
            self._report_replaced_phone(key, current[key])
        self.replaced_phones = set(current)

    def _report_replaced_phone(self, key, record) -> None:
        issue_id = "native_phone_replaced_" + opaque_key(key[1])[:16]
        try:
            from homeassistant.helpers import issue_registry as ir
            from homeassistant.util import dt as dt_util

            if record:
                ir.async_create_issue(
                    self.manager.hass, "home_alarm", issue_id,
                    is_fixable=False, severity=ir.IssueSeverity.WARNING,
                    translation_key="native_phone_replaced",
                    translation_placeholders={
                        "device": str(record.get("device_name") or "RUBISE app")[:80],
                        "last_seen": dt_util.as_local(_parsed(record.get("last_seen_at"))).date().isoformat(),
                    },
                )
                ir.async_delete_issue(
                    self.manager.hass, "home_alarm", "native_phone_check_in_overdue_" + opaque_key(key[1])[:16])
            else:
                ir.async_delete_issue(self.manager.hass, "home_alarm", issue_id)
        except Exception:  # noqa: BLE001 - a repair notice never affects delivery
            _LOGGER.debug("RUBISE could not update the old-registration repair notice")

    async def reserve_cloud_test(self, profile, device, mode):
        if mode not in TEST_MODES:
            raise MobileProtocolError("cloud_test_mode_invalid")
        await self.initialize()
        if self.cloud is None or self.cloud.policy(profile, device)[0] is not True:
            raise MobileProtocolError("cloud_transport_unavailable")
        try:
            remaining = await self.test_ledger.reserve()
        except CloudTestLimitError as error:
            raise MobileProtocolError(str(error)) from None
        now = time.time()
        self.test_grants = {key: expires for key, expires in self.test_grants.items() if expires > now}
        self.test_grants[(profile, device, mode)] = now + 30
        return remaining

    def wake_location(self, record, command):
        if self.coordinator is None:
            return False
        profile, device = record["profile_id"], record["device_id"]
        _, epoch = self.cloud.policy(profile, device) if self.cloud else (False, 0)
        identity = "location-" + opaque_key(command["request_id"])
        expires = datetime.fromisoformat(command["deadline"]).timestamp()
        item = NotificationDelivery(profile, device, identity, identity, 1,
            {"control": "location_request", "request": deepcopy(command)}, expires_at=expires, policy_epoch=epoch,
            authority=self.delivery_authority(profile, device))
        return self.coordinator.submit(item)["accepted"]

    def location_handled(self, profile, device, request_id):
        if self.coordinator is None:
            return
        identity = "location-" + opaque_key(request_id)
        pending = self.coordinator.pending.get((profile, device, identity))
        if pending and pending.item.payload.get("control") == "location_request":
            pending.acknowledged.set()

    def submit(self, target, payload):
        profile = str(target.get("rubise_profile_id") or "")
        device = self.manager.devices.get_by_profile(profile)
        # An incident's resolve also reaches a phone that got the incident and
        # has since been switched off or held; nothing else does.
        resolve = _is_resolve_payload(payload)
        if (self.coordinator is None or self.cloud is None
                or not device or device.get("status") != "active"
                or not self._reachable(profile, device["device_id"], resolve=resolve)
                or (target.get("enabled") is not True and not resolve)
                or target.get("rubise_mobile_device_id") != device.get("device_id")):
            return {"accepted": False, "status": "target_unavailable"}
        envelope = payload["data"]["rubise_native_envelope"]
        if envelope.get("profile_id") != profile:
            return {"accepted": False, "status": "delivery_profile_mismatch"}
        notification = str(envelope.get("notification_id") or "")
        delivery = str(envelope.get("delivery_id") or "")
        if not notification or not delivery:
            return {"accepted": False, "status": "delivery_identity_missing"}
        test_mode = str((envelope.get("context") or {}).get("cloud_test_mode") or "")
        if test_mode and test_mode not in TEST_MODES:
            return {"accepted": False, "status": "cloud_test_mode_invalid"}
        if test_mode and self.test_grants.pop((profile, device["device_id"], test_mode), 0) <= time.time():
            return {"accepted": False, "status": "cloud_test_not_reserved"}
        # A test of an alarm message has no incident, so it would be held back
        # as stale and never sent. It goes as a plain test notice instead: it
        # cannot ring, offer alarm actions, or replace a real alert.
        original = envelope
        alarm_test = not test_mode and _is_test_delivery(payload) and original.get("event_type") in CRITICAL_EVENTS
        if test_mode or alarm_test:
            envelope = {key: deepcopy(envelope[key]) for key in (
                "schema_version", "notification_id", "delivery_id", "profile_id", "created_at",
                "requested_severity", "language", "privacy") if key in envelope}
            envelope.update(event_type="notification_test", notification_type="notification_test",
                            title=TEST_TITLE, body=TEST_BODY, message=TEST_BODY, actions=[], media=[],
                            context={"test": True, "cloud_test_mode": test_mode} if test_mode else
                            {"test": True, "source": str(original["context"].get("source") or "")})
            if alarm_test:
                behavior = (original.get("presentation") or {}).get("behavior")
                envelope.update(requested_severity="high", presentation={
                    "severity": "high", "alarm_stream": False,
                    # Never louder than the alert it stands in for.
                    "behavior": behavior if behavior in {"sound", "vibrate", "silent"} else "vibrate",
                })
            if isinstance(envelope.get("privacy"), dict):
                envelope["privacy"].update(actions_allowed=False, media_allowed=False,
                                           public_title=TEST_TITLE, public_body=TEST_BODY)
            payload = {"title": TEST_TITLE, "message": TEST_BODY,
                       "data": {"rubise_native_envelope": envelope}}
        event = envelope.get("event_type")
        entry = event in ENTRY_DELAY_EVENTS
        critical = test_mode == "critical_content" or event in CRITICAL_EVENTS
        resolve = envelope.get("resolve") is True and event == "incident_resolved"
        episode = str(envelope.get("incident_id") or "") or None
        if critical and episode is None:
            alarm, sos, _ = self.manager._current_incident_identity()
            episode = sos if str(event).startswith("sos_") else alarm
        if test_mode == "critical_content":
            episode = "cloud-test-" + notification
        # A resolve waits up to ten minutes for an offline phone to reconnect.
        visible_content = VISIBLE_CONTENT_FEATURE in self.features_for(profile, device["device_id"])
        ttl = 600 if str(event).startswith("sos_") or resolve else 300 if critical or visible_content else 90
        try:
            created = datetime.fromisoformat(envelope["created_at"].replace("Z", "+00:00"))
            if created.tzinfo is None:
                raise ValueError()
            expires = min(time.time(), created.timestamp()) + ttl
            if entry:
                timing = self.manager._transition_timing("pending")
                if not timing or timing.get("kind") != "entry":
                    return {"accepted": False, "status": "entry_delay_expired"}
                expires = min(expires, datetime.fromisoformat(timing["deadline"]).timestamp())
        except (ValueError, KeyError, TypeError):
            return {"accepted": False, "status": "delivery_timestamp_invalid"}
        enabled, epoch = self.cloud.policy(profile, device["device_id"]) if self.cloud else (False, 0)
        settings = target.get("settings") if isinstance(target.get("settings"), dict) else {}
        push_fallback = settings.get("push_fallback")
        if push_fallback not in PUSH_FALLBACK_LEVELS:
            push_fallback = "important"
        item = NotificationDelivery(profile, device["device_id"], notification, delivery, 1,
                                    deepcopy(payload), critical, episode, expires, epoch,
                                    test_mode or None,
                                    15.0 if test_mode == "offline_guard" else 0,
                                    authority=self.delivery_authority(profile, device["device_id"]),
                                    low_priority=entry, push_fallback=push_fallback)
        context = envelope.get("context") or {}
        direct_diagnostic = (context.get("test") is True
                             and context.get("source") == "mobile_self_test"
                             and not test_mode)
        if critical and not test_mode and context.get("test") is not True and not self.relevant(item):
            # It could not be sent anyway. The person may still have missed it.
            task = asyncio.create_task(self._keep_missed(item))
            self._missed_tasks.add(task)
            task.add_done_callback(self._missed_tasks.discard)
            return {"accepted": False, "status": "incident_ended"}
        result = self.coordinator.submit(item, direct_only=direct_diagnostic)
        if result.get("accepted") and not direct_diagnostic:
            self._remember_open_alert(item)
        return result

    async def close(self):
        self._closed = True
        async with self.lock:
            await self._close_resources()

    async def _close_resources(self):
        watch, self.check_in_watch = self.check_in_watch, None
        coordinator, self.coordinator = self.coordinator, None
        cloud, self.cloud = self.cloud, None
        self.test_ledger = self.catchup_store = None
        self.enabled_profiles.clear()
        self.open_alerts.clear()
        self.routine_deliveries.clear()
        if watch is not None:
            watch.cancel()
            await asyncio.gather(watch, return_exceptions=True)
        if self._missed_tasks:
            await asyncio.gather(*tuple(self._missed_tasks), return_exceptions=True)
        try:
            if coordinator is not None:
                await coordinator.close()
        finally:
            if cloud is not None:
                await cloud.close()


def service_for(manager):
    service = getattr(manager, "_native_delivery_bridge", None)
    if service is None:
        service = NativeDeliveryBridge(manager)
        manager._native_delivery_bridge = service
    return service
