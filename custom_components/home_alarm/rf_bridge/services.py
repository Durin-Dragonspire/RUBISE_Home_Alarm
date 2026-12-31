from __future__ import annotations

import asyncio
import hashlib
import json
import logging
import time
from copy import deepcopy
from dataclasses import dataclass, field
from datetime import timedelta
from functools import partial
from pathlib import Path
from typing import Any

from homeassistant.core import HomeAssistant, ServiceCall, callback
from homeassistant.exceptions import ServiceValidationError
from homeassistant.util import dt as dt_util
from homeassistant.helpers.event import async_call_later, async_track_time_interval

from ..config_lock import (
    async_require_service_config_change_authorized,
    async_require_trusted_service_caller,
    restore_configuration_snapshot,
)
from ..storage_transaction import storage_config_transaction
from ..storage_compat import restore_mapping_in_place

from .const import (
    CTX_ALARM_ENTITY,
    CTX_ALARM_STATE,
    BACKUP_DIR,
    DOMAIN,
    EVENT_PAIRING_FAILED,
    EVENT_PAIRING_FAILED_DUPLICATE,
    EVENT_PAIRING_STARTED,
    EVENT_PAIRING_SUCCEEDED,
    EVENT_RF_BURST,
    EVENT_RF_FRAME,
    EVENT_SENSOR,
    EVENT_SENSOR_LOW_BATTERY,
    IMPORT_EXPORT_FORMAT,
    IMPORT_EXPORT_VERSION,
    IMPORT_MODE_MERGE,
    IMPORT_MODE_REPLACE,
    MAX_PAIRING_WINDOW_SECONDS,
    MAX_STORED_BURSTS,
    MIN_PAIRING_WINDOW_SECONDS,
    MULTIBRIDGE_MERGE_WINDOW_SEC,
    BRIDGE_ECHO_MIN_OVERLAP,
    BRIDGE_ECHO_WINDOW_SEC,
    PAIRING_PROFILE_AUTO,
    PAIRING_PROFILE_DOOR_CONTACT,
    PAIRING_PROFILE_PIR_MOTION,
    PAIRING_PROFILE_REMOTE_OTHER,
    PAIRING_PROFILES,
    PAIRING_WINDOW_SECONDS,
    RESET_MODE_LEARNING_AND_OVERRIDE,
    RESET_MODE_LEARNING_ONLY,
    SENSOR_STATE_MOTION,
    SENSOR_TYPE_DOOR,
    SENSOR_TYPE_PIR,
    SENSOR_TYPE_REMOTE,
    SENSOR_TYPE_UNKNOWN,
    SERVICE_BOOT,
    SERVICE_EXPORT_SENSORS,
    SERVICE_IMPORT_SENSORS,
    SERVICE_INGEST,
    SERVICE_RESET_SENSOR_LEARNING,
    SERVICE_START_PAIRING,
)
from .guided_pairing import (
    guided_pairing_validation,
    normalize_pairing_profile,
    pairing_result_to_review_payload,
    pairing_result_payload,
    sensor_type_for_guided_save,
)

from .pairing_manager import PairingManager
from ..rf_storage import rf_controlled
from .schema import (
    MAX_IMPORT_FILE_BYTES, export_import_compatibility,
    normalize_sensor_record, release_removed_sensors, removed_sensor_matches,
    restore_imported_sensor_models, sensor_ownership,
    validate_import_payload, validate_signature_uniqueness,
)
from .time_utils import ha_local_iso, ha_local_now, utc_timestamp

_LOGGER = logging.getLogger(__name__)

MAX_INGEST_FRAMES = 256
UNLOAD_EVENT_TIMEOUT_SEC = 5.0
MAX_INGEST_PAYLOAD_BYTES = 64 * 1024
MAX_INGEST_FRAME_BYTES = 2 * 1024
MAX_INGEST_DEVICE_LENGTH = 128


def _normalize_ingest_payload(raw_payload) -> list[dict[str, Any]]:
    """Parse and bound untrusted RF ingress before retaining or broadcasting it."""
    if isinstance(raw_payload, str):
        if len(raw_payload.encode("utf-8")) > MAX_INGEST_PAYLOAD_BYTES:
            raise ValueError("rf_payload_too_large")
        try:
            payload = json.loads(raw_payload)
        except (TypeError, ValueError) as exc:
            raise ValueError("rf_payload_invalid_json") from exc
    else:
        payload = raw_payload
    if not isinstance(payload, list):
        raise ValueError("rf_payload_must_be_list")
    if len(payload) > MAX_INGEST_FRAMES:
        raise ValueError("rf_payload_too_many_frames")

    total_bytes = 0
    canonical: list[dict[str, Any]] = []
    for frame in payload:
        if not isinstance(frame, dict):
            raise ValueError("rf_frame_must_be_object")
        try:
            frame_bytes = len(
                json.dumps(
                    frame,
                    ensure_ascii=False,
                    separators=(",", ":"),
                ).encode("utf-8")
            )
        except (TypeError, ValueError) as exc:
            raise ValueError("rf_frame_not_json_serializable") from exc
        if frame_bytes > MAX_INGEST_FRAME_BYTES:
            raise ValueError("rf_frame_too_large")
        total_bytes += frame_bytes
        if total_bytes > MAX_INGEST_PAYLOAD_BYTES:
            raise ValueError("rf_payload_too_large")

        raw_value = frame.get("v")
        if isinstance(raw_value, bool) or not isinstance(raw_value, (str, int)):
            raise ValueError("rf_frame_value_invalid")
        value = str(raw_value).strip()
        if not value:
            raise ValueError("rf_frame_value_missing")

        raw_time = frame.get("t", 0)
        if (
            isinstance(raw_time, bool)
            or not isinstance(raw_time, (int, float))
            or (isinstance(raw_time, float) and not raw_time.is_integer())
            or not 0 <= raw_time <= 0xFFFFFFFF
        ):
            raise ValueError("rf_frame_time_invalid")
        canonical.append({"v": value, "t": int(raw_time)})
    return canonical


