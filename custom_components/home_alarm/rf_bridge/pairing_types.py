from __future__ import annotations

from collections import deque
from collections.abc import Iterable
from dataclasses import dataclass, field
from typing import Any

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


@dataclass
class DecisionTrace:
    outcome: str
    reason: str
    input_summary: dict[str, Any] = field(default_factory=dict)
    selected_codes: list[str] = field(default_factory=list)
    rejected_codes: list[str] = field(default_factory=list)
    thresholds_used: dict[str, Any] = field(default_factory=dict)
    confidence: float | None = None
    severity: str = DecisionSeverity.INFO
    operator_message: str | None = None

    def serialize(self) -> dict[str, Any]:
        """Convert one decision trace into diagnostics-safe primitive data."""

        return {
            "outcome": self.outcome,
            "reason": self.reason,
            "input_summary": dict(self.input_summary),
            "selected_codes": list(self.selected_codes),
            "rejected_codes": list(self.rejected_codes),
            "thresholds_used": dict(self.thresholds_used),
            "confidence": self.confidence,
            "severity": self.severity,
            "operator_message": self.operator_message,
        }


@dataclass
class PairingDecision(DecisionTrace):
    pass


@dataclass
class OwnershipDecision(DecisionTrace):
    pass


@dataclass
class RecognitionDecision(DecisionTrace):
    pass


@dataclass
class ActivationDecision(DecisionTrace):
    pass


@dataclass
class RecognitionEvaluation:
    sensor_id: str
    outcome: str
    reason: str
    owned_codes_seen: list[str] = field(default_factory=list)
    owned_codes: list[str] = field(default_factory=list)
    trigger_capable_codes: list[str] = field(default_factory=list)
    recognized_trigger_codes: list[str] = field(default_factory=list)
    activation_codes: list[str] = field(default_factory=list)
    rejected_codes: list[str] = field(default_factory=list)
    representative_variant: str | None = None
    context: dict[str, Any] = field(default_factory=dict)
    recognition_mode: str = "normal"
    confidence: float | None = None
    severity: str = DecisionSeverity.INFO
    operator_message: str | None = None
    learning_updated: bool = False
    # Semantic state per ingested activation, in burst order. A split mixed
    # door burst yields one entry per side; None means not classifiable.
    activation_states: list[str | None] = field(default_factory=list)

    @property
    def matched_owned_codes(self) -> bool:
        """Report whether this evaluation saw any code owned by the sensor."""

        return bool(self.owned_codes_seen)

    @property
    def should_emit_sensor_event(self) -> bool:
        """Return True only for accepted activations with a non-empty slice."""

        return self.outcome == "accepted" and bool(self.activation_codes)

    def serialize(self) -> dict[str, Any]:
        """Convert the recognition handoff into API/diagnostics-safe data."""

        return {
            "sensor_id": self.sensor_id,
            "outcome": self.outcome,
            "reason": self.reason,
            "owned_codes_seen": list(self.owned_codes_seen),
            "owned_codes": list(self.owned_codes),
            "trigger_capable_codes": list(self.trigger_capable_codes),
            "recognized_trigger_codes": list(self.recognized_trigger_codes),
            "activation_codes": list(self.activation_codes),
            "rejected_codes": list(self.rejected_codes),
            "representative_variant": self.representative_variant,
            "context": dict(self.context),
            "recognition_mode": self.recognition_mode,
            "confidence": self.confidence,
            "severity": self.severity,
            "operator_message": self.operator_message,
            "learning_updated": self.learning_updated,
            "activation_states": list(self.activation_states),
        }


@dataclass
class StateLearningDecision(DecisionTrace):
    pass


@dataclass
class ModelLifecycleDecision(DecisionTrace):
    preserved_fields: list[str] = field(default_factory=list)
    cleared_fields: list[str] = field(default_factory=list)

    def serialize(self) -> dict[str, Any]:
        """Serialize lifecycle details, including preserved and cleared fields."""

        data = super().serialize()
        data["preserved_fields"] = list(self.preserved_fields)
        data["cleared_fields"] = list(self.cleared_fields)
        return data


def _ordered_unique(codes: Iterable[str]) -> list[str]:
    """Return codes without duplicates while preserving order."""

    seen: set[str] = set()
    ordered: list[str] = []
    for code in codes:
        if not isinstance(code, str) or not code.strip() or code in seen:
            continue
        seen.add(code)
        ordered.append(code)
    return ordered


def _pattern_key(codes: Iterable[str]) -> str:
    """Return a normalized activation pattern key."""

    return "|".join(sorted(set(_ordered_unique(codes))))


def _as_sorted_list(values: Iterable[str]) -> list[str]:
    """Serialize a code set deterministically."""

    return sorted({value for value in values if isinstance(value, str) and value})


def _effective_type(user_type: str | None, inferred_type: str) -> str:
    """User override always wins over inferred behavior.

    Remotes never trigger the alarm, so only the user may make a sensor one.
    An inferred remote stays a suggestion and the sensor keeps triggering.
    """

    if not user_type or user_type == SENSOR_TYPE_UNKNOWN:
        return SENSOR_TYPE_UNKNOWN if inferred_type == SENSOR_TYPE_REMOTE else inferred_type
    return user_type


