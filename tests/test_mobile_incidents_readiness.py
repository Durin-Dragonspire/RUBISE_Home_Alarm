"""Isolated incident privacy and diagnostic dispatch failure boundaries."""
from __future__ import annotations

import asyncio
import copy
import types
import unittest
from datetime import datetime, timedelta, timezone
from unittest.mock import patch

from tests import test_mobile_feeds as fixtures

incidents = fixtures.load("mobile_incidents")
readiness = fixtures.load("mobile_readiness")
protocol_module = __import__(fixtures.PACKAGE + ".mobile_protocol", fromlist=["MobileProtocolError"])


class IncidentTests(unittest.TestCase):
    def setUp(self):
        self.storage = fixtures.Storage()
        self.storage._history_dirty_seq = 1
        self.storage.data["alarm_triggers"] = [{"incident_id": "alarm_one", "start": "2026-08-16T10:00:00+00:00",
            "initial_sensor": "Door", "events": [{"ts": "2026-08-16T10:00:00+00:00", "sensor": "Door"}],
            "closed": "2026-08-16T10:05:00+00:00"}]
        self.admin = False
        self.protocol = types.SimpleNamespace(storage=self.storage, devices=fixtures.Devices(),
            _rubise_admin_access=types.SimpleNamespace(grant=lambda *_: self.admin,
                view=lambda *_: {"remaining_seconds": 600 if self.admin else 0}))
        self.service = incidents.MobileIncidents(self.protocol)
        self.connection = object()
        self.history = self.storage.data["notifications"]["history"]["records"]
        for device in ["mobile-one", "other-phone"]:
            self.history.append({"id": device, "incident_id": "alarm_one", "created_at": "2026-08-16T10:01:00+00:00",
                "expected_mobile_device_id": device, "status": "sent", "secret": "must-not-leak",
                "mobile_receipt_timeline": [{"stage": "app_received", "observed_at": "2026-08-16T10:01:01+00:00"}]})

    def test_default_is_device_scoped_and_closed_does_not_mean_disarmed(self):
        result = self.service.read("phone", "ha-alice", self.connection, incident_id="alarm_one")
        self.assertIsNone(result["incident"]["outcome"])
        self.assertEqual(result["incident"]["notification_count"], 1)
        self.assertNotIn("must-not-leak", str(result))
        self.assertNotIn("other-phone", str(result))
        self.assertIn("closed_reason_unknown", str(result))
        self.assertEqual([row["observed_at"] for row in result["items"]], sorted(row["observed_at"] for row in result["items"]))

    def test_admin_revalidated_on_every_page_and_receipts_not_transport(self):
        with self.assertRaises(protocol_module.MobileProtocolError):
            self.service.read("phone", "ha-alice", self.connection, household=True)
        self.admin = True
        result = self.service.read("phone", "ha-alice", self.connection, incident_id="alarm_one", household=True, limit=2)
        self.assertEqual(result["incident"]["notification_count"], 2)
        self.assertEqual(len(result["items"]), 2)
        self.admin = False
        with self.assertRaises(protocol_module.MobileProtocolError):
            self.service.read("phone", "ha-alice", self.connection, incident_id="alarm_one", household=True, cursor=2)

    def test_private_sos_not_discoverable_and_legacy_not_joined_by_time(self):
        self.storage.data["alarm_triggers"][0].pop("incident_id")
        self.storage.data["sos_audit_log"] = [{"incident_id": "sos_private", "action": "sos_created", "ts": "2026-08-16T10:00:00+00:00"}]
        result = self.service.read("phone", "ha-alice", self.connection)
        self.assertEqual(len(result["items"]), 2)
        self.assertNotIn("sos_private", str(result))
        legacy = next(row for row in result["items"] if row["id"].startswith("legacy_"))
        self.assertTrue(legacy["partial"])
        self.assertEqual(legacy["notification_count"], 0)

    def test_a_later_duress_origin_cannot_find_the_incident_in_its_history(self):
        self.storage.data["alarm_triggers"] = []
        self.history[:] = [{"id": "row", "incident_id": "sos_private", "created_at": "2026-08-16T10:01:00+00:00",
                            "expected_mobile_device_id": "mobile-one", "status": "accepted", "duress": True,
                            "hidden_from_origin_feed": True}]
        self.assertNotIn("sos_private", str(self.service.read("phone", "ha-alice", self.connection)))
        with self.assertRaises(protocol_module.MobileProtocolError):
            self.service.read("phone", "ha-alice", self.connection, incident_id="sos_private")

    def test_mutation_generation_invalidates_projection_and_new_outcome_is_explicit(self):
        self.service.read("phone", "ha-alice", self.connection)
        self.storage.data["alarm_triggers"][0]["closure_reason"] = "disarmed"
        self.storage._history_dirty_seq += 1
        result = self.service.read("phone", "ha-alice", self.connection, incident_id="alarm_one")
        self.assertEqual(result["incident"]["outcome"], "disarmed")

    def test_action_result_uses_recorded_result_time_and_preview_policy(self):
        self.history[0].update(title="private title", message="private body", action_result="success",
            action_result_at="2026-08-16T10:04:00+00:00", interaction_action_key="disarm")
        self.storage.data["notifications"]["history"]["store_message_preview"] = False
        result = self.service.read("phone", "ha-alice", self.connection, incident_id="alarm_one")
        action = next(row for row in result["items"] if row["kind"] == "action")
        self.assertIn("10:04:00", action["observed_at"])
        self.assertEqual(action["result"], "success")
        self.assertNotIn("private body", str(result))
        self.assertNotIn("private title", str(result))

    def test_retention_of_other_evidence_does_not_rename_surviving_receipts(self):
        timeline = self.history[0]["mobile_receipt_timeline"]
        timeline.append({"stage": "displayed", "observed_at": "2026-08-16T10:01:02+00:00"})
        before = self.service.read("phone", "ha-alice", self.connection, incident_id="alarm_one")
        stable = next(row["id"] for row in before["items"] if row.get("stage") == "displayed")
        timeline.pop(0)
        self.storage._history_dirty_seq += 1
        after = self.service.read("phone", "ha-alice", self.connection, incident_id="alarm_one")
        self.assertEqual(stable, next(row["id"] for row in after["items"] if row.get("stage") == "displayed"))


class DiagnosticTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.saved = []
        self.fail_save = False
        self.storage = types.SimpleNamespace(data={})
        async def save(**kwargs):
            if self.fail_save: raise OSError("disk unavailable")
            self.saved.append(copy.deepcopy(self.devices.data))
        self.storage.save = save
        self.devices = fixtures.Devices()
        self.devices.data = {}
        self.devices.server_generation = "generation"
        self.sent = []
        async def send(message, _ha_user):
            self.assertEqual(self.devices.data["readiness_checks"]["a" * 20]["foreground"]["status"], "dispatching")
            self.sent.append(message)
            return {"delivery_id": "delivery-one", "status": "submitted"}
        self.protocol = types.SimpleNamespace(storage=self.storage, devices=self.devices,
            _assigned_user=lambda _: {"id": "alice"}, async_test_notification=send)
        self.service = readiness.MobileReadiness(self.protocol)

    async def asyncTearDown(self):
        self.fail_save = False
        await self.service.close()

    async def wait_send(self):
        for _ in range(25):
            if self.sent: return
            await asyncio.sleep(0)
        self.fail("No diagnostic dispatched")

    async def test_start_idempotency_durable_claim_and_shutdown_no_repeat(self):
        await self.service.start("phone", "ha-alice", "a" * 20, notifications=True)
        await self.wait_send()
        await self.service.start("phone", "ha-alice", "a" * 20, notifications=True)
        self.assertEqual(len(self.sent), 1)
        self.assertEqual(self.sent[0]["mode"], "direct")
        await self.service.close()
        reopened = readiness.MobileReadiness(self.protocol)
        await reopened.initialize()
        self.assertEqual(reopened.status("phone", "ha-alice", "a" * 20)["status"], "interrupted")
        self.assertEqual(len(self.sent), 1)

    async def test_failed_preparation_never_sends(self):
        self.fail_save = True
        with self.assertRaises(OSError):
            await self.service.start("phone", "ha-alice", "a" * 20, notifications=True)
        self.assertFalse(self.sent)
        self.assertEqual(self.devices.data["readiness_checks"], {})

    async def test_one_active_and_authority_change_cannot_resume(self):
        await self.service.start("phone", "ha-alice", "a" * 20, notifications=True)
        with self.assertRaises(protocol_module.MobileProtocolError):
            await self.service.start("phone", "ha-alice", "b" * 20, notifications=True)
        self.devices.server_generation = "restored-generation"
        with self.assertRaises(protocol_module.MobileProtocolError):
            self.service.status("phone", "ha-alice", "a" * 20)
        await self.service.start("phone", "ha-alice", "b" * 20, notifications=False)
        self.assertEqual(self.devices.data["readiness_checks"]["a" * 20]["status"], "interrupted")

    async def test_receipts_use_observed_time_not_upload_time(self):
        await self.service.start("phone", "ha-alice", "a" * 20, notifications=True)
        await self.wait_send()
        await asyncio.sleep(0)
        requested = datetime.fromisoformat(self.devices.data["readiness_checks"]["a" * 20]["foreground"]["requested_at"])
        late = {"status": "delivered", "receipt_timeline": [{"stage": "opened", "observed_at": (requested + timedelta(minutes=3)).isoformat()}]}
        with patch.object(readiness, "mobile_notification_delivery_status", return_value=late):
            result = self.service.status("phone", "ha-alice", "a" * 20)
        self.assertEqual(result["foreground"]["receipt"]["status"], "unverified")

    async def test_disabled_notifications_never_dispatch(self):
        await self.service.start("phone", "ha-alice", "a" * 20, notifications=False)
        for _ in range(5): await asyncio.sleep(0)
        self.assertFalse(self.sent)
        self.assertEqual(self.service.status("phone", "ha-alice", "a" * 20)["foreground"]["status"], "off")

    async def test_expired_run_is_reported_without_resending_or_a_status_write(self):
        await self.service.start("phone", "ha-alice", "a" * 20, notifications=False)
        saved = len(self.saved)
        with patch.object(readiness, "_now", return_value=datetime.now(timezone.utc) + timedelta(minutes=16)):
            result = self.service.status("phone", "ha-alice", "a" * 20)
        self.assertEqual(result["status"], "expired")
        self.assertFalse(self.sent)
        self.assertEqual(len(self.saved), saved)

    async def test_failed_transport_is_not_hidden_by_missing_receipts(self):
        await self.service.start("phone", "ha-alice", "a" * 20, notifications=True)
        await self.wait_send()
        for _ in range(10): await asyncio.sleep(0)
        with patch.object(readiness, "mobile_notification_delivery_status",
                          return_value={"status": "failed", "receipt_timeline": []}):
            result = self.service.status("phone", "ha-alice", "a" * 20)
        self.assertEqual(result["foreground"]["receipt"]["status"], "failed")

    async def test_capacity_does_not_evict_pending_work(self):
        await self.service.start("phone", "ha-alice", "a" * 20, notifications=True)
        await self.wait_send()
        rows = self.devices.data["readiness_checks"]
        for i in range(127):
            row = copy.deepcopy(rows["a" * 20])
            row["scope"]["device_id"] = f"other-{i}"
            rows[f"other-{i}"] = row
        with self.assertRaisesRegex(protocol_module.MobileProtocolError, "readiness_capacity_reached"):
            # Complete this registration's run, without making it eligible for eviction.
            self.devices.require_for_connection = lambda *_: {
                "device_id": "new-device", "status": "active", "assigned_user_id": "alice"}
            await self.service.start("phone", "ha-alice", "b" * 20, notifications=True)
        self.assertEqual(len(rows), 128)

    async def test_cancel_prevents_background_dispatch_and_joins_owned_task(self):
        await self.service.start("phone", "ha-alice", "a" * 20, notifications=True)
        await self.wait_send()
        await self.service.cancel("phone", "ha-alice", "a" * 20)
        self.assertEqual(len(self.sent), 1)
        self.assertFalse(self.service._tasks)
        self.assertEqual(self.service.status("phone", "ha-alice", "a" * 20)["status"], "cancelled")

    async def test_configuration_save_cancellation_resolves_commit_without_dispatch(self):
        entered, release = asyncio.Event(), asyncio.Event()
        async def blocked(**kwargs):
            entered.set()
            await release.wait()
            self.saved.append(copy.deepcopy(self.devices.data))
        self.storage.save = blocked
        pending = asyncio.create_task(self.service.start("phone", "ha-alice", "a" * 20, notifications=True))
        await entered.wait()
        pending.cancel()
        await asyncio.sleep(0)
        self.assertFalse(pending.done())
        release.set()
        with self.assertRaises(asyncio.CancelledError): await pending
        self.assertEqual(self.devices.data, self.saved[-1])
        self.assertFalse(self.sent)

    async def test_scheduled_second_step_is_once_only_and_direct(self):
        background_ready = asyncio.Event()
        hold = asyncio.Event()
        async def sleep(seconds):
            if seconds > 60:
                background_ready.set()
                await hold.wait()
        self.service._sleep = sleep
        async def sender(message, _):
            self.sent.append(message)
            return {"delivery_id": message["request_id"], "status": "submitted"}
        self.protocol.async_test_notification = sender
        await self.service.start("phone", "ha-alice", "a" * 20, notifications=True)
        await background_ready.wait()
        self.assertEqual(len(self.sent), 2)
        self.assertEqual({message["mode"] for message in self.sent}, {"direct"})
        self.assertEqual(len({message["idempotency_key"] for message in self.sent}), 2)
        await self.service.start("phone", "ha-alice", "a" * 20, notifications=True)
        self.assertEqual(len(self.sent), 2)