class RFPersistenceCoordinator:
    """Debounce optional RF runtime persistence and bound repeated failures."""

    _BACKOFF = (5.0, 30.0, 120.0, 600.0)

    def __init__(self, hass, storage, *, delay_seconds: float = 2.0) -> None:
        self.hass = hass
        self.storage = storage
        self.delay_seconds = delay_seconds
        self.dirty_sections: set[str] = set()
        self.dirty_since: float | None = None
        self._dirty_generation = 0
        self.scheduled_task: asyncio.Task | None = None
        self.last_successful_save: float | None = None
        self.last_failure: float | None = None
        self.consecutive_failures = 0
        self.circuit_open_until: float | None = None
        self.frames_received = 0
        self.frames_accepted = 0
        self.frames_suppressed = 0
        self.saves_scheduled = 0
        self.saves_coalesced = 0
        self.saves_completed = 0
        self.saves_failed = 0
        self.suppressed_failure_logs = 0
        self._last_failure_log_monotonic = 0.0
        self._last_reported_suppressed = 0
        self.last_processing_duration_ms = 0.0
        self.max_processing_duration_ms = 0.0
        self._closed = False
        self._storage_history_seq = 0

    def _refresh_storage_flush(self) -> None:
        runtime = getattr(self.storage, "_rf_runtime", None)
        persisted = (getattr(runtime, "_committed_mutation_sequence", 0)
                     if runtime is not None and runtime.enabled
                     else getattr(self.storage, "_history_persisted_seq", 0))
        if self._storage_history_seq and persisted >= self._storage_history_seq:
            self.dirty_sections.clear()
            self.dirty_since = None
            self._storage_history_seq = 0
            self.saves_completed += 1
            self.last_successful_save = time.monotonic()

    def record_ingress(self, frame_count: int, duration_ms: float, *, accepted: int = 0) -> None:
        self.frames_received += max(0, int(frame_count))
        self.frames_accepted += max(0, int(accepted))
        self.frames_suppressed += max(0, int(frame_count) - int(accepted))
        self.last_processing_duration_ms = round(max(0.0, duration_ms), 3)
        self.max_processing_duration_ms = max(
            self.max_processing_duration_ms,
            self.last_processing_duration_ms,
        )

    def mark_dirty(self, section: str = "runtime_observations") -> None:
        if self._closed:
            return
        self._refresh_storage_flush()
        if not self.dirty_sections:
            self.dirty_since = time.monotonic()
        self.dirty_sections.add(str(section or "runtime_observations"))
        self._dirty_generation += 1
        marker = getattr(self.storage, "mark_history_dirty", None)
        if callable(marker):
            if self._storage_history_seq:
                self.saves_coalesced += 1
            else:
                self.saves_scheduled += 1
            runtime = getattr(self.storage, "_rf_runtime", None)
            independent = runtime is not None and runtime.enabled
            marker("rf_runtime_batch", config=not independent)
            if independent:
                runtime._ensure_runner()
            self._storage_history_seq = (runtime.mutations.sequence if independent
                                        else getattr(self.storage, "_history_dirty_seq", 0))
            return
        if self.scheduled_task and not self.scheduled_task.done():
            self.saves_coalesced += 1
            return
        delay = self.delay_seconds
        now = time.monotonic()
        if self.circuit_open_until and self.circuit_open_until > now:
            delay = max(delay, self.circuit_open_until - now)
        self.saves_scheduled += 1

        async def _runner() -> None:
            try:
                await asyncio.sleep(delay)
                snapshot = set(self.dirty_sections)
                snapshot_generation = self._dirty_generation
                try:
                    await self.storage.save(
                        emit_config_changed=False,
                        operation="rf_runtime_batch",
                    )
                except Exception as err:  # noqa: BLE001
                    self.saves_failed += 1
                    self.consecutive_failures += 1
                    self.last_failure = time.monotonic()
                    backoff = self._BACKOFF[
                        min(self.consecutive_failures - 1, len(self._BACKOFF) - 1)
                    ]
                    self.circuit_open_until = self.last_failure + backoff
                    if self.consecutive_failures == 1:
                        _LOGGER.error(
                            "RUBISE RF persistence deferred: operation=rf_runtime_batch "
                            "sections=%s error_type=%s retry_in_seconds=%s",
                            sorted(snapshot),
                            type(err).__name__,
                            int(backoff),
                            exc_info=True,
                        )
                        self._last_failure_log_monotonic = self.last_failure
                    else:
                        self.suppressed_failure_logs += 1
                        if self.last_failure - self._last_failure_log_monotonic >= 60.0:
                            since_last = (
                                self.suppressed_failure_logs
                                - self._last_reported_suppressed
                            )
                            _LOGGER.warning(
                                "RUBISE RF persistence remains deferred: operation=rf_runtime_batch "
                                "sections=%s suppressed_since_last=%s suppressed_total=%s "
                                "next_retry_seconds=%s",
                                sorted(snapshot),
                                since_last,
                                self.suppressed_failure_logs,
                                int(backoff),
                            )
                            self._last_failure_log_monotonic = self.last_failure
                            self._last_reported_suppressed = self.suppressed_failure_logs
                    return
                if self._dirty_generation == snapshot_generation:
                    self.dirty_sections.difference_update(snapshot)
                    if not self.dirty_sections:
                        self.dirty_since = None
                self.last_successful_save = time.monotonic()
                self.consecutive_failures = 0
                self.circuit_open_until = None
                self.saves_completed += 1
            finally:
                self.scheduled_task = None
                if self.dirty_sections:
                    self.mark_dirty("retry_pending")

        creator = getattr(self.hass, "async_create_task", None)
        first_coro = _runner()
        try:
            self.scheduled_task = (
                creator(first_coro, name="home_alarm_rf_persistence")
                if callable(creator)
                else asyncio.create_task(first_coro, name="home_alarm_rf_persistence")
            )
        except TypeError:
            first_coro.close()
            fallback_coro = _runner()
            try:
                self.scheduled_task = (
                    creator(fallback_coro)
                    if callable(creator)
                    else asyncio.create_task(fallback_coro)
                )
            except Exception:
                fallback_coro.close()
                self.scheduled_task = None
                _LOGGER.exception("RUBISE RF persistence task creation failed")
                return
        except Exception:
            first_coro.close()
            self.scheduled_task = None
            _LOGGER.exception("RUBISE RF persistence task creation failed")
            return

        scheduled_task = self.scheduled_task

        def _retrieve_result(done_task: asyncio.Task) -> None:
            if done_task.cancelled():
                return
            try:
                error = done_task.exception()
            except Exception:
                _LOGGER.debug(
                    "RUBISE RF persistence result retrieval failed",
                    exc_info=True,
                )
                return
            if error:
                _LOGGER.error(
                    "RUBISE RF persistence task failed unexpectedly: error_type=%s",
                    type(error).__name__,
                    exc_info=(type(error), error, error.__traceback__),
                )

        scheduled_task.add_done_callback(_retrieve_result)

    async def flush_durable(self, *, emit_event: bool, operation: str) -> None:
        """Durable RF mutations must not report success unless this completes."""
        try:
            save_rf = getattr(self.storage, "save_rf_configuration", None)
            if callable(save_rf) and getattr(self.storage._rf_runtime, "enabled", False):
                await save_rf(emit_event=emit_event)
            else:
                await self.storage.save(emit_event=emit_event, operation=operation)
            flush = getattr(self.storage, "flush_history", None)
            if callable(flush) and not await flush(operation):
                raise RuntimeError("rf_durable_history_flush_failed")
        except Exception:
            self.saves_failed += 1
            self.consecutive_failures += 1
            self.last_failure = time.monotonic()
            raise
        self.dirty_sections.clear()
        self.dirty_since = None
        self._storage_history_seq = 0
        self.last_successful_save = time.monotonic()
        self.consecutive_failures = 0
        self.circuit_open_until = None
        self.saves_completed += 1

    def _handoff_dirty_to_storage(self) -> None:
        scheduler = getattr(self.storage, "schedule_save", None)
        if not callable(scheduler) or not self.dirty_sections:
            return
        try:
            scheduler(
                emit_config_changed=False,
                changed_domains={"history"},
                operation="rf_runtime_unload_retry",
                delay_seconds=0.0,
            )
        except Exception:
            _LOGGER.exception(
                "RUBISE RF persistence retry could not be handed to canonical storage"
            )
    async def async_unload(self) -> None:
        self._closed = True
        task = self.scheduled_task
        self.scheduled_task = None
        if task and not task.done():
            task.cancel()
            try:
                await task
            except asyncio.CancelledError:
                pass
        if not self.dirty_sections:
            return
        flush_rf = getattr(self.storage, "flush_rf_runtime", None)
        if callable(flush_rf):
            await flush_rf("rf_runtime_unload")
        flush = getattr(self.storage, "flush_history", None)
        if callable(flush):
            if await flush("rf_runtime_unload"):
                self._refresh_storage_flush()
            else:
                self.saves_failed += 1
            return
        drain = asyncio.create_task(
            self.storage.save(
                emit_config_changed=False,
                operation="rf_runtime_unload",
            )
        )
        try:
            await asyncio.wait_for(asyncio.shield(drain), timeout=10.0)
        except asyncio.TimeoutError:
            _LOGGER.error(
                "RUBISE RF persistence did not drain before unload; dirty_sections=%s",
                sorted(self.dirty_sections),
            )
            drain.cancel()
            try:
                await drain
            except asyncio.CancelledError:
                pass
            self._handoff_dirty_to_storage()
            return
        except asyncio.CancelledError:
            while not drain.done():
                try:
                    await asyncio.shield(drain)
                except asyncio.CancelledError:
                    continue
            raise
        except Exception:
            self.saves_failed += 1
            self.consecutive_failures += 1
            self.last_failure = time.monotonic()
            _LOGGER.exception(
                "RUBISE RF persistence failed during unload; dirty_sections=%s",
                sorted(self.dirty_sections),
            )
            self._handoff_dirty_to_storage()
            return
        self.dirty_sections.clear()
        self.dirty_since = None
        self.last_successful_save = time.monotonic()
        self.consecutive_failures = 0
        self.circuit_open_until = None
        self.saves_completed += 1
    def diagnostics(self) -> dict[str, Any]:
        self._refresh_storage_flush()
        now = time.monotonic()
        return {
            "dirty_sections": sorted(self.dirty_sections),
            "oldest_unsaved_seconds": (
                max(0.0, round(now - self.dirty_since, 1))
                if self.dirty_since is not None else 0.0
            ),
            "save_task_active": bool(self.scheduled_task and not self.scheduled_task.done()),
            "frames_received": self.frames_received,
            "frames_accepted": self.frames_accepted,
            "frames_suppressed": self.frames_suppressed,
            "saves_scheduled": self.saves_scheduled,
            "saves_coalesced": self.saves_coalesced,
            "saves_completed": self.saves_completed,
            "saves_failed": self.saves_failed,
            "suppressed_failure_logs": self.suppressed_failure_logs,
            "consecutive_failures": self.consecutive_failures,
            "circuit_open": bool(self.circuit_open_until and self.circuit_open_until > now),
            "next_retry_seconds": max(0, round((self.circuit_open_until or now) - now, 1)),
            "last_processing_duration_ms": self.last_processing_duration_ms,
            "max_processing_duration_ms": self.max_processing_duration_ms,
        }


