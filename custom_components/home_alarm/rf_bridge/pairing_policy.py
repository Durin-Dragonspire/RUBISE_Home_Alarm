from __future__ import annotations

from typing import Any

MODEL_VERSION = 5

PAIRING_CLUSTER_GAP_MS = 500
MIN_PAIRING_CLUSTERS = 2
MIN_PRIMARY_CLUSTER_PRESENCE = 0.5
MIN_SECONDARY_CLUSTER_PRESENCE = 0.25
MIN_PRIMARY_ABSOLUTE_CLUSTER_COUNT = 2
MIN_PAIRING_EPISODES = 2
MIN_WINNING_FAMILY_EPISODES = 2
MIN_WINNING_MARGIN_EPISODES = 2
MIN_WINNING_MARGIN_RATIO = 1.5
MIN_WINNING_FAMILY_COVERAGE = 0.5
MIN_EPISODE_SIGNATURE_SIMILARITY = 0.5
MIN_FAMILY_COHERENCE_SCORE = 0.6
MAX_WINNING_FAMILY_MEANINGFUL_CODES = 6
MAX_WINNING_FAMILY_WEAK_CODE_SHARE = 0.5
MAX_WINNING_FAMILY_SIGNATURE_VARIANTS = 4
MIN_DOOR_PAIRING_CYCLES = 2
PREFERRED_DOOR_PAIRING_CYCLES = 3
MAX_DOOR_MEANINGFUL_CODES = 5
MIN_DOOR_CYCLE_SIMILARITY = 0.5
MIN_DOOR_CYCLE_CLUSTER_COUNT = 2
MAX_DOOR_WEAK_CODE_SHARE = 0.5
DOOR_CYCLE_LOW_INFORMATION_MAX_SHARE = 0.4
DYNAMIC_CYCLE_GAP_MIN_SEC = 2.0
DYNAMIC_CYCLE_GAP_MAX_SEC = 12.0
FORCED_EPISODE_SPLIT_GAP_SEC = 2.0
SPARSE_SESSION_EPISODE_GAP_CAP_SEC = 3.0
PAIRING_SUBCAPTURE_TS_OFFSET_SEC = 0.001
MIN_PAIRING_DECOMPOSITION_ANCHOR_RUNS = 3
MIN_PAIRING_ANCHOR_RELATIVE_WEIGHT = 0.5
EPISODE_SPLIT_GAP_MULTIPLIER = 1.0
MIN_EPISODE_CONTINUITY_TO_KEEP_MERGED = 0.5
HIGH_EPISODE_CONTINUITY_FORCE_MERGE = 0.7
EXTREME_EPISODE_GAP_MULTIPLIER = 2.0
EXTREME_EPISODE_GAP_ABSOLUTE_SEC = 8.0
ADJACENT_EPISODE_MERGE_SIMILARITY = 0.7
MIN_ADJACENT_MERGED_EPISODE_COHERENCE = 0.65
MAX_MERGED_EPISODE_MEANINGFUL_CODES = 6
MAX_ADJACENT_EPISODE_MERGEBACK_GAP_SEC = 5.0
MIN_DOOR_ALTERNATING_EPISODES = 3
MIN_DOOR_ALTERNATION_RATIO = 0.6
MIN_DOOR_SIDE_SUPPORT = 2
MIN_DOOR_LABELED_COVERAGE = 0.5
MIN_PRIMARY_EPISODE_PRESENCE = 0.5
MIN_SECONDARY_EPISODE_PRESENCE = 0.25
MIN_CODE_RELIABILITY_FOR_PRIMARY = 0.55
MIN_CODE_RELIABILITY_FOR_TRIGGER = 0.7
MAX_WEAK_PRIMARY_SHARE = 0.3
ANCHOR_FALLBACK_MIN_EPISODES = 2
MIN_FAMILY_MERGE_ADJACENCY_SCORE = 0.6
MAX_MERGED_FAMILY_SIGNATURE_VARIANTS = MAX_WINNING_FAMILY_SIGNATURE_VARIANTS
MAX_MERGED_FAMILY_WEAK_CODE_SHARE = MAX_WINNING_FAMILY_WEAK_CODE_SHARE
MIN_MERGED_FAMILY_COHERENCE_SCORE = MIN_FAMILY_COHERENCE_SCORE
AUXILIARY_MIN_WINNER_EPISODE_HITS = 2
AUXILIARY_MIN_WINNER_EPISODE_COVERAGE = 0.30
AUXILIARY_NEAR_EPISODE_WINDOW_SEC = 12.0
AUXILIARY_MAX_LOSER_FAMILY_RATIO = 0.25
AUXILIARY_MIN_QUALITY_SCORE = 0.70
AUXILIARY_MAX_COMPANION_RATE_FOR_FAMILY_AUX = 0.70
AUXILIARY_MIN_INDEPENDENT_RATE_FOR_FAMILY_AUX = 0.30
COMPANION_ONLY_MIN_SAME_BURST_HITS = 2
COMPANION_ONLY_MIN_COMPANION_RATE = 0.80
AUXILIARY_MAX_TYPE_SHAPE_MISMATCH = 0.40

