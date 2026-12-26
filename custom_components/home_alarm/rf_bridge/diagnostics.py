from __future__ import annotations

from collections import Counter, deque
from collections.abc import Iterable, Mapping
from typing import Any

from homeassistant.util import dt as dt_util

from .const import (
    ACTIVATION_ASSOCIATION_MAX_DISTANCE,
    ACTIVATION_ASSOCIATION_MIN_UNKNOWN_SCORE,
    ACTIVATION_ASSOCIATION_SPAN_MARGIN,
    MAX_PAIRING_WINDOW_SECONDS,
    MIN_PAIRING_WINDOW_SECONDS,
    PAIRING_SAFETY_WINDOW_ENABLED,
    PAIRING_SAFETY_WINDOW_SEC,
    PAIRING_WINDOW_SECONDS,
    SENSOR_STATE_CLOSED,
    SENSOR_STATE_OPEN,
    SENSOR_TYPE_DOOR,
    SENSOR_TYPE_PIR,
    SENSOR_TYPE_REMOTE,
    SENSOR_TYPE_UNKNOWN,
)
from .pairing_policy import *
from .pairing_types import *
from .pairing_types import _as_sorted_list, _effective_type, _ordered_unique, _pattern_key

class DiagnosticsMixin:
    """Extracted PairingManager responsibility mixin."""

    def current_sensor_type(self, sensor_id: str) -> str:
        """Return the effective runtime type for this sensor."""

        model = self._sensor_models.get(sensor_id)
        if model is None:
            return SENSOR_TYPE_UNKNOWN
        return model.effective_type

    def current_state(self, sensor_id: str) -> str | None:
        """Return the learned semantic state when available."""

        model = self._sensor_models.get(sensor_id)
        if model is None or self._door_state_is_unclear(model):
            return None

        state_model = model.state_model
        if state_model.kind != STATE_KIND_TWO_STATE and not state_model.semantic_mapping_locked:
            return None
        if state_model.last_bucket in (BUCKET_A, BUCKET_B):
            mapped = state_model.semantic_mapping.get(state_model.last_bucket)
            if mapped in (SENSOR_STATE_OPEN, SENSOR_STATE_CLOSED):
                return mapped
        return state_model.last_semantic_state

    def get_state_summary(self, sensor_id: str) -> dict[str, Any] | None:
        """Return a debuggable summary of state learning progress."""

        model = self._sensor_models.get(sensor_id)
        if model is None:
            return None

        state_model = model.state_model
        evidence = model.behavior_evidence
        transitions_total = evidence.state_transitions_ab + evidence.state_transitions_ba
        long_idle_a = evidence.long_idle_resolutions_a
        long_idle_b = evidence.long_idle_resolutions_b
        semantic_decision = self._semantic_rest_bucket_decision(model)
        rest_bucket_candidate = semantic_decision.get("rest_bucket")

        semantic_mapping_ready = bool(semantic_decision.get("ready"))

        pending_reason = None
        if not semantic_mapping_ready:
            pending_reason = semantic_decision.get("reason")

        return {
            "state_kind": state_model.kind,
            "door_candidate": self._is_door_candidate_model(model),
            "bucket_a_codes": _as_sorted_list(state_model.bucket_a_codes),
            "bucket_b_codes": _as_sorted_list(state_model.bucket_b_codes),
            "seed_bucket_a_codes": _as_sorted_list(state_model.seed_bucket_a_codes),
            "seed_bucket_b_codes": _as_sorted_list(state_model.seed_bucket_b_codes),
            "door_side_trigger_authority": self._door_side_trigger_authority(model),
            "mixed_door_burst_count": model.mixed_door_burst_count,
            "last_mixed_door_burst": dict(model.last_mixed_door_burst or {}),
            "bucket_support": {
                BUCKET_A: dict(state_model.bucket_support.get(BUCKET_A, {})),
                BUCKET_B: dict(state_model.bucket_support.get(BUCKET_B, {})),
            },
            "pending_bucket_candidates": self._pending_bucket_candidates(state_model),
            "bucket_promotion_rules": {
                "min_support": MIN_BUCKET_ASSIGNMENT_SUPPORT,
                "min_margin": MIN_BUCKET_SUPPORT_MARGIN,
            },
            "last_bucket": state_model.last_bucket,
            "last_semantic_state": self.current_state(sensor_id),
            "semantic_mapping": dict(state_model.semantic_mapping),
            "semantic_mapping_source": state_model.semantic_mapping_source,
            "semantic_mapping_ready": semantic_mapping_ready,
            "semantic_mapping_decision": semantic_decision,
            "semantic_mapping_locked": state_model.semantic_mapping_locked,
            "semantic_mapping_pending": not semantic_mapping_ready,
            "semantic_mapping_pending_reason": pending_reason,
            "bucket_assignment_locked": state_model.bucket_assignment_locked,
            "state_model_stable": bool(
                state_model.bucket_assignment_locked
                or (
                    state_model.kind == STATE_KIND_TWO_STATE
                    and transitions_total >= MIN_TWO_STATE_TRANSITIONS
                )
            ),
            "rest_bucket_candidate": rest_bucket_candidate,
            "long_idle_resolutions_a": long_idle_a,
            "long_idle_resolutions_b": long_idle_b,
            "transition_counts": dict(state_model.transition_counts),
            "transitions_total": transitions_total,
            "state_learning_status": self._state_learning_status(sensor_id),
            "last_state_learning_decision": self._decision_dict(
                model.last_state_learning_decision
            ),
        }

    def explain_inference(self, sensor_id: str) -> dict[str, Any] | None:
        """Return the main evidence and reason behind the inferred type."""

        model = self._sensor_models.get(sensor_id)
        if model is None:
            return None

        evidence = model.behavior_evidence
        stable_pattern_count = self._stable_pattern_count(model)
        dominant_pattern_share = round(self._dominant_pattern_share(model), 3)
        transitions_total = evidence.state_transitions_ab + evidence.state_transitions_ba

        if model.inferred_type == SENSOR_TYPE_DOOR:
            reason = "stable_two_state_buckets_with_repeated_transitions"
        elif model.inferred_type == SENSOR_TYPE_PIR:
            reason = "single_dominant_trigger_pattern_without_persistent_state"
        elif model.inferred_type == SENSOR_TYPE_REMOTE:
            reason = "multiple_stable_action_patterns_without_two_state_behavior"
        else:
            if model.state_model.kind == STATE_KIND_TWO_STATE:
                reason = "two_state_shape_present_but_rest_state_mapping_or_transition_support_is_still_weak"
            elif stable_pattern_count >= 2:
                reason = "multiple_patterns_seen_but_type_signal_is_still_mixed"
            else:
                reason = "not_enough_consistent_behavior_evidence_yet"

        return {
            "user_type": model.user_type,
            "inferred_type": model.inferred_type,
            "effective_type": model.effective_type,
            "door_candidate": self._is_door_candidate_model(model),
            "reason": reason,
            "stable_pattern_count": stable_pattern_count,
            "dominant_pattern_share": dominant_pattern_share,
            "state_bucket_a_hits": evidence.state_bucket_a_hits,
            "state_bucket_b_hits": evidence.state_bucket_b_hits,
            "state_transitions_ab": evidence.state_transitions_ab,
            "state_transitions_ba": evidence.state_transitions_ba,
            "transitions_total": transitions_total,
            "pir_like_trigger_count": evidence.pir_like_trigger_count,
            "remote_like_action_count": evidence.remote_like_action_count,
            "door_like_cycle_count": evidence.door_like_cycle_count,
        }

    def _code_evidence_summary(self, sensor_id: str) -> list[dict[str, Any]]:
        """Expose the evolving per-code reliability and role model."""

        model = self._sensor_models.get(sensor_id)
        if model is None:
            return []

        summaries = []
        for code, evidence in sorted(
            model.code_evidence.items(),
            key=lambda item: (
                item[1].role == ROLE_ANCHOR_PRIMARY,
                item[1].times_seen_recent,
                item[1].confidence_score,
                item[0],
            ),
            reverse=True,
        ):
            summaries.append(
                {
                    "code": code,
                    "role": evidence.role,
                    "times_seen_total": evidence.times_seen_total,
                    "times_seen_recent": evidence.times_seen_recent,
                    "first_seen_ts": evidence.first_seen_ts,
                    "last_seen_ts": evidence.last_seen_ts,
                    "side_affinity_a": evidence.side_affinity_a,
                    "side_affinity_b": evidence.side_affinity_b,
                    "trigger_affinity": evidence.trigger_affinity,
                    "reliability_ratio": round(evidence.reliability_ratio, 3),
                    "confidence_score": round(evidence.confidence_score, 3),
                    "promotion_reason": evidence.promotion_reason,
                    "demotion_reason": evidence.demotion_reason,
                    "last_role_change_ts": evidence.last_role_change_ts,
                    "pinned": evidence.pinned,
                }
            )
        return summaries

    def get_recognition_summary(self, sensor_id: str) -> dict[str, Any] | None:
        """Return how ownership is split between recognition and association.

        Trigger authority is stricter than ownership. A code may belong to the
        sensor and still be intentionally blocked from opening runtime
        recognition on its own.
        """

        model = self._sensor_models.get(sensor_id)
        if model is None:
            return None

        owned_codes = _ordered_unique(
            list(model.primary_codes) + list(model.secondary_codes)
        )
        trigger_code_set, recognition_mode = self._trigger_codes_for_model(model)
        trigger_capable_codes = [
            code for code in owned_codes if code in trigger_code_set
        ]
        associated_only_codes = [
            code for code in owned_codes if code not in set(trigger_capable_codes)
        ]
        recognition_success_ratio = round(
            model.recognized_bursts_seen / max(1, model.total_recognition_attempts),
            3,
        )
        suppression_ratio = round(
            model.suppressed_bursts_seen / max(1, model.total_recognition_attempts),
            3,
        )
        code_quality_summary = []
        for code in owned_codes:
            quality_score = round(self._code_quality_score(code), 3)
            low_information = self._is_low_information_code(code)
            transition_complexity = round(self._transition_complexity(code), 3)
            repeating_motif = self._has_short_repeating_motif(code)
            is_trigger_capable = code in trigger_code_set
            evidence = model.code_evidence.get(code)
            if is_trigger_capable:
                if low_information:
                    reason = "trigger_capable_via_override"
                elif quality_score >= MIN_TRIGGER_QUALITY_SCORE:
                    reason = "high_cluster_presence_and_sufficient_quality"
                else:
                    reason = "trigger_capable_anchor"
            else:
                if low_information:
                    reason = "associated_only_low_information_or_short_companion"
                elif quality_score < MIN_TRIGGER_QUALITY_SCORE:
                    reason = "associated_only_quality_below_trigger_threshold"
                else:
                    reason = "associated_only_non_anchor_owned_code"
            code_quality_summary.append(
                {
                    "code": code,
                    "quality_score": quality_score,
                    "low_information": low_information,
                    "length": len(code),
                    "unique_chars": len(set(code)),
                    "transition_complexity": transition_complexity,
                    "repeating_motif": repeating_motif,
                    "reason": reason,
                    "role": (
                        evidence.role
                        if evidence
                        else (
                            "trigger_capable"
                            if is_trigger_capable
                            else "associated_only"
                        )
                    ),
                    "trigger_capable": is_trigger_capable,
                    "times_seen_recent": (
                        evidence.times_seen_recent if evidence else 0
                    ),
                    "reliability_ratio": (
                        round(evidence.reliability_ratio, 3) if evidence else 0.0
                    ),
                    "promotion_reason": (
                        evidence.promotion_reason if evidence else None
                    ),
                    "demotion_reason": (
                        evidence.demotion_reason if evidence else None
                    ),
                    "last_role_change_ts": (
                        evidence.last_role_change_ts if evidence else None
                    ),
                }
            )

        return {
            "owned_codes": owned_codes,
            "trigger_capable_codes": trigger_capable_codes,
            "associated_only_codes": associated_only_codes,
            "recognition_mode": recognition_mode,
            "recognition_status": self._recognition_status(sensor_id),
            "triggerability_status": self._triggerability_status(sensor_id),
            "trigger_capable_count": len(trigger_capable_codes),
            "owned_non_trigger_count": len(associated_only_codes),
            "recognition_gate": {
                "requires_trigger_capable_code": True,
                "has_trigger_capable_codes": bool(trigger_capable_codes),
                "mode": recognition_mode,
            },
            "door_candidate": self._is_door_candidate_model(model),
            "door_side_trigger_authority": self._door_side_trigger_authority(model),
            "total_recognition_attempts": model.total_recognition_attempts,
            "recognized_bursts_seen": model.recognized_bursts_seen,
            "recognition_success_ratio": recognition_success_ratio,
            "suppressed_bursts_seen": model.suppressed_bursts_seen,
            "suppression_ratio": suppression_ratio,
            "last_suppressed_codes": list(model.last_suppressed_codes),
            "last_suppressed_ts": model.last_suppressed_ts,
            "last_suppressed_reason": model.last_suppressed_reason,
            "suppression_details": {
                "reason": model.last_suppressed_reason,
                "owned_codes_seen": list(model.last_suppressed_codes),
                "trigger_capable_codes": list(trigger_capable_codes),
                "best_candidate": model.last_suppressed_best_candidate,
                "best_score": model.last_suppressed_best_score,
            },
            "suppression_history": list(model.suppression_history),
            "slice_empty_after_gate_count": model.slice_empty_after_gate_count,
            "last_slice_empty_ts": model.last_slice_empty_ts,
            "last_slice_empty_reason": model.last_slice_empty_reason,
            "last_slice_empty_details": dict(model.last_slice_empty_details or {}),
            "slice_empty_history": list(model.slice_empty_history),
            "last_recognition_decision": self._decision_dict(
                model.last_recognition_decision
            ),
            "last_activation_decision": self._decision_dict(
                model.last_activation_decision
            ),
            "trigger_authority_summary": code_quality_summary,
            "code_evidence_summary": self._code_evidence_summary(sensor_id),
        }

    def get_behavior_snapshot(self, sensor_id: str) -> dict[str, Any] | None:
        """Return a compact public snapshot for callers outside the manager."""

        model = self._sensor_models.get(sensor_id)
        if model is None:
            return None

        return {
            "sensor_id": sensor_id,
            "user_type": model.user_type,
            "inferred_type": model.inferred_type,
            "effective_type": model.effective_type,
            "current_state": self.current_state(sensor_id),
            "behavior_evidence": model.behavior_evidence.serialize(),
            "diagnostic_projection": self._diagnostic_projection(sensor_id),
            "policy_snapshot": _policy_snapshot(),
            "recognition": self.get_recognition_summary(sensor_id),
            "state_summary": self.get_state_summary(sensor_id),
            "inference": self.explain_inference(sensor_id),
            "last_activation_debug": dict(model.last_activation_context or {}),
            "last_ownership_decision": self._decision_dict(
                model.last_ownership_decision
            ),
            "last_activation_decision": self._decision_dict(
                model.last_activation_decision
            ),
            "last_state_learning_decision": self._decision_dict(
                model.last_state_learning_decision
            ),
            "last_model_lifecycle_action": dict(
                model.last_model_lifecycle_action or {}
            ),
            "code_evidence_summary": self._code_evidence_summary(sensor_id),
            "anomaly_candidates": self._all_anomaly_summaries(sensor_id),
            "best_anomalies": self.best_anomalies(sensor_id),
        }

    def best_anomalies(self, sensor_id: str) -> list[dict[str, Any]]:
        """Return supported anomaly candidates that are still relevant for review."""

        model = self._sensor_models.get(sensor_id)
        if model is None:
            return []

        results = []
        for candidate in model.anomaly_candidates.values():
            summary = self._anomaly_summary(candidate, model)
            if summary["promotable"] and summary["review_state"] == "unresolved":
                results.append(summary)

        return sorted(
            results,
            key=lambda item: (item["sessions_seen"], item["times_seen"]),
            reverse=True,
        )

    def low_battery_confirmed(self, sensor_id: str) -> str | None:
        """Return only manually confirmed battery companion codes."""

        model = self._sensor_models.get(sensor_id)
        if model is None:
            return None

        for candidate in model.anomaly_candidates.values():
            if (
                candidate.associated
                and normalize_non_triggering_kind(candidate.associated_kind)
                == NON_TRIGGERING_KIND_BATTERY_LOW
            ):
                return candidate.code
        for code, metadata in model.associated_codes.items():
            metadata = metadata if isinstance(metadata, dict) else {}
            if (
                normalize_non_triggering_kind(metadata.get("kind"))
                == NON_TRIGGERING_KIND_BATTERY_LOW
            ):
                return code
        return None

    def low_battery_observed(
        self,
        sensor_id: str,
        observed_codes: Iterable[str],
    ) -> str | None:
        """Return the confirmed battery code only when this burst carried it.

        A confirmed battery code says which companion code means low battery,
        not that the battery is low right now. Also tracks clean activations
        so low_battery_cleared can tell when the battery was replaced.
        """

        model = self._sensor_models.get(sensor_id)
        battery_code = self.low_battery_confirmed(sensor_id)
        if model is None or battery_code is None:
            return None
        if battery_code in set(observed_codes):
            model.activations_without_battery_code = 0
            return battery_code
        model.activations_without_battery_code += 1
        return None

    def low_battery_cleared(self, sensor_id: str) -> bool:
        """Return True after enough activations arrived without the battery code."""

        model = self._sensor_models.get(sensor_id)
        if model is None:
            return False
        return model.activations_without_battery_code >= LOW_BATTERY_CLEAR_ACTIVATIONS

    def debug_snapshot(self) -> dict[str, Any]:
        """Expose the new ownership, state, and anomaly model for diagnostics."""

        return {
            "pairing_active": self._active,
            "cleanup_audit": self.cleanup_audit_report(),
            "pairing_started_at": self._started_at,
            "pairing_window_seconds": self.current_pairing_window_seconds(),
            "policy_snapshot": _policy_snapshot(),
            "last_pairing_source": self._last_pairing_source,
            **self._pairing_capture_diagnostics(include_details=True),
            "last_pairing_capture_ts": self._last_pairing_capture_ts,
            "pairing_captured_bursts": self._pairing_subcapture_summaries(),
            "pairing_clusters": [
                {
                    "codes": cluster.codes,
                    "distinct_codes": _as_sorted_list(cluster.distinct_codes),
                    "duration_ms": cluster.duration_ms,
                    "source_indices": list(cluster.source_indices),
                    "subcapture_indices": list(cluster.subcapture_indices),
                    "decomposed_from_burst": cluster.decomposed_from_burst,
                }
                for cluster in self._pairing_clusters
            ],
            "last_pairing_result": (
                {
                    "status": self._last_pairing_result.status,
                    "reason": self._last_pairing_result.reason,
                    "primary_codes": self._last_pairing_result.primary_codes,
                    "secondary_codes": self._last_pairing_result.secondary_codes,
                    "background_codes": self._last_pairing_result.background_codes,
                    "trigger_capable_codes": self._last_pairing_result.trigger_capable_codes,
                    "duplicate_owner_id": self._last_pairing_result.duplicate_owner_id,
                    "pairing_profile": self._last_pairing_result.pairing_profile,
                }
                if self._last_pairing_result
                else None
            ),
            "last_pairing_decision": self._decision_dict(self._last_pairing_decision),
            "sensor_models": {
                sensor_id: {
                    "primary_codes": _as_sorted_list(model.primary_codes),
                    "secondary_codes": _as_sorted_list(model.secondary_codes),
                    "background_baseline": _as_sorted_list(model.background_baseline),
                    "trigger_capable_codes": _as_sorted_list(model.trigger_capable_codes),
                    "user_type": model.user_type,
                    "inferred_type": model.inferred_type,
                    "effective_type": model.effective_type,
                    "behavior_evidence": model.behavior_evidence.serialize(),
                    "diagnostic_projection": self._diagnostic_projection(sensor_id),
                    "recognition": self.get_recognition_summary(sensor_id),
                    "state_summary": self.get_state_summary(sensor_id),
                    "inference": self.explain_inference(sensor_id),
                    "last_activation_debug": dict(model.last_activation_context or {}),
                    "last_ownership_decision": self._decision_dict(
                        model.last_ownership_decision
                    ),
                    "last_activation_decision": self._decision_dict(
                        model.last_activation_decision
                    ),
                    "last_state_learning_decision": self._decision_dict(
                        model.last_state_learning_decision
                    ),
                    "last_model_lifecycle_action": dict(
                        model.last_model_lifecycle_action or {}
                    ),
                    "code_evidence_summary": self._code_evidence_summary(sensor_id),
                    "anomaly_candidates": self._all_anomaly_summaries(sensor_id),
                    "anomalies": self.best_anomalies(sensor_id),
                    "pattern_counts": dict(model.pattern_counts),
                }
                for sensor_id, model in self._sensor_models.items()
            },
        }

    def cleanup_audit_report(self) -> dict[str, Any]:
        """Return live-path and cleanup status for RF Bridge diagnostics."""

        return {
            "active_path_hits": dict(self._active_path_hits),
            "quarantined_path_hits": dict(self._quarantined_path_hits),
            "removed_legacy_shims": [
                "SensorModel._restore_legacy_fields",
                "PairingManager.seed_from_stored_type",
                "PairingManager.ingest_post_pairing_frame",
                "PairingManager.calibrate_state_bucket",
                "PairingManager.record_activation_decision",
                "PairingManager._legacy_trigger_capable_codes",
                "PairingManager._analyze_pairing_cycles",
                "PairingManager._build_pairing_cycles",
                "PairingManager._classify_cycle_family_ownership",
            ],
            "retained_quarantine_paths": [
                "anchor_fallback_from_winning_window",
                "simple_anchor_fallback",
            ],
        }


    def _recognition_status(self, sensor_id: str) -> str:
        """Project recognition health without changing recognition behavior."""

        model = self._sensor_models.get(sensor_id)
        if model is None:
            return "missing"
        trigger_codes, _recognition_mode = self._trigger_codes_for_model(model)
        if not trigger_codes:
            return "no_trigger_anchor"
        if model.total_recognition_attempts <= 0:
            return "ready"
        suppression_ratio = model.suppressed_bursts_seen / max(
            1,
            model.total_recognition_attempts,
        )
        if (
            model.slice_empty_after_gate_count
            and model.behavior_evidence.activations_seen <= 0
        ):
            return "slice_empty_after_gate"
        if model.recognized_bursts_seen > 0 and suppression_ratio < 0.3:
            return "healthy"
        if suppression_ratio >= 0.3:
            return "suppressed"
        return "learning"

    def _triggerability_status(self, sensor_id: str) -> str:
        """Project whether the learned model has enough authority to trigger."""

        model = self._sensor_models.get(sensor_id)
        if model is None:
            return "missing"
        trigger_codes, recognition_mode = self._trigger_codes_for_model(model)
        if not trigger_codes or recognition_mode == "no_trigger_capable_codes":
            return "blocked_no_trigger_anchor"
        return "can_trigger"

    def _diagnostic_projection(self, sensor_id: str) -> dict[str, Any]:
        """Return derived status labels from raw model evidence."""

        return {
            "recognition_status": self._recognition_status(sensor_id),
            "state_learning_status": self._state_learning_status(sensor_id),
            "triggerability_status": self._triggerability_status(sensor_id),
            "door_candidate": bool(
                (model := self._sensor_models.get(sensor_id))
                and self._is_door_candidate_model(model)
            ),
        }