@dataclass
class PendingMergedSensorEvent:
    sensor_id: str
    sensor_name: str
    sensor_type: str
    state: str | None
    variant: str | None
    confidence: float
    ts: str
    bridges: set[str] = field(default_factory=set)
    variants_seen: set[str] = field(default_factory=set)
    alarm_state: str | None = None
    alarm_entity: str | None = None
    intent: str = "candidate"
    first_seen_ts: float = 0.0
    last_seen_ts: float = 0.0
    merge_key: str = ""
    flush_handle: Any | None = None


# ─────────────────────────────────────────────
# Helpers
# ─────────────────────────────────────────────

def _infer_intent(alarm_state: str | None) -> str:
    if not alarm_state or alarm_state == "unknown":
        return "candidate"
    if alarm_state == "disarmed":
        return "informational"
    return "candidate"


def _ensure_backup_dir() -> None:
    BACKUP_DIR.mkdir(parents=True, exist_ok=True)


def _resolve_backup_file(filename: Any, *, default: str | None = None, must_exist: bool = False) -> Path:
    name = str(filename or default or "").strip()
    if not name:
        raise ValueError("invalid_filename")
    path_name = Path(name)
    if (
        path_name.is_absolute()
        or path_name.name != name
        or "/" in name
        or "\\" in name
        or ".." in path_name.parts
    ):
        raise ValueError("invalid_filename")

    base = BACKUP_DIR.resolve()
    path = (base / name).resolve()
    try:
        path.relative_to(base)
    except ValueError as exc:
        raise ValueError("backup_path_forbidden") from exc
    if must_exist and not path.exists():
        raise ValueError("backup_file_not_found")
    return path


def _read_backup_text(path: Path) -> str:
    """Read at most one bounded RF import document."""
    with path.open("r", encoding="utf-8") as handle:
        raw = handle.read(MAX_IMPORT_FILE_BYTES + 1)
    if len(raw.encode("utf-8")) > MAX_IMPORT_FILE_BYTES:
        raise ValueError("import_file_too_large")
    return raw


def _now_ts() -> str:
    return ha_local_now().strftime("%Y-%m-%d_%H-%M-%S")


def _next_sensor_id(existing: dict[str, dict]) -> str:
    """Generate a monotonic sensor_N identifier."""

    next_index = 1
    for sensor_id in existing:
        if not sensor_id.startswith("sensor_"):
            continue
        try:
            next_index = max(next_index, int(sensor_id.split("_", 1)[1]) + 1)
        except ValueError:
            continue
    return f"sensor_{next_index}"


def _service_validation_errors(handler):
    """Report rejected service input as a validation error, not a crash.

    Handlers signal bad input (unsafe filenames, malformed payloads) with
    ValueError; raised as-is, Home Assistant logs a traceback and answers 500.
    """
    async def wrapped(call: ServiceCall):
        try:
            return await handler(call)
        except ValueError as exc:
            raise ServiceValidationError(str(exc) or "invalid_service_data") from exc

    return wrapped


def _reserved_sensor_ids(data: dict) -> set[str]:
    """Return IDs held by paired, excluded, or tombstoned RF sensors.

    New sensors must not reuse an excluded or tombstoned ID: the lifecycle
    views reject an ID present in two collections, so a reused ID could be
    neither deleted nor restored.
    """
    reserved: set[str] = set()
    for key in ("paired_sensors", "excluded_sensors", "suppression_tombstones"):
        collection = data.get(key)
        if isinstance(collection, dict):
            reserved.update(str(sensor_id) for sensor_id in collection)
    return reserved


def _sensor_ownership(sensor: dict) -> dict[str, list[str]]:
    """Build the canonical ownership view from stored compatibility fields.

    Trigger-capable codes live in the persisted model snapshot because trigger
    authority is stricter than legacy top-level signature ownership.
    """

    return sensor_ownership(sensor)


def _keep_user_type_for_reset_mode(mode: str | None) -> bool:
    """Return whether a reset mode preserves the user override type."""

    normalized_mode = (mode or RESET_MODE_LEARNING_ONLY).strip()
    if normalized_mode == RESET_MODE_LEARNING_AND_OVERRIDE:
        return False
    return True


def _merged_event_key(event: dict[str, Any]) -> str:
    """Build a stable merge key for short-lived multi-bridge aggregation.

    We intentionally merge semantic sensor events, not representative code
    choices. Different bridges can pick different `variant` values for the same
    physical trigger because variant selection depends on local slice shape.
    The merge key therefore uses only sensor identity plus semantic state.
    """

    return "|".join(
        [
            str(event.get("sensor_id") or ""),
            str(event.get("state") or ""),
        ]
    )


def _event_confidence(sensor: dict, behavior_snapshot: dict | None, effective_type: str) -> float:
    confidence = float(sensor.get("confidence") or 0.0)
    if not behavior_snapshot:
        return confidence

    evidence = behavior_snapshot.get("behavior_evidence", {})
    state_summary = behavior_snapshot.get("state_summary") or {}
    inference = behavior_snapshot.get("inference") or {}
    transitions = int(state_summary.get("transitions_total", 0))
    activations = max(1, int(evidence.get("activations_seen", 0)))
    dominant_pattern_share = float(inference.get("dominant_pattern_share", 0.0))

    if effective_type == SENSOR_TYPE_DOOR:
        mapping_bonus = 0.15 if state_summary.get("last_semantic_state") else 0.0
        confidence = max(
            confidence,
            min(0.95, 0.35 + min(transitions, 5) * 0.1 + mapping_bonus),
        )
    elif effective_type == SENSOR_TYPE_PIR:
        confidence = max(
            confidence,
            min(
                0.9,
                0.25
                + int(evidence.get("pir_like_trigger_count", 0)) * 0.08
                + dominant_pattern_share * 0.2,
            ),
        )
    elif effective_type == SENSOR_TYPE_REMOTE:
        stable_patterns = int(inference.get("stable_pattern_count", 0))
        confidence = max(
            confidence,
            min(
                0.9,
                0.25
                + stable_patterns * 0.12
                + int(evidence.get("remote_like_action_count", 0)) * 0.05,
            ),
        )
    else:
        confidence = max(confidence, min(0.6, 0.1 + activations * 0.03))

    if behavior_snapshot.get("user_type") == effective_type:
        confidence = max(confidence, 0.75)

    return round(confidence, 2)


