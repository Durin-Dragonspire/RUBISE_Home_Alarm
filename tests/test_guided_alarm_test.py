from __future__ import annotations

import copy
import asyncio
import importlib.util
import sys
import types
import unittest
from datetime import datetime, timezone
from pathlib import Path


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


def _load_module():
    package_name = "_home_alarm_guided_test"
    package = types.ModuleType(package_name)
    package.__path__ = [str(ROOT)]
    sys.modules[package_name] = package

    const = types.ModuleType(f"{package_name}.const")
    const.DOMAIN = "home_alarm"
    sys.modules[f"{package_name}.const"] = const

    homeassistant = types.ModuleType("homeassistant")
    helpers = types.ModuleType("homeassistant.helpers")
    helpers_event = types.ModuleType("homeassistant.helpers.event")
    helpers_storage = types.ModuleType("homeassistant.helpers.storage")
    util = types.ModuleType("homeassistant.util")
    dt = types.ModuleType("homeassistant.util.dt")

    class FakeStore:
        def __init__(self, *_args, **_kwargs):
            self.saved = None

        async def async_load(self):
            return None

        async def async_save(self, value):
            self.saved = copy.deepcopy(value)

    helpers_event.async_call_later = lambda *_args, **_kwargs: (lambda: None)
    helpers_storage.Store = FakeStore
    dt.utcnow = lambda: datetime.now(timezone.utc)
    dt.parse_datetime = lambda value: datetime.fromisoformat(value) if value else None
    helpers.event = helpers_event
    helpers.storage = helpers_storage
    util.dt = dt
    homeassistant.helpers = helpers
    homeassistant.util = util

    sys.modules["homeassistant"] = homeassistant
    sys.modules["homeassistant.helpers"] = helpers
    sys.modules["homeassistant.helpers.event"] = helpers_event
    sys.modules["homeassistant.helpers.storage"] = helpers_storage
    sys.modules["homeassistant.util"] = util
    sys.modules["homeassistant.util.dt"] = dt

    spec = importlib.util.spec_from_file_location(
        f"{package_name}.guided_test_manager",
        ROOT / "guided_test_manager.py",
    )
    module = importlib.util.module_from_spec(spec)
    sys.modules[spec.name] = module
    assert spec.loader is not None
    spec.loader.exec_module(module)
    return module


guided = _load_module()


class FakeStorage:
    def __init__(self):
        self.data = {
            "state": "disarmed",
            "zones": {
                "entry": {"name": "Entry", "sensors": ["door_1"]},
                "inside": {"name": "Inside", "sensors": ["motion_1"]},
            },
            "sensor_manager": {
                "sensors": {
                    "door_1": {"sensor_name": "Front door", "type": "door", "enabled": True},
                    "motion_1": {"sensor_name": "Hall motion", "type": "motion", "enabled": True},
                    "other_1": {"sensor_name": "Other motion", "type": "motion", "enabled": True},
                }
            },
            "modes": {"armed_away": {"name": "Away", "enabled": True}},
            "notifications": {"devices": {"phone": {"name": "Test phone", "enabled": True}}},
        }

    def get_registered_action_targets(self):
        return [{"id": "siren", "name": "Siren", "entity_id": "switch.siren", "enabled": True}]

    def credential_identity_public_payload(self):
        return {
            "identities": [{
                "credential_id": "credential_1",
                "label": "Test credential",
                "credential_type": "tag",
                "effective_status": "active",
            }],
            "readers": [{"reader_id": "reader_1", "name": "Entry reader", "enabled": True}],
        }