def _stored_bool(value: Any, default: bool = False) -> bool:
    """Return only canonical persisted booleans, never general truthiness."""

    return value if isinstance(value, bool) else default


@dataclass
class PairingCaptureBurst:
    ts: float
    codes: list[str]
    device: str | None = None
    source_ts: float | None = None
    source_index: int = 0
    subcapture_index: int = 0
    source_payload_count: int = 0
    dominant_codes: list[str] = field(default_factory=list)
    decomposed_from_burst: bool = False
    boundary_reason: str | None = None


@dataclass
class PairingCluster:
    start_ts: float
    end_ts: float
    codes: list[str]
    code_counts: dict[str, int]
    distinct_codes: set[str]
    duration_ms: float
    source_indices: list[int] = field(default_factory=list)
    subcapture_indices: list[int] = field(default_factory=list)
    decomposed_from_burst: bool = False


@dataclass
class PairingResult:
    status: str
    reason: str
    primary_codes: list[str]
    secondary_codes: list[str]
    background_codes: list[str]
    trigger_capable_codes: list[str]
    stats: dict[str, int | float | str]
    duplicate_owner_id: str | None
    pairing_profile: dict[str, Any]
    # Non-triggering codes another sensor also owns: [{code, sensor_ids}].
    # Saving is allowed; the review warns and the code can never trigger here.
    shared_codes: list[dict[str, Any]] = field(default_factory=list)


@dataclass
class PairingEpisode:
    start_ts: float
    end_ts: float
    clusters: list[PairingCluster]
    ordered_codes: list[str]
    distinct_codes: set[str]
    meaningful_codes: set[str]
    weak_codes: set[str]
    episode_signature: str
    episode_quality_score: float


@dataclass
class CandidateFamily:
    family_id: str
    episodes: list[PairingEpisode]
    episode_count: int
    meaningful_union: set[str]
    weak_union: set[str]
    dominant_signature: str
    signature_variant_count: int
    coherence_score: float
    family_kind_hint: str


@dataclass
class AlternationAnalysis:
    has_two_sides: bool
    side_a_codes: set[str]
    side_b_codes: set[str]
    alternating_episode_count: int
    alternation_ratio: float
    alternation_sequence: list[str]
    reason: str
    labeled_episode_count: int = 0
    labeled_coverage: float = 0.0
    side_a_support: int = 0
    side_b_support: int = 0
    episode_labels: list[str | None] = field(default_factory=list)
    compressed_alternation_sequence: list[str] = field(default_factory=list)
    side_repeat_count: int = 0


@dataclass
class AuxiliaryAssociationCandidate:
    code: str
    same_episode_hits: int
    near_episode_hits: int
    same_burst_hits: int
    independent_episode_hits: int
    winner_episode_coverage: float
    loser_family_hits: int
    loser_family_ratio: float
    companion_rate: float
    independent_rate: float
    quality_score: float
    low_information: bool
    shape_match_score: float
    classification: str
    reason: str

    def serialize(self) -> dict[str, Any]:
        """Serialize one auxiliary-code candidate for pairing diagnostics."""

        return {
            "code": self.code,
            "same_episode_hits": self.same_episode_hits,
            "near_episode_hits": self.near_episode_hits,
            "same_burst_hits": self.same_burst_hits,
            "independent_episode_hits": self.independent_episode_hits,
            "winner_episode_coverage": round(self.winner_episode_coverage, 3),
            "loser_family_hits": self.loser_family_hits,
            "loser_family_ratio": round(self.loser_family_ratio, 3),
            "companion_rate": round(self.companion_rate, 3),
            "independent_rate": round(self.independent_rate, 3),
            "quality_score": round(self.quality_score, 3),
            "low_information": self.low_information,
            "shape_match_score": round(self.shape_match_score, 3),
            "classification": self.classification,
            "reason": self.reason,
        }


