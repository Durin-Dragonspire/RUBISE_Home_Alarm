"""History keeps, orders, restores and limits exactly the records it says it does."""
from __future__ import annotations

import ast
import asyncio
import copy
import csv
import hashlib
import io
import json
import threading
import types
import unittest
from datetime import datetime, timedelta, timezone
from pathlib import Path
from unittest.mock import patch
from zoneinfo import ZoneInfo

from aiohttp import web

from tests import test_config_audit, test_history_journal, test_history_maintenance, test_mobile_feeds
from tests import test_phone_departure_history as departure_tests

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
storage_module = test_history_maintenance.storage_module
ANA, BOB = {"id": "ana", "name": "Ana"}, {"id": "bob", "name": "Bob"}


def _rows(store):
    return [row for rows in store.data["user_activity_log"].values() for row in rows]


class ActivityRecordTests(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        self.store = test_history_maintenance._store()
        self.store.data["user_activity_log"] = {}

    async def test_extra_fields_cannot_change_who_what_or_when(self):
        await self.store.log_user_activity(ANA, "disarm", "failure", "why", {
            "ts": "x", "user_id": "bob", "user_name": "Bob", "action": "arm_home", "result": "success",
            "details": "other", "source": "card",
        })
        row = _rows(self.store)[0]
        self.assertEqual(
            (row["user_id"], row["user_name"], row["action"], row["result"], row["details"], row["source"]),
            ("ana", "Ana", "disarm", "failure", "why", "card"),
        )
        self.assertNotEqual(row["ts"], "x")

    async def _failures_then(self, *actions, delay=0):
        for _ in range(3):
            await self.store.log_user_activity(None, "failed_pin", "failure")
        await self.store.record_successful_auth(ANA)
        real = storage_module.utcnow()
        with patch.object(storage_module, "utcnow", lambda: real + timedelta(seconds=delay)):
            for user, result in actions:
                await self.store.log_user_activity(user, "arm_home", result)
        return [row.get("prior_failures") for row in _rows(self.store)[3:]]

    async def test_failed_attempts_are_noted_on_the_action_they_led_to(self):
        self.assertEqual(await self._failures_then((ANA, "success"), (ANA, "success")), [3, None])

    async def test_failed_attempts_are_not_blamed_on_the_next_person(self):
        self.assertEqual(await self._failures_then((ANA, "failure"), (BOB, "success")), [None, None])

    async def test_failed_attempts_are_not_attached_to_a_much_later_action(self):
        self.assertEqual(await self._failures_then((ANA, "success"), delay=600), [None])


class PromptSaveTests(unittest.IsolatedAsyncioTestCase):
    asyncSetUp = test_history_journal.JournalRuntimeTests.asyncSetUp
    asyncTearDown = test_history_journal.JournalRuntimeTests.asyncTearDown

    async def _expedited(self, write):
        await self.runtime.flush_history()
        self.assertIsNone(self.runtime._history_expedite_deadline)
        await write
        return self.runtime._history_expedite_deadline is not None

    async def test_security_records_do_not_wait_for_the_routine_interval(self):
        runtime = self.runtime
        self.assertTrue(await self._expedited(runtime.log_user_activity(ANA, "disarm", "success")))
        self.assertTrue(await self._expedited(runtime.log_user_activity(None, "failed_pin", "failure")))
        self.assertTrue(await self._expedited(runtime.log_credential_audit("credential_used", "success")))
        await runtime.start_trigger("armed_home", "door")
        self.assertTrue(await self._expedited(runtime.append_trigger_event({"sensor": "hall"})))
        self.assertTrue(await self._expedited(runtime.close_trigger()))

    async def test_an_alarm_that_starts_while_disarmed_is_recorded_as_disarmed(self):
        await self.runtime.start_trigger(None, "Smoke")
        self.assertEqual(self.runtime.data["alarm_triggers"][-1]["mode"], "disarmed")

    async def test_phone_diagnostics_and_sensors_still_use_the_interval(self):
        runtime = self.runtime
        self.assertFalse(await self._expedited(
            runtime.log_user_activity(None, "location_aware_location_refresh_requested", "success")))
        self.assertFalse(await self._expedited(
            runtime.log_activity("door", "door", "contact", "open", None, "Door")))

    async def test_a_disarm_reaches_the_disk_without_the_interval_passing(self):
        await self.runtime.log_user_activity(ANA, "disarm", "success", defer_save=True)
        task = self.runtime._history_flush_task
        await asyncio.wait_for(asyncio.shield(task), 5)
        loaded = await self.runtime._split_layout.load_composed(self.runtime._store.value)
        self.assertEqual([row["action"] for rows in loaded["user_activity_log"].values() for row in rows], ["disarm"])


class RecoveryTests(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        self.store = test_history_maintenance._store()

        async def commit(*_args, **_kwargs):
            return True

        self.store.commit_history_mutation = commit
        self.now = storage_module.utcnow()

    async def _purge(self):
        await self.store.purge_visible_history.__wrapped__(self.store)
        return self.store.list_history_recovery_snapshots()[0]["id"]

    async def _restore(self, snapshot):
        await self.store.restore_history_recovery_snapshot.__wrapped__(self.store, snapshot)

    async def test_repeated_events_all_come_back_and_only_once(self):
        row = {"ts": "2026-06-11T10:20:00+00:00", "sensor_id": "door", "event": "contact", "state": "open"}
        self.store.data["activity_log"]["2026-06-11"] = [dict(row) for _ in range(3)]
        snapshot = await self._purge()
        for _ in range(2):
            await self._restore(snapshot)
            self.assertEqual(self.store.data["activity_log"]["2026-06-11"], [row] * 3)
            self.assertEqual(len(self.store.data["alarm_triggers"]), 1)

    async def test_newer_sensor_statistics_survive_a_restore(self):
        old = {"sensor_name": "Hall", "sensor_type": "motion", "first_seen": "2026-05-01T10:00:00+00:00",
               "last_seen": "2026-06-10T10:00:00+00:00", "sample_count": 40, "weekday_events": 30,
               "weekend_events": 10, "active_dates": ["2026-05-01", "2026-06-10"],
               "anomaly_monitoring_enabled": True}
        self.store.data["sensor_stats"] = {"hall": dict(old), "gone": dict(old)}
        snapshot = await self._purge()
        self.store.data["sensor_stats"]["hall"] = {
            **old, "first_seen": "2026-06-11T09:00:00+00:00", "last_seen": "2026-06-11T11:00:00+00:00",
            "sample_count": 2, "weekday_events": 2, "weekend_events": 0, "active_dates": ["2026-06-11"],
            "anomaly_monitoring_enabled": False,
        }
        for _ in range(2):
            await self._restore(snapshot)
            hall = self.store.data["sensor_stats"]["hall"]
            self.assertEqual(hall["last_seen"], "2026-06-11T11:00:00+00:00")
            self.assertEqual(hall["first_seen"], "2026-05-01T10:00:00+00:00")
            self.assertEqual(hall["sample_count"], 42)
            self.assertEqual(hall["active_dates"], ["2026-05-01", "2026-06-10", "2026-06-11"])
            self.assertFalse(hall["anomaly_monitoring_enabled"])
            self.assertEqual(self.store.data["sensor_stats"]["gone"], old)

    async def test_cleanup_without_a_choice_removes_nothing(self):
        before = copy.deepcopy(self.store.data)
        for scopes in ([], ["nonsense"], "", {}):
            with self.subTest(scopes=scopes), self.assertRaisesRegex(ValueError, "history_cleanup_scope_required"):
                await self.store.run_history_cleanup.__wrapped__(self.store, 14, scopes)
        self.assertEqual(self.store.data["activity_log"], before["activity_log"])
        self.assertEqual(self.store.preview_history_cleanup(14)["scopes"], ["heatmap_analytics", "sensor_activity"])

    async def test_heatmap_retention_drops_only_expired_removed_sensors(self):
        seen = lambda days: {"last_seen": (self.now - timedelta(days=days)).isoformat()}
        self.store.data["sensor_manager"] = {"sensors": {"silent": {"enabled": True}}}
        self.store.data["sensor_stats"] = {"silent": seen(400), "old": seen(181), "recent": seen(179)}
        self.store._prune_activity()
        self.assertEqual(set(self.store.data["sensor_stats"]), {"silent", "recent"})
        self.store.update_history_settings({"heatmap_retention_days": 90})
        self.store._prune_activity()
        self.assertEqual(set(self.store.data["sensor_stats"]), {"silent"})


class RetentionInputTests(unittest.TestCase):
    def check(self, value, current=-1, confirm=False, key="security_retention_days"):
        return storage_module.history_retention_patch({key: current}, {key: value}, confirm_security=confirm)

    def test_blank_leaves_the_saved_value(self):
        for value in (None, "", "  "):
            self.assertEqual(self.check(value), {})

    def test_too_short_or_unreadable_values_are_refused(self):
        for value in (0, 1, 29, "29", -2, True, 45.5, "abc", [], float("inf")):
            with self.subTest(value=value), self.assertRaisesRegex(ValueError, "history_retention_invalid"):
                self.check(value, confirm=True)
        with self.assertRaises(ValueError):
            self.check(-1, key="heatmap_retention_days")

    def test_keeping_security_events_for_less_time_needs_confirmation(self):
        for value, current in ((365, -1), (30, 365)):
            with self.assertRaisesRegex(ValueError, "security_retention_confirmation_required"):
                self.check(value, current)
            self.assertEqual(self.check(value, current, confirm=True), {"security_retention_days": value})
        for value, current in ((-1, 30), (365, 30), (30, 30), (-1, -1)):
            self.assertEqual(self.check(value, current), {"security_retention_days": value})


class ExportTests(unittest.TestCase):
    def test_audit_export_holds_every_matching_entry(self):
        audit = test_config_audit
        module = next(value for value in vars(audit).values() if hasattr(value, "export_audit_entries"))
        now = datetime.now(timezone.utc)
        data = {}
        module.ensure_audit_log(data)["entries"].extend(
            {"id": str(index), "created_at": (now - timedelta(minutes=index)).isoformat(),
             "category": "users" if index % 2 else "modes", "action": "update", "summary": "x"}
            for index in range(1400)
        )
        self.assertEqual(len(module.export_audit_entries(data, {"limit": "100"})["entries"]), 1400)
        content = module.export_audit_entries(data, {"category": "users"}, fmt="csv")["content"]
        self.assertEqual(len(list(csv.DictReader(io.StringIO(content)))), 700)


class MobileFeedIdTests(unittest.TestCase):
    def test_two_changes_in_one_second_have_their_own_ids_and_pages(self):
        storage = test_mobile_feeds.Storage()
        row = {"ts": "2026-08-16T10:00:00+00:00", "sensor_id": "door", "sensor_name": "Door",
               "sensor_type": "door", "event": "contact"}
        storage.data.update(user_activity_log={}, activity_log={"2026-08-16": [{**row, "state": "open"}]})
        page = lambda **extra: test_mobile_feeds.feeds.mobile_activity_feed(
            storage, test_mobile_feeds.Devices(), "p", "ha-alice",
            start_at="2026-08-16T00:00:00+00:00", end_at="2026-08-16T23:00:00+00:00", **extra)
        # The ID an event had before this fix.
        seen = page()["items"][0]["observed_at"]
        original = hashlib.sha256(f"sensor\0{seen}\0{seen}\0door\0contact\0{1}".encode()).hexdigest()[:32]
        self.assertEqual(page()["items"][0]["id"], original)
        storage.data["activity_log"]["2026-08-16"].append({**row, "state": "closed"})
        ids = {item["state"]: item["id"] for item in page()["items"]}
        self.assertEqual(ids["open"], original)
        self.assertNotEqual(ids["open"], ids["closed"])
        first = page(limit=1)
        second = page(limit=1, direction="older", page_cursor=first["older_cursor"])
        self.assertEqual({first["items"][0]["state"], second["items"][0]["state"]}, {"open", "closed"})


class DepartureWarningTests(unittest.IsolatedAsyncioTestCase):
    async def test_expiry_does_not_warn_about_the_safety_cap(self):
        module = departure_tests.phone_departure_history
        storage = departure_tests.FakeStorage()

        async def record():
            self.assertIsNotNone(await module.record_phone_departure_activity(
                storage, event_type="profile_needs_attention", profile={"id": "one", "name": "Phone"}))
            return storage.data["phone_departure_history"]

        history = await record()
        history["records"][0]["created_at"] = (module.utcnow() - timedelta(days=400)).isoformat()
        storage._phone_history_capacity = None
        history = await record()
        self.assertEqual(len(history["records"]), 1)
        self.assertIsNone(history.get("capacity_warning"))
        with patch.object(module, "MAX_RECORDS", 1):
            history = await record()
        self.assertEqual(history["capacity_warning"]["removed"], 1)


class HistoryViewTests(unittest.IsolatedAsyncioTestCase):
    """The real view code from api.py, run with Athens as the home time zone."""

    NAMES = {
        "AlarmTimelineView", "AlarmTriggersView", "AlarmActivityView", "AlarmUserActivityView",
        "_history_trigger_mode",
        "_convert_utc_to_local", "_normalize_activity_entry", "_activity_entries_by_day",
        "_project_activity_entries", "_normalized_activity_entries", "_activity_view_grouped",
        "_activity_day_key", "_history_sort_time", "_HistorySnapshot", "_encode_history", "_history_response",
        "AlarmHistorySettingsView", "_reject_non_boolean_fields",
        "_no_cache_json", "_SENSOR_TYPE_EVENTS", "_ACTION_ICONS", "_NO_CACHE_HEADERS",
    }

    @classmethod
    def setUpClass(cls):
        coalescer = test_mobile_feeds.load("activity_coalescer")
        classification = test_mobile_feeds.load("history_classification")
        zone = ZoneInfo("Europe/Athens")
        cls.api = {
            **{key: value for module in (coalescer, classification)
               for key, value in vars(module).items() if not key.startswith("__")},
            "__name__": "history_views", "HomeAssistantView": object, "HomeAssistant": object, "web": web,
            "json": json, "copy": copy, "_get_storage": lambda hass: hass.storage,
            "_STATEFUL_SENSOR_TYPES": {"door"}, "_LOGGER": types.SimpleNamespace(warning=print),
            "parse_datetime": lambda value: datetime.fromisoformat(value) if value else None,
            "as_local": lambda value: value.astimezone(zone),
        }

        def named(node):
            targets = [node, *getattr(node, "targets", []), getattr(node, "target", None)]
            return any(getattr(item, "name", getattr(item, "id", None)) in cls.NAMES for item in targets)

        tree = ast.parse((ROOT / "api.py").read_text(encoding="utf-8"))
        exec(compile(ast.Module([node for node in tree.body if named(node)], []), "api.py", "exec"), cls.api)
        cls.coalescer = coalescer

    def setUp(self):
        self.threads = set()
        config = self.coalescer.normalize_activity_coalescing_config({})
        self.storage = types.SimpleNamespace(data={}, get_activity_coalescing=lambda: config)

    async def get(self, view, **query):
        async def run(job):
            def record():
                self.threads.add(threading.get_ident())
                return job()
            return await asyncio.to_thread(record)

        hass = types.SimpleNamespace(storage=self.storage, async_add_executor_job=run)
        response = await self.api[view]().get(types.SimpleNamespace(app={"hass": hass}, query=query))
        self.assertEqual(response.content_type, "application/json")
        self.assertIn("no-store", response.headers["Cache-Control"])
        return json.loads(response.body)

    def user(self, ts, action):
        return {"ts": ts, "user_id": "ana", "user_name": "Ana", "action": action, "result": "success"}

    async def test_order_is_right_when_the_clocks_go_back(self):
        self.storage.data["user_activity_log"] = {"2026-10-25": [
            self.user("2026-10-25T00:50:00.000+00:00", "arm_home"),
            self.user("2026-10-25T01:10:00.000+00:00", "disarm"),
        ]}
        items = await self.get("AlarmTimelineView")
        self.assertEqual([item["data"]["action"] for item in items], ["disarm", "arm_home"])
        self.assertEqual(items[0]["ts"], "2026-10-25T03:10:00+02:00")

    async def test_newest_first_also_holds_within_one_second(self):
        second = "2026-10-26T01:10:00"
        self.storage.data.update(
            user_activity_log={"2026-10-26": [
                self.user(f"{second}.100+00:00", "arm_home"), self.user(f"{second}.900+00:00", "disarm")]},
            activity_log={"2026-10-26": [{"ts": f"{second}+00:00", "sensor_id": "d", "sensor_type": "door",
                                          "sensor_name": "Door", "event": "contact", "state": "open"}]},
            alarm_triggers=[{"start": f"{second}+00:00", "mode": "armed_home", "initial_sensor": "d",
                             "events": [{"ts": f"{second}+00:00", "sensor": "d"}]}],
        )
        items = await self.get("AlarmTimelineView")
        self.assertEqual(
            [item["data"].get("action") or item["type"] for item in items],
            ["disarm", "arm_home", "trigger_event", "trigger", "sensor"],
        )

    async def test_an_alarm_while_disarmed_says_disarmed(self):
        start = "2026-10-01T00:00:00+00:00"
        self.storage.data["alarm_triggers"] = [
            {"start": start, "mode": mode, "initial_sensor": "Smoke", "events": []} for mode in (None, "armed_home")
        ] + [{"start": start, "initial_sensor": "Smoke", "events": []}]
        # A record that never had a mode stays unknown.
        expected = ["disarmed", "armed_home", None]
        self.assertEqual([row["mode"] for row in await self.get("AlarmTriggersView")], expected)
        self.assertCountEqual([row["data"]["mode"] for row in await self.get("AlarmTimelineView")], expected)

    async def test_views_are_built_off_the_event_loop(self):
        self.storage.data.update(
            alarm_triggers=[{"start": "2026-10-01T00:00:00+00:00", "events": []},
                            {"start": "2026-10-02T00:00:00+00:00", "closed": "2026-10-02T00:05:00+00:00"}],
            user_activity_log={"2026-10-01": [self.user("2026-10-01T00:00:00+00:00", "disarm")]},
            activity_log={"2026-10-01": [
                {"ts": f"2026-10-01T00:{index // 60:02}:{index % 60:02}+00:00", "sensor_id": f"s{index}",
                 "sensor_name": "Ω, \"door\"", "sensor_type": "door", "event": "contact", "state": "open"}
                for index in range(1201)]},
        )
        triggers = await self.get("AlarmTriggersView")
        # Oldest first is the contract of this endpoint.
        self.assertEqual([row["start"][:10] for row in triggers], ["2026-10-01", "2026-10-02"])
        activity = await self.get("AlarmActivityView")
        self.assertEqual([row["sensor_id"] for row in activity["2026-10-01"]], [f"s{i}" for i in range(1201)])
        self.assertEqual(activity["2026-10-01"][0]["sensor_name"], "Ω, \"door\"")
        users = await self.get("AlarmUserActivityView")
        self.assertEqual(users["2026-10-01"][0]["ts"], "2026-10-01T03:00:00+03:00")
        self.assertEqual(len(await self.get("AlarmTimelineView")), 1204)
        self.assertNotIn(threading.get_ident(), self.threads)

    async def test_empty_history_and_missing_storage(self):
        self.assertEqual(await self.get("AlarmActivityView"), {})
        self.assertEqual(await self.get("AlarmTimelineView"), [])
        self.storage = None
        self.assertEqual(await self.get("AlarmTriggersView"), [])
        self.assertEqual(await self.get("AlarmUserActivityView"), {})

    async def test_settings_endpoint_checks_retention_before_saving(self):
        store = test_history_maintenance._store()

        async def admin(*_args):
            return {"id": "ana", "name": "Ana"}, None

        async def saved(*_args):
            return None

        async def body(request):
            return request.body

        self.api.update(
            _require_admin_session=lambda request: None, _validate_admin_pin_from_body=admin,
            _history_request_json=body, _save_api_config=saved, _history_status_payload=lambda _store: {},
            _error=lambda message, status=400: types.SimpleNamespace(status=status, message=message),
            history_retention_patch=storage_module.history_retention_patch,
        )

        async def post(settings, **extra):
            hass = types.SimpleNamespace(storage=store)
            response = await self.api["AlarmHistorySettingsView"]().post(
                types.SimpleNamespace(app={"hass": hass}, body={"settings": settings, **extra}))
            return response.status, store.get_history_settings()["security_retention_days"]

        self.assertEqual(await post({"security_retention_days": 0}, confirm_security=True), (400, -1))
        self.assertEqual(await post({"security_retention_days": 60}), (400, -1))
        self.assertEqual(await post({"security_retention_days": 60}, confirm_security="true"), (400, -1))
        self.assertEqual(await post({"security_retention_days": None}), (200, -1))
        self.assertEqual(await post({"security_retention_days": 60}, confirm_security=True), (200, 60))
        self.assertEqual(await post({"security_retention_days": -1}), (200, -1))

    async def test_a_snapshot_does_not_change_while_an_alarm_runs(self):
        trigger = {"start": "2026-10-01T00:00:00+00:00", "events": [{"ts": "2026-10-01T00:00:00+00:00"}]}
        self.storage.data.update(alarm_triggers=[trigger], activity_log={"2026-10-01": []})
        snapshot = self.api["_HistorySnapshot"](self.storage).data
        trigger["events"].append({"ts": "2026-10-01T00:00:05+00:00"})
        trigger["closed"] = "2026-10-01T00:00:06+00:00"
        self.storage.data["activity_log"]["2026-10-01"].append({})
        self.assertEqual(len(snapshot["alarm_triggers"][0]["events"]), 1)
        self.assertNotIn("closed", snapshot["alarm_triggers"][0])
        self.assertEqual(snapshot["activity_log"], {"2026-10-01": []})


if __name__ == "__main__":
    unittest.main()
