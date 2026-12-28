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

class ActivationSliceMixin:
    """Extracted PairingManager responsibility mixin."""
    # _mixed_door_burst_details lives in OwnershipMixin.

    def _record_mixed_door_burst(
        self,
        model: SensorModel,
        details: Mapping[str, Any],
    ) -> None:
        """Store diagnostics for an ambiguous mixed-side door burst."""

        model.mixed_door_burst_count += 1
        model.last_mixed_door_burst = dict(details)

    def _door_split_groups_from_payload(
        self,
        model: SensorModel,
        payload: list[dict[str, Any]],
        context: Mapping[str, Any],
    ) -> list[list[str]]:
        """Split an ordered mixed door payload into side-specific code groups."""

        if not self._is_door_candidate_model(model):
            return []

        included_indices = context.get("included_indices", [])
        if not isinstance(included_indices, list):
            return []

        ordered_items: list[str] = []
        for index in included_indices:
            if not isinstance(index, int) or index < 0 or index >= len(payload):
                continue
            frame = payload[index]
            if isinstance(frame, Mapping) and isinstance(frame.get("v"), str):
                ordered_items.append(str(frame["v"]))

        if not ordered_items:
            return []

        sides_seen = {
            side
            for code in ordered_items
            if (side := self._door_side_for_code(model, code)) in (BUCKET_A, BUCKET_B)
        }
        if not ({BUCKET_A, BUCKET_B} <= sides_seen):
            return []

        groups: list[dict[str, Any]] = []
        current_side: str | None = None
        current_codes: list[str] = []
        pending_prefix: list[str] = []

        def finalize() -> None:
            """Close the current ordered door-side group."""

            nonlocal current_codes, current_side
            if current_codes and current_side in (BUCKET_A, BUCKET_B):
                groups.append(
                    {
                        "side": current_side,
                        "codes": _ordered_unique(current_codes),
                    }
                )
            current_codes = []
            current_side = None

        for code in ordered_items:
            side = self._door_side_for_code(model, code)
            if side in (BUCKET_A, BUCKET_B):
                if current_side is None:
                    current_side = side
                    current_codes = pending_prefix + [code]
                    pending_prefix = []
                elif side != current_side:
                    finalize()
                    current_side = side
                    current_codes = [code]
                else:
                    current_codes.append(code)
                continue

            if current_side is None:
                pending_prefix.append(code)
            else:
                current_codes.append(code)

        finalize()

        if pending_prefix and groups:
            groups[0]["codes"] = _ordered_unique(pending_prefix + groups[0]["codes"])

        group_sides = [group["side"] for group in groups]
        if len(groups) <= 1 or len(set(group_sides)) < 2:
            return []
        return [list(group["codes"]) for group in groups if group.get("codes")]

    def _activation_slice(
        self,
        payload: list[dict[str, Any]],
        *,
        owned_codes: set[str],
        trigger_capable_codes: set[str],
        recognized_trigger_codes: set[str],
        code_owners: dict[str, set[str]],
    ) -> dict[str, Any]:
        """Build the sensor-specific activation slice for one recognized burst."""

        matched_indices = [
            index
            for index, frame in enumerate(payload)
            if frame.get("v") in recognized_trigger_codes
        ]
        if not matched_indices:
            return {
                "activation_codes": [],
                "representative_variant": None,
                "context": {
                    "matched_indices": [],
                    "matched_spans": [],
                    "included_indices": [],
                    "excluded_indices": [],
                    "owned_elsewhere": [],
                    "associated_unknown_candidates": [],
                    "included_unknown_details": [],
                    "excluded_unknown_details": [],
                    "trigger_capable_included": [],
                    "associated_only_included": [],
                    "recognition_gate": {
                        "requires_trigger_capable_code": True,
                        "satisfied": False,
                        "gate_openers": [],
                        "reason": "no_trigger_capable_code_in_burst",
                    },
                },
            }

        matched_indices = sorted(matched_indices)
        matched_spans: list[tuple[int, int]] = []
        span_start = matched_indices[0]
        span_end = matched_indices[0]
        for index in matched_indices[1:]:
            if index - span_end <= ACTIVATION_ASSOCIATION_MAX_DISTANCE:
                span_end = index
                continue
            matched_spans.append((span_start, span_end))
            span_start = index
            span_end = index
        matched_spans.append((span_start, span_end))

        code_positions: dict[str, list[int]] = {}
        for index, frame in enumerate(payload):
            code = frame.get("v")
            if isinstance(code, str) and code:
                code_positions.setdefault(code, []).append(index)

        included_indices: set[int] = set(matched_indices)
        excluded_indices: set[int] = set()
        owned_elsewhere: list[dict[str, Any]] = []
        included_unknown_details: list[dict[str, Any]] = []
        excluded_unknown_details: list[dict[str, Any]] = []

        for index, frame in enumerate(payload):
            code = frame.get("v")
            if not code:
                continue

            if code in trigger_capable_codes:
                included_indices.add(index)
                continue

            min_distance = min(
                abs(index - matched_index) for matched_index in matched_indices
            )
            within_owned_span = any(
                start - ACTIVATION_ASSOCIATION_SPAN_MARGIN
                <= index
                <= end + ACTIVATION_ASSOCIATION_SPAN_MARGIN
                for start, end in matched_spans
            )

            if code in owned_codes:
                if (
                    min_distance <= ACTIVATION_ASSOCIATION_MAX_DISTANCE
                    or within_owned_span
                ):
                    included_indices.add(index)
                else:
                    excluded_indices.add(index)
                continue

            owners = sorted(code_owners.get(code, set()))
            if owners:
                excluded_indices.add(index)
                owned_elsewhere.append(
                    {
                        "code": code,
                        "index": index,
                        "owners": owners,
                        "reason": "owned_by_other_sensor",
                    }
                )
                continue

            if min_distance > ACTIVATION_ASSOCIATION_MAX_DISTANCE:
                excluded_indices.add(index)
                excluded_unknown_details.append(
                    {
                        "code": code,
                        "index": index,
                        "min_distance": min_distance,
                        "score": 0,
                        "reasons": ["too_far_from_owned_match"],
                    }
                )
                continue

            adjacent_owned_hits = sum(
                1
                for matched_index in matched_indices
                if abs(index - matched_index) <= 1
            )
            repeated_near_owned = sum(
                1
                for candidate_index in code_positions.get(code, [])
                if min(
                    abs(candidate_index - matched_index)
                    for matched_index in matched_indices
                )
                <= ACTIVATION_ASSOCIATION_MAX_DISTANCE
            )

            score = 0
            reasons: list[str] = []
            if min_distance == 1:
                score += 2
                reasons.append("adjacent_to_owned_match")
            elif min_distance == 2:
                score += 1
                reasons.append("near_owned_match")
            if within_owned_span:
                score += 1
                reasons.append("within_owned_span")
            if adjacent_owned_hits >= 2:
                score += 1
                reasons.append("touches_multiple_owned_matches")
            if repeated_near_owned >= 2:
                score += 1
                reasons.append("repeats_near_owned_matches")

            detail = {
                "code": code,
                "index": index,
                "min_distance": min_distance,
                "score": score,
                "reasons": reasons,
            }

            if score >= ACTIVATION_ASSOCIATION_MIN_UNKNOWN_SCORE:
                included_indices.add(index)
                included_unknown_details.append(detail)
            else:
                excluded_indices.add(index)
                detail["reasons"] = reasons or ["weak_association"]
                excluded_unknown_details.append(detail)

        ordered_indices = sorted(included_indices)
        activation_codes = [
            payload[index].get("v")
            for index in ordered_indices
            if payload[index].get("v")
        ]
        representative_variant = next(
            (
                payload[index].get("v")
                for index in ordered_indices
                if payload[index].get("v") in trigger_capable_codes
            ),
            next(
                (
                    payload[index].get("v")
                    for index in ordered_indices
                    if payload[index].get("v") in owned_codes
                ),
                None,
            ),
        )
        trigger_capable_included = [
            payload[index].get("v")
            for index in ordered_indices
            if payload[index].get("v") in trigger_capable_codes
        ]
        associated_only_included = [
            payload[index].get("v")
            for index in ordered_indices
            if payload[index].get("v") in owned_codes
            and payload[index].get("v") not in trigger_capable_codes
        ]

        return {
            "activation_codes": activation_codes,
            "representative_variant": representative_variant,
            "context": {
                "matched_indices": matched_indices,
                "matched_spans": [
                    {"start": start, "end": end}
                    for start, end in matched_spans
                ],
                "included_indices": ordered_indices,
                "excluded_indices": sorted(excluded_indices),
                "owned_elsewhere": owned_elsewhere,
                "associated_unknown_candidates": list(
                    dict.fromkeys(
                        detail["code"] for detail in included_unknown_details
                    )
                ),
                "included_unknown_details": included_unknown_details,
                "excluded_unknown_details": excluded_unknown_details,
                "trigger_capable_included": list(
                    dict.fromkeys(trigger_capable_included)
                ),
                "associated_only_included": list(
                    dict.fromkeys(associated_only_included)
                ),
                "recognition_gate": {
                    "requires_trigger_capable_code": True,
                    "satisfied": bool(recognized_trigger_codes),
                    "gate_openers": sorted(recognized_trigger_codes),
                    "reason": (
                        "trigger_capable_code_present"
                        if recognized_trigger_codes
                        else "no_trigger_capable_code_in_burst"
                    ),
                },
            },
        }