@dataclass
class CodeEvidence:
    code: str
    times_seen_total: int = 0
    times_seen_recent: int = 0
    last_seen_ts: float | None = None
    first_seen_ts: float | None = None
    side_affinity_a: int = 0
    side_affinity_b: int = 0
    trigger_affinity: int = 0
    reliability_ratio: float = 0.0
    confidence_score: float = 0.0
    role: str = ROLE_CANDIDATE_EMERGING
    promotion_reason: str | None = None
    demotion_reason: str | None = None
    last_role_change_ts: float | None = None
    pinned: bool = False

    def serialize(self) -> dict[str, Any]:
        """Persist per-code runtime evidence and role classification."""

        return {
            "code": self.code,
            "times_seen_total": self.times_seen_total,
            "times_seen_recent": self.times_seen_recent,
            "last_seen_ts": self.last_seen_ts,
            "first_seen_ts": self.first_seen_ts,
            "side_affinity_a": self.side_affinity_a,
            "side_affinity_b": self.side_affinity_b,
            "trigger_affinity": self.trigger_affinity,
            "reliability_ratio": self.reliability_ratio,
            "confidence_score": self.confidence_score,
            "role": self.role,
            "promotion_reason": self.promotion_reason,
            "demotion_reason": self.demotion_reason,
            "last_role_change_ts": self.last_role_change_ts,
            "pinned": self.pinned,
        }

    @classmethod
    def restore(cls, code: str, data: dict[str, Any] | None) -> "CodeEvidence":
        """Restore one code evidence record from storage, tolerating old data."""

        evidence = cls(code=code)
        if not isinstance(data, dict):
            return evidence

        for field_name in (
            "times_seen_total",
            "times_seen_recent",
            "side_affinity_a",
            "side_affinity_b",
            "trigger_affinity",
        ):
            value = data.get(field_name)
            if isinstance(value, int):
                setattr(evidence, field_name, value)

        for field_name in (
            "last_seen_ts",
            "first_seen_ts",
            "reliability_ratio",
            "confidence_score",
            "last_role_change_ts",
        ):
            value = data.get(field_name)
            if isinstance(value, (int, float)):
                setattr(evidence, field_name, float(value))

        role = data.get("role")
        if role in {
            ROLE_ANCHOR_PRIMARY,
            ROLE_STATE_PRIMARY_A,
            ROLE_STATE_PRIMARY_B,
            ROLE_ASSOCIATED_RELIABLE,
            ROLE_ASSOCIATED_UNRELIABLE,
            ROLE_CANDIDATE_EMERGING,
            ROLE_PRUNED,
        }:
            evidence.role = role

        promotion_reason = data.get("promotion_reason")
        if isinstance(promotion_reason, str):
            evidence.promotion_reason = promotion_reason
        demotion_reason = data.get("demotion_reason")
        if isinstance(demotion_reason, str):
            evidence.demotion_reason = demotion_reason
        evidence.pinned = _stored_bool(data.get("pinned"))
        return evidence


@dataclass
class BehaviorEvidence:
    activations_seen: int = 0
    clusters_seen: int = 0
    single_code_clusters: int = 0
    multi_code_clusters: int = 0
    distinct_owned_codes_seen: int = 0
    state_bucket_a_hits: int = 0
    state_bucket_b_hits: int = 0
    state_transitions_ab: int = 0
    state_transitions_ba: int = 0
    same_bucket_repeats: int = 0
    long_idle_resolutions_a: int = 0
    long_idle_resolutions_b: int = 0
    unclassified_clusters: int = 0
    remote_like_action_count: int = 0
    pir_like_trigger_count: int = 0
    door_like_cycle_count: int = 0

    def serialize(self) -> dict[str, int]:
        """Persist aggregate behavior counters used by type/state inference."""

        return {
            "activations_seen": self.activations_seen,
            "clusters_seen": self.clusters_seen,
            "single_code_clusters": self.single_code_clusters,
            "multi_code_clusters": self.multi_code_clusters,
            "distinct_owned_codes_seen": self.distinct_owned_codes_seen,
            "state_bucket_a_hits": self.state_bucket_a_hits,
            "state_bucket_b_hits": self.state_bucket_b_hits,
            "state_transitions_ab": self.state_transitions_ab,
            "state_transitions_ba": self.state_transitions_ba,
            "same_bucket_repeats": self.same_bucket_repeats,
            "long_idle_resolutions_a": self.long_idle_resolutions_a,
            "long_idle_resolutions_b": self.long_idle_resolutions_b,
            "unclassified_clusters": self.unclassified_clusters,
            "remote_like_action_count": self.remote_like_action_count,
            "pir_like_trigger_count": self.pir_like_trigger_count,
            "door_like_cycle_count": self.door_like_cycle_count,
        }

    @classmethod
    def restore(cls, data: dict[str, Any] | None) -> "BehaviorEvidence":
        """Restore behavior counters while ignoring unknown persisted fields."""

        if not isinstance(data, dict):
            return cls()

        evidence = cls()
        for field_name in evidence.serialize():
            value = data.get(field_name)
            if isinstance(value, int):
                setattr(evidence, field_name, value)
        return evidence