async def _snapshot_alarm_context(hass: HomeAssistant):
    """Return RUBISE's own alarm state; other alarm panels may exist too."""

    entity_id = getattr(hass.data.get(DOMAIN, {}).get("alarm_entity"), "entity_id", None)
    state = hass.states.get(entity_id) if entity_id else None
    return (state.state, entity_id) if state is not None else (None, None)


# ─────────────────────────────────────────────
# Integrated runtime setup
# ─────────────────────────────────────────────

async def async_setup_integrated_runtime(hass: HomeAssistant, manager, runtime) -> None:
    data = runtime.data
    data.setdefault("anchors", {})
    data.setdefault("bursts", [])
    data.setdefault("paired_sensors", {})
    data.setdefault("excluded_sensors", {})
    data.setdefault("suppression_tombstones", {})
    if not isinstance(data.get("pairing_reviews"), list):
        data["pairing_reviews"] = []
    else:
        data.setdefault("pairing_reviews", [])
    settings = data.setdefault("settings", {})
    pairing_ui = runtime.pairing_ui
    live_activity = runtime.live_activity
    merge_debug = runtime.merge_debug
    pending_sensor_events: dict[str, PendingMergedSensorEvent] = runtime.pending_sensor_events
    recent_activations = runtime.recent_activations
    persistence = RFPersistenceCoordinator(hass, manager.storage)
    runtime.persistence = persistence

    async def _save(emit_event: bool = False) -> None:
        await persistence.flush_durable(
            emit_event=emit_event,
            operation="rf_durable_mutation",
        )

    def _schedule_runtime_task(coro) -> None:
        try:
            task = hass.async_create_task(coro)
        except Exception:
            close = getattr(coro, "close", None)
            if callable(close):
                close()
            _LOGGER.exception("home_alarm: RF forwarding task creation failed")
            return
        runtime.tasks.add(task)

        def _done(done_task: asyncio.Task) -> None:
            runtime.tasks.discard(done_task)
            if done_task.cancelled():
                return
            try:
                error = done_task.exception()
            except Exception:
                _LOGGER.exception("home_alarm: RF forwarding task result retrieval failed")
                return
            if error is not None:
                _LOGGER.error(
                    "home_alarm: RF forwarding task failed error_type=%s",
                    type(error).__name__,
                    exc_info=(type(error), error, error.__traceback__),
                )

        task.add_done_callback(_done)

    def _emit(event_type: str, payload: dict[str, Any]) -> None:
        hass.bus.async_fire(event_type, payload)
        manager.bridge.maybe_forward_compat_event(event_type, payload)
        if event_type == EVENT_SENSOR:
            _schedule_runtime_task(
                manager.bridge.async_process_integrated_sensor_event(payload)
            )
        elif event_type == EVENT_SENSOR_LOW_BATTERY:
            _schedule_runtime_task(
                manager.bridge.async_process_integrated_low_battery(payload)
            )

    def _sync_all_managed() -> None:
        for sensor_id, sensor in data["paired_sensors"].items():
            manager.sync_managed_sensor(sensor_id, sensor)

    _ensure_backup_dir()
    pairing_mgr = PairingManager()
    rf_runtime = getattr(manager.storage, "_rf_runtime", None)
    if rf_runtime is not None and rf_runtime.enabled:
        pairing_mgr._rf_runtime = rf_runtime
        rf_runtime.managers.add(pairing_mgr)
    runtime.pairing_manager = pairing_mgr
    pairing_mgr._pairing_window_seconds = int(
        settings.get("pairing_window_seconds", PAIRING_WINDOW_SECONDS)
    )
    pairing_mgr._pairing_safety_window_enabled = bool(
        settings.get("pairing_safety_window_enabled", True)
    )
    pairing_mgr._pairing_safety_window_sec = float(
        settings.get("pairing_safety_window_sec", 4.0)
    )

    for sensor_id, sensor in data["paired_sensors"].items():
        model_data = sensor.get("model")
        if model_data:
            pairing_mgr.restore_model(
                sensor_id,
                ownership=_sensor_ownership(sensor),
                data=model_data,
            )
            if rf_runtime is not None and rf_runtime.enabled:
                rf_runtime.bind_model(pairing_mgr, sensor_id)

    def _persist_sensor_model(sensor_id: str) -> None:
        if rf_runtime is not None and rf_runtime.enabled:
            rf_runtime.bind_model(pairing_mgr, sensor_id)
            return
        sensor = data["paired_sensors"].get(sensor_id)
        if not sensor:
            return
        model_snapshot = pairing_mgr.export_model(sensor_id)
        if model_snapshot:
            sensor["model"] = model_snapshot

    async def _flush_merged_sensor_event(merge_key: str, *, source: str = "unknown") -> None:
        _flush_merged_sensor_event_now(merge_key, source=source)

    def _flush_merged_sensor_event_now(merge_key: str, *, source: str) -> None:
        pending = pending_sensor_events.get(merge_key)
        if pending is None:
            return
        # Pending events are keyed by sensor+state, so one sensor can have an
        # "open" and a "closed" waiting at once. Emit the earlier-queued states
        # first; flushing out of order would leave the alarm on the wrong side.
        for earlier_key in list(pending_sensor_events):
            if earlier_key == merge_key:
                break
            earlier = pending_sensor_events.get(earlier_key)
            if earlier is not None and earlier.sensor_id == pending.sensor_id:
                _emit_merged_sensor_event(earlier_key, source=source)
        _emit_merged_sensor_event(merge_key, source=source)

    def _flush_sensor_pending_events_now(sensor_id: str, *, source: str) -> None:
        for merge_key in [
            key
            for key, pending in pending_sensor_events.items()
            if pending.sensor_id == sensor_id
        ]:
            _emit_merged_sensor_event(merge_key, source=source)

    def _emit_merged_sensor_event(merge_key: str, *, source: str) -> None:
        pending = pending_sensor_events.pop(merge_key, None)
        merge_debug["pending_merge_count"] = len(pending_sensor_events)
        if pending is None:
            return

        if pending.flush_handle:
            pending.flush_handle()
        pending.flush_handle = None
        event = {
            "sensor_id": pending.sensor_id,
            "sensor_name": pending.sensor_name,
            "sensor_type": pending.sensor_type,
            "state": pending.state,
            "variant": pending.variant,
            "variants_seen": sorted(pending.variants_seen),
            "confidence": pending.confidence,
            "ts": pending.ts,
            "bridges": sorted(pending.bridges),
            CTX_ALARM_STATE: pending.alarm_state,
            CTX_ALARM_ENTITY: pending.alarm_entity,
            "intent": pending.intent,
        }

        live_activity[pending.sensor_id] = pending.last_seen_ts
        merge_debug.update(
            {
                "flushed_event_count": int(merge_debug.get("flushed_event_count", 0) or 0) + 1,
                "last_merged_sensor_id": pending.sensor_id,
                "last_merged_bridge_count": len(pending.bridges),
                "last_merged_bridges": sorted(pending.bridges),
                "last_merge_key": merge_key,
                "last_merge_source": source,
                "last_event_ts": pending.ts,
            }
        )
        _emit(EVENT_SENSOR, event)

    def _queue_merged_sensor_event(event: dict[str, Any], *, seen_ts: float) -> None:
        merge_key = _merged_event_key(event)
        pending = pending_sensor_events.get(merge_key)
        bridge_names = {
            bridge for bridge in event.get("bridges", []) if isinstance(bridge, str) and bridge
        }

        if pending is not None and bridge_names & pending.bridges:
            # The same bridge already reported this state. If a different state
            # for this sensor was queued after it, this is a real S -> other -> S
            # sequence (e.g. open, closed, open) rather than another bridge's
            # copy of the same burst; merging would drop the final transition.
            pending_keys = list(pending_sensor_events)
            later_other_state = any(
                pending_sensor_events[key].sensor_id == pending.sensor_id
                for key in pending_keys[pending_keys.index(merge_key) + 1:]
            )
            if later_other_state:
                _flush_sensor_pending_events_now(pending.sensor_id, source="state_sequence")
                pending = None

        if pending is None:
            pending = PendingMergedSensorEvent(
                sensor_id=str(event.get("sensor_id") or ""),
                sensor_name=str(event.get("sensor_name") or ""),
                sensor_type=str(event.get("sensor_type") or SENSOR_TYPE_UNKNOWN),
                state=event.get("state"),
                variant=event.get("variant"),
                confidence=float(event.get("confidence") or 0.0),
                ts=str(event.get("ts") or ha_local_iso()),
                bridges=set(bridge_names),
                variants_seen=(
                    {str(event.get("variant"))}
                    if isinstance(event.get("variant"), str) and event.get("variant")
                    else set()
                ),
                alarm_state=event.get(CTX_ALARM_STATE),
                alarm_entity=event.get(CTX_ALARM_ENTITY),
                intent=str(event.get("intent") or "candidate"),
                first_seen_ts=seen_ts,
                last_seen_ts=seen_ts,
                merge_key=merge_key,
            )

            @callback
            def _flush_callback(_now):
                coro = _flush_merged_sensor_event(merge_key, source="call_later")
                try:
                    hass.loop.call_soon_threadsafe(_schedule_runtime_task, coro)
                except RuntimeError:
                    coro.close()
                    _LOGGER.debug(
                        "home_alarm: RF merge flush could not be scheduled; event loop is closed",
                        exc_info=True,
                    )

            pending.flush_handle = async_call_later(
                hass,
                MULTIBRIDGE_MERGE_WINDOW_SEC,
                _flush_callback,
            )
            pending_sensor_events[merge_key] = pending
            merge_debug.update(
                {
                    "pending_merge_count": len(pending_sensor_events),
                    "queued_event_count": int(merge_debug.get("queued_event_count", 0) or 0) + 1,
                    "last_queue_sensor_id": pending.sensor_id,
                    "last_queue_ts": pending.ts,
                }
            )
            return

        pending.bridges.update(bridge_names)
        if isinstance(event.get("variant"), str) and event.get("variant"):
            pending.variants_seen.add(str(event.get("variant")))
        pending.last_seen_ts = max(pending.last_seen_ts, seen_ts)
        pending.confidence = max(pending.confidence, float(event.get("confidence") or 0.0))
        if seen_ts < pending.first_seen_ts:
            pending.first_seen_ts = seen_ts
            pending.ts = str(event.get("ts") or pending.ts)
        merge_debug.update(
            {
                "pending_merge_count": len(pending_sensor_events),
                "last_queue_sensor_id": pending.sensor_id,
                "last_queue_ts": pending.ts,
            }
        )

    def _recent_activation_entries(sensor_id: str, ts: float) -> list[dict[str, Any]]:
        entries = [
            entry
            for entry in recent_activations.get(sensor_id, [])
            if 0.0 <= ts - entry["ts"] <= BRIDGE_ECHO_WINDOW_SEC
        ]
        if entries:
            recent_activations[sensor_id] = entries
        else:
            recent_activations.pop(sensor_id, None)
        return entries

    def _is_bridge_echo(sensor_id: str, device: str, codes: list[str], ts: float) -> bool:
        """Is this another bridge's copy of a burst this sensor just learned?

        Several bridges usually hear one transmission. Learning from every
        copy would double bucket support and invent door transitions, so only
        the first copy is learned; later copies are classified and merged.
        A burst from the same bridge is never an echo: it is a new press.
        """

        incoming = set(codes)
        for entry in _recent_activation_entries(sensor_id, ts):
            if entry["device"] == device:
                continue
            seen = entry["codes"]
            overlap = len(incoming & seen) / max(1, len(incoming | seen))
            if overlap >= BRIDGE_ECHO_MIN_OVERLAP or incoming <= seen or seen <= incoming:
                return True
        return False

    def _remember_activation(sensor_id: str, device: str, codes: list[str], ts: float) -> None:
        entries = _recent_activation_entries(sensor_id, ts)
        entries.append({"device": device, "codes": set(codes), "ts": ts})
        recent_activations[sensor_id] = entries

    def _flush_all_pending_sensor_events() -> None:
        for merge_key in list(pending_sensor_events):
            _emit_merged_sensor_event(merge_key, source="runtime_unload")

    runtime.flush_pending_events = _flush_all_pending_sensor_events

    async def _flush_stale_pending_sensor_events(_now):
        now_ts = utc_timestamp()
        stale_merge_keys = [
            merge_key
            for merge_key, pending in pending_sensor_events.items()
            if now_ts - float(pending.last_seen_ts or 0.0) >= MULTIBRIDGE_MERGE_WINDOW_SEC
        ]
        for merge_key in stale_merge_keys:
            await _flush_merged_sensor_event(merge_key, source="interval_backup")

    async def handle_boot(call: ServiceCall):
        device = call.data.get("device", "unknown")
        data["anchors"][device] = {
            "boot_epoch": ha_local_iso(),
            "source": call.data.get("source", "homeassistant"),
        }
        persistence.mark_dirty("bridge_boot_anchor")

    async def _start_pairing(data_payload: dict):
        now = utc_timestamp()
        source = data_payload.get("source")
        source = source.strip() if isinstance(source, str) and source.strip() else "service"
        profile = normalize_pairing_profile(data_payload.get("profile"))
        window_seconds = data_payload.get("window_seconds")
        if window_seconds is None:
            window_seconds = settings.get("pairing_window_seconds", PAIRING_WINDOW_SECONDS)
        pairing_mgr.start(source=source, duration_seconds=window_seconds)
        effective_window_seconds = pairing_mgr.current_pairing_window_seconds()
        _LOGGER.info(
            "home_alarm: RF Bridge pairing activated at %.3f (source=%s, window_seconds=%s)",
            now,
            source,
            effective_window_seconds,
        )

        active_deadline = pairing_mgr.pairing_active_deadline()
        final_deadline = pairing_mgr.pairing_final_deadline()
        safety_window_sec = pairing_mgr.current_pairing_safety_window_seconds()
        pairing_ui.update({
            "active": True,
            "started_at": now,
            "expires_at": active_deadline,
            "final_expires_at": final_deadline,
            "safety_window_sec": safety_window_sec,
            "window_seconds": effective_window_seconds,
            "profile": profile,
            "last_result": None,
            "pending_review_id": None,
        })
        pairing_ui.pop("pending_result", None)

        _emit(
            EVENT_PAIRING_STARTED,
            {
                "expires_in": effective_window_seconds,
                "started_at": now,
                "source": source,
                "profile": profile,
                "window_seconds": effective_window_seconds,
                "final_expires_at": final_deadline,
                "safety_window_sec": safety_window_sec,
                "ts": ha_local_iso(),
                "window_bounds": {
                    "min": MIN_PAIRING_WINDOW_SECONDS,
                    "max": MAX_PAIRING_WINDOW_SECONDS,
                },
            },
        )

    # HTTP and HA-service entry points deliberately share the same domain
    # operation. The HTTP view must not synchronously call a service which
    # acquires the same non-reentrant configuration transaction lock.
    hass.data.setdefault(DOMAIN, {})["rf_bridge_start_pairing"] = _start_pairing

    async def handle_start_pairing(call: ServiceCall):
        await _start_pairing(dict(call.data))

    @rf_controlled(manager.storage)
    async def _save_pairing_result_as_sensor(
        result,
        *,
        profile: str,
        save_mode: str = "trusted",
        name: str | None = None,
    ) -> tuple[str, dict]:
        signature_fingerprint = hashlib.sha256(json.dumps(
            sorted({str(code).strip() for code in result.primary_codes if str(code).strip()}),
            separators=(",", ":"),
        ).encode("utf-8")).hexdigest()
        if any(
            isinstance(row, dict) and row.get("signature_fingerprint") == signature_fingerprint
            for row in data.setdefault("suppression_tombstones", {}).values()
        ):
            raise ValueError("rf_sensor_suppressed_forget_required")
        conflict_owner, _reason = pairing_mgr.detect_ownership_conflict(
            [*result.primary_codes, *result.trigger_capable_codes],
            {
                sensor_id: _sensor_ownership(sensor)
                for sensor_id, sensor in data["paired_sensors"].items()
            },
        )
        if conflict_owner:
            raise ValueError("rf_code_owned_by_other_sensor")
        sensor_id = _next_sensor_id(_reserved_sensor_ids(data))
        sensor_type = sensor_type_for_guided_save(profile, result, save_mode)
        sensor_data = normalize_sensor_record(
            sensor_id,
            {
                "name": str(name or "").strip() or sensor_id,
                "created": ha_local_iso(),
                "type": sensor_type,
                "signature": list(result.primary_codes),
                "baseline": sorted(set(result.primary_codes) | set(result.secondary_codes)),
                "confidence": 1.0,
                "last_state": None,
                "variants_seen": {},
                "battery_reported": False,
            },
        )
        canonical_snapshot = deepcopy(manager.storage.data)
        pairing_snapshot = pairing_mgr.snapshot_runtime_models()
        try:
            pairing_mgr.ensure_model(
                sensor_id,
                ownership={
                    "primary_codes": result.primary_codes,
                    "secondary_codes": result.secondary_codes,
                    "background_baseline": result.background_codes,
                    "trigger_capable_codes": result.trigger_capable_codes
                    if save_mode != "review"
                    else [],
                },
                user_type=(
                    SENSOR_TYPE_UNKNOWN
                    if save_mode == "review"
                    else sensor_data.get("type")
                ),
            )
            pairing_mgr.seed_pairing_buckets(
                sensor_id,
                result.pairing_profile.get("seed_bucket_a_codes", []),
                result.pairing_profile.get("seed_bucket_b_codes", []),
            )
            model_snapshot = pairing_mgr.export_model(sensor_id)
            if model_snapshot:
                sensor_data["model"] = model_snapshot
            data["paired_sensors"][sensor_id] = sensor_data
            manager.sync_managed_sensor(sensor_id, sensor_data)
            await _save(True)
        except Exception:
            if rf_runtime is not None and rf_runtime.metrics["activation_pending"]:
                raise
            restore_configuration_snapshot(manager.storage.data, canonical_snapshot)
            restored_rf = manager.storage.data.get("rf_bridge")
            if isinstance(restored_rf, dict):
                restore_mapping_in_place(data, restored_rf)
            pairing_mgr.restore_runtime_models(pairing_snapshot)
            raise
        return sensor_id, sensor_data

    def _append_pairing_review(
        *,
        result,
        profile: str,
        validation: dict[str, Any],
        last_result: dict[str, Any],
    ) -> dict[str, Any]:
        reviews = data.setdefault("pairing_reviews", [])
        if not isinstance(reviews, list):
            reviews = []
            data["pairing_reviews"] = reviews
        created_ts = utc_timestamp()
        review_id = f"pairing_review_{int(created_ts * 1000)}"
        existing_ids = {
            str(item.get("id"))
            for item in reviews
            if isinstance(item, dict) and item.get("id")
        }
        suffix = 1
        base_id = review_id
        while review_id in existing_ids:
            suffix += 1
            review_id = f"{base_id}_{suffix}"
        review = {
            "id": review_id,
            "status": "pending",
            "created_at": ha_local_iso(),
            "created_ts": created_ts,
            "profile": profile,
            "validation_status": str(validation.get("status") or ""),
            "validation_reason": str(validation.get("reason") or ""),
            "result": pairing_result_to_review_payload(result),
            "last_result": deepcopy(last_result),
        }
        reviews.append(review)
        # Keep pending records and a useful recent audit trail without letting
        # abandoned pairing attempts grow the config indefinitely.
        pending = [item for item in reviews if isinstance(item, dict) and item.get("status") == "pending"]
        historical = [
            item
            for item in reviews
            if isinstance(item, dict) and item.get("status") != "pending"
        ][-25:]
        data["pairing_reviews"] = [*historical, *pending][-50:]
        return review

    async def _save_pairing_outcome() -> None:
        # The result must reach the user even when the disk refuses it.
        try:
            await _save(True)
        except Exception:
            _LOGGER.exception("home_alarm: RF pairing outcome could not be saved")

    async def _check_pairing_finalize(_now):
        result = pairing_mgr.maybe_finalize(
            existing_sensor_ownership={
                sensor_id: _sensor_ownership(sensor)
                for sensor_id, sensor in data["paired_sensors"].items()
            }
        )
        if not result:
            return

        pairing_ui["active"] = False
        active_profile = normalize_pairing_profile(pairing_ui.get("profile"))
        validation = guided_pairing_validation(result, active_profile)
        guided_metadata = pairing_result_payload(result, active_profile, validation)

        if result.status == "failed":
            pairing_ui["last_result"] = {
                "status": "failed",
                "reason": result.reason,
                "stats": result.stats,
                "pairing_profile": result.pairing_profile,
                **guided_metadata,
            }
            _emit(EVENT_PAIRING_FAILED, pairing_ui["last_result"])
            return

        if result.status == "duplicate":
            pairing_ui["last_result"] = {
                "status": "failed",
                "reason": "duplicate",
                "conflicting_sensor_id": result.duplicate_owner_id,
                "signature": list(result.primary_codes),
                "trigger_capable_codes": list(result.trigger_capable_codes),
                "stats": result.stats,
                "pairing_profile": result.pairing_profile,
                **guided_metadata,
            }
            _emit(EVENT_PAIRING_FAILED_DUPLICATE, pairing_ui["last_result"])
            return

        if active_profile != PAIRING_PROFILE_AUTO or validation.get("status") != "passed":
            result_status = (
                "pending_confirmation"
                if validation.get("status") == "passed"
                else "needs_review"
            )
            last_result = {
                "status": result_status,
                "reason": (
                    "guided_confirm_required"
                    if validation.get("status") == "passed"
                    else validation.get("reason", "not_enough_evidence")
                ),
                "signature": list(result.primary_codes),
                "primary_codes": list(result.primary_codes),
                "secondary_codes": list(result.secondary_codes),
                "trigger_capable_codes": list(result.trigger_capable_codes),
                "stats": result.stats,
                "pairing_profile": result.pairing_profile,
                **guided_metadata,
            }
            review = _append_pairing_review(
                result=result,
                profile=active_profile,
                validation=validation,
                last_result=last_result,
            )
            last_result["pending_review_id"] = review["id"]
            review["last_result"] = deepcopy(last_result)
            pairing_ui["pending_review_id"] = review["id"]
            pairing_ui["last_result"] = last_result
            pairing_ui.pop("pending_result", None)
            await _save_pairing_outcome()
            _emit(EVENT_PAIRING_FAILED, pairing_ui["last_result"])
            return

        try:
            sensor_id, sensor_data = await _save_pairing_result_as_sensor(
                result,
                profile=active_profile,
            )
        except ValueError as exc:
            pairing_ui["last_result"] = {
                "status": "failed",
                "reason": str(exc),
                "signature": list(result.primary_codes),
                **guided_metadata,
            }
            await _save_pairing_outcome()
            _emit(EVENT_PAIRING_FAILED, pairing_ui["last_result"])
            return
        except Exception:
            _LOGGER.exception("home_alarm: paired RF sensor could not be saved")
            pairing_ui["last_result"] = {
                "status": "failed",
                "reason": "save_failed",
                "signature": list(result.primary_codes),
                **guided_metadata,
            }
            _emit(EVENT_PAIRING_FAILED, pairing_ui["last_result"])
            return

        pairing_ui["last_result"] = {
            "status": "succeeded",
            "sensor_id": sensor_id,
            "sensor_data": deepcopy(sensor_data),
            "signature": list(result.primary_codes),
            "trigger_capable_codes": list(result.trigger_capable_codes),
            "stats": result.stats,
            "pairing_profile": result.pairing_profile,
            **guided_metadata,
        }
        _emit(EVENT_PAIRING_SUCCEEDED, pairing_ui["last_result"])

    runtime.unsubs.append(
        async_track_time_interval(hass, _check_pairing_finalize, timedelta(seconds=1))
    )
    runtime.unsubs.append(
        async_track_time_interval(hass, _flush_stale_pending_sensor_events, timedelta(milliseconds=500))
    )

    async def handle_ingest_envelope(envelope: dict[str, Any]):
        if not isinstance(envelope, dict):
            raise ValueError("rf_ingress_envelope_invalid")
        device = str(envelope.get("device") or "unknown").strip() or "unknown"
        if len(device) > MAX_INGEST_DEVICE_LENGTH:
            raise ValueError("rf_device_name_too_long")
        payload = envelope.get("frames")
        if not isinstance(payload, list):
            raise ValueError("rf_payload_must_be_list")
        processing_started = time.monotonic()
        accepted_events = 0
        ts_iso = ha_local_iso()
        ts_float = utc_timestamp()

        alarm_state, alarm_entity = await _snapshot_alarm_context(hass)
        intent = _infer_intent(alarm_state)

        burst_entry = {
            "device": device,
            "ts": ts_iso,
            "payload": payload,
            CTX_ALARM_STATE: alarm_state,
            CTX_ALARM_ENTITY: alarm_entity,
            "intent": intent,
        }
        data["bursts"].append(burst_entry)
        record_rows = getattr(manager.storage, "record_history_rows", None)
        if callable(record_rows):
            record_rows(("rf_bridge", "bursts"))
        try:
            configured_burst_limit = int(
                settings.get("max_stored_bursts", MAX_STORED_BURSTS)
                or MAX_STORED_BURSTS
            )
        except (TypeError, ValueError):
            configured_burst_limit = MAX_STORED_BURSTS
        # Treat persisted settings as untrusted at the ingestion boundary. A
        # manually edited or legacy value must not disable retention or turn a
        # high-rate RF source into unbounded storage growth.
        max_stored_bursts = max(1, min(MAX_STORED_BURSTS, configured_burst_limit))
        if len(data["bursts"]) > max_stored_bursts:
            note = getattr(manager.storage, "record_history_change", None)
            if callable(note):
                note(("rf_bridge", "bursts"), operation="trim",
                     count=len(data["bursts"]) - max_stored_bursts)
            data["bursts"] = data["bursts"][-max_stored_bursts:]
        _emit(EVENT_RF_BURST, burst_entry)

        for frame in payload:
            _emit(
                EVENT_RF_FRAME,
                {
                    "device": device,
                    "ts": ts_iso,
                    "frame": frame,
                    CTX_ALARM_STATE: alarm_state,
                    CTX_ALARM_ENTITY: alarm_entity,
                    "intent": intent,
                },
            )

        payload_codes = [frame.get("v") for frame in payload if frame.get("v")]
        pairing_mgr.ingest_burst(codes=payload_codes, ts=ts_float, device=device, payload_items=payload)
        ownership_by_sensor = {
            sensor_id: _sensor_ownership(sensor)
            for sensor_id, sensor in data["paired_sensors"].items()
        }

        for sensor_id, sensor in data["paired_sensors"].items():
            ownership = ownership_by_sensor[sensor_id]
            pairing_mgr.ensure_model(
                sensor_id,
                ownership=ownership,
                stored_model=sensor.get("model"),
                user_type=sensor.get("type"),
            )
            if rf_runtime is None or not rf_runtime.enabled:
                model_snapshot = pairing_mgr.export_model(sensor_id)
                if model_snapshot and sensor.get("model") != model_snapshot:
                    sensor["model"] = model_snapshot

        for sensor_id, sensor in data["paired_sensors"].items():
            owned_seen = pairing_mgr.owned_payload_codes(sensor_id, payload)
            if not owned_seen:
                continue
            echo = _is_bridge_echo(sensor_id, device, owned_seen, ts_float)
            evaluation = pairing_mgr.evaluate_sensor_payload(
                sensor_id, payload, ts_float, learn=not echo
            )
            if not echo:
                _remember_activation(sensor_id, device, owned_seen, ts_float)
            if not evaluation.matched_owned_codes:
                continue
            if not evaluation.should_emit_sensor_event:
                _persist_sensor_model(sensor_id)
                continue

            effective_type = pairing_mgr.current_sensor_type(sensor_id)
            behavior_snapshot = pairing_mgr.get_behavior_snapshot(sensor_id)
            if effective_type == SENSOR_TYPE_PIR:
                states = [SENSOR_STATE_MOTION]
            else:
                # One state per activation, in burst order: a split open+close
                # burst must report both sides, and an activation that could
                # not be classified reports None (activity) instead of
                # repeating the previous, possibly "closed", state.
                states = []
                for activation_state in evaluation.activation_states or [None]:
                    if not states or states[-1] != activation_state:
                        states.append(activation_state)

            confidence = _event_confidence(sensor, behavior_snapshot, effective_type)
            sensor["confidence"] = confidence
            sensor["last_state"] = states[-1]
            variant = evaluation.representative_variant
            manager.sync_managed_sensor(sensor_id, sensor)

            for state in states:
                event = {
                    "sensor_id": sensor_id,
                    "sensor_name": sensor.get("name") or sensor_id,
                    "sensor_type": effective_type,
                    "state": state,
                    "variant": variant,
                    "confidence": confidence,
                    "ts": ts_iso,
                    "bridges": [device],
                    CTX_ALARM_STATE: alarm_state,
                    CTX_ALARM_ENTITY: alarm_entity,
                    "intent": intent,
                }
                _queue_merged_sensor_event(event, seen_ts=ts_float)
            accepted_events += 1

            # Low battery is reported only while the confirmed battery companion
            # code is actually transmitted, and clears after a run of clean
            # activations (battery replaced) so the next low battery reports.
            battery_code = (
                None if echo else pairing_mgr.low_battery_observed(sensor_id, payload_codes)
            )
            if battery_code is None and sensor.get("battery_reported"):
                if pairing_mgr.low_battery_cleared(sensor_id):
                    sensor["battery_reported"] = False
                    _schedule_runtime_task(
                        manager.bridge.async_clear_integrated_low_battery(sensor_id)
                    )
            if battery_code and not sensor.get("battery_reported"):
                sensor["battery_reported"] = True
                _emit(
                    EVENT_SENSOR_LOW_BATTERY,
                    {
                        "sensor_id": sensor_id,
                        "sensor_name": sensor.get("name") or sensor_id,
                        "sensor_type": effective_type,
                        "battery_code": battery_code,
                        "confidence": 0.75,
                        "first_seen": ts_iso,
                        "suspected": True,
                    },
                )

            _persist_sensor_model(sensor_id)

        persistence.record_ingress(
            len(payload),
            (time.monotonic() - processing_started) * 1000.0,
            accepted=accepted_events,
        )
        persistence.mark_dirty("runtime_observations")

    async def handle_ingest(call: ServiceCall):
        device = call.data.get("device", "unknown")
        payload = _normalize_ingest_payload(call.data.get("payload"))
        await handle_ingest_envelope({"device": str(device), "frames": payload})

    runtime.ingest_handler = handle_ingest_envelope

    async def handle_export_sensors(call: ServiceCall):
        path = _resolve_backup_file(
            call.data.get("filename"),
            default=f"sensors_{_now_ts()}.json",
        )
        payload = {
            "format": IMPORT_EXPORT_FORMAT,
            "version": IMPORT_EXPORT_VERSION,
            "exported_at": ha_local_iso(),
            "paired_sensors": deepcopy(data["paired_sensors"]),
        }
        payload["import_compatibility"] = export_import_compatibility(payload)
        if not payload["import_compatibility"]["fits_file_import_limits"]:
            _LOGGER.warning("RF export exceeds file importer limits or fails schema validation; evidence was not truncated")
        serialized = json.dumps(payload, indent=2)
        await hass.async_add_executor_job(partial(path.write_text, serialized, encoding="utf-8"))

    async def handle_import_sensors(call: ServiceCall):
        filename = call.data.get("filename")
        mode = call.data.get("mode", IMPORT_MODE_MERGE)
        if mode not in {IMPORT_MODE_MERGE, IMPORT_MODE_REPLACE}:
            raise ValueError("invalid_import_mode")
        if not filename:
            raise ValueError("filename is required")
        path = _resolve_backup_file(filename, must_exist=True)
        raw = await hass.async_add_executor_job(_read_backup_text, path)
        incoming = json.loads(raw)
        valid, error, normalized = validate_import_payload(incoming)
        if not valid or normalized is None:
            raise ValueError(error or "invalid_import_data")

        imported_sensors = {
            sensor_id: normalize_sensor_record(sensor_id, sensor)
            for sensor_id, sensor in normalized["paired_sensors"].items()
        }
        released: set[str] = set()
        for sensor_id, sensor in list(imported_sensors.items()):
            removed_ids, id_taken = removed_sensor_matches(data, sensor_id, sensor)
            if mode == IMPORT_MODE_MERGE and (removed_ids or id_taken):
                _LOGGER.warning(
                    "home_alarm: RF import skipped %s because that sensor or ID was removed; "
                    "restore or forget it first",
                    sensor_id,
                )
                imported_sensors.pop(sensor_id)
            elif id_taken:
                raise ValueError("sensor_id_conflict_requires_explicit_resolution")
            else:
                released |= removed_ids
        candidate = {} if mode == IMPORT_MODE_REPLACE else deepcopy(data["paired_sensors"])
        candidate.update(imported_sensors)
        if error := validate_signature_uniqueness(candidate):
            raise ValueError(error)

        canonical_snapshot = deepcopy(manager.storage.data)
        pairing_snapshot = pairing_mgr.snapshot_runtime_models()
        try:
            data["paired_sensors"] = candidate
            release_removed_sensors(data, released)
            if mode == IMPORT_MODE_REPLACE:
                manager.prune_integrated_managed_sensors(set(candidate.keys()))
            restore_imported_sensor_models(pairing_mgr, candidate, imported_sensors)
            _sync_all_managed()
            await _save(True)
        except BaseException:
            rf_runtime = getattr(manager.storage, "_rf_runtime", None)
            if rf_runtime is not None and rf_runtime.metrics["activation_pending"]:
                raise
            restore_configuration_snapshot(manager.storage.data, canonical_snapshot)
            restored_rf = manager.storage.data.get("rf_bridge")
            if isinstance(restored_rf, dict):
                restore_mapping_in_place(data, restored_rf)
            pairing_mgr.restore_runtime_models(pairing_snapshot)
            raise

    async def handle_reset_sensor_learning(call: ServiceCall):
        sensor_id = call.data.get("sensor_id")
        reset_mode = call.data.get("mode", RESET_MODE_LEARNING_ONLY)
        if not isinstance(sensor_id, str) or not sensor_id.strip():
            raise ValueError("sensor_id is required")

        sensor = data["paired_sensors"].get(sensor_id)
        if not isinstance(sensor, dict):
            raise ValueError("unknown_sensor_id")

        keep_user_type = _keep_user_type_for_reset_mode(reset_mode)
        if reset_mode not in (RESET_MODE_LEARNING_ONLY, RESET_MODE_LEARNING_AND_OVERRIDE):
            raise ValueError("invalid_reset_mode")
        if not keep_user_type:
            sensor["type"] = SENSOR_TYPE_UNKNOWN

        ownership = _sensor_ownership(sensor)
        pairing_mgr.ensure_model(
            sensor_id,
            ownership=ownership,
            stored_model=sensor.get("model"),
            user_type=sensor.get("type"),
        )
        if not pairing_mgr.reset_sensor_model(sensor_id, keep_user_type=keep_user_type):
            raise ValueError("sensor_model_not_initialized")

        sensor["last_state"] = None
        sensor["confidence"] = 0.0
        sensor["variants_seen"] = {}
        sensor["battery_reported"] = False

        for merge_key, pending in list(pending_sensor_events.items()):
            if pending.sensor_id != sensor_id:
                continue
            if pending.flush_handle:
                pending.flush_handle()
            pending_sensor_events.pop(merge_key, None)
        merge_debug["pending_merge_count"] = len(pending_sensor_events)
        _persist_sensor_model(sensor_id)
        await _save(True)

    _sync_all_managed()

    protected_config_services = {
        SERVICE_IMPORT_SENSORS,
        SERVICE_RESET_SENSOR_LEARNING,
    }

    def _protect_config_service(service_name, handler):
        async def protected_handler(call: ServiceCall):
            async with storage_config_transaction(manager.storage):
                await async_require_service_config_change_authorized(
                    hass,
                    call,
                    manager.storage,
                    f"service:{DOMAIN}.{service_name}",
                )
                return await rf_controlled(manager.storage)(handler)(call)

        return protected_handler

    def _protect_operational_service(service_name, handler):
        async def protected_handler(call: ServiceCall):
            await async_require_trusted_service_caller(
                hass,
                call,
                f"service:{DOMAIN}.{service_name}",
            )
            return await handler(call)

        return protected_handler

    for service_name, handler in (
        (SERVICE_BOOT, handle_boot),
        (SERVICE_START_PAIRING, handle_start_pairing),
        (SERVICE_INGEST, handle_ingest),
        (SERVICE_EXPORT_SENSORS, handle_export_sensors),
        (SERVICE_IMPORT_SENSORS, handle_import_sensors),
        (SERVICE_RESET_SENSOR_LEARNING, handle_reset_sensor_learning),
    ):
        if not hass.services.has_service(DOMAIN, service_name):
            registered_handler = (
                _protect_config_service(service_name, handler)
                if service_name in protected_config_services
                else _protect_operational_service(service_name, handler)
            )
            hass.services.async_register(
                DOMAIN, service_name, _service_validation_errors(registered_handler)
            )
            runtime.registered_services.add(service_name)


