from __future__ import annotations

from collections import Counter
from typing import Any

from .const import (
    PAIRING_SAFETY_WINDOW_ENABLED,
    PAIRING_SAFETY_WINDOW_SEC,
    PAIRING_WINDOW_SECONDS,
)
from .activation_slice import ActivationSliceMixin
from .anomalies import AnomalyMixin
from .code_evidence import CodeEvidenceMixin
from .diagnostics import DiagnosticsMixin
from .learning import LearningMixin
from .model_store import ModelStoreMixin
from .ownership import OwnershipMixin
from .pairing_analysis import PairingAnalysisMixin
from .pairing_capture import PairingCaptureMixin
from .pairing_policy import *
from .pairing_types import *
from .recognition import RecognitionMixin


class PairingManager(
    PairingCaptureMixin,
    PairingAnalysisMixin,
    ModelStoreMixin,
    LearningMixin,
    AnomalyMixin,
    DiagnosticsMixin,
    OwnershipMixin,
    ActivationSliceMixin,
    RecognitionMixin,
    CodeEvidenceMixin,
):
    """Compatibility facade for RF Bridge pairing, recognition, and learning."""

    @property
    def _sensor_models(self):
        runtime = self.__dict__.get("_rf_runtime")
        if runtime is None or not runtime.enabled:
            return self._committed_models
        from .runtime_tracking import current_control
        control = current_control()
        if (control is not None and not (control.bulk_restore and control.committed)
                and id(self) in control.models):
            return control.models[id(self)]
        return self._committed_models

    @_sensor_models.setter
    def _sensor_models(self, value):
        self._committed_models = value

    def __init__(self) -> None:
        """Initialize pairing-session state and restored per-sensor models."""

        self._active = False
        self._started_at: float | None = None
        self._pairing_window_seconds = PAIRING_WINDOW_SECONDS
        self._pairing_safety_window_enabled = PAIRING_SAFETY_WINDOW_ENABLED
        self._pairing_safety_window_sec = PAIRING_SAFETY_WINDOW_SEC
        self._last_pairing_source: str | None = None
        self._last_pairing_capture_ts: float | None = None
        self._pairing_source_burst_count = 0
        self._pairing_source_payload_count = 0
        self._burst_decomposition_debug: list[dict[str, Any]] = []
        self._pairing_captured_bursts: list[PairingCaptureBurst] = []
        self._pairing_clusters: list[PairingCluster] = []
        self._late_bursts_captured_in_safety_window = 0
        self._finalized_after_safety_window = False
        self._finalized = False
        self._last_pairing_result: PairingResult | None = None
        self._last_pairing_decision: PairingDecision | None = None
        self._sensor_models: dict[str, SensorModel] = {}
        self._active_path_hits: Counter[str] = Counter()
        self._quarantined_path_hits: Counter[str] = Counter()

    def _record_active_path(self, name: str) -> None:
        """Count live production-path usage for cleanup diagnostics."""

        self._active_path_hits[name] += 1

    def _record_quarantined_path(self, name: str) -> None:
        """Count retained fallback-path usage before future removal decisions."""

        self._quarantined_path_hits[name] += 1


__all__ = [name for name in globals() if not name.startswith("__")]
