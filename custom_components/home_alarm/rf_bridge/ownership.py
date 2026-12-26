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

class OwnershipMixin:
    """Extracted PairingManager responsibility mixin."""

    def _normalize_existing_ownership(
        self,
        existing_sensor_ownership: Mapping[str, dict[str, Iterable[str]]],
    ) -> dict[str, dict[str, set[str]]]:
        """Normalize the current ownership map used for duplicate detection."""

        return {
            sensor_id: self._normalize_ownership(ownership)
            for sensor_id, ownership in existing_sensor_ownership.items()
        }

    def _normalize_ownership(
        self,
        ownership: Mapping[str, Iterable[str]] | None,
    ) -> dict[str, set[str]]:
        """Build canonical ownership plus trigger-authority sets.

        Ownership answers "does this code belong to the sensor at all?" Trigger
        authority answers "is this code trusted enough to wake the sensor on its
        own during runtime recognition?"
        """

        ownership = ownership or {}
        primary_codes = set(
            _ordered_unique(
                ownership.get("primary_codes", ownership.get("signature", []))
            )
        )
        baseline_codes = set(
            _ordered_unique(
                ownership.get("baseline", ownership.get("baseline_codes", []))
            )
        )
        secondary_codes = set(
            _ordered_unique(ownership.get("secondary_codes", []))
        ) or (baseline_codes - primary_codes)
        background_baseline = set(
            _ordered_unique(
                ownership.get(
                    "background_baseline",
                    ownership.get("background_codes", []),
                )
            )
        )
        if not background_baseline:
            background_baseline = set(baseline_codes)
        if not baseline_codes:
            baseline_codes = set(primary_codes) | set(secondary_codes)
        owned_codes = set(primary_codes) | set(secondary_codes)
        trigger_capable_codes = set(
            _ordered_unique(ownership.get("trigger_capable_codes", []))
        ) & owned_codes
        return {
            "primary_codes": primary_codes,
            "secondary_codes": secondary_codes,
            "background_baseline": background_baseline or set(baseline_codes),
            "trigger_capable_codes": trigger_capable_codes,
        }

    def _ownership_claims(
        self,
        existing_sensor_ownership: Mapping[str, dict[str, Iterable[str]]],
        *,
        ignore_sensor_id: str | None = None,
    ) -> dict[str, dict[str, set[str]]]:
        """Return what each paired sensor claims today, stored and live.

        primary_codes: codes that can trigger or identify the sensor, from the
        stored record and the live model (door seed codes included).
        secondary_codes: codes paired as non-triggering companions.
        learned_codes: companions the live model associated after pairing.
        They can never trigger (anomaly-reviewed codes stay trigger-blocked),
        so they only produce a warning and never block another pairing.
        """

        claims: dict[str, dict[str, set[str]]] = {}
        for sensor_id, ownership in self._normalize_existing_ownership(
            existing_sensor_ownership
        ).items():
            if sensor_id == ignore_sensor_id:
                continue
            primary = set(ownership["primary_codes"]) | set(ownership["trigger_capable_codes"])
            secondary = set(ownership["secondary_codes"])
            learned: set[str] = set()
            model = self._sensor_models.get(sensor_id)
            if model is not None:
                primary |= model.primary_codes & model.trigger_capable_codes
                primary |= self._trigger_codes_for_model(model)[0]
                learned = (model.primary_codes | model.secondary_codes) - primary - secondary
            claims[sensor_id] = {
                "primary_codes": primary,
                "secondary_codes": secondary - primary,
                "learned_codes": learned,
            }
        return claims

    def detect_ownership_conflict(
        self,
        codes: Iterable[str],
        existing_sensor_ownership: Mapping[str, dict[str, Iterable[str]]],
        *,
        ignore_sensor_id: str | None = None,
    ) -> tuple[str | None, str | None]:
        """Return (sensor_id, reason) when codes that would trigger a new or
        edited sensor are already owned by another sensor."""

        incoming = set(_ordered_unique(codes))
        for sensor_id, claims in self._ownership_claims(
            existing_sensor_ownership, ignore_sensor_id=ignore_sensor_id
        ).items():
            if incoming & claims["primary_codes"]:
                return sensor_id, "primary_overlap"
            if incoming & claims["secondary_codes"]:
                return sensor_id, "secondary_overlap"
        return None, None

    def shared_ownership_codes(
        self,
        codes: Iterable[str],
        existing_sensor_ownership: Mapping[str, dict[str, Iterable[str]]],
        *,
        ignore_sensor_id: str | None = None,
    ) -> list[dict[str, Any]]:
        """List non-triggering codes that other sensors also own (warning only)."""

        incoming = _ordered_unique(codes)
        owners: dict[str, list[str]] = {}
        for sensor_id, claims in self._ownership_claims(
            existing_sensor_ownership, ignore_sensor_id=ignore_sensor_id
        ).items():
            owned = (
                claims["primary_codes"] | claims["secondary_codes"] | claims["learned_codes"]
            )
            for code in incoming:
                if code in owned:
                    owners.setdefault(code, []).append(sensor_id)
        return [
            {"code": code, "sensor_ids": sorted(owners[code])}
            for code in incoming
            if code in owners
        ]

    def _normalize_user_type(self, sensor_type: str | None) -> str | None:
        """Normalize user-supplied sensor type values for model storage."""

        if sensor_type in (SENSOR_TYPE_DOOR, SENSOR_TYPE_PIR, SENSOR_TYPE_REMOTE):
            return sensor_type
        return None

    def _owned_codes_for_model(self, model: SensorModel) -> list[str]:
        """Return all currently owned codes for one sensor model."""

        return _ordered_unique(list(model.primary_codes) + list(model.secondary_codes))

    def _code_owners_by_code(self) -> dict[str, set[str]]:
        """Build a reverse lookup from raw RF code to owning sensor IDs."""

        owners: dict[str, set[str]] = {}
        for sensor_id, model in self._sensor_models.items():
            for code in self._owned_codes_for_model(model):
                owners.setdefault(code, set()).add(sensor_id)
        return owners

    def _trigger_codes_for_model(self, model: SensorModel) -> tuple[set[str], str]:
        """Resolve the trigger-capable code set and recognition mode."""

        owned_codes = set(self._owned_codes_for_model(model))
        trigger_codes = {
            code for code in model.trigger_capable_codes if code in owned_codes
        }
        if self._is_door_candidate_model(model):
            trigger_codes.update(self._door_seed_trigger_codes(model) & owned_codes)
            if self._door_sides_arrive_together(model):
                # The paired sides are wrong, so the real open code may have
                # been filed as a companion. It must be able to trigger.
                blocked = self._anomaly_trigger_blocked_codes(model)
                trigger_codes.update(
                    code
                    for code in owned_codes - blocked
                    if not self._is_low_information_code(code)
                )
        if trigger_codes:
            return trigger_codes, "normal"

        return set(), "no_trigger_capable_codes"

    def _is_door_candidate_model(self, model: SensorModel) -> bool:
        """Return True when a model has both seeded door sides."""

        state_model = model.state_model
        return bool(
            state_model.seed_bucket_a_codes
            and state_model.seed_bucket_b_codes
        )

    def _door_sides_arrive_together(self, model: SensorModel) -> bool:
        """Return True when the two paired sides mostly come in one burst.

        Open and closed are separate transmissions. Sides that keep arriving
        together mean pairing picked a code that both of them carry.
        """

        if (
            not self._is_door_candidate_model(model)
            or model.mixed_door_burst_count < MIN_SHARED_SIDE_BURSTS
        ):
            return False
        seen_a, seen_b = (
            max(
                evidence.times_seen_total if (evidence := model.code_evidence.get(code)) else 0
                for code in seeds
            )
            for seeds in (
                model.state_model.seed_bucket_a_codes,
                model.state_model.seed_bucket_b_codes,
            )
        )
        return model.mixed_door_burst_count >= min(seen_a, seen_b) * SHARED_SIDE_BURST_RATIO

    def _door_state_is_unclear(self, model: SensorModel) -> bool:
        """Return True when automatic open/closed must not be reported."""

        return (
            model.state_model.semantic_mapping_source != SEMANTIC_MAPPING_SOURCE_MANUAL
            and self._door_sides_arrive_together(model)
        )

    def _door_seed_trigger_codes(self, model: SensorModel) -> set[str]:
        """Return seeded A/B door codes that must stay trigger-capable."""

        state_model = model.state_model
        owned_codes = set(self._owned_codes_for_model(model))
        return (
            set(state_model.seed_bucket_a_codes)
            | set(state_model.seed_bucket_b_codes)
        ) & owned_codes

    def _door_side_for_code(self, model: SensorModel, code: str) -> str | None:
        """Return the seeded door side for a code, if known."""

        state_model = model.state_model
        if code in state_model.seed_bucket_a_codes:
            return BUCKET_A
        if code in state_model.seed_bucket_b_codes:
            return BUCKET_B
        return None

    def _door_side_trigger_authority(self, model: SensorModel) -> dict[str, Any]:
        """Summarize which seeded door-side codes can currently trigger."""

        trigger_codes, recognition_mode = self._trigger_codes_for_model(model)
        state_model = model.state_model
        return {
            "door_candidate": self._is_door_candidate_model(model),
            "recognition_mode": recognition_mode,
            BUCKET_A: {
                "seed_codes": _as_sorted_list(state_model.seed_bucket_a_codes),
                "trigger_capable_codes": _as_sorted_list(
                    set(state_model.seed_bucket_a_codes) & trigger_codes
                ),
            },
            BUCKET_B: {
                "seed_codes": _as_sorted_list(state_model.seed_bucket_b_codes),
                "trigger_capable_codes": _as_sorted_list(
                    set(state_model.seed_bucket_b_codes) & trigger_codes
                ),
            },
        }

    def _mixed_door_burst_details(
        self,
        model: SensorModel,
        codes: Iterable[str],
        *,
        ts: float,
        split_applied: bool = False,
        split_groups: Iterable[Iterable[str]] = (),
    ) -> dict[str, Any] | None:
        """Describe a runtime payload that contains both door sides."""

        if not self._is_door_candidate_model(model):
            return None

        ordered_codes = _ordered_unique(codes)
        sides_seen = {
            side
            for code in ordered_codes
            if (side := self._door_side_for_code(model, code)) in (BUCKET_A, BUCKET_B)
        }
        if not ({BUCKET_A, BUCKET_B} <= sides_seen):
            return None

        return {
            "ts": ts,
            "codes": ordered_codes,
            "sides_seen": sorted(sides_seen),
            "reason": RecognitionBlockReason.MIXED_DOOR_BURST_IGNORED_FOR_STATE_LEARNING,
            "split_applied": bool(split_applied),
            "split_groups": [
                _ordered_unique(group)
                for group in split_groups
            ],
        }


    def _is_secondary_ownership_candidate(
        self,
        *,
        code: str,
        cluster_count: int,
        presence_ratio: float,
        co_occurrence_ratio: float,
    ) -> tuple[bool, str]:
        """Gate secondary ownership more strictly than simple recurrence.

        A code can be associated with the sensor's burst shape without being
        strong enough to count as owned secondary identity. This keeps obvious
        short/timing-like companions out of ownership while still allowing real
        truncated or shorter variants through when the evidence is unusually
        strong.
        """

        if presence_ratio < MIN_SECONDARY_CLUSTER_PRESENCE:
            return False, "presence_below_secondary_threshold"
        if co_occurrence_ratio < 0.5:
            return False, "co_occurrence_below_secondary_threshold"

        quality_score = self._code_quality_score(code)
        low_information = self._is_low_information_code(code)
        if co_occurrence_ratio > 0.9 and quality_score < 0.2:
            return False, "always_companion_never_independent"
        if quality_score >= MIN_SECONDARY_QUALITY_SCORE and not low_information:
            return True, "recurs_with_primary_and_quality_is_sufficient"

        if low_information:
            if (
                cluster_count >= MIN_SECONDARY_CLUSTER_COUNT_FOR_LOW_INFORMATION
                and co_occurrence_ratio
                >= LOW_INFORMATION_SECONDARY_REQUIRE_HIGHER_COOCCURRENCE
                and quality_score >= max(0.05, MIN_SECONDARY_QUALITY_SCORE - 0.12)
            ):
                return True, "low_information_but_consistently_bound_to_primary"
            return False, "low_information_companion_denied_secondary_ownership"

        return False, "quality_below_secondary_ownership_threshold"

    def _classify_trigger_capable_codes(
        self,
        *,
        primary_codes: Iterable[str],
        secondary_codes: Iterable[str],
        strong_clusters: list[PairingCluster],
        strong_presence: Mapping[str, int],
        strong_cluster_count: int,
    ) -> tuple[list[str], dict[str, Any]]:
        """Split owned codes into trigger-capable vs associated-only roles.

        Recurring during pairing is no longer enough to gain trigger authority.
        A code must also look informative enough to act as a stable identity
        anchor. Short companions can stay owned while being blocked from opening
        runtime recognition on their own.
        """

        owned_codes = _ordered_unique(list(primary_codes) + list(secondary_codes))
        if not owned_codes or strong_cluster_count <= 0:
            return [], {}

        primary_set = set(primary_codes)
        quality_scores = {
            code: self._code_quality_score(code)
            for code in owned_codes
        }
        low_information = {
            code: self._is_low_information_code(code)
            for code in owned_codes
        }
        presence_ratio = {
            code: strong_presence.get(code, 0) / max(1, strong_cluster_count)
            for code in owned_codes
        }

        strongest_owned_cluster_hits: Counter[str] = Counter()
        companion_hits: Counter[str] = Counter()
        independent_hits: Counter[str] = Counter()

        for cluster in strong_clusters:
            cluster_owned = [
                code for code in cluster.distinct_codes if code in set(owned_codes)
            ]
            if not cluster_owned:
                continue

            sorted_cluster_owned = sorted(
                cluster_owned,
                key=lambda code: (
                    quality_scores[code],
                    presence_ratio[code],
                    len(code),
                ),
                reverse=True,
            )
            strongest_owned_cluster_hits[sorted_cluster_owned[0]] += 1

            for code in cluster_owned:
                stronger_anchor_present = any(
                    (
                        quality_scores[other]
                        >= quality_scores[code] + MIN_TRIGGER_SUPPORT_OVER_ASSOCIATED
                    )
                    or (
                        abs(quality_scores[other] - quality_scores[code]) < 0.05
                        and presence_ratio[other] >= presence_ratio[code] + MIN_TRIGGER_SUPPORT_OVER_ASSOCIATED
                    )
                    for other in cluster_owned
                    if other != code
                )
                if stronger_anchor_present:
                    companion_hits[code] += 1
                else:
                    independent_hits[code] += 1

        trigger_capable: set[str] = set()
        trigger_details: dict[str, Any] = {}

        for code in owned_codes:
            strong_count = strong_presence.get(code, 0)
            code_presence = presence_ratio[code]
            quality_score = quality_scores[code]
            anchor_hits = strongest_owned_cluster_hits.get(code, 0)
            companion_rate = companion_hits.get(code, 0) / max(1, strong_count)

            reasons: list[str] = []
            qualifies = True

            if code_presence < MIN_TRIGGER_CLUSTER_PRESENCE:
                qualifies = False
                reasons.append("presence_below_trigger_threshold")
            else:
                reasons.append("recurs_across_strong_clusters")

            if quality_score >= MIN_TRIGGER_QUALITY_SCORE:
                reasons.append("quality_above_trigger_threshold")
            elif (
                code in primary_set
                and code_presence >= HIGH_PRESENCE_TRIGGER_OVERRIDE
                and quality_score >= LOW_INFORMATION_TRIGGER_QUALITY_FLOOR
            ):
                reasons.append("strong_presence_override")
            else:
                qualifies = False
                reasons.append("quality_too_low_for_trigger_authority")

            if (
                low_information[code]
                and anchor_hits == 0
                and companion_rate >= 0.5
            ):
                qualifies = False
                reasons.append("looks_like_low_information_companion")

            if qualifies:
                trigger_capable.add(code)

            trigger_details[code] = {
                "role": "trigger_capable" if qualifies else "associated_only",
                "trigger_capable": qualifies,
                "primary": code in primary_set,
                "quality_score": quality_score,
                "low_information": low_information[code],
                "cluster_presence_ratio": round(code_presence, 3),
                "anchor_cluster_hits": anchor_hits,
                "independent_hits": independent_hits.get(code, 0),
                "companion_hits": companion_hits.get(code, 0),
                "companion_rate": round(companion_rate, 3),
                "reasons": reasons,
            }

        if not trigger_capable:
            fallback_candidates = _ordered_unique(primary_codes) or owned_codes
            if fallback_candidates:
                best_presence = max(
                    presence_ratio.get(code, 0.0) for code in fallback_candidates
                )
                best_quality = max(
                    quality_scores.get(code, 0.0)
                    for code in fallback_candidates
                    if presence_ratio.get(code, 0.0) == best_presence
                )
                trigger_capable = {
                    code
                    for code in fallback_candidates
                    if presence_ratio.get(code, 0.0) == best_presence
                    and quality_scores.get(code, 0.0) == best_quality
                }
                for code in trigger_capable:
                    trigger_details.setdefault(code, {})
                    trigger_details[code]["role"] = "trigger_capable"
                    trigger_details[code]["trigger_capable"] = True
                    trigger_details[code]["fallback_selected"] = True
                    trigger_details[code].setdefault("reasons", [])
                    trigger_details[code]["reasons"].append(
                        "fallback_primary_anchor_for_compatibility"
                    )

        return _ordered_unique(trigger_capable), trigger_details


