"""Every audited history writer must have a commit-and-reopen scenario."""
from __future__ import annotations

import ast
import asyncio
import copy
from datetime import timedelta
import importlib
import inspect
import threading
from pathlib import Path
from types import SimpleNamespace
import unittest
from unittest.mock import AsyncMock, patch

from tests.test_history_journal import TemporaryWorkspace, journal_module
from tests.test_storage_contract_runtime import _runtime, canonical_value, storage_module
from tests.rf_backup_test_support import definitions

layout = importlib.import_module(storage_module.__package__ + ".storage_layout")
notifications = importlib.import_module(storage_module.__package__ + ".notification_history")
phone = importlib.import_module(storage_module.__package__ + ".phone_departure_history")

# Ownership inventory, not a waiver: every group below executes real writers
# and compares the complete composed history before shutdown and after reopen.
WRITERS = {
    "sensor": {"_prune_heatmap_analytics", "update_sensor_stats", "set_sensor_alert", "clear_sensor_alert", "reset_sensor_stats",
               "add_managed_sensor", "update_managed_sensor", "delete_managed_sensor",
               "remove_sensor_from_heatmap", "clear_sensor_history"},
    "activity": {"log_activity", "_prune_activity", "log_user_activity", "_prune_user_activity"},
    "audit": {"log_credential_audit", "_prune_credential_audit", "clear_credential_activity",
              "delete_credential_activity", "log_sos_audit", "_prune_sos_audit"},
    "trigger": {"start_trigger", "append_trigger_event", "_prune_triggers", "close_trigger"},
    "maintenance": {"_append_history_marker", "_queue_config_history_projection", "record_history_prune"},
}
EXTERNAL_WRITERS = {
    "notification_history.py": {"record_notification_history", "update_notification_history",
        "update_notification_history_receipt_request", "record_notification_delivery_attempt",
        "confirm_notification_receipt", "confirm_notification_receipt_by_event",
        "record_notification_receipt_diagnostic", "mark_notification_history_interaction",
        "mark_notification_history_interaction_by_delivery", "mark_notification_history_cleared_by_delivery",
        "_journal_notification_record", "_journal_notification_metadata", "cleanup_notification_history",
        "hide_incident_from_origin_feed"},
    "phone_departure_history.py": {"record_phone_departure_activity", "_cleanup_records"},
    "rf_bridge/bridge.py": {"_handle_low_battery", "async_clear_integrated_low_battery"},
    "rf_bridge/services.py": {"handle_ingest_envelope"},
}


class MutationReplayTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.temporary = TemporaryWorkspace()
        self.runtime = _runtime(canonical_value())
        self.runtime._split_layout.journal_root = str(Path(self.temporary.name) / "history")
        self.runtime._hass.async_add_executor_job = lambda fn, *args: asyncio.to_thread(fn, *args)
        await self.runtime.load()

    async def asyncTearDown(self):
        await self.runtime.async_shutdown()
        self.temporary.cleanup()

    async def checkpoint(self, operation, *, changed=True):
        before = journal_module.digest(layout.history_payload(self.runtime.data))
        result = operation()
        if inspect.isawaitable(result):
            result = await result
        projection = self.runtime._history_projection_task
        if projection:
            await projection
        await self.runtime.save(durable_history=True, operation="mutation_replay")
        expected = journal_module.digest(layout.history_payload(self.runtime.data))
        if changed:
            self.assertNotEqual(before, expected, "scenario must actually change history")
        composed = await self.runtime._split_layout.load_composed(self.runtime._store.value)
        self.assertEqual(journal_module.digest(layout.history_payload(composed)), expected,
                         "flush acknowledged an unrecorded mutation")
        previous = self.runtime
        await previous.async_shutdown()
        self.runtime = _runtime(copy.deepcopy(previous._store.value))
        self.runtime._split_layout.journal_root = previous._split_layout.journal_root
        self.runtime._hass.async_add_executor_job = lambda fn, *args: asyncio.to_thread(fn, *args)
        await self.runtime.load()
        self.assertEqual(journal_module.digest(layout.history_payload(self.runtime.data)), expected)
        return result

    def test_new_storage_recording_sites_require_a_replay_scenario(self):
        tree = ast.parse(Path(storage_module.__file__).read_text(encoding="utf-8"))
        owners = {node.name for cls in tree.body if isinstance(cls, ast.ClassDef)
                  for node in cls.body if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef))
                  if any(isinstance(call, ast.Call) and isinstance(call.func, ast.Attribute)
                         and call.func.attr in {"record_history_rows", "record_history_change", "record_history_prune"}
                         for call in ast.walk(node))}
        self.assertEqual(owners, set().union(*WRITERS.values()))
        self.assertTrue(all(hasattr(self, "test_" + group) for group in WRITERS))

    def test_external_recording_sites_match_the_replay_inventory(self):
        recorders = {"record_history_rows", "record_history_change", "record_history_prune",
                     "_journal_notification_record", "_journal_notification_metadata"}
        root = Path(storage_module.__file__).parent
        for relative, expected in EXTERNAL_WRITERS.items():
            owners = set()

            def visit(node, owner=None):
                if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef)):
                    owner = node.name
                if isinstance(node, ast.Call):
                    name = getattr(node.func, "attr", getattr(node.func, "id", None))
                    if name in recorders or (name == "getattr" and any(
                            isinstance(arg, ast.Constant) and arg.value in recorders for arg in node.args)):
                        owners.add(owner)
                for child in ast.iter_child_nodes(node):
                    visit(child, owner)

            visit(ast.parse((root / relative).read_text(encoding="utf-8")))
            self.assertEqual(owners, expected, relative)

    async def test_sensor(self):
        await self.checkpoint(lambda: self.runtime.update_sensor_stats("sensor", storage_module.utcnow(), "Before", "pir"))
        await self.checkpoint(lambda: self.runtime.add_managed_sensor("sensor", "Managed", "door"))
        await self.checkpoint(lambda: self.runtime.update_sensor_stats("sensor", storage_module.utcnow(), "Managed", "door"))
        await self.checkpoint(lambda: self.runtime.update_managed_sensor("sensor", {"sensor_name": "After", "enabled": False}))
        await self.checkpoint(lambda: self.runtime.set_sensor_alert("sensor", "2026-10-09T12:00:00+00:00"))
        await self.checkpoint(lambda: self.runtime.clear_sensor_alert("sensor"))
        await self.checkpoint(lambda: self.runtime.remove_sensor_from_heatmap("sensor"))
        await self.checkpoint(lambda: self.runtime.reset_sensor_stats("sensor"))
        await self.checkpoint(lambda: self.runtime.delete_managed_sensor("sensor"))
        await self.checkpoint(lambda: self.runtime.clear_sensor_history("sensor", remove_stats=True))
        long_ago = storage_module.utcnow() - timedelta(days=400)
        await self.checkpoint(lambda: self.runtime.update_sensor_stats("removed", long_ago, "Removed", "pir"))
        await self.checkpoint(lambda: self.runtime._prune_heatmap_analytics())
        self.assertNotIn("removed", self.runtime.data["sensor_stats"])

    async def test_activity(self):
        for index in range(3):
            await self.checkpoint(lambda: self.runtime.log_activity("sensor", "pir", f"motion{index}", "on", "disarmed", "Sensor"))
            await self.checkpoint(lambda: self.runtime.log_user_activity(None, f"auth{index}", "failure"))
        with patch.object(storage_module, "_MAX_ACTIVITY_EVENTS_PER_DAY", 1), patch.object(storage_module, "_MAX_USER_ACTIVITY_EVENTS_PER_DAY", 1):
            await self.checkpoint(lambda: self.runtime._prune_activity())
            await self.checkpoint(lambda: self.runtime._prune_user_activity())

    async def test_audit(self):
        for action in ("keep", "remove", "keep2"):
            await self.checkpoint(lambda: self.runtime.log_credential_audit(action))
        await self.checkpoint(lambda: self.runtime.delete_credential_activity(lambda row: row["action"] == "remove"))
        await self.checkpoint(lambda: self.runtime.clear_credential_activity())
        past = storage_module.utcnow() - timedelta(days=120)
        with patch.object(storage_module, "utcnow", return_value=past):
            await self.checkpoint(lambda: self.runtime.log_credential_audit("expired"))
            await self.checkpoint(lambda: self.runtime.log_sos_audit("expired"))
        await self.checkpoint(lambda: self.runtime._prune_credential_audit())
        await self.checkpoint(lambda: self.runtime._prune_sos_audit())

    async def test_trigger(self):
        await self.checkpoint(lambda: self.runtime.start_trigger("armed_home", "sensor"))
        await self.checkpoint(lambda: self.runtime.append_trigger_event({"sensor": "second"}))
        with patch.object(storage_module, "MAX_TRIGGER_EVENTS_PER_INCIDENT", 1):
            await self.checkpoint(lambda: self.runtime.append_trigger_event({"sensor": "overflow"}))
        await self.checkpoint(lambda: self.runtime.close_trigger())
        self.runtime.get_history_settings()["security_retention_days"] = 1
        with patch.object(storage_module, "utcnow", return_value=storage_module.utcnow() + timedelta(days=120)):
            await self.checkpoint(lambda: self.runtime._prune_triggers())

    async def test_incident_identity_and_outcome_survive_replay(self):
        await self.checkpoint(lambda: self.runtime.start_trigger("armed_home", "Door", incident_id="alarm-one"))
        await self.checkpoint(lambda: self.runtime.close_trigger(incident_id="alarm-one", reason="disarmed", actor_id="owner"))
        row = self.runtime.data["alarm_triggers"][-1]
        self.assertEqual(row["incident_id"], "alarm-one")
        self.assertEqual(row["closure_reason"], "disarmed")
        self.assertEqual(row["closed_by"], "owner")

    async def test_maintenance(self):
        await self.checkpoint(lambda: self.runtime.log_user_activity(None, "before_purge", "success"))
        await self.checkpoint(lambda: self.runtime.log_config_audit(category="system", summary="Replay audit", force=True))
        result = await self.checkpoint(lambda: self.runtime.purge_visible_history())
        snapshots = self.runtime.list_history_recovery_snapshots()
        self.assertTrue(result["ok"])
        self.assertTrue(snapshots)
        await self.checkpoint(lambda: self.runtime.restore_history_recovery_snapshot(snapshots[0]["id"]))
        with patch.object(storage_module, "utcnow", return_value=storage_module.utcnow() - timedelta(days=30)):
            await self.checkpoint(lambda: self.runtime.log_activity("old", "pir", "expired", "on", "disarmed", "Old"))
        await self.checkpoint(lambda: self.runtime.run_history_cleanup(older_than_days=14, confirm_security=True, confirm_full_cleanup=True))

    async def test_notifications(self):
        delivery = "device_alert_notice_replay_matrix"
        record = await self.checkpoint(lambda: notifications.record_notification_history(
            self.runtime, event_type="sensor_alert", status="pending", device_id="phone", delivery_id=delivery,
            context={"incident_id": "replay-incident"}))
        await self.checkpoint(lambda: notifications.update_notification_history(self.runtime, record, status="accepted"))
        await self.checkpoint(lambda: notifications.hide_incident_from_origin_feed(
            self.runtime, "replay-incident", ["phone"]))
        await self.checkpoint(lambda: notifications.update_notification_history_receipt_request(
            self.runtime, record, receipt_requested=True, receipt_state="awaiting_receipt", delivery_id=delivery, expected_mobile_device_id="phone"))
        await self.checkpoint(lambda: notifications.record_notification_delivery_attempt(self.runtime, delivery, "direct", "accepted"))
        await self.checkpoint(lambda: notifications.confirm_notification_receipt(self.runtime, delivery, event_device_id="phone"))
        await self.checkpoint(lambda: notifications.record_notification_receipt_diagnostic(self.runtime, {"event": "receipt"}))
        await self.checkpoint(lambda: notifications.mark_notification_history_interaction_by_delivery(self.runtime, delivery, action_key="open"))
        await self.checkpoint(lambda: notifications.mark_notification_history_cleared_by_delivery(self.runtime, delivery))
        await self.checkpoint(lambda: notifications.mark_notification_history_interaction(self.runtime, record, action_key="ack", action_result="success"))
        await self.checkpoint(lambda: notifications.clear_notification_history(self.runtime))

    async def test_notification_cleanup_settings_and_tokenless_receipts(self):
        delivery = "device_alert_notice_tokenless_matrix"
        record = await self.checkpoint(lambda: notifications.record_notification_history(
            self.runtime, event_type="sensor_alert", status="pending", device_id="phone", delivery_id=delivery))
        await self.checkpoint(lambda: notifications.update_notification_history_receipt_request(
            self.runtime, record, receipt_requested=True, receipt_state="awaiting_receipt",
            expected_mobile_device_id="phone", correlation=notifications.build_receipt_correlation(tag="matrix")))
        self.assertTrue(await self.checkpoint(lambda: notifications.confirm_notification_receipt_by_event(
            self.runtime, {"tag": "matrix"}, event_device_id="phone")))
        await self.checkpoint(lambda: notifications.update_notification_history_receipt_request(
            self.runtime, record, receipt_requested=True, receipt_state="awaiting_receipt"))
        history = self.runtime.data["notifications"]["history"]
        await self.checkpoint(lambda: notifications.cleanup_notification_history(
            history, storage=self.runtime, now=storage_module.utcnow() + timedelta(hours=2)))
        self.assertEqual(history["records"][0]["status"], "interrupted")
        self.assertEqual(history["records"][0]["receipt_state"], "no_receipt_observed")
        await self.checkpoint(lambda: notifications.update_notification_history_settings(
            self.runtime, retention_days=notifications.MIN_RETENTION_DAYS, store_message_preview=True), changed=False)
        history = self.runtime.data["notifications"]["history"]
        await self.checkpoint(lambda: notifications.cleanup_notification_history(
            history, storage=self.runtime, now=storage_module.utcnow() + timedelta(days=120)))

    async def test_phone_departure(self):
        with patch.object(phone, "MAX_RECORDS", 2):
            for _ in range(3):
                await self.checkpoint(lambda: phone.record_phone_departure_activity(self.runtime, event_type="departure_grace_started"))
        with patch.object(phone, "_iso_now", return_value="2026-10-10T12:00:00+00:00"):
            await self.checkpoint(lambda: phone.cleanup_phone_departure_history(self.runtime.data["phone_departure_history"], storage=self.runtime))
        await self.checkpoint(lambda: phone.cleanup_phone_departure_history(self.runtime.data["phone_departure_history"], storage=self.runtime, now=storage_module.utcnow() + timedelta(days=100)))

    async def test_rf_bursts_and_low_battery(self):
        from tests.test_rf_learning_storage import pm
        constants = importlib.import_module(pm.__package__ + ".const")
        data = self.runtime.get_rf_bridge()
        namespace = {**vars(constants), "time": __import__("time"), "MAX_INGEST_DEVICE_LENGTH": 128,
                     "data": data, "settings": {"max_stored_bursts": 2},
                     "manager": SimpleNamespace(storage=self.runtime), "hass": self.runtime._hass,
                     "pairing_mgr": SimpleNamespace(ingest_burst=lambda **kwargs: None),
                     "_snapshot_alarm_context": AsyncMock(return_value=("disarmed", None)),
                     "_infer_intent": lambda _: "observe", "ha_local_iso": lambda: "2026-10-09T12:00:00+00:00",
                     "utc_timestamp": lambda: 1, "_emit": lambda *args: None,
                     "persistence": SimpleNamespace(record_ingress=lambda *args, **kwargs: None,
                         mark_dirty=lambda _: self.runtime.mark_history_dirty("rf_replay"))}
        definitions("rf_bridge/services.py", {"handle_ingest_envelope"}, namespace)
        for index in range(3):
            namespace["data"] = self.runtime.get_rf_bridge()
            namespace["manager"].storage = self.runtime
            await self.checkpoint(lambda: namespace["handle_ingest_envelope"]({"device": f"test{index}", "frames": []}))
        await self.checkpoint(lambda: self.runtime.update_sensor_stats("battery", storage_module.utcnow(), "Before", "pir"))
        bridge_module = importlib.import_module(pm.__package__ + ".bridge")
        await self.checkpoint(lambda: bridge_module.RFBridgeNormalizedBridge(SimpleNamespace(
            storage=self.runtime, hass=self.runtime._hass)).async_process_integrated_low_battery({
                "sensor_id": "battery", "sensor_name": "After", "sensor_type": "door", "battery_code": "LOW"}))
        await self.checkpoint(lambda: bridge_module.RFBridgeNormalizedBridge(SimpleNamespace(
            storage=self.runtime, hass=self.runtime._hass)).async_clear_integrated_low_battery("battery"))
        self.assertNotIn("low_battery", self.runtime.data["sensor_stats"]["battery"]["metadata"])

    async def test_critical_flush_waits_for_its_target_without_losing_newer_mutations(self):
        for index in range(8):
            await self.runtime.log_user_activity(None, f"backlog{index}", "success")
        target = self.runtime._history_dirty_seq
        expected = journal_module.digest(layout.history_payload(self.runtime.data))
        journal = self.runtime._split_layout._journals[self.runtime._history_generation]
        entered, release = threading.Event(), threading.Event()
        original = journal._append
        calls = 0

        def blocked(owner, batch):
            nonlocal calls
            calls += 1
            if calls == 2:
                entered.set()
                if not release.wait(5):
                    raise TimeoutError("test did not release writer")
            return original(owner, batch)

        with patch.object(journal_module, "MAX_BATCH_OPERATIONS", 2), patch.object(journal, "_append", blocked):
            flush = asyncio.create_task(self.runtime.flush_history("critical_backlog"))
            try:
                self.assertTrue(await asyncio.to_thread(entered.wait, 3))
                self.assertFalse(flush.done())
                self.assertLess(self.runtime._history_persisted_seq, target)
                await self.runtime.log_user_activity(None, "after_target", "success")
                await asyncio.wait_for(self.runtime.save(include_history=False), 1)
            finally:
                release.set()
            self.assertTrue(await asyncio.wait_for(flush, 3))
        composed = await self.runtime._split_layout.load_composed(self.runtime._store.value)
        self.assertEqual(journal_module.digest(layout.history_payload(composed)), expected)
        self.assertGreater(self.runtime._history_dirty_seq, self.runtime._history_persisted_seq)
        self.assertGreater(self.runtime.storage_write_health()["pending_mutation_count"], 0)
        await self.checkpoint(lambda: None, changed=False)

    async def test_failed_later_batch_cannot_acknowledge_a_critical_history_flush(self):
        for index in range(8):
            await self.runtime.log_user_activity(None, f"outage{index}", "success")
        target = self.runtime._history_dirty_seq
        journal = self.runtime._split_layout._journals[self.runtime._history_generation]
        append = journal._append
        calls = 0

        def fail(owner, batch):
            nonlocal calls
            calls += 1
            if calls == 2:
                raise OSError("second batch outage")
            return append(owner, batch)

        with patch.object(journal_module, "MAX_BATCH_OPERATIONS", 2), patch.object(journal, "_append", fail):
            self.assertFalse(await self.runtime.flush_history("critical_outage"))
        self.assertLess(self.runtime._history_persisted_seq, target)
        self.assertTrue(self.runtime.storage_write_health()["history_dirty"])
        self.assertEqual(len(self.runtime._split_layout.mutations.pending), 8)
        await self.checkpoint(lambda: None, changed=False)