MIN_SECONDARY_QUALITY_SCORE = 0.28
LOW_INFORMATION_SECONDARY_REQUIRE_HIGHER_COOCCURRENCE = 0.85
MIN_SECONDARY_CLUSTER_COUNT_FOR_LOW_INFORMATION = 3

MIN_TRIGGER_CODE_LENGTH = 5
MIN_TRIGGER_QUALITY_SCORE = 0.55
MIN_TRIGGER_CLUSTER_PRESENCE = 0.5
HIGH_PRESENCE_TRIGGER_OVERRIDE = 0.85
LOW_INFORMATION_MAX_LENGTH = 4
LOW_INFORMATION_MIN_UNIQUE_CHARS = 3
LOW_INFORMATION_TRIGGER_QUALITY_FLOOR = 0.35
MIN_TRIGGER_SUPPORT_OVER_ASSOCIATED = 0.15
LOW_COMPLEXITY_THRESHOLD = 0.3
LOW_COMPLEXITY_PENALTY = 0.12
REPEATING_MOTIF_PENALTY = 0.18
REPEATING_MOTIF_MAX_WIDTH = 3
REPEATING_MOTIF_PARTIAL_RATIO = 0.7

MIN_TWO_STATE_TRANSITIONS = 3
MIN_BUCKET_ASSIGNMENT_SUPPORT = 2
MIN_BUCKET_SUPPORT_MARGIN = 2
MIN_SHARED_SIDE_BURSTS = 3
SHARED_SIDE_BURST_RATIO = 0.5
MIN_IDLE_PERIOD_FOR_REST_STATE_SEC = 30
MIN_SEMANTIC_REST_OBSERVATIONS = 3
MIN_SEMANTIC_REST_MARGIN = 2
MIN_SEMANTIC_REST_RATIO = 2.0
# The mapping is used as soon as rest evidence is ready, but only locked once
# it has this many winning rest observations.
MIN_SEMANTIC_LOCK_OBSERVATIONS = 8
SEMANTIC_LOCK_MIN_CONFIDENCE = 0.85
# Recognized activations without the confirmed battery code before a reported
# low battery is treated as replaced.
LOW_BATTERY_CLEAR_ACTIVATIONS = 20

MIN_ANOMALY_SESSIONS = 3
MIN_ANOMALY_ASSOCIATION_RATE = 0.6
MAX_ANOMALY_PRIMARY_RATIO = 0.5
ANOMALY_SESSION_GAP_SEC = 20
SUPPRESSION_HISTORY_LIMIT = 5
SLICE_EMPTY_HISTORY_LIMIT = 3
CODE_RELIABILITY_WINDOW = 100
ANOMALY_ACTIVATION_WINDOW = 100
MIN_CODE_PROMOTION_OBSERVATIONS = 5
ROLE_PROMOTION_RELIABLE_RATIO = 0.7
ROLE_PROMOTION_TRIGGER_RATIO = 0.85
ROLE_DEMOTION_TRIGGER_RATIO = 0.4
ROLE_PRUNE_RATIO = 0.1
ROLE_GROWTH_MIN_RECENT = 3
SIDE_AFFINITY_MIN_SUPPORT = 3
SIDE_AFFINITY_MARGIN = 2

STATE_KIND_STATELESS = "stateless"
STATE_KIND_TWO_STATE = "two_state"
STATE_KIND_MULTI_ACTION = "multi_action"
STATE_KIND_UNRESOLVED = "unresolved"
SEMANTIC_MAPPING_SOURCE_AUTO = "auto"
SEMANTIC_MAPPING_SOURCE_MANUAL = "manual"

