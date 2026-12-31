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

class RecognitionMixin:
    """Extracted PairingManager responsibility mixin."""

    def owned_payload_codes(
        self,
        sensor_id: str,
        payload: list[dict[str, Any]],
    ) -> list[str]:
        """Return this sensor's owned codes present in a payload (read-only)."""

        model = self._sensor_models.get(sensor_id)
        if model is None:
            return []
        payload_code_set = {
            frame.get("v") for frame in payload if isinstance(frame, Mapping)
        }
        return [
            code for code in self._owned_codes_for_model(model) if code in payload_code_set
        ]

    def evaluate_sensor_payload(
        self,
        sensor_id: str,
        payload: list[dict[str, Any]],
        ts: float,
        *,
        learn: bool = True,
    ) -> RecognitionEvaluation:
        """Evaluate one payload for one sensor and update manager-owned learning.

        With learn=False (another bridge's copy of a burst already learned)
        the evaluation classifies the activation against the current model
        and changes no evidence, counters, or diagnostics.
        """

        if learn:
            self._record_active_path("evaluate_sensor_payload")
        model = self._sensor_models.get(sensor_id)
        if model is None:
            return RecognitionEvaluation(
                sensor_id=sensor_id,
                outcome="missing_model",
                reason="missing_model",
                severity=DecisionSeverity.WARNING,
                operator_message="No RF learning model exists for this sensor.",
            )

        payload_codes = _ordered_unique(
            frame.get("v")
            for frame in payload
            if isinstance(frame, Mapping)
        )
        payload_code_set = set(payload_codes)
        owned_codes = self._owned_codes_for_model(model)
        owned_overlap = _ordered_unique(
            code for code in owned_codes if code in payload_code_set
        )
        trigger_capable_codes, recognition_mode = self._trigger_codes_for_model(model)
        if learn:
            self.set_recognition_mode(sensor_id, recognition_mode)

        if not owned_overlap:
            return RecognitionEvaluation(
                sensor_id=sensor_id,
                outcome="unrecognized",
                reason=RecognitionBlockReason.NO_OWNED_CODES,
                owned_codes=owned_codes,
                trigger_capable_codes=_as_sorted_list(trigger_capable_codes),
                recognition_mode=recognition_mode,
                operator_message="No owned RF codes were present in this burst.",
            )

        if learn:
            self.record_recognition_attempt(sensor_id)
        recognized_trigger_codes = trigger_capable_codes & payload_code_set
        if not recognized_trigger_codes:
            if learn:
                self.record_suppressed_activation(
                    sensor_id,
                    codes=owned_overlap,
                    ts=ts,
                    reason=RecognitionBlockReason.NO_TRIGGER_CAPABLE_CODE,
                )
            return RecognitionEvaluation(
                sensor_id=sensor_id,
                outcome="suppressed",
                reason=RecognitionBlockReason.NO_TRIGGER_CAPABLE_CODE,
                owned_codes_seen=owned_overlap,
                owned_codes=owned_codes,
                trigger_capable_codes=_as_sorted_list(trigger_capable_codes),
                rejected_codes=owned_overlap,
                recognition_mode=recognition_mode,
                severity=DecisionSeverity.WARNING,
                operator_message=(
                    "Owned RF codes were seen, but none can trigger this sensor."
                ),
            )

        if learn:
            self.record_recognized_burst(sensor_id)
            self.record_recognition_decision(
                sensor_id,
                outcome="recognized",
                reason=RecognitionBlockReason.TRIGGER_GATE_OPENED,
                owned_codes_seen=owned_overlap,
                trigger_capable_codes=trigger_capable_codes,
                recognized_trigger_codes=recognized_trigger_codes,
                thresholds_used={"requires_trigger_capable_code": True},
                operator_message="A trigger-capable owned code opened recognition.",
            )

        activation = self._activation_slice(
            payload,
            owned_codes=set(owned_codes),
            trigger_capable_codes=trigger_capable_codes,
            recognized_trigger_codes=recognized_trigger_codes,
            code_owners=self._code_owners_by_code(),
        )
        activation_codes = _ordered_unique(activation.get("activation_codes", []))
        context = activation.get("context")
        context = context if isinstance(context, dict) else {}
        if not activation_codes:
            details = {
                "recognized_trigger_codes": sorted(recognized_trigger_codes),
                "owned_overlap": list(owned_overlap),
                "matched_indices": list(context.get("matched_indices", [])),
                "matched_spans": list(context.get("matched_spans", [])),
                "included_count": len(context.get("included_indices", [])),
                "excluded_count": len(context.get("excluded_indices", [])),
                "included_unknown_count": len(
                    context.get("included_unknown_details", [])
                ),
                "excluded_unknown_count": len(
                    context.get("excluded_unknown_details", [])
                ),
            }
            if learn:
                self.record_slice_empty_after_gate(
                    sensor_id,
                    ts=ts,
                    reason=RecognitionBlockReason.ACTIVATION_SLICE_EMPTY,
                    details=details,
                )
            return RecognitionEvaluation(
                sensor_id=sensor_id,
                outcome="slice_empty",
                reason=RecognitionBlockReason.ACTIVATION_SLICE_EMPTY,
                owned_codes_seen=owned_overlap,
                owned_codes=owned_codes,
                trigger_capable_codes=_as_sorted_list(trigger_capable_codes),
                recognized_trigger_codes=_as_sorted_list(recognized_trigger_codes),
                rejected_codes=owned_overlap,
                context=details,
                recognition_mode=recognition_mode,
                severity=DecisionSeverity.WARNING,
                operator_message=(
                    "Recognition opened, but no usable activation slice was found."
                ),
            )

        split_groups = self._door_split_groups_from_payload(model, payload, context)
        mixed_details = self._mixed_door_burst_details(
            model,
            activation_codes,
            ts=ts,
            split_applied=bool(split_groups),
            split_groups=split_groups,
        )
        if mixed_details:
            if learn:
                self._record_mixed_door_burst(model, mixed_details)
            context = {
                **context,
                "mixed_door_burst": dict(mixed_details),
            }

        activation_states: list[str | None] = []
        if not learn:
            activation_states = [
                self.classify_activation_state(sensor_id, group_codes)
                for group_codes in (split_groups or [activation_codes])
            ]
        elif split_groups:
            for group_index, group_codes in enumerate(split_groups):
                activation_states.append(
                    self.ingest_activation(
                        sensor_id,
                        group_codes,
                        ts + group_index * PAIRING_SUBCAPTURE_TS_OFFSET_SEC,
                        context={
                            **context,
                            "split_from_mixed_door_burst": True,
                            "split_group_index": group_index,
                            "split_group_count": len(split_groups),
                        },
                    )
                )
        else:
            activation_states.append(
                self.ingest_activation(sensor_id, activation_codes, ts, context=context)
            )
        return RecognitionEvaluation(
            sensor_id=sensor_id,
            outcome="accepted",
            reason="activation_codes_selected",
            owned_codes_seen=owned_overlap,
            owned_codes=owned_codes,
            trigger_capable_codes=_as_sorted_list(trigger_capable_codes),
            recognized_trigger_codes=_as_sorted_list(recognized_trigger_codes),
            activation_codes=activation_codes,
            representative_variant=activation.get("representative_variant"),
            context=context,
            recognition_mode=recognition_mode,
            operator_message=(
                "Activation codes were accepted for learning."
                if learn
                else "Another bridge already reported this burst; classified without learning."
            ),
            learning_updated=learn,
            activation_states=activation_states,
        )

    def classify_activation_state(self, sensor_id: str, codes: list[str]) -> str | None:
        """Read-only open/closed for one activation, mirroring ingest_activation.

        A burst that still carries both door sides cannot be classified, the
        same as during learning.
        """

        model = self._sensor_models.get(sensor_id)
        if model is None:
            return None
        owned = set(self._owned_codes_for_model(model))
        owned_codes = [code for code in _ordered_unique(codes) if code in owned]
        if not owned_codes:
            return None
        if self._mixed_door_burst_details(model, owned_codes, ts=0.0):
            return None
        bucket = self._match_bucket(model.state_model, set(owned_codes))
        return self.semantic_state_for_bucket(sensor_id, bucket)

    def set_recognition_mode(self, sensor_id: str, mode: str) -> None:
        """Store the current recognition mode for diagnostics."""

        model = self._sensor_models.get(sensor_id)
        if model is None:
            return
        if mode in ("normal", "no_trigger_capable_codes"):
            model.recognition_mode = mode

    def record_recognition_attempt(self, sensor_id: str) -> None:
        """Record that a burst contained owned codes for this sensor."""

        model = self._sensor_models.get(sensor_id)
        if model is None:
            return
        model.total_recognition_attempts += 1

    def record_recognized_burst(self, sensor_id: str) -> None:
        """Record that trigger-capable recognition succeeded.

        This counter tracks the recognition gate only. A burst can count as
        recognized here and still fail to produce a usable activation slice
        later, which is why slice-empty-after-gate is tracked separately.
        """

        model = self._sensor_models.get(sensor_id)
        if model is None:
            return
        model.recognized_bursts_seen += 1
        model.last_recognition_decision = RecognitionDecision(
            outcome="recognized",
            reason=RecognitionBlockReason.TRIGGER_GATE_OPENED,
            selected_codes=_as_sorted_list(model.trigger_capable_codes),
            thresholds_used={"requires_trigger_capable_code": True},
            operator_message="A trigger-capable owned code opened recognition.",
        )

    def record_recognition_decision(
        self,
        sensor_id: str,
        *,
        outcome: str,
        reason: str,
        owned_codes_seen: Iterable[str] = (),
        trigger_capable_codes: Iterable[str] = (),
        recognized_trigger_codes: Iterable[str] = (),
        confidence: float | None = None,
        severity: str = DecisionSeverity.INFO,
        operator_message: str | None = None,
        thresholds_used: Mapping[str, Any] | None = None,
    ) -> None:
        """Attach an observational recognition trace without changing behavior."""

        model = self._sensor_models.get(sensor_id)
        if model is None:
            return
        selected = _ordered_unique(recognized_trigger_codes)
        rejected = [
            code
            for code in _ordered_unique(owned_codes_seen)
            if code not in set(selected)
        ]
        model.last_recognition_decision = RecognitionDecision(
            outcome=outcome,
            reason=reason,
            input_summary={
                "owned_codes_seen": _ordered_unique(owned_codes_seen),
                "trigger_capable_codes": _ordered_unique(trigger_capable_codes),
                "recognition_mode": model.recognition_mode,
            },
            selected_codes=selected,
            rejected_codes=rejected,
            thresholds_used=dict(thresholds_used or {}),
            confidence=confidence,
            severity=severity,
            operator_message=operator_message,
        )

    def record_suppressed_activation(
        self,
        sensor_id: str,
        codes: Iterable[str],
        ts: float,
        reason: str,
    ) -> None:
        """Record a burst that matched owned codes but failed recognition.

        This is diagnostics only. Suppressed bursts must not count as learning
        activations because the trigger-capable recognition gate intentionally
        blocked them.
        """

        model = self._sensor_models.get(sensor_id)
        if model is None:
            return

        model.suppressed_bursts_seen += 1
        model.last_suppressed_codes = _ordered_unique(codes)
        model.last_suppressed_ts = ts
        model.last_suppressed_reason = reason
        if model.last_suppressed_codes:
            best_candidate = max(
                model.last_suppressed_codes,
                key=self._code_quality_score,
            )
            model.last_suppressed_best_candidate = best_candidate
            model.last_suppressed_best_score = round(
                self._code_quality_score(best_candidate),
                3,
            )
        else:
            model.last_suppressed_best_candidate = None
            model.last_suppressed_best_score = None

        trigger_codes, recognition_mode = self._trigger_codes_for_model(model)
        model.suppression_history.append(
            {
                "ts": ts,
                "reason": reason,
                "owned_codes_seen": list(model.last_suppressed_codes),
                "best_candidate": model.last_suppressed_best_candidate,
                "best_score": model.last_suppressed_best_score,
                "recognition_mode": recognition_mode,
                "trigger_capable_codes": _as_sorted_list(trigger_codes),
            }
        )
        model.suppression_history = model.suppression_history[-SUPPRESSION_HISTORY_LIMIT:]
        model.last_recognition_decision = RecognitionDecision(
            outcome="suppressed",
            reason=reason,
            input_summary={
                "owned_codes_seen": list(model.last_suppressed_codes),
                "recognition_mode": recognition_mode,
            },
            selected_codes=[],
            rejected_codes=list(model.last_suppressed_codes),
            thresholds_used={"requires_trigger_capable_code": True},
            severity=DecisionSeverity.WARNING,
            operator_message=(
                "Owned codes were seen, but none opened the recognition gate."
            ),
        )

