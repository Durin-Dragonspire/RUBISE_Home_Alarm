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

class PairingCaptureMixin:
    """Extracted PairingManager responsibility mixin."""

    def _normalized_pairing_window_seconds(
        self,
        duration_seconds: float | int | None,
    ) -> int:
        """Return a bounded per-session pairing window."""

        if duration_seconds is None:
            return PAIRING_WINDOW_SECONDS
        try:
            normalized = int(round(float(duration_seconds)))
        except (TypeError, ValueError):
            return PAIRING_WINDOW_SECONDS
        return max(
            MIN_PAIRING_WINDOW_SECONDS,
            min(MAX_PAIRING_WINDOW_SECONDS, normalized),
        )

    def current_pairing_window_seconds(self) -> int:
        """Return the active session window length."""

        return int(self._pairing_window_seconds or PAIRING_WINDOW_SECONDS)

    def current_pairing_safety_window_seconds(self) -> float:
        """Return the fixed post-window safety grace length."""

        if not self._pairing_safety_window_enabled:
            return 0.0
        return max(0.0, float(self._pairing_safety_window_sec))

    def pairing_active_deadline(self) -> float | None:
        """Return the normal active pairing cutoff."""

        if self._started_at is None:
            return None
        return self._started_at + self.current_pairing_window_seconds()

    def pairing_final_deadline(self) -> float | None:
        """Return the hard pairing cutoff including the safety grace."""

        active_deadline = self.pairing_active_deadline()
        if active_deadline is None:
            return None
        return active_deadline + self.current_pairing_safety_window_seconds()

    def start(
        self,
        *,
        source: str | None = None,
        duration_seconds: float | int | None = None,
    ) -> None:
        """Begin a fresh pairing window."""

        self._record_active_path("start")
        self._active = True
        self._finalized = False
        self._pairing_captured_bursts.clear()
        self._pairing_clusters.clear()
        self._burst_decomposition_debug.clear()
        self._last_pairing_result = None
        self._last_pairing_decision = None
        self._started_at = time.time()
        self._pairing_window_seconds = self._normalized_pairing_window_seconds(
            duration_seconds
        )
        self._last_pairing_source = source or "unknown"
        self._last_pairing_capture_ts = None
        self._pairing_source_burst_count = 0
        self._pairing_source_payload_count = 0
        self._late_bursts_captured_in_safety_window = 0
        self._finalized_after_safety_window = False

    def is_active(self, now: float | None = None) -> bool:
        """Return True while the pairing window is still open."""

        if not self._active or self._started_at is None:
            return False

        current = now if now is not None else time.time()
        active_deadline = self.pairing_active_deadline()
        if active_deadline is None:
            self._active = False
            return False
        if current >= active_deadline:
            self._active = False
            return False
        return True

    def is_in_safety_window(self, now: float | None = None) -> bool:
        """Return True during the fixed post-window grace phase."""

        if self._started_at is None or self._finalized:
            return False

        current = now if now is not None else time.time()
        active_deadline = self.pairing_active_deadline()
        final_deadline = self.pairing_final_deadline()
        if active_deadline is None or final_deadline is None:
            return False
        return active_deadline <= current < final_deadline

    def pairing_accepts_late_bursts(self, now: float | None = None) -> bool:
        """Return True while pairing capture still accepts ingest."""

        if self._started_at is None or self._finalized:
            return False

        current = now if now is not None else time.time()
        final_deadline = self.pairing_final_deadline()
        if final_deadline is None:
            return False
        return current < final_deadline

    def _pairing_payload_item_code(self, item: Any) -> str | None:
        """Extract a pairing code from a frame-like payload item."""

        value: Any
        if isinstance(item, Mapping):
            value = item.get("v") or item.get("code")
        else:
            value = item
        if not isinstance(value, str):
            return None
        code = value.strip()
        return code or None

    def _pairing_payload_item_weight(self, item: Any) -> int:
        """Return a small repeat weight for diagnostics/decomposition heuristics."""

        if not isinstance(item, Mapping):
            return 1
        for key in ("count", "repeat", "repeats", "weight"):
            value = item.get(key)
            if isinstance(value, (int, float)) and value > 1:
                return max(1, min(50, int(round(value))))
        return 1

    def _pairing_payload_sequence(
        self,
        *,
        payload_items: Iterable[Any] | None,
        fallback_codes: Iterable[str],
    ) -> list[dict[str, Any]]:
        """Build an ordered pairing-only payload sequence."""

        sequence: list[dict[str, Any]] = []
        if payload_items is not None:
            for item in payload_items:
                code = self._pairing_payload_item_code(item)
                if not code:
                    continue
                sequence.append(
                    {
                        "code": code,
                        "weight": self._pairing_payload_item_weight(item),
                    }
                )

        if sequence:
            return sequence

        return [
            {"code": code, "weight": 1}
            for code in fallback_codes
            if isinstance(code, str) and code
        ]

    def _single_pairing_subcapture(
        self,
        *,
        codes: Iterable[str],
        source_ts: float,
        source_index: int,
        source_payload_count: int,
        device: str | None,
        boundary_reason: str,
    ) -> PairingCaptureBurst | None:
        """Create one pairing subcapture from ordered codes."""

        ordered_codes = _ordered_unique(codes)
        if not ordered_codes:
            return None
        dominant_codes = [
            code
            for code in ordered_codes
            if self._is_pairing_decomposition_meaningful_code(code)
        ][:3] or ordered_codes[:1]
        return PairingCaptureBurst(
            ts=source_ts,
            codes=ordered_codes,
            device=device,
            source_ts=source_ts,
            source_index=source_index,
            subcapture_index=0,
            source_payload_count=source_payload_count,
            dominant_codes=dominant_codes,
            decomposed_from_burst=False,
            boundary_reason=boundary_reason,
        )

    def _is_pairing_decomposition_meaningful_code(self, code: str) -> bool:
        """Return True when a code is allowed to drive pairing subcapture splits."""

        if self._is_low_information_code(code):
            return False
        base = code.split(":", 1)[0]
        if base.isdigit() and len(base) <= LOW_INFORMATION_MAX_LENGTH:
            return False
        return True

    def _decompose_pairing_burst_payload(
        self,
        *,
        payload_items: Iterable[Any] | None,
        fallback_codes: Iterable[str],
        source_ts: float,
        source_index: int,
        device: str | None,
    ) -> tuple[list[PairingCaptureBurst], dict[str, Any]]:
        """Split one aggregated ingest burst into ordered pairing subcaptures.

        This is pairing-only. Runtime recognition still receives the original
        canonical burst. Decomposition only tries to recover state-sized units
        when one payload visibly alternates between meaningful dominant codes.
        """

        sequence = self._pairing_payload_sequence(
            payload_items=payload_items,
            fallback_codes=fallback_codes,
        )
        source_payload_count = len(sequence)
        if not sequence:
            return [], {
                "source_ts": round(source_ts, 3),
                "source_index": source_index,
                "source_payload_count": 0,
                "subcapture_count": 0,
                "boundary_reasons": [],
                "reason": "empty_payload",
            }

        runs: list[dict[str, Any]] = []
        for item_index, item in enumerate(sequence):
            code = str(item["code"])
            weight = int(item.get("weight", 1) or 1)
            if runs and runs[-1]["code"] == code:
                runs[-1]["weight"] += weight
                runs[-1]["item_count"] += 1
                runs[-1]["end_index"] = item_index
                runs[-1]["codes"].append(code)
            else:
                runs.append(
                    {
                        "code": code,
                        "weight": weight,
                        "item_count": 1,
                        "start_index": item_index,
                        "end_index": item_index,
                        "codes": [code],
                    }
                )

        weighted_counts: Counter[str] = Counter()
        run_counts: Counter[str] = Counter()
        for run in runs:
            weighted_counts[str(run["code"])] += int(run["weight"])
            run_counts[str(run["code"])] += 1

        meaningful_codes = {
            code
            for code in weighted_counts
            if self._is_pairing_decomposition_meaningful_code(code)
        }
        ordered_codes = [str(item["code"]) for item in sequence]
        if not meaningful_codes:
            capture = self._single_pairing_subcapture(
                codes=ordered_codes,
                source_ts=source_ts,
                source_index=source_index,
                source_payload_count=source_payload_count,
                device=device,
                boundary_reason="low_information_only_keep_together",
            )
            return ([capture] if capture else []), {
                "source_ts": round(source_ts, 3),
                "source_index": source_index,
                "source_payload_count": source_payload_count,
                "subcapture_count": 1 if capture else 0,
                "dominant_codes": [],
                "boundary_reasons": ["low_information_only_keep_together"],
                "reason": "low_information_only_keep_together",
            }

        fast_anchor_codes = {
            code
            for code in meaningful_codes
            if self._code_quality_score(code) >= MIN_TRIGGER_QUALITY_SCORE
        }
        numeric_bases: dict[str, int] = {}
        for code in fast_anchor_codes:
            base = code.split(":", 1)[0]
            if base.isdigit():
                numeric_bases[code] = int(base)
        companion_like_codes = {
            code
            for code, value in numeric_bases.items()
            if any(
                other_code != code
                and len(other_code.split(":", 1)[0]) >= len(code.split(":", 1)[0])
                and abs(other_value - value * 2) <= 2
                for other_code, other_value in numeric_bases.items()
            )
        }
        if companion_like_codes:
            core_anchor_codes = fast_anchor_codes - companion_like_codes
            if len(core_anchor_codes) >= 2:
                fast_anchor_codes = core_anchor_codes
            else:
                # A single strong code followed by its rolling-code companion is
                # one door side, not two state transitions. Splitting it here
                # creates fake A/B evidence and prevents real door pairing.
                fast_anchor_codes = set()
        fast_anchor_sequence: list[str] = []
        for item in sequence:
            code = str(item["code"])
            if (
                code in fast_anchor_codes
                and (not fast_anchor_sequence or fast_anchor_sequence[-1] != code)
            ):
                fast_anchor_sequence.append(code)
        if len(fast_anchor_codes) >= 2 and len(fast_anchor_sequence) >= 2:
            subcaptures: list[dict[str, Any]] = []
            current_anchor: str | None = None
            current_codes: list[str] = []
            pending_prefix: list[str] = []
            boundary_debug: list[dict[str, Any]] = []

            def finalize_fast(reason: str) -> None:
                """Close the current fast-transition subcapture run."""

                nonlocal current_anchor, current_codes
                if current_codes:
                    subcaptures.append(
                        {
                            "codes": _ordered_unique(current_codes),
                            "dominant_codes": [current_anchor] if current_anchor else [],
                            "boundary_reason": reason,
                        }
                    )
                current_anchor = None
                current_codes = []

            for item_index, item in enumerate(sequence):
                code = str(item["code"])
                if code in fast_anchor_codes:
                    if current_anchor is None:
                        current_anchor = code
                        current_codes = pending_prefix + [code]
                        pending_prefix = []
                    elif code != current_anchor:
                        previous_anchor = current_anchor
                        finalize_fast("fast_meaningful_code_transition")
                        boundary_debug.append(
                            {
                                "source_item_index": item_index,
                                "from_code": previous_anchor,
                                "to_code": code,
                                "reason": "fast_meaningful_code_transition",
                            }
                        )
                        current_anchor = code
                        current_codes = [code]
                    else:
                        current_codes.append(code)
                    continue

                if current_anchor is None:
                    pending_prefix.append(code)
                else:
                    current_codes.append(code)

            finalize_fast("final_fast_subcapture")
            if pending_prefix and subcaptures:
                subcaptures[0]["codes"] = _ordered_unique(
                    pending_prefix + subcaptures[0]["codes"]
                )

            dominant_sequence = [
                str(item["dominant_codes"][0])
                for item in subcaptures
                if item.get("dominant_codes")
            ]
            if len(subcaptures) > 1 and len(set(dominant_sequence)) >= 2:
                captures = []
                for subcapture_index, subcapture in enumerate(subcaptures):
                    subcapture_codes = _ordered_unique(subcapture["codes"])
                    if not subcapture_codes:
                        continue
                    dominant_codes = list(subcapture.get("dominant_codes") or [])
                    captures.append(
                        PairingCaptureBurst(
                            ts=source_ts
                            + subcapture_index * PAIRING_SUBCAPTURE_TS_OFFSET_SEC,
                            codes=subcapture_codes,
                            device=device,
                            source_ts=source_ts,
                            source_index=source_index,
                            subcapture_index=subcapture_index,
                            source_payload_count=source_payload_count,
                            dominant_codes=dominant_codes or subcapture_codes[:1],
                            decomposed_from_burst=True,
                            boundary_reason=str(
                                subcapture.get("boundary_reason")
                                or "fast_transition_subcapture"
                            ),
                        )
                    )
                if captures:
                    return captures, {
                        "source_ts": round(source_ts, 3),
                        "source_index": source_index,
                        "source_payload_count": source_payload_count,
                        "subcapture_count": len(captures),
                        "dominant_codes": sorted(fast_anchor_codes),
                        "anchor_sequence": list(fast_anchor_sequence),
                        "boundary_reasons": [
                            "fast_meaningful_code_transition",
                        ],
                        "boundary_debug": boundary_debug,
                        "reason": "fast_transition_decomposition",
                    }

        max_weight = max(weighted_counts[code] for code in meaningful_codes)
        bridge_like_codes: set[str] = set()
        for code in meaningful_codes:
            code_run_indexes = [
                index for index, run in enumerate(runs) if run["code"] == code
            ]
            neighbor_codes: set[str] = set()
            short_runs = True
            for run_index in code_run_indexes:
                run = runs[run_index]
                short_runs = short_runs and int(run["item_count"]) <= 1
                for neighbor_index in (run_index - 1, run_index + 1):
                    if 0 <= neighbor_index < len(runs):
                        neighbor = str(runs[neighbor_index]["code"])
                        if neighbor != code and neighbor in meaningful_codes:
                            neighbor_codes.add(neighbor)
            if (
                len(code_run_indexes) >= 2
                and short_runs
                and len(neighbor_codes) >= 2
            ):
                bridge_like_codes.add(code)

        anchor_codes = {
            code
            for code in meaningful_codes
            if code not in bridge_like_codes
            and weighted_counts[code] >= 2
            and weighted_counts[code]
            >= max(2, int(round(max_weight * MIN_PAIRING_ANCHOR_RELATIVE_WEIGHT)))
        }
        if not anchor_codes:
            anchor_codes = meaningful_codes - bridge_like_codes

        anchor_sequence: list[str] = []
        for run in runs:
            code = str(run["code"])
            if code in anchor_codes and (not anchor_sequence or anchor_sequence[-1] != code):
                anchor_sequence.append(code)

        if (
            len(anchor_codes) < 2
            or len(anchor_sequence) < MIN_PAIRING_DECOMPOSITION_ANCHOR_RUNS
        ):
            capture = self._single_pairing_subcapture(
                codes=ordered_codes,
                source_ts=source_ts,
                source_index=source_index,
                source_payload_count=source_payload_count,
                device=device,
                boundary_reason="single_dominant_pattern_keep_together",
            )
            return ([capture] if capture else []), {
                "source_ts": round(source_ts, 3),
                "source_index": source_index,
                "source_payload_count": source_payload_count,
                "subcapture_count": 1 if capture else 0,
                "dominant_codes": sorted(anchor_codes or meaningful_codes),
                "bridge_like_codes": sorted(bridge_like_codes),
                "anchor_sequence": list(anchor_sequence),
                "boundary_reasons": ["single_dominant_pattern_keep_together"],
                "reason": "single_dominant_pattern_keep_together",
            }

        subcapture_runs: list[dict[str, Any]] = []
        active_codes: list[str] = []
        prelude_codes: list[str] = []
        active_anchor: str | None = None
        boundary_debug: list[dict[str, Any]] = []

        def finalize_active(reason: str) -> None:
            """Close the current active decomposition run."""

            nonlocal active_codes, active_anchor
            if not active_codes:
                return
            subcapture_runs.append(
                {
                    "codes": list(active_codes),
                    "dominant_codes": [active_anchor] if active_anchor else [],
                    "boundary_reason": reason,
                }
            )
            active_codes = []
            active_anchor = None

        for run_index, run in enumerate(runs):
            code = str(run["code"])
            run_codes = list(run["codes"])
            if code in anchor_codes:
                if active_anchor is None:
                    active_anchor = code
                    active_codes.extend(prelude_codes)
                    prelude_codes = []
                    active_codes.extend(run_codes)
                    continue
                if code == active_anchor:
                    active_codes.extend(run_codes)
                    continue

                previous_anchor = active_anchor
                finalize_active("dominant_code_transition")
                boundary_debug.append(
                    {
                        "run_index": run_index,
                        "from_code": previous_anchor,
                        "to_code": code,
                        "source_item_index": int(run["start_index"]),
                        "reason": "dominant_code_transition",
                    }
                )
                active_anchor = code
                active_codes.extend(run_codes)
                continue

            if active_codes:
                active_codes.extend(run_codes)
            else:
                prelude_codes.extend(run_codes)

        if prelude_codes and active_codes:
            active_codes = prelude_codes + active_codes
            prelude_codes = []
        if active_codes:
            finalize_active("final_subcapture")
        elif prelude_codes:
            subcapture_runs.append(
                {
                    "codes": list(prelude_codes),
                    "dominant_codes": [],
                    "boundary_reason": "trailing_companion_only",
                }
            )

        if len(subcapture_runs) <= 1:
            capture = self._single_pairing_subcapture(
                codes=ordered_codes,
                source_ts=source_ts,
                source_index=source_index,
                source_payload_count=source_payload_count,
                device=device,
                boundary_reason="decomposition_collapsed_to_single_capture",
            )
            return ([capture] if capture else []), {
                "source_ts": round(source_ts, 3),
                "source_index": source_index,
                "source_payload_count": source_payload_count,
                "subcapture_count": 1 if capture else 0,
                "dominant_codes": sorted(anchor_codes),
                "bridge_like_codes": sorted(bridge_like_codes),
                "anchor_sequence": list(anchor_sequence),
                "boundary_reasons": ["decomposition_collapsed_to_single_capture"],
                "reason": "decomposition_collapsed_to_single_capture",
            }

        captures: list[PairingCaptureBurst] = []
        for subcapture_index, subcapture in enumerate(subcapture_runs):
            subcapture_codes = _ordered_unique(subcapture["codes"])
            if not subcapture_codes:
                continue
            dominant_codes = list(subcapture.get("dominant_codes") or [])
            if not dominant_codes:
                dominant_codes = [
                    code
                    for code in subcapture_codes
                    if code in anchor_codes
                ][:1]
            captures.append(
                PairingCaptureBurst(
                    ts=source_ts
                    + subcapture_index * PAIRING_SUBCAPTURE_TS_OFFSET_SEC,
                    codes=subcapture_codes,
                    device=device,
                    source_ts=source_ts,
                    source_index=source_index,
                    subcapture_index=subcapture_index,
                    source_payload_count=source_payload_count,
                    dominant_codes=dominant_codes or subcapture_codes[:1],
                    decomposed_from_burst=True,
                    boundary_reason=str(subcapture.get("boundary_reason") or "subcapture"),
                )
            )

        return captures, {
            "source_ts": round(source_ts, 3),
            "source_index": source_index,
            "source_payload_count": source_payload_count,
            "subcapture_count": len(captures),
            "dominant_codes": sorted(anchor_codes),
            "bridge_like_codes": sorted(bridge_like_codes),
            "anchor_sequence": list(anchor_sequence),
            "boundary_reasons": [
                str(item.get("boundary_reason") or "subcapture")
                for item in subcapture_runs
            ],
            "boundaries": boundary_debug,
            "subcaptures": [
                {
                    "index": capture.subcapture_index,
                    "dominant_codes": list(capture.dominant_codes),
                    "codes": list(capture.codes),
                    "boundary_reason": capture.boundary_reason,
                }
                for capture in captures
            ],
            "reason": "decomposed_meaningful_anchor_transitions",
        }

    @property
    def pairing_signals_heard(self) -> int:
        """Return how many RF bursts the current pairing window has captured."""

        return self._pairing_source_burst_count

    def ingest_burst(
        self,
        *,
        codes: Iterable[str],
        ts: float | None = None,
        device: str | None = None,
        payload_items: Iterable[Any] | None = None,
    ) -> None:
        """Capture pairing-only subcaptures during an active pairing session."""

        self._record_active_path("ingest_burst")
        received_at = time.time()
        if not self.pairing_accepts_late_bursts(received_at):
            return

        if self.is_in_safety_window(received_at):
            self._late_bursts_captured_in_safety_window += 1

        capture_ts = ts or received_at
        subcaptures, decomposition_debug = self._decompose_pairing_burst_payload(
            payload_items=payload_items,
            fallback_codes=codes,
            source_ts=capture_ts,
            source_index=self._pairing_source_burst_count,
            device=device,
        )
        self._pairing_source_burst_count += 1
        self._pairing_source_payload_count += int(
            decomposition_debug.get("source_payload_count", 0) or 0
        )
        self._burst_decomposition_debug.append(decomposition_debug)

        if not subcaptures:
            return

        self._pairing_captured_bursts.extend(subcaptures)
        self._last_pairing_capture_ts = capture_ts

    def maybe_finalize(
        self,
        existing_sensor_ownership: Mapping[str, dict[str, Iterable[str]]]
        | None = None,
        now: float | None = None,
    ) -> PairingResult | None:
        """Finalize pairing once the active and safety windows have elapsed."""

        self._record_active_path("maybe_finalize")
        if self._finalized:
            return None

        if self._started_at is None:
            return None

        current = now if now is not None else time.time()
        self.is_active(current)
        final_deadline = self.pairing_final_deadline()
        if final_deadline is None or current < final_deadline:
            return None

        self._active = False
        self._finalized_after_safety_window = bool(
            PAIRING_SAFETY_WINDOW_ENABLED
            and self.current_pairing_safety_window_seconds() > 0
        )
        self._finalized = True
        self._pairing_clusters = self._build_pairing_clusters(
            self._pairing_captured_bursts
        )

        analysis = self._analyze_pairing_with_fallback(self._pairing_clusters)
        if analysis["reason"] != "ok":
            result = PairingResult(
                status="failed",
                reason=str(analysis["reason"]),
                primary_codes=[],
                secondary_codes=[],
                background_codes=list(analysis.get("background_codes", [])),
                trigger_capable_codes=[],
                stats=dict(analysis["stats"]),
                duplicate_owner_id=None,
                pairing_profile=dict(analysis["pairing_profile"]),
            )
            self._last_pairing_result = result
            self._last_pairing_decision = PairingDecision(
                outcome="failed",
                reason=str(analysis["reason"]),
                input_summary={
                    "cluster_count": len(self._pairing_clusters),
                    "captured_burst_count": len(self._pairing_captured_bursts),
                },
                selected_codes=[],
                rejected_codes=list(analysis.get("background_codes", [])),
                thresholds_used={
                    "min_pairing_episodes": MIN_PAIRING_EPISODES,
                    "min_family_coherence_score": MIN_FAMILY_COHERENCE_SCORE,
                },
                severity=DecisionSeverity.WARNING,
                operator_message="Pairing did not find a confident sensor signature.",
            )
            return result

        duplicate_owner_id, duplicate_reason = self._detect_duplicate_ownership(
            analysis["primary_codes"],
            existing_sensor_ownership or {},
            analysis["trigger_capable_codes"],
        )
        if duplicate_owner_id:
            result = PairingResult(
                status="duplicate",
                reason=duplicate_reason or "code_already_owned",
                primary_codes=list(analysis["primary_codes"]),
                secondary_codes=list(analysis["secondary_codes"]),
                background_codes=list(analysis["background_codes"]),
                trigger_capable_codes=list(analysis["trigger_capable_codes"]),
                stats=dict(analysis["stats"]),
                duplicate_owner_id=duplicate_owner_id,
                pairing_profile=dict(analysis["pairing_profile"]),
            )
            self._last_pairing_result = result
            self._last_pairing_decision = PairingDecision(
                outcome="duplicate",
                reason=duplicate_reason or PairingRejectReason.DUPLICATE_OWNERSHIP,
                input_summary={
                    "duplicate_owner_id": duplicate_owner_id,
                    "cluster_count": len(self._pairing_clusters),
                },
                selected_codes=list(analysis["primary_codes"]),
                rejected_codes=list(analysis["primary_codes"]),
                severity=DecisionSeverity.WARNING,
                operator_message="Pairing found codes that are already owned by another sensor.",
            )
            return result

        result = PairingResult(
            status="success",
            reason="ok",
            primary_codes=list(analysis["primary_codes"]),
            secondary_codes=list(analysis["secondary_codes"]),
            background_codes=list(analysis["background_codes"]),
            trigger_capable_codes=list(analysis["trigger_capable_codes"]),
            stats=dict(analysis["stats"]),
            duplicate_owner_id=None,
            pairing_profile=dict(analysis["pairing_profile"]),
            shared_codes=self.shared_ownership_codes(
                analysis["secondary_codes"],
                existing_sensor_ownership or {},
            ),
        )
        self._last_pairing_result = result
        self._last_pairing_decision = PairingDecision(
            outcome="success",
            reason=PairingRejectReason.OK,
            input_summary={
                "cluster_count": len(self._pairing_clusters),
                "captured_burst_count": len(self._pairing_captured_bursts),
            },
            selected_codes=list(analysis["primary_codes"]),
            rejected_codes=[],
            thresholds_used={
                "min_trigger_quality_score": MIN_TRIGGER_QUALITY_SCORE,
                "min_primary_episode_presence": MIN_PRIMARY_EPISODE_PRESENCE,
            },
            confidence=float(analysis.get("pairing_profile", {}).get("score", 0.0) or 0.0),
            operator_message="Pairing selected a sensor signature.",
        )
        return result

