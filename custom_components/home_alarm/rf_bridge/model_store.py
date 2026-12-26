from __future__ import annotations

from collections import Counter, deque
from collections.abc import Iterable, Mapping
from copy import deepcopy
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

class ModelStoreMixin:
    """Extracted PairingManager responsibility mixin."""

    def _set_lifecycle_action(
        self,
        model: SensorModel,
        decision: ModelLifecycleDecision,
    ) -> None:
        """Attach the latest model lifecycle decision to a sensor model."""

        model.last_model_lifecycle_action = decision.serialize()

    def _decision_dict(self, decision: DecisionTrace | None) -> dict[str, Any] | None:
        """Serialize an optional decision trace for public diagnostics."""

        return decision.serialize() if decision else None

    def _ownership_decision_for_model(
        self,
        *,
        outcome: str,
        reason: str,
        normalized_ownership: Mapping[str, set[str]],
        previous_primary: Iterable[str] = (),
        severity: str = DecisionSeverity.INFO,
        operator_message: str | None = None,
        lifecycle: ModelLifecycleDecision | None = None,
    ) -> OwnershipDecision:
        """Build a trace explaining an ownership create/update/reset action."""

        selected = _as_sorted_list(
            set(normalized_ownership.get("primary_codes", set()))
            | set(normalized_ownership.get("secondary_codes", set()))
        )
        rejected = _as_sorted_list(set(previous_primary) - set(normalized_ownership.get("primary_codes", set())))
        input_summary = {
            "primary_codes": _as_sorted_list(normalized_ownership.get("primary_codes", set())),
            "secondary_codes": _as_sorted_list(normalized_ownership.get("secondary_codes", set())),
            "trigger_capable_codes": _as_sorted_list(
                normalized_ownership.get("trigger_capable_codes", set())
            ),
        }
        if lifecycle:
            input_summary["lifecycle"] = lifecycle.serialize()
        return OwnershipDecision(
            outcome=outcome,
            reason=reason,
            input_summary=input_summary,
            selected_codes=selected,
            rejected_codes=rejected,
            severity=severity,
            operator_message=operator_message,
        )


    def ensure_model(
        self,
        sensor_id: str,
        ownership: Mapping[str, Iterable[str]] | None = None,
        stored_model: dict[str, Any] | None = None,
        user_type: str | None = None,
    ) -> None:
        """Ensure one runtime model exists and matches current ownership."""

        # Stage 1: normalize all ownership inputs before comparing them to the
        # current runtime model or a persisted snapshot.
        normalized_ownership = self._normalize_ownership(ownership or {})
        normalized_user_type = self._normalize_user_type(user_type)

        # Stage 2: create or restore the model without inventing new learning
        # state; stored snapshots keep their raw evidence.
        model = self._sensor_models.get(sensor_id)
        if model is None:
            if stored_model is not None:
                self._sensor_models[sensor_id] = SensorModel.restore(
                    normalized_ownership,
                    stored_model,
                )
                lifecycle = ModelLifecycleDecision(
                    outcome="restored",
                    reason=ModelResetReason.RESTORE_SNAPSHOT,
                    selected_codes=_as_sorted_list(
                        normalized_ownership["primary_codes"]
                    ),
                    preserved_fields=[
                        "behavior_evidence",
                        "state_model",
                        "anomaly_candidates",
                        "recognition_counters",
                    ],
                    operator_message="Stored RF Bridge learning model was restored.",
                )
            else:
                self._sensor_models[sensor_id] = SensorModel(
                    primary_codes=set(normalized_ownership["primary_codes"]),
                    secondary_codes=set(normalized_ownership["secondary_codes"]),
                    background_baseline=set(
                        normalized_ownership["background_baseline"]
                    ),
                    trigger_capable_codes=set(
                        normalized_ownership["trigger_capable_codes"]
                    ),
                )
                lifecycle = ModelLifecycleDecision(
                    outcome="created",
                    reason=ModelResetReason.CLEAN_CREATE,
                    selected_codes=_as_sorted_list(
                        normalized_ownership["primary_codes"]
                    ),
                    cleared_fields=[
                        "behavior_evidence",
                        "state_model",
                        "anomaly_candidates",
                        "recognition_counters",
                    ],
                    operator_message="A new RF Bridge learning model was created.",
                )
            model = self._sensor_models[sensor_id]
            self._set_lifecycle_action(model, lifecycle)
            model.last_ownership_decision = self._ownership_decision_for_model(
                outcome=OwnershipReason.CREATED,
                reason=OwnershipReason.CREATED,
                normalized_ownership=normalized_ownership,
                lifecycle=lifecycle,
            )

        # Stage 3: ownership changes are allowed to update the model, but only a
        # disjoint primary-code change performs a hard reset.
        ownership_changed = (
            model.primary_codes != normalized_ownership["primary_codes"]
            or model.secondary_codes != normalized_ownership["secondary_codes"]
            or model.background_baseline
            != normalized_ownership["background_baseline"]
            or model.trigger_capable_codes
            != normalized_ownership["trigger_capable_codes"]
        )
        if ownership_changed:
            previous_primary = set(model.primary_codes)
            primary_changed = previous_primary != normalized_ownership["primary_codes"]
            primary_overlap = bool(
                previous_primary & normalized_ownership["primary_codes"]
            )
            preserved_user_type = (
                normalized_user_type
                if user_type is not None
                else model.user_type
            )
            if primary_changed and previous_primary and not primary_overlap:
                self._sensor_models[sensor_id] = SensorModel(
                    primary_codes=set(normalized_ownership["primary_codes"]),
                    secondary_codes=set(normalized_ownership["secondary_codes"]),
                    background_baseline=set(
                        normalized_ownership["background_baseline"]
                    ),
                    trigger_capable_codes=set(
                        normalized_ownership["trigger_capable_codes"]
                    ),
                    user_type=preserved_user_type,
                )
                model = self._sensor_models[sensor_id]
                lifecycle = ModelLifecycleDecision(
                    outcome="hard_reset",
                    reason=ModelResetReason.PRIMARY_OWNERSHIP_CHANGED,
                    input_summary={
                        "previous_primary_codes": _as_sorted_list(previous_primary),
                        "new_primary_codes": _as_sorted_list(
                            normalized_ownership["primary_codes"]
                        ),
                    },
                    selected_codes=_as_sorted_list(
                        normalized_ownership["primary_codes"]
                    ),
                    rejected_codes=_as_sorted_list(previous_primary),
                    severity=DecisionSeverity.WARNING,
                    preserved_fields=["user_type"],
                    cleared_fields=[
                        "behavior_evidence",
                        "state_model",
                        "anomaly_candidates",
                        "recognition_counters",
                    ],
                    operator_message=(
                        "Primary ownership changed without overlap, so the "
                        "learning model was reset."
                    ),
                )
                ownership_outcome = OwnershipReason.HARD_RESET_PRIMARY_OWNERSHIP
            else:
                model.primary_codes = set(normalized_ownership["primary_codes"])
                model.secondary_codes = set(normalized_ownership["secondary_codes"])
                model.background_baseline = set(
                    normalized_ownership["background_baseline"]
                )
                model.trigger_capable_codes = set(
                    normalized_ownership["trigger_capable_codes"]
                )
                model.user_type = preserved_user_type
                # A side whose paired code was replaced must be learned again.
                if primary_changed:
                    owned_codes = model.primary_codes | model.secondary_codes
                    model.state_model.seed_bucket_a_codes &= owned_codes
                    model.state_model.seed_bucket_b_codes &= owned_codes
                    model.state_model.bucket_a_codes &= owned_codes
                    model.state_model.bucket_b_codes &= owned_codes
                lifecycle = ModelLifecycleDecision(
                    outcome="migrated" if primary_changed else "updated",
                    reason=(
                        ModelResetReason.PRIMARY_OWNERSHIP_CHANGED
                        if primary_changed
                        else ModelResetReason.OWNERSHIP_UPDATE
                    ),
                    input_summary={
                        "previous_primary_codes": _as_sorted_list(previous_primary),
                        "new_primary_codes": _as_sorted_list(
                            normalized_ownership["primary_codes"]
                        ),
                    },
                    selected_codes=_as_sorted_list(
                        normalized_ownership["primary_codes"]
                    ),
                    rejected_codes=_as_sorted_list(
                        previous_primary - normalized_ownership["primary_codes"]
                    ),
                    preserved_fields=[
                        "behavior_evidence",
                        "state_model",
                        "anomaly_candidates",
                        "recognition_counters",
                        "user_type",
                    ],
                    operator_message=(
                        "Ownership changed and learned behavior was preserved."
                    ),
                )
                ownership_outcome = (
                    OwnershipReason.MIGRATED_PRIMARY_OWNERSHIP
                    if primary_changed
                    else OwnershipReason.UPDATED_PRESERVED_LEARNING
                )
            self._set_lifecycle_action(model, lifecycle)
            model.last_ownership_decision = self._ownership_decision_for_model(
                outcome=ownership_outcome,
                reason=ownership_outcome,
                normalized_ownership=normalized_ownership,
                previous_primary=previous_primary,
                lifecycle=lifecycle,
            )
        elif model.last_ownership_decision is None:
            model.last_ownership_decision = self._ownership_decision_for_model(
                outcome=OwnershipReason.UNCHANGED,
                reason=OwnershipReason.UNCHANGED,
                normalized_ownership=normalized_ownership,
            )

        # Stage 4: effective type and seed evidence are projections derived from
        # ownership/user type, not independent truth.
        if user_type is not None:
            model.user_type = normalized_user_type

        model.effective_type = _effective_type(model.user_type, model.inferred_type)
        self._seed_code_evidence_from_ownership(model)
        runtime = getattr(self, "_rf_runtime", None)
        if runtime is not None:
            runtime.bind_model(self, sensor_id)

    def snapshot_runtime_models(self) -> dict[str, SensorModel]:
        """Return an isolated snapshot for an atomic configuration mutation."""

        return deepcopy(self._sensor_models)

    def restore_runtime_models(
        self,
        snapshot: Mapping[str, SensorModel] | None,
    ) -> None:
        """Restore an earlier runtime snapshot without replacing its container."""

        self._sensor_models.clear()
        if snapshot:
            self._sensor_models.update(deepcopy(dict(snapshot)))

    def seed_pairing_buckets(
        self,
        sensor_id: str,
        bucket_a_codes: Iterable[str],
        bucket_b_codes: Iterable[str],
    ) -> None:
        """Store pairing-time A/B seeds without forcing learned state yet."""

        model = self._sensor_models.get(sensor_id)
        if model is None:
            return

        owned_codes = model.primary_codes | model.secondary_codes
        state_model = model.state_model
        state_model.seed_bucket_a_codes = set(_ordered_unique(bucket_a_codes)) & owned_codes
        state_model.seed_bucket_b_codes = set(_ordered_unique(bucket_b_codes)) & owned_codes
        state_model.seed_bucket_b_codes -= state_model.seed_bucket_a_codes
        self._seed_code_evidence_from_ownership(model)

    def restore_model(
        self,
        sensor_id: str,
        ownership: Mapping[str, Iterable[str]] | None = None,
        data: dict[str, Any] | None = None,
    ) -> None:
        """Restore a persisted current-schema model snapshot."""

        self._record_active_path("restore_model")
        if ownership is None:
            ownership = {}
        normalized_ownership = self._normalize_ownership(ownership)
        self._sensor_models[sensor_id] = SensorModel.restore(
            normalized_ownership,
            data,
        )
        model = self._sensor_models[sensor_id]
        lifecycle = ModelLifecycleDecision(
            outcome="restored",
            reason=ModelResetReason.RESTORE_SNAPSHOT,
            selected_codes=_as_sorted_list(normalized_ownership["primary_codes"]),
            preserved_fields=[
                "behavior_evidence",
                "state_model",
                "anomaly_candidates",
                "recognition_counters",
            ],
            operator_message="Stored RF Bridge learning model was restored.",
        )
        self._set_lifecycle_action(model, lifecycle)
        model.last_ownership_decision = self._ownership_decision_for_model(
            outcome=OwnershipReason.RESTORED,
            reason=OwnershipReason.RESTORED,
            normalized_ownership=normalized_ownership,
            lifecycle=lifecycle,
        )

    def export_model(self, sensor_id: str) -> dict[str, Any] | None:
        """Serialize the long-lived learning state for one sensor."""

        model = self._sensor_models.get(sensor_id)
        return model.serialize() if model else None

    def build_clean_model_from_existing(
        self,
        sensor_id: str,
        *,
        keep_user_type: bool = True,
    ) -> SensorModel | None:
        """Rebuild one sensor model while preserving ownership only.

        This is the operator-facing reset primitive for "re-learn this sensor
        without deleting it". Ownership stays intact, but learned behavior,
        anomalies, counters, histories, and transient debug state all return to
        their clean defaults.
        """

        model = self._sensor_models.get(sensor_id)
        if model is None:
            return None

        clean_model = SensorModel(
            primary_codes=set(model.primary_codes),
            secondary_codes=set(model.secondary_codes),
            background_baseline=set(model.background_baseline),
            trigger_capable_codes=set(model.trigger_capable_codes),
            user_type=(model.user_type if keep_user_type else None),
        )
        clean_model.state_model.seed_bucket_a_codes = set(
            model.state_model.seed_bucket_a_codes
        )
        clean_model.state_model.seed_bucket_b_codes = set(
            model.state_model.seed_bucket_b_codes
        )
        clean_model.associated_codes = {
            code: dict(metadata) for code, metadata in model.associated_codes.items()
        }
        clean_model.dismissed_anomalies = {
            code: dict(metadata)
            for code, metadata in model.dismissed_anomalies.items()
        }
        clean_model.effective_type = _effective_type(
            clean_model.user_type,
            clean_model.inferred_type,
        )
        self._seed_code_evidence_from_ownership(clean_model)
        return clean_model

    def reset_sensor_model(
        self,
        sensor_id: str,
        *,
        keep_user_type: bool = True,
    ) -> bool:
        """Reset learned state for one existing sensor without deleting it."""

        clean_model = self.build_clean_model_from_existing(
            sensor_id,
            keep_user_type=keep_user_type,
        )
        if clean_model is None:
            return False

        lifecycle = ModelLifecycleDecision(
            outcome="hard_reset",
            reason=ModelResetReason.EXPLICIT_RESET,
            selected_codes=_as_sorted_list(clean_model.primary_codes),
            severity=DecisionSeverity.INFO,
            preserved_fields=[
                "primary_codes",
                "secondary_codes",
                "background_baseline",
                "trigger_capable_codes",
                "user_type" if keep_user_type else "",
                "pairing_seed_buckets",
                "associated_codes",
                "dismissed_anomalies",
            ],
            cleared_fields=[
                "behavior_evidence",
                "state_model",
                "anomaly_candidates",
                "recognition_counters",
                "suppression_history",
            ],
            operator_message="Learning state was reset by an explicit reset action.",
        )
        lifecycle.preserved_fields = [
            field for field in lifecycle.preserved_fields if field
        ]
        self._set_lifecycle_action(clean_model, lifecycle)
        clean_model.last_ownership_decision = OwnershipDecision(
            outcome=OwnershipReason.UNCHANGED,
            reason=ModelResetReason.EXPLICIT_RESET,
            selected_codes=_as_sorted_list(clean_model.primary_codes),
            operator_message="Ownership was preserved during the explicit reset.",
        )
        self._sensor_models[sensor_id] = clean_model
        return True


