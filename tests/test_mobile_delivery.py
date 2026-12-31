"""Direct-first policy tests without HA, FCM, wall-clock sleeps, or alarm actions."""
from __future__ import annotations

import asyncio
from copy import deepcopy
from dataclasses import replace
import importlib.util
from pathlib import Path
import sys
import unittest

spec = importlib.util.spec_from_file_location("_mobile_delivery_policy", (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm") / "mobile_delivery.py")
module = importlib.util.module_from_spec(spec)
sys.modules[spec.name] = module
spec.loader.exec_module(module)


class DeliveryTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.now = 1_800_000_000.0
        self.saved = module.DeliveryLedger.empty()
        self.fail_save = False
        self.sends = []
        self.generation = None
        self.cloud_enabled = True
        self.epoch = 1
        self.direct_items = []
        self.ledger = module.DeliveryLedger(self.saved, self.save, lambda: self.now)
        self.manager = module.DirectFirstDelivery(
            self.ledger, self.direct, self.cloud,
            lambda _: (self.cloud_enabled, self.epoch), clock=lambda: self.now,
            ack_seconds=.001, grace_seconds=0,
        )

    async def asyncTearDown(self):
        await self.manager.close()

    async def save(self, data):
        if self.fail_save:
            raise OSError("simulated persistence failure")
        self.saved = deepcopy(data)

    def direct(self, item):
        self.direct_items.append(item)
        return self.generation

    async def cloud(self, item, kind, attempt):
        self.assertIn(attempt, self.saved["attempts"])
        self.sends.append((item, kind, attempt))

    def item(self, number=1, **changes):
        return module.NotificationDelivery("profile", "device", f"notification-{number}",
                                           f"delivery-{number}", 1, {"message": "private"},
                                           expires_at=self.now + 90, policy_epoch=1, **changes)

    async def advance(self):
        for _ in range(10):
            await asyncio.sleep(.002)

    def ack(self, item, **changes):
        values = dict(profile=item.profile, device=item.device, notification=item.notification,
                      delivery=item.delivery, revision=item.revision, generation=self.generation)
        return self.manager.acknowledge(**(values | changes))

    async def test_alarms_and_resolves_do_not_wait_for_hanging_push_servers(self):
        hang, active, peak = asyncio.Event(), [0], [0]
        self.addCleanup(hang.set)

        async def cloud(item, kind, attempt):
            self.sends.append((item, kind, attempt))
            active[0] += 1
            peak[0] = max(peak[0], active[0])
            try:
                if item.device.startswith("dead"):
                    await hang.wait()
            finally:
                active[0] -= 1
        self.manager.cloud = cloud

        def on(device, number, **changes):
            return replace(self.item(number, **changes), device=device)
        number = 0
        for phone in range(5):
            for _ in range(3):
                number += 1
                self.manager.submit(on(f"dead-{phone}", number))
            for _ in range(3):
                number += 1
                self.manager.submit(on(f"dead-{phone}", number, critical=True, episode=f"incident-{number}"))
        await self.advance()
        self.manager.submit(on("healthy", 100, critical=True, episode="incident"))
        self.manager.submit(on("dead-0", 101))
        await self.advance()
        self.assertIn("healthy", [item.device for item, _, _ in self.sends])
        self.manager.submit(replace(self.resolve_item(), device="cleared"))
        await self.advance()
        self.assertIn("cleared", [item.device for item, _, _ in self.sends])
        self.assertLessEqual(peak[0], module.ROUTINE_CLOUD_SENDS[0] + module.URGENT_CLOUD_SENDS[0])

    async def test_one_hanging_phone_leaves_routine_slots_for_others(self):
        hang = asyncio.Event()
        self.addCleanup(hang.set)

        async def cloud(item, kind, attempt):
            self.sends.append((item, kind, attempt))
            if item.device == "dead":
                await hang.wait()
        self.manager.cloud = cloud
        for number in range(1, 10):
            self.manager.submit(replace(self.item(number), device="dead"))
        await self.advance()
        self.manager.submit(replace(self.item(20), device="healthy"))
        await self.advance()
        self.assertEqual({"dead", "healthy"}, {item.device for item, _, _ in self.sends})

    async def test_acknowledged_direct_uses_no_cloud(self):
        observations = []
        async def observe(_, channel, status):
            observations.append((channel, status))
        self.manager.observe = observe
        self.generation = "connection-1"
        item = self.item()
        self.manager.submit(item)
        await asyncio.sleep(0)
        self.assertTrue(self.ack(item))
        self.assertTrue(self.manager.confirm_receipt(
            profile=item.profile, device=item.device, notification=item.delivery, delivery=item.delivery))
        await self.advance()
        self.assertEqual([], self.sends)
        self.assertFalse(self.saved["attempts"])
        self.assertEqual([("direct", "queued"), ("direct", "handled")], observations)

    async def test_attempt_observation_is_bounded_truthful_and_non_authoritative(self):
        observations = []
        async def observe(item, channel, status):
            observations.append((channel, status))
        async def cloud(item, kind, attempt):
            return {"status": "accepted_by_fcm", "unsafe_extra": "not propagated"}
        self.manager.observe = observe
        self.manager.cloud = cloud
        item = self.item()
        self.manager.submit(item)
        await self.advance()
        self.assertIn(("direct", "unavailable"), observations)
        self.assertIn(("wake", "accepted_by_fcm"), observations)
        self.assertFalse(self.manager.pending[(item.profile, item.device, item.delivery)].acknowledged.is_set())

    async def test_history_failure_does_not_repeat_provider_send(self):
        async def fail(*_):
            raise OSError("history unavailable")
        self.manager.observe = fail
        self.manager.submit(self.item())
        await self.advance()
        self.assertEqual(1, len(self.sends))

    async def test_offline_guard_is_exactly_one_wake_without_retry(self):
        self.manager.submit(self.item(
            test_mode="offline_guard", test_delay_seconds=.01,
        ))
        await asyncio.sleep(0)
        self.assertEqual([], self.sends)
        await self.advance()
        self.assertEqual(["wake"], [row[1] for row in self.sends])
        self.now += 3600
        await self.advance()
        self.assertEqual(1, len(self.sends))

    async def test_critical_diagnostic_sends_one_wake_then_one_encrypted_content(self):
        self.manager.submit(self.item(critical=True, episode="test-episode",
                                      test_mode="critical_content"))
        await self.advance()
        self.assertEqual(["wake", "content"], [row[1] for row in self.sends])
        self.now += 3600
        await self.advance()
        self.assertEqual(2, len(self.sends))

    async def test_fifty_events_coalesce_one_wake(self):
        for index in range(50):
            self.manager.submit(self.item(index))
        await self.advance()
        self.assertEqual(["wake"], [row[1] for row in self.sends])

    async def test_critical_gets_only_one_wake_and_one_content(self):
        self.manager.submit(self.item(critical=True, episode="episode-1"))
        await self.advance()
        self.assertEqual(["wake", "content"], [row[1] for row in self.sends])
        self.manager.submit(self.item(critical=True, episode="episode-1"))
        await self.advance()
        self.assertEqual(2, len(self.sends))

    async def test_episode_budget_survives_new_logical_notifications(self):
        history = []
        attempts = []
        async def observe(item, channel, status):
            attempts.append((item.notification, channel, status))
        self.manager.observe = observe
        for index in range(10):
            item = self.item(index, critical=True, episode="episode-1")
            history.append(item.notification)
            self.manager.submit(item)
        await self.advance()
        # Queued copies of the same incident are superseded by the newest, so
        # only one wake + content goes out and the budget is not wasted.
        self.assertEqual(["wake", "content"], [row[1] for row in self.sends])
        self.assertEqual(10, len(history), msg="incident history is independent of cloud admission")
        self.assertEqual(10, len({row[0] for row in attempts if row[1] == "direct"}))
        self.assertEqual(9, sum(1 for row in attempts if row[2] == "superseded"))

    async def test_prior_general_wake_counts_toward_episode(self):
        self.manager.submit(self.item())
        await self.advance()
        for index in range(2, 10):
            self.manager.submit(self.item(index, critical=True, episode="episode-1"))
        await self.advance()
        # The general wake still counts; the incident's newest copy gets content.
        self.assertEqual(["wake", "content"], [row[1] for row in self.sends])

    def resolve_item(self, number=90):
        payload = {"data": {"rubise_native_envelope": {"event_type": "incident_resolved", "resolve": True}}}
        return replace(self.item(number, episode="episode-1"), payload=payload)

    async def test_resolve_ignores_offline_backoff_and_spent_incident_budget(self):
        for attempt in range(3):
            self.assertTrue(await self.ledger.reserve(
                self.item(attempt, critical=True, episode="episode-1"), "content"))
        self.assertTrue(await self.ledger.reserve(self.item(10), "wake"))
        before = deepcopy(self.ledger.availability("profile", "device"))
        self.assertIsNone(await self.ledger.reserve(self.item(11), "wake"))
        self.assertTrue(await self.ledger.reserve(self.resolve_item(), "wake"))
        self.assertEqual(before, self.ledger.availability("profile", "device"))

    async def test_prior_unconfirmed_wake_does_not_spend_the_entry_delay_attempt(self):
        self.assertTrue(await self.ledger.reserve(self.item(), "wake"))
        self.now += module.OFFLINE_BACKOFF[0] + 1
        entry = self.item(2, critical=True, episode="entry-1", low_priority=True)
        self.assertTrue(await self.ledger.reserve(entry, "content"))

    async def test_local_only_never_reserves_or_sends(self):
        self.cloud_enabled = False
        self.manager.submit(self.item(critical=True, episode="episode-1"))
        await self.advance()
        self.assertFalse(self.sends)
        self.assertFalse(self.saved["attempts"])
        self.assertEqual("disconnected", self.ledger.availability("profile", "device")["direct_state"])

    async def test_changed_policy_epoch_suppresses_stale_work(self):
        self.epoch = 2
        self.manager.submit(self.item(critical=True, episode="episode-1"))
        await self.advance()
        self.assertFalse(self.sends)

    async def test_ack_wrong_device_generation_or_revision_is_rejected(self):
        self.generation = "connection-1"
        item = self.item()
        self.manager.submit(item)
        await asyncio.sleep(0)
        for changes in ({"device": "other"}, {"generation": "old"}, {"revision": 2}, {"notification": "other"}):
            self.assertFalse(self.ack(item, **changes))
        self.assertTrue(self.ack(item))

    async def test_reconnect_drains_pending_only_for_matching_device(self):
        item = self.item()
        self.manager.submit(item)
        await self.advance()
        self.generation = "new-connection"
        before = len(self.direct_items)
        self.manager.replay_pending("other-profile", "device")
        self.assertEqual(before, len(self.direct_items))
        self.manager.replay_pending("profile", "device")
        self.assertTrue(self.ack(item))
        await self.advance()
        self.assertFalse(self.manager.pending)
        status = self.ledger.availability("profile", "device")
        self.assertEqual("connected", status["direct_state"])
        self.assertIsNotNone(status["last_direct_confirmation_at"])

    async def test_restart_retains_budget_and_does_not_replay_cloud(self):
        item = self.item(critical=True, episode="episode-1")
        self.manager.submit(item)
        await self.advance()
        await self.manager.close()
        ledger = module.DeliveryLedger(self.saved, self.save, lambda: self.now)
        self.assertIsNone(await ledger.reserve(item, "wake"))
        self.assertIsNone(await ledger.reserve(item, "content"))

    async def test_restored_diagnostic_is_direct_only_without_new_cloud_intent(self):
        self.generation = 'restored-connection'
        item = self.item(critical=True, episode='test-episode', test_mode='critical_content')
        self.manager.submit(item, direct_only=True)
        await self.advance()
        self.assertEqual([item], self.direct_items)
        self.assertFalse(self.sends)
        self.assertFalse(self.saved['attempts'])
        self.assertTrue(self.ack(item))

    async def test_provider_uncertainty_survives_restart_without_replay(self):
        async def uncertain(item, kind, attempt):
            self.sends.append((item, kind, attempt))
            raise OSError('provider response lost')
        self.manager.cloud = uncertain
        item = self.item(critical=True, episode='episode-1')
        self.manager.submit(item)
        await self.advance()
        await self.manager.close()
        self.manager = module.DirectFirstDelivery(
            module.DeliveryLedger(self.saved, self.save, lambda: self.now), self.direct, uncertain,
            lambda _: (True, 1), clock=lambda: self.now, ack_seconds=.001, grace_seconds=0)
        self.manager.submit(item)
        await self.advance()
        self.assertEqual(['wake', 'content'], [row[1] for row in self.sends])

    async def test_suppressed_on_device_stops_fallback_and_is_reported(self):
        observations = []
        async def observe(item, channel, status):
            observations.append((channel, status))
        self.manager.observe = observe
        self.generation = "connection"
        item = self.item(critical=True, episode="incident-1")
        self.manager.submit(item)
        await asyncio.sleep(0)
        self.assertTrue(self.ack(item, suppressed=True))
        await self.advance()
        self.assertEqual([], self.sends, msg="a cloud copy would hit the same blocked channel")
        self.assertIn(("direct", "device_suppressed"), observations)
        self.assertNotIn(("direct", "handled"), observations)

    async def test_ledger_knows_whether_a_delivery_had_any_cloud_attempt(self):
        item = self.item(critical=True, episode="incident-1")
        self.assertFalse(self.ledger.attempted(item))
        self.assertIsNotNone(await self.ledger.reserve(item, "content", retry=True))
        self.assertTrue(self.ledger.attempted(item))
        restored = module.DeliveryLedger(self.saved, self.save, lambda: self.now)
        self.assertTrue(restored.attempted(item), msg="the answer survives a restart")
        self.assertFalse(restored.attempted(self.item(2, critical=True, episode="incident-1")))

    async def test_critical_content_retries_once_when_the_gateway_did_not_send(self):
        statuses = iter(["accepted_by_fcm", "relay_busy", "accepted_by_fcm"])
        async def cloud(item, kind, attempt):
            self.sends.append((item, kind, attempt))
            return {"status": next(statuses)}
        self.manager.cloud = cloud
        self.manager.retry_delay = 0
        self.manager.submit(self.item(critical=True, episode="incident-1"))
        await self.advance()
        self.assertEqual(["wake", "content", "content"], [row[1] for row in self.sends])
        self.assertEqual(3, len({row[2] for row in self.sends}), msg="each attempt has its own ID")

    async def test_ambiguous_cloud_outcome_is_never_retried(self):
        async def cloud(item, kind, attempt):
            self.sends.append((item, kind, attempt))
            return {"status": "provider_outcome_unknown"}
        self.manager.cloud = cloud
        self.manager.retry_delay = 0
        self.manager.submit(self.item(critical=True, episode="incident-1"))
        await self.advance()
        self.assertEqual(["wake", "content"], [row[1] for row in self.sends])

    async def test_routine_content_is_never_retried(self):
        async def cloud(item, kind, attempt):
            self.sends.append((item, kind, attempt))
            return {"status": "relay_busy"}
        self.manager.cloud = cloud
        self.manager.retry_delay = 0
        self.manager.submit(self.item())
        await self.advance()
        self.assertEqual(["wake"], [row[1] for row in self.sends])

    async def test_entry_delay_leaves_cloud_budget_for_the_triggered_alarm(self):
        entry = self.item(1, critical=True, episode="incident-1", low_priority=True)
        self.manager.submit(entry)
        await self.advance()
        self.assertEqual(1, len(self.sends), msg="entry delay used one opportunity")
        self.now += 1000
        triggered = replace(self.item(2, critical=True, episode="incident-1"), expires_at=self.now + 90)
        self.manager.submit(triggered)
        await self.advance()
        self.assertEqual(["wake", "wake", "content"], [row[1] for row in self.sends])

    async def test_newer_delivery_supersedes_pending_copies_of_the_same_incident(self):
        self.cloud_enabled = False
        self.generation = "connection"
        first = self.item(1, critical=True, episode="incident-1")
        second = self.item(2, critical=True, episode="incident-1")
        other = self.item(3, critical=True, episode="incident-2")
        for item in (first, other, second):
            self.assertTrue(self.manager.submit(item)["accepted"])
        pending = {key[2]: value for key, value in self.manager.pending.items()}
        self.assertTrue(pending["delivery-1"].superseded)
        self.assertFalse(pending["delivery-2"].superseded)
        self.assertFalse(pending["delivery-3"].superseded)
        await self.advance()
        # The superseded copy was never sent directly.
        self.assertNotIn("delivery-1", [item.delivery for item in self.direct_items])
        # A supersession is not a device acknowledgement.
        self.assertNotIn("last_direct_confirmation_at",
                         self.ledger.data["devices"].get(module.opaque_key("profile", "device"), {}))

    async def test_routine_traffic_never_takes_the_last_slots_from_an_alarm(self):
        self.cloud_enabled = False
        routine_limit = module.MAX_PENDING - module.CRITICAL_RESERVE
        for number in range(routine_limit):
            self.assertTrue(self.manager.submit(self.item(100 + number))["accepted"])
        self.assertEqual("delivery_busy", self.manager.submit(self.item(999))["status"])
        alarm = self.item(1000, critical=True, episode="incident-9")
        self.assertTrue(self.manager.submit(alarm)["accepted"])

    async def test_failed_persistence_still_sends_and_keeps_budget_in_memory(self):
        # A disk failure during an alarm must never cost the notification;
        # the cloud budget still applies because accounting is kept in memory.
        self.fail_save = True
        async def cloud(item, kind, attempt):
            # Not durable (the disk failed) but still recorded in memory.
            self.assertIn(attempt, self.ledger.data["attempts"])
            self.sends.append((item, kind, attempt))
        self.manager.cloud = cloud
        self.manager.submit(self.item(critical=True, episode="episode-1"))
        await self.advance()
        self.assertEqual(['wake', 'content'], [row[1] for row in self.sends])
        self.assertTrue(self.ledger.data["attempts"])
        self.assertGreater(self.ledger.save_failures, 0)

    async def test_damaged_ledger_is_repaired_instead_of_disabling_delivery(self):
        damaged = {"version": 3, "devices": {"ok": {"expires_at": self.now + 60}, "bad": "x"},
                   "episodes": [], "attempts": {}}
        ledger = module.DeliveryLedger.load(damaged, self.save, lambda: self.now)
        self.assertEqual({"ok": {"expires_at": self.now + 60}}, ledger.data["devices"])
        self.assertEqual(2, ledger.quarantined)
        self.assertEqual(0, module.DeliveryLedger.load(None, self.save, lambda: self.now).quarantined)

    async def test_opt_out_during_persistence_suppresses_egress(self):
        original = self.ledger.save
        async def save_and_disable(data):
            await original(data)
            self.cloud_enabled = False
        self.ledger.save = save_and_disable
        self.manager.submit(self.item(critical=True, episode="episode-1"))
        await self.advance()
        self.assertFalse(self.sends)

    async def test_expired_event_never_delivers(self):
        self.manager.submit(replace(self.item(), expires_at=self.now))
        await self.advance()
        self.assertFalse(self.direct_items)
        self.assertFalse(self.sends)

    async def test_offline_backoff_requires_new_meaningful_event(self):
        item = self.item()
        self.assertIsNotNone(await self.ledger.reserve(item, "wake"))
        self.assertIsNone(await self.ledger.reserve(self.item(2), "wake"))
        self.now += 301
        self.assertIsNotNone(await self.ledger.reserve(self.item(3), "wake"))
        self.now += 301
        self.assertIsNone(await self.ledger.reserve(self.item(4), "wake"))
        self.now += 600
        self.assertIsNotNone(await self.ledger.reserve(self.item(5), "wake"))

    async def test_registration_repair_clears_backoff_without_faking_receipt(self):
        await self.ledger.reserve(self.item(), "wake")
        before = self.ledger.availability("profile", "device")
        self.assertTrue(before["cloud_wake_pending"])
        self.assertIsNotNone(before["offline_backoff_until"])
        await self.ledger.registration_repaired("profile", "device")
        after = self.ledger.availability("profile", "device")
        self.assertFalse(after["cloud_wake_pending"])
        self.assertIsNone(after["offline_backoff_until"])
        self.assertIsNone(after["last_direct_confirmation_at"])

    async def test_missing_receipt_marks_direct_stale_not_offline(self):
        self.generation = "connection-1"
        self.manager.submit(self.item())
        await self.advance()
        status = self.ledger.availability("profile", "device")
        self.assertEqual("stale", status["direct_state"])
        self.assertTrue(status["cloud_wake_pending"])

    async def test_pending_capacity_is_bounded(self):
        for i in range(module.MAX_PENDING - module.CRITICAL_RESERVE):
            self.assertTrue(self.manager.submit(self.item(i))["accepted"])
        self.assertFalse(self.manager.submit(self.item(1000))["accepted"])
        for i in range(module.CRITICAL_RESERVE):
            self.assertTrue(self.manager.submit(
                self.item(2000 + i, critical=True, episode=f"episode-{i}"))["accepted"])
        self.assertFalse(self.manager.submit(
            self.item(3000, critical=True, episode="episode-x"))["accepted"])

    async def test_direct_availability_cannot_overflow_durable_device_limit(self):
        for index in range(module.MAX_DEVICES):
            await self.ledger.direct_state('profile', f'device-{index}', 'connected')
        await self.ledger.direct_state('profile', 'overflow', 'connected')
        await self.ledger.recovered('profile', 'overflow')
        self.assertEqual(module.MAX_DEVICES, len(self.saved['devices']))
        restarted = module.DeliveryLedger(self.saved, self.save, lambda: self.now)
        self.now += module.RETENTION + 1
        await restarted.recovered('profile', 'new-device')
        self.assertEqual(1, len(self.saved['devices']))

    def enable_features(self, *names):
        # Naming none: an app from before it collected routine alerts itself.
        enabled = frozenset(names or module.DELIVERY_FEATURES - {module.NATURAL_DELIVERY_FEATURE})
        self.manager.features = lambda _item: enabled

    def gateway(self, **result):
        async def cloud(item, kind, attempt):
            self.sends.append((item, kind, attempt))
            return {"status": "accepted_by_fcm", **result}
        self.manager.cloud = cloud

    def kinds(self):
        return [kind for _, kind, _ in self.sends]

    def important(self, number=7):
        payload = {"data": {"rubise_native_envelope": {"event_type": "sensor_tamper"}}}
        return replace(self.item(number), payload=payload)

    def location(self, number=1):
        return replace(self.item(number), payload={"control": {"type": "location_refresh"}})

    async def test_old_app_keeps_the_wake_first_sequence(self):
        self.manager.submit(self.item())
        await self.advance()
        self.assertEqual(["wake"], self.kinds())
        self.sends.clear()
        self.manager.submit(self.item(2, critical=True, episode="incident-1"))
        await self.advance()
        self.assertEqual(["content"], self.kinds())  # the wake is still in backoff

    async def test_visible_alert_goes_straight_to_content(self):
        self.enable_features()
        self.manager.submit(self.item())
        await self.advance()
        self.assertEqual(["content"], self.kinds())

    async def test_alarm_goes_straight_to_content(self):
        self.enable_features()
        self.manager.submit(self.item(critical=True, episode="incident-1"))
        await self.advance()
        self.assertEqual(["content"], self.kinds())

    async def test_resolve_needs_its_own_feature(self):
        self.enable_features(module.VISIBLE_CONTENT_FEATURE)
        self.assertEqual("legacy", self.manager._cloud_route(self.resolve_item()))
        self.enable_features()
        self.assertEqual("content", self.manager._cloud_route(self.resolve_item()))

    async def test_unanswered_location_wake_does_not_hold_back_alerts(self):
        self.assertTrue(await self.ledger.reserve(self.location(1), "wake"))
        self.assertIsNone(await self.ledger.reserve(self.location(2), "wake"))
        self.assertTrue(await self.ledger.reserve(self.item(3), "wake"))

    async def test_location_request_never_carries_content(self):
        self.enable_features()
        self.assertIsNone(await self.ledger.reserve(self.location(), "content"))
        self.assertEqual("legacy", self.manager._cloud_route(self.location()))

    def location_request(self, number=1):
        request = {"schema": "rubise_mobile_location_request_v1", "request_id": f"household_{number}"}
        return replace(self.item(number), payload={"control": "location_request", "request": request})

    async def test_a_location_request_goes_by_high_priority_push_when_the_app_can_answer_it(self):
        self.enable_features(module.VISIBLE_CONTENT_FEATURE)
        self.assertEqual("legacy", self.manager._cloud_route(self.location_request()))
        self.enable_features()
        self.assertEqual("content", self.manager._cloud_route(self.location_request()))
        self.gateway(status="ok")
        self.manager.submit(self.location_request())
        await self.advance()
        self.assertEqual(["content"], self.kinds())

    async def test_a_refused_location_push_still_sends_the_wake(self):
        self.enable_features()
        self.gateway(status="quota_general_exhausted")
        self.manager.submit(self.location_request())
        await self.advance()
        self.assertEqual(["content", "wake"], self.kinds())
        # The general pool is spent for today, so the next one wakes at once.
        self.assertEqual("legacy", self.manager._cloud_route(self.location_request(2)))

    async def test_an_unanswered_location_push_backs_off_like_a_wake(self):
        self.assertTrue(await self.ledger.reserve(self.location_request(1), "content"))
        self.assertIsNone(await self.ledger.reserve(self.location_request(2), "content"))
        self.assertIsNone(await self.ledger.reserve(self.location_request(3), "wake"))
        self.assertTrue(await self.ledger.reserve(self.item(4), "wake"))

    async def test_routine_alert_never_spends_the_alarm_attempts(self):
        for number in range(4):
            self.assertTrue(await self.ledger.reserve(self.item(number, episode="incident-1"), "content"))
        self.assertTrue(await self.ledger.reserve(
            self.item(9, critical=True, episode="incident-1"), "content"))
        key = module.opaque_key("profile", "device", "incident-1")
        self.assertEqual(1, self.ledger.data["episodes"][key]["used"])

    async def test_old_gateway_falls_back_to_a_wake_then_retries_later(self):
        self.enable_features()
        self.gateway(status="payload_invalid")
        self.manager.submit(self.item())
        await self.advance()
        self.assertEqual(["content", "wake"], self.kinds())
        self.assertEqual("legacy", self.manager._cloud_route(self.item(2)))
        self.now += module.OLD_GATEWAY_RETRY_SECONDS + 1
        self.assertEqual("content", self.manager._cloud_route(self.item(3)))

    async def test_an_expired_message_is_not_mistaken_for_an_old_gateway(self):
        self.enable_features()
        self.gateway(status="payload_invalid", general_used=5)
        self.manager.submit(self.item())
        await self.advance()
        self.assertEqual(["content"], self.kinds())
        self.assertEqual("content", self.manager._cloud_route(self.item(2)))

    async def test_routine_alerts_leave_quota_for_important_ones(self):
        self.enable_features()
        self.manager.general_day = int(self.now // 86400)
        self.manager.general_used = module.ROUTINE_CONTENT_LIMIT
        self.assertEqual("none", self.manager._cloud_route(self.item()))
        self.assertEqual("content", self.manager._cloud_route(self.important()))
        self.manager.general_used = module.GENERAL_CONTENT_QUOTA
        self.assertEqual("none", self.manager._cloud_route(self.important()))
        alarm = self.item(8, critical=True, episode="incident-1")
        self.assertEqual("content", self.manager._cloud_route(alarm))

    async def test_daily_quota_count_resets_at_utc_midnight(self):
        self.enable_features()
        self.manager.general_day = int(self.now // 86400)
        self.manager.general_used = module.GENERAL_CONTENT_QUOTA
        self.now = (int(self.now // 86400) + 1) * 86400
        self.assertEqual("content", self.manager._cloud_route(self.item()))

    async def test_exhausted_general_pool_waits_until_midnight(self):
        self.enable_features()
        self.gateway(status="quota_general_exhausted")
        self.manager.submit(self.item())
        await self.advance()
        self.assertEqual("none", self.manager._cloud_route(self.important()))
        self.now = (int(self.now // 86400) + 1) * 86400
        self.assertEqual("content", self.manager._cloud_route(self.important()))

    async def test_phone_suppressing_alerts_gets_no_high_priority_push(self):
        self.enable_features()
        self.manager.suppressed_devices.add(("profile", "device"))
        self.assertEqual("none", self.manager._cloud_route(self.item()))
        alarm = self.item(8, critical=True, episode="incident-1")
        self.assertEqual("content", self.manager._cloud_route(alarm))

    async def test_receipt_after_firebase_acceptance_does_not_claim_direct_delivery(self):
        self.enable_features()
        self.assertTrue(await self.ledger.reserve(self.item(5), "wake"))
        self.gateway()
        observations = []
        sent = asyncio.Event()
        async def observe(_, channel, status):
            observations.append((channel, status))
            if (channel, status) == ("content", "accepted_by_fcm"):
                sent.set()
        self.manager.observe = observe
        item = self.item()
        self.manager.submit(item)
        pending = self.manager.pending[(item.profile, item.device, item.delivery)]
        await asyncio.wait_for(sent.wait(), timeout=1)
        self.assertFalse(self.manager.confirm_receipt(
            profile="profile", device="device", notification="other", delivery=item.delivery))
        # The phone's native receipt reports the delivery ID as both identifiers.
        self.assertTrue(self.manager.confirm_receipt(
            profile="profile", device="device", notification=item.delivery, delivery=item.delivery))
        await asyncio.wait_for(pending.task, timeout=1)
        self.assertEqual([("direct", "unavailable"), ("content", "accepted_by_fcm"),
                          ("device", "handled")], observations)
        row = self.ledger.data["devices"][module.opaque_key("profile", "device")]
        self.assertEqual(0, row["backoff"])
        self.assertEqual(0, row["next_wake_at"])
        self.assertNotEqual("connected", row.get("direct_state"))

    def visible(self, number, event="alarm_armed", severity="info"):
        payload = {"data": {"rubise_native_envelope": {"event_type": event, "requested_severity": severity}}}
        return replace(self.item(number), payload=payload)

    def routing(self, level):
        """Routes of a fixed set of visible alerts for one "Use push for" level."""
        alerts = {
            "notice": self.visible(1),
            "departure": self.visible(2, "phone_departure_arm_success"),
            "sensor_alert_info": self.visible(3, "sensor_alert", "info"),
            "sensor_alert_warning": self.visible(4, "sensor_alert", "warning"),
            "warning": self.visible(5, "water_leak", "warning"),
            "failed_pin": self.visible(6, "failed_pin"),
            "open_sensors": self.visible(7, "armed_with_open_sensors", "warning"),
            "tamper": self.visible(8, "sensor_tamper"),
            "critical": self.visible(9, "sensor_alert", "critical"),
            "emergency": self.visible(10, "water_leak", "Emergency"),
        }
        return {name: self.manager._cloud_route(replace(item, push_fallback=level))
                for name, item in alerts.items()}

    async def test_all_alerts_go_by_push_when_the_phone_did_not_confirm(self):
        self.enable_features(*module.DELIVERY_FEATURES)
        self.assertEqual({"content"}, set(self.routing("all").values()))

    async def test_important_level_pushes_sensor_alerts_and_warnings_only(self):
        self.enable_features(*module.DELIVERY_FEATURES)
        # The default when the phone has not chosen.
        self.assertEqual("important", self.visible(1).push_fallback)
        routes = self.routing("important")
        self.assertEqual({"notice": "none"},
                         {name: route for name, route in routes.items() if route == "none"})

    async def test_urgent_level_pushes_only_urgent_warnings(self):
        self.enable_features(*module.DELIVERY_FEATURES)
        routes = self.routing("urgent")
        self.assertEqual(["open_sensors", "tamper", "critical", "emergency"],
                         [name for name, route in routes.items() if route == "content"])

    async def test_alarms_and_resolves_always_push_whatever_the_choice(self):
        self.enable_features(*module.DELIVERY_FEATURES)
        alarm = replace(self.item(11, critical=True, episode="incident-1"), push_fallback="urgent")
        self.assertEqual("content", self.manager._cloud_route(alarm))
        self.assertEqual("content", self.manager._cloud_route(
            replace(self.resolve_item(), push_fallback="urgent")))

    async def test_a_routine_alert_the_phone_chose_to_wait_for_spends_no_push(self):
        self.enable_features(*module.DELIVERY_FEATURES)
        self.gateway()
        missed = []
        async def keep(item):
            missed.append(item.delivery)
        self.manager.missed = keep
        self.manager.submit(replace(self.visible(1), expires_at=self.now + .01, push_fallback="urgent"))
        await self.advance()
        await self.advance()
        self.assertEqual([], self.sends)
        self.assertFalse(self.saved["attempts"])
        # Unanswered within its window, it waits for the phone's next contact.
        self.assertEqual(["delivery-1"], missed)

    async def test_a_warning_sensor_alert_reaches_a_disconnected_phone_by_push(self):
        self.enable_features(*module.DELIVERY_FEATURES)
        self.gateway()
        self.manager.submit(self.visible(1, "sensor_alert", "warning"))
        await self.advance()
        self.assertEqual(["content"], self.kinds())

    async def test_a_routine_alert_past_its_budget_is_collected_not_pushed(self):
        self.enable_features(*module.DELIVERY_FEATURES)
        self.gateway()
        self.manager.general_day = int(self.now // 86400)
        self.manager.general_used = module.ROUTINE_CONTENT_LIMIT
        collected = []
        async def collect(item):
            collected.append(item.delivery)
            return True
        self.manager.collect = collect
        self.manager.submit(replace(self.visible(1), expires_at=self.now + .01, push_fallback="all"))
        await self.advance()
        await self.advance()
        self.assertEqual([], self.sends)
        self.assertEqual(["delivery-1"], collected)

    async def test_open_contact_warning_pushes_when_the_phone_is_disconnected(self):
        self.enable_features(*module.DELIVERY_FEATURES)
        self.gateway()
        self.manager.submit(self.visible(1, "armed_with_open_sensors", "warning"))
        await self.advance()
        self.assertEqual(["content"], self.kinds())
        self.assertEqual(["armed_with_open_sensors"], [
            module._native_envelope(item).get("event_type") for item, _, _ in self.sends
        ])

    async def test_collecting_needs_the_catch_up_too(self):
        self.enable_features(module.VISIBLE_CONTENT_FEATURE, module.NATURAL_DELIVERY_FEATURE)
        self.assertEqual("content", self.manager._cloud_route(self.visible(1)))

    async def test_a_long_alarm_keeps_reaching_a_phone_that_answers(self):
        # Entry delay, the alarm, then reminders: every one the phone confirms
        # gives the incident's attempts back, so reminders never stop.
        self.enable_features()
        for number in range(1, 7):
            item = self.item(number, critical=True, episode="incident-1",
                             low_priority=number == 1)
            self.manager.submit(item)
            await self.advance()
            self.assertEqual(number, len(self.sends), msg=f"alert {number} was not sent")
            self.assertTrue(self.manager.confirm_receipt(
                profile="profile", device="device", notification=item.delivery, delivery=item.delivery))
            await self.advance()
        self.assertEqual(["content"] * 6, self.kinds())
        self.assertTrue(self.ledger.episode_was_delivered("profile", "device", "incident-1"))
        self.assertFalse(self.ledger.episode_was_delivered("profile", "device", "incident-2"))
        self.assertFalse(self.ledger.episode_was_delivered("profile", "other", "incident-1"))

    async def test_a_phone_that_never_answers_still_gets_only_three_alarm_attempts(self):
        self.enable_features()
        for number in range(1, 6):
            self.manager.submit(self.item(number, critical=True, episode="incident-1"))
            await self.advance()
            self.now += 120  # each one expires unanswered before the next
            await self.advance()
        self.assertEqual(["content"] * 3, self.kinds())
        self.assertFalse(self.ledger.episode_was_delivered("profile", "device", "incident-1"))

    async def test_an_answered_alarm_survives_a_restart_and_a_later_attempt(self):
        self.enable_features()
        item = self.item(1, critical=True, episode="incident-1")
        self.manager.submit(item)
        await self.advance()
        self.manager.confirm_receipt(profile="profile", device="device",
                                     notification=item.delivery, delivery=item.delivery)
        await self.advance()
        # A later unanswered reminder spends an attempt but keeps the record.
        self.manager.submit(self.item(2, critical=True, episode="incident-1"))
        await self.advance()
        restarted = module.DeliveryLedger(self.saved, self.save, lambda: self.now)
        self.assertTrue(restarted.episode_was_delivered("profile", "device", "incident-1"))
        self.now += module.RETENTION + 1
        self.assertFalse(restarted.episode_was_delivered("profile", "device", "incident-1"))

    async def test_a_late_alarm_cannot_cancel_the_queued_clear(self):
        self.cloud_enabled = False
        clear = self.resolve_item()
        self.manager.submit(clear)
        self.assertTrue(self.manager.submit(self.item(2, critical=True, episode="episode-1"))["accepted"])
        self.assertFalse(self.manager.pending[("profile", "device", clear.delivery)].superseded)
        await self.advance()
        self.assertIn(clear.delivery, [item.delivery for item in self.direct_items])

    async def test_a_late_routine_alert_cannot_cancel_the_queued_clear(self):
        self.cloud_enabled = False
        clear = self.resolve_item()
        self.manager.submit(clear)
        self.assertTrue(self.manager.submit(self.item(2, episode="episode-1"))["accepted"])
        self.assertFalse(self.manager.pending[("profile", "device", clear.delivery)].superseded)

    async def test_a_newer_clear_still_replaces_an_older_clear(self):
        self.cloud_enabled = False
        first, second = self.resolve_item(90), self.resolve_item(91)
        self.manager.submit(first)
        self.manager.submit(second)
        self.assertTrue(self.manager.pending[("profile", "device", first.delivery)].superseded)
        self.assertFalse(self.manager.pending[("profile", "device", second.delivery)].superseded)

    async def test_a_clear_still_replaces_the_alarm_it_ends(self):
        self.cloud_enabled = False
        alarm = self.item(2, critical=True, episode="episode-1")
        self.manager.submit(alarm)
        self.manager.submit(self.resolve_item())
        self.assertTrue(self.manager.pending[("profile", "device", alarm.delivery)].superseded)

    async def test_an_entry_delay_retry_is_not_blocked_by_its_own_reservation(self):
        entry = self.item(1, critical=True, episode="entry-1", low_priority=True)
        self.assertTrue(await self.ledger.reserve(entry, "content"))
        self.assertTrue(await self.ledger.reserve(entry, "content", retry=True))
        # A second entry-delay delivery still has no opportunity of its own.
        other = self.item(2, critical=True, episode="entry-1", low_priority=True)
        self.assertIsNone(await self.ledger.reserve(other, "content"))

    async def test_an_entry_delay_retry_still_respects_the_incident_budget(self):
        for number in range(3):
            self.assertTrue(await self.ledger.reserve(
                self.item(number, critical=True, episode="entry-1"), "content"))
        entry = self.item(9, critical=True, episode="entry-1", low_priority=True)
        self.assertIsNone(await self.ledger.reserve(entry, "content", retry=True))

    async def test_a_check_in_receipt_cannot_close_a_location_request(self):
        self.cloud_enabled = False
        control = replace(self.item(), payload={"control": "location_request", "request": {"request_id": "r"}})
        self.manager.submit(control)
        await asyncio.sleep(0)
        self.assertFalse(self.manager.confirm_receipt(
            profile="profile", device="device", notification=control.delivery, delivery=control.delivery))
        pending = self.manager.pending[("profile", "device", control.delivery)]
        self.assertFalse(pending.acknowledged.is_set())
        self.assertFalse(pending.receipt_confirmed)

    async def test_ledger_contains_no_payload(self):
        self.manager.submit(self.item())
        await self.advance()
        self.assertNotIn("private", repr(self.saved))
        self.assertNotIn("notification-1", repr(self.saved))


if __name__ == "__main__":
    unittest.main()