@dataclass
class AnomalyCandidate:
    code: str
    times_seen: int = 0
    sessions_seen: int = 0
    co_occurs_with_primary: int = 0
    co_occurs_with_secondary: int = 0
    appears_before_primary: int = 0
    appears_after_primary: int = 0
    first_seen_ts: float | None = None
    last_seen_ts: float | None = None
    last_session_ts: float | None = None
    kind_guess: str = ANOMALY_ASSOCIATED_UNKNOWN
    owner_conflict: bool = False
    associated: bool = False
    associated_kind: str = NON_TRIGGERING_KIND_UNKNOWN_SECONDARY
    associated_at_ts: float | None = None
    dismissed: bool = False
    dismissed_at_ts: float | None = None
    dismissed_reason: str | None = None
    dismissed_times_seen: int = 0
    dismissed_sessions_seen: int = 0

    def serialize(self) -> dict[str, Any]:
        """Persist evidence for an unknown code seen near owned activations."""

        return {
            "code": self.code,
            "times_seen": self.times_seen,
            "sessions_seen": self.sessions_seen,
            "co_occurs_with_primary": self.co_occurs_with_primary,
            "co_occurs_with_secondary": self.co_occurs_with_secondary,
            "appears_before_primary": self.appears_before_primary,
            "appears_after_primary": self.appears_after_primary,
            "first_seen_ts": self.first_seen_ts,
            "last_seen_ts": self.last_seen_ts,
            "last_session_ts": self.last_session_ts,
            "kind_guess": self.kind_guess,
            "owner_conflict": self.owner_conflict,
            "associated": self.associated,
            "associated_kind": self.associated_kind,
            "associated_at_ts": self.associated_at_ts,
            "dismissed": self.dismissed,
            "dismissed_at_ts": self.dismissed_at_ts,
            "dismissed_reason": self.dismissed_reason,
            "dismissed_times_seen": self.dismissed_times_seen,
            "dismissed_sessions_seen": self.dismissed_sessions_seen,
        }

    @classmethod
    def restore(cls, code: str, data: dict[str, Any] | None) -> "AnomalyCandidate":
        """Restore one anomaly candidate without trusting malformed fields."""

        candidate = cls(code=code)
        if not isinstance(data, dict):
            return candidate

        for field_name in (
            "times_seen",
            "sessions_seen",
            "co_occurs_with_primary",
            "co_occurs_with_secondary",
            "appears_before_primary",
            "appears_after_primary",
        ):
            value = data.get(field_name)
            if isinstance(value, int):
                setattr(candidate, field_name, value)

        for field_name in (
            "first_seen_ts",
            "last_seen_ts",
            "last_session_ts",
            "associated_at_ts",
            "dismissed_at_ts",
        ):
            value = data.get(field_name)
            if isinstance(value, (int, float)):
                setattr(candidate, field_name, float(value))

        kind_guess = data.get("kind_guess")
        if kind_guess in (
            ANOMALY_BATTERY_SUSPECT,
            ANOMALY_TAMPER_SUSPECT,
            ANOMALY_ASSOCIATED_UNKNOWN,
        ):
            candidate.kind_guess = kind_guess

        candidate.owner_conflict = _stored_bool(data.get("owner_conflict"))
        candidate.associated = _stored_bool(data.get("associated"))
        candidate.associated_kind = normalize_non_triggering_kind(
            data.get("associated_kind")
        )
        candidate.dismissed = _stored_bool(data.get("dismissed"))
        dismissed_reason = data.get("dismissed_reason")
        if isinstance(dismissed_reason, str) and dismissed_reason.strip():
            candidate.dismissed_reason = dismissed_reason
        for field_name in ("dismissed_times_seen", "dismissed_sessions_seen"):
            value = data.get(field_name)
            if isinstance(value, int):
                setattr(candidate, field_name, value)
        return candidate


