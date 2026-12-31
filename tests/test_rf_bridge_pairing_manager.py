from __future__ import annotations

import ast
import asyncio
import importlib.util
import logging
import sys
import types
import unittest
from datetime import datetime
from pathlib import Path
from typing import Any


def _load_pairing_manager_module():
    root = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
    package_name = "_rf_bridge_test"
    package = types.ModuleType(package_name)
    package.__path__ = [str(root / "rf_bridge")]
    sys.modules[package_name] = package

    homeassistant = types.ModuleType("homeassistant")
    util = types.ModuleType("homeassistant.util")
    dt = types.ModuleType("homeassistant.util.dt")
    dt.utcnow = datetime.utcnow
    util.dt = dt
    homeassistant.util = util
    sys.modules.setdefault("homeassistant", homeassistant)
    sys.modules.setdefault("homeassistant.util", util)
    sys.modules.setdefault("homeassistant.util.dt", dt)

    const_spec = importlib.util.spec_from_file_location(
        f"{package_name}.const",
        root / "rf_bridge" / "const.py",
    )
    const_module = importlib.util.module_from_spec(const_spec)
    sys.modules[f"{package_name}.const"] = const_module
    assert const_spec.loader is not None
    const_spec.loader.exec_module(const_module)

    manager_spec = importlib.util.spec_from_file_location(
        f"{package_name}.pairing_manager",
        root / "rf_bridge" / "pairing_manager.py",
    )
    manager_module = importlib.util.module_from_spec(manager_spec)
    sys.modules[f"{package_name}.pairing_manager"] = manager_module
    assert manager_spec.loader is not None
    manager_spec.loader.exec_module(manager_module)
    return manager_module


pm = _load_pairing_manager_module()


def _load_rf_persistence_coordinator():
    source_path = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm") / "rf_bridge" / "services.py"
    tree = ast.parse(source_path.read_text(encoding="utf-8"))
    class_node = next(
        node
        for node in tree.body
        if isinstance(node, ast.ClassDef) and node.name == "RFPersistenceCoordinator"
    )
    namespace = {
        "asyncio": asyncio,
        "time": __import__("time"),
        "Any": Any,
        "_LOGGER": logging.getLogger("rf_persistence_test"),
    }
    exec(compile(ast.Module(body=[class_node], type_ignores=[]), str(source_path), "exec"), namespace)
    return namespace["RFPersistenceCoordinator"]


RFPersistenceCoordinator = _load_rf_persistence_coordinator()


class _TaskHass:
    @staticmethod
    def async_create_task(coro, name=None):
        return asyncio.create_task(coro, name=name)


class _CountingStorage:
    def __init__(self, failures=0):
        self.calls = 0
        self.failures = failures

    async def save(self, **kwargs):
        self.calls += 1
        if self.calls <= self.failures:
            raise RuntimeError("injected storage failure")