ANOMALY_BATTERY_SUSPECT = "battery_suspect"
ANOMALY_TAMPER_SUSPECT = "tamper_suspect"
ANOMALY_ASSOCIATED_UNKNOWN = "associated_unknown"
ANOMALY_CLASS_UNKNOWN = "unknown"
ANOMALY_CLASS_COMPANION_CANDIDATE = "companion_candidate"
ANOMALY_CLASS_STATUS_CANDIDATE = "status_candidate"
ANOMALY_CLASS_BATTERY_CANDIDATE = "battery_candidate"
ANOMALY_CLASS_TAMPER_CANDIDATE = "tamper_candidate"
ANOMALY_CLASS_CONFIRMED_NON_TRIGGERING = "confirmed_non_triggering"
DISPLAY_KIND_UNKNOWN_COMPANION = "unknown_companion"
DISPLAY_KIND_COMPANION_CANDIDATE = "possible_companion"
DISPLAY_KIND_STATUS_COMPANION = "possible_status_companion"
DISPLAY_KIND_BATTERY_STATUS_COMPANION = "possible_battery_status_companion"
DISPLAY_KIND_TAMPER_STATUS_COMPANION = "possible_tamper_status_companion"
NON_TRIGGERING_KIND_BATTERY_LOW = "battery_low"
NON_TRIGGERING_KIND_TAMPER = "tamper"
NON_TRIGGERING_KIND_SUPERVISION = "supervision"
NON_TRIGGERING_KIND_STATUS = "status"
NON_TRIGGERING_KIND_UNKNOWN_SECONDARY = "unknown_secondary"
NON_TRIGGERING_KIND_OTHER = "other"
VALID_NON_TRIGGERING_KINDS = {
    NON_TRIGGERING_KIND_BATTERY_LOW,
    NON_TRIGGERING_KIND_TAMPER,
    NON_TRIGGERING_KIND_SUPERVISION,
    NON_TRIGGERING_KIND_STATUS,
    NON_TRIGGERING_KIND_UNKNOWN_SECONDARY,
    NON_TRIGGERING_KIND_OTHER,
}

RF_WARNING_DEFINITIONS = {
    "mapping_pending": {
        "id": "mapping_pending",
        "label": "Mapping pending",
        "severity": "warning",
        "description": (
            "RF Bridge has evidence for this sensor, but it has not confidently "
            "finished mapping the behavior or open/closed meaning yet."
        ),
        "effect": "The sensor may not report fully trusted state transitions yet.",
        "recommended_action": (
            "Trigger the real sensor a few more times or review the sensor "
            "diagnostics before forcing a manual mapping."
        ),
        "actionable": True,
        "actions": ["open_diagnostics_filtered", "open_sensors_filtered"],
    },
    "mode_blocked": {
        "id": "mode_blocked",
        "label": "Mode blocked",
        "severity": "warning",
        "description": (
            "The sensor is recognized, but the current alarm mode, zone, or "
            "managed-sensor state prevents it from triggering right now."
        ),
        "effect": "This event will not trigger the alarm in the current mode.",
        "recommended_action": (
            "Check the zone assignment, exclusions, and current arm mode if the "
            "sensor should be trigger-capable right now."
        ),
        "actionable": True,
        "actions": ["open_sensors_filtered"],
    },
    "suppressed": {
        "id": "suppressed",
        "label": "Suppressed",
        "severity": "info",
        "description": (
            "RF Bridge intentionally ignored duplicate or non-trigger-capable "
            "bursts after matching owned codes."
        ),
        "effect": "No activation was emitted for those events.",
        "recommended_action": (
            "Usually none. Review only if expected activations are missing."
        ),
        "actionable": True,
        "actions": ["open_diagnostics_filtered"],
    },
    "needs_review": {
        "id": "needs_review",
        "label": "Needs review",
        "severity": "warning",
        "description": (
            "Learning, typing, or state evidence is still ambiguous enough that a "
            "human review is helpful."
        ),
        "effect": "The sensor may still work, but some learning assumptions are unresolved.",
        "recommended_action": (
            "Open the sensor details or diagnostics and resolve the remaining ambiguity."
        ),
        "actionable": True,
        "actions": ["open_diagnostics_filtered", "open_sensors_filtered"],
    },
    "no_trigger_anchor": {
        "id": "no_trigger_anchor",
        "label": "No trigger anchor",
        "severity": "danger",
        "description": (
            "The sensor has RF evidence, but no code has earned trigger-capable "
            "status yet."
        ),
        "effect": "This sensor will not trigger the alarm until a trusted trigger code exists.",
        "recommended_action": (
            "Trigger the physical sensor several times under normal conditions and "
            "review the learned codes. Do not promote a code unless you are sure."
        ),
        "actionable": True,
        "actions": ["open_sensors_filtered", "open_sensor"],
    },
    "anomaly": {
        "id": "anomaly",
        "label": "Anomaly",
        "severity": "warning",
        "description": (
            "RF Bridge saw related codes that do not match the normal trigger pattern."
        ),
        "effect": "These codes do not trigger the alarm by default.",
        "recommended_action": (
            "Review them, associate them as non-triggering codes, or dismiss them."
        ),
        "actionable": True,
        "actions": ["open_diagnostics_filtered", "open_sensor"],
    },
    "override": {
        "id": "override",
        "label": "Override",
        "severity": "info",
        "description": "A manual override exists for this sensor or its learned behavior.",
        "effect": "Manual settings can change how the sensor is classified or displayed.",
        "recommended_action": "Review the override if the sensor behavior looks wrong.",
        "actionable": True,
        "actions": ["open_sensor"],
    },
    "slice_empty": {
        "id": "slice_empty",
        "label": "Slice-empty",
        "severity": "info",
        "description": (
            "Recognition opened, but activation slicing produced no usable event segment."
        ),
        "effect": "That burst was ignored for activation and learning.",
        "recommended_action": (
            "Usually none. If this repeats, inspect RF reception quality and burst diagnostics."
        ),
        "actionable": True,
        "actions": ["open_diagnostics_filtered"],
    },
    "code_evidence": {
        "id": "code_evidence",
        "label": "Code evidence",
        "severity": "info",
        "description": (
            "RF Bridge has code evidence for this sensor, but not enough trusted "
            "support to treat a code as trigger-capable."
        ),
        "effect": "The evidence is kept for learning and diagnostics, not triggering.",
        "recommended_action": "Collect more normal activations before trusting any new code.",
        "actionable": True,
        "actions": ["open_diagnostics_filtered", "open_sensor"],
    },
}