@dataclass
class StateModel:
    kind: str = STATE_KIND_UNRESOLVED
    bucket_a_codes: set[str] = field(default_factory=set)
    bucket_b_codes: set[str] = field(default_factory=set)
    seed_bucket_a_codes: set[str] = field(default_factory=set)
    seed_bucket_b_codes: set[str] = field(default_factory=set)
    semantic_mapping: dict[str, str | None] = field(
        default_factory=lambda: {BUCKET_A: None, BUCKET_B: None}
    )
    semantic_mapping_source: str | None = None
    last_bucket: str | None = None
    last_semantic_state: str | None = None
    transition_counts: dict[str, int] = field(
        default_factory=lambda: {
            "A_to_B": 0,
            "B_to_A": 0,
            "A_to_A": 0,
            "B_to_B": 0,
        }
    )
    bucket_assignment_locked: bool = False
    semantic_mapping_locked: bool = False
    bucket_support: dict[str, dict[str, int]] = field(
        default_factory=lambda: {BUCKET_A: {}, BUCKET_B: {}}
    )

    def settle_bucket_codes(self) -> None:
        """Keep each paired seed on its own side and drop codes seen on both.

        A companion code that arrives with both open and closed bursts proves
        nothing about the side, so it must never decide the state.
        """

        sides = (
            (self.bucket_a_codes, self.seed_bucket_a_codes, self.seed_bucket_b_codes),
            (self.bucket_b_codes, self.seed_bucket_b_codes, self.seed_bucket_a_codes),
        )
        learned = self.bucket_a_codes | self.bucket_b_codes
        shared = (self.bucket_a_codes & self.bucket_b_codes) | {
            code
            for code, count in self.bucket_support[BUCKET_A].items()
            if count > 0 and self.bucket_support[BUCKET_B].get(code, 0) > 0
        }
        for codes, own_seeds, other_seeds in sides:
            codes -= shared | other_seeds
            codes |= learned & own_seeds - other_seeds

    def serialize(self) -> dict[str, Any]:
        """Persist learned state buckets and semantic open/closed mapping."""

        return {
            "kind": self.kind,
            "bucket_a_codes": _as_sorted_list(self.bucket_a_codes),
            "bucket_b_codes": _as_sorted_list(self.bucket_b_codes),
            "seed_bucket_a_codes": _as_sorted_list(self.seed_bucket_a_codes),
            "seed_bucket_b_codes": _as_sorted_list(self.seed_bucket_b_codes),
            "semantic_mapping": {
                BUCKET_A: self.semantic_mapping.get(BUCKET_A),
                BUCKET_B: self.semantic_mapping.get(BUCKET_B),
            },
            "semantic_mapping_source": self.semantic_mapping_source,
            "last_bucket": self.last_bucket,
            "last_semantic_state": self.last_semantic_state,
            "transition_counts": dict(self.transition_counts),
            "bucket_assignment_locked": self.bucket_assignment_locked,
            "semantic_mapping_locked": self.semantic_mapping_locked,
            "bucket_support": {
                BUCKET_A: dict(self.bucket_support.get(BUCKET_A, {})),
                BUCKET_B: dict(self.bucket_support.get(BUCKET_B, {})),
            },
        }

    @classmethod
    def restore(cls, data: dict[str, Any] | None) -> "StateModel":
        """Restore state-learning data from storage with additive defaults."""

        state = cls()
        if not isinstance(data, dict):
            return state

        kind = data.get("kind")
        if kind in (
            STATE_KIND_STATELESS,
            STATE_KIND_TWO_STATE,
            STATE_KIND_MULTI_ACTION,
            STATE_KIND_UNRESOLVED,
        ):
            state.kind = kind

        state.bucket_a_codes = set(_ordered_unique(data.get("bucket_a_codes", [])))
        state.bucket_b_codes = set(_ordered_unique(data.get("bucket_b_codes", [])))
        state.seed_bucket_a_codes = set(
            _ordered_unique(data.get("seed_bucket_a_codes", []))
        )
        state.seed_bucket_b_codes = set(
            _ordered_unique(data.get("seed_bucket_b_codes", []))
        )

        semantic_mapping = data.get("semantic_mapping")
        if isinstance(semantic_mapping, dict):
            state.semantic_mapping[BUCKET_A] = semantic_mapping.get(BUCKET_A)
            state.semantic_mapping[BUCKET_B] = semantic_mapping.get(BUCKET_B)

        semantic_mapping_source = data.get("semantic_mapping_source")
        if semantic_mapping_source in (
            SEMANTIC_MAPPING_SOURCE_AUTO,
            SEMANTIC_MAPPING_SOURCE_MANUAL,
        ):
            state.semantic_mapping_source = semantic_mapping_source

        last_bucket = data.get("last_bucket")
        if last_bucket in (BUCKET_A, BUCKET_B):
            state.last_bucket = last_bucket

        last_state = data.get("last_semantic_state")
        if isinstance(last_state, str) or last_state is None:
            state.last_semantic_state = last_state

        transition_counts = data.get("transition_counts")
        if isinstance(transition_counts, dict):
            for key in state.transition_counts:
                value = transition_counts.get(key)
                if isinstance(value, int):
                    state.transition_counts[key] = value

        state.bucket_assignment_locked = _stored_bool(
            data.get("bucket_assignment_locked")
        )
        state.semantic_mapping_locked = _stored_bool(
            data.get("semantic_mapping_locked")
        )

        # A hand-edited or corrupted mapping (unknown values, or both buckets
        # on the same side) would make every activation report one state.
        # Drop it so the mapping is relearned instead of trusted.
        mapped = (state.semantic_mapping[BUCKET_A], state.semantic_mapping[BUCKET_B])
        if mapped != (None, None) and set(mapped) != {SENSOR_STATE_OPEN, SENSOR_STATE_CLOSED}:
            state.semantic_mapping = {BUCKET_A: None, BUCKET_B: None}
            state.semantic_mapping_locked = False
            state.semantic_mapping_source = None
            state.last_semantic_state = None

        bucket_support = data.get("bucket_support")
        if isinstance(bucket_support, dict):
            for bucket in (BUCKET_A, BUCKET_B):
                support = bucket_support.get(bucket)
                if isinstance(support, dict):
                    state.bucket_support[bucket] = {
                        code: int(count)
                        for code, count in support.items()
                        if isinstance(code, str) and isinstance(count, int)
                    }

        # Models saved before shared codes were ruled out may hold a paired
        # code, or a code seen on both sides, in the wrong bucket.
        state.settle_bucket_codes()
        return state


