from __future__ import annotations

import unittest
import importlib.util
import json
import sys
import types
from types import SimpleNamespace
from pathlib import Path


def _load_guided_pairing_modules():
    root = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
    package_name = "_rf_bridge_guided_test"
    package = types.ModuleType(package_name)
    package.__path__ = [str(root / "rf_bridge")]
    sys.modules[package_name] = package

    loaded = {}
    for module_name in ("const", "guided_pairing"):
        spec = importlib.util.spec_from_file_location(
            f"{package_name}.{module_name}",
            root / "rf_bridge" / f"{module_name}.py",
        )
        module = importlib.util.module_from_spec(spec)
        sys.modules[f"{package_name}.{module_name}"] = module
        assert spec.loader is not None
        spec.loader.exec_module(module)
        loaded[module_name] = module
    return loaded["const"], loaded["guided_pairing"]


const, guided = _load_guided_pairing_modules()

PAIRING_PROFILE_AUTO = const.PAIRING_PROFILE_AUTO
PAIRING_PROFILE_DOOR_CONTACT = const.PAIRING_PROFILE_DOOR_CONTACT
PAIRING_PROFILE_PIR_MOTION = const.PAIRING_PROFILE_PIR_MOTION
PAIRING_PROFILE_REMOTE_OTHER = const.PAIRING_PROFILE_REMOTE_OTHER
SENSOR_TYPE_REMOTE = const.SENSOR_TYPE_REMOTE
SENSOR_TYPE_UNKNOWN = const.SENSOR_TYPE_UNKNOWN

guided_pairing_validation = guided.guided_pairing_validation
pairing_result_payload = guided.pairing_result_payload
pairing_result_from_review_payload = guided.pairing_result_from_review_payload
pairing_result_to_review_payload = guided.pairing_result_to_review_payload
sensor_type_for_guided_save = guided.sensor_type_for_guided_save


def _result(
    *,
    status: str = "success",
    reason: str = "ok",
    primary_codes: list[str] | None = None,
    secondary_codes: list[str] | None = None,
    trigger_capable_codes: list[str] | None = None,
    pairing_profile: dict | None = None,
):
    return SimpleNamespace(
        status=status,
        reason=reason,
        primary_codes=primary_codes or ["111"],
        secondary_codes=secondary_codes or [],
        background_codes=[],
        trigger_capable_codes=["111"] if trigger_capable_codes is None else trigger_capable_codes,
        duplicate_owner_id=None,
        pairing_profile=pairing_profile or {},
    )