async def async_unload_integrated_runtime(hass: HomeAssistant, runtime) -> None:
    # A door opening received just before a settings change must still reach
    # the alarm. New bursts wait for the next runtime from here on.
    runtime.active = False
    deadline = time.monotonic() + UNLOAD_EVENT_TIMEOUT_SEC
    while True:
        if runtime.flush_pending_events:
            runtime.flush_pending_events()
        remaining = deadline - time.monotonic()
        forwarding = {task for task in runtime.tasks if not task.done()}
        if not forwarding or remaining <= 0:
            break
        await asyncio.wait(forwarding, timeout=remaining)
    if runtime.persistence:
        await runtime.persistence.async_unload()
        runtime.persistence = None
    for unsub in runtime.unsubs:
        try:
            unsub()
        except Exception:  # noqa: BLE001
            _LOGGER.debug("home_alarm: RF Bridge runtime listener teardown failed", exc_info=True)
    runtime.unsubs.clear()

    for pending in runtime.pending_sensor_events.values():
        flush_handle = getattr(pending, "flush_handle", None)
        if flush_handle:
            flush_handle()
    runtime.pending_sensor_events.clear()

    tasks = list(runtime.tasks)
    for task in tasks:
        if not task.done():
            task.cancel()
    if tasks:
        await asyncio.gather(*tasks, return_exceptions=True)
    runtime.tasks.clear()
    rf_runtime = getattr(runtime.manager.storage, "_rf_runtime", None)
    if rf_runtime is not None:
        rf_runtime.managers.discard(runtime.pairing_manager)

    for service_name in list(runtime.registered_services):
        if hass.services.has_service(DOMAIN, service_name):
            hass.services.async_remove(DOMAIN, service_name)
    runtime.registered_services.clear()
    domain_data = hass.data.get(DOMAIN, {})
    domain_data.pop("rf_bridge_start_pairing", None)
    runtime.active = False