class GuidedAlarmTestTests(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        self.hass = types.SimpleNamespace(data={"home_alarm": {}})
        self.manager = guided.GuidedTestManager(self.hass, FakeStorage())

    async def _start(self, *, sensors=None, phases=None):
        await self.manager.create_session({
            "name": "Installation test",
            "sensor_ids": sensors or ["door_1", "motion_1"],
            "phases": phases or ["walk_test", "credentials", "review"],
            "acknowledged": True,
        })
        await self.manager.command("start", {})
        return self.manager.active_session

    async def test_contact_requires_open_and_closed_while_motion_needs_one_activation(self):
        session = await self._start()
        self.assertTrue(await self.manager.observe_sensor({
            "sensor_id": "door_1", "event": "open", "state": "open", "source_type": "ha_entity"
        }))
        self.assertEqual("in_progress", session["items"]["door_1"]["status"])
        self.assertTrue(await self.manager.observe_sensor({
            "sensor_id": "door_1", "event": "closed", "state": "closed", "source_type": "ha_entity"
        }))
        self.assertEqual("passed", session["items"]["door_1"]["status"])
        self.assertTrue(await self.manager.observe_sensor({
            "sensor_id": "motion_1", "event": "motion", "state": "active", "source_type": "mqtt"
        }))
        self.assertEqual("passed", session["items"]["motion_1"]["status"])

    async def test_injected_replayed_and_retained_events_never_pass_items(self):
        session = await self._start(sensors=["motion_1"])
        for source in ("manual_test_inject", "history_replay", "mqtt_retained"):
            self.assertTrue(await self.manager.observe_sensor({
                "sensor_id": "motion_1", "event": "motion", "state": "active", "source_type": source
            }))
        self.assertEqual("waiting", session["items"]["motion_1"]["status"])
        self.assertEqual(3, sum(event["type"] == "observation_ignored" for event in session["events"]))

    async def test_out_of_scope_physical_event_is_suppressed_without_counting(self):
        session = await self._start(sensors=["motion_1"])
        self.assertTrue(await self.manager.observe_sensor({
            "sensor_id": "other_1", "event": "motion", "state": "active", "source_type": "ha_entity"
        }))
        self.assertEqual("waiting", session["items"]["motion_1"]["status"])
        self.assertEqual("out_of_scope_sensor_observed", session["events"][-1]["type"])

    async def test_pause_and_starting_states_keep_live_effects_inert(self):
        await self.manager.create_session({
            "sensor_ids": ["motion_1"],
            "phases": ["walk_test"],
            "acknowledged": True,
        })
        self.assertTrue(self.manager.blocks_live_alarm_actions())
        self.assertTrue(self.manager.should_suppress_credential_effects())
        await self.manager.command("start", {})
        await self.manager.command("pause", {})
        self.assertTrue(await self.manager.observe_sensor({
            "sensor_id": "motion_1", "event": "motion", "state": "active", "source_type": "ha_entity"
        }))
        self.assertEqual("waiting", self.manager.active_session["items"]["motion_1"]["status"])

    async def test_real_emergency_ends_the_session_before_it_runs(self):
        """Audit V6: a guided test must never swallow a real SOS or duress."""
        tasks = []
        self.hass.async_create_task = lambda coro: tasks.append(asyncio.ensure_future(coro))
        await self._start(sensors=["motion_1"])
        self.assertTrue(self.manager.blocks_live_alarm_actions())

        self.assertTrue(self.manager.end_for_emergency("sos_pin"))

        # Live actions are unblocked synchronously, before the SOS runs.
        self.assertFalse(self.manager.blocks_live_alarm_actions())
        self.assertFalse(self.manager.should_suppress_credential_effects())
        await asyncio.gather(*tasks)
        self.assertIsNone(self.manager.active_session)
        report = self.manager.public_state()["reports"][0]
        self.assertEqual("cancelled", report["status"])
        self.assertEqual("ended_by_emergency", report["events"][-1]["type"])
        self.assertFalse(self.manager.end_for_emergency("sos_pin"))

    async def test_session_requires_explicit_shadow_safety_acknowledgement(self):
        with self.assertRaisesRegex(ValueError, "safety_acknowledgement_required"):
            await self.manager.create_session({
                "sensor_ids": ["motion_1"],
                "phases": ["walk_test"],
            })

    async def test_notification_only_session_does_not_require_a_sensor(self):
        state = await self.manager.create_session({
            "notification_device_ids": ["phone"],
            "phases": ["notifications", "review"],
            "acknowledged": True,
        })
        session = state["active_session"]
        self.assertEqual({}, session["items"])
        self.assertEqual(["phone"], session["notification_device_ids"])

    async def test_action_only_session_does_not_require_a_sensor(self):
        state = await self.manager.create_session({
            "action_target_ids": ["siren"],
            "phases": ["actions", "review"],
            "acknowledged": True,
        })
        session = state["active_session"]
        self.assertEqual({}, session["items"])
        self.assertEqual(["siren"], session["action_target_ids"])

    async def test_walk_test_requires_at_least_one_valid_sensor(self):
        with self.assertRaisesRegex(ValueError, "no_sensors_selected"):
            await self.manager.create_session({
                "notification_device_ids": ["phone"],
                "phases": ["walk_test", "notifications"],
                "acknowledged": True,
            })

    async def test_credentials_are_preapproval_and_direct_action_safe_for_entire_session(self):
        session = await self._start(sensors=["motion_1"], phases=["walk_test"])
        self.assertTrue(await self.manager.observe_credential(
            {"credential_type": "tag"},
            user={"id": "user_1", "name": "Test user"},
            reader={"reader_id": "reader_1", "name": "Entry reader"},
        ))
        self.assertEqual("recognized", session["credential_observations"][0]["status"])
        self.assertTrue(self.manager.should_suppress_credential_effects())

    async def test_selected_credential_and_reader_scope_is_enforced(self):
        await self.manager.create_session({
            "sensor_ids": ["motion_1"],
            "credential_ids": ["credential_1"],
            "reader_ids": ["reader_1"],
            "phases": ["credentials"],
            "acknowledged": True,
        })
        await self.manager.command("start", {})
        session = self.manager.active_session
        self.assertTrue(await self.manager.observe_credential(
            {"credential_type": "tag"},
            user={"id": "user_1", "name": "Test user"},
            reader={"reader_id": "other_reader", "name": "Other reader"},
            identity={"credential_id": "credential_1"},
        ))
        self.assertEqual([], session["credential_observations"])
        self.assertEqual("out_of_scope_credential_observed", session["events"][-1]["type"])
        self.assertTrue(await self.manager.observe_credential(
            {"credential_type": "tag"},
            user={"id": "user_1", "name": "Test user"},
            reader={"reader_id": "reader_1", "name": "Entry reader"},
            identity={"credential_id": "credential_1"},
        ))
        self.assertEqual(1, len(session["credential_observations"]))

    async def test_paused_session_does_not_advance_credential_evidence(self):
        session = await self._start(sensors=["motion_1"], phases=["credentials"])
        await self.manager.command("pause", {})
        self.assertTrue(await self.manager.observe_credential(
            {"credential_type": "tag"},
            user={"id": "user_1", "name": "Test user"},
            reader={"reader_id": "reader_1", "name": "Entry reader"},
            identity={"credential_id": "credential_1"},
        ))
        self.assertEqual([], session["credential_observations"])
    async def test_manual_phase_result_cannot_claim_a_pass(self):
        await self._start(phases=["walk_test", "notifications"])
        await self.manager.record_phase_result("notifications", {"status": "passed", "summary": "claimed"})
        self.assertEqual(
            "needs_review",
            self.manager.active_session["phase_results"]["notifications"]["status"],
        )

    async def test_finish_converts_incomplete_items_and_persists_report(self):
        await self._start()
        state = await self.manager.command("finish", {})
        self.assertIsNone(state["active_session"])
        self.assertEqual(1, len(state["reports"]))
        self.assertEqual(2, state["reports"][0]["summary"]["needs_review"])
        self.assertIsNotNone(self.manager._store.saved)

    async def test_saved_sessions_and_reports_refresh_overview_health(self):
        # Overview's "latest guided test needs review" item must follow the
        # newest report instead of keeping the previous result.
        requested = []
        self.hass.data["home_alarm"]["system_health_registry"] = types.SimpleNamespace(
            schedule_dependency_refresh=lambda domains: requested.append(set(domains)),
        )
        await self._start()
        await self.manager.command("finish", {})
        self.assertTrue(requested)
        self.assertTrue(all(domains == {"guided_test"} for domains in requested))

    async def test_health_refresh_failure_never_blocks_a_save(self):
        def broken(_domains):
            raise RuntimeError("registry stopping")

        self.hass.data["home_alarm"]["system_health_registry"] = types.SimpleNamespace(
            schedule_dependency_refresh=broken,
        )
        state = await self._start()
        self.assertIsNotNone(state)
        self.assertIsNotNone(self.manager._store.saved)

    async def test_failed_persistence_rolls_back_and_is_reported(self):
        before = self.manager.public_state()

        async def fail_save(_value):
            raise OSError("disk unavailable")

        self.manager._store.async_save = fail_save
        with self.assertRaisesRegex(OSError, "disk unavailable"):
            await self.manager.create_session({
                "sensor_ids": ["motion_1"],
                "phases": ["walk_test"],
                "acknowledged": True,
            })
        self.assertEqual(before, self.manager.public_state())

    async def test_legacy_naive_expiry_is_treated_as_utc(self):
        await self.manager.create_session({
            "sensor_ids": ["motion_1"],
            "phases": ["walk_test"],
            "acknowledged": True,
        })
        self.manager.active_session["expires_at"] = "2099-01-01T00:00:00"
        self.manager._schedule_expiry()
        self.assertIsNotNone(self.manager._expiry_cancel)

    async def test_concurrent_session_creation_has_one_authoritative_winner(self):
        payload = {
            "sensor_ids": ["motion_1"],
            "phases": ["walk_test"],
            "acknowledged": True,
        }
        results = await asyncio.gather(
            self.manager.create_session(payload),
            self.manager.create_session(payload),
            return_exceptions=True,
        )
        self.assertEqual(1, sum(isinstance(item, dict) for item in results))
        self.assertEqual(
            1,
            sum(isinstance(item, ValueError) and str(item) == "session_already_active" for item in results),
        )

    async def test_malformed_persisted_report_shape_is_ignored(self):
        self.manager._store.async_load = lambda: None
        self.manager._data["reports"] = {"not": "a list"}
        self.manager._prune_reports()
        self.assertEqual([], self.manager._data["reports"])


class GuidedAlarmTestUiTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.dialog = (ROOT / "www/home_alarm/components/guided_test_dialog.js").read_text(encoding="utf-8")
        cls.sensors = (ROOT / "www/home_alarm/components/sensors.js").read_text(encoding="utf-8")
        cls.overview = (ROOT / "www/home_alarm/components/overview.js").read_text(encoding="utf-8")
        cls.panel = (ROOT / "www/home_alarm/panel.js").read_text(encoding="utf-8")
        cls.alarm = (ROOT / "alarm_control_panel.py").read_text(encoding="utf-8")

    def test_dialog_exposes_setup_session_reports_and_safe_exports(self):
        for marker in (
            "Guided alarm test", "Shadow test", "credential_ids", "notification_device_ids",
            "retest_sensor", "rehearse_delays", "test_notification", "test_action", "_adminPin", "_downloadJson", "_downloadCsv", "_printReport", 'role="dialog"',
        ):
            self.assertIn(marker, self.dialog)


    def test_executable_phases_are_authorized_and_evidence_driven(self):
        for marker in (
            '"rehearse_delays"', '"test_notification"', '"test_action"',
            'type="password"', 'confirm_risky: true',
        ):
            self.assertIn(marker, self.dialog)
    def test_entry_points_and_lazy_loading_are_wired(self):
        self.assertIn("openGuidedTest", self.sensors)
        self.assertIn("guided_test_dialog.js?v=17", self.sensors)
        self.assertIn('this._navigate("sensors", "guided_test")', self.overview)
        self.assertIn('e?.detail?.action === "guided_test"', self.panel)

    def test_targeted_reader_entry_resets_and_preselects_the_reader(self):
        self.assertIn('readerId = ""', self.dialog)
        self.assertIn("this._draft = this._emptyDraft()", self.dialog)
        self.assertIn("reader_ids: [selectedReaderId]", self.dialog)
        self.assertIn("generation !== this._requestGeneration", self.dialog)
        self.assertIn("this._loadedGeneration !== generation", self.dialog)

    def test_dialog_is_responsive_and_avoids_horizontal_scrolling(self):
        self.assertIn("@media (max-width: 760px)", self.dialog)
        self.assertIn("overflow-x: hidden", self.dialog)
        self.assertIn("overflow-wrap: anywhere", self.dialog)

    def test_canonical_alarm_mutators_are_shadow_guarded(self):
        self.assertIn("def _guided_test_blocks_live_actions", self.alarm)
        for method in ("_perform_disarm_locked", "_trigger_sos_locked", "_begin_arming", "_trigger_locked"):
            start = self.alarm.index(f"def {method}")
            body = self.alarm[start:start + 1000]
            self.assertIn("_guided_test_blocks_live_actions()", body, method)


if __name__ == "__main__":
    unittest.main()