class PairingManagerTraceTests(unittest.TestCase):
    def test_persisted_truthy_strings_cannot_lock_or_pin_rf_models(self):
        evidence = pm.CodeEvidence.restore("123", {"pinned": "false"})
        candidate = pm.AnomalyCandidate.restore(
            "456",
            {
                "owner_conflict": "false",
                "associated": "false",
                "dismissed": "false",
            },
        )
        state = pm.StateModel.restore(
            {
                "bucket_assignment_locked": "false",
                "semantic_mapping_locked": "false",
            }
        )

        self.assertFalse(evidence.pinned)
        self.assertFalse(candidate.owner_conflict)
        self.assertFalse(candidate.associated)
        self.assertFalse(candidate.dismissed)
        self.assertFalse(state.bucket_assignment_locked)
        self.assertFalse(state.semantic_mapping_locked)

    def test_rf_frame_storm_coalesces_to_one_save(self):
        async def run():
            storage = _CountingStorage()
            coordinator = RFPersistenceCoordinator(
                _TaskHass(),
                storage,
                delay_seconds=0.001,
            )
            for _ in range(1000):
                coordinator.mark_dirty("runtime_observations")
            await asyncio.sleep(0.02)
            diagnostics = coordinator.diagnostics()
            self.assertEqual(storage.calls, 1)
            self.assertEqual(diagnostics["saves_scheduled"], 1)
            self.assertEqual(diagnostics["saves_coalesced"], 999)
            self.assertEqual(diagnostics["saves_completed"], 1)
            self.assertFalse(diagnostics["save_task_active"])
            await coordinator.async_unload()

        asyncio.run(run())

    def test_rf_persistence_failure_retries_one_retained_dirty_batch(self):
        async def run():
            storage = _CountingStorage(failures=2)
            coordinator = RFPersistenceCoordinator(
                _TaskHass(),
                storage,
                delay_seconds=0.001,
            )
            coordinator._BACKOFF = (0.001, 0.002, 0.004)
            for _ in range(100):
                coordinator.mark_dirty("runtime_observations")
            await asyncio.sleep(0.15)
            diagnostics = coordinator.diagnostics()
            self.assertEqual(storage.calls, 3)
            self.assertEqual(diagnostics["saves_failed"], 2)
            self.assertEqual(diagnostics["saves_completed"], 1)
            self.assertEqual(diagnostics["dirty_sections"], [])
            self.assertFalse(diagnostics["save_task_active"])
            await coordinator.async_unload()

        asyncio.run(run())

    def test_frame_arriving_during_save_remains_dirty_for_second_batch(self):
        class _BlockingStorage:
            def __init__(self):
                self.calls = 0
                self.first_started = asyncio.Event()
                self.release_first = asyncio.Event()

            async def save(self, **kwargs):
                self.calls += 1
                if self.calls == 1:
                    self.first_started.set()
                    await self.release_first.wait()

        async def run():
            storage = _BlockingStorage()
            coordinator = RFPersistenceCoordinator(
                _TaskHass(),
                storage,
                delay_seconds=0.001,
            )
            coordinator.mark_dirty("runtime_observations")
            await asyncio.wait_for(storage.first_started.wait(), timeout=1)
            coordinator.mark_dirty("runtime_observations")
            storage.release_first.set()
            for _ in range(100):
                if storage.calls >= 2 and not coordinator.diagnostics()["save_task_active"]:
                    break
                await asyncio.sleep(0.002)
            self.assertEqual(storage.calls, 2)
            self.assertEqual(coordinator.diagnostics()["dirty_sections"], [])
            await coordinator.async_unload()

        asyncio.run(run())
    def test_unload_drains_dirty_runtime_observations(self):
        async def run():
            storage = _CountingStorage()
            coordinator = RFPersistenceCoordinator(
                _TaskHass(), storage, delay_seconds=60.0
            )
            coordinator.mark_dirty("runtime_observations")
            await asyncio.sleep(0)
            await coordinator.async_unload()
            return storage, coordinator

        storage, coordinator = asyncio.run(run())
        self.assertEqual(storage.calls, 1)
        self.assertEqual(coordinator.diagnostics()["dirty_sections"], [])
        self.assertEqual(coordinator.diagnostics()["saves_completed"], 1)
    def test_failed_unload_hands_dirty_batch_to_canonical_scheduler(self):
        class FailingStorage:
            def __init__(self):
                self.scheduled = []

            async def save(self, **_kwargs):
                raise OSError("disk unavailable")

            def schedule_save(self, **kwargs):
                self.scheduled.append(kwargs)

        async def run():
            storage = FailingStorage()
            coordinator = RFPersistenceCoordinator(
                _TaskHass(), storage, delay_seconds=60.0
            )
            coordinator.mark_dirty("runtime_observations")
            await asyncio.sleep(0)
            await coordinator.async_unload()
            return storage, coordinator

        storage, coordinator = asyncio.run(run())
        self.assertEqual(len(storage.scheduled), 1)
        self.assertFalse(storage.scheduled[0]["emit_config_changed"])
        self.assertEqual(storage.scheduled[0]["changed_domains"], {"history"})
        self.assertTrue(coordinator.diagnostics()["dirty_sections"])
    def test_partial_integrated_setup_is_unloaded_before_retry(self):
        source = ((Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm") / "rf_bridge" / "__init__.py").read_text(encoding="utf-8")
        setup = source.split("async def async_reload_integrated", 1)[1].split(
            "async def async_unload", 1
        )[0]
        self.assertIn("try:\n            await rf_services.async_setup_integrated_runtime", setup)
        self.assertIn("except Exception:\n            await rf_services.async_unload_integrated_runtime", setup)
        self.assertLess(
            setup.index("async_unload_integrated_runtime(self.hass, runtime)"),
            setup.index("self.integrated_runtime = runtime"),
        )
    def test_ordinary_ingress_uses_coalesced_persistence_not_direct_save(self):
        source = ((Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm") / "rf_bridge" / "services.py").read_text(encoding="utf-8")
        ingest = source.split("async def handle_ingest_envelope", 1)[1].split("async def handle_ingest", 1)[0]
        self.assertIn('persistence.mark_dirty("runtime_observations")', ingest)
        self.assertNotIn("await _save(", ingest)
        self.assertIn("class RFPersistenceCoordinator", source)
        self.assertIn("saves_coalesced", source)

    def test_external_rf_compatibility_events_are_never_listened_to(self):
        manager = ((Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm") / "rf_bridge" / "__init__.py").read_text(encoding="utf-8")
        esphome = ((Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm") / "esphome_manager.py").read_text(encoding="utf-8")
        self.assertNotIn("RFBridgeCompatRuntime", manager)
        self.assertNotIn("COMPAT_EVENT_SENSOR, self._on_sensor_activity", esphome)
        self.assertNotIn("COMPAT_EVENT_PAIRING_STARTED:", esphome)

    def test_pairing_manager_extracted_modules_remain_available(self):
        package_name = pm.__package__
        expected_modules = {
            "activation_slice": "ActivationSliceMixin",
            "anomalies": "AnomalyMixin",
            "code_evidence": "CodeEvidenceMixin",
            "diagnostics": "DiagnosticsMixin",
            "learning": "LearningMixin",
            "model_store": "ModelStoreMixin",
            "ownership": "OwnershipMixin",
            "pairing_analysis": "PairingAnalysisMixin",
            "pairing_capture": "PairingCaptureMixin",
            "pairing_policy": "MODEL_VERSION",
            "pairing_types": "SensorModel",
            "recognition": "RecognitionMixin",
            "state_learning": "StateLearningMixin",
        }

        mixin_symbols = {
            "activation_slice",
            "anomalies",
            "code_evidence",
            "diagnostics",
            "learning",
            "model_store",
            "ownership",
            "pairing_analysis",
            "pairing_capture",
            "recognition",
        }

        for module_name, symbol_name in expected_modules.items():
            with self.subTest(module_name=module_name, symbol_name=symbol_name):
                module = __import__(
                    f"{package_name}.{module_name}",
                    fromlist=[symbol_name],
                )
                symbol = getattr(module, symbol_name, None)
                self.assertIsNotNone(symbol)
                if module_name in mixin_symbols:
                    self.assertTrue(issubclass(pm.PairingManager, symbol))

    def test_pairing_manager_public_facade_methods_remain_available(self):
        manager = pm.PairingManager()
        expected_methods = [
            "start",
            "current_pairing_window_seconds",
            "current_pairing_safety_window_seconds",
            "pairing_active_deadline",
            "pairing_final_deadline",
            "is_active",
            "is_in_safety_window",
            "pairing_accepts_late_bursts",
            "ingest_burst",
            "maybe_finalize",
            "ensure_model",
            "seed_pairing_buckets",
            "restore_model",
            "export_model",
            "reset_sensor_model",
            "ingest_activation",
            "evaluate_sensor_payload",
            "set_recognition_mode",
            "record_recognition_attempt",
            "record_recognized_burst",
            "record_recognition_decision",
            "record_suppressed_activation",
            "record_slice_empty_after_gate",
            "associate_non_triggering",
            "dismiss_anomaly",
            "undismiss_anomaly",
            "mark_associated_kind",
            "dismiss_all_anomalies",
            "low_battery_confirmed",
            "get_state_summary",
            "get_recognition_summary",
            "get_behavior_snapshot",
            "debug_snapshot",
            "cleanup_audit_report",
        ]

        for method_name in expected_methods:
            with self.subTest(method_name=method_name):
                self.assertTrue(callable(getattr(manager, method_name, None)))

    def _seed_door_model(self):
        manager = pm.PairingManager()
        manager.ensure_model(
            "door_1",
            ownership={
                "primary_codes": ["14747398:0", "14747401:0"],
                "secondary_codes": ["7373699:0", "7373700:0"],
                "trigger_capable_codes": ["14747398:0", "14747401:0"],
            },
        )
        manager.seed_pairing_buckets(
            "door_1",
            ["14747398:0"],
            ["14747401:0"],
        )
        return manager

    def _analyze_pairing_sequences(self, sequences):
        manager = pm.PairingManager()
        captures = []
        for source_index, codes in enumerate(sequences):
            source_ts = 1000.0 + source_index * 3.0
            subcaptures, _debug = manager._decompose_pairing_burst_payload(
                payload_items=[{"v": code} for code in codes],
                fallback_codes=[],
                source_ts=source_ts,
                source_index=source_index,
                device="relay_1",
            )
            captures.extend(subcaptures)
        clusters = manager._build_pairing_clusters(captures)
        return manager._analyze_pairing_with_fallback(clusters)

    def _pairing_episode(self, manager, codes, ts):
        cluster = pm.PairingCluster(
            start_ts=ts,
            end_ts=ts,
            codes=list(codes),
            code_counts={code: list(codes).count(code) for code in codes},
            distinct_codes=set(codes),
            duration_ms=0.0,
        )
        return manager._make_pairing_episode([cluster])

    def test_stateless_pir_reports_expected_state_learning(self):
        manager = pm.PairingManager()
        manager.ensure_model(
            "sensor_1",
            ownership={
                "primary_codes": ["12345"],
                "trigger_capable_codes": ["12345"],
            },
            user_type="pir",
        )
        manager.ingest_activation("sensor_1", ["12345"], 1.0)

        summary = manager.get_state_summary("sensor_1")

        self.assertIsNotNone(summary)
        self.assertEqual(summary["state_learning_status"], "stateless_expected")

    def test_secondary_ownership_update_preserves_learning(self):
        manager = pm.PairingManager()
        manager.ensure_model(
            "sensor_1",
            ownership={
                "primary_codes": ["12345"],
                "secondary_codes": ["22222"],
                "trigger_capable_codes": ["12345"],
            },
            user_type="pir",
        )
        manager.ingest_activation("sensor_1", ["12345"], 1.0)
        before = manager.get_behavior_snapshot("sensor_1")["behavior_evidence"][
            "activations_seen"
        ]

        manager.ensure_model(
            "sensor_1",
            ownership={
                "primary_codes": ["12345"],
                "secondary_codes": ["22222", "33333"],
                "trigger_capable_codes": ["12345"],
            },
            user_type="pir",
        )
        snapshot = manager.get_behavior_snapshot("sensor_1")

        self.assertEqual(snapshot["behavior_evidence"]["activations_seen"], before)
        self.assertEqual(
            snapshot["last_model_lifecycle_action"]["reason"],
            pm.ModelResetReason.OWNERSHIP_UPDATE,
        )

    def test_disjoint_primary_change_reports_hard_reset(self):
        manager = pm.PairingManager()
        manager.ensure_model(
            "sensor_1",
            ownership={
                "primary_codes": ["12345"],
                "trigger_capable_codes": ["12345"],
            },
        )
        manager.ingest_activation("sensor_1", ["12345"], 1.0)

        manager.ensure_model(
            "sensor_1",
            ownership={
                "primary_codes": ["99999"],
                "trigger_capable_codes": ["99999"],
            },
        )
        snapshot = manager.get_behavior_snapshot("sensor_1")

        self.assertEqual(snapshot["behavior_evidence"]["activations_seen"], 0)
        self.assertEqual(
            snapshot["last_model_lifecycle_action"]["reason"],
            pm.ModelResetReason.PRIMARY_OWNERSHIP_CHANGED,
        )

    def test_decision_trace_serializes_operator_context(self):
        decision = pm.RecognitionDecision(
            outcome="recognized",
            reason=pm.RecognitionBlockReason.TRIGGER_GATE_OPENED,
            selected_codes=["12345"],
            confidence=0.9,
            operator_message="A trigger-capable owned code opened recognition.",
        )

        serialized = decision.serialize()

        self.assertEqual(serialized["outcome"], "recognized")
        self.assertEqual(serialized["selected_codes"], ["12345"])
        self.assertEqual(serialized["confidence"], 0.9)
        self.assertIn("operator_message", serialized)

    def test_manager_evaluates_valid_activation(self):
        manager = pm.PairingManager()
        manager.ensure_model(
            "sensor_1",
            ownership={
                "primary_codes": ["12345"],
                "secondary_codes": ["77777"],
                "trigger_capable_codes": ["12345"],
            },
            user_type="pir",
        )

        result = manager.evaluate_sensor_payload(
            "sensor_1",
            [{"v": "77777"}, {"v": "12345"}],
            10.0,
        )

        self.assertEqual(result.outcome, "accepted")
        self.assertTrue(result.should_emit_sensor_event)
        self.assertEqual(result.recognized_trigger_codes, ["12345"])
        self.assertEqual(result.representative_variant, "12345")
        snapshot = manager.get_behavior_snapshot("sensor_1")
        self.assertEqual(snapshot["behavior_evidence"]["activations_seen"], 1)

    def test_manager_distinguishes_unrecognized_burst_without_mutating_attempts(self):
        manager = pm.PairingManager()
        manager.ensure_model(
            "sensor_1",
            ownership={
                "primary_codes": ["12345"],
                "trigger_capable_codes": ["12345"],
            },
        )

        result = manager.evaluate_sensor_payload("sensor_1", [{"v": "99999"}], 10.0)
        summary = manager.get_recognition_summary("sensor_1")

        self.assertEqual(result.outcome, "unrecognized")
        self.assertFalse(result.matched_owned_codes)
        self.assertEqual(summary["total_recognition_attempts"], 0)

    def test_manager_suppresses_associated_only_burst(self):
        manager = pm.PairingManager()
        manager.ensure_model(
            "sensor_1",
            ownership={
                "primary_codes": ["12345"],
                "secondary_codes": ["22222"],
                "trigger_capable_codes": ["12345"],
            },
        )

        result = manager.evaluate_sensor_payload("sensor_1", [{"v": "22222"}], 10.0)
        summary = manager.get_recognition_summary("sensor_1")

        self.assertEqual(result.outcome, "suppressed")
        self.assertEqual(result.reason, pm.RecognitionBlockReason.NO_TRIGGER_CAPABLE_CODE)
        self.assertEqual(summary["suppressed_bursts_seen"], 1)
        self.assertEqual(summary["recognized_bursts_seen"], 0)

    def test_manager_excludes_codes_owned_by_other_sensors_from_slice(self):
        manager = pm.PairingManager()
        manager.ensure_model(
            "sensor_1",
            ownership={
                "primary_codes": ["12345"],
                "trigger_capable_codes": ["12345"],
            },
        )
        manager.ensure_model(
            "sensor_2",
            ownership={
                "primary_codes": ["99999"],
                "trigger_capable_codes": ["99999"],
            },
        )

        result = manager.evaluate_sensor_payload(
            "sensor_1",
            [{"v": "12345"}, {"v": "99999"}],
            10.0,
        )

        self.assertEqual(result.outcome, "accepted")
        self.assertEqual(result.activation_codes, ["12345"])
        self.assertEqual(
            result.context["owned_elsewhere"][0]["reason"],
            "owned_by_other_sensor",
        )

    def test_missing_trigger_authority_suppresses_current_model(self):
        manager = pm.PairingManager()
        manager.ensure_model(
            "sensor_1",
            ownership={
                "primary_codes": ["12345"],
                "trigger_capable_codes": [],
            },
        )
        manager._sensor_models["sensor_1"].trigger_capable_codes.clear()
        summary = manager.get_recognition_summary("sensor_1")
        self.assertEqual(summary["triggerability_status"], "blocked_no_trigger_anchor")
        self.assertEqual(summary["trigger_capable_codes"], [])

        result = manager.evaluate_sensor_payload("sensor_1", [{"v": "12345"}], 10.0)

        self.assertEqual(result.outcome, "suppressed")
        self.assertEqual(result.reason, pm.RecognitionBlockReason.NO_TRIGGER_CAPABLE_CODE)
        self.assertEqual(result.trigger_capable_codes, [])

    def test_current_model_snapshot_restores_and_triggers(self):
        manager = pm.PairingManager()
        manager.ensure_model(
            "sensor_1",
            ownership={
                "primary_codes": ["12345"],
                "secondary_codes": ["77777"],
                "trigger_capable_codes": ["12345"],
            },
            user_type="pir",
        )
        manager.evaluate_sensor_payload(
            "sensor_1",
            [{"v": "77777"}, {"v": "12345"}],
            10.0,
        )
        snapshot = manager.export_model("sensor_1")

        restored = pm.PairingManager()
        restored.restore_model(
            "sensor_1",
            ownership={
                "primary_codes": ["12345"],
                "secondary_codes": ["77777"],
                "trigger_capable_codes": ["12345"],
            },
            data=snapshot,
        )
        result = restored.evaluate_sensor_payload(
            "sensor_1",
            [{"v": "12345"}],
            20.0,
        )

        self.assertEqual(result.outcome, "accepted")
        self.assertEqual(result.trigger_capable_codes, ["12345"])

    def test_cleanup_audit_reports_live_paths(self):
        manager = pm.PairingManager()
        manager.start(source="test", duration_seconds=1)
        manager.ingest_burst(codes=["12345"], ts=1.0, device="relay_1")
        manager.maybe_finalize(now=10.0)

        audit = manager.cleanup_audit_report()

        self.assertGreaterEqual(audit["active_path_hits"]["start"], 1)
        self.assertGreaterEqual(audit["active_path_hits"]["ingest_burst"], 1)
        self.assertGreaterEqual(audit["active_path_hits"]["maybe_finalize"], 1)
        self.assertIn("removed_legacy_shims", audit)

    def test_removed_legacy_shims_are_not_defined_or_called_by_production_code(self):
        root = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
        removed_names = {
            "_restore_legacy_fields",
            "seed_from_stored_type",
            "ingest_post_pairing_frame",
            "calibrate_state_bucket",
            "record_activation_decision",
            "_legacy_trigger_capable_codes",
            "_analyze_pairing_cycles",
            "_build_pairing_cycles",
            "_classify_cycle_family_ownership",
        }
        production_files = [
            root / "rf_bridge" / "pairing_manager.py",
            root / "rf_bridge" / "services.py",
            root / "rf_bridge" / "views.py",
        ]

        for path in production_files:
            source = path.read_text(encoding="utf-8")
            for name in removed_names:
                self.assertNotIn(f"def {name}", source)
                self.assertNotIn(f".{name}(", source)

    def test_seeded_door_sides_remain_trigger_capable_after_one_sided_activity(self):
        manager = self._seed_door_model()

        for index in range(8):
            manager.evaluate_sensor_payload(
                "door_1",
                [{"v": "14747398:0"}, {"v": "7373699:0"}],
                10.0 + index,
            )

        summary = manager.get_recognition_summary("door_1")

        self.assertEqual(
            set(summary["trigger_capable_codes"]),
            {"14747398:0", "14747401:0"},
        )
        self.assertEqual(
            summary["door_side_trigger_authority"]["B"]["trigger_capable_codes"],
            ["14747401:0"],
        )

    def test_seeded_b_side_door_code_is_not_suppressed_after_a_side_activity(self):
        manager = self._seed_door_model()
        for index in range(6):
            manager.evaluate_sensor_payload(
                "door_1",
                [{"v": "14747398:0"}, {"v": "7373699:0"}],
                10.0 + index,
            )

        result = manager.evaluate_sensor_payload(
            "door_1",
            [{"v": "14747401:0"}, {"v": "7373700:0"}],
            25.0,
        )

        self.assertEqual(result.outcome, "accepted")
        self.assertIn("14747401:0", result.recognized_trigger_codes)
        self.assertEqual(manager.get_recognition_summary("door_1")["suppressed_bursts_seen"], 0)

    def test_fast_mixed_door_runtime_burst_does_not_infer_remote(self):
        manager = self._seed_door_model()

        result = manager.evaluate_sensor_payload(
            "door_1",
            [
                {"v": "14747401:0"},
                {"v": "7373700:0"},
                {"v": "14747398:0"},
                {"v": "7373699:0"},
            ],
            30.0,
        )
        summary = manager.get_state_summary("door_1")
        snapshot = manager.get_behavior_snapshot("door_1")

        self.assertEqual(result.outcome, "accepted")
        self.assertEqual(snapshot["inferred_type"], "door")
        self.assertNotEqual(summary["state_kind"], pm.STATE_KIND_MULTI_ACTION)
        self.assertEqual(summary["mixed_door_burst_count"], 1)
        self.assertIn(
            summary["state_learning_status"],
            {
                "door_candidate_waiting_for_clean_transitions",
                "two_state_waiting_for_rest_bucket",
            },
        )

    def test_fast_mixed_pairing_burst_is_decomposed_into_door_sides(self):
        manager = pm.PairingManager()

        captures, debug = manager._decompose_pairing_burst_payload(
            payload_items=[
                {"v": "14747401:0"},
                {"v": "7373700:0"},
                {"v": "14747398:0"},
                {"v": "7373699:0"},
            ],
            fallback_codes=[],
            source_ts=40.0,
            source_index=0,
            device="relay_1",
        )

        self.assertEqual(debug["reason"], "fast_transition_decomposition")
        self.assertGreaterEqual(len(captures), 2)
        self.assertEqual(captures[0].codes, ["14747401:0", "7373700:0"])
        self.assertEqual(captures[1].codes, ["14747398:0", "7373699:0"])

    def test_same_side_door_companion_codes_stay_in_one_pairing_capture(self):
        manager = pm.PairingManager()

        captures, debug = manager._decompose_pairing_burst_payload(
            payload_items=[
                {"v": "14747398:0"},
                {"v": "7373699:0"},
            ],
            fallback_codes=[],
            source_ts=41.0,
            source_index=0,
            device="relay_1",
        )

        self.assertEqual(debug["reason"], "single_dominant_pattern_keep_together")
        self.assertEqual(len(captures), 1)
        self.assertEqual(captures[0].codes, ["14747398:0", "7373699:0"])

    def test_simple_single_code_door_pairing_is_accepted(self):
        analysis = self._analyze_pairing_sequences(
            [
                ["14747398:0"],
                ["14747401:0"],
                ["14747398:0"],
                ["14747401:0"],
                ["14747398:0"],
                ["14747401:0"],
            ]
        )
        profile = analysis["pairing_profile"]

        self.assertEqual(analysis["reason"], "ok")
        self.assertEqual(profile["classification_kind"], "door")
        self.assertEqual(set(analysis["trigger_capable_codes"]), {"14747398:0", "14747401:0"})
        self.assertEqual(profile["compressed_alternation_sequence"], ["A", "B", "A", "B", "A", "B"])

    def _guided_check(self, sequences, profile):
        """The guided pairing check on what the real analysis found."""
        guided = importlib.import_module(f"{pm.__package__}.guided_pairing")
        analysis = self._analyze_pairing_sequences(sequences)
        self.assertEqual(analysis["reason"], "ok")
        result = types.SimpleNamespace(
            status="success", reason="ok", duplicate_owner_id=None,
            primary_codes=analysis["primary_codes"],
            trigger_capable_codes=analysis["trigger_capable_codes"],
            pairing_profile=analysis["pairing_profile"],
        )
        validation = guided.guided_pairing_validation(result, profile)
        return validation["status"], validation["reason"]

    def test_one_code_motion_sensor_and_remote_pair_without_a_review(self):
        for sequences in ([["5242893:1"]] * 6, [["5242893:1"]] * 5 + [["900:1"]]):
            with self.subTest(sequences=sequences):
                self.assertEqual(self._guided_check(sequences, "pir_motion"),
                                 ("passed", "pir_stateless_trigger_confirmed"))
                self.assertEqual(self._guided_check(sequences, "remote_other"),
                                 ("passed", "remote_stateless_trigger_confirmed"))
                # Paired as a door, one side is still not enough.
                self.assertEqual(self._guided_check(sequences, "door_contact"),
                                 ("needs_review", "door_missing_second_state"))

    def test_two_state_sensor_still_needs_a_review_as_motion_or_remote(self):
        sequences = [["14747398:0"], ["14747401:0"]] * 3
        self.assertEqual(self._guided_check(sequences, "pir_motion"),
                         ("needs_review", "pir_looks_two_state"))
        self.assertEqual(self._guided_check(sequences, "remote_other"),
                         ("needs_review", "remote_looks_two_state"))
        self.assertEqual(self._guided_check(sequences, "door_contact"),
                         ("passed", "door_two_state_confirmed"))

    def test_door_pairing_accepts_uploaded_failure_shape_with_companions(self):
        analysis = self._analyze_pairing_sequences(
            [
                ["14747398:0", "7373699:0"],
                ["14747401:0", "7373700:0"],
                ["14747398:0", "900:0", "7373699:0"],
                ["14747401:0", "7373700:0"],
                ["14747398:0"],
                ["14747401:0", "7373700:0"],
                ["14747398:0"],
                ["14747398:0", "7373699:0"],
                ["14747401:0", "3686850:0", "14747398:0"],
            ]
        )

        self.assertEqual(analysis["reason"], "ok")
        self.assertEqual(analysis["pairing_profile"]["classification_kind"], "door")
        self.assertIn("14747398:0", analysis["trigger_capable_codes"])
        self.assertIn("14747401:0", analysis["trigger_capable_codes"])

    def test_cross_family_door_sides_are_not_downgraded_to_stateless(self):
        analysis = self._analyze_pairing_sequences(
            [
                ["14747398:0", "1800:0", "115214:0", "14747398:0", "7373699:0"],
                ["14747401:0", "14747398:0"],
                ["14747401:0", "7373700:0"],
                ["14747398:0", "7373699:0"],
                ["67337:0", "14747401:0", "7373700:0", "14747398:0"],
                ["14747398:0", "7373699:0"],
                ["14747401:0", "7373700:0"],
                ["14747398:0", "7373699:0"],
                ["14747398:0", "7373699:0"],
                ["14747401:0", "7373700:0"],
                ["14747398:0", "7373699:0"],
            ]
        )

        self.assertEqual(analysis["reason"], "ok")
        self.assertEqual(analysis["pairing_profile"]["classification_kind"], "door")
        self.assertEqual(
            set(analysis["trigger_capable_codes"]),
            {"14747398:0", "14747401:0"},
        )

    def test_cross_family_door_candidate_detects_split_side_families(self):
        manager = pm.PairingManager()
        side_a_episodes = [
            self._pairing_episode(manager, ["14747398:0", "7373699:0"], 10.0),
            self._pairing_episode(manager, ["14747398:0", "7373699:0"], 20.0),
            self._pairing_episode(manager, ["14747398:0", "7373699:0"], 30.0),
        ]
        side_b_episodes = [
            self._pairing_episode(manager, ["14747401:0", "7373700:0"], 15.0),
            self._pairing_episode(manager, ["14747401:0", "7373700:0"], 25.0),
            self._pairing_episode(manager, ["14747401:0", "7373700:0"], 35.0),
        ]
        family_a = manager._summarize_candidate_family("family_1", side_a_episodes)
        family_b = manager._summarize_candidate_family("family_2", side_b_episodes)

        candidate = manager._select_cross_family_door_candidate(
            [family_a, family_b],
            sorted(side_a_episodes + side_b_episodes, key=lambda episode: episode.start_ts),
        )

        self.assertIsNotNone(candidate)
        _family, alternation, details = candidate
        self.assertTrue(alternation.has_two_sides)
        self.assertEqual(details["source_family_ids"], ["family_1", "family_2"])

    def test_incomplete_noisy_door_window_does_not_anchor_pair_one_side(self):
        analysis = self._analyze_pairing_sequences(
            [
                ["57607:0", "14747398:0", "921712:0", "14747398:0", "1800:0", "7373699:0"],
                ["3600:0", "7712:0", "450:0"],
                ["14747398:0", "900:0", "7373699:0"],
                ["225:0", "450:0", "14747401:0", "14753545:0", "3600:0", "14747401:0"],
                ["14747398:0", "1970288:0", "14747462:0"],
                ["929904:0", "1800:0", "57607:0", "225:0", "7200:0"],
                ["14747398:0", "115214:0", "14747398:0", "7373699:0"],
                ["28803:0", "14751497:0", "116238:0", "225:0", "7200:0", "7373700:0"],
                ["14747401:0", "3686850:0"],
                ["14747401:0", "3600:0", "7373700:0"],
            ]
        )

        self.assertEqual(analysis["reason"], "anchor_fallback_blocked_due_to_near_door_pattern")
        self.assertEqual(analysis["primary_codes"], [])
        self.assertEqual(
            analysis["pairing_profile"]["anchor_fallback_block_reason"],
            "door_or_multi_state_window_incomplete",
        )

    def test_door_candidate_stays_in_door_learning_instead_of_remote(self):
        manager = self._seed_door_model()

        for index in range(5):
            manager.evaluate_sensor_payload(
                "door_1",
                [{"v": "14747398:0"}, {"v": "7373699:0"}],
                50.0 + index,
            )
            manager.evaluate_sensor_payload(
                "door_1",
                [
                    {"v": "14747401:0"},
                    {"v": "7373700:0"},
                    {"v": "14747398:0"},
                ],
                60.0 + index,
            )

        snapshot = manager.get_behavior_snapshot("door_1")
        summary = manager.get_state_summary("door_1")

        self.assertEqual(snapshot["inferred_type"], "door")
        self.assertIn(
            summary["state_learning_status"],
            {
                "door_candidate_waiting_for_clean_transitions",
                "two_state_waiting_for_rest_bucket",
            },
        )
        self.assertNotEqual(summary["state_kind"], pm.STATE_KIND_MULTI_ACTION)

    def test_door_semantic_mapping_waits_for_strong_rest_evidence(self):
        manager = self._seed_door_model()

        for ts, code in (
            (0.0, "14747398:0"),
            (1.0, "14747401:0"),
            (40.0, "14747398:0"),
            (41.0, "14747401:0"),
            (80.0, "14747398:0"),
            (81.0, "14747401:0"),
        ):
            manager.evaluate_sensor_payload("door_1", [{"v": code}], ts)

        summary = manager.get_state_summary("door_1")

        self.assertEqual(summary["state_kind"], pm.STATE_KIND_TWO_STATE)
        self.assertFalse(summary["semantic_mapping_ready"])
        self.assertEqual(
            summary["semantic_mapping_pending_reason"],
            "awaiting_long_idle_observations",
        )
        self.assertIsNone(manager.current_state("door_1"))

    def test_door_semantic_mapping_locks_dominant_rest_bucket_as_closed(self):
        manager = self._seed_door_model()

        for ts, code in (
            (0.0, "14747398:0"),
            (1.0, "14747401:0"),
            (40.0, "14747398:0"),
            (41.0, "14747401:0"),
            (80.0, "14747398:0"),
            (81.0, "14747401:0"),
            (120.0, "14747398:0"),
        ):
            manager.evaluate_sensor_payload("door_1", [{"v": code}], ts)

        summary = manager.get_state_summary("door_1")

        # Three rest observations are enough to use the mapping, not to lock it.
        self.assertTrue(summary["semantic_mapping_ready"])
        self.assertFalse(summary["semantic_mapping_locked"])
        self.assertEqual(summary["rest_bucket_candidate"], pm.BUCKET_B)
        self.assertEqual(
            summary["semantic_mapping"],
            {pm.BUCKET_A: "open", pm.BUCKET_B: "closed"},
        )
        self.assertEqual(manager.current_state("door_1"), "open")

        manager.evaluate_sensor_payload("door_1", [{"v": "14747401:0"}], 160.0)
        summary_after = manager.get_state_summary("door_1")

        self.assertEqual(
            summary_after["semantic_mapping"],
            {pm.BUCKET_A: "open", pm.BUCKET_B: "closed"},
        )
        self.assertEqual(manager.current_state("door_1"), "closed")

        ts = 160.0
        while not manager.get_state_summary("door_1")["semantic_mapping_locked"]:
            self.assertLess(ts, 1000.0, "mapping never locked")
            ts += 40.0
            manager.evaluate_sensor_payload("door_1", [{"v": "14747398:0"}], ts)
            manager.evaluate_sensor_payload("door_1", [{"v": "14747401:0"}], ts + 1.0)
        model = manager._sensor_models["door_1"]
        self.assertGreaterEqual(
            model.behavior_evidence.long_idle_resolutions_b,
            pm.MIN_SEMANTIC_LOCK_OBSERVATIONS,
        )
        self.assertEqual(
            model.state_model.semantic_mapping,
            {pm.BUCKET_A: "open", pm.BUCKET_B: "closed"},
        )

    def _trained_door(self):
        manager = self._seed_door_model()
        for ts, code in (
            (0.0, "14747398:0"),
            (1.0, "14747401:0"),
            (40.0, "14747398:0"),
            (41.0, "14747401:0"),
            (80.0, "14747398:0"),
            (81.0, "14747401:0"),
            (120.0, "14747398:0"),
            (121.0, "14747401:0"),
        ):
            manager.evaluate_sensor_payload("door_1", [{"v": code}], ts)
        self.assertEqual(manager.current_state("door_1"), "closed")
        return manager

    def test_door_activation_reports_its_own_state(self):
        manager = self._trained_door()

        opened = manager.evaluate_sensor_payload("door_1", [{"v": "14747398:0"}], 200.0)
        closed = manager.evaluate_sensor_payload("door_1", [{"v": "14747401:0"}], 201.0)

        self.assertEqual(opened.activation_states, ["open"])
        self.assertEqual(closed.activation_states, ["closed"])
        self.assertEqual(closed.serialize()["activation_states"], ["closed"])

    def test_split_mixed_door_burst_reports_both_sides_in_order(self):
        manager = self._trained_door()

        evaluation = manager.evaluate_sensor_payload(
            "door_1",
            [{"v": "14747398:0"}, {"v": "14747401:0"}],
            200.0,
        )

        # Open then closed inside one burst: the open must not be lost.
        self.assertEqual(evaluation.activation_states, ["open", "closed"])
        self.assertEqual(manager.current_state("door_1"), "closed")

    def test_unclassified_door_activation_does_not_repeat_previous_state(self):
        manager = self._trained_door()

        # An owned code that belongs to neither learned bucket cannot say
        # which side the door is on, so it must not report "closed" again.
        state = manager.ingest_activation("door_1", ["7373699:0"], 200.0)

        self.assertIsNone(state)
        self.assertEqual(manager.current_state("door_1"), "closed")
        model = manager._sensor_models["door_1"]
        evidence = model.code_evidence["7373699:0"]
        self.assertEqual((evidence.side_affinity_a, evidence.side_affinity_b), (0, 0))

    def test_auto_locked_mapping_is_corrected_by_strong_contrary_evidence(self):
        manager = self._trained_door()
        model = manager._sensor_models["door_1"]
        model.behavior_evidence.long_idle_resolutions_b = pm.MIN_SEMANTIC_LOCK_OBSERVATIONS
        manager.recompute_semantic_state_mapping("door_1")
        self.assertTrue(model.state_model.semantic_mapping_locked)
        self.assertEqual(model.state_model.semantic_mapping[pm.BUCKET_B], "closed")

        model.behavior_evidence.long_idle_resolutions_a = (
            pm.MIN_SEMANTIC_LOCK_OBSERVATIONS * 3
        )
        manager.recompute_semantic_state_mapping("door_1")

        self.assertEqual(
            model.state_model.semantic_mapping,
            {pm.BUCKET_A: "closed", pm.BUCKET_B: "open"},
        )
        self.assertTrue(model.state_model.semantic_mapping_locked)

    def test_manual_mapping_is_never_overridden_by_rest_evidence(self):
        manager = self._trained_door()
        self.assertTrue(
            manager.set_semantic_state_mapping(
                "door_1", {pm.BUCKET_A: "open", pm.BUCKET_B: "closed"}
            )
        )
        model = manager._sensor_models["door_1"]
        model.behavior_evidence.long_idle_resolutions_a = 50
        model.behavior_evidence.long_idle_resolutions_b = 0

        manager.recompute_semantic_state_mapping("door_1")

        self.assertEqual(
            model.state_model.semantic_mapping,
            {pm.BUCKET_A: "open", pm.BUCKET_B: "closed"},
        )

    def test_restore_drops_invalid_semantic_mapping(self):
        for mapping in (
            {pm.BUCKET_A: "closed", pm.BUCKET_B: "closed"},
            {pm.BUCKET_A: "open", pm.BUCKET_B: "ajar"},
            {pm.BUCKET_A: "open", pm.BUCKET_B: None},
        ):
            restored = pm.StateModel.restore(
                {
                    "semantic_mapping": mapping,
                    "semantic_mapping_locked": True,
                    "semantic_mapping_source": "manual",
                }
            )
            self.assertEqual(
                restored.semantic_mapping, {pm.BUCKET_A: None, pm.BUCKET_B: None}
            )
            self.assertFalse(restored.semantic_mapping_locked)

        valid = pm.StateModel.restore(
            {
                "semantic_mapping": {pm.BUCKET_A: "closed", pm.BUCKET_B: "open"},
                "semantic_mapping_locked": True,
            }
        )
        self.assertEqual(valid.semantic_mapping[pm.BUCKET_A], "closed")
        self.assertTrue(valid.semantic_mapping_locked)

    def test_grown_bucket_code_leaves_the_other_bucket(self):
        manager = pm.PairingManager()
        state_model = pm.StateModel()
        state_model.bucket_b_codes.add("shared")

        for _ in range(pm.MIN_BUCKET_SUPPORT_MARGIN):
            manager._grow_bucket(state_model, pm.BUCKET_A, {"shared"})

        self.assertIn("shared", state_model.bucket_a_codes)
        self.assertNotIn("shared", state_model.bucket_b_codes)

    def test_second_bridge_copy_is_classified_without_learning(self):
        manager = self._trained_door()
        before = manager.export_model("door_1")
        payload = [{"v": "14747398:0"}, {"v": "14747401:0"}]

        echo = manager.evaluate_sensor_payload("door_1", payload, 200.0, learn=False)

        self.assertEqual(echo.activation_states, ["open", "closed"])
        self.assertTrue(echo.should_emit_sensor_event)
        self.assertFalse(echo.learning_updated)
        self.assertEqual(manager.export_model("door_1"), before)

        learned = manager.evaluate_sensor_payload("door_1", payload, 200.0)
        self.assertEqual(learned.activation_states, ["open", "closed"])
        self.assertNotEqual(manager.export_model("door_1"), before)

    def test_bridge_echo_rules(self):
        from typing import Any as _Any
        from tests.rf_backup_test_support import definitions

        ns = definitions(
            "rf_bridge/services.py",
            {"_recent_activation_entries", "_is_bridge_echo", "_remember_activation"},
            {
                "Any": _Any,
                "recent_activations": {},
                "BRIDGE_ECHO_WINDOW_SEC": 1.0,
                "BRIDGE_ECHO_MIN_OVERLAP": 0.5,
            },
        )
        echo, remember = ns["_is_bridge_echo"], ns["_remember_activation"]
        remember("door", "bridge_1", ["id", "open"], 10.0)

        self.assertTrue(echo("door", "bridge_2", ["id", "open"], 10.2))
        self.assertTrue(echo("door", "bridge_2", ["open"], 10.2))  # partial copy
        self.assertFalse(echo("door", "bridge_1", ["id", "open"], 10.2))  # same bridge
        self.assertFalse(echo("door", "bridge_2", ["id", "closed"], 10.2))  # other side
        self.assertFalse(echo("door", "bridge_2", ["id", "open"], 11.5))  # too late
        self.assertFalse(echo("pir", "bridge_2", ["id", "open"], 10.2))
        self.assertEqual(ns["recent_activations"], {})

    def _two_sensor_manager(self):
        manager = pm.PairingManager()
        manager.ensure_model(
            "sensor_x",
            ownership={
                "primary_codes": ["11111111:0"],
                "trigger_capable_codes": ["11111111:0"],
            },
        )
        manager.ensure_model(
            "sensor_y",
            ownership={
                "primary_codes": ["22222222:0"],
                "trigger_capable_codes": ["22222222:0"],
            },
        )
        stored = {
            "sensor_x": {"primary_codes": ["11111111:0"]},
            "sensor_y": {"primary_codes": ["22222222:0"]},
        }
        return manager, stored

    def test_ownership_conflict_sees_codes_learned_after_pairing(self):
        manager, stored = self._two_sensor_manager()
        model_x = manager._sensor_models["sensor_x"]
        # Learning promoted a code the stored signature never recorded.
        model_x.primary_codes.add("33333333:0")
        model_x.trigger_capable_codes.add("33333333:0")

        self.assertEqual(
            manager.detect_ownership_conflict(["33333333:0"], stored),
            ("sensor_x", "primary_overlap"),
        )
        self.assertEqual(
            manager._detect_duplicate_ownership(["44444444:0"], stored, ["33333333:0"]),
            ("sensor_x", "primary_overlap"),
        )
        self.assertEqual(
            manager.detect_ownership_conflict(
                ["33333333:0"], stored, ignore_sensor_id="sensor_x"
            ),
            (None, None),
        )

    def test_shared_non_triggering_codes_are_reported_not_rejected(self):
        manager, stored = self._two_sensor_manager()
        manager._sensor_models["sensor_x"].secondary_codes.add("55555555:0")

        self.assertEqual(
            manager.shared_ownership_codes(["55555555:0", "66666666:0"], stored),
            [{"code": "55555555:0", "sensor_ids": ["sensor_x"]}],
        )
        self.assertEqual(
            manager.detect_ownership_conflict(["66666666:0"], stored), (None, None)
        )

    def test_learned_companion_code_warns_but_never_blocks_pairing(self):
        manager, stored = self._two_sensor_manager()
        # Associated after pairing: it can never trigger sensor_x, so pairing
        # the real owner of this code must still be possible.
        manager._sensor_models["sensor_x"].secondary_codes.add("77777777:0")

        self.assertEqual(
            manager.detect_ownership_conflict(["77777777:0"], stored), (None, None)
        )
        self.assertEqual(
            manager.shared_ownership_codes(["77777777:0"], stored),
            [{"code": "77777777:0", "sensor_ids": ["sensor_x"]}],
        )

    def test_manual_and_review_saves_reject_codes_another_sensor_triggers_on(self):
        from typing import Any as _Any
        from tests.rf_backup_test_support import definitions

        manager, stored = self._two_sensor_manager()
        manager._sensor_models["sensor_x"].trigger_capable_codes.add("33333333:0")
        manager._sensor_models["sensor_x"].primary_codes.add("33333333:0")
        ns = definitions(
            "rf_bridge/views.py",
            {"_live_code_conflict"},
            {"Any": _Any, "sensor_ownership": lambda sensor: sensor},
        )

        self.assertEqual(
            ns["_live_code_conflict"](manager, stored, ["33333333:0"]),
            {
                "error": "rf_code_owned_by_other_sensor",
                "conflicting_sensor_id": "sensor_x",
                "reason": "primary_overlap",
            },
        )
        self.assertIsNone(
            ns["_live_code_conflict"](
                manager, stored, ["33333333:0"], ignore_sensor_id="sensor_x"
            )
        )
        self.assertIsNone(ns["_live_code_conflict"](None, stored, ["33333333:0"]))

    def test_paired_secondary_code_still_blocks_a_new_primary(self):
        manager, stored = self._two_sensor_manager()
        stored["sensor_x"]["secondary_codes"] = ["88888888:0"]

        self.assertEqual(
            manager.detect_ownership_conflict(["88888888:0"], stored),
            ("sensor_x", "secondary_overlap"),
        )


    def test_low_battery_requires_the_battery_code_in_the_burst_and_clears(self):
        manager = self._trained_door()
        model = manager._sensor_models["door_1"]
        model.associated_codes["9999:0"] = {"kind": pm.NON_TRIGGERING_KIND_BATTERY_LOW}

        self.assertEqual(manager.low_battery_confirmed("door_1"), "9999:0")
        self.assertIsNone(manager.low_battery_observed("door_1", ["14747398:0"]))
        self.assertEqual(
            manager.low_battery_observed("door_1", ["14747398:0", "9999:0"]),
            "9999:0",
        )
        for _ in range(pm.LOW_BATTERY_CLEAR_ACTIVATIONS - 1):
            manager.low_battery_observed("door_1", ["14747398:0"])
        self.assertFalse(manager.low_battery_cleared("door_1"))
        manager.low_battery_observed("door_1", ["14747401:0"])
        self.assertTrue(manager.low_battery_cleared("door_1"))

    def test_door_semantic_mapping_rejects_weak_rest_margin(self):
        manager = self._seed_door_model()

        for ts, code in (
            (0.0, "14747398:0"),
            (1.0, "14747401:0"),
            (2.0, "14747398:0"),
            (3.0, "14747401:0"),
        ):
            manager.evaluate_sensor_payload("door_1", [{"v": code}], ts)

        model = manager._sensor_models["door_1"]
        model.behavior_evidence.long_idle_resolutions_a = 2
        model.behavior_evidence.long_idle_resolutions_b = 3
        manager.recompute_semantic_state_mapping("door_1")
        summary = manager.get_state_summary("door_1")

        self.assertFalse(summary["semantic_mapping_ready"])
        self.assertEqual(
            summary["semantic_mapping_pending_reason"],
            "rest_bucket_margin_too_small",
        )
        self.assertIsNone(manager.current_state("door_1"))

    def test_stale_semantic_mapping_is_not_returned_for_unstable_state_model(self):
        manager = self._seed_door_model()
        manager.evaluate_sensor_payload("door_1", [{"v": "14747398:0"}], 0.0)
        model = manager._sensor_models["door_1"]
        model.state_model.kind = pm.STATE_KIND_UNRESOLVED
        model.state_model.last_bucket = pm.BUCKET_A
        model.state_model.semantic_mapping[pm.BUCKET_A] = "open"

        self.assertIsNone(manager.current_state("door_1"))

    def test_manual_semantic_mapping_can_be_set_swapped_and_cleared(self):
        manager = self._seed_door_model()
        manager.evaluate_sensor_payload("door_1", [{"v": "14747398:0"}], 0.0)
        manager.evaluate_sensor_payload("door_1", [{"v": "14747401:0"}], 1.0)

        applied = manager.set_semantic_state_mapping(
            "door_1",
            {pm.BUCKET_A: "closed", pm.BUCKET_B: "open"},
        )
        summary = manager.get_state_summary("door_1")

        self.assertTrue(applied)
        self.assertTrue(summary["semantic_mapping_locked"])
        self.assertEqual(summary["semantic_mapping_source"], "manual")
        self.assertEqual(
            summary["semantic_mapping"],
            {pm.BUCKET_A: "closed", pm.BUCKET_B: "open"},
        )

        swapped = manager.swap_semantic_state_mapping("door_1")
        swapped_summary = manager.get_state_summary("door_1")

        self.assertTrue(swapped)
        self.assertEqual(
            swapped_summary["semantic_mapping"],
            {pm.BUCKET_A: "open", pm.BUCKET_B: "closed"},
        )
        self.assertEqual(swapped_summary["semantic_mapping_source"], "manual")

        cleared = manager.clear_semantic_state_mapping("door_1")
        cleared_summary = manager.get_state_summary("door_1")

        self.assertTrue(cleared)
        self.assertFalse(cleared_summary["semantic_mapping_locked"])
        self.assertIsNone(cleared_summary["semantic_mapping_source"])

    def test_manual_semantic_mapping_requires_both_door_sides(self):
        manager = pm.PairingManager()
        manager.ensure_model(
            "sensor_1",
            ownership={
                "primary_codes": ["12345"],
                "trigger_capable_codes": ["12345"],
            },
        )

        applied = manager.set_semantic_state_mapping(
            "sensor_1",
            {pm.BUCKET_A: "closed", pm.BUCKET_B: "open"},
        )

        self.assertFalse(applied)

    def test_anomaly_classification_uses_last_accepted_activation_window(self):
        manager = pm.PairingManager()
        manager.ensure_model(
            "sensor_1",
            ownership={
                "primary_codes": ["12345"],
                "trigger_capable_codes": ["12345"],
            },
        )

        for index in range(105):
            codes = ["12345"]
            if index % 3 == 0:
                codes.append("99999")
            manager.ingest_activation("sensor_1", codes, 1000.0 + index * 30.0)

        model = manager._sensor_models["sensor_1"]
        self.assertEqual(len(model.anomaly_activation_window), 100)
        summary = {
            item["code"]: item
            for item in manager.get_behavior_snapshot("sensor_1")["anomaly_candidates"]
        }["99999"]

        self.assertEqual(summary["window_size"], 100)
        self.assertGreaterEqual(summary["window_present_count"], 30)
        # RF evidence cannot identify a battery report, so strong companion
        # evidence is only ever labelled a possible status companion.
        self.assertEqual(
            summary["display_kind"],
            pm.DISPLAY_KIND_STATUS_COMPANION,
        )
        self.assertEqual(
            summary["suggested_kind"],
            pm.NON_TRIGGERING_KIND_UNKNOWN_SECONDARY,
        )
        self.assertIsNone(summary["confirmed_kind"])
        self.assertFalse(summary["trigger_capable"])

    def test_aggregate_anomaly_counters_do_not_confirm_battery(self):
        manager = pm.PairingManager()
        manager.ensure_model(
            "sensor_1",
            ownership={
                "primary_codes": ["12345"],
                "trigger_capable_codes": ["12345"],
            },
        )
        model = manager._sensor_models["sensor_1"]
        candidate = pm.AnomalyCandidate(
            code="99999",
            times_seen=12,
            sessions_seen=12,
            co_occurs_with_primary=12,
            kind_guess=pm.ANOMALY_BATTERY_SUSPECT,
        )
        model.anomaly_candidates[candidate.code] = candidate

        summary = manager.get_behavior_snapshot("sensor_1")["anomaly_candidates"][0]

        self.assertEqual(summary["display_kind"], pm.DISPLAY_KIND_UNKNOWN_COMPANION)
        self.assertEqual(
            summary["suggested_kind"],
            pm.NON_TRIGGERING_KIND_UNKNOWN_SECONDARY,
        )
        self.assertIsNone(summary["confirmed_kind"])
        self.assertIsNone(manager.low_battery_confirmed("sensor_1"))

    def test_low_battery_confirmation_requires_manual_association(self):
        manager = pm.PairingManager()
        manager.ensure_model(
            "sensor_1",
            ownership={
                "primary_codes": ["12345"],
                "trigger_capable_codes": ["12345"],
            },
        )
        for index in range(35):
            manager.ingest_activation(
                "sensor_1",
                ["12345", "99999"],
                1000.0 + index * 30.0,
            )

        self.assertIsNone(manager.low_battery_confirmed("sensor_1"))

        result = manager.associate_non_triggering(
            "sensor_1",
            "99999",
            kind=pm.NON_TRIGGERING_KIND_BATTERY_LOW,
            ts=3000.0,
        )

        self.assertIsNotNone(result)
        self.assertEqual(manager.low_battery_confirmed("sensor_1"), "99999")

    def test_anomaly_codes_are_blocked_from_trigger_authority(self):
        manager = pm.PairingManager()
        manager.ensure_model(
            "sensor_1",
            ownership={
                "primary_codes": ["12345"],
                "trigger_capable_codes": ["12345"],
            },
        )
        model = manager._sensor_models["sensor_1"]
        model.anomaly_candidates["99999"] = pm.AnomalyCandidate(code="99999")
        model.code_evidence["99999"] = pm.CodeEvidence(
            code="99999",
            times_seen_total=50,
            times_seen_recent=50,
            reliability_ratio=1.0,
            confidence_score=1.0,
            role=pm.ROLE_ANCHOR_PRIMARY,
        )

        manager._derive_ownership_from_code_roles(model, 2000.0)

        self.assertNotIn("99999", model.trigger_capable_codes)
        self.assertIn("12345", model.trigger_capable_codes)

    def test_runtime_model_snapshot_restores_type_and_ownership(self):
        manager = pm.PairingManager()
        manager.ensure_model(
            "sensor_1",
            ownership={
                "primary_codes": ["12345"],
                "trigger_capable_codes": ["12345"],
            },
            user_type=pm.SENSOR_TYPE_DOOR,
        )
        before = manager.export_model("sensor_1")
        snapshot = manager.snapshot_runtime_models()

        manager.ensure_model(
            "sensor_1",
            ownership={
                "primary_codes": ["67890"],
                "trigger_capable_codes": [],
            },
            user_type=pm.SENSOR_TYPE_PIR,
        )
        manager.ensure_model(
            "sensor_2",
            ownership={"primary_codes": ["other"]},
            user_type=pm.SENSOR_TYPE_UNKNOWN,
        )

        manager.restore_runtime_models(snapshot)

        self.assertEqual(manager.export_model("sensor_1"), before)
        self.assertIsNone(manager.export_model("sensor_2"))


if __name__ == "__main__":
    unittest.main()
