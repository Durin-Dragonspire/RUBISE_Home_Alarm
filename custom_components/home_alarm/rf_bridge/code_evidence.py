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

# Sentinel: attribute the activation to state_model.last_bucket (legacy callers).
_LAST_BUCKET = object()


class CodeEvidenceMixin:
    """Extracted PairingManager responsibility mixin."""

    def record_slice_empty_after_gate(
        self,
        sensor_id: str,
        *,
        ts: float,
        reason: str,
        details: Mapping[str, Any] | None = None,
    ) -> None:
        """Record that recognition opened but slicing produced no activation."""

        model = self._sensor_models.get(sensor_id)
        if model is None:
            return
        model.slice_empty_after_gate_count += 1
        model.last_slice_empty_ts = ts
        model.last_slice_empty_reason = reason
        model.last_slice_empty_details = dict(details or {})
        model.slice_empty_history.append(
            {
                "ts": ts,
                "reason": reason,
                "details": dict(details or {}),
            }
        )
        model.slice_empty_history = model.slice_empty_history[-SLICE_EMPTY_HISTORY_LIMIT:]
        model.last_activation_decision = ActivationDecision(
            outcome="slice_empty",
            reason=reason,
            input_summary=dict(details or {}),
            selected_codes=[],
            rejected_codes=_ordered_unique(
                (details or {}).get("owned_overlap", [])
                if isinstance(details, Mapping)
                else []
            ),
            severity=DecisionSeverity.WARNING,
            operator_message=(
                "Recognition opened, but the activation slice produced no usable codes."
            ),
        )

    def _is_low_information_code(self, code: str) -> bool:
        """Return True for short/simple codes that are weak trigger anchors."""

        code = code.strip()
        if not code:
            return True

        if len(code) <= LOW_INFORMATION_MAX_LENGTH:
            return True
        if code.isdigit() and len(code) <= MIN_TRIGGER_CODE_LENGTH:
            return True
        if code.isdigit() and self._has_short_repeating_motif(code):
            return True
        if (
            len(set(code)) <= LOW_INFORMATION_MIN_UNIQUE_CHARS
            and len(code) <= MIN_TRIGGER_CODE_LENGTH + 1
        ):
            return True
        if code.isdigit() and self._transition_complexity(code) <= LOW_COMPLEXITY_THRESHOLD:
            return True
        return False

    def _transition_complexity(self, code: str) -> float:
        """Approximate how much adjacent-symbol variety a code contains."""

        if len(code) <= 1:
            return 0.0
        transitions = sum(
            1 for index in range(1, len(code)) if code[index] != code[index - 1]
        )
        return transitions / max(1, len(code) - 1)

    def _has_short_repeating_motif(self, code: str) -> bool:
        """Detect repeated short motifs, including truncated near-repeats.

        RF loss often leaves "almost repeating" numeric strings such as
        ``12121212123`` where a short motif dominates most of the code even
        though the final block is truncated. We treat that as low-information
        structure too, but as a penalty rather than a hard protocol-specific
        reject.
        """

        if not code or len(code) < REPEATING_MOTIF_MAX_WIDTH * 2:
            return False
        for width in range(1, min(REPEATING_MOTIF_MAX_WIDTH, len(code) // 2) + 1):
            motif = code[:width]
            exact_repeat_count = len(code) // width
            if exact_repeat_count >= 2 and motif * exact_repeat_count == code:
                return True
            matched = 0
            while matched < len(code) and code[matched] == motif[matched % width]:
                matched += 1
            if matched / len(code) >= REPEATING_MOTIF_PARTIAL_RATIO:
                return True
        return False

    def _code_quality_score(self, code: str) -> float:
        """Estimate how informative a code is as an identity anchor.

        This is intentionally heuristic. We are not decoding the RF protocol;
        we are only distinguishing stronger identity-like codes from short,
        truncated, or timing-like companions.
        """

        code = code.strip()
        if not code:
            return 0.0

        length = len(code)
        unique_chars = len(set(code))
        unique_ratio = unique_chars / max(1, length)

        score = 0.0
        score += min(length / float(MIN_TRIGGER_CODE_LENGTH + 4), 1.0) * 0.45
        score += min(unique_chars / 6.0, 1.0) * 0.25
        score += min(unique_ratio, 1.0) * 0.2
        transition_complexity = self._transition_complexity(code)
        score += min(transition_complexity, 1.0) * 0.1
        if any(char.isalpha() for char in code) and any(char.isdigit() for char in code):
            score += 0.1
        if code.isdigit() and self._has_short_repeating_motif(code):
            score -= REPEATING_MOTIF_PENALTY
        if code.isdigit() and transition_complexity <= LOW_COMPLEXITY_THRESHOLD:
            score -= LOW_COMPLEXITY_PENALTY
        if self._is_low_information_code(code):
            score -= 0.25

        return max(0.0, min(1.0, round(score, 3)))


    def _state_learning_status(self, sensor_id: str) -> str:
        """Summarize where passive state learning currently stands."""

        model = self._sensor_models.get(sensor_id)
        if model is None:
            return "missing"

        state_model = model.state_model
        evidence = model.behavior_evidence
        door_candidate = self._is_door_candidate_model(model)
        if (
            _effective_type(model.user_type, model.inferred_type) == SENSOR_TYPE_PIR
            and state_model.kind in (STATE_KIND_STATELESS, STATE_KIND_UNRESOLVED)
        ):
            return "stateless_expected"
        transitions_total = evidence.state_transitions_ab + evidence.state_transitions_ba
        semantic_decision = self._semantic_rest_bucket_decision(model)

        if state_model.semantic_mapping_locked and semantic_decision.get("ready"):
            return "semantic_mapping_locked"
        if door_candidate and state_model.kind != STATE_KIND_TWO_STATE:
            return "door_candidate_waiting_for_clean_transitions"
        if state_model.kind != STATE_KIND_TWO_STATE:
            return state_model.kind
        if transitions_total < MIN_TWO_STATE_TRANSITIONS:
            return "two_state_transition_evidence_still_building"
        if semantic_decision.get("ready"):
            return "two_state_semantic_mapping_ready"
        if semantic_decision.get("reason") == "awaiting_long_idle_observations":
            return "two_state_waiting_for_rest_bucket"
        if semantic_decision.get("reason") in {
            "rest_bucket_ambiguous",
            "rest_bucket_margin_too_small",
            "rest_bucket_ratio_too_close",
        }:
            return "two_state_rest_bucket_ambiguous"
        return str(semantic_decision.get("reason") or "two_state_waiting_for_rest_bucket")

    def _stable_pattern_count(self, model: SensorModel) -> int:
        """Count activation patterns that have repeated often enough to trust."""

        return sum(
            1
            for count in model.pattern_counts.values()
            if count >= MIN_BUCKET_ASSIGNMENT_SUPPORT
        )

    def _dominant_pattern_share(self, model: SensorModel) -> float:
        """Return the share of activations owned by the most common pattern."""

        if not model.pattern_counts:
            return 0.0
        top_count = max(model.pattern_counts.values())
        total = sum(model.pattern_counts.values())
        return top_count / max(1, total)

    def _seed_code_evidence_from_ownership(
        self,
        model: SensorModel,
        ts: float | None = None,
    ) -> None:
        """Ensure owned and seeded codes exist in the per-code evidence map."""

        owned_codes = set(model.primary_codes) | set(model.secondary_codes)
        seeded_a = set(model.state_model.seed_bucket_a_codes)
        seeded_b = set(model.state_model.seed_bucket_b_codes)
        for code in sorted(owned_codes | seeded_a | seeded_b):
            evidence = model.code_evidence.get(code)
            if evidence is None:
                evidence = CodeEvidence(code=code)
                model.code_evidence[code] = evidence

            desired_role = evidence.role
            desired_reason = evidence.promotion_reason
            if code in seeded_a:
                desired_role = ROLE_STATE_PRIMARY_A
                desired_reason = "seeded_from_pairing_side_a"
            elif code in seeded_b:
                desired_role = ROLE_STATE_PRIMARY_B
                desired_reason = "seeded_from_pairing_side_b"
            elif code in model.trigger_capable_codes:
                desired_role = ROLE_ANCHOR_PRIMARY
                desired_reason = "seeded_from_trigger_capable_ownership"
            elif code in model.primary_codes:
                desired_role = ROLE_ASSOCIATED_RELIABLE
                desired_reason = "seeded_from_primary_ownership"
            elif code in model.secondary_codes:
                desired_role = ROLE_ASSOCIATED_UNRELIABLE
                desired_reason = "seeded_from_secondary_ownership"

            if evidence.role != desired_role:
                evidence.role = desired_role
                evidence.last_role_change_ts = ts or evidence.last_role_change_ts
            if desired_reason:
                evidence.promotion_reason = desired_reason

    def _update_code_evidence_for_activation(
        self,
        sensor_id: str,
        observed_codes: list[str],
        ts: float,
        *,
        update_side_affinity: bool = True,
        activation_bucket: str | None | object = _LAST_BUCKET,
    ) -> None:
        """Update rolling per-code evidence after one recognized activation."""

        model = self._sensor_models.get(sensor_id)
        if model is None:
            return

        self._seed_code_evidence_from_ownership(model, ts)
        ordered_codes = _ordered_unique(observed_codes)
        if not ordered_codes:
            return

        bucket = (
            model.state_model.last_bucket
            if activation_bucket is _LAST_BUCKET
            else activation_bucket
        )
        model.recent_detection_window.append(
            {
                "codes": list(ordered_codes),
                "bucket": bucket,
                "ts": ts,
            }
        )

        for code in ordered_codes:
            evidence = model.code_evidence.get(code)
            if evidence is None:
                evidence = CodeEvidence(code=code)
                model.code_evidence[code] = evidence
            evidence.times_seen_total += 1
            if evidence.first_seen_ts is None:
                evidence.first_seen_ts = ts
            evidence.last_seen_ts = ts
            if update_side_affinity and bucket == BUCKET_A:
                evidence.side_affinity_a += 1
            elif update_side_affinity and bucket == BUCKET_B:
                evidence.side_affinity_b += 1
            if code in model.trigger_capable_codes:
                evidence.trigger_affinity += 1

        recent_counts: Counter[str] = Counter()
        for entry in model.recent_detection_window:
            for code in entry.get("codes", []):
                if isinstance(code, str) and code:
                    recent_counts[code] += 1

        window_size = max(1, len(model.recent_detection_window))
        for code, evidence in model.code_evidence.items():
            times_seen_recent = recent_counts.get(code, 0)
            if evidence.times_seen_recent != times_seen_recent:
                evidence.times_seen_recent = times_seen_recent
            reliability_ratio = round(
                times_seen_recent / window_size,
                3,
            )
            if evidence.reliability_ratio != reliability_ratio:
                evidence.reliability_ratio = reliability_ratio
            confidence_score = round(
                min(
                    1.0,
                    reliability_ratio * 0.6
                    + self._code_quality_score(code) * 0.4,
                ),
                3,
            )
            if evidence.confidence_score != confidence_score:
                evidence.confidence_score = confidence_score

    def _update_code_roles(
        self,
        sensor_id: str,
        ts: float,
    ) -> None:
        """Promote, demote, and prune code roles with hysteresis."""

        model = self._sensor_models.get(sensor_id)
        if model is None:
            return

        self._seed_code_evidence_from_ownership(model, ts)
        best_anchor_code: str | None = None
        best_anchor_score = -1.0
        for code, evidence in model.code_evidence.items():
            anchor_score = evidence.reliability_ratio * 0.7 + self._code_quality_score(code) * 0.3
            if anchor_score > best_anchor_score and not self._is_low_information_code(code):
                best_anchor_score = anchor_score
                best_anchor_code = code

        for code, evidence in model.code_evidence.items():
            previous_role = evidence.role
            quality_score = self._code_quality_score(code)
            low_information = self._is_low_information_code(code)
            side_margin = evidence.side_affinity_a - evidence.side_affinity_b
            seeded_side = self._door_side_for_code(model, code)
            should_be_anchor = (
                evidence.times_seen_total >= MIN_CODE_PROMOTION_OBSERVATIONS
                and evidence.reliability_ratio >= ROLE_PROMOTION_TRIGGER_RATIO
                and quality_score >= MIN_TRIGGER_QUALITY_SCORE
                and not low_information
                and not self._code_blocks_auto_trigger(model, code)
            )
            if (
                previous_role == ROLE_ANCHOR_PRIMARY
                and evidence.reliability_ratio >= ROLE_DEMOTION_TRIGGER_RATIO
                and not self._code_blocks_auto_trigger(model, code)
            ):
                should_be_anchor = True

            if evidence.pinned:
                desired_role = previous_role
                desired_reason = "user_pinned_code_preserved"
            elif seeded_side == BUCKET_A:
                desired_role = ROLE_STATE_PRIMARY_A
                desired_reason = "pairing_seed_side_a_preserved"
            elif seeded_side == BUCKET_B:
                desired_role = ROLE_STATE_PRIMARY_B
                desired_reason = "pairing_seed_side_b_preserved"
            elif should_be_anchor:
                desired_role = ROLE_ANCHOR_PRIMARY
                desired_reason = "high_recent_presence_and_quality"
            elif (
                evidence.times_seen_total >= MIN_CODE_PROMOTION_OBSERVATIONS
                and side_margin >= SIDE_AFFINITY_MARGIN
                and not evidence.side_affinity_b
                and evidence.side_affinity_a >= SIDE_AFFINITY_MIN_SUPPORT
            ):
                desired_role = ROLE_STATE_PRIMARY_A
                desired_reason = "side_a_affinity_is_dominant"
            elif (
                evidence.times_seen_total >= MIN_CODE_PROMOTION_OBSERVATIONS
                and (-side_margin) >= SIDE_AFFINITY_MARGIN
                and not evidence.side_affinity_a
                and evidence.side_affinity_b >= SIDE_AFFINITY_MIN_SUPPORT
            ):
                desired_role = ROLE_STATE_PRIMARY_B
                desired_reason = "side_b_affinity_is_dominant"
            elif (
                evidence.times_seen_total >= MIN_CODE_PROMOTION_OBSERVATIONS
                and evidence.reliability_ratio >= ROLE_PROMOTION_RELIABLE_RATIO
                and quality_score >= MIN_SECONDARY_QUALITY_SCORE
            ):
                desired_role = ROLE_ASSOCIATED_RELIABLE
                desired_reason = "reliably_seen_in_recent_window"
            elif (
                evidence.times_seen_recent >= ROLE_GROWTH_MIN_RECENT
                and evidence.reliability_ratio >= ROLE_PRUNE_RATIO
            ):
                desired_role = ROLE_ASSOCIATED_UNRELIABLE
                desired_reason = "still_present_but_not_yet_stable"
            elif (
                evidence.times_seen_total >= MIN_CODE_PROMOTION_OBSERVATIONS
                and evidence.reliability_ratio < ROLE_PRUNE_RATIO
                and quality_score < MIN_SECONDARY_QUALITY_SCORE
                and not evidence.pinned
            ):
                desired_role = ROLE_PRUNED
                desired_reason = "rare_low_quality_code_pruned"
            else:
                desired_role = ROLE_CANDIDATE_EMERGING
                desired_reason = "emerging_code_still_building_evidence"

            if (
                previous_role == ROLE_ANCHOR_PRIMARY
                and desired_role != ROLE_ANCHOR_PRIMARY
                and best_anchor_code
                and best_anchor_code != code
                and evidence.reliability_ratio >= ROLE_DEMOTION_TRIGGER_RATIO
                and not self._code_blocks_auto_trigger(model, code)
            ):
                desired_role = ROLE_ASSOCIATED_RELIABLE
                desired_reason = "anchor_demoted_but_still_reliable"

            if (
                self._code_blocks_auto_trigger(model, code)
                and desired_role == ROLE_ANCHOR_PRIMARY
            ):
                desired_role = ROLE_ASSOCIATED_RELIABLE
                desired_reason = "anomaly_non_triggering_guardrail"
            if previous_role != desired_role:
                evidence.last_role_change_ts = ts
                if previous_role == ROLE_ANCHOR_PRIMARY and desired_role != ROLE_ANCHOR_PRIMARY:
                    evidence.demotion_reason = desired_reason
                else:
                    evidence.promotion_reason = desired_reason
            else:
                if desired_role == ROLE_ANCHOR_PRIMARY:
                    if evidence.promotion_reason != desired_reason:
                        evidence.promotion_reason = desired_reason
                elif desired_role == ROLE_PRUNED:
                    if evidence.demotion_reason != desired_reason:
                        evidence.demotion_reason = desired_reason
                else:
                    if evidence.promotion_reason != desired_reason:
                        evidence.promotion_reason = desired_reason

            if previous_role != desired_role:
                evidence.role = desired_role

        self._derive_ownership_from_code_roles(model, ts)

    def _derive_ownership_from_code_roles(
        self,
        model: SensorModel,
        ts: float,
    ) -> None:
        """Derive runtime ownership and trigger authority from code roles."""

        self._seed_code_evidence_from_ownership(model, ts)
        trigger_blocked_codes = self._anomaly_trigger_blocked_codes(model)
        primary_codes = {
            code
            for code, evidence in model.code_evidence.items()
            if evidence.role in {
                ROLE_ANCHOR_PRIMARY,
                ROLE_STATE_PRIMARY_A,
                ROLE_STATE_PRIMARY_B,
            }
        }
        secondary_codes = {
            code
            for code, evidence in model.code_evidence.items()
            if evidence.role in {
                ROLE_ASSOCIATED_RELIABLE,
                ROLE_ASSOCIATED_UNRELIABLE,
            }
        }
        trigger_capable_codes = {
            code
            for code, evidence in model.code_evidence.items()
            if code not in trigger_blocked_codes
            and (
                evidence.role == ROLE_ANCHOR_PRIMARY
                or (
                    self._is_door_candidate_model(model)
                    and evidence.role in {ROLE_STATE_PRIMARY_A, ROLE_STATE_PRIMARY_B}
                )
            )
        }
        trigger_capable_codes.update(
            code
            for code in self._door_seed_trigger_codes(model)
            if code not in trigger_blocked_codes
        )

        if not primary_codes:
            primary_codes = set(model.primary_codes) or set(model.trigger_capable_codes)
        if not secondary_codes:
            secondary_codes = set(model.secondary_codes)
        if not trigger_capable_codes:
            fallback_pool = primary_codes or set(model.primary_codes) or set(model.trigger_capable_codes)
            fallback_pool = {
                code for code in fallback_pool if code not in trigger_blocked_codes
            }
            if fallback_pool:
                trigger_capable_codes = {
                    max(
                        fallback_pool,
                        key=lambda code: (
                            self._code_quality_score(code),
                            model.code_evidence.get(code, CodeEvidence(code)).reliability_ratio,
                        ),
                    )
                }

        secondary_codes -= primary_codes
        model.primary_codes = set(_ordered_unique(primary_codes))
        model.secondary_codes = set(_ordered_unique(secondary_codes))
        model.trigger_capable_codes = set(_ordered_unique(trigger_capable_codes)) & (
            model.primary_codes | model.secondary_codes
        ) - trigger_blocked_codes

    def _match_bucket(
        self,
        state_model: StateModel,
        activation_set: set[str],
    ) -> str | None:
        """Resolve an activation to bucket A/B, or None when the side is unclear.

        The codes paired as door sides decide first. Learned codes decide only
        when no paired side code arrived, and only if they all name one side.
        """

        for codes_a, codes_b in (
            (state_model.seed_bucket_a_codes, state_model.seed_bucket_b_codes),
            (state_model.bucket_a_codes, state_model.bucket_b_codes),
        ):
            hit_a = bool(activation_set & codes_a)
            hit_b = bool(activation_set & codes_b)
            if hit_a or hit_b:
                if hit_a and hit_b:
                    return None
                return BUCKET_A if hit_a else BUCKET_B
        return None

    def _preferred_bucket_growth(
        self,
        state_model: StateModel,
        activation_set: set[str],
    ) -> str | None:
        """Choose a likely bucket when recurrence is strong but matching is weak."""

        similarity_a = self._bucket_similarity(
            state_model.bucket_a_codes,
            activation_set,
        )
        similarity_b = self._bucket_similarity(
            state_model.bucket_b_codes,
            activation_set,
        )
        if similarity_a > similarity_b and similarity_a >= 0.34:
            return BUCKET_A
        if similarity_b > similarity_a and similarity_b >= 0.34:
            return BUCKET_B
        return None

    def _bucket_similarity(
        self,
        bucket_codes: set[str],
        activation_set: set[str],
    ) -> float:
        """Return Jaccard overlap between bucket codes and activation codes."""

        if not bucket_codes or not activation_set:
            return 0.0
        intersection = len(bucket_codes & activation_set)
        union = len(bucket_codes | activation_set)
        return intersection / max(1, union)

    def _assign_bucket(
        self,
        state_model: StateModel,
        bucket: str,
        codes: set[str],
    ) -> None:
        """Start an empty bucket from the strongest codes of one activation.

        Support growth happens on later observations, so associated extras do
        not become full members after a single activation. A stray sighting on
        the other side, from before this side existed, is forgotten.
        """

        other_bucket = BUCKET_B if bucket == BUCKET_A else BUCKET_A
        other_support = state_model.bucket_support[other_bucket]
        target = (
            state_model.bucket_a_codes
            if bucket == BUCKET_A
            else state_model.bucket_b_codes
        )
        target.update(codes)
        for code in codes:
            if other_support.get(code, 0) < MIN_BUCKET_ASSIGNMENT_SUPPORT:
                other_support.pop(code, None)

    def _grow_bucket(
        self,
        state_model: StateModel,
        bucket: str,
        activation_set: set[str],
    ) -> None:
        """Accumulate support for codes that may belong to a state bucket."""

        other_bucket = BUCKET_B if bucket == BUCKET_A else BUCKET_A
        target_codes, other_codes, own_seeds = (
            (
                state_model.bucket_a_codes,
                state_model.bucket_b_codes,
                state_model.seed_bucket_a_codes,
            )
            if bucket == BUCKET_A
            else (
                state_model.bucket_b_codes,
                state_model.bucket_a_codes,
                state_model.seed_bucket_b_codes,
            )
        )
        support = state_model.bucket_support[bucket]
        other_support = state_model.bucket_support[other_bucket]

        for code in activation_set:
            support[code] = support.get(code, 0) + 1
            if code in own_seeds or self._bucket_membership_ready(
                support[code],
                other_support.get(code, 0),
            ):
                target_codes.add(code)
                other_codes.discard(code)
        state_model.settle_bucket_codes()

    def _bucket_membership_ready(
        self,
        target_support: int,
        other_support: int,
    ) -> bool:
        """Return True when support is strong enough to add a code to a bucket.

        A code seen on both sides never qualifies, however often it repeats.
        """

        if other_support > 0:
            return False
        if target_support < MIN_BUCKET_ASSIGNMENT_SUPPORT:
            return False
        return target_support >= MIN_BUCKET_SUPPORT_MARGIN

    def _bucket_candidate_reason(
        self,
        target_support: int,
        other_support: int,
    ) -> str | None:
        """Explain why a code is not ready for bucket membership yet."""

        if other_support > 0:
            return "support_split_across_buckets"
        if target_support < MIN_BUCKET_ASSIGNMENT_SUPPORT:
            return "support_below_minimum"
        if target_support < MIN_BUCKET_SUPPORT_MARGIN:
            return "needs_clearer_bucket_margin"
        return None

    def _pending_bucket_candidates(self, state_model: StateModel) -> list[dict[str, Any]]:
        """Project bucket-learning candidates for diagnostics."""

        candidates: list[dict[str, Any]] = []
        all_codes = (
            set(state_model.bucket_a_codes)
            | set(state_model.bucket_b_codes)
            | set(state_model.seed_bucket_a_codes)
            | set(state_model.seed_bucket_b_codes)
            | set(state_model.bucket_support.get(BUCKET_A, {}))
            | set(state_model.bucket_support.get(BUCKET_B, {}))
        )
        for code in sorted(all_codes):
            support_a = int(state_model.bucket_support.get(BUCKET_A, {}).get(code, 0))
            support_b = int(state_model.bucket_support.get(BUCKET_B, {}).get(code, 0))
            member_of = (
                BUCKET_A
                if code in state_model.bucket_a_codes and code not in state_model.bucket_b_codes
                else (
                    BUCKET_B
                    if code in state_model.bucket_b_codes and code not in state_model.bucket_a_codes
                    else None
                )
            )
            promotable_to = None
            pending_reason = None
            if member_of is None:
                if self._bucket_membership_ready(support_a, support_b):
                    promotable_to = BUCKET_A
                elif self._bucket_membership_ready(support_b, support_a):
                    promotable_to = BUCKET_B
                elif support_a > support_b:
                    pending_reason = self._bucket_candidate_reason(support_a, support_b)
                elif support_b > support_a:
                    pending_reason = self._bucket_candidate_reason(support_b, support_a)
                elif support_a or support_b:
                    pending_reason = "support_split_across_buckets"

            if member_of == BUCKET_A:
                leaning = "member_a"
            elif member_of == BUCKET_B:
                leaning = "member_b"
            elif promotable_to == BUCKET_A or support_a > support_b:
                leaning = "leaning_a"
            elif promotable_to == BUCKET_B or support_b > support_a:
                leaning = "leaning_b"
            else:
                leaning = "unresolved"

            candidates.append(
                {
                    "code": code,
                    "support_a": support_a,
                    "support_b": support_b,
                    "member_of": member_of,
                    "leaning": leaning,
                    "promotable_to": promotable_to,
                    "pending_reason": pending_reason,
                }
            )
        return candidates