BUCKET_A = "A"
BUCKET_B = "B"
ROLE_ANCHOR_PRIMARY = "anchor_primary"
ROLE_STATE_PRIMARY_A = "state_primary_a"
ROLE_STATE_PRIMARY_B = "state_primary_b"
ROLE_ASSOCIATED_RELIABLE = "associated_reliable"
ROLE_ASSOCIATED_UNRELIABLE = "associated_unreliable"
ROLE_CANDIDATE_EMERGING = "candidate_emerging"
ROLE_PRUNED = "pruned"


POLICY_VERSION = 1


class DecisionSeverity:
    INFO = "info"
    WARNING = "warning"
    ERROR = "error"


class PairingRejectReason:
    OK = "ok"
    NOT_ENOUGH_EVIDENCE = "not_enough_evidence"
    DUPLICATE_OWNERSHIP = "duplicate_ownership"
    NO_CLEAR_WINNER = "no_clear_winner"
    FALLBACK_REJECTED = "fallback_rejected"


class RecognitionBlockReason:
    TRIGGER_GATE_OPENED = "trigger_gate_opened"
    NO_TRIGGER_CAPABLE_CODE = "no_trigger_capable_code"
    NO_OWNED_CODES = "no_owned_codes"
    NO_TRIGGER_ANCHOR = "no_trigger_anchor"
    ACTIVATION_SLICE_EMPTY = "activation_slice_empty_after_trigger_gate"
    MIXED_DOOR_BURST_IGNORED_FOR_STATE_LEARNING = (
        "mixed_door_burst_ignored_for_state_learning"
    )


class OwnershipReason:
    CREATED = "created"
    RESTORED = "restored"
    UNCHANGED = "unchanged"
    UPDATED_PRESERVED_LEARNING = "updated_preserved_learning"
    MIGRATED_PRIMARY_OWNERSHIP = "migrated_primary_ownership"
    HARD_RESET_PRIMARY_OWNERSHIP = "hard_reset_primary_ownership"


class StateLearningReason:
    STATELESS = "stateless"
    TWO_STATE = "two_state"
    MULTI_ACTION = "multi_action"
    UNRESOLVED = "unresolved"
    SEMANTIC_MAPPING_LOCKED = "semantic_mapping_locked"
    NOT_APPLICABLE = "not_applicable"


