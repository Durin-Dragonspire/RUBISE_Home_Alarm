from __future__ import annotations

from collections import Counter, deque
import time
from collections.abc import Iterable, Mapping
from dataclasses import replace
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

class PairingAnalysisMixin:
    """Extracted PairingManager responsibility mixin."""

    def _analyze_pairing_with_fallback(
        self,
        clusters: list[PairingCluster],
    ) -> dict[str, Any]:
        """Run full-window winner analysis first, then conservative anchor fallback.

        Pairing is a whole-window competition. We only fall back to the older
        anchor-style logic when the session does not contain a confident full-
        window winner but still looks like a simple repeated stateless pattern.
        """

        full_window_analysis = self._analyze_pairing_without_shared_sides(clusters)
        full_profile = dict(full_window_analysis.get("pairing_profile", {}))
        full_profile.setdefault("mode", "full_window_winner")
        full_window_analysis["pairing_profile"] = full_profile

        if full_window_analysis["reason"] == "ok":
            return full_window_analysis

        if not self._is_anchor_fallback_eligible(
            str(full_window_analysis["reason"]),
            full_window_analysis,
        ):
            return full_window_analysis

        return self._anchor_fallback_from_winning_window(
            clusters,
            full_window_analysis,
        )

    def _codes_shared_by_door_sides(
        self,
        clusters: list[PairingCluster],
        side_a_codes: set[str],
        side_b_codes: set[str],
    ) -> set[str]:
        """Return chosen side codes that really accompany both door sides.

        A door sends its open and its closed code in separate activations. A
        chosen side that comes along with the other side, and also with a code
        that side is never sent with, cannot tell open from closed.
        """

        activations: list[set[str]] = []
        previous: PairingCluster | None = None
        for cluster in sorted(clusters, key=lambda item: item.start_ts):
            if (
                previous is None
                or cluster.start_ts - previous.end_ts >= FORCED_EPISODE_SPLIT_GAP_SEC
            ):
                activations.append(set())
            activations[-1] |= cluster.distinct_codes
            previous = cluster

        seen_in: dict[str, set[int]] = {}
        for index, codes in enumerate(activations):
            for code in codes:
                if not self._is_low_information_code(code):
                    seen_in.setdefault(code, set()).add(index)

        def accompanies_both(code: str, other: str, hidden: str) -> bool:
            seen, with_other, with_hidden = (
                seen_in.get(item, set()) for item in (code, other, hidden)
            )
            if (
                len(with_hidden) < MIN_DOOR_SIDE_SUPPORT
                or with_other & with_hidden
                or not seen & with_other
                or not seen & with_hidden
                # The two real sides together explain the pairing session.
                or len(with_other | with_hidden) < len(activations) * 0.8
            ):
                return False
            # A quick open and close can put a real side code next to the
            # other side now and then, and it may bring a companion of its
            # own. A shared code either comes with most of both sides, or
            # never comes without one of them.
            most = 0.75 if with_hidden <= seen else 0.5
            return all(
                len(seen & side) >= len(side) * most for side in (with_other, with_hidden)
            ) or (
                seen <= with_other | with_hidden
                and not (with_other <= seen or with_hidden <= seen)
            )

        def always_comes_with(code: str, other: str) -> bool:
            # The other side is never sent without this code, which also comes
            # alone: only the other side has a code of its own.
            seen, with_other = seen_in.get(code, set()), seen_in.get(other, set())
            return (
                len(with_other) >= MIN_SHARED_SIDE_BURSTS
                and with_other <= seen
                and len(seen - with_other) >= MIN_SHARED_SIDE_BURSTS
            )

        return {
            code
            for codes, others in (
                (side_a_codes, side_b_codes),
                (side_b_codes, side_a_codes),
            )
            for code in codes
            if any(always_comes_with(code, other) for other in others)
            or any(
                accompanies_both(code, other, hidden)
                for other in others
                for hidden in seen_in
                if hidden not in (code, other)
            )
        }

    def _analyze_pairing_without_shared_sides(
        self,
        clusters: list[PairingCluster],
    ) -> dict[str, Any]:
        """Analyze the window without letting a shared code become a door side."""

        original = analysis = self._analyze_pairing_full_window(clusters)
        excluded: set[str] = set()
        while analysis["reason"] == "ok":
            profile = analysis["pairing_profile"]
            shared = self._codes_shared_by_door_sides(
                clusters,
                set(profile["seed_bucket_a_codes"]),
                set(profile["seed_bucket_b_codes"]),
            )
            if not shared:
                break
            excluded |= shared
            clusters = [
                replace(
                    cluster,
                    codes=[code for code in cluster.codes if code not in shared],
                    code_counts={
                        code: count
                        for code, count in cluster.code_counts.items()
                        if code not in shared
                    },
                    distinct_codes=cluster.distinct_codes - shared,
                )
                for cluster in clusters
                if cluster.distinct_codes - shared
            ]
            analysis = self._analyze_pairing_full_window(clusters)

        if not excluded:
            return analysis

        profile = analysis["pairing_profile"]
        if (
            analysis["reason"] == "ok"
            and profile["seed_bucket_a_codes"]
            and profile["seed_bucket_b_codes"]
        ):
            profile["shared_side_codes"] = _as_sorted_list(excluded)
            analysis["background_codes"] = _as_sorted_list(
                set(analysis["background_codes"]) | excluded
            )
            return analysis

        # No clean open/closed pair is left. Keep every usable code able to
        # trigger and let the user review it instead of claiming two sides.
        original["trigger_capable_codes"] = _as_sorted_list(
            set(original["trigger_capable_codes"])
            | {
                code
                for code in original["secondary_codes"]
                if not self._is_low_information_code(code)
            }
        )
        original["pairing_profile"].update(
            {
                "seed_bucket_a_codes": [],
                "seed_bucket_b_codes": [],
                "shared_side_codes": _as_sorted_list(excluded),
                "door_sides_unclear": True,
            }
        )
        return original

    def _is_anchor_fallback_eligible(
        self,
        failure_reason: str,
        full_window_result: dict[str, Any],
    ) -> bool:
        """Allow anchor fallback only for soft full-window failures."""

        if failure_reason not in {
            "not_enough_assignable_episodes",
            "no_clear_winner",
            "winner_margin_too_small",
            "winning_family_coverage_too_low",
            "family_coherence_too_low",
        }:
            return False

        pairing_profile = full_window_result.get("pairing_profile", {})
        total_episodes = int(
            pairing_profile.get("total_episodes", 0)
        )
        if failure_reason == "not_enough_assignable_episodes":
            return int(pairing_profile.get("total_clusters", 0)) >= MIN_PRIMARY_ABSOLUTE_CLUSTER_COUNT
        return total_episodes >= ANCHOR_FALLBACK_MIN_EPISODES

    def _pairing_subcapture_summaries(self, limit: int = 30) -> list[dict[str, Any]]:
        """Return compact pairing subcapture summaries for diagnostics."""

        return [
            {
                "ts": round(capture.ts, 3),
                "source_ts": (
                    round(capture.source_ts, 3)
                    if capture.source_ts is not None
                    else None
                ),
                "source_index": capture.source_index,
                "subcapture_index": capture.subcapture_index,
                "source_payload_count": capture.source_payload_count,
                "device": capture.device,
                "code_count": len(capture.codes),
                "codes": list(capture.codes),
                "dominant_codes": list(capture.dominant_codes),
                "decomposed_from_burst": capture.decomposed_from_burst,
                "boundary_reason": capture.boundary_reason,
            }
            for capture in self._pairing_captured_bursts[:limit]
        ]

    def _pairing_capture_diagnostics(
        self,
        *,
        include_details: bool = False,
    ) -> dict[str, Any]:
        """Return pairing capture counters shared by diagnostics and profiles."""

        current = time.time()
        active_deadline = self.pairing_active_deadline()
        final_deadline = self.pairing_final_deadline()
        active_window_open = bool(
            self._started_at is not None
            and not self._finalized
            and active_deadline is not None
            and current < active_deadline
        )
        fields: dict[str, Any] = {
            "pairing_capture_mode": "burst_decomposed",
            "captured_bursts": self._pairing_source_burst_count,
            "decomposed_pairing_subcaptures": len(self._pairing_captured_bursts),
            "captured_codes_total": sum(
                len(capture.codes) for capture in self._pairing_captured_bursts
            ),
            "source_payload_items_total": self._pairing_source_payload_count,
            "pairing_safety_window_enabled": bool(PAIRING_SAFETY_WINDOW_ENABLED),
            "pairing_safety_window_sec": round(
                self.current_pairing_safety_window_seconds(),
                3,
            ),
            "pairing_active_deadline_ts": active_deadline,
            "pairing_final_deadline_ts": final_deadline,
            "late_bursts_captured_in_safety_window": int(
                self._late_bursts_captured_in_safety_window
            ),
            "captured_during_grace": bool(
                self._late_bursts_captured_in_safety_window > 0
            ),
            "finalized_after_safety_window": bool(
                self._finalized_after_safety_window
            ),
            "pairing_phase": (
                "active"
                if active_window_open
                else "grace"
                if self.is_in_safety_window(current)
                else "idle"
            ),
            "accepting_late_bursts": bool(
                self.pairing_accepts_late_bursts(current)
            ),
        }
        if include_details:
            fields["subcapture_summaries"] = self._pairing_subcapture_summaries()
            fields["burst_decomposition_debug"] = list(
                self._burst_decomposition_debug[:20]
            )
        return fields

    def _pairing_cluster_metrics(
        self,
        clusters: list[PairingCluster],
        *,
        mode: str,
    ) -> dict[str, Any]:
        """Summarize cluster-level pairing evidence for diagnostics."""

        total_frames = sum(len(cluster.codes) for cluster in clusters)
        total_clusters = len(clusters)
        code_frame_counts: Counter[str] = Counter()
        code_cluster_counts: Counter[str] = Counter()
        signature_counter: Counter[str] = Counter()

        for cluster in clusters:
            code_frame_counts.update(cluster.code_counts)
            for code in cluster.distinct_codes:
                code_cluster_counts[code] += 1
            signature_counter[_pattern_key(cluster.distinct_codes)] += 1

        return {
            "total_frames": total_frames,
            "total_codes": total_frames,
            "total_clusters": total_clusters,
            "code_frame_counts": code_frame_counts,
            "code_cluster_counts": code_cluster_counts,
            "signature_counter": signature_counter,
            "pairing_profile": {
                "mode": mode,
                "total_frames": total_frames,
                "total_codes": total_frames,
                "total_clusters": total_clusters,
                "largest_cluster_size": max(
                    (len(cluster.codes) for cluster in clusters),
                    default=0,
                ),
                "average_cluster_size": round(
                    total_frames / total_clusters,
                    2,
                )
                if total_clusters
                else 0.0,
                "top_cluster_signatures": [
                    {
                        "signature": signature.split("|") if signature else [],
                        "count": count,
                    }
                    for signature, count in signature_counter.most_common(5)
                ],
                "per_code_cluster_presence": {
                    code: {
                        "clusters": code_cluster_counts[code],
                        "ratio": round(code_cluster_counts[code] / total_clusters, 3),
                    }
                    for code in sorted(code_cluster_counts)
                },
                "trigger_authority": {},
                **self._pairing_capture_diagnostics(include_details=True),
            },
        }

    def _build_pairing_clusters(
        self,
        captures: Iterable[PairingCaptureBurst],
    ) -> list[PairingCluster]:
        """Group pairing subcaptures into short activation-like clusters."""

        sorted_captures = sorted(
            captures,
            key=lambda capture: (
                capture.source_ts if capture.source_ts is not None else capture.ts,
                capture.source_index,
                capture.subcapture_index,
                capture.ts,
            ),
        )
        if not sorted_captures:
            return []

        clusters: list[list[PairingCaptureBurst]] = [[sorted_captures[0]]]
        previous = sorted_captures[0]
        for capture in sorted_captures[1:]:
            gap_ms = max(0.0, (capture.ts - previous.ts) * 1000)
            force_subcapture_cluster = (
                (capture.decomposed_from_burst or previous.decomposed_from_burst)
                and capture.source_index == previous.source_index
                and capture.subcapture_index != previous.subcapture_index
            )
            if gap_ms <= PAIRING_CLUSTER_GAP_MS and not force_subcapture_cluster:
                clusters[-1].append(capture)
            else:
                clusters.append([capture])
            previous = capture

        summarized: list[PairingCluster] = []
        for captures_in_cluster in clusters:
            codes = [
                code
                for capture in captures_in_cluster
                for code in capture.codes
                if isinstance(code, str) and code
            ]
            start_ts = captures_in_cluster[0].ts
            end_ts = captures_in_cluster[-1].ts
            summarized.append(
                PairingCluster(
                    start_ts=start_ts,
                    end_ts=end_ts,
                    codes=codes,
                    code_counts=dict(Counter(codes)),
                    distinct_codes=set(codes),
                    duration_ms=max(0.0, (end_ts - start_ts) * 1000),
                    source_indices=sorted(
                        {capture.source_index for capture in captures_in_cluster}
                    ),
                    subcapture_indices=sorted(
                        {capture.subcapture_index for capture in captures_in_cluster}
                    ),
                    decomposed_from_burst=any(
                        capture.decomposed_from_burst
                        for capture in captures_in_cluster
                    ),
                )
            )
        return summarized

    def _analyze_pairing_full_window(
        self,
        clusters: list[PairingCluster],
    ) -> dict[str, Any]:
        """Analyze the full pairing window and choose one dominant family."""

        if not clusters:
            return {
                "reason": "no_ingest_activity",
                "primary_codes": [],
                "secondary_codes": [],
                "background_codes": [],
                "trigger_capable_codes": [],
                "stats": {
                    "total_codes": 0,
                    "total_clusters": 0,
                    "total_episodes": 0,
                    "captured_bursts": self._pairing_source_burst_count,
                    "decomposed_pairing_subcaptures": len(
                        self._pairing_captured_bursts
                    ),
                },
                "pairing_profile": {
                    "mode": "full_window_winner",
                    "pairing_window_seconds": self.current_pairing_window_seconds(),
                    "total_frames": 0,
                    "total_codes": 0,
                    "total_clusters": 0,
                    "total_episodes": 0,
                    **self._pairing_capture_diagnostics(include_details=True),
                    "candidate_family_count": 0,
                    "winning_family_id": None,
                    "winner_reason": None,
                    "reject_reason": "no_ingest_activity",
                    "dynamic_episode_gap_threshold": 0.0,
                    "raw_dynamic_episode_gap_threshold": 0.0,
                    "forced_episode_split_gap_sec": FORCED_EPISODE_SPLIT_GAP_SEC,
                    "segmentation_policy": "pairing_forced_activation_gap",
                    "median_inter_cluster_gap": 0.0,
                    "p75_inter_cluster_gap": 0.0,
                    "sparse_session_threshold_cap_applied": False,
                    "threshold_cap_reason": None,
                    "sparse_session_summary": {},
                    "segmentation_suspect": False,
                    "segmentation_failure_reason": None,
                    "episode_boundary_debug": [],
                    "episode_mergeback_debug": [],
                    "episode_summaries": [],
                    "episode_signature_counts": {},
                    "candidate_family_summaries": [],
                    "family_merge_debug": [],
                    "state_anchor_primary_codes": [],
                    "family_auxiliary_codes": [],
                    "companion_only_codes": [],
                    "auxiliary_candidates": [],
                    "auxiliary_rejects": [],
                    "seed_bucket_a_codes": [],
                    "seed_bucket_b_codes": [],
                },
            }

        # Stage 1: collect whole-window metrics and split relay bursts into
        # human-scale episodes before choosing ownership.
        metrics = self._pairing_cluster_metrics(clusters, mode="full_window_winner")
        total_frames = metrics["total_frames"]
        total_clusters = metrics["total_clusters"]
        code_frame_counts = metrics["code_frame_counts"]
        pairing_profile = metrics["pairing_profile"]
        episode_gap_details = self._infer_episode_gap_threshold_details(clusters)

        (
            episodes,
            episode_boundary_debug,
            episode_mergeback_debug,
        ) = self._build_pairing_episodes(
            clusters,
            episode_gap_details=episode_gap_details,
        )
        episode_gap_threshold = float(episode_gap_details["threshold"])
        episode_signature_counter = Counter(
            episode.episode_signature or "<empty_episode>"
            for episode in episodes
        )
        pairing_profile.update(
            {
                "pairing_window_seconds": self.current_pairing_window_seconds(),
                "total_episodes": len(episodes),
                "candidate_family_count": 0,
                "winning_family_id": None,
                "winner_reason": None,
                "reject_reason": None,
                "dynamic_episode_gap_threshold": round(episode_gap_threshold, 3),
                "raw_dynamic_episode_gap_threshold": round(
                    float(episode_gap_details["raw_threshold"]),
                    3,
                ),
                "forced_episode_split_gap_sec": FORCED_EPISODE_SPLIT_GAP_SEC,
                "segmentation_policy": "pairing_forced_activation_gap",
                "median_inter_cluster_gap": round(
                    float(episode_gap_details["median_gap"]),
                    3,
                ),
                "p75_inter_cluster_gap": round(
                    float(episode_gap_details["p75_gap"]),
                    3,
                ),
                "sparse_session_threshold_cap_applied": bool(
                    episode_gap_details["sparse_session_threshold_cap_applied"]
                ),
                "threshold_cap_reason": episode_gap_details["threshold_cap_reason"],
                "sparse_session_summary": dict(
                    episode_gap_details["sparse_session_summary"]
                ),
                "segmentation_suspect": bool(
                    len(episodes) == 1
                    and total_clusters >= 3
                    and float(episode_gap_details["median_gap"])
                    >= FORCED_EPISODE_SPLIT_GAP_SEC
                ),
                "segmentation_failure_reason": (
                    "repeated_human_separated_clusters_collapsed"
                    if len(episodes) == 1
                    and total_clusters >= 3
                    and float(episode_gap_details["median_gap"])
                    >= FORCED_EPISODE_SPLIT_GAP_SEC
                    else None
                ),
                "episode_signature_counts": dict(episode_signature_counter),
                "episode_boundary_debug": episode_boundary_debug,
                "episode_mergeback_debug": episode_mergeback_debug,
                "episode_summaries": [
                    {
                        "start_ts": round(episode.start_ts, 3),
                        "end_ts": round(episode.end_ts, 3),
                        "cluster_count": len(episode.clusters),
                        "episode_signature": episode.episode_signature,
                        "ordered_codes": list(episode.ordered_codes),
                        "meaningful_codes": _as_sorted_list(episode.meaningful_codes),
                        "weak_codes": _as_sorted_list(episode.weak_codes),
                        "episode_quality_score": round(episode.episode_quality_score, 3),
                    }
                    for episode in episodes
                ],
                "candidate_family_summaries": [],
                "family_merge_debug": [],
                "winning_family_episode_count": 0,
                "winning_family_coverage": 0.0,
                "winning_family_coherence_score": 0.0,
                "winning_family_meaningful_union": [],
                "winning_family_signature_variant_count": 0,
                "runner_up_episode_count": 0,
                "winner_margin_episodes": 0,
                "winner_margin_ratio": 0.0,
                "loser_family_episode_counts": {},
                "loser_family_total_coverage": 0.0,
                "unassigned_episode_count": 0,
                "episode_assignment_summary": {},
                "door_inference_attempted": False,
                "seed_bucket_a_codes": [],
                "seed_bucket_b_codes": [],
                "cross_family_door_pairing_attempted": False,
                "cross_family_door_pairing_selected": False,
                "cross_family_door_reason": None,
                "cross_family_door_source_family_ids": [],
                "cross_family_door_attempts": [],
                "alternation_sequence": [],
                "compressed_alternation_sequence": [],
                "side_repeat_count": 0,
                "alternating_episode_count": 0,
                "alternation_ratio": 0.0,
                "labeled_episode_count": 0,
                "labeled_coverage": 0.0,
                "unassigned_labeled_episode_count": 0,
                "door_inference_reason": None,
                "door_inference_close_but_failed": False,
                "anchor_fallback_blocked": False,
                "anchor_fallback_block_reason": None,
                "per_code_episode_presence": {},
                "primary_selection_details": {},
                "secondary_selection_details": {},
                "trigger_authority_details": {},
                "state_anchor_primary_codes": [],
                "family_auxiliary_codes": [],
                "companion_only_codes": [],
                "auxiliary_candidates": [],
                "auxiliary_rejects": [],
            }
        )

        if len(episodes) < MIN_PAIRING_EPISODES:
            pairing_profile["reject_reason"] = "not_enough_assignable_episodes"
            return {
                "reason": "not_enough_assignable_episodes",
                "primary_codes": [],
                "secondary_codes": [],
                "background_codes": _as_sorted_list(code_frame_counts),
                "trigger_capable_codes": [],
                "stats": {
                    "total_frames": total_frames,
                    "total_clusters": total_clusters,
                    "total_episodes": len(episodes),
                },
                "pairing_profile": pairing_profile,
            }

        # Stage 2: group similar episodes into candidate families. A family is a
        # possible explanation for "which RF device generated this window".
        families, family_merge_debug = self._group_candidate_families(episodes)
        pairing_profile["candidate_family_count"] = len(families)
        pairing_profile["family_merge_debug"] = family_merge_debug
        pairing_profile["candidate_family_summaries"] = [
            {
                "family_id": family.family_id,
                "episode_count": family.episode_count,
                "coherence_score": round(family.coherence_score, 3),
                "meaningful_union": _as_sorted_list(family.meaningful_union),
                "weak_union": _as_sorted_list(family.weak_union),
                "family_kind_hint": family.family_kind_hint,
                "dominant_signature": family.dominant_signature,
                "signature_variant_count": family.signature_variant_count,
            }
            for family in families
        ]

        winner, winner_reason = self._select_winning_family(families)
        ranked_families = sorted(
            families,
            key=lambda family: (
                family.episode_count,
                family.coherence_score,
                -len(family.meaningful_union),
                family.family_id,
            ),
            reverse=True,
        )
        selected_source_family_ids = {winner.family_id} if winner is not None else set()
        selected_alternation: AlternationAnalysis | None = None
        # Stage 3: before accepting a single winner, check whether a real door
        # was split into separate A/B families by fast or asymmetric captures.
        cross_family_door = self._select_cross_family_door_candidate(
            ranked_families,
            episodes,
        )
        if cross_family_door is not None:
            winner, selected_alternation, cross_family_details = cross_family_door
            winner_reason = str(cross_family_details.get("reason") or winner_reason)
            selected_source_family_ids = set(
                cross_family_details.get("source_family_ids", [])
            )
            pairing_profile.update(cross_family_details)
            pairing_profile["cross_family_door_pairing_selected"] = True
        else:
            pairing_profile["cross_family_door_pairing_attempted"] = bool(
                len(ranked_families) >= 2
            )
        total_assignable_episodes = max(1, len(episodes))
        unassigned_episode_count = max(
            0,
            len(episodes) - sum(family.episode_count for family in families),
        )
        tentative_loser_counts = {
            family.family_id: family.episode_count
            for family in ranked_families
            if family.family_id not in selected_source_family_ids
        }
        pairing_profile.update(
            {
                "loser_family_episode_counts": tentative_loser_counts,
                "loser_family_total_coverage": round(
                    sum(tentative_loser_counts.values()) / total_assignable_episodes,
                    3,
                ),
                "unassigned_episode_count": unassigned_episode_count,
                "episode_assignment_summary": {
                    "total_episodes": len(episodes),
                    "winner_episode_count": 0,
                    "loser_episode_count": sum(tentative_loser_counts.values()),
                    "unassigned_episode_count": unassigned_episode_count,
                },
            }
        )
        runner_up = ranked_families[1] if len(ranked_families) > 1 else None
        if selected_source_family_ids:
            runner_up = next(
                (
                    family
                    for family in ranked_families
                    if family.family_id not in selected_source_family_ids
                ),
                None,
            )
        # Stage 4: reject only after family selection and cross-family door
        # recovery both fail, so diagnostics can explain the exact loss.
        if winner is None:
            pairing_profile["reject_reason"] = winner_reason
            pairing_profile["runner_up_episode_count"] = (
                runner_up.episode_count if runner_up else 0
            )
            return {
                "reason": winner_reason,
                "primary_codes": [],
                "secondary_codes": [],
                "background_codes": _as_sorted_list(code_frame_counts),
                "trigger_capable_codes": [],
                "stats": {
                    "total_frames": total_frames,
                    "total_clusters": total_clusters,
                    "total_episodes": len(episodes),
                    "candidate_family_count": len(families),
                },
                "pairing_profile": pairing_profile,
            }

        winner_coverage = winner.episode_count / total_assignable_episodes
        runner_up_count = runner_up.episode_count if runner_up else 0
        winner_margin_episodes = winner.episode_count - runner_up_count
        winner_margin_ratio = (
            round(winner.episode_count / runner_up_count, 3)
            if runner_up_count
            else float(winner.episode_count)
        )
        pairing_profile.update(
            {
                "winning_family_id": winner.family_id,
                "winning_family_source_ids": _as_sorted_list(selected_source_family_ids),
                "winning_family_episode_count": winner.episode_count,
                "winning_family_coverage": round(winner_coverage, 3),
                "winning_family_coherence_score": round(winner.coherence_score, 3),
                "winning_family_meaningful_union": _as_sorted_list(
                    winner.meaningful_union
                ),
                "winning_family_signature_variant_count": winner.signature_variant_count,
                "runner_up_episode_count": runner_up_count,
                "winner_margin_episodes": winner_margin_episodes,
                "winner_margin_ratio": round(winner_margin_ratio, 3),
                "loser_family_episode_counts": {
                    family.family_id: family.episode_count
                    for family in ranked_families
                    if family.family_id not in selected_source_family_ids
                },
                "loser_family_total_coverage": round(
                    sum(
                        family.episode_count
                        for family in ranked_families
                        if family.family_id not in selected_source_family_ids
                    )
                    / total_assignable_episodes,
                    3,
                ),
                "episode_assignment_summary": {
                    "total_episodes": len(episodes),
                    "winner_episode_count": winner.episode_count,
                    "loser_episode_count": sum(
                        family.episode_count
                        for family in ranked_families
                        if family.family_id != winner.family_id
                    ),
                    "unassigned_episode_count": unassigned_episode_count,
                },
            }
        )

        # Stage 5: if the winner looks door-like, derive A/B side seeds before
        # ownership classification decides which codes can trigger.
        alternation = selected_alternation or self._analyze_family_alternation(winner)
        pairing_profile.update(
            {
                "door_inference_attempted": True,
                "seed_bucket_a_codes": _as_sorted_list(alternation.side_a_codes),
                "seed_bucket_b_codes": _as_sorted_list(alternation.side_b_codes),
                "alternation_sequence": list(alternation.alternation_sequence),
                "compressed_alternation_sequence": list(
                    alternation.compressed_alternation_sequence
                ),
                "side_repeat_count": alternation.side_repeat_count,
                "alternating_episode_count": alternation.alternating_episode_count,
                "alternation_ratio": round(alternation.alternation_ratio, 3),
                "labeled_episode_count": alternation.labeled_episode_count,
                "labeled_coverage": round(alternation.labeled_coverage, 3),
                "unassigned_labeled_episode_count": max(
                    0,
                    winner.episode_count - alternation.labeled_episode_count,
                ),
                "side_a_support": alternation.side_a_support,
                "side_b_support": alternation.side_b_support,
                "door_inference_reason": alternation.reason,
            }
        )

        (
            primary_codes,
            secondary_codes,
            background_codes,
            trigger_capable_codes,
            ownership_details,
        ) = self._classify_winning_family_ownership(
            winner,
            alternation,
            set(code_frame_counts),
            episodes,
            families,
        )

        pairing_profile.update(ownership_details)
        pairing_profile["winner_reason"] = ownership_details.get(
            "classification_reason",
            winner_reason,
        )
        pairing_profile["trigger_authority"] = dict(
            ownership_details.get("trigger_authority_details", {})
        )
        pairing_profile["secondary_ownership"] = dict(
            ownership_details.get("secondary_selection_details", {})
        )
        close_to_door, close_reason = self._door_inference_close_but_failed(
            {"pairing_profile": pairing_profile}
        )
        pairing_profile["door_inference_close_but_failed"] = close_to_door
        if close_to_door and not pairing_profile.get("anchor_fallback_block_reason"):
            pairing_profile["anchor_fallback_block_reason"] = close_reason

        # Stage 6: return an explicit failed classification instead of silently
        # falling back to a weak stateless/PIR model.
        if not primary_codes:
            reject_reason = ownership_details.get(
                "classification_reason",
                "no_reliable_stateless_winner",
            )
            pairing_profile["reject_reason"] = reject_reason
            return {
                "reason": reject_reason,
                "primary_codes": [],
                "secondary_codes": [],
                "background_codes": _as_sorted_list(code_frame_counts),
                "trigger_capable_codes": [],
                "stats": {
                    "total_frames": total_frames,
                    "total_clusters": total_clusters,
                    "total_episodes": len(episodes),
                    "candidate_family_count": len(families),
                },
                "pairing_profile": pairing_profile,
            }

        # Stage 7: persist the pairing truth as primary/secondary/background
        # ownership plus trigger authority and pairing diagnostics.
        return {
            "reason": "ok",
            "primary_codes": primary_codes,
            "secondary_codes": secondary_codes,
            "background_codes": background_codes,
            "trigger_capable_codes": trigger_capable_codes,
            "stats": {
                "total_frames": total_frames,
                "total_clusters": total_clusters,
                "total_episodes": len(episodes),
                "candidate_family_count": len(families),
                "primary_code_count": len(primary_codes),
                "secondary_code_count": len(secondary_codes),
                "trigger_capable_code_count": len(trigger_capable_codes),
            },
            "pairing_profile": pairing_profile,
        }

    def _summarize_sparse_session_pattern(
        self,
        clusters: list[PairingCluster],
    ) -> dict[str, Any]:
        """Summarize whether a pairing session looks sparse and simple."""

        if not clusters:
            return {
                "sparse_simple_session": False,
                "cluster_count": 0,
                "dominant_signature": [],
                "dominant_signature_ratio": 0.0,
                "single_code_cluster_ratio": 0.0,
                "top_code": None,
                "top_code_cluster_ratio": 0.0,
            }

        signature_counter: Counter[str] = Counter(
            _pattern_key(cluster.distinct_codes)
            for cluster in clusters
        )
        dominant_signature, dominant_signature_count = signature_counter.most_common(1)[0]
        single_code_cluster_ratio = sum(
            1 for cluster in clusters if len(cluster.distinct_codes) <= 1
        ) / max(1, len(clusters))
        code_cluster_hits: Counter[str] = Counter()
        for cluster in clusters:
            for code in cluster.distinct_codes:
                code_cluster_hits[code] += 1

        top_code = None
        top_code_cluster_ratio = 0.0
        quality_codes = [
            code
            for code in code_cluster_hits
            if not self._is_low_information_code(code)
        ]
        if quality_codes:
            top_code = max(
                quality_codes,
                key=lambda code: (
                    code_cluster_hits[code],
                    self._code_quality_score(code),
                    code,
                ),
            )
            top_code_cluster_ratio = code_cluster_hits[top_code] / max(1, len(clusters))

        dominant_signature_ratio = dominant_signature_count / max(1, len(clusters))
        sparse_simple_session = (
            len(clusters) <= 6
            and dominant_signature_ratio >= 0.5
            and single_code_cluster_ratio >= 0.5
            and top_code is not None
            and top_code_cluster_ratio >= 0.5
        )
        return {
            "sparse_simple_session": sparse_simple_session,
            "cluster_count": len(clusters),
            "dominant_signature": dominant_signature.split("|") if dominant_signature else [],
            "dominant_signature_ratio": round(dominant_signature_ratio, 3),
            "single_code_cluster_ratio": round(single_code_cluster_ratio, 3),
            "top_code": top_code,
            "top_code_cluster_ratio": round(top_code_cluster_ratio, 3),
        }

    def _infer_episode_gap_threshold_details(
        self,
        clusters: list[PairingCluster],
    ) -> dict[str, Any]:
        """Infer the episode gap threshold with sparse-session diagnostics."""

        sparse_session_summary = self._summarize_sparse_session_pattern(clusters)
        if len(clusters) < 2:
            return {
                "threshold": DYNAMIC_CYCLE_GAP_MIN_SEC,
                "raw_threshold": DYNAMIC_CYCLE_GAP_MIN_SEC,
                "median_gap": 0.0,
                "p75_gap": 0.0,
                "sparse_session_threshold_cap_applied": False,
                "threshold_cap_reason": None,
                "sparse_session_summary": sparse_session_summary,
            }

        gaps = sorted(
            max(0.0, next_cluster.start_ts - current_cluster.end_ts)
            for current_cluster, next_cluster in zip(clusters, clusters[1:])
        )
        if not gaps:
            return {
                "threshold": DYNAMIC_CYCLE_GAP_MIN_SEC,
                "raw_threshold": DYNAMIC_CYCLE_GAP_MIN_SEC,
                "median_gap": 0.0,
                "p75_gap": 0.0,
                "sparse_session_threshold_cap_applied": False,
                "threshold_cap_reason": None,
                "sparse_session_summary": sparse_session_summary,
            }

        median_gap = self._percentile(gaps, 0.5)
        p75_gap = self._percentile(gaps, 0.75)
        raw_threshold = max(p75_gap * 1.25, median_gap * 1.5)
        threshold = max(
            DYNAMIC_CYCLE_GAP_MIN_SEC,
            min(DYNAMIC_CYCLE_GAP_MAX_SEC, raw_threshold),
        )
        threshold_cap_reason: str | None = None
        sparse_session_threshold_cap_applied = False
        if (
            sparse_session_summary["sparse_simple_session"]
            and threshold > SPARSE_SESSION_EPISODE_GAP_CAP_SEC
        ):
            threshold = SPARSE_SESSION_EPISODE_GAP_CAP_SEC
            sparse_session_threshold_cap_applied = True
            threshold_cap_reason = "sparse_session_threshold_cap"

        return {
            "threshold": threshold,
            "raw_threshold": raw_threshold,
            "median_gap": median_gap,
            "p75_gap": p75_gap,
            "sparse_session_threshold_cap_applied": sparse_session_threshold_cap_applied,
            "threshold_cap_reason": threshold_cap_reason,
            "sparse_session_summary": sparse_session_summary,
        }

    def _classify_episode_codes(
        self,
        clusters: list[PairingCluster],
    ) -> tuple[set[str], set[str]]:
        """Split episode codes into meaningful candidates vs weak companions."""

        code_cluster_hits: Counter[str] = Counter()
        distinct_codes: set[str] = set()
        for cluster in clusters:
            distinct_codes |= set(cluster.distinct_codes)
            for code in cluster.distinct_codes:
                code_cluster_hits[code] += 1

        meaningful_codes: set[str] = set()
        weak_codes: set[str] = set()
        cluster_count = max(1, len(clusters))
        for code in distinct_codes:
            quality_score = self._code_quality_score(code)
            low_information = self._is_low_information_code(code)
            presence_ratio = code_cluster_hits[code] / cluster_count

            if not low_information and quality_score >= MIN_SECONDARY_QUALITY_SCORE:
                meaningful_codes.add(code)
                continue
            if (
                not low_information
                and presence_ratio >= MIN_SECONDARY_EPISODE_PRESENCE
                and quality_score >= max(0.18, MIN_SECONDARY_QUALITY_SCORE - 0.1)
            ):
                meaningful_codes.add(code)
                continue
            if (
                len(code) >= MIN_TRIGGER_CODE_LENGTH
                and quality_score >= LOW_INFORMATION_TRIGGER_QUALITY_FLOOR
                and presence_ratio >= 0.5
            ):
                meaningful_codes.add(code)
                continue

            weak_codes.add(code)

        return meaningful_codes, weak_codes

    def _make_pairing_episode(
        self,
        clusters: list[PairingCluster],
    ) -> PairingEpisode:
        """Summarize one activation episode from one or more RF clusters."""

        ordered_codes = _ordered_unique(
            code for cluster in clusters for code in cluster.codes
        )
        meaningful_codes, weak_codes = self._classify_episode_codes(clusters)
        ordered_signatures = [
            _ordered_unique(code for code in cluster.codes if code in meaningful_codes)
            for cluster in clusters
        ]
        episode_signature = ">>".join(
            "|".join(signature) for signature in ordered_signatures if signature
        ) or _pattern_key(meaningful_codes or ordered_codes)

        meaningful_quality = (
            sum(self._code_quality_score(code) for code in meaningful_codes)
            / max(1, len(meaningful_codes))
        )
        meaningful_ratio = len(meaningful_codes) / max(1, len(set(ordered_codes)))
        cluster_density = min(len(clusters) / 2.0, 1.0)
        episode_quality_score = round(
            min(
                1.0,
                meaningful_quality * 0.6 + meaningful_ratio * 0.25 + cluster_density * 0.15,
            ),
            3,
        )

        return PairingEpisode(
            start_ts=clusters[0].start_ts,
            end_ts=clusters[-1].end_ts,
            clusters=list(clusters),
            ordered_codes=ordered_codes,
            distinct_codes=set(ordered_codes),
            meaningful_codes=meaningful_codes,
            weak_codes=weak_codes,
            episode_signature=episode_signature,
            episode_quality_score=episode_quality_score,
        )

    def _build_pairing_episodes(
        self,
        clusters: list[PairingCluster],
        *,
        episode_gap_details: dict[str, Any] | None = None,
    ) -> tuple[list[PairingEpisode], list[dict[str, Any]], list[dict[str, Any]]]:
        """Build assignable pairing episodes using a deterministic activation gap.

        Pairing episodes represent human-separated activations built from the
        underlying short-burst clusters. For pairing, the rule is intentionally
        simple: once adjacent clusters are separated by at least
        FORCED_EPISODE_SPLIT_GAP_SEC, they must become separate episodes.

        Dynamic thresholding and continuity scoring are retained for diagnostics
        only; they do not control the primary split decision.
        """

        sorted_clusters = sorted(clusters, key=lambda cluster: cluster.start_ts)
        if not sorted_clusters:
            return [], [], []

        gap_details = episode_gap_details or self._infer_episode_gap_threshold_details(
            sorted_clusters
        )
        episode_gap_threshold = float(gap_details["threshold"])
        episode_groups: list[list[PairingCluster]] = [[sorted_clusters[0]]]
        boundary_debug: list[dict[str, Any]] = []
        previous = sorted_clusters[0]

        for cluster_index, cluster in enumerate(sorted_clusters[1:], start=1):
            gap_sec = max(0.0, cluster.start_ts - previous.end_ts)
            decomposed_subcapture_boundary = (
                cluster.decomposed_from_burst
                and previous.decomposed_from_burst
                and bool(set(cluster.source_indices) & set(previous.source_indices))
                and cluster.subcapture_indices != previous.subcapture_indices
            )
            current_episode = self._make_pairing_episode(episode_groups[-1])
            next_episode = self._make_pairing_episode([cluster])
            continuity = self._episode_similarity(current_episode, next_episode)
            should_split = (
                decomposed_subcapture_boundary
                or gap_sec >= FORCED_EPISODE_SPLIT_GAP_SEC
            )
            if decomposed_subcapture_boundary:
                split_reason = "forced_split_decomposed_pairing_subcapture"
            elif should_split:
                split_reason = "forced_split_min_activation_gap"
            else:
                split_reason = "within_same_activation_window_keep_merged"

            boundary_debug.append(
                {
                    "from_cluster_index": cluster_index - 1,
                    "to_cluster_index": cluster_index,
                    "gap_sec": round(gap_sec, 3),
                    "decomposed_subcapture_boundary": decomposed_subcapture_boundary,
                    "previous_source_indices": list(previous.source_indices),
                    "current_source_indices": list(cluster.source_indices),
                    "previous_subcapture_indices": list(previous.subcapture_indices),
                    "current_subcapture_indices": list(cluster.subcapture_indices),
                    "inferred_threshold": round(episode_gap_threshold, 3),
                    "raw_inferred_threshold": round(
                        float(gap_details["raw_threshold"]),
                        3,
                    ),
                    "forced_split_gap_sec": FORCED_EPISODE_SPLIT_GAP_SEC,
                    "decision_basis": "forced_gap_only",
                    "continuity_score": round(continuity, 3),
                    "split_decision": should_split,
                    "split_reason": split_reason,
                }
            )

            if should_split:
                episode_groups.append([cluster])
            else:
                episode_groups[-1].append(cluster)
            previous = cluster

        initial_episodes = [self._make_pairing_episode(group) for group in episode_groups]
        merged_episodes, mergeback_debug = self._merge_adjacent_pairing_episodes(
            initial_episodes
        )
        return merged_episodes, boundary_debug, mergeback_debug

    def _merge_adjacent_pairing_episodes(
        self,
        episodes: list[PairingEpisode],
    ) -> tuple[list[PairingEpisode], list[dict[str, Any]]]:
        """Conservatively merge back adjacent over-fragmented episodes only."""

        if not episodes:
            return [], []

        merged_episodes: list[PairingEpisode] = [episodes[0]]
        mergeback_debug: list[dict[str, Any]] = []

        for episode in episodes[1:]:
            previous_episode = merged_episodes[-1]
            gap_sec = max(0.0, episode.start_ts - previous_episode.end_ts)
            similarity = self._episode_similarity(previous_episode, episode)
            merged_episode = self._make_pairing_episode(
                list(previous_episode.clusters) + list(episode.clusters)
            )
            merged_coherence = round(
                (
                    self._episode_similarity(previous_episode, merged_episode)
                    + self._episode_similarity(episode, merged_episode)
                )
                / 2.0,
                3,
            )
            merged_meaningful_union_size = len(merged_episode.meaningful_codes)
            merge_accepted = False
            merge_reason = "mergeback_rejected_low_similarity"
            left_cluster = previous_episode.clusters[-1]
            right_cluster = episode.clusters[0]
            decomposed_subcapture_boundary = (
                left_cluster.decomposed_from_burst
                and right_cluster.decomposed_from_burst
                and bool(
                    set(left_cluster.source_indices) & set(right_cluster.source_indices)
                )
                and left_cluster.subcapture_indices != right_cluster.subcapture_indices
            )

            if decomposed_subcapture_boundary:
                merge_reason = (
                    "mergeback_rejected_decomposed_pairing_subcapture_boundary"
                )
            elif gap_sec >= FORCED_EPISODE_SPLIT_GAP_SEC:
                merge_reason = "mergeback_rejected_forced_split_min_activation_gap"
            elif gap_sec > MAX_ADJACENT_EPISODE_MERGEBACK_GAP_SEC:
                merge_reason = "mergeback_rejected_large_gap"
            elif similarity < ADJACENT_EPISODE_MERGE_SIMILARITY:
                merge_reason = "mergeback_rejected_low_similarity"
            elif (
                merged_meaningful_union_size > MAX_MERGED_EPISODE_MEANINGFUL_CODES
            ):
                merge_reason = "mergeback_rejected_large_meaningful_union"
            elif merged_coherence < MIN_ADJACENT_MERGED_EPISODE_COHERENCE:
                merge_reason = "mergeback_rejected_low_coherence"
            else:
                merge_accepted = True
                merge_reason = "mergeback_accepted_high_similarity"

            mergeback_debug.append(
                {
                    "left_episode_start_ts": round(previous_episode.start_ts, 3),
                    "right_episode_start_ts": round(episode.start_ts, 3),
                    "gap_sec": round(gap_sec, 3),
                    "decomposed_subcapture_boundary": decomposed_subcapture_boundary,
                    "similarity": round(similarity, 3),
                    "merged_coherence": merged_coherence,
                    "merged_meaningful_union_size": merged_meaningful_union_size,
                    "merge_accepted": merge_accepted,
                    "merge_reason": merge_reason,
                }
            )

            if merge_accepted:
                merged_episodes[-1] = merged_episode
            else:
                merged_episodes.append(episode)

        return merged_episodes, mergeback_debug

    def _episode_signature_similarity(
        self,
        first: PairingEpisode,
        second: PairingEpisode,
    ) -> float:
        """Compare normalized episode signatures without exact-match reliance."""

        if first.episode_signature and first.episode_signature == second.episode_signature:
            return 1.0

        first_parts = set(
            part for part in first.episode_signature.split(">>") if part.strip()
        )
        second_parts = set(
            part for part in second.episode_signature.split(">>") if part.strip()
        )
        if not first_parts or not second_parts:
            return 0.0
        return len(first_parts & second_parts) / max(1, len(first_parts | second_parts))

    def _episode_similarity(
        self,
        first: PairingEpisode,
        second: PairingEpisode,
    ) -> float:
        """Compare two episodes by meaningful overlap and structural similarity."""

        meaningful_union = first.meaningful_codes | second.meaningful_codes
        meaningful_overlap = (
            len(first.meaningful_codes & second.meaningful_codes) / max(1, len(meaningful_union))
            if meaningful_union
            else 0.0
        )
        signature_similarity = self._episode_signature_similarity(first, second)
        cluster_similarity = 1.0 - min(
            abs(len(first.clusters) - len(second.clusters))
            / max(1, len(first.clusters), len(second.clusters)),
            1.0,
        )
        quality_similarity = 1.0 - min(
            abs(first.episode_quality_score - second.episode_quality_score),
            1.0,
        )
        weak_union = first.weak_codes | second.weak_codes
        total_union = first.distinct_codes | second.distinct_codes
        weak_penalty = len(weak_union) / max(1, len(total_union)) if total_union else 0.0
        score = (
            meaningful_overlap * 0.5
            + signature_similarity * 0.2
            + cluster_similarity * 0.15
            + quality_similarity * 0.15
            - weak_penalty * 0.15
        )
        return max(0.0, min(1.0, round(score, 3)))

    def _episode_similarity_to_family(
        self,
        episode: PairingEpisode,
        family: CandidateFamily,
    ) -> float:
        """Score an episode against a family by its best-fit family member."""

        if not family.episodes:
            return 0.0
        return max(
            self._episode_similarity(episode, candidate)
            for candidate in family.episodes
        )

    def _candidate_family_kind_hint(
        self,
        episodes: list[PairingEpisode],
    ) -> str:
        """Provide a coarse behavioral hint for diagnostics only."""

        if not episodes:
            return "unknown"

        signature_counter = Counter(episode.episode_signature for episode in episodes)
        repeated_signatures = sum(
            1 for count in signature_counter.values() if count >= MIN_DOOR_SIDE_SUPPORT
        )
        if len(signature_counter) == 1:
            return "single_pattern"
        if repeated_signatures >= 2:
            return "alternating_two_side"
        if len(signature_counter) > 1:
            return "mixed"
        return "unknown"

    def _summarize_candidate_family(
        self,
        family_id: str,
        episodes: list[PairingEpisode],
    ) -> CandidateFamily:
        """Summarize one candidate family from its grouped episodes."""

        ordered_episodes = sorted(episodes, key=lambda episode: episode.start_ts)
        meaningful_union: set[str] = set()
        weak_union: set[str] = set()
        signature_counter: Counter[str] = Counter()
        for episode in ordered_episodes:
            meaningful_union |= set(episode.meaningful_codes)
            weak_union |= set(episode.weak_codes)
            signature_counter[episode.episode_signature] += 1

        coherence_score = round(
            sum(
                max(
                    (
                        self._episode_similarity(episode, other)
                        for other in ordered_episodes
                        if other is not episode
                    ),
                    default=1.0,
                )
                for episode in ordered_episodes
            )
            / max(1, len(ordered_episodes)),
            3,
        )
        dominant_signature = signature_counter.most_common(1)[0][0] if signature_counter else ""
        return CandidateFamily(
            family_id=family_id,
            episodes=ordered_episodes,
            episode_count=len(ordered_episodes),
            meaningful_union=meaningful_union,
            weak_union=weak_union,
            dominant_signature=dominant_signature,
            signature_variant_count=len(signature_counter),
            coherence_score=coherence_score,
            family_kind_hint=self._candidate_family_kind_hint(ordered_episodes),
        )

    def _family_adjacency_score(
        self,
        first: CandidateFamily,
        second: CandidateFamily,
    ) -> float:
        """Measure how strongly two families alternate in time order."""

        ordered = sorted(
            [(episode, "first") for episode in first.episodes]
            + [(episode, "second") for episode in second.episodes],
            key=lambda item: item[0].start_ts,
        )
        if len(ordered) < 2:
            return 0.0

        cross_transitions = sum(
            1
            for previous, current in zip(ordered, ordered[1:])
            if previous[1] != current[1]
        )
        return round(
            cross_transitions / max(1, min(first.episode_count, second.episode_count)),
            3,
        )

    def _can_merge_candidate_families(
        self,
        first: CandidateFamily,
        second: CandidateFamily,
    ) -> tuple[bool, dict[str, Any]]:
        """Only merge families when the hypothetical merged family stays clean."""

        adjacency_score = self._family_adjacency_score(first, second)
        merged_family = self._summarize_candidate_family(
            first.family_id,
            list(first.episodes) + list(second.episodes),
        )
        merged_weak_share = round(self._winning_family_weak_share(merged_family), 3)
        required_coherence = max(
            MIN_MERGED_FAMILY_COHERENCE_SCORE,
            min(first.coherence_score, second.coherence_score) - 0.05,
        )

        merge_accepted = False
        merge_reason = "merge_rejected_low_adjacency"
        if adjacency_score < MIN_FAMILY_MERGE_ADJACENCY_SCORE:
            merge_reason = "merge_rejected_low_adjacency"
        elif (
            len(merged_family.meaningful_union) > MAX_WINNING_FAMILY_MEANINGFUL_CODES
        ):
            merge_reason = "merge_rejected_large_meaningful_union"
        elif (
            merged_family.signature_variant_count
            > MAX_MERGED_FAMILY_SIGNATURE_VARIANTS
        ):
            merge_reason = "merge_rejected_too_fragmented"
        elif merged_weak_share > MAX_MERGED_FAMILY_WEAK_CODE_SHARE:
            merge_reason = "merge_rejected_too_noisy"
        elif merged_family.coherence_score < required_coherence:
            merge_reason = "merge_rejected_low_coherence"
        else:
            merge_accepted = True
            merge_reason = "merge_improves_or_preserves_family_quality"

        return merge_accepted, {
            "first_family_id": first.family_id,
            "second_family_id": second.family_id,
            "adjacency_score": round(adjacency_score, 3),
            "merged_coherence_score": round(merged_family.coherence_score, 3),
            "merged_meaningful_union_size": len(merged_family.meaningful_union),
            "merged_weak_code_share": merged_weak_share,
            "merged_signature_variant_count": merged_family.signature_variant_count,
            "merge_accepted": merge_accepted,
            "merge_reason": merge_reason,
        }

    def _group_candidate_families(
        self,
        episodes: list[PairingEpisode],
    ) -> tuple[list[CandidateFamily], list[dict[str, Any]]]:
        """Group repeated similar episodes into competing candidate families."""

        grouped_episodes: list[list[PairingEpisode]] = []
        for episode in episodes:
            best_index: int | None = None
            best_similarity = 0.0
            for index, family_episodes in enumerate(grouped_episodes):
                family = self._summarize_candidate_family(
                    f"family_{index + 1}",
                    family_episodes,
                )
                similarity = self._episode_similarity_to_family(episode, family)
                if (
                    similarity >= MIN_EPISODE_SIGNATURE_SIMILARITY
                    and similarity > best_similarity
                ):
                    best_similarity = similarity
                    best_index = index

            if best_index is None:
                grouped_episodes.append([episode])
            else:
                grouped_episodes[best_index].append(episode)

        families = [
            self._summarize_candidate_family(f"family_{index + 1}", family_episodes)
            for index, family_episodes in enumerate(grouped_episodes)
        ]
        family_merge_debug: list[dict[str, Any]] = []

        merged = True
        while merged and len(families) > 1:
            merged = False
            for index, first in enumerate(families):
                for second_index in range(index + 1, len(families)):
                    second = families[second_index]
                    can_merge, merge_details = self._can_merge_candidate_families(
                        first,
                        second,
                    )
                    family_merge_debug.append(merge_details)
                    if not can_merge:
                        continue

                    merged_family = self._summarize_candidate_family(
                        first.family_id,
                        list(first.episodes) + list(second.episodes),
                    )
                    families[index] = merged_family
                    del families[second_index]
                    merged = True
                    break
                if merged:
                    break

        return (
            [
                self._summarize_candidate_family(
                    f"family_{index + 1}",
                    family.episodes,
                )
                for index, family in enumerate(families)
            ],
            family_merge_debug,
        )

    def _winning_family_weak_share(self, family: CandidateFamily) -> float:
        """Return how much of a family's code universe is weak/noisy."""

        total_codes = len(family.meaningful_union | family.weak_union)
        return len(family.weak_union) / max(1, total_codes)

    def _select_winning_family(
        self,
        families: list[CandidateFamily],
    ) -> tuple[CandidateFamily | None, str]:
        """Choose a winner only when one family clearly dominates the session."""

        if not families:
            return None, "not_enough_assignable_episodes"

        total_episodes = sum(family.episode_count for family in families)
        ranked_families = sorted(
            families,
            key=lambda family: (
                family.episode_count,
                family.coherence_score,
                -len(family.meaningful_union),
                family.family_id,
            ),
            reverse=True,
        )
        winner = ranked_families[0]
        runner_up = ranked_families[1] if len(ranked_families) > 1 else None

        if winner.episode_count < MIN_WINNING_FAMILY_EPISODES:
            return None, "not_enough_assignable_episodes"
        if winner.coherence_score < MIN_FAMILY_COHERENCE_SCORE:
            return None, "family_coherence_too_low"
        if (
            winner.signature_variant_count
            > MAX_WINNING_FAMILY_SIGNATURE_VARIANTS
        ):
            return None, "winning_family_too_fragmented"

        winner_coverage = winner.episode_count / max(1, total_episodes)
        if winner_coverage < MIN_WINNING_FAMILY_COVERAGE:
            return None, "winning_family_coverage_too_low"

        if len(winner.meaningful_union) > MAX_WINNING_FAMILY_MEANINGFUL_CODES:
            return None, "winning_family_too_large_or_noisy"
        if self._winning_family_weak_share(winner) > MAX_WINNING_FAMILY_WEAK_CODE_SHARE:
            return None, "winning_family_too_large_or_noisy"

        if runner_up is not None:
            margin_episodes = winner.episode_count - runner_up.episode_count
            margin_ratio = winner.episode_count / max(1, runner_up.episode_count)
            if (
                margin_episodes < MIN_WINNING_MARGIN_EPISODES
                or margin_ratio < MIN_WINNING_MARGIN_RATIO
            ):
                return None, "winner_margin_too_small"

        return winner, "clear_full_window_winner"

    def _alternating_run_length(self, labels: list[str]) -> int:
        """Return the longest contiguous alternating run in a label sequence."""

        if not labels:
            return 0

        best = 1
        current = 1
        for index in range(1, len(labels)):
            if labels[index] != labels[index - 1]:
                current += 1
            else:
                current = 1
            best = max(best, current)
        return best

    def _analyze_family_alternation(
        self,
        family: CandidateFamily,
    ) -> AlternationAnalysis:
        """Detect repeated A/B side alternation from behavioral episode groups."""

        if family.episode_count < MIN_DOOR_ALTERNATING_EPISODES:
            return AlternationAnalysis(
                has_two_sides=False,
                side_a_codes=set(),
                side_b_codes=set(),
                alternating_episode_count=0,
                alternation_ratio=0.0,
                alternation_sequence=[],
                reason="not_enough_family_episodes_for_alternation",
            )

        # Stage 1: cluster similar episodes into possible state-side groups.
        provisional_groups: list[list[PairingEpisode]] = []
        for episode in family.episodes:
            best_index: int | None = None
            best_similarity = 0.0
            for index, group in enumerate(provisional_groups):
                similarity = max(
                    self._episode_similarity(episode, candidate)
                    for candidate in group
                )
                if (
                    similarity >= MIN_EPISODE_SIGNATURE_SIMILARITY
                    and similarity > best_similarity
                ):
                    best_similarity = similarity
                    best_index = index

            if best_index is None:
                provisional_groups.append([episode])
            else:
                provisional_groups[best_index].append(episode)

        candidate_groups = [
            {
                "episodes": sorted(group, key=lambda episode: episode.start_ts),
                "meaningful_union": set().union(
                    *(episode.meaningful_codes for episode in group)
                ),
            }
            for group in provisional_groups
            if len(group) >= MIN_DOOR_SIDE_SUPPORT
        ]

        if len(candidate_groups) < 2:
            return AlternationAnalysis(
                has_two_sides=False,
                side_a_codes=set(),
                side_b_codes=set(),
                alternating_episode_count=0,
                alternation_ratio=0.0,
                alternation_sequence=[],
                reason="not_enough_repeated_behavioral_side_groups",
            )

        # Stage 2: compare every repeated side pair and keep the strongest A/B
        # explanation, while retaining the best near miss for diagnostics.
        best_result: AlternationAnalysis | None = None
        best_score = -1.0
        best_near_result: AlternationAnalysis | None = None
        best_near_score = -1.0
        for index, side_a_group in enumerate(candidate_groups):
            for side_b_group in candidate_groups[index + 1:]:
                structural_richness = (
                    any(
                        len(episode.clusters) > 1
                        for episode in side_a_group["episodes"] + side_b_group["episodes"]
                    )
                    or len(side_a_group["meaningful_union"]) > 1
                    or len(side_b_group["meaningful_union"]) > 1
                )
                simple_two_code_pair = (
                    len(side_a_group["meaningful_union"]) == 1
                    and len(side_b_group["meaningful_union"]) == 1
                    and side_a_group["meaningful_union"].isdisjoint(
                        side_b_group["meaningful_union"]
                    )
                )
                if not structural_richness and not simple_two_code_pair:
                    continue

                # Stage 3: label each original episode against this candidate
                # A/B pair; ambiguous episodes are deliberately left unlabeled.
                side_labels: list[str | None] = []
                labeled_sequence: list[str] = []
                side_a_support = 0
                side_b_support = 0
                for episode in family.episodes:
                    similarity_a = max(
                        self._episode_similarity(episode, candidate)
                        for candidate in side_a_group["episodes"]
                    )
                    similarity_b = max(
                        self._episode_similarity(episode, candidate)
                        for candidate in side_b_group["episodes"]
                    )
                    if (
                        max(similarity_a, similarity_b) < MIN_EPISODE_SIGNATURE_SIMILARITY
                        or abs(similarity_a - similarity_b) < 0.08
                    ):
                        side_labels.append(None)
                        continue

                    label = BUCKET_A if similarity_a > similarity_b else BUCKET_B
                    side_labels.append(label)
                    labeled_sequence.append(label)
                    if label == BUCKET_A:
                        side_a_support += 1
                    else:
                        side_b_support += 1

                labeled_episode_count = len(labeled_sequence)
                labeled_coverage = labeled_episode_count / max(1, family.episode_count)
                compressed_labeled_sequence: list[str] = []
                for label in labeled_sequence:
                    if not compressed_labeled_sequence or compressed_labeled_sequence[-1] != label:
                        compressed_labeled_sequence.append(label)
                side_repeat_count = labeled_episode_count - len(compressed_labeled_sequence)
                alternating_episode_count = self._alternating_run_length(
                    compressed_labeled_sequence
                )
                alternation_ratio = (
                    alternating_episode_count / max(1, len(compressed_labeled_sequence))
                    if compressed_labeled_sequence
                    else 0.0
                )
                # Stage 4: derive side-defining codes from labeled behavior,
                # not raw frequency alone.
                side_a_code_counts: Counter[str] = Counter()
                side_b_code_counts: Counter[str] = Counter()
                for episode, label in zip(family.episodes, side_labels):
                    if label == BUCKET_A:
                        side_a_code_counts.update(episode.meaningful_codes)
                    elif label == BUCKET_B:
                        side_b_code_counts.update(episode.meaningful_codes)

                side_a_codes = {
                    code
                    for code, count in side_a_code_counts.items()
                    if count / max(1, side_a_support) >= MIN_PRIMARY_EPISODE_PRESENCE
                    and count / max(1, side_a_support)
                    > side_b_code_counts.get(code, 0) / max(1, side_b_support)
                    and not self._is_low_information_code(code)
                }
                side_b_codes = {
                    code
                    for code, count in side_b_code_counts.items()
                    if count / max(1, side_b_support) >= MIN_PRIMARY_EPISODE_PRESENCE
                    and count / max(1, side_b_support)
                    > side_a_code_counts.get(code, 0) / max(1, side_a_support)
                    and not self._is_low_information_code(code)
                }
                if not side_a_codes and side_a_group["meaningful_union"]:
                    side_a_codes = {
                        max(
                            side_a_group["meaningful_union"],
                            key=self._code_quality_score,
                        )
                    }
                if not side_b_codes and side_b_group["meaningful_union"]:
                    side_b_codes = {
                        max(
                            side_b_group["meaningful_union"],
                            key=self._code_quality_score,
                        )
                    }

                distinctness = 1.0 - (
                    len(side_a_codes & side_b_codes)
                    / max(1, len(side_a_codes | side_b_codes))
                )
                if distinctness <= 0.2:
                    continue

                score = (
                    alternation_ratio * 0.45
                    + labeled_coverage * 0.25
                    + (min(side_a_support, side_b_support) / max(1, family.episode_count)) * 0.2
                    + distinctness * 0.1
                )
                # Stage 5: apply the door thresholds after all evidence has a
                # concrete failure reason for diagnostics/UI.
                threshold_failures: list[str] = []
                if side_a_support < MIN_DOOR_SIDE_SUPPORT:
                    threshold_failures.append("side_a_support_too_low")
                if side_b_support < MIN_DOOR_SIDE_SUPPORT:
                    threshold_failures.append("side_b_support_too_low")
                if labeled_coverage < MIN_DOOR_LABELED_COVERAGE:
                    threshold_failures.append("labeled_coverage_too_low")
                if alternating_episode_count < MIN_DOOR_ALTERNATING_EPISODES:
                    threshold_failures.append("alternating_episode_count_too_low")
                if alternation_ratio < MIN_DOOR_ALTERNATION_RATIO:
                    threshold_failures.append("alternation_ratio_too_low")

                candidate_result = AlternationAnalysis(
                    has_two_sides=not threshold_failures,
                    side_a_codes=side_a_codes,
                    side_b_codes=side_b_codes,
                    alternating_episode_count=alternating_episode_count,
                    alternation_ratio=round(alternation_ratio, 3),
                    alternation_sequence=labeled_sequence,
                    reason=(
                        "behavioral_side_groups_show_repeated_alternation"
                        if not threshold_failures
                        else ",".join(threshold_failures)
                    ),
                    labeled_episode_count=labeled_episode_count,
                    labeled_coverage=round(labeled_coverage, 3),
                    side_a_support=side_a_support,
                    side_b_support=side_b_support,
                    episode_labels=side_labels,
                    compressed_alternation_sequence=compressed_labeled_sequence,
                    side_repeat_count=side_repeat_count,
                )
                if score > best_near_score:
                    best_near_score = score
                    best_near_result = candidate_result

                if threshold_failures:
                    continue

                if score > best_score:
                    best_score = score
                    best_result = candidate_result

        if best_result is None:
            if best_near_result is not None:
                return best_near_result
            return AlternationAnalysis(
                has_two_sides=False,
                side_a_codes=set(),
                side_b_codes=set(),
                alternating_episode_count=0,
                alternation_ratio=0.0,
                alternation_sequence=[],
                reason="no_reliable_alternating_two_side_structure",
            )

        return best_result

    def _select_cross_family_door_candidate(
        self,
        ranked_families: list[CandidateFamily],
        all_episodes: list[PairingEpisode],
    ) -> tuple[CandidateFamily, AlternationAnalysis, dict[str, Any]] | None:
        """Find a door whose two sides were split into competing families.

        A door pairing should not become a stateless/PIR-style success just
        because one side has slightly more samples. If two repeated disjoint
        families alternate like A/B states, promote their combined evidence into
        the winning door family before anchor fallback or stateless acceptance.
        """

        # Stage 1: only repeated, clean families can participate in cross-family
        # door recovery; noisy one-offs stay out of the candidate pool.
        repeated_families = [
            family
            for family in ranked_families
            if family.episode_count >= MIN_DOOR_SIDE_SUPPORT
            and family.meaningful_union
            and self._winning_family_weak_share(family) <= MAX_WINNING_FAMILY_WEAK_CODE_SHARE
        ]
        if len(repeated_families) < 2:
            return None

        # Stage 2: test every disjoint pair as possible door sides and retain
        # rejected attempts for diagnostics.
        attempts: list[dict[str, Any]] = []
        best: tuple[float, CandidateFamily, AlternationAnalysis, dict[str, Any]] | None = None
        total_episodes = max(1, len(all_episodes))
        for index, first in enumerate(repeated_families):
            for second in repeated_families[index + 1:]:
                overlap = first.meaningful_union & second.meaningful_union
                if overlap:
                    attempts.append(
                        {
                            "source_family_ids": [first.family_id, second.family_id],
                            "selected": False,
                            "reason": "families_share_meaningful_codes",
                            "overlap": _as_sorted_list(overlap),
                        }
                    )
                    continue

                combined_family = self._summarize_candidate_family(
                    f"door_pair_{first.family_id}_{second.family_id}",
                    list(first.episodes) + list(second.episodes),
                )
                if len(combined_family.meaningful_union) > max(6, MAX_DOOR_MEANINGFUL_CODES):
                    attempts.append(
                        {
                            "source_family_ids": [first.family_id, second.family_id],
                            "selected": False,
                            "reason": "combined_door_family_too_noisy",
                            "meaningful_union": _as_sorted_list(
                                combined_family.meaningful_union
                            ),
                        }
                    )
                    continue

                # Stage 3: merge the two families only long enough to evaluate
                # whether their combined timeline behaves like A/B alternation.
                alternation = self._analyze_family_alternation(combined_family)
                combined_coverage = combined_family.episode_count / total_episodes
                score = (
                    alternation.alternation_ratio * 0.45
                    + alternation.labeled_coverage * 0.2
                    + combined_coverage * 0.2
                    + (
                        min(alternation.side_a_support, alternation.side_b_support)
                        / max(1, combined_family.episode_count)
                    )
                    * 0.15
                )
                attempt = {
                    "source_family_ids": [first.family_id, second.family_id],
                    "selected": False,
                    "reason": alternation.reason,
                    "score": round(score, 3),
                    "combined_coverage": round(combined_coverage, 3),
                    "side_a_support": alternation.side_a_support,
                    "side_b_support": alternation.side_b_support,
                    "alternation_ratio": alternation.alternation_ratio,
                    "labeled_coverage": alternation.labeled_coverage,
                    "side_a_codes": _as_sorted_list(alternation.side_a_codes),
                    "side_b_codes": _as_sorted_list(alternation.side_b_codes),
                }
                attempts.append(attempt)

                if not alternation.has_two_sides:
                    continue
                if combined_coverage < max(0.4, MIN_DOOR_LABELED_COVERAGE - 0.1):
                    continue

                # Stage 4: choose the strongest accepted cross-family door
                # explanation, not merely the largest family by itself.
                if best is None or score > best[0]:
                    details = {
                        "cross_family_door_pairing_attempted": True,
                        "cross_family_door_pairing_selected": True,
                        "cross_family_door_reason": (
                            "two_repeated_families_form_door_sides"
                        ),
                        "cross_family_door_source_family_ids": [
                            first.family_id,
                            second.family_id,
                        ],
                        "cross_family_door_attempts": attempts[:8],
                        "source_family_ids": [first.family_id, second.family_id],
                        "reason": "cross_family_door_side_pair",
                        "door_inference_source": "cross_family",
                    }
                    best = (score, combined_family, alternation, details)

        if best is None:
            return None

        _score, family, alternation, details = best
        details["cross_family_door_attempts"] = [
            {
                **attempt,
                "selected": attempt.get("source_family_ids")
                == details["source_family_ids"],
            }
            for attempt in attempts[:8]
        ]
        return family, alternation, details

    def _pairing_code_reliability(
        self,
        code: str,
        episode_presence_ratio: float,
    ) -> float:
        """Compute a conservative pairing-time code reliability score."""

        return round(
            min(
                1.0,
                episode_presence_ratio * 0.7 + self._code_quality_score(code) * 0.3,
            ),
            3,
        )

    def _winner_is_door_like_or_suspect(
        self,
        family: CandidateFamily,
        alternation: AlternationAnalysis,
    ) -> bool:
        """Gate door-family auxiliary recruitment conservatively.

        Auxiliary recruitment is only safe once the winner already looks like a
        door/stateful family. We do not run this logic for clear stateless/simple
        winners because pairing-time same-window proximity is too weak there.
        """

        if alternation.has_two_sides:
            return True
        if family.family_kind_hint != "alternating_two_side":
            return False
        return (
            alternation.labeled_coverage >= max(
                0.4,
                MIN_DOOR_LABELED_COVERAGE - 0.2,
            )
            and alternation.side_a_support >= MIN_DOOR_SIDE_SUPPORT
            and alternation.side_b_support >= MIN_DOOR_SIDE_SUPPORT
        )

    def _episode_interval_distance(
        self,
        first: PairingEpisode,
        second: PairingEpisode,
    ) -> float:
        """Return gap between episode intervals, or zero when they overlap."""

        if second.start_ts > first.end_ts:
            return max(0.0, second.start_ts - first.end_ts)
        if first.start_ts > second.end_ts:
            return max(0.0, first.start_ts - second.end_ts)
        return 0.0

    def _collect_winner_episode_context(
        self,
        winning_family: CandidateFamily,
        all_episodes: list[PairingEpisode],
        state_anchor_codes: set[str],
    ) -> dict[str, Any]:
        """Collect the only episode universe eligible for door-family recruitment."""

        episode_index_by_identity = {
            id(episode): index for index, episode in enumerate(all_episodes)
        }
        winner_episode_indices = sorted(
            episode_index_by_identity[id(episode)]
            for episode in winning_family.episodes
            if id(episode) in episode_index_by_identity
        )
        winner_index_set = set(winner_episode_indices)
        neighboring_episode_map: dict[int, list[int]] = {}
        neighboring_episode_indices: set[int] = set()

        for winner_index in winner_episode_indices:
            winner_episode = all_episodes[winner_index]
            nearby: list[int] = []
            for episode_index, episode in enumerate(all_episodes):
                if episode_index in winner_index_set:
                    continue
                if (
                    self._episode_interval_distance(winner_episode, episode)
                    > AUXILIARY_NEAR_EPISODE_WINDOW_SEC
                ):
                    continue
                nearby.append(episode_index)
                neighboring_episode_indices.add(episode_index)
            neighboring_episode_map[winner_index] = nearby

        return {
            "winner_episode_indices": winner_episode_indices,
            "winner_episode_index_set": winner_index_set,
            "winner_time_spans": [
                {
                    "index": index,
                    "start_ts": round(all_episodes[index].start_ts, 3),
                    "end_ts": round(all_episodes[index].end_ts, 3),
                }
                for index in winner_episode_indices
            ],
            "neighboring_episode_indices": sorted(neighboring_episode_indices),
            "neighboring_episode_map": neighboring_episode_map,
            "winner_anchor_codes": _as_sorted_list(state_anchor_codes),
        }

    def _code_shape_similarity(
        self,
        first: str,
        second: str,
    ) -> float:
        """Approximate whether two raw RF codes look like the same family shape."""

        if not first or not second:
            return 0.0
        max_len = max(len(first), len(second))
        prefix = 0
        while prefix < min(len(first), len(second)) and first[prefix] == second[prefix]:
            prefix += 1
        suffix = 0
        while (
            suffix < min(len(first), len(second))
            and first[len(first) - 1 - suffix] == second[len(second) - 1 - suffix]
        ):
            suffix += 1
        length_similarity = 1.0 - (abs(len(first) - len(second)) / max(1, max_len))
        class_matches = sum(
            1
            for left, right in zip(first, second)
            if left.isdigit() == right.isdigit()
        )
        class_similarity = class_matches / max(1, min(len(first), len(second)))
        score = (
            (prefix / max(1, max_len)) * 0.45
            + (suffix / max(1, max_len)) * 0.15
            + length_similarity * 0.25
            + class_similarity * 0.15
        )
        return max(0.0, min(1.0, round(score, 3)))

    def _episode_code_is_independent_leader(
        self,
        episode: PairingEpisode,
        code: str,
        state_anchor_codes: set[str],
    ) -> bool:
        """Return True when a code behaves like its own burst/episode identity."""

        if code not in episode.meaningful_codes:
            return False

        for cluster in episode.clusters:
            cluster_codes = set(cluster.distinct_codes)
            if code not in cluster_codes:
                continue
            if cluster_codes & state_anchor_codes:
                continue
            meaningful_cluster_codes = [
                candidate
                for candidate in cluster_codes
                if candidate in episode.meaningful_codes
            ]
            if not meaningful_cluster_codes:
                continue
            best_code = max(
                meaningful_cluster_codes,
                key=lambda candidate: (
                    self._code_quality_score(candidate),
                    candidate,
                ),
            )
            if best_code == code:
                return True

        if episode.distinct_codes & state_anchor_codes:
            return False
        best_episode_code = max(
            episode.meaningful_codes,
            key=lambda candidate: (
                self._code_quality_score(candidate),
                candidate,
            ),
        )
        return best_episode_code == code

    def _compute_auxiliary_shape_match_score(
        self,
        *,
        code: str,
        state_anchor_codes: set[str],
        winner_episode_coverage: float,
        companion_rate: float,
        independent_rate: float,
        loser_family_ratio: float,
        quality_score: float,
        low_information: bool,
    ) -> float:
        """Estimate whether a candidate looks like part of the door family.

        This is intentionally heuristic and readable. We combine:
        - string-family similarity to current state anchors
        - how often the code shows up around winner episodes
        - whether it behaves like a persistent nearby family burst vs pure trailer
        - loser-family pressure as a strong negative signal
        """

        anchor_shape = max(
            (self._code_shape_similarity(code, anchor) for anchor in state_anchor_codes),
            default=0.0,
        )
        behavior_support = min(
            1.0,
            winner_episode_coverage * 0.45
            + min(independent_rate, 1.0) * 0.25
            + min(companion_rate, 1.0) * 0.1
            + min(quality_score, 1.0) * 0.2,
        )
        score = anchor_shape * 0.55 + behavior_support * 0.45
        score -= loser_family_ratio * 0.45
        if low_information:
            score -= 0.1
        return max(0.0, min(1.0, round(score, 3)))

    def _classify_auxiliary_candidate(
        self,
        candidate: AuxiliaryAssociationCandidate,
    ) -> AuxiliaryAssociationCandidate:
        """Classify a winner-relative non-anchor code conservatively."""

        total_winner_hits = candidate.same_episode_hits + candidate.near_episode_hits
        minimum_shape_match = 1.0 - AUXILIARY_MAX_TYPE_SHAPE_MISMATCH

        if candidate.loser_family_ratio > AUXILIARY_MAX_LOSER_FAMILY_RATIO:
            candidate.classification = "reject"
            candidate.reason = "represented_in_loser_families"
            return candidate

        if (
            candidate.same_burst_hits >= COMPANION_ONLY_MIN_SAME_BURST_HITS
            and candidate.companion_rate >= COMPANION_ONLY_MIN_COMPANION_RATE
            and candidate.independent_rate < AUXILIARY_MIN_INDEPENDENT_RATE_FOR_FAMILY_AUX
        ):
            candidate.classification = "companion_only"
            candidate.reason = "repeated_same_burst_companion_pattern"
            return candidate

        if (
            total_winner_hits < AUXILIARY_MIN_WINNER_EPISODE_HITS
            and candidate.winner_episode_coverage < AUXILIARY_MIN_WINNER_EPISODE_COVERAGE
        ):
            candidate.classification = "reject"
            candidate.reason = "winner_episode_association_too_sparse"
            return candidate

        if candidate.low_information:
            candidate.classification = "reject"
            candidate.reason = "low_information_without_companion_pattern"
            return candidate

        if candidate.quality_score < AUXILIARY_MIN_QUALITY_SCORE:
            candidate.classification = "reject"
            candidate.reason = "quality_below_auxiliary_floor"
            return candidate

        if candidate.shape_match_score < minimum_shape_match:
            candidate.classification = "reject"
            candidate.reason = "shape_mismatch_with_door_family"
            return candidate

        if candidate.companion_rate > AUXILIARY_MAX_COMPANION_RATE_FOR_FAMILY_AUX:
            candidate.classification = "reject"
            candidate.reason = "too_companion_dominated_for_family_auxiliary"
            return candidate

        if candidate.independent_rate < AUXILIARY_MIN_INDEPENDENT_RATE_FOR_FAMILY_AUX:
            candidate.classification = "reject"
            candidate.reason = "independent_rate_too_low_for_family_auxiliary"
            return candidate

        candidate.classification = "family_auxiliary"
        candidate.reason = "winner_relative_auxiliary_with_independent_support"
        return candidate

    def _build_auxiliary_association_candidates(
        self,
        winning_family: CandidateFamily,
        all_episodes: list[PairingEpisode],
        state_anchor_codes: set[str],
        loser_families: list[CandidateFamily],
        winner_context: dict[str, Any],
    ) -> list[AuxiliaryAssociationCandidate]:
        """Build winner-relative door-family auxiliary candidates only."""

        winner_episode_indices: list[int] = list(
            winner_context.get("winner_episode_indices", [])
        )
        neighboring_episode_indices: list[int] = list(
            winner_context.get("neighboring_episode_indices", [])
        )
        neighboring_episode_map: dict[int, list[int]] = dict(
            winner_context.get("neighboring_episode_map", {})
        )
        candidate_codes: set[str] = set()
        for episode_index in winner_episode_indices + neighboring_episode_indices:
            if 0 <= episode_index < len(all_episodes):
                candidate_codes |= set(all_episodes[episode_index].distinct_codes)
        candidate_codes -= set(state_anchor_codes)

        winner_episode_count = max(1, len(winner_episode_indices))
        candidates: list[AuxiliaryAssociationCandidate] = []
        for code in sorted(candidate_codes):
            same_episode_hits = 0
            same_burst_hits = 0
            near_episode_hit_indices: set[int] = set()
            associated_winner_indices: set[int] = set()
            independent_episode_indices: set[int] = set()

            for winner_index in winner_episode_indices:
                episode = all_episodes[winner_index]
                if code in episode.distinct_codes:
                    same_episode_hits += 1
                    associated_winner_indices.add(winner_index)
                if any(
                    code in cluster.distinct_codes
                    and bool(set(cluster.distinct_codes) & state_anchor_codes)
                    for cluster in episode.clusters
                ):
                    same_burst_hits += 1
                if self._episode_code_is_independent_leader(
                    episode,
                    code,
                    state_anchor_codes,
                ):
                    independent_episode_indices.add(winner_index)

                for near_index in neighboring_episode_map.get(winner_index, []):
                    near_episode = all_episodes[near_index]
                    if code not in near_episode.distinct_codes:
                        continue
                    near_episode_hit_indices.add(near_index)
                    associated_winner_indices.add(winner_index)
                    if self._episode_code_is_independent_leader(
                        near_episode,
                        code,
                        state_anchor_codes,
                    ):
                        independent_episode_indices.add(near_index)

            near_episode_hits = len(near_episode_hit_indices)
            independent_episode_hits = len(independent_episode_indices)
            winner_episode_coverage = len(associated_winner_indices) / winner_episode_count

            loser_family_hits = sum(
                1
                for family in loser_families
                for episode in family.episodes
                if code in episode.meaningful_codes
            )
            total_visible_hits = same_episode_hits + near_episode_hits + loser_family_hits
            loser_family_ratio = loser_family_hits / max(1, total_visible_hits)
            total_winner_hits = same_episode_hits + near_episode_hits
            companion_rate = same_burst_hits / max(1, total_winner_hits)
            independent_rate = independent_episode_hits / max(1, total_winner_hits)
            quality_score = self._code_quality_score(code)
            low_information = self._is_low_information_code(code)
            shape_match_score = self._compute_auxiliary_shape_match_score(
                code=code,
                state_anchor_codes=state_anchor_codes,
                winner_episode_coverage=winner_episode_coverage,
                companion_rate=companion_rate,
                independent_rate=independent_rate,
                loser_family_ratio=loser_family_ratio,
                quality_score=quality_score,
                low_information=low_information,
            )

            candidate = AuxiliaryAssociationCandidate(
                code=code,
                same_episode_hits=same_episode_hits,
                near_episode_hits=near_episode_hits,
                same_burst_hits=same_burst_hits,
                independent_episode_hits=independent_episode_hits,
                winner_episode_coverage=round(winner_episode_coverage, 3),
                loser_family_hits=loser_family_hits,
                loser_family_ratio=round(loser_family_ratio, 3),
                companion_rate=round(companion_rate, 3),
                independent_rate=round(independent_rate, 3),
                quality_score=round(quality_score, 3),
                low_information=low_information,
                shape_match_score=round(shape_match_score, 3),
                classification="reject",
                reason="not_classified_yet",
            )
            candidates.append(self._classify_auxiliary_candidate(candidate))

        return candidates

    def _classify_winner_auxiliary_codes(
        self,
        winning_family: CandidateFamily,
        all_families: list[CandidateFamily],
        all_episodes: list[PairingEpisode],
        state_anchor_codes: set[str],
        all_codes_seen: set[str],
        alternation: AlternationAnalysis,
    ) -> dict[str, Any]:
        """Recruit only winner-relative door-family auxiliaries and companions."""

        if not self._winner_is_door_like_or_suspect(winning_family, alternation):
            return {
                "state_anchor_primary_codes": _as_sorted_list(state_anchor_codes),
                "family_auxiliary_codes": [],
                "companion_only_codes": [],
                "auxiliary_candidates": [],
                "auxiliary_rejects": [],
            }

        loser_families = [
            family
            for family in all_families
            if family.family_id != winning_family.family_id
        ]
        winner_context = self._collect_winner_episode_context(
            winning_family,
            all_episodes,
            state_anchor_codes,
        )
        candidates = self._build_auxiliary_association_candidates(
            winning_family,
            all_episodes,
            state_anchor_codes,
            loser_families,
            winner_context,
        )
        family_auxiliary_codes = _as_sorted_list(
            candidate.code
            for candidate in candidates
            if candidate.classification == "family_auxiliary"
        )
        companion_only_codes = _as_sorted_list(
            candidate.code
            for candidate in candidates
            if candidate.classification == "companion_only"
        )
        auxiliary_rejects = [
            candidate.serialize()
            for candidate in candidates
            if candidate.classification == "reject"
        ]
        auxiliary_candidates = [candidate.serialize() for candidate in candidates]
        known_codes = set(state_anchor_codes) | set(family_auxiliary_codes) | set(
            companion_only_codes
        )
        return {
            "state_anchor_primary_codes": _as_sorted_list(state_anchor_codes),
            "family_auxiliary_codes": family_auxiliary_codes,
            "companion_only_codes": companion_only_codes,
            "auxiliary_candidates": auxiliary_candidates,
            "auxiliary_rejects": auxiliary_rejects,
            "background_candidate_codes": _as_sorted_list(all_codes_seen - known_codes),
            "winner_episode_context": {
                "winner_episode_indices": winner_context["winner_episode_indices"],
                "neighboring_episode_indices": winner_context[
                    "neighboring_episode_indices"
                ],
            },
        }

    def _classify_winning_family_ownership(
        self,
        family: CandidateFamily,
        alternation: AlternationAnalysis,
        all_codes_seen: set[str],
        all_episodes: list[PairingEpisode],
        all_families: list[CandidateFamily],
    ) -> tuple[list[str], list[str], list[str], list[str], dict[str, Any]]:
        """Convert the winning family into outward ownership and seed output."""

        # Stage 1: count family-wide and side-specific code presence. The
        # classifier uses these counts to separate true state anchors from
        # companions and noise.
        family_codes: set[str] = set()
        code_episode_presence: Counter[str] = Counter()
        side_a_presence: Counter[str] = Counter()
        side_b_presence: Counter[str] = Counter()
        for index, episode in enumerate(family.episodes):
            family_codes |= set(episode.distinct_codes)
            for code in episode.distinct_codes:
                code_episode_presence[code] += 1
            label = (
                alternation.episode_labels[index]
                if index < len(alternation.episode_labels)
                else None
            )
            if label == BUCKET_A:
                for code in episode.meaningful_codes:
                    side_a_presence[code] += 1
            elif label == BUCKET_B:
                for code in episode.meaningful_codes:
                    side_b_presence[code] += 1

        per_code_presence = {
            code: {
                "episodes": code_episode_presence[code],
                "ratio": round(
                    code_episode_presence[code] / max(1, family.episode_count),
                    3,
                ),
                "quality_score": round(self._code_quality_score(code), 3),
                "low_information": self._is_low_information_code(code),
            }
            for code in sorted(all_codes_seen)
        }

        primary_codes: set[str] = set()
        secondary_codes: set[str] = set()
        trigger_capable_codes: set[str] = set()
        seed_bucket_a_codes: set[str] = set()
        seed_bucket_b_codes: set[str] = set()
        state_anchor_primary_codes: set[str] = set()
        family_auxiliary_codes: set[str] = set()
        companion_only_codes: set[str] = set()
        auxiliary_candidates: list[dict[str, Any]] = []
        auxiliary_rejects: list[dict[str, Any]] = []
        primary_selection_details: dict[str, Any] = {}
        secondary_selection_details: dict[str, Any] = {}
        trigger_authority_details: dict[str, Any] = {}
        retained_side_a_primary_codes: set[str] = set()
        retained_side_b_primary_codes: set[str] = set()
        door_side_presence_ratios: dict[str, float] = {}
        door_side_primary_requirement_met = not alternation.has_two_sides

        # Door path: both A/B sides must keep a primary state anchor. Losing one
        # side is safer as a failed pairing than a one-sided door model.
        if alternation.has_two_sides:
            for code in sorted(alternation.side_a_codes | alternation.side_b_codes):
                episode_presence_ratio = code_episode_presence[code] / max(
                    1,
                    family.episode_count,
                )
                quality_score = self._code_quality_score(code)
                low_information = self._is_low_information_code(code)
                support_a = side_a_presence[code] / max(1, alternation.side_a_support)
                support_b = side_b_presence[code] / max(1, alternation.side_b_support)
                side_presence_ratio = max(
                    support_a if code in alternation.side_a_codes else 0.0,
                    support_b if code in alternation.side_b_codes else 0.0,
                )
                reliability = self._pairing_code_reliability(
                    code,
                    max(episode_presence_ratio, side_presence_ratio),
                )
                side = None
                if (
                    code in alternation.side_a_codes
                    and support_a >= MIN_PRIMARY_EPISODE_PRESENCE
                    and support_a > support_b
                    and reliability >= MIN_CODE_RELIABILITY_FOR_PRIMARY
                    and (not low_information or reliability >= MIN_CODE_RELIABILITY_FOR_TRIGGER)
                ):
                    side = BUCKET_A
                elif (
                    code in alternation.side_b_codes
                    and support_b >= MIN_PRIMARY_EPISODE_PRESENCE
                    and support_b > support_a
                    and reliability >= MIN_CODE_RELIABILITY_FOR_PRIMARY
                    and (not low_information or reliability >= MIN_CODE_RELIABILITY_FOR_TRIGGER)
                ):
                    side = BUCKET_B

                primary_selection_details[code] = {
                    "episode_presence_ratio": round(episode_presence_ratio, 3),
                    "reliability": reliability,
                    "quality_score": round(quality_score, 3),
                    "low_information": low_information,
                    "side_presence_ratio": round(side_presence_ratio, 3),
                    "side_a_support_ratio": round(support_a, 3),
                    "side_b_support_ratio": round(support_b, 3),
                    "selected": bool(side),
                    "selected_side": side,
                    "reason": (
                        "repeated_side_defining_code"
                        if side
                        else "side_support_or_reliability_too_weak"
                    ),
                }
                if side == BUCKET_A:
                    primary_codes.add(code)
                    seed_bucket_a_codes.add(code)
                    retained_side_a_primary_codes.add(code)
                    door_side_presence_ratios[code] = support_a
                elif side == BUCKET_B:
                    primary_codes.add(code)
                    seed_bucket_b_codes.add(code)
                    retained_side_b_primary_codes.add(code)
                    door_side_presence_ratios[code] = support_b
            # Door seeds must survive pruning on both sides. If one side loses all
            # retained primaries, pairing should fail rather than seed a broken A/B
            # runtime model from asymmetric evidence.
            door_side_primary_requirement_met = bool(
                retained_side_a_primary_codes and retained_side_b_primary_codes
            )
            if not door_side_primary_requirement_met:
                return (
                    [],
                    [],
                    _as_sorted_list(all_codes_seen),
                    [],
                    {
                        "classification_kind": "door",
                        "classification_reason": "door_side_primary_codes_insufficient",
                        "seed_bucket_a_codes": _as_sorted_list(seed_bucket_a_codes),
                        "seed_bucket_b_codes": _as_sorted_list(seed_bucket_b_codes),
                        "retained_side_a_primary_codes": _as_sorted_list(
                            retained_side_a_primary_codes
                        ),
                        "retained_side_b_primary_codes": _as_sorted_list(
                            retained_side_b_primary_codes
                        ),
                        "door_side_primary_requirement_met": False,
                        "per_code_episode_presence": per_code_presence,
                        "primary_selection_details": primary_selection_details,
                        "secondary_selection_details": {},
                        "trigger_authority_details": {},
                    },
                )

            # Door winners get a stricter split between true semantic anchors and
            # other owned family codes. Short trailers or family-adjacent bursts may
            # still be owned, but only state anchors are allowed to stay primary.
            refined_side_a_anchors: set[str] = set()
            refined_side_b_anchors: set[str] = set()
            for side_label, side_codes in (
                (BUCKET_A, set(retained_side_a_primary_codes)),
                (BUCKET_B, set(retained_side_b_primary_codes)),
            ):
                strongest_code = max(
                    side_codes,
                    key=lambda code: (
                        self._pairing_code_reliability(
                            code,
                            code_episode_presence[code] / max(1, family.episode_count),
                        ),
                        self._code_quality_score(code),
                        code,
                    ),
                )
                target_set = (
                    refined_side_a_anchors if side_label == BUCKET_A else refined_side_b_anchors
                )
                target_set.add(strongest_code)
                primary_selection_details.setdefault(strongest_code, {})
                primary_selection_details[strongest_code]["state_anchor_retained"] = True
                primary_selection_details[strongest_code]["state_anchor_reason"] = (
                    "strongest_side_anchor"
                )

                for code in sorted(side_codes - {strongest_code}):
                    side_episode_hits = sum(
                        1
                        for episode, label in zip(
                            family.episodes,
                            alternation.episode_labels,
                        )
                        if label == side_label and code in episode.distinct_codes
                    )
                    same_burst_with_anchor_hits = sum(
                        1
                        for episode, label in zip(
                            family.episodes,
                            alternation.episode_labels,
                        )
                        if label == side_label
                        and any(
                            code in cluster.distinct_codes
                            and strongest_code in cluster.distinct_codes
                            for cluster in episode.clusters
                        )
                    )
                    companion_rate = same_burst_with_anchor_hits / max(1, side_episode_hits)
                    shape_similarity = self._code_shape_similarity(code, strongest_code)
                    keep_as_state_anchor = (
                        not self._is_low_information_code(code)
                        and self._code_quality_score(code) >= AUXILIARY_MIN_QUALITY_SCORE
                        and shape_similarity >= 0.65
                        and companion_rate < AUXILIARY_MAX_COMPANION_RATE_FOR_FAMILY_AUX
                    )
                    primary_selection_details.setdefault(code, {})
                    primary_selection_details[code]["shape_similarity_to_side_anchor"] = round(
                        shape_similarity,
                        3,
                    )
                    primary_selection_details[code]["companion_rate_to_side_anchor"] = round(
                        companion_rate,
                        3,
                    )
                    primary_selection_details[code]["state_anchor_retained"] = keep_as_state_anchor
                    primary_selection_details[code]["state_anchor_reason"] = (
                        "shape_matched_side_anchor"
                        if keep_as_state_anchor
                        else "demoted_from_state_anchor_to_auxiliary_review"
                    )
                    if keep_as_state_anchor:
                        target_set.add(code)

            state_anchor_primary_codes = refined_side_a_anchors | refined_side_b_anchors
            primary_codes = set(state_anchor_primary_codes)
            seed_bucket_a_codes = set(refined_side_a_anchors)
            seed_bucket_b_codes = set(refined_side_b_anchors)
            retained_side_a_primary_codes = set(refined_side_a_anchors)
            retained_side_b_primary_codes = set(refined_side_b_anchors)
            door_side_primary_requirement_met = bool(
                retained_side_a_primary_codes and retained_side_b_primary_codes
            )
            if not door_side_primary_requirement_met:
                return (
                    [],
                    [],
                    _as_sorted_list(all_codes_seen),
                    [],
                    {
                        "classification_kind": "door",
                        "classification_reason": "door_side_primary_codes_insufficient",
                        "state_anchor_primary_codes": _as_sorted_list(
                            state_anchor_primary_codes
                        ),
                        "family_auxiliary_codes": [],
                        "companion_only_codes": [],
                        "auxiliary_candidates": [],
                        "auxiliary_rejects": [],
                        "seed_bucket_a_codes": _as_sorted_list(seed_bucket_a_codes),
                        "seed_bucket_b_codes": _as_sorted_list(seed_bucket_b_codes),
                        "retained_side_a_primary_codes": _as_sorted_list(
                            retained_side_a_primary_codes
                        ),
                        "retained_side_b_primary_codes": _as_sorted_list(
                            retained_side_b_primary_codes
                        ),
                        "door_side_primary_requirement_met": False,
                        "per_code_episode_presence": per_code_presence,
                        "primary_selection_details": primary_selection_details,
                        "secondary_selection_details": {},
                        "trigger_authority_details": {},
                    },
                )

            # Door auxiliary review happens only after both side anchors are
            # protected, so companion recruitment cannot steal trigger authority.
            auxiliary_details = self._classify_winner_auxiliary_codes(
                family,
                all_families,
                all_episodes,
                state_anchor_primary_codes,
                all_codes_seen,
                alternation,
            )
            family_auxiliary_codes = set(auxiliary_details["family_auxiliary_codes"])
            companion_only_codes = set(auxiliary_details["companion_only_codes"])
            auxiliary_candidates = list(auxiliary_details["auxiliary_candidates"])
            auxiliary_rejects = list(auxiliary_details["auxiliary_rejects"])
            secondary_codes = family_auxiliary_codes | companion_only_codes
            secondary_selection_details = {
                candidate["code"]: {
                    key: value
                    for key, value in candidate.items()
                    if key != "code"
                }
                for candidate in auxiliary_candidates
                if candidate["classification"] != "reject"
            }

            for code in sorted(state_anchor_primary_codes):
                episode_presence_ratio = code_episode_presence[code] / max(
                    1,
                    family.episode_count,
                )
                authority_presence_ratio = max(
                    episode_presence_ratio,
                    door_side_presence_ratios.get(code, 0.0),
                )
                reliability = self._pairing_code_reliability(
                    code,
                    authority_presence_ratio,
                )
                qualifies = (
                    reliability >= MIN_CODE_RELIABILITY_FOR_PRIMARY
                    and not self._is_low_information_code(code)
                )
                trigger_authority_details[code] = {
                    "role": "trigger_capable" if qualifies else "associated_only",
                    "trigger_capable": qualifies,
                    "episode_presence_ratio": round(episode_presence_ratio, 3),
                    "side_presence_ratio": round(
                        door_side_presence_ratios.get(code, 0.0),
                        3,
                    ),
                    "reliability": reliability,
                    "quality_score": round(self._code_quality_score(code), 3),
                    "reason": (
                        "state_anchor_primary_is_trigger_capable"
                        if qualifies
                        else "primary_side_code_but_not_trigger_reliable_yet"
                    ),
                }
                if qualifies:
                    trigger_capable_codes.add(code)

            classification_reason = "door_winner_with_behavioral_side_alternation"
        else:
            # Stateless/simple path: accept repeated simple winners such as PIR
            # or remote patterns, but reject incomplete door-like alternation.
            dominant_signature_count = sum(
                1
                for episode in family.episodes
                if episode.episode_signature == family.dominant_signature
            )
            dominant_signature_share = dominant_signature_count / max(
                1,
                family.episode_count,
            )
            if (
                dominant_signature_share < MIN_PRIMARY_EPISODE_PRESENCE
                and family.coherence_score < max(MIN_FAMILY_COHERENCE_SCORE, 0.72)
            ):
                return (
                    [],
                    [],
                    _as_sorted_list(all_codes_seen),
                    [],
                    {
                        "classification_kind": "unknown",
                        "classification_reason": "no_reliable_stateless_winner",
                        "state_anchor_primary_codes": [],
                        "family_auxiliary_codes": [],
                        "companion_only_codes": [],
                        "auxiliary_candidates": [],
                        "auxiliary_rejects": [],
                        "retained_side_a_primary_codes": [],
                        "retained_side_b_primary_codes": [],
                        "door_side_primary_requirement_met": door_side_primary_requirement_met,
                        "per_code_episode_presence": per_code_presence,
                        "primary_selection_details": {},
                        "secondary_selection_details": {},
                        "trigger_authority_details": {},
                        "seed_bucket_a_codes": [],
                        "seed_bucket_b_codes": [],
                    },
                )
            if (
                family.family_kind_hint == "alternating_two_side"
                and dominant_signature_share <= 0.75
            ):
                return (
                    [],
                    [],
                    _as_sorted_list(all_codes_seen),
                    [],
                    {
                        "classification_kind": "unknown",
                        "classification_reason": "no_reliable_stateless_winner",
                        "state_anchor_primary_codes": [],
                        "family_auxiliary_codes": [],
                        "companion_only_codes": [],
                        "auxiliary_candidates": [],
                        "auxiliary_rejects": [],
                        "retained_side_a_primary_codes": [],
                        "retained_side_b_primary_codes": [],
                        "door_side_primary_requirement_met": door_side_primary_requirement_met,
                        "per_code_episode_presence": per_code_presence,
                        "primary_selection_details": {},
                        "secondary_selection_details": {},
                        "trigger_authority_details": {},
                        "seed_bucket_a_codes": [],
                        "seed_bucket_b_codes": [],
                    },
                )

            dominant_codes = set()
            for episode in family.episodes:
                if episode.episode_signature == family.dominant_signature:
                    dominant_codes |= episode.meaningful_codes

            for code in sorted(family.meaningful_union):
                episode_presence_ratio = code_episode_presence[code] / max(
                    1,
                    family.episode_count,
                )
                reliability = self._pairing_code_reliability(code, episode_presence_ratio)
                low_information = self._is_low_information_code(code)
                qualifies = (
                    episode_presence_ratio >= MIN_PRIMARY_EPISODE_PRESENCE
                    and reliability >= MIN_CODE_RELIABILITY_FOR_PRIMARY
                    and (code in dominant_codes or family.family_kind_hint == "single_pattern")
                    and not low_information
                )
                primary_selection_details[code] = {
                    "episode_presence_ratio": round(episode_presence_ratio, 3),
                    "reliability": reliability,
                    "quality_score": round(self._code_quality_score(code), 3),
                    "low_information": low_information,
                    "selected": qualifies,
                    "reason": (
                        "dominant_repeated_simple_pattern"
                        if qualifies
                        else "not_stable_enough_for_simple_primary"
                    ),
                }
                if qualifies:
                    primary_codes.add(code)

            if not primary_codes and dominant_codes:
                fallback_code = max(
                    dominant_codes,
                    key=lambda code: (
                        self._pairing_code_reliability(
                            code,
                            code_episode_presence[code] / max(1, family.episode_count),
                        ),
                        self._code_quality_score(code),
                    ),
                )
                primary_codes.add(fallback_code)
                primary_selection_details.setdefault(fallback_code, {})
                primary_selection_details[fallback_code]["fallback_selected"] = True

            if not primary_codes:
                return (
                    [],
                    [],
                    _as_sorted_list(all_codes_seen),
                    [],
                    {
                        "classification_kind": "unknown",
                        "classification_reason": "no_reliable_stateless_winner",
                        "state_anchor_primary_codes": [],
                        "family_auxiliary_codes": [],
                        "companion_only_codes": [],
                        "auxiliary_candidates": [],
                        "auxiliary_rejects": [],
                        "retained_side_a_primary_codes": [],
                        "retained_side_b_primary_codes": [],
                        "door_side_primary_requirement_met": door_side_primary_requirement_met,
                        "per_code_episode_presence": per_code_presence,
                        "primary_selection_details": primary_selection_details,
                        "secondary_selection_details": {},
                        "trigger_authority_details": {},
                        "seed_bucket_a_codes": [],
                        "seed_bucket_b_codes": [],
                    },
                )

            for code in sorted(family_codes - primary_codes):
                episode_presence_ratio = code_episode_presence[code] / max(
                    1,
                    family.episode_count,
                )
                co_occurrence_ratio = sum(
                    1
                    for episode in family.episodes
                    if code in episode.distinct_codes
                    and bool(episode.distinct_codes & primary_codes)
                ) / max(1, code_episode_presence[code])
                eligible, reason = self._is_secondary_ownership_candidate(
                    code=code,
                    cluster_count=code_episode_presence[code],
                    presence_ratio=episode_presence_ratio,
                    co_occurrence_ratio=co_occurrence_ratio,
                )
                secondary_selection_details[code] = {
                    "episode_presence_ratio": round(episode_presence_ratio, 3),
                    "co_occurrence_ratio": round(co_occurrence_ratio, 3),
                    "quality_score": round(self._code_quality_score(code), 3),
                    "low_information": self._is_low_information_code(code),
                    "eligible": eligible,
                    "reason": reason,
                }
                if eligible and episode_presence_ratio >= MIN_SECONDARY_EPISODE_PRESENCE:
                    secondary_codes.add(code)

            for code in sorted(primary_codes):
                episode_presence_ratio = code_episode_presence[code] / max(
                    1,
                    family.episode_count,
                )
                reliability = self._pairing_code_reliability(code, episode_presence_ratio)
                qualifies = (
                    reliability >= MIN_CODE_RELIABILITY_FOR_TRIGGER
                    and not self._is_low_information_code(code)
                )
                trigger_authority_details[code] = {
                    "role": "trigger_capable" if qualifies else "associated_only",
                    "trigger_capable": qualifies,
                    "reliability": reliability,
                    "quality_score": round(self._code_quality_score(code), 3),
                    "reason": (
                        "reliable_simple_family_anchor"
                        if qualifies
                        else "simple_primary_but_not_trigger_reliable_yet"
                    ),
                }
                if qualifies:
                    trigger_capable_codes.add(code)

            classification_reason = "repeated_simple_winning_family"

        # Compatibility guard: if ownership has primaries but no trigger code
        # qualified, keep the best primary as the trigger anchor.
        if not trigger_capable_codes and primary_codes:
            fallback_code = max(
                primary_codes,
                key=lambda code: (
                    self._pairing_code_reliability(
                        code,
                        code_episode_presence[code] / max(1, family.episode_count),
                    ),
                    self._code_quality_score(code),
                ),
            )
            trigger_capable_codes.add(fallback_code)
            trigger_authority_details.setdefault(fallback_code, {})
            trigger_authority_details[fallback_code]["role"] = "trigger_capable"
            trigger_authority_details[fallback_code]["trigger_capable"] = True
            trigger_authority_details[fallback_code]["reason"] = (
                "best_primary_trigger_fallback"
            )

        # Final projection: everything not owned as primary or secondary stays
        # background so recognition does not overclaim unrelated RF traffic.
        background_codes = _as_sorted_list(
            set(all_codes_seen) - primary_codes - secondary_codes
        )
        return (
            _as_sorted_list(primary_codes),
            _as_sorted_list(secondary_codes),
            background_codes,
            _as_sorted_list(trigger_capable_codes),
            {
                "classification_kind": (
                    "door" if alternation.has_two_sides else "stateless_simple"
                ),
                "classification_reason": classification_reason,
                "state_anchor_primary_codes": _as_sorted_list(state_anchor_primary_codes),
                "family_auxiliary_codes": _as_sorted_list(family_auxiliary_codes),
                "companion_only_codes": _as_sorted_list(companion_only_codes),
                "auxiliary_candidates": auxiliary_candidates,
                "auxiliary_rejects": auxiliary_rejects,
                "seed_bucket_a_codes": _as_sorted_list(seed_bucket_a_codes),
                "seed_bucket_b_codes": _as_sorted_list(seed_bucket_b_codes),
                "retained_side_a_primary_codes": _as_sorted_list(
                    retained_side_a_primary_codes
                ),
                "retained_side_b_primary_codes": _as_sorted_list(
                    retained_side_b_primary_codes
                ),
                "door_side_primary_requirement_met": door_side_primary_requirement_met,
                "per_code_episode_presence": per_code_presence,
                "primary_selection_details": primary_selection_details,
                "secondary_selection_details": secondary_selection_details,
                "trigger_authority_details": trigger_authority_details,
            },
        )

    def _door_inference_close_but_failed(
        self,
        full_window_result: dict[str, Any],
    ) -> tuple[bool, str]:
        """Block anchor fallback when the window already looks narrowly door-like.

        We only want to suppress fallback when the full-window winner analysis found
        meaningful two-side evidence that missed the door threshold by a narrow
        margin. This keeps simple PIR-style windows recoverable while preventing
        messy door sessions from being downgraded into stateless anchor pairing.
        """

        pairing_profile = full_window_result.get("pairing_profile", {})
        if not isinstance(pairing_profile, dict):
            return False, "missing_pairing_profile"
        candidate_family_count = int(pairing_profile.get("candidate_family_count", 0) or 0)
        loser_family_total_coverage = float(
            pairing_profile.get("loser_family_total_coverage", 0.0) or 0.0
        )
        candidate_summaries = pairing_profile.get("candidate_family_summaries", [])
        if isinstance(candidate_summaries, list):
            repeated_families = [
                family
                for family in candidate_summaries
                if isinstance(family, Mapping)
                and int(family.get("episode_count", 0) or 0) >= MIN_DOOR_SIDE_SUPPORT
                and family.get("meaningful_union")
            ]
            if (
                full_window_result.get("reason") == "winning_family_coverage_too_low"
                and candidate_family_count >= 3
                and loser_family_total_coverage >= 0.35
                and repeated_families
            ):
                return True, "door_or_multi_state_window_incomplete"

        if not pairing_profile.get("door_inference_attempted"):
            return False, "door_inference_not_attempted"
        if pairing_profile.get("classification_kind") == "door":
            return False, "door_inference_already_succeeded"
        if pairing_profile.get("door_side_primary_requirement_met") is False:
            return True, "door_side_primary_codes_insufficient"

        side_a_support = int(pairing_profile.get("side_a_support", 0))
        side_b_support = int(pairing_profile.get("side_b_support", 0))
        if side_a_support < MIN_DOOR_SIDE_SUPPORT or side_b_support < MIN_DOOR_SIDE_SUPPORT:
            return False, "door_side_support_too_low"

        labeled_coverage = float(pairing_profile.get("labeled_coverage", 0.0))
        alternation_ratio = float(pairing_profile.get("alternation_ratio", 0.0))
        alternating_episode_count = int(
            pairing_profile.get("alternating_episode_count", 0)
        )
        close_labeled_coverage = labeled_coverage >= max(0.4, MIN_DOOR_LABELED_COVERAGE - 0.2)
        close_alternation_ratio = alternation_ratio >= max(
            0.45,
            MIN_DOOR_ALTERNATION_RATIO - 0.15,
        )
        close_alternating_run = alternating_episode_count >= max(
            3,
            MIN_DOOR_ALTERNATING_EPISODES - 1,
        )

        if close_labeled_coverage and close_alternation_ratio and close_alternating_run:
            return True, "door_alternation_was_close_to_acceptance"
        if close_labeled_coverage and close_alternating_run:
            return True, "door_labeled_coverage_and_run_near_threshold"
        return False, "door_pattern_not_close_enough"

    def _anchor_fallback_from_winning_window(
        self,
        clusters: list[PairingCluster],
        full_window_result: dict[str, Any],
    ) -> dict[str, Any]:
        """Run conservative anchor pairing only after soft full-window failure."""

        self._record_quarantined_path("anchor_fallback_from_winning_window")
        # Stage 1: never let anchor fallback convert near-door evidence into a
        # one-code stateless sensor.
        close_to_door, close_reason = self._door_inference_close_but_failed(
            full_window_result
        )
        if close_to_door:
            blocked_profile = dict(full_window_result.get("pairing_profile", {}))
            blocked_profile.update(
                {
                    "mode": "anchor_fallback",
                    "full_window_failure": {
                        "reason": full_window_result.get("reason"),
                        "stats": dict(full_window_result.get("stats", {})),
                        "pairing_profile": dict(
                            full_window_result.get("pairing_profile", {})
                        ),
                    },
                    "anchor_fallback_blocked": True,
                    "anchor_fallback_block_reason": close_reason,
                    "door_inference_close_but_failed": True,
                    "anchor_fallback_reason": (
                        "anchor_fallback_blocked_due_to_near_door_pattern"
                    ),
                    "reject_reason": "anchor_fallback_blocked_due_to_near_door_pattern",
                }
            )
            return {
                "reason": "anchor_fallback_blocked_due_to_near_door_pattern",
                "primary_codes": [],
                "secondary_codes": [],
                "background_codes": list(full_window_result.get("background_codes", [])),
                "trigger_capable_codes": [],
                "stats": dict(full_window_result.get("stats", {})),
                "pairing_profile": blocked_profile,
            }

        # Stage 2: before the broad anchor fallback, allow only an obvious simple
        # stateless anchor with no door-like competing evidence.
        simple_anchor_analysis, simple_anchor_diagnostics = (
            self._try_simple_anchor_pairing(
                clusters,
                full_window_result,
            )
        )
        if simple_anchor_analysis is not None:
            simple_anchor_profile = dict(simple_anchor_analysis.get("pairing_profile", {}))
            simple_anchor_profile.update(
                {
                    "mode": "simple_anchor_fallback",
                    "full_window_failure": {
                        "reason": full_window_result.get("reason"),
                        "stats": dict(full_window_result.get("stats", {})),
                        "pairing_profile": dict(
                            full_window_result.get("pairing_profile", {})
                        ),
                    },
                    "anchor_fallback_blocked": False,
                    "anchor_fallback_block_reason": None,
                    "door_inference_close_but_failed": False,
                    "simple_anchor_fallback_attempted": True,
                    "simple_anchor_fallback_result": "accepted",
                    "simple_anchor_fallback_reason": "simple_anchor_fallback_accepted",
                    **simple_anchor_diagnostics,
                }
            )
            simple_anchor_analysis["pairing_profile"] = simple_anchor_profile
            return simple_anchor_analysis

        # Stage 3: final compatibility fallback for older/simple sensors. This
        # path is intentionally conservative and fully annotated in diagnostics.
        anchor_analysis = self._analyze_pairing_clusters(clusters)
        anchor_profile = dict(anchor_analysis.get("pairing_profile", {}))
        anchor_profile.update(
            {
                "mode": "anchor_fallback",
                "full_window_failure": {
                    "reason": full_window_result.get("reason"),
                    "stats": dict(full_window_result.get("stats", {})),
                    "pairing_profile": dict(
                        full_window_result.get("pairing_profile", {})
                    ),
                },
                "anchor_fallback_blocked": False,
                "anchor_fallback_block_reason": None,
                "door_inference_close_but_failed": False,
                "anchor_fallback_reason": None,
                "simple_anchor_fallback_attempted": True,
                "simple_anchor_fallback_result": "rejected",
                **simple_anchor_diagnostics,
            }
        )

        if anchor_analysis["reason"] != "ok":
            anchor_profile["anchor_fallback_reason"] = "anchor_fallback_failed"
            anchor_profile["reject_reason"] = anchor_analysis["reason"]
            anchor_analysis["pairing_profile"] = anchor_profile
            return anchor_analysis

        strong_clusters = int(anchor_analysis.get("stats", {}).get("strong_clusters", 0))
        if strong_clusters < ANCHOR_FALLBACK_MIN_EPISODES:
            anchor_profile["anchor_fallback_reason"] = (
                "anchor_signal_below_minimum_episode_support"
            )
            return {
                "reason": "anchor_fallback_signal_too_weak",
                "primary_codes": [],
                "secondary_codes": [],
                "background_codes": list(anchor_analysis.get("background_codes", [])),
                "trigger_capable_codes": [],
                "stats": dict(anchor_analysis.get("stats", {})),
                "pairing_profile": anchor_profile,
            }

        anchor_profile["anchor_fallback_reason"] = (
            "full_window_soft_failure_but_strong_repeated_anchor_pattern_exists"
        )
        anchor_analysis["pairing_profile"] = anchor_profile
        return anchor_analysis

    def _try_simple_anchor_pairing(
        self,
        clusters: list[PairingCluster],
        full_window_result: dict[str, Any],
    ) -> tuple[dict[str, Any] | None, dict[str, Any]]:
        """Accept obvious repeated stateless sessions before hard rejection."""

        self._record_quarantined_path("simple_anchor_fallback")
        # Stage 1: read the full-window failure profile and prove that no door
        # evidence is close enough to protect.
        pairing_profile = full_window_result.get("pairing_profile", {})
        if not isinstance(pairing_profile, dict):
            pairing_profile = {}

        diagnostics: dict[str, Any] = {
            "simple_anchor_fallback_attempted": True,
            "simple_anchor_fallback_result": "rejected",
            "simple_anchor_fallback_reason": "simple_anchor_fallback_rejected",
            "simple_anchor_fallback_reject_detail": "unknown",
        }

        total_clusters = int(pairing_profile.get("total_clusters", len(clusters)))
        if total_clusters < MIN_PRIMARY_ABSOLUTE_CLUSTER_COUNT:
            diagnostics["simple_anchor_fallback_reject_detail"] = (
                "simple_anchor_cluster_support_too_low"
            )
            return None, diagnostics

        loser_family_total_coverage = float(
            pairing_profile.get("loser_family_total_coverage", 0.0)
        )
        if (
            int(pairing_profile.get("candidate_family_count", 0)) > 1
            and loser_family_total_coverage >= 0.35
        ):
            diagnostics["simple_anchor_fallback_reject_detail"] = (
                "simple_anchor_competing_family_pressure_too_high"
            )
            return None, diagnostics

        if bool(pairing_profile.get("door_inference_close_but_failed")):
            diagnostics["simple_anchor_fallback_reject_detail"] = (
                "simple_anchor_near_door_evidence_present"
            )
            return None, diagnostics

        if int(pairing_profile.get("alternating_episode_count", 0)) >= max(
            2,
            MIN_DOOR_ALTERNATING_EPISODES - 1,
        ):
            diagnostics["simple_anchor_fallback_reject_detail"] = (
                "simple_anchor_alternation_signal_present"
            )
            return None, diagnostics

        if float(pairing_profile.get("labeled_coverage", 0.0)) >= max(
            0.25,
            MIN_DOOR_LABELED_COVERAGE - 0.2,
        ):
            diagnostics["simple_anchor_fallback_reject_detail"] = (
                "simple_anchor_labeled_door_coverage_present"
            )
            return None, diagnostics

        # Stage 2: reuse anchor analysis, then apply extra simple-fallback gates
        # before accepting its result.
        anchor_analysis = self._analyze_pairing_clusters(clusters)
        anchor_profile = dict(anchor_analysis.get("pairing_profile", {}))
        diagnostics["simple_anchor_anchor_reason"] = anchor_analysis.get("reason")
        diagnostics["simple_anchor_anchor_primary_candidates"] = dict(
            anchor_profile.get("anchor_primary_candidates", {})
        )

        if anchor_analysis.get("reason") != "ok":
            diagnostics["simple_anchor_fallback_reject_detail"] = (
                f"simple_anchor_analysis_rejected_{anchor_analysis.get('reason')}"
            )
            return None, diagnostics

        primary_codes = list(anchor_analysis.get("primary_codes", []))
        if not primary_codes:
            diagnostics["simple_anchor_fallback_reject_detail"] = (
                "simple_anchor_no_primary_codes"
            )
            return None, diagnostics

        primary_candidates = anchor_profile.get("anchor_primary_candidates", {})
        strongest_support = max(
            (
                int(details.get("cluster_hits", 0))
                for details in primary_candidates.values()
                if isinstance(details, dict)
            ),
            default=0,
        )
        if strongest_support < MIN_PRIMARY_ABSOLUTE_CLUSTER_COUNT:
            diagnostics["simple_anchor_fallback_reject_detail"] = (
                "simple_anchor_strongest_support_below_minimum"
            )
            return None, diagnostics

        top_primary_codes = [
            code
            for code, details in primary_candidates.items()
            if isinstance(details, dict)
            and int(details.get("cluster_hits", 0)) == strongest_support
            and not bool(details.get("low_information"))
            and float(details.get("quality_score", 0.0))
            >= MIN_SECONDARY_QUALITY_SCORE
        ]
        if not top_primary_codes:
            diagnostics["simple_anchor_fallback_reject_detail"] = (
                "simple_anchor_no_quality_anchor_code"
            )
            return None, diagnostics

        diagnostics["simple_anchor_primary_codes"] = list(primary_codes)
        diagnostics["simple_anchor_top_primary_codes"] = list(top_primary_codes)
        diagnostics["simple_anchor_fallback_result"] = "accepted"
        diagnostics["simple_anchor_fallback_reason"] = (
            "simple_anchor_fallback_accepted"
        )
        diagnostics["simple_anchor_fallback_reject_detail"] = None
        return anchor_analysis, diagnostics

    def _analyze_pairing_clusters(
        self,
        clusters: list[PairingCluster],
    ) -> dict[str, Any]:
        """Classify recurring cluster codes into ownership classes."""

        if not clusters:
            return {
                "reason": "no_ingest_activity",
                "primary_codes": [],
                "secondary_codes": [],
                "background_codes": [],
                "trigger_capable_codes": [],
                "stats": {
                    "total_codes": 0,
                    "total_clusters": 0,
                    "captured_bursts": self._pairing_source_burst_count,
                    "decomposed_pairing_subcaptures": len(
                        self._pairing_captured_bursts
                    ),
                },
                "pairing_profile": {
                    "mode": "anchor",
                    "total_frames": 0,
                    "total_codes": 0,
                    "total_clusters": 0,
                    **self._pairing_capture_diagnostics(include_details=True),
                    "largest_cluster_size": 0,
                    "average_cluster_size": 0.0,
                    "top_cluster_signatures": [],
                    "per_code_cluster_presence": {},
                    "trigger_authority": {},
                },
            }

        # Quarantined anchor fallback path: this keeps simple stateless pairing
        # available while diagnostics prove whether the path can be removed.
        metrics = self._pairing_cluster_metrics(clusters, mode="anchor")
        total_frames = metrics["total_frames"]
        total_clusters = metrics["total_clusters"]
        code_frame_counts = metrics["code_frame_counts"]
        code_cluster_counts = metrics["code_cluster_counts"]
        pairing_profile = metrics["pairing_profile"]

        # Stage 1: find recurring codes strongly enough represented to be worth
        # considering as ownership anchors.
        recurring_codes = {
            code
            for code, count in code_cluster_counts.items()
            if count >= MIN_PRIMARY_ABSOLUTE_CLUSTER_COUNT
        }
        strong_clusters = [
            cluster
            for cluster in clusters
            if cluster.distinct_codes & recurring_codes
        ]

        if total_clusters < MIN_PAIRING_CLUSTERS:
            return {
                "reason": "insufficient_clusters",
                "primary_codes": [],
                "secondary_codes": [],
                "background_codes": _as_sorted_list(code_cluster_counts),
                "trigger_capable_codes": [],
                "stats": {
                    "total_frames": total_frames,
                    "total_clusters": total_clusters,
                    "strong_clusters": len(strong_clusters),
                },
                "pairing_profile": pairing_profile,
            }

        strong_cluster_count = len(strong_clusters)
        if strong_cluster_count < MIN_PAIRING_CLUSTERS:
            return {
                "reason": "insufficient_signal",
                "primary_codes": [],
                "secondary_codes": [],
                "background_codes": _as_sorted_list(code_cluster_counts),
                "trigger_capable_codes": [],
                "stats": {
                    "total_frames": total_frames,
                    "total_clusters": total_clusters,
                    "strong_clusters": strong_cluster_count,
                },
                "pairing_profile": pairing_profile,
            }

        # Stage 2: classify primary anchors from strong clusters, then measure
        # secondary co-occurrence around those anchors.
        strong_presence: Counter[str] = Counter()
        co_occurs_with_primary: Counter[str] = Counter()
        secondary_ownership_details: dict[str, Any] = {}
        for cluster in strong_clusters:
            for code in cluster.distinct_codes:
                strong_presence[code] += 1

        primary_candidates = [
            code
            for code, count in strong_presence.items()
            if count >= MIN_PRIMARY_ABSOLUTE_CLUSTER_COUNT
            and count / strong_cluster_count >= MIN_PRIMARY_CLUSTER_PRESENCE
        ]
        pairing_profile["anchor_primary_candidates"] = {
            code: {
                "cluster_hits": strong_presence[code],
                "cluster_ratio": round(
                    strong_presence[code] / max(1, strong_cluster_count),
                    3,
                ),
                "quality_score": round(self._code_quality_score(code), 3),
                "low_information": self._is_low_information_code(code),
            }
            for code in sorted(primary_candidates)
        }
        primary_codes = [
            code
            for code in primary_candidates
            if not self._is_low_information_code(code)
        ]
        if not primary_codes:
            strongest_presence = max(strong_presence.values(), default=0)
            if strongest_presence < MIN_PRIMARY_ABSOLUTE_CLUSTER_COUNT:
                return {
                    "reason": "insufficient_signal",
                    "primary_codes": [],
                    "secondary_codes": [],
                    "background_codes": _as_sorted_list(code_cluster_counts),
                    "trigger_capable_codes": [],
                    "stats": {
                        "total_frames": total_frames,
                        "total_clusters": total_clusters,
                        "strong_clusters": strong_cluster_count,
                    },
                    "pairing_profile": pairing_profile,
                }
            strongest_candidates = [
                code
                for code, count in strong_presence.items()
                if count == strongest_presence
            ]
            # Anchor fallback must still reject obvious timing-like companions.
            # If the only "strongest" recurring codes are weak artifacts, we
            # intentionally fail anchor pairing so the cycle-based door path can
            # evaluate the broader repeated interaction instead.
            quality_candidates = [
                code
                for code in strongest_candidates
                if not self._is_low_information_code(code)
            ]
            if not quality_candidates:
                pairing_profile["anchor_reject_reason"] = (
                    "strongest_recurring_codes_are_low_information"
                )
                return {
                    "reason": "no_primary_codes",
                    "primary_codes": [],
                    "secondary_codes": [],
                    "background_codes": _as_sorted_list(code_cluster_counts),
                    "trigger_capable_codes": [],
                    "stats": {
                        "total_frames": total_frames,
                        "total_clusters": total_clusters,
                        "strong_clusters": strong_cluster_count,
                    },
                    "pairing_profile": pairing_profile,
                }
            primary_codes = quality_candidates

        primary_set = set(primary_codes)
        for cluster in strong_clusters:
            if not (cluster.distinct_codes & primary_set):
                continue
            for code in cluster.distinct_codes:
                if code not in primary_set:
                    co_occurs_with_primary[code] += 1

        secondary_codes = []
        for code, count in strong_presence.items():
            if code in primary_set:
                continue
            presence_ratio = count / strong_cluster_count
            co_occurrence_ratio = (
                co_occurs_with_primary[code] / count if count else 0.0
            )
            eligible, secondary_reason = self._is_secondary_ownership_candidate(
                code=code,
                cluster_count=count,
                presence_ratio=presence_ratio,
                co_occurrence_ratio=co_occurrence_ratio,
            )
            secondary_ownership_details[code] = {
                "quality_score": round(self._code_quality_score(code), 3),
                "low_information": self._is_low_information_code(code),
                "cluster_count": count,
                "cluster_presence_ratio": round(presence_ratio, 3),
                "co_occurrence_ratio": round(co_occurrence_ratio, 3),
                "eligible": eligible,
                "reason": secondary_reason,
            }
            if eligible:
                secondary_codes.append(code)

        # Stage 3: anything not claimed as primary/secondary remains background;
        # trigger authority is then computed separately from ownership.
        background_codes = sorted(
            set(code_frame_counts)
            - set(primary_codes)
            - set(secondary_codes)
        )
        trigger_capable_codes, trigger_details = self._classify_trigger_capable_codes(
            primary_codes=primary_codes,
            secondary_codes=secondary_codes,
            strong_clusters=strong_clusters,
            strong_presence=strong_presence,
            strong_cluster_count=strong_cluster_count,
        )
        pairing_profile["trigger_authority"] = trigger_details
        pairing_profile["secondary_ownership"] = secondary_ownership_details

        return {
            "reason": "ok",
            "primary_codes": _as_sorted_list(primary_codes),
            "secondary_codes": _as_sorted_list(secondary_codes),
            "background_codes": _as_sorted_list(background_codes),
            "trigger_capable_codes": _as_sorted_list(trigger_capable_codes),
            "stats": {
                "total_frames": total_frames,
                "total_clusters": total_clusters,
                "strong_clusters": strong_cluster_count,
                "primary_code_count": len(primary_codes),
                "secondary_code_count": len(secondary_codes),
                "trigger_capable_code_count": len(trigger_capable_codes),
            },
            "pairing_profile": pairing_profile,
        }

    def _percentile(self, values: list[float], percentile: float) -> float:
        """Return a simple interpolated percentile from sorted numeric values."""

        if not values:
            return 0.0
        ordered = sorted(values)
        if len(ordered) == 1:
            return ordered[0]
        position = max(0.0, min(1.0, percentile)) * (len(ordered) - 1)
        lower = int(position)
        upper = min(len(ordered) - 1, lower + 1)
        fraction = position - lower
        return ordered[lower] + (ordered[upper] - ordered[lower]) * fraction

    def _detect_duplicate_ownership(
        self,
        primary_codes: Iterable[str],
        existing_sensor_ownership: Mapping[str, dict[str, Iterable[str]]],
        trigger_capable_codes: Iterable[str] = (),
    ) -> tuple[str | None, str | None]:
        """Reject ownership overlap against known sensors, including codes
        their models learned after pairing."""

        return self.detect_ownership_conflict(
            [*primary_codes, *trigger_capable_codes],
            existing_sensor_ownership,
        )

