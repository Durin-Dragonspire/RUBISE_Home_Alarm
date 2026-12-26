from __future__ import annotations

from collections import Counter, deque
import time
from collections.abc import Iterable, Mapping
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
from .pairing_types import *
from .pairing_types import _as_sorted_list, _effective_type, _ordered_unique, _pattern_key

class AnomalyMixin:
    """Extracted PairingManager responsibility mixin."""

    def update_anomaly_candidates(
        self,
        sensor_id: str,
        activation_codes: list[str],
        ts: float,
    ) -> None:
        """Track recurring non-owned codes as anomaly candidates."""

        model = self._sensor_models.get(sensor_id)
        if model is None:
            return

        for code in _ordered_unique(activation_codes):
            candidate = model.anomaly_candidates.get(code)
            if candidate is None:
                candidate = AnomalyCandidate(code=code, first_seen_ts=ts)
                model.anomaly_candidates[code] = candidate

            candidate.times_seen += 1
            if candidate.first_seen_ts is None:
                candidate.first_seen_ts = ts
            candidate.last_seen_ts = ts
            new_session = (
                candidate.last_session_ts is None
                or ts - candidate.last_session_ts >= ANOMALY_SESSION_GAP_SEC
            )
            if new_session:
                candidate.sessions_seen += 1
                candidate.last_session_ts = ts
                candidate.co_occurs_with_primary += 1

            metrics = self._anomaly_window_metrics(model, candidate)
            auto_classification = self._auto_anomaly_classification(
                model,
                candidate,
                metrics,
            )
            if auto_classification == ANOMALY_CLASS_BATTERY_CANDIDATE:
                candidate.kind_guess = ANOMALY_BATTERY_SUSPECT
            elif auto_classification == ANOMALY_CLASS_TAMPER_CANDIDATE:
                candidate.kind_guess = ANOMALY_TAMPER_SUSPECT
            else:
                candidate.kind_guess = ANOMALY_ASSOCIATED_UNKNOWN

            if candidate.dismissed and self._candidate_materially_changed(candidate):
                candidate.dismissed = False
                candidate.dismissed_at_ts = None
                candidate.dismissed_reason = None
                candidate.dismissed_times_seen = 0
                candidate.dismissed_sessions_seen = 0

            self._sync_candidate_review_indexes(model, candidate)

    def _record_anomaly_activation(
        self,
        model: SensorModel,
        *,
        activation_codes: Iterable[str],
        owned_codes: Iterable[str],
        unknown_codes: Iterable[str],
        ts: float,
        context: Mapping[str, Any] | None = None,
    ) -> None:
        """Record one accepted activation for rolling anomaly evidence."""

        all_codes = _ordered_unique(activation_codes)
        if not all_codes:
            return
        owned_seen = _ordered_unique(owned_codes)
        trigger_seen = _ordered_unique(
            code for code in all_codes if code in model.trigger_capable_codes
        )
        associated_seen = _ordered_unique(
            code for code in all_codes if code in model.associated_codes
        )
        unknown_seen = _ordered_unique(unknown_codes)
        activation_id = f"{int(ts * 1000)}:{_pattern_key(all_codes)}"
        model.anomaly_activation_window.append(
            {
                "activation_id": activation_id,
                "ts": float(ts),
                "activation_codes": list(all_codes),
                "owned_codes_seen": list(owned_seen),
                "trigger_capable_codes_seen": list(trigger_seen),
                "associated_codes_seen": list(associated_seen),
                "unknown_codes_seen": list(unknown_seen),
                "all_codes_seen": list(all_codes),
                "representative_variant": (context or {}).get("representative_variant"),
                "state": model.state_model.last_semantic_state,
            }
        )

    def _anomaly_window_metrics(
        self,
        model: SensorModel,
        candidate: AnomalyCandidate,
    ) -> dict[str, Any]:
        """Compute rolling evidence for a candidate across accepted activations."""

        entries = [
            entry
            for entry in model.anomaly_activation_window
            if isinstance(entry, dict)
        ]
        window_size = len(entries)
        code = candidate.code
        present_entries = []
        trigger_overlap = 0
        owned_overlap = 0
        independent = 0
        timestamps = []
        for entry in entries:
            all_codes = set(_ordered_unique(
                entry.get("all_codes_seen")
                or entry.get("activation_codes")
                or entry.get("codes")
                or []
            ))
            if code not in all_codes:
                continue
            present_entries.append(entry)
            trigger_codes = set(_ordered_unique(entry.get("trigger_capable_codes_seen") or []))
            owned_codes = set(_ordered_unique(entry.get("owned_codes_seen") or []))
            if trigger_codes:
                trigger_overlap += 1
            else:
                independent += 1
            if owned_codes:
                owned_overlap += 1
            ts = entry.get("ts")
            if isinstance(ts, (int, float)):
                timestamps.append(float(ts))

        present_count = len(present_entries)
        return {
            "window_size": window_size,
            "window_present_count": present_count,
            "window_presence_ratio": round(present_count / window_size, 3) if window_size else 0.0,
            "window_trigger_overlap_count": trigger_overlap,
            "window_trigger_overlap_ratio": round(trigger_overlap / present_count, 3) if present_count else 0.0,
            "window_owned_overlap_count": owned_overlap,
            "window_owned_overlap_ratio": round(owned_overlap / present_count, 3) if present_count else 0.0,
            "window_independent_count": independent,
            "window_independent_ratio": round(independent / present_count, 3) if present_count else 0.0,
            "first_seen_in_window_ts": min(timestamps) if timestamps else None,
            "last_seen_in_window_ts": max(timestamps) if timestamps else None,
        }

    def _auto_anomaly_classification(
        self,
        model: SensorModel,
        candidate: AnomalyCandidate,
        metrics: Mapping[str, Any],
    ) -> str:
        """Classify automatic anomaly evidence without confirming a kind."""

        if candidate.associated:
            return ANOMALY_CLASS_CONFIRMED_NON_TRIGGERING
        if candidate.owner_conflict or candidate.code in model.trigger_capable_codes:
            return ANOMALY_CLASS_UNKNOWN

        window_size = int(metrics.get("window_size", 0) or 0)
        present_count = int(metrics.get("window_present_count", 0) or 0)
        presence_ratio = float(metrics.get("window_presence_ratio", 0.0) or 0.0)
        trigger_overlap_ratio = float(metrics.get("window_trigger_overlap_ratio", 0.0) or 0.0)
        independent_ratio = float(metrics.get("window_independent_ratio", 0.0) or 0.0)
        state_codes = (
            (
                set(model.state_model.bucket_a_codes)
                | set(model.state_model.bucket_b_codes)
                | set(model.state_model.seed_bucket_a_codes)
                | set(model.state_model.seed_bucket_b_codes)
            )
            if model.state_model.kind == STATE_KIND_TWO_STATE
            or model.state_model.bucket_assignment_locked
            else set()
        )

        if (
            candidate.kind_guess == ANOMALY_TAMPER_SUSPECT
            and window_size >= 30
            and present_count >= 8
            and presence_ratio >= 0.20
            and trigger_overlap_ratio >= 0.80
            and independent_ratio <= 0.10
            and candidate.code not in state_codes
        ):
            return ANOMALY_CLASS_TAMPER_CANDIDATE
        # No battery guess: RF evidence cannot tell a battery report from any
        # other status companion, so those codes stay "possible status".
        if (
            window_size >= 20
            and present_count >= 6
            and presence_ratio >= 0.20
            and trigger_overlap_ratio >= 0.70
            and independent_ratio <= 0.20
        ):
            return ANOMALY_CLASS_STATUS_CANDIDATE
        if window_size >= 10 and present_count >= 3 and presence_ratio >= 0.10:
            return ANOMALY_CLASS_COMPANION_CANDIDATE
        return ANOMALY_CLASS_UNKNOWN

    def _suggested_non_triggering_kind(self, candidate: AnomalyCandidate) -> str:
        """Map internal anomaly guesses onto user-facing non-triggering code kinds."""

        if candidate.associated and candidate.associated_kind in VALID_NON_TRIGGERING_KINDS:
            return candidate.associated_kind
        return NON_TRIGGERING_KIND_UNKNOWN_SECONDARY

    def _display_kind_for_anomaly(
        self,
        candidate: AnomalyCandidate,
        auto_classification: str,
    ) -> str:
        """Return a user-facing, non-confirming classification label key."""

        if candidate.associated and candidate.associated_kind in VALID_NON_TRIGGERING_KINDS:
            return candidate.associated_kind
        if auto_classification == ANOMALY_CLASS_BATTERY_CANDIDATE:
            return DISPLAY_KIND_BATTERY_STATUS_COMPANION
        if auto_classification == ANOMALY_CLASS_TAMPER_CANDIDATE:
            return DISPLAY_KIND_TAMPER_STATUS_COMPANION
        if auto_classification == ANOMALY_CLASS_STATUS_CANDIDATE:
            return DISPLAY_KIND_STATUS_COMPANION
        if auto_classification == ANOMALY_CLASS_COMPANION_CANDIDATE:
            return DISPLAY_KIND_COMPANION_CANDIDATE
        return DISPLAY_KIND_UNKNOWN_COMPANION

    def _candidate_materially_changed(self, candidate: AnomalyCandidate) -> bool:
        """Report whether new evidence has arrived since the last dismissal."""

        return (
            candidate.times_seen > max(0, candidate.dismissed_times_seen)
            or candidate.sessions_seen > max(0, candidate.dismissed_sessions_seen)
        )

    def _candidate_review_state(self, candidate: AnomalyCandidate) -> str:
        """Return the operator-facing review state for one anomaly candidate."""

        if candidate.associated:
            return "associated"
        if candidate.dismissed and not self._candidate_materially_changed(candidate):
            return "dismissed"
        return "unresolved"

    def _sync_candidate_review_indexes(
        self,
        model: SensorModel,
        candidate: AnomalyCandidate,
    ) -> None:
        """Keep compact associated/dismissed indexes aligned with raw anomaly evidence."""

        if candidate.associated:
            model.associated_codes[candidate.code] = {
                "code": candidate.code,
                "kind": self._suggested_non_triggering_kind(candidate),
                "first_seen_ts": candidate.first_seen_ts,
                "last_seen_ts": candidate.last_seen_ts,
                "count": candidate.times_seen,
                "associated_at_ts": candidate.associated_at_ts,
            }
        else:
            model.associated_codes.pop(candidate.code, None)

        if candidate.dismissed and not self._candidate_materially_changed(candidate):
            model.dismissed_anomalies[candidate.code] = {
                "code": candidate.code,
                "dismissed_at_ts": candidate.dismissed_at_ts,
                "reason": candidate.dismissed_reason or "user_dismissed",
                "times_seen": candidate.dismissed_times_seen,
                "sessions_seen": candidate.dismissed_sessions_seen,
            }
        else:
            model.dismissed_anomalies.pop(candidate.code, None)

    def _candidate_review_reason(
        self,
        candidate: AnomalyCandidate,
        review_state: str,
        auto_classification: str = ANOMALY_CLASS_UNKNOWN,
    ) -> str:
        """Produce a concise plain-language reason for the current review state."""

        if review_state == "associated":
            return (
                "This code was explicitly associated with the sensor as a non-triggering "
                "secondary signal."
            )
        if review_state == "dismissed":
            return (
                "This anomaly was dismissed and stays hidden until new evidence appears."
            )
        if candidate.owner_conflict:
            return (
                "This code also appears related to another sensor, so RF Bridge keeps it "
                "out of the trigger path."
            )
        if auto_classification == ANOMALY_CLASS_BATTERY_CANDIDATE:
            return (
                "This code has rolling-window evidence of a possible battery/status "
                "companion, but it is not confirmed as battery and cannot trigger."
            )
        if auto_classification == ANOMALY_CLASS_TAMPER_CANDIDATE:
            return (
                "This code has rolling-window evidence of a possible tamper/status "
                "companion, but it is not confirmed as tamper and cannot trigger."
            )
        if auto_classification == ANOMALY_CLASS_STATUS_CANDIDATE:
            return (
                "This code appears with trusted activity like a possible status or "
                "companion code. RF Bridge keeps it out of the trigger path."
            )
        if auto_classification == ANOMALY_CLASS_COMPANION_CANDIDATE:
            return (
                "This code appears repeatedly in the accepted activation window as a "
                "possible companion, but it is not trusted to trigger."
            )
        return (
            "This code appears near known sensor activity, but it does not match the "
            "trusted trigger-capable pattern."
        )

    def _candidate_review_actions(
        self, candidate: AnomalyCandidate, review_state: str
    ) -> list[str]:
        """Return the safe actions available for one anomaly item."""

        if review_state == "associated":
            return ["mark_kind", "unassociate_code"]
        if review_state == "dismissed":
            return ["undismiss_anomaly"]
        return [
            "associate_non_triggering",
            "dismiss_anomaly",
            "leave_for_learning",
        ]

    def _get_review_candidate(
        self, sensor_id: str, code: str
    ) -> tuple[SensorModel | None, AnomalyCandidate | None]:
        """Resolve a reviewable anomaly candidate from live evidence or stored metadata."""

        model = self._sensor_models.get(sensor_id)
        if model is None:
            return None, None

        candidate = model.anomaly_candidates.get(code)
        if candidate is not None:
            return model, candidate

        if code in model.associated_codes or code in model.dismissed_anomalies:
            candidate = AnomalyCandidate(code=code)
            associated = model.associated_codes.get(code)
            if isinstance(associated, dict):
                candidate.associated = True
                candidate.associated_kind = normalize_non_triggering_kind(
                    associated.get("kind")
                )
                if isinstance(associated.get("associated_at_ts"), (int, float)):
                    candidate.associated_at_ts = float(associated["associated_at_ts"])
                if isinstance(associated.get("first_seen_ts"), (int, float)):
                    candidate.first_seen_ts = float(associated["first_seen_ts"])
                if isinstance(associated.get("last_seen_ts"), (int, float)):
                    candidate.last_seen_ts = float(associated["last_seen_ts"])
                if isinstance(associated.get("count"), int):
                    candidate.times_seen = associated["count"]
            dismissed = model.dismissed_anomalies.get(code)
            if isinstance(dismissed, dict):
                candidate.dismissed = True
                if isinstance(dismissed.get("dismissed_at_ts"), (int, float)):
                    candidate.dismissed_at_ts = float(dismissed["dismissed_at_ts"])
                candidate.dismissed_reason = str(
                    dismissed.get("reason") or "user_dismissed"
                )
                if isinstance(dismissed.get("times_seen"), int):
                    candidate.dismissed_times_seen = dismissed["times_seen"]
                    candidate.times_seen = max(candidate.times_seen, dismissed["times_seen"])
                if isinstance(dismissed.get("sessions_seen"), int):
                    candidate.dismissed_sessions_seen = dismissed["sessions_seen"]
                    candidate.sessions_seen = max(
                        candidate.sessions_seen, dismissed["sessions_seen"]
                    )
            model.anomaly_candidates[code] = candidate
            return model, candidate

        return model, None

    def dismiss_anomaly(
        self,
        sensor_id: str,
        code: str,
        *,
        reason: str = "user_dismissed",
        ts: float | None = None,
    ) -> dict[str, Any] | None:
        """Dismiss one anomaly without deleting its raw evidence or trusting it."""

        model, candidate = self._get_review_candidate(sensor_id, code)
        if model is None or candidate is None:
            return None

        candidate.associated = False
        candidate.dismissed = True
        candidate.dismissed_at_ts = float(ts if ts is not None else time.time())
        candidate.dismissed_reason = str(reason or "user_dismissed")
        candidate.dismissed_times_seen = candidate.times_seen
        candidate.dismissed_sessions_seen = candidate.sessions_seen
        self._sync_candidate_review_indexes(model, candidate)
        return self._anomaly_summary(candidate, model)

    def undismiss_anomaly(self, sensor_id: str, code: str) -> dict[str, Any] | None:
        """Restore a dismissed anomaly so it appears in unresolved review again."""

        model, candidate = self._get_review_candidate(sensor_id, code)
        if model is None or candidate is None:
            return None

        candidate.dismissed = False
        candidate.dismissed_at_ts = None
        candidate.dismissed_reason = None
        candidate.dismissed_times_seen = 0
        candidate.dismissed_sessions_seen = 0
        self._sync_candidate_review_indexes(model, candidate)
        return self._anomaly_summary(candidate, model)

    def associate_non_triggering(
        self,
        sensor_id: str,
        code: str,
        *,
        kind: str | None = None,
        ts: float | None = None,
    ) -> dict[str, Any] | None:
        """Mark an anomaly as a known non-triggering companion code."""

        model, candidate = self._get_review_candidate(sensor_id, code)
        if model is None or candidate is None:
            return None

        candidate.associated = True
        candidate.associated_kind = normalize_non_triggering_kind(
            kind or self._suggested_non_triggering_kind(candidate)
        )
        candidate.associated_at_ts = float(ts if ts is not None else time.time())
        candidate.dismissed = False
        candidate.dismissed_at_ts = None
        candidate.dismissed_reason = None
        candidate.dismissed_times_seen = 0
        candidate.dismissed_sessions_seen = 0
        self._sync_candidate_review_indexes(model, candidate)
        return self._anomaly_summary(candidate, model)

    def unassociate_code(self, sensor_id: str, code: str) -> dict[str, Any] | None:
        """Remove a manual non-triggering association while keeping the raw evidence."""

        model, candidate = self._get_review_candidate(sensor_id, code)
        if model is None or candidate is None:
            return None

        candidate.associated = False
        candidate.associated_at_ts = None
        candidate.associated_kind = self._suggested_non_triggering_kind(candidate)
        self._sync_candidate_review_indexes(model, candidate)
        return self._anomaly_summary(candidate, model)

    def mark_associated_kind(
        self, sensor_id: str, code: str, kind: str
    ) -> dict[str, Any] | None:
        """Change the user-facing kind of an associated non-triggering code."""

        model, candidate = self._get_review_candidate(sensor_id, code)
        if model is None or candidate is None or not candidate.associated:
            return None

        candidate.associated_kind = normalize_non_triggering_kind(kind)
        self._sync_candidate_review_indexes(model, candidate)
        return self._anomaly_summary(candidate, model)

    def dismiss_all_anomalies(self, sensor_id: str | None = None) -> int:
        """Dismiss every unresolved anomaly for one sensor or for the whole manager."""

        targets = [sensor_id] if sensor_id else list(self._sensor_models.keys())
        updated = 0
        now_ts = time.time()
        for target_sensor_id in targets:
            model = self._sensor_models.get(target_sensor_id)
            if model is None:
                continue
            for candidate in model.anomaly_candidates.values():
                if self._candidate_review_state(candidate) != "unresolved":
                    continue
                candidate.dismissed = True
                candidate.dismissed_at_ts = now_ts
                candidate.dismissed_reason = "user_dismissed_all"
                candidate.dismissed_times_seen = candidate.times_seen
                candidate.dismissed_sessions_seen = candidate.sessions_seen
                self._sync_candidate_review_indexes(model, candidate)
                updated += 1
        return updated


    def _anomaly_trigger_blocked_codes(self, model: SensorModel) -> set[str]:
        """Return codes that must stay out of automatic trigger authority."""

        return (
            set(model.anomaly_candidates)
            | set(model.associated_codes)
            | set(model.dismissed_anomalies)
        )

    def allow_codes_to_trigger(self, sensor_id: str, codes: Iterable[str]) -> None:
        """Drop earlier companion reviews of codes the user made primary."""

        model = self._sensor_models.get(sensor_id)
        if model is None:
            return
        for code in codes:
            model.anomaly_candidates.pop(code, None)
            model.associated_codes.pop(code, None)
            model.dismissed_anomalies.pop(code, None)

    def _code_blocks_auto_trigger(self, model: SensorModel, code: str) -> bool:
        """Return whether a code is under anomaly/non-triggering review."""

        attributes = model.__dict__
        if "_rf_trigger_blocked" in attributes:
            blocked = attributes["_rf_trigger_blocked"]
            if blocked is None:
                blocked = frozenset(self._anomaly_trigger_blocked_codes(model))
                attributes["_rf_trigger_blocked"] = blocked
            return code in blocked
        return code in self._anomaly_trigger_blocked_codes(model)

    def _anomaly_association_rate(self, candidate: AnomalyCandidate) -> float:
        """Return how often an anomaly candidate appears with primary codes."""

        return candidate.co_occurs_with_primary / max(1, candidate.sessions_seen)

    def _anomaly_summary(
        self,
        candidate: AnomalyCandidate,
        model: SensorModel | None = None,
    ) -> dict[str, Any]:
        """Project one anomaly candidate into safe review state for diagnostics/UI."""

        association_rate = round(self._anomaly_association_rate(candidate), 3)
        metrics = self._anomaly_window_metrics(model, candidate) if model else {}
        auto_classification = (
            self._auto_anomaly_classification(model, candidate, metrics)
            if model
            else ANOMALY_CLASS_UNKNOWN
        )
        review_state = self._candidate_review_state(candidate)
        auto_promotable = auto_classification in {
            ANOMALY_CLASS_COMPANION_CANDIDATE,
            ANOMALY_CLASS_STATUS_CANDIDATE,
            ANOMALY_CLASS_BATTERY_CANDIDATE,
            ANOMALY_CLASS_TAMPER_CANDIDATE,
        }
        promotable = (
            review_state == "unresolved"
            and auto_promotable
            and not candidate.owner_conflict
        )
        suggested_kind = self._suggested_non_triggering_kind(candidate)
        display_kind = self._display_kind_for_anomaly(
            candidate,
            auto_classification,
        )
        classification_source = (
            "manual_association"
            if review_state == "associated"
            else (
                "auto_window_evidence"
                if auto_classification
                not in (ANOMALY_CLASS_UNKNOWN, ANOMALY_CLASS_CONFIRMED_NON_TRIGGERING)
                else "insufficient_window_evidence"
            )
        )
        summary = candidate.serialize()
        summary.update(
            {
                **metrics,
                "association_rate": association_rate,
                "promotable": promotable,
                "session_gap_seconds": ANOMALY_SESSION_GAP_SEC,
                "suggested_kind": suggested_kind,
                "display_kind": display_kind,
                "confirmed_kind": candidate.associated_kind if review_state == "associated" else None,
                "auto_classification": auto_classification,
                "classification_source": classification_source,
                "classification": display_kind,
                "review_state": review_state,
                "status": review_state,
                "trigger_capable": False,
                "associated": review_state == "associated",
                "dismissed": review_state == "dismissed",
                "severity": "warning" if review_state == "unresolved" else "info",
                "reason": self._candidate_review_reason(
                    candidate,
                    review_state,
                    auto_classification,
                ),
                "effect": "This code does not trigger the alarm.",
                "recommended_action": (
                    "Associate as non-triggering code or dismiss if irrelevant."
                    if review_state == "unresolved"
                    else (
                        "Change the associated kind or remove the association."
                        if review_state == "associated"
                        else "Restore the anomaly if it should be reviewed again."
                    )
                ),
                "actions": self._candidate_review_actions(candidate, review_state),
            }
        )
        return summary

    def _all_anomaly_summaries(self, sensor_id: str) -> list[dict[str, Any]]:
        """Return sorted anomaly summaries for one sensor model."""

        model = self._sensor_models.get(sensor_id)
        if model is None:
            return []
        activations_seen = max(1, model.behavior_evidence.activations_seen)
        return sorted(
            (
                {
                    **self._anomaly_summary(candidate, model),
                    "primary_ratio": round(
                        candidate.times_seen / max(1, activations_seen),
                        3,
                    ),
                }
                for candidate in model.anomaly_candidates.values()
            ),
            key=lambda item: (item["sessions_seen"], item["times_seen"]),
            reverse=True,
        )