class ModelResetReason:
    CLEAN_CREATE = "clean_create"
    RESTORE_SNAPSHOT = "restore_snapshot"
    OWNERSHIP_UPDATE = "ownership_update"
    PRIMARY_OWNERSHIP_CHANGED = "primary_ownership_changed"
    EXPLICIT_RESET = "explicit_reset"


PAIRING_POLICY = {
    "version": POLICY_VERSION,
    "min_pairing_episodes": MIN_PAIRING_EPISODES,
    "min_winning_family_episodes": MIN_WINNING_FAMILY_EPISODES,
    "min_winning_margin_episodes": MIN_WINNING_MARGIN_EPISODES,
    "min_winning_margin_ratio": MIN_WINNING_MARGIN_RATIO,
    "min_family_coherence_score": MIN_FAMILY_COHERENCE_SCORE,
    "forced_episode_split_gap_sec": FORCED_EPISODE_SPLIT_GAP_SEC,
}
OWNERSHIP_POLICY = {
    "version": POLICY_VERSION,
    "min_primary_episode_presence": MIN_PRIMARY_EPISODE_PRESENCE,
    "min_secondary_episode_presence": MIN_SECONDARY_EPISODE_PRESENCE,
    "min_secondary_quality_score": MIN_SECONDARY_QUALITY_SCORE,
    "min_trigger_quality_score": MIN_TRIGGER_QUALITY_SCORE,
}
RECOGNITION_POLICY = {
    "version": POLICY_VERSION,
    "requires_trigger_capable_code": True,
    "min_trigger_code_length": MIN_TRIGGER_CODE_LENGTH,
    "min_trigger_quality_score": MIN_TRIGGER_QUALITY_SCORE,
    "low_information_max_length": LOW_INFORMATION_MAX_LENGTH,
}
STATE_POLICY = {
    "version": POLICY_VERSION,
    "min_two_state_transitions": MIN_TWO_STATE_TRANSITIONS,
    "min_bucket_assignment_support": MIN_BUCKET_ASSIGNMENT_SUPPORT,
    "min_bucket_support_margin": MIN_BUCKET_SUPPORT_MARGIN,
    "min_idle_period_for_rest_state_sec": MIN_IDLE_PERIOD_FOR_REST_STATE_SEC,
    "min_semantic_rest_observations": MIN_SEMANTIC_REST_OBSERVATIONS,
    "min_semantic_rest_margin": MIN_SEMANTIC_REST_MARGIN,
    "min_semantic_rest_ratio": MIN_SEMANTIC_REST_RATIO,
    "min_semantic_lock_observations": MIN_SEMANTIC_LOCK_OBSERVATIONS,
    "semantic_lock_min_confidence": SEMANTIC_LOCK_MIN_CONFIDENCE,
}
ANOMALY_POLICY = {
    "version": POLICY_VERSION,
    "min_anomaly_sessions": MIN_ANOMALY_SESSIONS,
    "min_anomaly_association_rate": MIN_ANOMALY_ASSOCIATION_RATE,
    "max_anomaly_primary_ratio": MAX_ANOMALY_PRIMARY_RATIO,
}


def _policy_snapshot() -> dict[str, Any]:
    """Expose the active internal policy without making it user-configurable."""

    return {
        "policy_version": POLICY_VERSION,
        "pairing": dict(PAIRING_POLICY),
        "ownership": dict(OWNERSHIP_POLICY),
        "recognition": dict(RECOGNITION_POLICY),
        "state": dict(STATE_POLICY),
        "anomaly": dict(ANOMALY_POLICY),
    }


def warning_definitions() -> dict[str, dict[str, Any]]:
    """Return the canonical RF Bridge warning catalog for API/UI consumers."""

    return {
        warning_id: {
            **definition,
            "actions": list(definition.get("actions", [])),
        }
        for warning_id, definition in RF_WARNING_DEFINITIONS.items()
    }


def normalize_non_triggering_kind(kind: str | None) -> str:
    """Normalize persisted/manual associated-code kinds without trusting input."""

    text = str(kind or "").strip().lower()
    if text in VALID_NON_TRIGGERING_KINDS:
        return text
    if text == ANOMALY_BATTERY_SUSPECT:
        return NON_TRIGGERING_KIND_BATTERY_LOW
    if text == ANOMALY_TAMPER_SUSPECT:
        return NON_TRIGGERING_KIND_TAMPER
    return NON_TRIGGERING_KIND_UNKNOWN_SECONDARY

__all__ = [name for name in globals() if not name.startswith('__')]