@dataclass
class SensorModel:
    primary_codes: set[str]
    secondary_codes: set[str]
    background_baseline: set[str]
    trigger_capable_codes: set[str] = field(default_factory=set)
    user_type: str | None = None
    inferred_type: str = SENSOR_TYPE_UNKNOWN
    effective_type: str = SENSOR_TYPE_UNKNOWN
    behavior_evidence: BehaviorEvidence = field(default_factory=BehaviorEvidence)
    state_model: StateModel = field(default_factory=StateModel)
    anomaly_candidates: dict[str, AnomalyCandidate] = field(default_factory=dict)
    associated_codes: dict[str, dict[str, Any]] = field(default_factory=dict)
    dismissed_anomalies: dict[str, dict[str, Any]] = field(default_factory=dict)
    last_activation_ts: float | None = None
    last_cluster_codes: set[str] | None = None
    observed_owned_codes: set[str] = field(default_factory=set)
    pattern_counts: dict[str, int] = field(default_factory=dict)
    code_evidence: dict[str, CodeEvidence] = field(default_factory=dict)
    recent_detection_window: deque[dict[str, Any]] = field(
        default_factory=lambda: deque(maxlen=CODE_RELIABILITY_WINDOW)
    )
    anomaly_activation_window: deque[dict[str, Any]] = field(
        default_factory=lambda: deque(maxlen=ANOMALY_ACTIVATION_WINDOW)
    )
    last_activation_context: dict[str, Any] | None = None
    recognition_mode: str = "normal"
    total_recognition_attempts: int = 0
    recognized_bursts_seen: int = 0
    suppressed_bursts_seen: int = 0
    last_suppressed_codes: list[str] = field(default_factory=list)
    last_suppressed_ts: float | None = None
    last_suppressed_reason: str | None = None
    last_suppressed_best_candidate: str | None = None
    last_suppressed_best_score: float | None = None
    suppression_history: list[dict[str, Any]] = field(default_factory=list)
    slice_empty_after_gate_count: int = 0
    last_slice_empty_ts: float | None = None
    last_slice_empty_reason: str | None = None
    last_slice_empty_details: dict[str, Any] | None = None
    slice_empty_history: list[dict[str, Any]] = field(default_factory=list)
    mixed_door_burst_count: int = 0
    last_mixed_door_burst: dict[str, Any] | None = None
    last_ownership_decision: OwnershipDecision | None = None
    last_recognition_decision: RecognitionDecision | None = None
    last_activation_decision: ActivationDecision | None = None
    last_state_learning_decision: StateLearningDecision | None = None
    last_model_lifecycle_action: dict[str, Any] | None = None
    # Runtime only: recognized activations since the confirmed battery code
    # was last transmitted. A restart just delays clearing low battery.
    activations_without_battery_code: int = 0

    def serialize(self) -> dict[str, Any]:
        """Persist the complete sensor model used for recognition and learning."""

        return {
            "model_version": MODEL_VERSION,
            "primary_codes": _as_sorted_list(self.primary_codes),
            "secondary_codes": _as_sorted_list(self.secondary_codes),
            "background_baseline": _as_sorted_list(self.background_baseline),
            "trigger_capable_codes": _as_sorted_list(self.trigger_capable_codes),
            "user_type": self.user_type,
            "inferred_type": self.inferred_type,
            "effective_type": self.effective_type,
            "behavior_evidence": self.behavior_evidence.serialize(),
            "state_model": self.state_model.serialize(),
            "anomaly_candidates": {
                code: candidate.serialize()
                for code, candidate in self.anomaly_candidates.items()
            },
            "associated_codes": {
                code: dict(metadata)
                for code, metadata in self.associated_codes.items()
            },
            "dismissed_anomalies": {
                code: dict(metadata)
                for code, metadata in self.dismissed_anomalies.items()
            },
            "last_activation_ts": self.last_activation_ts,
            "last_cluster_codes": _as_sorted_list(self.last_cluster_codes or set()),
            "observed_owned_codes": _as_sorted_list(self.observed_owned_codes),
            "pattern_counts": dict(self.pattern_counts),
            "code_evidence": {
                code: evidence.serialize()
                for code, evidence in self.code_evidence.items()
            },
            "recent_detection_window": list(self.recent_detection_window),
            "anomaly_activation_window": list(self.anomaly_activation_window),
            "recognition_mode": self.recognition_mode,
            "total_recognition_attempts": self.total_recognition_attempts,
            "recognized_bursts_seen": self.recognized_bursts_seen,
            "suppressed_bursts_seen": self.suppressed_bursts_seen,
            "last_suppressed_codes": list(self.last_suppressed_codes),
            "last_suppressed_ts": self.last_suppressed_ts,
            "last_suppressed_reason": self.last_suppressed_reason,
            "last_suppressed_best_candidate": self.last_suppressed_best_candidate,
            "last_suppressed_best_score": self.last_suppressed_best_score,
            "suppression_history": list(self.suppression_history),
            "slice_empty_after_gate_count": self.slice_empty_after_gate_count,
            "last_slice_empty_ts": self.last_slice_empty_ts,
            "last_slice_empty_reason": self.last_slice_empty_reason,
            "last_slice_empty_details": dict(self.last_slice_empty_details or {}),
            "slice_empty_history": list(self.slice_empty_history),
            "mixed_door_burst_count": self.mixed_door_burst_count,
            "last_mixed_door_burst": dict(self.last_mixed_door_burst or {}),
            "last_model_lifecycle_action": dict(
                self.last_model_lifecycle_action or {}
            ),
        }

    @classmethod
    def restore(
        cls,
        ownership: dict[str, set[str]],
        data: dict[str, Any] | None,
    ) -> "SensorModel":
        """Restore a sensor model, falling back to supplied ownership data."""

        model = cls(
            primary_codes=set(ownership["primary_codes"]),
            secondary_codes=set(ownership["secondary_codes"]),
            background_baseline=set(ownership["background_baseline"]),
            trigger_capable_codes=set(ownership["trigger_capable_codes"]),
        )
        if not isinstance(data, dict):
            model.effective_type = _effective_type(model.user_type, model.inferred_type)
            return model

        model_version = data.get("model_version")
        if model_version == MODEL_VERSION:
            model.primary_codes = set(_ordered_unique(data.get("primary_codes", []))) or set(
                ownership["primary_codes"]
            )
            model.secondary_codes = set(_ordered_unique(data.get("secondary_codes", []))) or set(
                ownership["secondary_codes"]
            )
            model.background_baseline = set(
                _ordered_unique(data.get("background_baseline", []))
            ) or set(ownership["background_baseline"])
            trigger_capable_codes = set(
                _ordered_unique(data.get("trigger_capable_codes", []))
            )
            model.trigger_capable_codes = (
                trigger_capable_codes
                & (model.primary_codes | model.secondary_codes)
            ) or set(ownership["trigger_capable_codes"])
            user_type = data.get("user_type")
            if user_type in (
                SENSOR_TYPE_DOOR,
                SENSOR_TYPE_PIR,
                SENSOR_TYPE_REMOTE,
            ):
                model.user_type = user_type
            inferred_type = data.get("inferred_type")
            if inferred_type in (
                SENSOR_TYPE_DOOR,
                SENSOR_TYPE_PIR,
                SENSOR_TYPE_REMOTE,
                SENSOR_TYPE_UNKNOWN,
            ):
                model.inferred_type = inferred_type
            model.behavior_evidence = BehaviorEvidence.restore(
                data.get("behavior_evidence")
            )
            model.state_model = StateModel.restore(data.get("state_model"))
            model.anomaly_candidates = {
                code: AnomalyCandidate.restore(code, candidate)
                for code, candidate in (data.get("anomaly_candidates") or {}).items()
                if isinstance(code, str)
            }
            associated_codes = data.get("associated_codes")
            if isinstance(associated_codes, dict):
                model.associated_codes = {
                    code: {
                        "code": code,
                        "kind": normalize_non_triggering_kind(
                            metadata.get("kind")
                            if isinstance(metadata, dict)
                            else None
                        ),
                        "first_seen_ts": (
                            float(metadata["first_seen_ts"])
                            if isinstance(metadata, dict)
                            and isinstance(
                                metadata.get("first_seen_ts"), (int, float)
                            )
                            else None
                        ),
                        "last_seen_ts": (
                            float(metadata["last_seen_ts"])
                            if isinstance(metadata, dict)
                            and isinstance(
                                metadata.get("last_seen_ts"), (int, float)
                            )
                            else None
                        ),
                        "count": (
                            int(metadata.get("count", 0))
                            if isinstance(metadata, dict)
                            and isinstance(metadata.get("count"), int)
                            else 0
                        ),
                        "associated_at_ts": (
                            float(metadata["associated_at_ts"])
                            if isinstance(metadata, dict)
                            and isinstance(
                                metadata.get("associated_at_ts"), (int, float)
                            )
                            else None
                        ),
                    }
                    for code, metadata in associated_codes.items()
                    if isinstance(code, str)
                }
            dismissed_anomalies = data.get("dismissed_anomalies")
            if isinstance(dismissed_anomalies, dict):
                model.dismissed_anomalies = {
                    code: {
                        "code": code,
                        "dismissed_at_ts": (
                            float(metadata["dismissed_at_ts"])
                            if isinstance(metadata, dict)
                            and isinstance(
                                metadata.get("dismissed_at_ts"), (int, float)
                            )
                            else None
                        ),
                        "reason": (
                            str(metadata.get("reason")).strip()
                            if isinstance(metadata, dict)
                            and isinstance(metadata.get("reason"), str)
                            and str(metadata.get("reason")).strip()
                            else "user_dismissed"
                        ),
                        "times_seen": (
                            int(metadata.get("times_seen", 0))
                            if isinstance(metadata, dict)
                            and isinstance(metadata.get("times_seen"), int)
                            else 0
                        ),
                        "sessions_seen": (
                            int(metadata.get("sessions_seen", 0))
                            if isinstance(metadata, dict)
                            and isinstance(metadata.get("sessions_seen"), int)
                            else 0
                        ),
                    }
                    for code, metadata in dismissed_anomalies.items()
                    if isinstance(code, str)
                }
            last_activation_ts = data.get("last_activation_ts")
            if isinstance(last_activation_ts, (int, float)):
                model.last_activation_ts = float(last_activation_ts)
            model.last_cluster_codes = set(
                _ordered_unique(data.get("last_cluster_codes", []))
            ) or None
            model.observed_owned_codes = set(
                _ordered_unique(data.get("observed_owned_codes", []))
            )
            pattern_counts = data.get("pattern_counts")
            if isinstance(pattern_counts, dict):
                model.pattern_counts = {
                    pattern: int(count)
                    for pattern, count in pattern_counts.items()
                    if isinstance(pattern, str) and isinstance(count, int)
                }
            code_evidence = data.get("code_evidence")
            if isinstance(code_evidence, dict):
                model.code_evidence = {
                    code: CodeEvidence.restore(code, evidence)
                    for code, evidence in code_evidence.items()
                    if isinstance(code, str)
                }
            recent_detection_window = data.get("recent_detection_window")
            if isinstance(recent_detection_window, list):
                model.recent_detection_window = deque(
                    (
                        entry
                        for entry in recent_detection_window[-CODE_RELIABILITY_WINDOW:]
                        if isinstance(entry, dict)
                    ),
                    maxlen=CODE_RELIABILITY_WINDOW,
                )
            anomaly_activation_window = data.get("anomaly_activation_window")
            if isinstance(anomaly_activation_window, list):
                restored_window = []
                for entry in anomaly_activation_window[-ANOMALY_ACTIVATION_WINDOW:]:
                    if not isinstance(entry, dict):
                        continue
                    all_codes = _ordered_unique(
                        entry.get("all_codes_seen")
                        or entry.get("activation_codes")
                        or entry.get("codes")
                        or []
                    )
                    if not all_codes:
                        continue
                    restored_window.append(
                        {
                            "activation_id": str(entry.get("activation_id") or ""),
                            "ts": float(entry.get("ts"))
                            if isinstance(entry.get("ts"), (int, float))
                            else None,
                            "activation_codes": _ordered_unique(
                                entry.get("activation_codes") or all_codes
                            ),
                            "owned_codes_seen": _ordered_unique(
                                entry.get("owned_codes_seen") or []
                            ),
                            "trigger_capable_codes_seen": _ordered_unique(
                                entry.get("trigger_capable_codes_seen") or []
                            ),
                            "associated_codes_seen": _ordered_unique(
                                entry.get("associated_codes_seen") or []
                            ),
                            "unknown_codes_seen": _ordered_unique(
                                entry.get("unknown_codes_seen") or []
                            ),
                            "all_codes_seen": all_codes,
                            "representative_variant": entry.get("representative_variant"),
                            "state": entry.get("state"),
                        }
                    )
                model.anomaly_activation_window = deque(
                    restored_window,
                    maxlen=ANOMALY_ACTIVATION_WINDOW,
                )
            recognition_mode = data.get("recognition_mode")
            if recognition_mode in (
                "normal",
                "no_trigger_capable_codes",
            ):
                model.recognition_mode = recognition_mode
            total_recognition_attempts = data.get("total_recognition_attempts")
            if isinstance(total_recognition_attempts, int):
                model.total_recognition_attempts = total_recognition_attempts
            recognized_bursts_seen = data.get("recognized_bursts_seen")
            if isinstance(recognized_bursts_seen, int):
                model.recognized_bursts_seen = recognized_bursts_seen
            suppressed_bursts_seen = data.get("suppressed_bursts_seen")
            if isinstance(suppressed_bursts_seen, int):
                model.suppressed_bursts_seen = suppressed_bursts_seen
            model.last_suppressed_codes = _ordered_unique(
                data.get("last_suppressed_codes", [])
            )
            last_suppressed_ts = data.get("last_suppressed_ts")
            if isinstance(last_suppressed_ts, (int, float)):
                model.last_suppressed_ts = float(last_suppressed_ts)
            last_suppressed_reason = data.get("last_suppressed_reason")
            if isinstance(last_suppressed_reason, str):
                model.last_suppressed_reason = last_suppressed_reason
            last_suppressed_best_candidate = data.get("last_suppressed_best_candidate")
            if isinstance(last_suppressed_best_candidate, str):
                model.last_suppressed_best_candidate = last_suppressed_best_candidate
            last_suppressed_best_score = data.get("last_suppressed_best_score")
            if isinstance(last_suppressed_best_score, (int, float)):
                model.last_suppressed_best_score = float(last_suppressed_best_score)
            suppression_history = data.get("suppression_history")
            if isinstance(suppression_history, list):
                model.suppression_history = [
                    entry
                    for entry in suppression_history[-SUPPRESSION_HISTORY_LIMIT:]
                    if isinstance(entry, dict)
                ]
            slice_empty_after_gate_count = data.get("slice_empty_after_gate_count")
            if isinstance(slice_empty_after_gate_count, int):
                model.slice_empty_after_gate_count = slice_empty_after_gate_count
            last_slice_empty_ts = data.get("last_slice_empty_ts")
            if isinstance(last_slice_empty_ts, (int, float)):
                model.last_slice_empty_ts = float(last_slice_empty_ts)
            last_slice_empty_reason = data.get("last_slice_empty_reason")
            if isinstance(last_slice_empty_reason, str):
                model.last_slice_empty_reason = last_slice_empty_reason
            last_slice_empty_details = data.get("last_slice_empty_details")
            if isinstance(last_slice_empty_details, dict):
                model.last_slice_empty_details = dict(last_slice_empty_details)
            slice_empty_history = data.get("slice_empty_history")
            if isinstance(slice_empty_history, list):
                model.slice_empty_history = [
                    entry
                    for entry in slice_empty_history[-SLICE_EMPTY_HISTORY_LIMIT:]
                    if isinstance(entry, dict)
                ]
            mixed_door_burst_count = data.get("mixed_door_burst_count")
            if isinstance(mixed_door_burst_count, int):
                model.mixed_door_burst_count = mixed_door_burst_count
            last_mixed_door_burst = data.get("last_mixed_door_burst")
            if isinstance(last_mixed_door_burst, dict):
                model.last_mixed_door_burst = dict(last_mixed_door_burst)
            lifecycle_action = data.get("last_model_lifecycle_action")
            if isinstance(lifecycle_action, dict):
                model.last_model_lifecycle_action = dict(lifecycle_action)
        model.effective_type = _effective_type(model.user_type, model.inferred_type)
        model.primary_codes = set(ownership["primary_codes"])
        model.secondary_codes = set(ownership["secondary_codes"])
        model.background_baseline = set(ownership["background_baseline"])
        model.trigger_capable_codes = (
            set(model.trigger_capable_codes)
            & (model.primary_codes | model.secondary_codes)
        ) or set(ownership["trigger_capable_codes"])
        return model


__all__ = [name for name in globals() if not name.startswith('__')]

