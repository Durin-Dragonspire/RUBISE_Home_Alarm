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

class LearningMixin:
    """Extracted PairingManager responsibility mixin."""

    def ingest_activation(
        self,
        sensor_id: str,
        matched_codes: list[str],
        ts: float,
        context: dict[str, Any] | None = None,
    ) -> str | None:
        """Process one activation as grouped evidence instead of per-frame.

        Returns the semantic state of this activation (open/closed) when the
        activation resolved to a mapped bucket, otherwise None. Callers must
        not fall back to the previous state: an activation that could not be
        classified may be the opposite side of the door.
        """

        model = self._sensor_models.get(sensor_id)
        if model is None:
            return None

        # Stage 1: preserve observed order while separating owned codes from
        # unknown companions that may become anomaly candidates later.
        ordered_codes = _ordered_unique(matched_codes)
        if not ordered_codes:
            return None

        primary_seen = [code for code in ordered_codes if code in model.primary_codes]
        secondary_seen = [
            code for code in ordered_codes if code in model.secondary_codes
        ]
        owned_codes = _ordered_unique(primary_seen + secondary_seen)
        unknown_associated = [
            code
            for code in ordered_codes
            if code not in model.primary_codes and code not in model.secondary_codes
        ]
        # Stage 2: detect fast door bursts containing both seeded sides. These
        # are recognized, but skipped for state learning unless already split.
        mixed_door_details = self._mixed_door_burst_details(
            model,
            owned_codes,
            ts=ts,
            split_applied=False,
        )
        if mixed_door_details and not (context or {}).get("mixed_door_burst"):
            self._record_mixed_door_burst(model, mixed_door_details)

        activation_context = dict(context or {})
        if mixed_door_details and "mixed_door_burst" not in activation_context:
            activation_context["mixed_door_burst"] = dict(mixed_door_details)

        # Stage 3: record the activation decision before mutating evidence, so
        # diagnostics can show what the manager believed at ingest time.
        model.last_activation_context = {
            **activation_context,
            "activation_codes": list(ordered_codes),
            "owned_codes": list(owned_codes),
            "unknown_associated": list(unknown_associated),
        }
        model.last_activation_decision = ActivationDecision(
            outcome="accepted",
            reason="activation_codes_selected",
            input_summary=activation_context,
            selected_codes=list(ordered_codes),
            rejected_codes=[],
            operator_message="Activation codes were accepted for learning.",
        )

        # Stage 4: update grouped activation evidence. This is activation-level
        # accounting, not per-frame accounting.
        evidence = model.behavior_evidence
        evidence.activations_seen += 1
        evidence.clusters_seen += 1
        if len(owned_codes) <= 1:
            evidence.single_code_clusters += 1
        else:
            evidence.multi_code_clusters += 1

        model.observed_owned_codes.update(owned_codes)
        evidence.distinct_owned_codes_seen = len(model.observed_owned_codes)

        # Stage 5: feed clean activations into state learning; mixed A+B door
        # bursts are tracked separately so they cannot poison buckets.
        skip_state_learning = bool(mixed_door_details)
        activation_bucket = None
        if not skip_state_learning:
            pattern_key = _pattern_key(owned_codes or ordered_codes)
            if pattern_key:
                model.pattern_counts[pattern_key] = model.pattern_counts.get(pattern_key, 0) + 1
            activation_bucket = self.update_state_model(sensor_id, owned_codes, ts)
        else:
            model.last_state_learning_decision = StateLearningDecision(
                outcome=model.state_model.kind,
                reason=RecognitionBlockReason.MIXED_DOOR_BURST_IGNORED_FOR_STATE_LEARNING,
                input_summary=dict(mixed_door_details),
                selected_codes=list(owned_codes),
                severity=DecisionSeverity.INFO,
                operator_message=(
                    "A fast door burst contained both sides, so it was ignored "
                    "for state learning."
                ),
            )
        # Stage 6: update code evidence and anomaly candidates after the state
        # learning decision, using the same activation slice.
        # Side affinity follows the bucket this activation resolved to; an
        # unclassified activation must not be credited to the previous side.
        self._update_code_evidence_for_activation(
            sensor_id,
            ordered_codes,
            ts,
            update_side_affinity=activation_bucket in (BUCKET_A, BUCKET_B),
            activation_bucket=activation_bucket,
        )

        # Stage 7: infer broad behavior hints from stable grouped patterns while
        # protecting door candidates from premature remote classification.
        stable_pattern_count = self._stable_pattern_count(model)
        if owned_codes and len(owned_codes) <= 2 and stable_pattern_count <= 1:
            evidence.pir_like_trigger_count += 1
        if (
            stable_pattern_count >= 2
            and model.state_model.kind != STATE_KIND_TWO_STATE
            and not self._is_door_candidate_model(model)
            and not skip_state_learning
        ):
            evidence.remote_like_action_count += 1

        owned_elsewhere = {
            item["code"]
            for item in (context or {}).get("owned_elsewhere", [])
            if isinstance(item, dict) and isinstance(item.get("code"), str)
        }
        owned_elsewhere.update(
            _ordered_unique(
                item
                for item in (context or {}).get("owned_elsewhere", [])
                if isinstance(item, str)
            )
        )
        anomaly_candidates = [
            code for code in unknown_associated if code not in owned_elsewhere
        ]
        self._record_anomaly_activation(
            model,
            activation_codes=ordered_codes,
            owned_codes=owned_codes,
            unknown_codes=anomaly_candidates,
            ts=ts,
            context=activation_context,
        )
        self.update_anomaly_candidates(sensor_id, anomaly_candidates, ts)

        # Stage 8: recompute projections used by recognition, UI, and exported
        # diagnostics. These projections must follow raw evidence.
        runtime = self.__dict__.get("_rf_runtime")
        if runtime is None or not runtime.enabled:
            self._update_code_roles(sensor_id, ts)
        else:
            # Capture final leaves before returning to the event loop.
            with runtime._coalesce_code_evidence():
                self._update_code_roles(sensor_id, ts)
        self.recompute_inferred_type(sensor_id)
        self.recompute_semantic_state_mapping(sensor_id)

        model.last_activation_ts = ts
        model.last_cluster_codes = set(owned_codes or ordered_codes)
        model.state_model.last_semantic_state = self.current_state(sensor_id)
        model.effective_type = _effective_type(model.user_type, model.inferred_type)
        return self.semantic_state_for_bucket(sensor_id, activation_bucket)

    def semantic_state_for_bucket(self, sensor_id: str, bucket: str | None) -> str | None:
        """Return open/closed for one bucket once the mapping is usable."""

        model = self._sensor_models.get(sensor_id)
        if (
            model is None
            or bucket not in (BUCKET_A, BUCKET_B)
            or self._door_state_is_unclear(model)
        ):
            return None
        state_model = model.state_model
        if state_model.kind != STATE_KIND_TWO_STATE and not state_model.semantic_mapping_locked:
            return None
        mapped = state_model.semantic_mapping.get(bucket)
        return mapped if mapped in (SENSOR_STATE_OPEN, SENSOR_STATE_CLOSED) else None

    def update_state_model(
        self,
        sensor_id: str,
        activation_codes: list[str],
        ts: float,
    ) -> str | None:
        """Learn A/B state buckets before assigning open/closed semantics.

        Returns the bucket this activation resolved to, or None.
        """

        model = self._sensor_models.get(sensor_id)
        if model is None:
            return None

        # Stage 1: gather the current state-learning context and normalize the
        # activation into a set of owned codes.
        state_model = model.state_model
        evidence = model.behavior_evidence
        door_candidate = self._is_door_candidate_model(model)
        activation_set = set(_ordered_unique(activation_codes))
        if not activation_set:
            state_model.kind = STATE_KIND_STATELESS
            evidence.unclassified_clusters += 1
            model.last_state_learning_decision = StateLearningDecision(
                outcome=STATE_KIND_STATELESS,
                reason=StateLearningReason.STATELESS,
                selected_codes=[],
                operator_message="No activation codes were available for state learning.",
            )
            return None

        # Stage 2: long idle periods help resolve which side behaves like rest,
        # but they do not create buckets by themselves.
        if (
            model.last_activation_ts is not None
            and state_model.last_bucket in (BUCKET_A, BUCKET_B)
            and ts - model.last_activation_ts >= MIN_IDLE_PERIOD_FOR_REST_STATE_SEC
        ):
            if state_model.last_bucket == BUCKET_A:
                evidence.long_idle_resolutions_a += 1
            else:
                evidence.long_idle_resolutions_b += 1

        # Stage 3: resolve the side from the paired A/B seeds or the learned
        # buckets. Only a model without paired sides may invent a new bucket.
        pattern_key = _pattern_key(activation_set)
        bucket = self._match_bucket(state_model, activation_set)
        recurring = model.pattern_counts.get(pattern_key, 0) >= MIN_BUCKET_ASSIGNMENT_SUPPORT

        if bucket is None and not door_candidate:
            has_a, has_b = bool(state_model.bucket_a_codes), bool(state_model.bucket_b_codes)
            if has_a and has_b:
                # Unclear, so no state is reported. Counting the closer side
                # still lets a shared code show up on both and drop out.
                if recurring and (
                    closer := self._preferred_bucket_growth(state_model, activation_set)
                ):
                    self._grow_bucket(state_model, closer, activation_set)
            elif not (has_a or has_b) or (
                recurring
                and self._bucket_similarity(
                    state_model.bucket_a_codes | state_model.bucket_b_codes,
                    activation_set,
                )
                < 0.5
            ):
                bucket = BUCKET_B if has_a else BUCKET_A
                self._assign_bucket(
                    state_model,
                    bucket,
                    activation_set & model.trigger_capable_codes
                    or activation_set & model.primary_codes
                    or activation_set,
                )

        # Stage 4: once a bucket is assigned, grow it conservatively and record
        # transitions that prove two-state door behavior.
        if bucket in (BUCKET_A, BUCKET_B):
            self._grow_bucket(state_model, bucket, activation_set)
            if bucket == BUCKET_A:
                evidence.state_bucket_a_hits += 1
            else:
                evidence.state_bucket_b_hits += 1

            previous_bucket = state_model.last_bucket
            if previous_bucket == BUCKET_A and bucket == BUCKET_B:
                state_model.transition_counts["A_to_B"] += 1
                evidence.state_transitions_ab += 1
                evidence.door_like_cycle_count += 1
            elif previous_bucket == BUCKET_B and bucket == BUCKET_A:
                state_model.transition_counts["B_to_A"] += 1
                evidence.state_transitions_ba += 1
                evidence.door_like_cycle_count += 1
            elif previous_bucket == BUCKET_A and bucket == BUCKET_A:
                state_model.transition_counts["A_to_A"] += 1
                evidence.same_bucket_repeats += 1
            elif previous_bucket == BUCKET_B and bucket == BUCKET_B:
                state_model.transition_counts["B_to_B"] += 1
                evidence.same_bucket_repeats += 1

            state_model.last_bucket = bucket
        else:
            evidence.unclassified_clusters += 1

        # Stage 5: project the current state model kind. Door candidates remain
        # unresolved/learning until clean transitions prove A/B behavior.
        transitions = evidence.state_transitions_ab + evidence.state_transitions_ba
        stable_patterns = self._stable_pattern_count(model)
        if (
            state_model.bucket_a_codes
            and state_model.bucket_b_codes
            and transitions >= MIN_TWO_STATE_TRANSITIONS
        ):
            state_model.kind = STATE_KIND_TWO_STATE
            state_model.bucket_assignment_locked = True
        elif door_candidate:
            state_model.kind = STATE_KIND_UNRESOLVED
        elif stable_patterns >= 2 and transitions == 0:
            state_model.kind = STATE_KIND_MULTI_ACTION
        elif evidence.activations_seen >= MIN_BUCKET_ASSIGNMENT_SUPPORT and not (
            state_model.bucket_a_codes and state_model.bucket_b_codes
        ):
            state_model.kind = STATE_KIND_STATELESS
        else:
            state_model.kind = STATE_KIND_UNRESOLVED
        model.last_state_learning_decision = StateLearningDecision(
            outcome=state_model.kind,
            reason=self._state_learning_status(sensor_id),
            input_summary={
                "bucket": bucket,
                "stable_patterns": stable_patterns,
                "transitions": transitions,
            },
            selected_codes=_as_sorted_list(activation_set),
            thresholds_used={
                "min_two_state_transitions": MIN_TWO_STATE_TRANSITIONS,
                "min_bucket_assignment_support": MIN_BUCKET_ASSIGNMENT_SUPPORT,
            },
            operator_message="State learning evaluated the latest activation.",
        )
        return bucket if bucket in (BUCKET_A, BUCKET_B) else None

    def recompute_inferred_type(self, sensor_id: str) -> None:
        """Infer sensor behavior from positive evidence, not raw exclusion."""

        model = self._sensor_models.get(sensor_id)
        if model is None:
            return

        evidence = model.behavior_evidence
        state_model = model.state_model
        transitions = evidence.state_transitions_ab + evidence.state_transitions_ba
        stable_patterns = self._stable_pattern_count(model)
        dominant_share = self._dominant_pattern_share(model)
        door_candidate = self._is_door_candidate_model(model)

        inferred_type = SENSOR_TYPE_UNKNOWN
        if (
            state_model.kind == STATE_KIND_TWO_STATE
            and transitions >= MIN_TWO_STATE_TRANSITIONS
            and state_model.bucket_a_codes
            and state_model.bucket_b_codes
        ):
            inferred_type = SENSOR_TYPE_DOOR
        elif door_candidate:
            inferred_type = SENSOR_TYPE_DOOR
        elif (
            state_model.kind != STATE_KIND_TWO_STATE
            and dominant_share >= 0.7
            and stable_patterns <= 1
            and evidence.pir_like_trigger_count >= MIN_BUCKET_ASSIGNMENT_SUPPORT + 1
        ):
            inferred_type = SENSOR_TYPE_PIR
        elif (
            not door_candidate
            and state_model.kind in (STATE_KIND_MULTI_ACTION, STATE_KIND_UNRESOLVED)
            and stable_patterns >= 2
            and evidence.remote_like_action_count >= MIN_BUCKET_ASSIGNMENT_SUPPORT + 1
        ):
            inferred_type = SENSOR_TYPE_REMOTE

        model.inferred_type = inferred_type
        model.effective_type = _effective_type(model.user_type, model.inferred_type)

    def recompute_semantic_state_mapping(self, sensor_id: str) -> None:
        """Map bucket A/B to open/closed only after enough evidence exists."""

        model = self._sensor_models.get(sensor_id)
        if model is None:
            return

        state_model = model.state_model
        decision = self._semantic_rest_bucket_decision(model)

        if (
            state_model.semantic_mapping_locked
            and decision["ready"]
            and not decision.get("relock_required")
        ):
            state_model.last_semantic_state = self.current_state(sensor_id)
            return
        if decision.get("relock_required"):
            state_model.semantic_mapping_locked = False

        if not decision["ready"]:
            if not state_model.semantic_mapping_locked:
                state_model.semantic_mapping[BUCKET_A] = None
                state_model.semantic_mapping[BUCKET_B] = None
            state_model.last_semantic_state = None
            return

        rest_bucket = decision["rest_bucket"]
        if rest_bucket == BUCKET_A:
            state_model.semantic_mapping[BUCKET_A] = SENSOR_STATE_CLOSED
            state_model.semantic_mapping[BUCKET_B] = SENSOR_STATE_OPEN
        else:
            state_model.semantic_mapping[BUCKET_B] = SENSOR_STATE_CLOSED
            state_model.semantic_mapping[BUCKET_A] = SENSOR_STATE_OPEN
        state_model.semantic_mapping_source = SEMANTIC_MAPPING_SOURCE_AUTO

        # Locking freezes open/closed, so it needs more rest evidence than
        # merely using the mapping: a few doors left open past the idle
        # threshold right after pairing must not lock an inverted door.
        if (
            decision["confidence"] >= SEMANTIC_LOCK_MIN_CONFIDENCE
            and decision.get("rest_observations", 0) >= MIN_SEMANTIC_LOCK_OBSERVATIONS
        ):
            state_model.semantic_mapping_locked = True

        state_model.last_semantic_state = self.current_state(sensor_id)

    def set_semantic_state_mapping(
        self,
        sensor_id: str,
        mapping: Mapping[str, str],
        *,
        lock: bool = True,
        source: str = SEMANTIC_MAPPING_SOURCE_MANUAL,
    ) -> bool:
        """Apply an operator-selected open/closed bucket mapping."""

        model = self._sensor_models.get(sensor_id)
        if model is None:
            return False

        normalized = {
            BUCKET_A: mapping.get(BUCKET_A),
            BUCKET_B: mapping.get(BUCKET_B),
        }
        if set(normalized.values()) != {SENSOR_STATE_OPEN, SENSOR_STATE_CLOSED}:
            return False

        state_model = model.state_model
        has_a_side = bool(state_model.bucket_a_codes or state_model.seed_bucket_a_codes)
        has_b_side = bool(state_model.bucket_b_codes or state_model.seed_bucket_b_codes)
        if not (has_a_side and has_b_side):
            return False

        state_model.semantic_mapping[BUCKET_A] = normalized[BUCKET_A]
        state_model.semantic_mapping[BUCKET_B] = normalized[BUCKET_B]
        state_model.semantic_mapping_locked = bool(lock)
        state_model.semantic_mapping_source = (
            source
            if source in (SEMANTIC_MAPPING_SOURCE_AUTO, SEMANTIC_MAPPING_SOURCE_MANUAL)
            else SEMANTIC_MAPPING_SOURCE_MANUAL
        )
        if state_model.kind == STATE_KIND_UNRESOLVED:
            state_model.kind = STATE_KIND_TWO_STATE
            state_model.bucket_assignment_locked = True
        state_model.last_semantic_state = self.current_state(sensor_id)
        return True

    def last_door_side(self, sensor_id: str, bursts: Iterable[Any]) -> str | None:
        """Return the side of the last door signal heard, or None if unknown.

        ``bursts`` is the stored RF history, oldest first. It also covers
        movements between pairing and saving, before the sensor had a model.
        """

        model = self._sensor_models.get(sensor_id)
        if model is None:
            return None
        state_model = model.state_model
        side_a = set(state_model.bucket_a_codes) | set(state_model.seed_bucket_a_codes)
        side_b = set(state_model.bucket_b_codes) | set(state_model.seed_bucket_b_codes)
        only_a, only_b = side_a - side_b, side_b - side_a
        for burst in reversed(list(bursts)):
            payload = burst.get("payload") if isinstance(burst, dict) else None
            codes = {
                frame.get("v") for frame in (payload if isinstance(payload, list) else [])
                if isinstance(frame, dict)
            }
            heard_a, heard_b = bool(codes & only_a), bool(codes & only_b)
            if heard_a and heard_b:
                return None
            if heard_a or heard_b:
                return BUCKET_A if heard_a else BUCKET_B
        return None

    def set_door_state_now(self, sensor_id: str, state: str, bursts: Iterable[Any]) -> bool:
        """Learn open/closed from the door's state right now, as told by the user."""

        side = self.last_door_side(sensor_id, bursts)
        if side is None or state not in (SENSOR_STATE_OPEN, SENSOR_STATE_CLOSED):
            return False
        other = SENSOR_STATE_CLOSED if state == SENSOR_STATE_OPEN else SENSOR_STATE_OPEN
        mapping = {BUCKET_A: other, BUCKET_B: other, side: state}
        if not self.set_semantic_state_mapping(sensor_id, mapping):
            return False
        state_model = self._sensor_models[sensor_id].state_model
        state_model.last_bucket = side
        state_model.last_semantic_state = self.current_state(sensor_id)
        return True

    def swap_semantic_state_mapping(self, sensor_id: str) -> bool:
        """Swap the current open/closed bucket mapping and lock it manually."""

        model = self._sensor_models.get(sensor_id)
        if model is None:
            return False

        state_model = model.state_model
        current = state_model.semantic_mapping
        if current.get(BUCKET_A) in (SENSOR_STATE_OPEN, SENSOR_STATE_CLOSED) and current.get(
            BUCKET_B
        ) in (SENSOR_STATE_OPEN, SENSOR_STATE_CLOSED):
            return self.set_semantic_state_mapping(
                sensor_id,
                {
                    BUCKET_A: current[BUCKET_B],
                    BUCKET_B: current[BUCKET_A],
                },
            )

        return False

    def clear_semantic_state_mapping(self, sensor_id: str) -> bool:
        """Return a sensor to automatic open/closed mapping inference."""

        model = self._sensor_models.get(sensor_id)
        if model is None:
            return False

        state_model = model.state_model
        state_model.semantic_mapping[BUCKET_A] = None
        state_model.semantic_mapping[BUCKET_B] = None
        state_model.semantic_mapping_locked = False
        state_model.semantic_mapping_source = None
        state_model.last_semantic_state = None
        self.recompute_semantic_state_mapping(sensor_id)
        return True

    def _semantic_rest_bucket_decision(self, model: SensorModel) -> dict[str, Any]:
        """Decide whether idle evidence is strong enough to label closed/open."""

        state_model = model.state_model
        evidence = model.behavior_evidence
        a_rest = evidence.long_idle_resolutions_a
        b_rest = evidence.long_idle_resolutions_b
        thresholds = {
            "min_observations": MIN_SEMANTIC_REST_OBSERVATIONS,
            "min_margin": MIN_SEMANTIC_REST_MARGIN,
            "min_ratio": MIN_SEMANTIC_REST_RATIO,
            "idle_seconds": MIN_IDLE_PERIOD_FOR_REST_STATE_SEC,
        }
        base = {
            "ready": False,
            "rest_bucket": None,
            "reason": None,
            "confidence": 0.0,
            "long_idle_resolutions_a": a_rest,
            "long_idle_resolutions_b": b_rest,
            "thresholds": thresholds,
            "method": "long_idle_rest_dominance",
            "locked": bool(state_model.semantic_mapping_locked),
            "source": state_model.semantic_mapping_source,
        }

        closed_bucket = None
        for bucket, semantic in state_model.semantic_mapping.items():
            if semantic == SENSOR_STATE_CLOSED:
                closed_bucket = bucket
                break

        if state_model.semantic_mapping_locked:
            if closed_bucket not in (BUCKET_A, BUCKET_B):
                return {**base, "reason": "semantic_mapping_locked_without_closed_bucket"}
            locked = {
                **base,
                "ready": True,
                "rest_bucket": closed_bucket,
                "reason": "semantic_mapping_locked",
                "confidence": 1.0,
            }
            if state_model.semantic_mapping_source != SEMANTIC_MAPPING_SOURCE_AUTO:
                return locked
            # An automatic lock stays correctable: if accumulated rest
            # evidence now meets the lock bar for the other bucket, the
            # earlier lock was wrong. Manual mappings are never overridden.
            evidence_decision = self._semantic_rest_evidence_decision(
                state_model, a_rest, b_rest, base
            )
            if (
                evidence_decision["ready"]
                and evidence_decision["rest_bucket"] != closed_bucket
                and evidence_decision["confidence"] >= SEMANTIC_LOCK_MIN_CONFIDENCE
                and evidence_decision["rest_observations"] >= MIN_SEMANTIC_LOCK_OBSERVATIONS
            ):
                return {
                    **evidence_decision,
                    "reason": "auto_semantic_lock_contradicted",
                    "relock_required": True,
                }
            return locked

        return self._semantic_rest_evidence_decision(state_model, a_rest, b_rest, base)

    def _semantic_rest_evidence_decision(
        self,
        state_model: StateModel,
        a_rest: int,
        b_rest: int,
        base: dict[str, Any],
    ) -> dict[str, Any]:
        """Score long-idle rest evidence for bucket A against bucket B."""

        if state_model.kind != STATE_KIND_TWO_STATE:
            return {**base, "reason": "state_buckets_not_stable_enough"}

        if a_rest == b_rest:
            reason = "awaiting_long_idle_observations" if a_rest == 0 else "rest_bucket_ambiguous"
            return {**base, "reason": reason}

        rest_bucket = BUCKET_A if a_rest > b_rest else BUCKET_B
        winner = max(a_rest, b_rest)
        loser = min(a_rest, b_rest)
        margin = winner - loser
        if winner < MIN_SEMANTIC_REST_OBSERVATIONS:
            return {
                **base,
                "rest_bucket": rest_bucket,
                "reason": "awaiting_long_idle_observations",
            }
        if margin < MIN_SEMANTIC_REST_MARGIN:
            return {
                **base,
                "rest_bucket": rest_bucket,
                "reason": "rest_bucket_margin_too_small",
            }
        if loser > 0 and winner / max(1, loser) < MIN_SEMANTIC_REST_RATIO:
            return {
                **base,
                "rest_bucket": rest_bucket,
                "reason": "rest_bucket_ratio_too_close",
            }

        confidence = min(
            1.0,
            0.55
            + min(0.25, margin * 0.08)
            + min(0.15, winner * 0.03)
            + (0.05 if loser == 0 else 0.0),
        )
        return {
            **base,
            "ready": True,
            "rest_bucket": rest_bucket,
            "reason": "long_idle_rest_bucket_dominant",
            "confidence": round(confidence, 3),
            "rest_observations": winner,
        }