class GuidedPairingTests(unittest.TestCase):
    def test_shared_code_warnings_reach_the_result_and_survive_review_storage(self):
        result = _result(secondary_codes=["222"])
        result.shared_codes = [
            {"code": "222", "sensor_ids": ["sensor_x"]},
            {"code": "", "sensor_ids": ["ignored"]},
            "malformed",
        ]
        validation = guided_pairing_validation(result, PAIRING_PROFILE_AUTO)
        expected = [{"code": "222", "sensor_ids": ["sensor_x"]}]

        self.assertEqual(
            pairing_result_payload(result, PAIRING_PROFILE_AUTO, validation)["shared_codes"],
            expected,
        )
        stored = json.loads(json.dumps(pairing_result_to_review_payload(result)))
        self.assertEqual(stored["shared_codes"], expected)
        self.assertEqual(pairing_result_from_review_payload(stored).shared_codes, expected)
        self.assertEqual(pairing_result_payload(_result(), PAIRING_PROFILE_AUTO, validation)["shared_codes"], [])

    def test_auto_profile_keeps_existing_success_path(self):
        result = _result(pairing_profile={"classification_kind": "unknown"})

        validation = guided_pairing_validation(result, PAIRING_PROFILE_AUTO)
        payload = pairing_result_payload(result, PAIRING_PROFILE_AUTO, validation)

        self.assertEqual(validation["status"], "passed")
        self.assertEqual(validation["reason"], "auto_mode")
        self.assertEqual(payload["profile"], PAIRING_PROFILE_AUTO)
        self.assertTrue(payload["profile_matched"])
        self.assertEqual(
            sensor_type_for_guided_save(PAIRING_PROFILE_AUTO, result),
            SENSOR_TYPE_UNKNOWN,
        )

    def test_door_guided_requires_two_trusted_sides(self):
        result = _result(
            trigger_capable_codes=["111", "222"],
            pairing_profile={
                "classification_kind": "door",
                "seed_bucket_a_codes": ["111"],
                "seed_bucket_b_codes": ["222"],
            },
        )

        validation = guided_pairing_validation(result, PAIRING_PROFILE_DOOR_CONTACT)

        self.assertEqual(validation["status"], "passed")
        self.assertEqual(validation["reason"], "door_two_state_confirmed")

    def test_door_guided_one_sided_result_needs_review(self):
        result = _result(
            trigger_capable_codes=["111"],
            pairing_profile={
                "classification_kind": "door",
                "seed_bucket_a_codes": ["111"],
                "seed_bucket_b_codes": [],
            },
        )

        validation = guided_pairing_validation(result, PAIRING_PROFILE_DOOR_CONTACT)

        self.assertEqual(validation["status"], "needs_review")
        self.assertEqual(validation["reason"], "door_missing_second_state")

    def test_door_guided_rejects_second_side_when_not_trigger_capable(self):
        result = _result(
            secondary_codes=["222"],
            trigger_capable_codes=["111"],
            pairing_profile={
                "classification_kind": "door",
                "seed_bucket_a_codes": ["111"],
                "seed_bucket_b_codes": ["222"],
            },
        )

        validation = guided_pairing_validation(result, PAIRING_PROFILE_DOOR_CONTACT)

        self.assertEqual(validation["status"], "needs_review")
        self.assertEqual(validation["reason"], "door_missing_second_state")
        self.assertEqual(
            validation["details"]["door_side_evidence"]["side_b_trigger_capable_codes"],
            [],
        )

    def test_door_guided_requires_trigger_anchor(self):
        result = _result(
            trigger_capable_codes=[],
            pairing_profile={
                "classification_kind": "door",
                "seed_bucket_a_codes": ["111"],
                "seed_bucket_b_codes": ["222"],
            },
        )

        validation = guided_pairing_validation(result, PAIRING_PROFILE_DOOR_CONTACT)

        self.assertEqual(validation["status"], "failed")
        self.assertEqual(validation["reason"], "door_no_trigger_anchor")

    def test_pir_guided_warns_when_result_looks_two_state(self):
        result = _result(
            trigger_capable_codes=["111", "222"],
            pairing_profile={
                "classification_kind": "door",
                "seed_bucket_a_codes": ["111"],
                "seed_bucket_b_codes": ["222"],
            },
        )

        validation = guided_pairing_validation(result, PAIRING_PROFILE_PIR_MOTION)

        self.assertEqual(validation["status"], "needs_review")
        self.assertEqual(validation["reason"], "pir_looks_two_state")

    def test_near_door_evidence_still_needs_a_review(self):
        for evidence in (
            {"door_inference_close_but_failed": True},
            {"seed_bucket_a_codes": ["111"], "seed_bucket_b_codes": ["222"]},
        ):
            with self.subTest(evidence=evidence):
                result = _result(pairing_profile={
                    "classification_kind": "stateless_simple", "door_inference_attempted": True, **evidence,
                })
                validation = guided_pairing_validation(result, PAIRING_PROFILE_PIR_MOTION)
                self.assertEqual(validation["reason"], "pir_looks_two_state")

    def test_remote_guided_defaults_to_remote_but_review_saves_unknown(self):
        result = _result(pairing_profile={"classification_kind": "unknown"})

        validation = guided_pairing_validation(result, PAIRING_PROFILE_REMOTE_OTHER)

        self.assertEqual(validation["status"], "passed")
        self.assertEqual(
            sensor_type_for_guided_save(PAIRING_PROFILE_REMOTE_OTHER, result),
            SENSOR_TYPE_REMOTE,
        )
        self.assertEqual(
            sensor_type_for_guided_save(PAIRING_PROFILE_REMOTE_OTHER, result, "review"),
            SENSOR_TYPE_UNKNOWN,
        )

    def test_review_payload_is_json_safe_and_rehydratable(self):
        result = _result(
            primary_codes=["111"],
            secondary_codes=["222"],
            trigger_capable_codes=["111"],
            pairing_profile={
                "classification_kind": "door",
                "seed_bucket_a_codes": {"111"},
                "seed_bucket_b_codes": ("222",),
            },
        )

        payload = pairing_result_to_review_payload(result)
        serialized = json.dumps(payload)
        restored = pairing_result_from_review_payload(json.loads(serialized))

        self.assertEqual(restored.primary_codes, ["111"])
        self.assertEqual(restored.secondary_codes, ["222"])
        self.assertEqual(restored.trigger_capable_codes, ["111"])
        self.assertEqual(restored.pairing_profile["seed_bucket_a_codes"], ["111"])


if __name__ == "__main__":
    unittest.main()
