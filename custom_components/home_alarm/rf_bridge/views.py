from __future__ import annotations

import asyncio
import logging
import platform
import hashlib
import json
import uuid
from functools import wraps
from collections import Counter
from copy import deepcopy
from datetime import datetime, timedelta, timezone
from typing import Any

from homeassistant.components.http import HomeAssistantView
from homeassistant.const import __version__ as HA_VERSION
from homeassistant.core import HomeAssistant
from homeassistant.util import dt as dt_util

from ..const import SOS_ZONE, UNASSIGNED_ZONE
from ..config_lock import (
    config_lock_transaction,
    defer_post_commit,
    register_config_lock_view,
    restore_configuration_snapshot,
)
from ..storage_compat import restore_mapping_in_place
from ..runtime_deadline import await_started_operation
from .const import (
    API_PREFIX,
    DOMAIN,
    IMPORT_EXPORT_FORMAT,
    IMPORT_EXPORT_VERSION,
    IMPORT_STRATEGIES,
    MAX_PAIRING_WINDOW_SECONDS,
    MIN_PAIRING_WINDOW_SECONDS,
    PAIRING_PROFILE_AUTO,
    PAIRING_PROFILE_DOOR_CONTACT,
    PAIRING_PROFILE_PIR_MOTION,
    PAIRING_PROFILE_REMOTE_OTHER,
    PAIRING_PROFILES,
    PAIRING_WINDOW_SECONDS,
    SERVICE_RESET_SENSOR_LEARNING,
    SERVICE_START_PAIRING,
    SENSOR_STATE_CLOSED,
    SENSOR_STATE_OPEN,
    SENSOR_TYPE_DOOR,
    SENSOR_TYPE_PIR,
    SENSOR_TYPE_REMOTE,
    SENSOR_TYPE_UNKNOWN,
)
from .guided_pairing import (
    normalize_pairing_profile,
    pairing_result_from_review_payload,
    sensor_type_for_guided_save,
)
from .help_reference import rf_bridge_help_payload
from .pairing_manager import (
    ANOMALY_CLASS_BATTERY_CANDIDATE,
    ANOMALY_CLASS_COMPANION_CANDIDATE,
    ANOMALY_CLASS_STATUS_CANDIDATE,
    ANOMALY_CLASS_TAMPER_CANDIDATE,
    ANOMALY_CLASS_UNKNOWN,
    DISPLAY_KIND_BATTERY_STATUS_COMPANION,
    DISPLAY_KIND_COMPANION_CANDIDATE,
    DISPLAY_KIND_STATUS_COMPANION,
    DISPLAY_KIND_TAMPER_STATUS_COMPANION,
    DISPLAY_KIND_UNKNOWN_COMPANION,
    MIN_BUCKET_ASSIGNMENT_SUPPORT,
    MIN_BUCKET_SUPPORT_MARGIN,
    MIN_SEMANTIC_REST_MARGIN,
    MIN_SEMANTIC_REST_OBSERVATIONS,
    MIN_SEMANTIC_REST_RATIO,
    NON_TRIGGERING_KIND_UNKNOWN_SECONDARY,
    VALID_NON_TRIGGERING_KINDS,
    normalize_non_triggering_kind,
    warning_definitions,
)
from .schema import (
    export_import_compatibility,
    classify_import_sensors,
    edited_trigger_codes,
    find_signature_match,
    normalize_sensor_record,
    release_removed_sensors,
    removed_sensor_matches,
    restore_imported_sensor_models,
    sensor_ownership,
    validate_import_payload,
    validate_sensor_structure,
    validate_signature_uniqueness,
)
from .time_utils import ha_local_iso

_RF_API_GUARD_KEY = "home_alarm_rf_api_registration"
_LOGGER = logging.getLogger(__name__)


_ARM_RELEVANT_STATES = {
    "arming_home",
    "arming_away",
    "armed_home",
    "armed_away",
    "armed_night",
    "armed_vacation",
    "armed_custom_bypass",
    "pending",
    "triggered",
}


def _domain_data(hass: HomeAssistant) -> dict:
    return hass.data.setdefault(DOMAIN, {})


def _get_manager(hass: HomeAssistant):
    return _domain_data(hass).get("rf_bridge_manager")


def _capture_rf_mutation_state(
    hass: HomeAssistant,
    data: dict,
    pairing_mgr,
) -> dict:
    """Capture every mutable RF configuration projection before an update."""

    manager = _get_manager(hass)
    canonical_storage = (
        manager.storage
        if manager and getattr(manager, "storage", None) is not None
        else None
    )
    return {
        "rf_data": deepcopy(data),
        "canonical_storage": canonical_storage,
        "canonical_data": (
            deepcopy(canonical_storage.data) if canonical_storage is not None else None
        ),
        "pairing_models": (
            pairing_mgr.snapshot_runtime_models()
            if pairing_mgr is not None
            and hasattr(pairing_mgr, "snapshot_runtime_models")
            else None
        ),
    }


def _restore_rf_mutation_state(
    hass: HomeAssistant,
    data: dict,
    pairing_mgr,
    snapshot: dict,
) -> None:
    """Restore canonical RF data, managed mirrors, and runtime pairing models.

    Canonical rollback preserves concurrent history and runtime evidence the
    same way Config Lock / panel API failures do.
    """

    canonical_storage = snapshot.get("canonical_storage")
    rf_runtime = getattr(canonical_storage, "_rf_runtime", None)
    if rf_runtime is not None and rf_runtime.metrics["activation_pending"]:
        return
    restore_mapping_in_place(data, snapshot["rf_data"])
    canonical_data = snapshot.get("canonical_data")
    if canonical_storage is not None and canonical_data is not None:
        restore_configuration_snapshot(canonical_storage.data, canonical_data)
        restored_rf = canonical_storage.data.get("rf_bridge")
        if isinstance(restored_rf, dict):
            restore_mapping_in_place(data, restored_rf)
        _domain_data(hass)["data"] = data
    if (
        pairing_mgr is not None
        and hasattr(pairing_mgr, "restore_runtime_models")
        and snapshot.get("pairing_models") is not None
    ):
        pairing_mgr.restore_runtime_models(snapshot["pairing_models"])


class _RFMutationRejected(Exception):
    """Represent a validated mutation that the pairing model cannot apply."""


def _integrated_disabled_response(view: HomeAssistantView):
    return view.json({"error": "integrated_rf_bridge_disabled"}, status_code=409)


def _require_admin_session(view: HomeAssistantView, request):
    try:
        hass_user = request["hass_user"]
    except KeyError:
        return view.json({"error": "Permission denied"}, status_code=403)
    if not getattr(hass_user, "is_admin", False):
        return view.json({"error": "Permission denied"}, status_code=403)
    return None


async def _request_json_object(request) -> dict:
    """Read one JSON request body and require an object at the API boundary."""
    data = await request.json()
    if not isinstance(data, dict):
        raise ValueError("JSON payload must be an object")
    return data


def _runtime_active(hass: HomeAssistant) -> bool:
    manager = _get_manager(hass)
    return bool(manager and manager.integrated_runtime and manager.integrated_runtime.active)


def _rf_signature_fingerprint(codes) -> str:
    normalized = sorted({str(code).strip() for code in (codes or []) if str(code).strip()})
    return hashlib.sha256(json.dumps(normalized, separators=(",", ":")).encode("utf-8")).hexdigest()


def _rf_signature_is_suppressed(data: dict, codes) -> bool:
    fingerprint = _rf_signature_fingerprint(codes)
    return any(
        isinstance(row, dict) and row.get("signature_fingerprint") == fingerprint
        for row in data.setdefault("suppression_tombstones", {}).values()
    )


def _format_mode_label(mode_key: str | None) -> str | None:
    if not mode_key:
        return None
    text = str(mode_key).strip().replace("_", " ")
    if not text:
        return None
    return text[0].upper() + text[1:]


def _build_managed_sensor_context(hass: HomeAssistant, sensor_id: str) -> dict:
    domain_data = hass.data.get(DOMAIN, {})
    storage = domain_data.get("storage")
    data = storage.data if storage else {}
    managed = data.get("sensor_manager", {}).get("sensors", {}).get(sensor_id)
    managed = managed if isinstance(managed, dict) else None
    zones = data.get("zones", {})

    zone_key = UNASSIGNED_ZONE
    zone_name = None
    for candidate_key, zone_data in zones.items():
        if sensor_id in zone_data.get("sensors", []):
            zone_key = candidate_key
            zone_name = zone_data.get("name") or candidate_key
            break

    if zone_key == UNASSIGNED_ZONE:
        zone_label = "Unassigned"
    else:
        zone_label = zone_name or zone_key

    alarm_entity = domain_data.get("alarm_entity")
    alarm_state = getattr(alarm_entity, "_state", None) or data.get("state")
    alarm_mode = getattr(alarm_entity, "_mode", None) or data.get("last_armed")
    mode_label = _format_mode_label(alarm_mode)

    current_mode_sensor_active = None
    current_mode_status = "idle"
    current_mode_status_label = "Alarm is not currently armed."
    current_mode_block_reason = None
    current_mode_block_detail = None

    if alarm_state in _ARM_RELEVANT_STATES and alarm_mode:
        current_mode_status = "active"
        current_mode_status_label = (
            f"Can trigger in {mode_label}."
            if mode_label
            else "Can trigger in the current mode."
        )
        mode_cfg = data.get("modes", {}).get(alarm_mode, {})
        managed_enabled = True if managed is None else managed.get("enabled", True)
        if not managed_enabled:
            current_mode_sensor_active = False
            current_mode_status = "blocked"
            current_mode_block_reason = "sensor_disabled"
            current_mode_block_detail = "Managed sensor record is disabled."
        elif sensor_id in mode_cfg.get("excluded_sensors", []):
            current_mode_sensor_active = False
            current_mode_status = "blocked"
            current_mode_block_reason = "mode_excluded"
            current_mode_block_detail = (
                f"Sensor is explicitly excluded in {mode_label}."
                if mode_label
                else "Sensor is explicitly excluded in the current mode."
            )
        elif zone_key == SOS_ZONE:
            current_mode_sensor_active = False
            current_mode_status = "blocked"
            current_mode_block_reason = "system_zone"
            current_mode_block_detail = (
                "SOS system zone activity is handled separately and never participates "
                "in normal alarm triggering."
            )
        elif mode_cfg.get("zones", {}).get(zone_key, True) is False:
            current_mode_sensor_active = False
            current_mode_status = "blocked"
            current_mode_block_reason = "zone_disabled"
            current_mode_block_detail = (
                f'Zone "{zone_label}" is disabled in {mode_label}.'
                if mode_label
                else f'Zone "{zone_label}" is disabled in the current mode.'
            )
        else:
            current_mode_sensor_active = True

        if current_mode_status == "blocked":
            current_mode_status_label = current_mode_block_detail or "Blocked in the current mode."

    return {
        "managed_exists": managed is not None,
        "managed_enabled": True if managed is None else bool(managed.get("enabled", True)),
        "managed_origin": managed.get("origin") if managed else None,
        "managed_binding_count": len(managed.get("bindings", [])) if managed else 0,
        "managed_zone_key": zone_key,
        "managed_zone_name": zone_name,
        "managed_zone_label": zone_label,
        "current_alarm_state": alarm_state,
        "current_alarm_mode": alarm_mode,
        "current_alarm_mode_label": mode_label,
        "current_mode_sensor_active": current_mode_sensor_active,
        "current_mode_status": current_mode_status,
        "current_mode_status_label": current_mode_status_label,
        "current_mode_block_reason": current_mode_block_reason,
        "current_mode_block_detail": current_mode_block_detail,
    }


def _next_sensor_id(existing: dict[str, dict]) -> str:
    """Return the next sequential sensor id."""

    next_index = 1
    for sensor_id in existing:
        if not sensor_id.startswith("sensor_"):
            continue
        try:
            next_index = max(next_index, int(sensor_id.split("_", 1)[1]) + 1)
        except ValueError:
            continue
    return f"sensor_{next_index}"


def _reserved_sensor_ids(data: dict) -> set[str]:
    """Return IDs held by paired, excluded, or tombstoned RF sensors.

    Lifecycle actions reject an ID present in two collections, so reusing an
    excluded or tombstoned ID would leave a sensor that cannot be deleted.
    """
    reserved: set[str] = set()
    for key in ("paired_sensors", "excluded_sensors", "suppression_tombstones"):
        collection = data.get(key)
        if isinstance(collection, dict):
            reserved.update(str(sensor_id) for sensor_id in collection)
    return reserved


def _pairing_reviews(data: dict[str, Any]) -> list[dict[str, Any]]:
    reviews = data.setdefault("pairing_reviews", [])
    if not isinstance(reviews, list):
        reviews = []
        data["pairing_reviews"] = reviews
    return reviews


def _find_pending_pairing_review(
    data: dict[str, Any],
    review_id: str | None = None,
) -> dict[str, Any] | None:
    pending = [
        item
        for item in _pairing_reviews(data)
        if isinstance(item, dict) and item.get("status") == "pending"
    ]
    if review_id:
        review_id = str(review_id).strip()
        for item in pending:
            if str(item.get("id") or "") == review_id:
                return item
        return None
    pending.sort(key=lambda item: float(item.get("created_ts") or 0), reverse=True)
    return pending[0] if pending else None


def _latest_pending_pairing_review_result(data: dict[str, Any]) -> dict[str, Any] | None:
    review = _find_pending_pairing_review(data)
    if not review:
        return None
    last_result = review.get("last_result")
    if isinstance(last_result, dict):
        payload = deepcopy(last_result)
    else:
        payload = {
            "status": (
                "pending_confirmation"
                if review.get("validation_status") == "passed"
                else "needs_review"
            ),
            "reason": review.get("validation_reason") or "guided_confirm_required",
            "profile": review.get("profile"),
        }
    payload["pending_review_id"] = review.get("id")
    return payload


def _live_code_conflict(
    pairing_mgr: Any,
    sensors: dict,
    codes: Any,
    *,
    ignore_sensor_id: str | None = None,
) -> dict[str, Any] | None:
    """Reject trigger codes another sensor owns, including codes it learned."""

    if pairing_mgr is None:
        return None
    owner, reason = pairing_mgr.detect_ownership_conflict(
        list(codes or []),
        {sensor_id: sensor_ownership(sensor) for sensor_id, sensor in sensors.items()},
        ignore_sensor_id=ignore_sensor_id,
    )
    if not owner:
        return None
    return {
        "error": "rf_code_owned_by_other_sensor",
        "conflicting_sensor_id": owner,
        "reason": reason,
    }


async def _save_pending_pairing_result(
    hass: HomeAssistant,
    result: Any,
    *,
    profile: str,
    save_mode: str,
    name: str | None = None,
) -> tuple[str, dict] | tuple[None, dict]:
    domain = hass.data.get(DOMAIN, {})
    data = domain.get("data")
    store = domain.get("store")
    if not isinstance(data, dict) or store is None:
        return None, {"error": "integrated_rf_bridge_disabled", "status": 409}
    sensors = data.setdefault("paired_sensors", {})
    if not isinstance(sensors, dict):
        return None, {"error": "invalid_sensor_store", "status": 500}
    pairing_mgr = domain.get("pairing_manager")
    manager = _get_manager(hass)
    if pairing_mgr is None:
        return None, {"error": "pairing_manager_unavailable", "status": 409}
    if save_mode not in {"trusted", "unknown", "review"}:
        return None, {"error": "invalid_save_mode", "status": 400}

    sensor_id = _next_sensor_id(_reserved_sensor_ids(data))
    trigger_codes = list(result.trigger_capable_codes or [])
    if save_mode == "review":
        trigger_codes = []
    created = normalize_sensor_record(
        sensor_id,
        {
            "name": str(name or "").strip() or sensor_id,
            "created": ha_local_iso(),
            "type": sensor_type_for_guided_save(profile, result, save_mode),
            "signature": list(result.primary_codes or []),
            "baseline": sorted(set(result.primary_codes or []) | set(result.secondary_codes or [])),
            "confidence": 1.0,
            "last_state": None,
            "variants_seen": {},
            "battery_reported": False,
        },
    )
    if _rf_signature_is_suppressed(data, created.get("signature")):
        return None, {"error": "rf_sensor_suppressed_forget_required", "status": 409}
    if error := validate_sensor_structure(sensor_id, created):
        return None, {"error": error, "status": 400}

    candidate = deepcopy(sensors)
    candidate[sensor_id] = created
    if error := validate_signature_uniqueness(candidate):
        return None, {"error": error, "status": 409}
    # A review can sit pending while another sensor learns or is paired with
    # the same code, so recheck live ownership, not only stored signatures.
    if conflict := _live_code_conflict(
        pairing_mgr,
        sensors,
        [*(result.primary_codes or []), *(result.trigger_capable_codes or [])],
    ):
        return None, {**conflict, "status": 409}

    mutation_snapshot = _capture_rf_mutation_state(hass, data, pairing_mgr)
    try:
        pairing_mgr.ensure_model(
            sensor_id,
            ownership={
                "primary_codes": result.primary_codes,
                "secondary_codes": result.secondary_codes,
                "background_baseline": result.background_codes,
                "trigger_capable_codes": trigger_codes,
            },
            user_type=(
                SENSOR_TYPE_UNKNOWN
                if save_mode in {"unknown", "review"}
                else created.get("type")
            ),
        )
        pairing_mgr.seed_pairing_buckets(
            sensor_id,
            result.pairing_profile.get("seed_bucket_a_codes", []),
            result.pairing_profile.get("seed_bucket_b_codes", []),
        )
        model_snapshot = pairing_mgr.export_model(sensor_id)
        if model_snapshot:
            created["model"] = model_snapshot
        sensors[sensor_id] = created
        if manager:
            manager.sync_managed_sensor(sensor_id, created)
        await store.async_save(data)
    except Exception:
        _restore_rf_mutation_state(hass, data, pairing_mgr, mutation_snapshot)
        raise
    return sensor_id, created


def _fallback_pending_bucket_candidates(state_model: dict) -> list[dict]:
    bucket_support = state_model.get("bucket_support")
    bucket_support = bucket_support if isinstance(bucket_support, dict) else {}
    support_a = bucket_support.get("A")
    support_a = support_a if isinstance(support_a, dict) else {}
    support_b = bucket_support.get("B")
    support_b = support_b if isinstance(support_b, dict) else {}
    bucket_a_codes = set(state_model.get("bucket_a_codes", []))
    bucket_b_codes = set(state_model.get("bucket_b_codes", []))

    candidates = []
    all_codes = set(support_a) | set(support_b) | bucket_a_codes | bucket_b_codes
    for code in sorted(all_codes):
        count_a = int(support_a.get(code, 0) or 0)
        count_b = int(support_b.get(code, 0) or 0)
        member_of = (
            "A"
            if code in bucket_a_codes and code not in bucket_b_codes
            else ("B" if code in bucket_b_codes and code not in bucket_a_codes else None)
        )

        promotable_to = None
        pending_reason = None
        if member_of is None:
            if (
                count_b == 0
                and count_a >= MIN_BUCKET_ASSIGNMENT_SUPPORT
                and count_a >= MIN_BUCKET_SUPPORT_MARGIN
            ):
                promotable_to = "A"
            elif (
                count_a == 0
                and count_b >= MIN_BUCKET_ASSIGNMENT_SUPPORT
                and count_b >= MIN_BUCKET_SUPPORT_MARGIN
            ):
                promotable_to = "B"
            elif count_a and count_b:
                pending_reason = "support_split_across_buckets"
            elif count_a > count_b:
                pending_reason = (
                    "support_below_minimum"
                    if count_a < MIN_BUCKET_ASSIGNMENT_SUPPORT
                    else "needs_clearer_bucket_margin"
                )
            elif count_b > count_a:
                pending_reason = (
                    "support_below_minimum"
                    if count_b < MIN_BUCKET_ASSIGNMENT_SUPPORT
                    else "needs_clearer_bucket_margin"
                )

        candidates.append(
            {
                "code": code,
                "support_a": count_a,
                "support_b": count_b,
                "member_of": member_of,
                "leaning": (
                    "member_a"
                    if member_of == "A"
                    else (
                        "member_b"
                        if member_of == "B"
                        else (
                            "leaning_a"
                            if promotable_to == "A" or count_a > count_b
                            else (
                                "leaning_b"
                                if promotable_to == "B" or count_b > count_a
                                else "unresolved"
                            )
                        )
                    )
                ),
                "promotable_to": promotable_to,
                "pending_reason": pending_reason,
            }
        )
    return candidates


def _fallback_anomaly_summary(model: dict) -> list[dict]:
    def _ordered(values: Any) -> list[str]:
        if not isinstance(values, list):
            return []
        return list(
            dict.fromkeys(
                item.strip()
                for item in values
                if isinstance(item, str) and item.strip()
            )
        )

    def _window_metrics(code: str) -> dict[str, Any]:
        entries = [
            entry
            for entry in (model.get("anomaly_activation_window") or [])
            if isinstance(entry, dict)
        ]
        window_size = len(entries)
        present_count = 0
        trigger_overlap = 0
        owned_overlap = 0
        independent = 0
        timestamps: list[float] = []
        for entry in entries:
            all_codes = set(
                _ordered(
                    entry.get("all_codes_seen")
                    or entry.get("activation_codes")
                    or entry.get("codes")
                    or []
                )
            )
            if code not in all_codes:
                continue
            present_count += 1
            trigger_codes = set(_ordered(entry.get("trigger_capable_codes_seen") or []))
            owned_codes = set(_ordered(entry.get("owned_codes_seen") or []))
            if trigger_codes:
                trigger_overlap += 1
            else:
                independent += 1
            if owned_codes:
                owned_overlap += 1
            ts = entry.get("ts")
            if isinstance(ts, (int, float)):
                timestamps.append(float(ts))

        return {
            "window_size": window_size,
            "window_present_count": present_count,
            "window_presence_ratio": round(present_count / window_size, 3)
            if window_size
            else 0.0,
            "window_trigger_overlap_count": trigger_overlap,
            "window_trigger_overlap_ratio": round(trigger_overlap / present_count, 3)
            if present_count
            else 0.0,
            "window_owned_overlap_count": owned_overlap,
            "window_owned_overlap_ratio": round(owned_overlap / present_count, 3)
            if present_count
            else 0.0,
            "window_independent_count": independent,
            "window_independent_ratio": round(independent / present_count, 3)
            if present_count
            else 0.0,
            "first_seen_in_window_ts": min(timestamps) if timestamps else None,
            "last_seen_in_window_ts": max(timestamps) if timestamps else None,
        }

    state_model = model.get("state_model")
    state_model = state_model if isinstance(state_model, dict) else {}
    state_codes = (
        (
            set(_ordered(state_model.get("bucket_a_codes") or []))
            | set(_ordered(state_model.get("bucket_b_codes") or []))
            | set(_ordered(state_model.get("seed_bucket_a_codes") or []))
            | set(_ordered(state_model.get("seed_bucket_b_codes") or []))
        )
        if state_model.get("kind") == "two_state"
        or bool(state_model.get("bucket_assignment_locked"))
        else set()
    )

    def _auto_classification(item: dict) -> str:
        if item["associated"]:
            return "confirmed_non_triggering"
        if item["owner_conflict"] or item["code"] in set(model.get("trigger_capable_codes") or []):
            return ANOMALY_CLASS_UNKNOWN
        metrics = item
        window_size = int(metrics.get("window_size", 0) or 0)
        present_count = int(metrics.get("window_present_count", 0) or 0)
        presence_ratio = float(metrics.get("window_presence_ratio", 0.0) or 0.0)
        trigger_overlap_ratio = float(metrics.get("window_trigger_overlap_ratio", 0.0) or 0.0)
        independent_ratio = float(metrics.get("window_independent_ratio", 0.0) or 0.0)
        if (
            item.get("kind_guess") == "tamper_suspect"
            and window_size >= 30
            and present_count >= 8
            and presence_ratio >= 0.20
            and trigger_overlap_ratio >= 0.80
            and independent_ratio <= 0.10
            and item["code"] not in state_codes
        ):
            return ANOMALY_CLASS_TAMPER_CANDIDATE
        # No battery guess, matching PairingManager._auto_anomaly_classification.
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

    def _display_kind(item: dict, auto_classification: str) -> str:
        if item["associated"] and item["associated_kind"] in VALID_NON_TRIGGERING_KINDS:
            return item["associated_kind"]
        return {
            ANOMALY_CLASS_BATTERY_CANDIDATE: DISPLAY_KIND_BATTERY_STATUS_COMPANION,
            ANOMALY_CLASS_TAMPER_CANDIDATE: DISPLAY_KIND_TAMPER_STATUS_COMPANION,
            ANOMALY_CLASS_STATUS_CANDIDATE: DISPLAY_KIND_STATUS_COMPANION,
            ANOMALY_CLASS_COMPANION_CANDIDATE: DISPLAY_KIND_COMPANION_CANDIDATE,
        }.get(auto_classification, DISPLAY_KIND_UNKNOWN_COMPANION)

    behavior = model.get("behavior_evidence")
    behavior = behavior if isinstance(behavior, dict) else {}
    anomaly_candidates = model.get("anomaly_candidates")
    anomaly_candidates = anomaly_candidates if isinstance(anomaly_candidates, dict) else {}
    activations_seen = max(1, int(behavior.get("activations_seen", 0) or 0))

    summaries = []
    for code, raw in anomaly_candidates.items():
        if not isinstance(raw, dict):
            continue
        sessions_seen = int(raw.get("sessions_seen", 0) or 0)
        times_seen = int(raw.get("times_seen", 0) or 0)
        association_rate = round(
            int(raw.get("co_occurs_with_primary", 0) or 0) / max(1, sessions_seen),
            3,
        )
        metrics = _window_metrics(str(code))
        summaries.append(
            {
                **metrics,
                "code": code,
                "times_seen": times_seen,
                "sessions_seen": sessions_seen,
                "co_occurs_with_primary": int(raw.get("co_occurs_with_primary", 0) or 0),
                "co_occurs_with_secondary": int(raw.get("co_occurs_with_secondary", 0) or 0),
                "appears_before_primary": int(raw.get("appears_before_primary", 0) or 0),
                "appears_after_primary": int(raw.get("appears_after_primary", 0) or 0),
                "first_seen_ts": raw.get("first_seen_ts"),
                "last_seen_ts": raw.get("last_seen_ts"),
                "last_session_ts": raw.get("last_session_ts"),
                "kind_guess": raw.get("kind_guess", "associated_unknown"),
                "owner_conflict": bool(raw.get("owner_conflict", False)),
                "association_rate": association_rate,
                "promotable": False,
                "primary_ratio": round(times_seen / max(1, activations_seen), 3),
                "associated": bool(raw.get("associated", False)),
                "associated_kind": normalize_non_triggering_kind(
                    raw.get("associated_kind")
                ),
                "dismissed": bool(raw.get("dismissed", False)),
                "dismissed_at_ts": raw.get("dismissed_at_ts"),
                "dismissed_reason": raw.get("dismissed_reason"),
                "dismissed_times_seen": int(raw.get("dismissed_times_seen", 0) or 0),
                "dismissed_sessions_seen": int(
                    raw.get("dismissed_sessions_seen", 0) or 0
                ),
            }
        )

    for item in summaries:
        materially_changed = (
            item["times_seen"] > max(0, item["dismissed_times_seen"])
            or item["sessions_seen"] > max(0, item["dismissed_sessions_seen"])
        )
        if item["associated"]:
            review_state = "associated"
        elif item["dismissed"] and not materially_changed:
            review_state = "dismissed"
        else:
            review_state = "unresolved"

        if item["associated"]:
            suggested_kind = item["associated_kind"]
        else:
            suggested_kind = NON_TRIGGERING_KIND_UNKNOWN_SECONDARY
        auto_classification = _auto_classification(item)
        display_kind = _display_kind(item, auto_classification)
        auto_promotable = auto_classification in {
            ANOMALY_CLASS_COMPANION_CANDIDATE,
            ANOMALY_CLASS_STATUS_CANDIDATE,
            ANOMALY_CLASS_BATTERY_CANDIDATE,
            ANOMALY_CLASS_TAMPER_CANDIDATE,
        }

        item.update(
            {
                "suggested_kind": suggested_kind,
                "display_kind": display_kind,
                "confirmed_kind": item["associated_kind"] if item["associated"] else None,
                "auto_classification": auto_classification,
                "classification_source": (
                    "manual_association"
                    if review_state == "associated"
                    else (
                        "auto_window_evidence"
                        if auto_promotable
                        else "insufficient_window_evidence"
                    )
                ),
                "classification": display_kind,
                "promotable": (
                    review_state == "unresolved"
                    and auto_promotable
                    and not item["owner_conflict"]
                ),
                "review_state": review_state,
                "status": review_state,
                "trigger_capable": False,
                "severity": "warning" if review_state == "unresolved" else "info",
                "effect": "This code does not trigger the alarm.",
                "actions": (
                    ["mark_kind", "unassociate_code"]
                    if review_state == "associated"
                    else (
                        ["undismiss_anomaly"]
                        if review_state == "dismissed"
                        else [
                            "associate_non_triggering",
                            "dismiss_anomaly",
                            "leave_for_learning",
                        ]
                    )
                ),
                "reason": (
                    "This code was explicitly associated with the sensor as a non-triggering secondary signal."
                    if review_state == "associated"
                    else (
                        "This anomaly was dismissed and stays hidden until new evidence appears."
                        if review_state == "dismissed"
                        else (
                            "This code has rolling-window evidence of a possible battery/status companion, but it is not confirmed as battery and cannot trigger."
                            if auto_classification == ANOMALY_CLASS_BATTERY_CANDIDATE
                            else (
                                "This code appears with trusted activity like a possible status or companion code. RF Bridge keeps it out of the trigger path."
                                if auto_classification == ANOMALY_CLASS_STATUS_CANDIDATE
                                else (
                                    "This code appears repeatedly in the accepted activation window as a possible companion, but it is not trusted to trigger."
                                    if auto_classification == ANOMALY_CLASS_COMPANION_CANDIDATE
                                    else "This code appears near known sensor activity, but it does not match the trusted trigger-capable pattern."
                                )
                            )
                        )
                    )
                ),
                "recommended_action": (
                    "Associate as non-triggering code or dismiss if irrelevant."
                    if review_state == "unresolved"
                    else (
                        "Change the associated kind or remove the association."
                        if review_state == "associated"
                        else "Restore the anomaly if it should be reviewed again."
                    )
                ),
            }
        )

    return sorted(
        summaries,
        key=lambda item: (item["sessions_seen"], item["times_seen"]),
        reverse=True,
    )


def _fallback_code_evidence_summary(model: dict) -> list[dict]:
    raw = model.get("code_evidence")
    raw = raw if isinstance(raw, dict) else {}
    summaries = []
    for code, evidence in raw.items():
        if not isinstance(code, str) or not isinstance(evidence, dict):
            continue
        summaries.append(
            {
                "code": code,
                "role": evidence.get("role"),
                "times_seen_total": int(evidence.get("times_seen_total", 0) or 0),
                "times_seen_recent": int(evidence.get("times_seen_recent", 0) or 0),
                "first_seen_ts": evidence.get("first_seen_ts"),
                "last_seen_ts": evidence.get("last_seen_ts"),
                "side_affinity_a": int(evidence.get("side_affinity_a", 0) or 0),
                "side_affinity_b": int(evidence.get("side_affinity_b", 0) or 0),
                "trigger_affinity": int(evidence.get("trigger_affinity", 0) or 0),
                "reliability_ratio": round(
                    float(evidence.get("reliability_ratio", 0.0) or 0.0),
                    3,
                ),
                "confidence_score": round(
                    float(evidence.get("confidence_score", 0.0) or 0.0),
                    3,
                ),
                "promotion_reason": evidence.get("promotion_reason"),
                "demotion_reason": evidence.get("demotion_reason"),
                "last_role_change_ts": evidence.get("last_role_change_ts"),
            }
        )

    return sorted(
        summaries,
        key=lambda item: (
            item.get("times_seen_recent", 0),
            item.get("confidence_score", 0.0),
        ),
        reverse=True,
    )


def _fallback_recognition_summary(model: dict, normalized: dict) -> dict:
    owned_codes = list(dict.fromkeys(
        list(normalized.get("baseline", []))
        or list(normalized.get("signature", []))
    ))
    trigger_capable_codes = model.get("trigger_capable_codes")
    derived_mode = model.get("recognition_mode")
    if derived_mode not in (
        "normal",
        "no_trigger_capable_codes",
    ):
        derived_mode = "normal"
    if not isinstance(trigger_capable_codes, list):
        trigger_capable_codes = []
        derived_mode = "no_trigger_capable_codes"
    trigger_capable_codes = [
        code for code in trigger_capable_codes
        if isinstance(code, str) and code in owned_codes
    ]
    if not trigger_capable_codes:
        derived_mode = "no_trigger_capable_codes"

    associated_only_codes = [
        code for code in owned_codes if code not in set(trigger_capable_codes)
    ]
    suppression_history = model.get("suppression_history")
    if not isinstance(suppression_history, list):
        suppression_history = []
    last_slice_empty_details = model.get("last_slice_empty_details")
    if not isinstance(last_slice_empty_details, dict):
        last_slice_empty_details = {}
    slice_empty_history = model.get("slice_empty_history")
    if not isinstance(slice_empty_history, list):
        slice_empty_history = []
    total_recognition_attempts = int(model.get("total_recognition_attempts", 0) or 0)
    recognized_bursts_seen = int(model.get("recognized_bursts_seen", 0) or 0)
    suppressed_bursts_seen = int(model.get("suppressed_bursts_seen", 0) or 0)
    recognition_success_ratio = round(
        recognized_bursts_seen / max(1, total_recognition_attempts),
        3,
    )
    suppression_ratio = round(
        suppressed_bursts_seen / max(1, total_recognition_attempts),
        3,
    )
    if not trigger_capable_codes:
        recognition_status = "no_trigger_anchor"
        triggerability_status = "blocked_no_trigger_anchor"
    elif total_recognition_attempts <= 0:
        recognition_status = "ready"
        triggerability_status = "can_trigger"
    elif recognized_bursts_seen > 0 and suppression_ratio < 0.3:
        recognition_status = "healthy"
        triggerability_status = "can_trigger"
    elif suppression_ratio >= 0.3:
        recognition_status = "suppressed"
        triggerability_status = "can_trigger"
    else:
        recognition_status = "learning"
        triggerability_status = "can_trigger"
    code_evidence_map = model.get("code_evidence")
    code_evidence_map = code_evidence_map if isinstance(code_evidence_map, dict) else {}
    trigger_authority_summary = [
        {
            "code": code,
            "reason": (
                "trigger_capable_from_stored_model"
                if code in trigger_capable_codes
                else "associated_only_from_stored_model"
            ),
            "role": (
                (
                    code_evidence_map.get(code, {}).get("role")
                    if isinstance(code_evidence_map.get(code), dict)
                    else None
                )
                or (
                    "trigger_capable"
                    if code in trigger_capable_codes
                    else "associated_only"
                )
            ),
            "trigger_capable": code in trigger_capable_codes,
            "times_seen_recent": int(
                (
                    code_evidence_map.get(code, {}).get("times_seen_recent", 0)
                    if isinstance(code_evidence_map.get(code), dict)
                    else 0
                )
                or 0
            ),
            "reliability_ratio": round(
                float(
                    (
                        code_evidence_map.get(code, {}).get("reliability_ratio", 0.0)
                        if isinstance(code_evidence_map.get(code), dict)
                        else 0.0
                    )
                    or 0.0
                ),
                3,
            ),
            "promotion_reason": (
                code_evidence_map.get(code, {}).get("promotion_reason")
                if isinstance(code_evidence_map.get(code), dict)
                else None
            ),
            "demotion_reason": (
                code_evidence_map.get(code, {}).get("demotion_reason")
                if isinstance(code_evidence_map.get(code), dict)
                else None
            ),
            "last_role_change_ts": (
                code_evidence_map.get(code, {}).get("last_role_change_ts")
                if isinstance(code_evidence_map.get(code), dict)
                else None
            ),
        }
        for code in owned_codes
    ]

    return {
        "owned_codes": owned_codes,
        "trigger_capable_codes": trigger_capable_codes,
        "associated_only_codes": associated_only_codes,
        "recognition_mode": derived_mode,
        "recognition_status": recognition_status,
        "triggerability_status": triggerability_status,
        "trigger_capable_count": len(trigger_capable_codes),
        "owned_non_trigger_count": len(associated_only_codes),
        "recognition_gate": {
            "requires_trigger_capable_code": True,
            "has_trigger_capable_codes": bool(trigger_capable_codes),
            "mode": derived_mode,
        },
        "total_recognition_attempts": total_recognition_attempts,
        "recognized_bursts_seen": recognized_bursts_seen,
        "recognition_success_ratio": recognition_success_ratio,
        "suppressed_bursts_seen": suppressed_bursts_seen,
        "suppression_ratio": suppression_ratio,
        "last_suppressed_codes": list(model.get("last_suppressed_codes", [])),
        "last_suppressed_ts": model.get("last_suppressed_ts"),
        "last_suppressed_reason": model.get("last_suppressed_reason"),
        "suppression_details": {
            "reason": model.get("last_suppressed_reason"),
            "owned_codes_seen": list(model.get("last_suppressed_codes", [])),
            "trigger_capable_codes": trigger_capable_codes,
            "best_candidate": model.get("last_suppressed_best_candidate"),
            "best_score": model.get("last_suppressed_best_score"),
        },
        "suppression_history": suppression_history[-5:],
        "slice_empty_after_gate_count": int(
            model.get("slice_empty_after_gate_count", 0) or 0
        ),
        "last_slice_empty_ts": model.get("last_slice_empty_ts"),
        "last_slice_empty_reason": model.get("last_slice_empty_reason"),
        "last_slice_empty_details": dict(last_slice_empty_details),
        "slice_empty_history": slice_empty_history[-3:],
        "last_recognition_decision": None,
        "last_activation_decision": None,
        "trigger_authority_summary": trigger_authority_summary,
    }


def _fallback_state_summary(model: dict) -> dict:
    """Build a read-side state summary from stored model data alone."""

    state_model = model.get("state_model")
    state_model = state_model if isinstance(state_model, dict) else {}
    behavior = model.get("behavior_evidence")
    behavior = behavior if isinstance(behavior, dict) else {}
    long_idle_a = int(behavior.get("long_idle_resolutions_a", 0) or 0)
    long_idle_b = int(behavior.get("long_idle_resolutions_b", 0) or 0)
    transitions = state_model.get("transition_counts")
    transitions = transitions if isinstance(transitions, dict) else {}
    transitions_total = sum(
        int(transitions.get(key, 0) or 0) for key in ("A_to_B", "B_to_A")
    )

    rest_bucket_candidate = None
    if long_idle_a > long_idle_b:
        rest_bucket_candidate = "A"
    elif long_idle_b > long_idle_a:
        rest_bucket_candidate = "B"
    winner = max(long_idle_a, long_idle_b)
    loser = min(long_idle_a, long_idle_b)
    margin = winner - loser

    semantic_mapping = state_model.get("semantic_mapping", {})
    semantic_mapping = semantic_mapping if isinstance(semantic_mapping, dict) else {}
    semantic_mapping_source = state_model.get("semantic_mapping_source")
    if semantic_mapping_source not in ("auto", "manual"):
        semantic_mapping_source = None
    semantic_mapping_locked = bool(state_model.get("semantic_mapping_locked", False))
    if semantic_mapping_locked:
        semantic_mapping_ready = any(
            semantic_mapping.get(bucket) == "closed" for bucket in ("A", "B")
        )
        semantic_mapping_reason = (
            "semantic_mapping_locked"
            if semantic_mapping_ready
            else "semantic_mapping_locked_without_closed_bucket"
        )
    elif state_model.get("kind") != "two_state":
        semantic_mapping_ready = False
        semantic_mapping_reason = "state_buckets_not_stable_enough"
    elif long_idle_a == long_idle_b:
        semantic_mapping_ready = False
        semantic_mapping_reason = (
            "awaiting_long_idle_observations"
            if long_idle_a == 0
            else "rest_bucket_ambiguous"
        )
    elif winner < MIN_SEMANTIC_REST_OBSERVATIONS:
        semantic_mapping_ready = False
        semantic_mapping_reason = "awaiting_long_idle_observations"
    elif margin < MIN_SEMANTIC_REST_MARGIN:
        semantic_mapping_ready = False
        semantic_mapping_reason = "rest_bucket_margin_too_small"
    elif loser > 0 and winner / max(1, loser) < MIN_SEMANTIC_REST_RATIO:
        semantic_mapping_ready = False
        semantic_mapping_reason = "rest_bucket_ratio_too_close"
    else:
        semantic_mapping_ready = True
        semantic_mapping_reason = "long_idle_rest_bucket_dominant"

    pending_reason = None
    if not semantic_mapping_ready:
        pending_reason = semantic_mapping_reason

    effective_type = model.get("effective_type") or model.get("inferred_type")
    if effective_type == SENSOR_TYPE_PIR and state_model.get("kind") in (
        "stateless",
        "unresolved",
    ):
        state_learning_status = "stateless_expected"
    elif semantic_mapping_locked:
        state_learning_status = "semantic_mapping_locked"
    elif semantic_mapping_ready and state_model.get("kind") == "two_state":
        state_learning_status = "two_state_semantic_mapping_ready"
    elif semantic_mapping_reason == "awaiting_long_idle_observations":
        state_learning_status = "two_state_waiting_for_rest_bucket"
    elif semantic_mapping_reason in (
        "rest_bucket_ambiguous",
        "rest_bucket_margin_too_small",
        "rest_bucket_ratio_too_close",
    ):
        state_learning_status = "two_state_rest_bucket_ambiguous"
    else:
        state_learning_status = state_model.get("kind", "unresolved")

    return {
        "state_kind": state_model.get("kind", "unresolved"),
        "bucket_a_codes": list(state_model.get("bucket_a_codes", [])),
        "bucket_b_codes": list(state_model.get("bucket_b_codes", [])),
        "seed_bucket_a_codes": list(state_model.get("seed_bucket_a_codes", [])),
        "seed_bucket_b_codes": list(state_model.get("seed_bucket_b_codes", [])),
        "bucket_support": {
            "A": dict((state_model.get("bucket_support") or {}).get("A", {})),
            "B": dict((state_model.get("bucket_support") or {}).get("B", {})),
        },
        "pending_bucket_candidates": _fallback_pending_bucket_candidates(state_model),
        "bucket_promotion_rules": {
            "min_support": MIN_BUCKET_ASSIGNMENT_SUPPORT,
            "min_margin": MIN_BUCKET_SUPPORT_MARGIN,
        },
        "last_bucket": state_model.get("last_bucket"),
        "last_semantic_state": state_model.get("last_semantic_state"),
        "semantic_mapping": semantic_mapping,
        "semantic_mapping_ready": semantic_mapping_ready,
        "semantic_mapping_decision": {
            "ready": semantic_mapping_ready,
            "rest_bucket": rest_bucket_candidate,
            "reason": semantic_mapping_reason,
            "long_idle_resolutions_a": long_idle_a,
            "long_idle_resolutions_b": long_idle_b,
            "thresholds": {
                "min_observations": MIN_SEMANTIC_REST_OBSERVATIONS,
                "min_margin": MIN_SEMANTIC_REST_MARGIN,
                "min_ratio": MIN_SEMANTIC_REST_RATIO,
            },
            "method": "stored_model_long_idle_projection",
            "locked": semantic_mapping_locked,
            "source": semantic_mapping_source,
        },
        "semantic_mapping_source": semantic_mapping_source,
        "semantic_mapping_locked": semantic_mapping_locked,
        "semantic_mapping_pending": not semantic_mapping_ready,
        "semantic_mapping_pending_reason": pending_reason,
        "bucket_assignment_locked": bool(
            state_model.get("bucket_assignment_locked", False)
        ),
        "state_model_stable": bool(
            state_model.get("bucket_assignment_locked", False)
            or (
                state_model.get("kind") == "two_state"
                and transitions_total >= 3
            )
        ),
        "rest_bucket_candidate": rest_bucket_candidate,
        "long_idle_resolutions_a": long_idle_a,
        "long_idle_resolutions_b": long_idle_b,
        "transition_counts": transitions,
        "transitions_total": transitions_total,
        "state_learning_status": state_learning_status,
        "last_state_learning_decision": None,
    }


def _fallback_inference_summary(model: dict, state_summary: dict) -> dict:
    """Build a read-side inference explanation from stored model data alone."""

    behavior = model.get("behavior_evidence")
    behavior = behavior if isinstance(behavior, dict) else {}
    pattern_counts = model.get("pattern_counts")
    pattern_counts = pattern_counts if isinstance(pattern_counts, dict) else {}
    stable_pattern_count = sum(1 for count in pattern_counts.values() if count >= 2)
    dominant_pattern_share = 0.0
    if pattern_counts:
        dominant_pattern_share = max(pattern_counts.values()) / max(
            1, sum(pattern_counts.values())
        )

    inferred_type = model.get("inferred_type", SENSOR_TYPE_UNKNOWN)
    if inferred_type == "door":
        reason = "stable_two_state_buckets_with_repeated_transitions"
    elif inferred_type == "pir":
        reason = "single_dominant_trigger_pattern_without_persistent_state"
    elif inferred_type == "remote":
        reason = "multiple_stable_action_patterns_without_two_state_behavior"
    else:
        reason = "not_enough_consistent_behavior_evidence_yet"

    return {
        "user_type": model.get("user_type"),
        "inferred_type": inferred_type,
        "effective_type": model.get("effective_type", inferred_type),
        "reason": reason,
        "stable_pattern_count": stable_pattern_count,
        "dominant_pattern_share": round(dominant_pattern_share, 3),
        "state_bucket_a_hits": int(behavior.get("state_bucket_a_hits", 0) or 0),
        "state_bucket_b_hits": int(behavior.get("state_bucket_b_hits", 0) or 0),
        "state_transitions_ab": int(behavior.get("state_transitions_ab", 0) or 0),
        "state_transitions_ba": int(behavior.get("state_transitions_ba", 0) or 0),
        "transitions_total": state_summary.get("transitions_total", 0),
        "pir_like_trigger_count": int(behavior.get("pir_like_trigger_count", 0) or 0),
        "remote_like_action_count": int(
            behavior.get("remote_like_action_count", 0) or 0
        ),
        "door_like_cycle_count": int(behavior.get("door_like_cycle_count", 0) or 0),
    }


def _warning_definition_payload() -> dict[str, dict]:
    """Expose the canonical RF Bridge warning definitions."""

    return warning_definitions()


def _build_sensor_warning_groups(sensor: dict) -> list[dict]:
    """Project one RF Bridge sensor response into explicit warning groups."""

    definitions = _warning_definition_payload()
    warnings: list[dict] = []

    def add_warning(
        warning_id: str,
        *,
        count: int | None = None,
        reason: str | None = None,
        details: dict | None = None,
    ) -> None:
        definition = definitions.get(warning_id)
        if not definition:
            return
        warnings.append(
            {
                **definition,
                "key": warning_id,
                "count": count,
                "reason": reason,
                "details": details or {},
            }
        )

    unresolved_anomalies = sensor.get("unresolved_anomalies", [])
    associated_codes = sensor.get("associated_codes", [])
    dismissed_anomalies = sensor.get("dismissed_anomalies", [])
    manual_review_count = len(associated_codes) + len(dismissed_anomalies)

    user_type = sensor.get("user_type")
    if (
        (user_type and user_type != SENSOR_TYPE_UNKNOWN)
        or sensor.get("semantic_mapping_locked")
        or manual_review_count
    ):
        add_warning(
            "override",
            count=max(1, manual_review_count),
            reason="manual_override_present",
            details={
                "user_type": sensor.get("user_type"),
                "semantic_mapping_locked": bool(sensor.get("semantic_mapping_locked")),
                "manual_review_count": manual_review_count,
            },
        )

    if sensor.get("effective_type") == SENSOR_TYPE_DOOR and sensor.get(
        "semantic_mapping_pending"
    ):
        add_warning(
            "mapping_pending",
            count=len(sensor.get("pending_bucket_candidates", [])) or 1,
            reason=str(sensor.get("semantic_mapping_pending_reason") or "mapping_pending"),
        )

    if sensor.get("current_mode_status") == "blocked":
        add_warning(
            "mode_blocked",
            reason=str(sensor.get("current_mode_block_reason") or "mode_blocked"),
            details={"detail": sensor.get("current_mode_block_detail")},
        )

    suppression_ratio = float(sensor.get("suppression_ratio", 0.0) or 0.0)
    suppressed_bursts_seen = int(sensor.get("suppressed_bursts_seen", 0) or 0)
    if suppressed_bursts_seen >= 3 and suppression_ratio >= 0.3:
        add_warning(
            "suppressed",
            count=suppressed_bursts_seen,
            reason=str(sensor.get("last_suppressed_reason") or "suppressed"),
            details={
                "suppression_ratio": suppression_ratio,
                "last_suppressed_codes": sensor.get("last_suppressed_codes", []),
            },
        )

    needs_review_reasons = []
    if sensor.get("effective_type") == SENSOR_TYPE_UNKNOWN:
        needs_review_reasons.append("unknown_effective_type")
    if sensor.get("state_learning_status") in {
        "unresolved",
        "door_candidate_waiting_for_clean_transitions",
        "two_state_waiting_for_rest_bucket",
        "two_state_rest_bucket_ambiguous",
    }:
        needs_review_reasons.append(str(sensor.get("state_learning_status")))
    if needs_review_reasons:
        add_warning(
            "needs_review",
            count=len(needs_review_reasons),
            reason=",".join(needs_review_reasons),
        )

    if sensor.get("triggerability_status") == "blocked_no_trigger_anchor":
        add_warning(
            "no_trigger_anchor",
            count=max(1, int(sensor.get("owned_non_trigger_count", 0) or 0)),
            reason="blocked_no_trigger_anchor",
        )

    if unresolved_anomalies:
        add_warning(
            "anomaly",
            count=len(unresolved_anomalies),
            reason="unresolved_anomaly_candidates",
        )

    if int(sensor.get("slice_empty_after_gate_count", 0) or 0) > 0:
        add_warning(
            "slice_empty",
            count=int(sensor.get("slice_empty_after_gate_count", 0) or 0),
            reason=str(sensor.get("last_slice_empty_reason") or "slice_empty"),
        )

    if (
        sensor.get("triggerability_status") == "blocked_no_trigger_anchor"
        and len(sensor.get("code_evidence_summary", [])) > 0
    ):
        add_warning(
            "code_evidence",
            count=len(sensor.get("code_evidence_summary", [])),
            reason="code_evidence_below_trigger_threshold",
        )

    return warnings


def _summarize_warning_groups(sensors: list[dict]) -> dict[str, int]:
    """Count how many sensors currently carry each RF Bridge warning group."""

    summary = {warning_id: 0 for warning_id in _warning_definition_payload()}
    for sensor in sensors:
        for warning in sensor.get("warning_groups", []):
            key = warning.get("id") or warning.get("key")
            if key in summary:
                summary[key] += 1
    return summary


def _flatten_anomaly_review_items(sensors: list[dict]) -> list[dict]:
    """Flatten per-sensor anomaly review projections for the diagnostics UI."""

    items: list[dict] = []
    for sensor in sensors:
        review = sensor.get("anomaly_review", {})
        for state_key in ("unresolved", "associated", "dismissed"):
            for item in review.get(state_key, []):
                items.append(
                    {
                        **item,
                        "id": f"{sensor['sensor_id']}:{item.get('code')}",
                        "sensor_id": sensor["sensor_id"],
                        "sensor_name": sensor["name"],
                        "warning_group_keys": list(sensor.get("warning_group_keys", [])),
                    }
                )
    return sorted(
        items,
        key=lambda item: (
            0 if item.get("review_state") == "unresolved" else 1,
            int(item.get("sessions_seen", 0) or 0),
            int(item.get("times_seen", 0) or 0),
        ),
        reverse=True,
    )


def build_sensor_response(
    sensor_id: str,
    sensor: dict,
    *,
    behavior_snapshot: dict | None = None,
    managed_context: dict | None = None,
) -> dict:
    """Build the canonical read-side representation for one stored sensor."""

    normalized = normalize_sensor_record(sensor_id, sensor)
    model = normalized.get("model")
    model = model if isinstance(model, dict) else {}
    recognition = (
        behavior_snapshot.get("recognition")
        if behavior_snapshot
        else _fallback_recognition_summary(model, normalized)
    ) or _fallback_recognition_summary(model, normalized)
    state_summary = (
        behavior_snapshot.get("state_summary")
        if behavior_snapshot
        else _fallback_state_summary(model)
    ) or _fallback_state_summary(model)
    inference = (
        behavior_snapshot.get("inference")
        if behavior_snapshot
        else _fallback_inference_summary(model, state_summary)
    ) or _fallback_inference_summary(model, state_summary)
    anomaly_summary = (
        behavior_snapshot.get("anomaly_candidates")
        if behavior_snapshot
        else _fallback_anomaly_summary(model)
    ) or _fallback_anomaly_summary(model)
    code_evidence_summary = (
        behavior_snapshot.get("code_evidence_summary")
        if behavior_snapshot
        else _fallback_code_evidence_summary(model)
    ) or _fallback_code_evidence_summary(model)
    anomalies = (
        behavior_snapshot.get("best_anomalies")
        if behavior_snapshot
        else [item for item in anomaly_summary if item.get("promotable")]
    ) or []
    unresolved_anomalies = [
        item for item in anomaly_summary if item.get("review_state") == "unresolved"
    ]
    associated_codes = [
        item for item in anomaly_summary if item.get("review_state") == "associated"
    ]
    dismissed_anomalies = [
        item for item in anomaly_summary if item.get("review_state") == "dismissed"
    ]
    activation_debug = (
        behavior_snapshot.get("last_activation_debug")
        if behavior_snapshot
        else {}
    ) or {}
    diagnostic_projection = (
        behavior_snapshot.get("diagnostic_projection")
        if behavior_snapshot
        else {}
    ) or {}
    lifecycle_action = (
        behavior_snapshot.get("last_model_lifecycle_action")
        if behavior_snapshot
        else model.get("last_model_lifecycle_action", {})
    )
    lifecycle_action = lifecycle_action if isinstance(lifecycle_action, dict) else {}
    last_activation_decision = recognition.get("last_activation_decision")
    if not last_activation_decision and behavior_snapshot:
        last_activation_decision = behavior_snapshot.get("last_activation_decision")
    last_state_learning_decision = state_summary.get("last_state_learning_decision")
    if not last_state_learning_decision and behavior_snapshot:
        last_state_learning_decision = behavior_snapshot.get(
            "last_state_learning_decision"
        )

    user_type = inference.get("user_type")
    inferred_type = inference.get("inferred_type", SENSOR_TYPE_UNKNOWN)
    effective_type = inference.get("effective_type") or normalized.get(
        "type", SENSOR_TYPE_UNKNOWN
    )
    if effective_type == SENSOR_TYPE_UNKNOWN:
        effective_type = model.get("effective_type") or inferred_type or SENSOR_TYPE_UNKNOWN
        if effective_type == SENSOR_TYPE_REMOTE:
            # Only a type the user chose makes a sensor a remote.
            effective_type = SENSOR_TYPE_UNKNOWN

    # `type` is retained as a compatibility field for older consumers. It is
    # now defined as the same value as `effective_type`.
    model_summary = {
        "compatibility_type": effective_type,
        "recognition": recognition,
        "state_summary": state_summary,
        "inference": inference,
        "activation_debug": activation_debug,
        "anomaly_summary": anomaly_summary[:10],
        "anomalies": anomalies[:5],
        "code_evidence_summary": code_evidence_summary,
    }
    managed_context = managed_context or {}

    response = {
        "sensor_id": sensor_id,
        "name": normalized.get("name", sensor_id),
        "type": effective_type,
        "effective_type": effective_type,
        "user_type": user_type,
        "inferred_type": inferred_type,
        "signature": normalized.get("signature", []),
        "baseline": normalized.get("baseline", []),
        "trigger_capable_codes": recognition.get("trigger_capable_codes", []),
        "associated_only_codes": recognition.get("associated_only_codes", []),
        "recognition_mode": recognition.get("recognition_mode"),
        "recognition_status": recognition.get(
            "recognition_status",
            diagnostic_projection.get("recognition_status"),
        ),
        "triggerability_status": recognition.get(
            "triggerability_status",
            diagnostic_projection.get("triggerability_status"),
        ),
        "trigger_capable_count": recognition.get("trigger_capable_count", 0),
        "owned_non_trigger_count": recognition.get("owned_non_trigger_count", 0),
        "total_recognition_attempts": recognition.get("total_recognition_attempts", 0),
        "recognized_bursts_seen": recognition.get("recognized_bursts_seen", 0),
        "recognition_success_ratio": recognition.get(
            "recognition_success_ratio", 0.0
        ),
        "suppressed_bursts_seen": recognition.get("suppressed_bursts_seen", 0),
        "suppression_ratio": recognition.get("suppression_ratio", 0.0),
        "last_suppressed_codes": recognition.get("last_suppressed_codes", []),
        "last_suppressed_ts": recognition.get("last_suppressed_ts"),
        "last_suppressed_reason": recognition.get("last_suppressed_reason"),
        "suppression_details": recognition.get("suppression_details", {}),
        "suppression_history": recognition.get("suppression_history", []),
        "slice_empty_after_gate_count": recognition.get(
            "slice_empty_after_gate_count", 0
        ),
        "last_slice_empty_ts": recognition.get("last_slice_empty_ts"),
        "last_slice_empty_reason": recognition.get("last_slice_empty_reason"),
        "last_slice_empty_details": recognition.get("last_slice_empty_details", {}),
        "slice_empty_history": recognition.get("slice_empty_history", []),
        "last_recognition_decision": recognition.get("last_recognition_decision"),
        "last_activation_decision": last_activation_decision,
        "trigger_authority_summary": recognition.get(
            "trigger_authority_summary",
            [],
        ),
        "recognition_gate": recognition.get("recognition_gate", {}),
        "confidence": normalized.get("confidence", 0.0),
        "state_kind": state_summary.get("state_kind"),
        "bucket_a_codes": state_summary.get("bucket_a_codes", []),
        "bucket_b_codes": state_summary.get("bucket_b_codes", []),
        "seed_bucket_a_codes": state_summary.get("seed_bucket_a_codes", []),
        "seed_bucket_b_codes": state_summary.get("seed_bucket_b_codes", []),
        "bucket_support": state_summary.get("bucket_support", {}),
        "bucket_promotion_rules": state_summary.get("bucket_promotion_rules", {}),
        "pending_bucket_candidates": state_summary.get(
            "pending_bucket_candidates",
            [],
        ),
        "semantic_mapping": state_summary.get("semantic_mapping", {}),
        "semantic_mapping_source": state_summary.get("semantic_mapping_source"),
        "semantic_mapping_decision": state_summary.get("semantic_mapping_decision"),
        "state_learning_status": state_summary.get("state_learning_status"),
        "last_state_learning_decision": last_state_learning_decision,
        "semantic_mapping_ready": state_summary.get("semantic_mapping_ready"),
        "semantic_mapping_locked": state_summary.get("semantic_mapping_locked"),
        "semantic_mapping_pending": state_summary.get("semantic_mapping_pending"),
        "semantic_mapping_pending_reason": state_summary.get(
            "semantic_mapping_pending_reason"
        ),
        "state_model_stable": state_summary.get("state_model_stable"),
        "rest_bucket_candidate": state_summary.get("rest_bucket_candidate"),
        "long_idle_resolutions_a": state_summary.get("long_idle_resolutions_a", 0),
        "long_idle_resolutions_b": state_summary.get("long_idle_resolutions_b", 0),
        "transition_counts": state_summary.get("transition_counts", {}),
        "last_state": normalized.get("last_state") or state_summary.get("last_semantic_state"),
        "transitions_total": state_summary.get("transitions_total", 0),
        "activation_debug": activation_debug,
        "diagnostic_projection": diagnostic_projection,
        "last_ownership_decision": (
            behavior_snapshot.get("last_ownership_decision")
            if behavior_snapshot
            else None
        ),
        "last_model_lifecycle_action": lifecycle_action,
        "code_evidence_summary": code_evidence_summary,
        "anomaly_summary": anomaly_summary[:10],
        "anomalies": anomalies[:5],
        "unresolved_anomalies": unresolved_anomalies[:10],
        "associated_codes": associated_codes[:10],
        "dismissed_anomalies": dismissed_anomalies[:10],
        "anomaly_review": {
            "unresolved": unresolved_anomalies[:10],
            "associated": associated_codes[:10],
            "dismissed": dismissed_anomalies[:10],
        },
        "created": normalized.get("created"),
        "battery_reported": normalized.get("battery_reported", False),
        "managed_exists": managed_context.get("managed_exists", False),
        "managed_enabled": managed_context.get("managed_enabled", True),
        "managed_origin": managed_context.get("managed_origin"),
        "managed_binding_count": managed_context.get("managed_binding_count", 0),
        "managed_zone_key": managed_context.get("managed_zone_key"),
        "managed_zone_name": managed_context.get("managed_zone_name"),
        "managed_zone_label": managed_context.get("managed_zone_label"),
        "current_alarm_state": managed_context.get("current_alarm_state"),
        "current_alarm_mode": managed_context.get("current_alarm_mode"),
        "current_alarm_mode_label": managed_context.get("current_alarm_mode_label"),
        "current_mode_sensor_active": managed_context.get("current_mode_sensor_active"),
        "current_mode_status": managed_context.get("current_mode_status"),
        "current_mode_status_label": managed_context.get("current_mode_status_label"),
        "current_mode_block_reason": managed_context.get("current_mode_block_reason"),
        "current_mode_block_detail": managed_context.get("current_mode_block_detail"),
        "model_summary": model_summary,
    }
    response["warning_groups"] = _build_sensor_warning_groups(response)
    response["warning_group_keys"] = [
        warning.get("id") or warning.get("key")
        for warning in response["warning_groups"]
        if isinstance(warning, dict)
    ]
    return response


class RFBridgeSensorsView(HomeAssistantView):
    """Return all paired sensors."""

    url = f"{API_PREFIX}/sensors"
    name = "api:home_alarm:rf_bridge:sensors"
    requires_auth = True

    def __init__(self, hass: HomeAssistant):
        self.hass = hass

    async def get(self, request):
        if admin_err := _require_admin_session(self, request):
            return admin_err
        data = self.hass.data[DOMAIN]["data"]
        pairing_mgr = self.hass.data.get(DOMAIN, {}).get("pairing_manager")
        sensors = []

        for sensor_id, sensor in data["paired_sensors"].items():
            behavior_snapshot = (
                pairing_mgr.get_behavior_snapshot(sensor_id)
                if pairing_mgr
                else None
            )
            managed_context = _build_managed_sensor_context(self.hass, sensor_id)
            sensors.append(
                build_sensor_response(
                    sensor_id,
                    sensor,
                    behavior_snapshot=behavior_snapshot,
                    managed_context=managed_context,
                )
            )

        return self.json({
            "version": 1,
            "sensors": sensors,
            "excluded_sensors": [
                {"sensor_id": sensor_id, **deepcopy(sensor)}
                for sensor_id, sensor in data.setdefault("excluded_sensors", {}).items()
                if isinstance(sensor, dict)
            ],
            "suppression_tombstones": [
                {"sensor_id": sensor_id, **deepcopy(sensor)}
                for sensor_id, sensor in data.setdefault("suppression_tombstones", {}).items()
                if isinstance(sensor, dict)
            ],
        })


class RFBridgeSensorExportView(HomeAssistantView):
    """Export paired sensors."""

    url = f"{API_PREFIX}/sensors/export"
    name = "api:home_alarm:rf_bridge:sensors:export"
    requires_auth = True

    def __init__(self, hass: HomeAssistant):
        self.hass = hass

    async def get(self, request):
        if admin_err := _require_admin_session(self, request):
            return admin_err
        data = self.hass.data[DOMAIN]["data"]
        export_sensors = {
            sensor_id: normalize_sensor_record(sensor_id, sensor)
            for sensor_id, sensor in data["paired_sensors"].items()
        }
        payload = {
                "format": IMPORT_EXPORT_FORMAT,
                "version": IMPORT_EXPORT_VERSION,
                "exported_at": ha_local_iso(),
                "paired_sensors": deepcopy(export_sensors),
            }
        payload["import_compatibility"] = export_import_compatibility(
            payload, getattr(request, "_client_max_size", None))
        return self.json(payload)


class RFBridgeSensorImportValidateView(HomeAssistantView):
    """Validate a sensor import file without applying it."""

    url = f"{API_PREFIX}/sensors/import/validate"
    name = "api:home_alarm:rf_bridge:sensors:import:validate"
    requires_auth = True

    def __init__(self, hass: HomeAssistant):
        self.hass = hass

    async def post(self, request):
        if admin_err := _require_admin_session(self, request):
            return admin_err
        try:
            payload = await _request_json_object(request)
        except Exception:
            return self.json({"valid": False, "error": "invalid_json"}, status_code=400)

        valid, error, normalized = validate_import_payload(payload)
        if not valid or normalized is None:
            return self.json({"valid": False, "error": error}, status_code=400)

        existing = self.hass.data[DOMAIN]["data"]["paired_sensors"]
        summary, details = classify_import_sensors(
            normalized["paired_sensors"],
            existing,
            self.hass.data[DOMAIN]["data"],
        )
        id_conflicts = sorted(
            sensor_id
            for sensor_id, sensor in normalized["paired_sensors"].items()
            if sensor_id in existing
            or removed_sensor_matches(self.hass.data[DOMAIN]["data"], sensor_id, sensor)[1]
        )

        return self.json(
            {
                "valid": True,
                "summary": summary,
                "details": details,
                "id_conflicts": id_conflicts,
            }
        )


class RFBridgeSensorImportApplyView(HomeAssistantView):
    """Apply a validated sensor import."""

    url = f"{API_PREFIX}/sensors/import/apply"
    name = "api:home_alarm:rf_bridge:sensors:import:apply"
    requires_auth = True

    def __init__(self, hass: HomeAssistant):
        self.hass = hass

    async def post(self, request):
        if admin_err := _require_admin_session(self, request):
            return admin_err

        try:
            payload = await _request_json_object(request)
        except Exception:
            return self.json({"error": "invalid_json"}, status_code=400)

        strategy = payload.get("strategy")
        data_in = payload.get("data")
        if strategy not in IMPORT_STRATEGIES:
            return self.json({"error": "invalid_strategy"}, status_code=400)

        valid, error, normalized = validate_import_payload(data_in)
        if not valid or normalized is None:
            return self.json({"error": error or "invalid_import_data"}, status_code=400)

        domain = self.hass.data[DOMAIN]
        manager = _get_manager(self.hass)
        data = domain["data"]
        store = domain["store"]
        existing = data["paired_sensors"]
        pairing_mgr = domain.get("pairing_manager")
        incoming = {
            sensor_id: normalize_sensor_record(sensor_id, sensor)
            for sensor_id, sensor in normalized["paired_sensors"].items()
        }

        applied = {"added": [], "replaced": [], "skipped": []}

        if strategy == "full_replace":
            candidate = {
                sensor_id: normalize_sensor_record(sensor_id, sensor)
                for sensor_id, sensor in incoming.items()
            }
            if error := validate_signature_uniqueness(candidate):
                return self.json({"error": error}, status_code=400)
            released: set[str] = set()
            for sensor_id, sensor in candidate.items():
                removed_ids, id_taken = removed_sensor_matches(data, sensor_id, sensor)
                if id_taken:
                    return self.json(
                        {
                            "error": "sensor_id_conflict_requires_explicit_resolution",
                            "sensor_id": sensor_id,
                        },
                        status_code=409,
                    )
                released |= removed_ids

            mutation_snapshot = _capture_rf_mutation_state(self.hass, data, pairing_mgr)
            try:
                data["paired_sensors"] = candidate
                release_removed_sensors(data, released)
                if manager:
                    manager.prune_integrated_managed_sensors(set(candidate.keys()))
                if pairing_mgr is not None:
                    restore_imported_sensor_models(pairing_mgr, candidate, candidate)
                if manager:
                    for sensor_id, sensor in candidate.items():
                        manager.sync_managed_sensor(sensor_id, sensor)
                await store.async_save(data)
            except BaseException:
                _restore_rf_mutation_state(self.hass, data, pairing_mgr, mutation_snapshot)
                raise
            applied["added"] = list(candidate)
            return self.json({"status": "ok", "applied": applied})

        candidate = deepcopy(existing)
        released = set()
        for incoming_id, incoming_sensor in incoming.items():
            match_id, exact = find_signature_match(
                incoming_sensor.get("signature", []),
                candidate,
            )

            if exact:
                applied["skipped"].append(incoming_id)
                continue

            removed_ids, id_taken = removed_sensor_matches(data, incoming_id, incoming_sensor)
            if strategy == "add_safe" and (match_id or removed_ids or id_taken):
                applied["skipped"].append(incoming_id)
                continue

            target_id = incoming_id
            if match_id and strategy == "replace_conflicts":
                if incoming_id in candidate and incoming_id != match_id:
                    return self.json(
                        {
                            "error": "sensor_id_conflict_requires_explicit_resolution",
                            "sensor_id": incoming_id,
                            "conflicting_sensor_id": match_id,
                        },
                        status_code=409,
                    )
                target_id = match_id
                applied["replaced"].append(target_id)
            else:
                if target_id in candidate or id_taken:
                    if strategy == "add_safe":
                        applied["skipped"].append(incoming_id)
                        continue
                    return self.json(
                        {
                            "error": "sensor_id_conflict_requires_explicit_resolution",
                            "sensor_id": incoming_id,
                        },
                        status_code=409,
                    )
                applied["added"].append(target_id)

            released |= removed_ids
            candidate[target_id] = normalize_sensor_record(target_id, incoming_sensor)

        if error := validate_signature_uniqueness(candidate):
            return self.json({"error": error}, status_code=400)

        mutation_snapshot = _capture_rf_mutation_state(self.hass, data, pairing_mgr)
        try:
            data["paired_sensors"] = candidate
            release_removed_sensors(data, released)
            if pairing_mgr is not None:
                restore_imported_sensor_models(
                    pairing_mgr, candidate, [*applied["added"], *applied["replaced"]],
                )
            if manager:
                for sensor_id, sensor in candidate.items():
                    manager.sync_managed_sensor(sensor_id, sensor)
            await store.async_save(data)
        except BaseException:
            _restore_rf_mutation_state(self.hass, data, pairing_mgr, mutation_snapshot)
            raise
        return self.json({"status": "ok", "applied": applied})


class RFBridgeSensorUpdateView(HomeAssistantView):
    """Update a sensor or create a new manual sensor."""

    url = f"{API_PREFIX}/sensors/update"
    name = "api:home_alarm:rf_bridge:sensors:update"
    requires_auth = True

    def __init__(self, hass: HomeAssistant):
        self.hass = hass

    async def post(self, request):
        if admin_err := _require_admin_session(self, request):
            return admin_err

        try:
            payload = await _request_json_object(request)
        except Exception:
            return self.json({"error": "invalid_json"}, status_code=400)
        sensor_id = payload.get("sensor_id")
        if "create" in payload and not isinstance(payload.get("create"), bool):
            return self.json({"error": "create_must_be_boolean"}, status_code=400)
        create = payload.get("create", False)

        data = self.hass.data[DOMAIN]["data"]
        store = self.hass.data[DOMAIN]["store"]
        sensors = data["paired_sensors"]
        pairing_mgr = self.hass.data.get(DOMAIN, {}).get("pairing_manager")
        manager = _get_manager(self.hass)

        if create:
            reserved_ids = _reserved_sensor_ids(data)
            sensor_id = str(sensor_id).strip() if sensor_id else _next_sensor_id(reserved_ids)
            if sensor_id in reserved_ids:
                return self.json({"error": "sensor_id already exists"}, status_code=409)

            created = {
                "name": str(payload.get("name", "")).strip() or sensor_id,
                "created": ha_local_iso(),
                "type": payload.get("type", SENSOR_TYPE_UNKNOWN),
                "signature": payload.get("signature", []),
                "baseline": list(payload.get("signature", [])),
            }
            if error := validate_sensor_structure(sensor_id, created):
                return self.json({"error": error}, status_code=400)

            candidate = deepcopy(sensors)
            candidate[sensor_id] = normalize_sensor_record(sensor_id, created)
            if error := validate_signature_uniqueness(candidate):
                return self.json({"error": error}, status_code=400)
            if conflict := _live_code_conflict(
                pairing_mgr, sensors, candidate[sensor_id].get("signature", [])
            ):
                return self.json(conflict, status_code=409)

            mutation_snapshot = _capture_rf_mutation_state(
                self.hass, data, pairing_mgr
            )
            try:
                sensors[sensor_id] = candidate[sensor_id]
                if pairing_mgr:
                    pairing_mgr.ensure_model(
                        sensor_id,
                        ownership={
                            "primary_codes": sensors[sensor_id].get("signature", []),
                            "baseline": sensors[sensor_id].get(
                                "baseline",
                                sensors[sensor_id].get("signature", []),
                            ),
                            # The administrator entered these codes explicitly. With
                            # no trigger-capable code every burst is suppressed and
                            # learning never runs, so the sensor could never trigger.
                            "trigger_capable_codes": sensors[sensor_id].get("signature", []),
                            "background_baseline": [],
                        },
                        user_type=sensors[sensor_id].get("type"),
                    )
                    model_snapshot = pairing_mgr.export_model(sensor_id)
                    if model_snapshot:
                        sensors[sensor_id]["model"] = model_snapshot
                if manager:
                    manager.sync_managed_sensor(sensor_id, sensors[sensor_id])
                await store.async_save(data)
            except Exception:
                _restore_rf_mutation_state(
                    self.hass, data, pairing_mgr, mutation_snapshot
                )
                raise
            return self.json(
                {"status": "created", "sensor_id": sensor_id, "changed": True}
            )

        if not sensor_id:
            return self.json({"error": "sensor_id required"}, status_code=400)

        sensor = sensors.get(sensor_id)
        if not sensor:
            return self.json({"error": "sensor not found"}, status_code=404)

        semantic_mapping_action = payload.get("semantic_mapping_action")
        semantic_mapping_payload = payload.get("semantic_mapping")
        normalized_semantic_mapping = None
        if semantic_mapping_action is not None:
            if semantic_mapping_action not in ("set", "swap", "auto", "now"):
                return self.json({"error": "invalid_semantic_mapping_action"}, status_code=400)
            if not pairing_mgr:
                return self.json({"error": "pairing_manager_unavailable"}, status_code=409)
            if semantic_mapping_action == "now":
                # The user says how the door is right now, which gives the
                # side heard last its meaning.
                if payload.get("door_state") not in (SENSOR_STATE_OPEN, SENSOR_STATE_CLOSED):
                    return self.json({"error": "invalid_door_state"}, status_code=400)
                if pairing_mgr.last_door_side(sensor_id, data.get("bursts") or []) is None:
                    return self.json({"error": "door_side_unknown"}, status_code=409)
            if semantic_mapping_action == "set":
                if not isinstance(semantic_mapping_payload, dict):
                    return self.json({"error": "semantic_mapping_required"}, status_code=400)
                normalized_semantic_mapping = {
                    "A": semantic_mapping_payload.get("A"),
                    "B": semantic_mapping_payload.get("B"),
                }
                if set(normalized_semantic_mapping.values()) != {
                    SENSOR_STATE_OPEN,
                    SENSOR_STATE_CLOSED,
                }:
                    return self.json({"error": "invalid_semantic_mapping"}, status_code=400)

        updated = deepcopy(sensor)
        if "name" in payload:
            updated["name"] = str(payload["name"]).strip()

        if "type" in payload:
            updated["type"] = payload["type"]

        if "signature" in payload:
            updated["signature"] = payload["signature"]
            # Keep the baseline aligned when operators explicitly rewrite the
            # signature so post-pairing learning starts from a consistent base.
            updated["baseline"] = list(payload["signature"])

        if error := validate_sensor_structure(sensor_id, updated):
            return self.json({"error": error}, status_code=400)

        candidate = deepcopy(sensors)
        candidate[sensor_id] = normalize_sensor_record(sensor_id, updated)
        if error := validate_signature_uniqueness(candidate):
            return self.json({"error": error}, status_code=400)
        if "signature" in payload and (
            conflict := _live_code_conflict(
                pairing_mgr,
                sensors,
                candidate[sensor_id].get("signature", []),
                ignore_sensor_id=sensor_id,
            )
        ):
            return self.json(conflict, status_code=409)

        normalized_current = normalize_sensor_record(sensor_id, sensor)
        added_codes: list[str] = []
        signature = candidate[sensor_id]["signature"]
        if set(signature) != set(normalized_current["signature"]):
            trigger_codes = edited_trigger_codes(normalized_current, signature)
            if not trigger_codes:
                return self.json({"error": "rf_no_trigger_code"}, status_code=400)
            added_codes = [
                code for code in signature if code not in normalized_current["signature"]
            ]
            # Without any code in common the learned model describes other
            # hardware. The rest applies when no runtime model is loaded.
            model = (
                candidate[sensor_id].get("model") or {}
                if len(added_codes) < len(signature)
                else {}
            )
            candidate[sensor_id]["model"] = {
                **model,
                "primary_codes": list(signature),
                "secondary_codes": [],
                "trigger_capable_codes": trigger_codes,
            }
        record_changed = candidate[sensor_id] != normalized_current
        if not record_changed and semantic_mapping_action is None:
            return self.json({"status": "ok", "changed": False})

        model_sync_required = semantic_mapping_action is not None or any(
            candidate[sensor_id].get(key) != normalized_current.get(key)
            for key in ("type", "signature", "baseline")
        )
        mutation_snapshot = _capture_rf_mutation_state(
            self.hass, data, pairing_mgr
        )
        try:
            sensors[sensor_id] = candidate[sensor_id]
            if pairing_mgr and model_sync_required:
                pairing_mgr.ensure_model(
                    sensor_id,
                    ownership={
                        "primary_codes": sensors[sensor_id].get("signature", []),
                        "baseline": sensors[sensor_id].get(
                            "baseline",
                            sensors[sensor_id].get("signature", []),
                        ),
                        "trigger_capable_codes": (
                            sensors[sensor_id].get("model", {}) or {}
                        ).get("trigger_capable_codes", []),
                        "background_baseline": (
                            sensors[sensor_id].get("model", {}) or {}
                        ).get("background_baseline", []),
                    },
                    user_type=sensors[sensor_id].get("type"),
                )
                pairing_mgr.allow_codes_to_trigger(sensor_id, added_codes)
                if semantic_mapping_action == "set" and not pairing_mgr.set_semantic_state_mapping(
                    sensor_id,
                    normalized_semantic_mapping or {},
                ):
                    raise _RFMutationRejected("semantic_mapping_not_applicable")
                if semantic_mapping_action == "now" and not pairing_mgr.set_door_state_now(
                    sensor_id, payload["door_state"], data.get("bursts") or []
                ):
                    raise _RFMutationRejected("semantic_mapping_not_applicable")
                if semantic_mapping_action == "swap" and not pairing_mgr.swap_semantic_state_mapping(
                    sensor_id
                ):
                    raise _RFMutationRejected("semantic_mapping_not_applicable")
                if semantic_mapping_action == "auto" and not pairing_mgr.clear_semantic_state_mapping(
                    sensor_id
                ):
                    raise _RFMutationRejected("semantic_mapping_not_applicable")
                model_snapshot = pairing_mgr.export_model(sensor_id)
                if model_snapshot:
                    sensors[sensor_id]["model"] = model_snapshot
            if manager:
                manager.sync_managed_sensor(sensor_id, sensors[sensor_id])
            await store.async_save(data)
        except _RFMutationRejected as err:
            _restore_rf_mutation_state(
                self.hass, data, pairing_mgr, mutation_snapshot
            )
            return self.json({"error": str(err)}, status_code=400)
        except Exception:
            _restore_rf_mutation_state(
                self.hass, data, pairing_mgr, mutation_snapshot
            )
            raise
        return self.json(
            {
                "status": "ok",
                "changed": True,
                "model_synchronized": model_sync_required,
            }
        )


class RFBridgeSensorDeleteView(HomeAssistantView):
    """Preview and apply RF Bridge-owned sensor lifecycle operations."""

    config_lock_exempt_actions = frozenset({"preview"})
    specialized_audit_owned = True

    url = f"{API_PREFIX}/sensors/delete"
    name = "api:home_alarm:rf_bridge:sensors:delete"
    requires_auth = True

    def __init__(self, hass: HomeAssistant):
        self.hass = hass

    async def post(self, request):
        if admin_err := _require_admin_session(self, request):
            return admin_err

        try:
            payload = await _request_json_object(request)
        except Exception:
            return self.json({"error": "invalid_json"}, status_code=400)
        sensor_id = str(payload.get("sensor_id") or "").strip()
        action = str(payload.get("action") or "exclude").strip()

        data = self.hass.data[DOMAIN]["data"]
        store = self.hass.data[DOMAIN]["store"]
        paired = data.setdefault("paired_sensors", {})
        excluded = data.setdefault("excluded_sensors", {})
        tombstones = data.setdefault("suppression_tombstones", {})
        lifecycle_sources = {
            "exclude": paired,
            "restore": excluded,
            "purge": excluded,
            "forget": tombstones,
        }

        if action == "preview":
            lifecycle_action = str(payload.get("lifecycle_action") or "exclude").strip()
            source = lifecycle_sources.get(lifecycle_action)
            if source is None or sensor_id not in source:
                return self.json({"error": "rf_lifecycle_resource_not_found"}, status_code=404)
            row = source[sensor_id]
            if any(sensor_id in collection for collection in (paired, excluded, tombstones) if collection is not source):
                return self.json({"error": "rf_lifecycle_duplicate_id"}, status_code=409)
            signature = _rf_signature_fingerprint(row.get("signature")) if isinstance(row, dict) else ""
            for collection in (paired, excluded):
                for other_id, other in collection.items():
                    if collection is source and str(other_id) == sensor_id:
                        continue
                    if signature and isinstance(other, dict) and _rf_signature_fingerprint(other.get("signature")) == signature:
                        return self.json({"error": "rf_lifecycle_signature_conflict"}, status_code=409)
            if lifecycle_action == "restore" and _rf_signature_is_suppressed(data, row.get("signature")):
                return self.json({"error": "rf_sensor_suppressed_forget_required"}, status_code=409)
            fingerprint = hashlib.sha256(json.dumps(
                {"action": lifecycle_action, "id": sensor_id, "row": row},
                sort_keys=True, default=str,
            ).encode("utf-8")).hexdigest()
            token = uuid.uuid4().hex
            cache = self.hass.data[DOMAIN].setdefault("rf_lifecycle_previews", {})
            now = datetime.now(timezone.utc)
            for old_token, old_preview in list(cache.items()):
                expires = dt_util.parse_datetime(str((old_preview or {}).get("expires_at") or "")) if isinstance(old_preview, dict) else None
                if not expires or expires <= now:
                    cache.pop(old_token, None)
            while len(cache) >= 256:
                cache.pop(next(iter(cache)), None)
            cache[token] = {
                "expires_at": (datetime.now(timezone.utc) + timedelta(minutes=5)).isoformat(),
                "action": lifecycle_action, "id": sensor_id, "fingerprint": fingerprint,
                "actor_id": str(getattr(request.get("hass_user"), "id", "") or ""),
            }
            return self.json({
                "status": "preview", "preview_token": token, "expires_in": 300,
                "operation": lifecycle_action,
                "sensor": {"sensor_id": sensor_id, "name": row.get("name"), "type": row.get("type")},
                "derived_reconciliation": ["managed_sensor", "binary_sensor_binding"],
                "runtime_revocations": ["trigger_authority", "pairing_model"],
                "history_preserved": True,
            })

        source = lifecycle_sources.get(action)
        if source is None or sensor_id not in source:
            return self.json({"error": "rf_lifecycle_resource_not_found"}, status_code=404)
        token = str(payload.get("preview_token") or "")
        preview_cache = self.hass.data[DOMAIN].setdefault("rf_lifecycle_previews", {})
        preview = preview_cache.get(token)
        expires = dt_util.parse_datetime(str((preview or {}).get("expires_at") or ""))
        if (
            not isinstance(preview, dict) or not expires or expires <= datetime.now(timezone.utc)
            or preview.get("action") != action or preview.get("id") != sensor_id
            or str(preview.get("actor_id") or "") != str(getattr(request.get("hass_user"), "id", "") or "")
        ):
            return self.json({"error": "rf_lifecycle_preview_stale"}, status_code=409)
        current = hashlib.sha256(json.dumps(
            {"action": action, "id": sensor_id, "row": source[sensor_id]},
            sort_keys=True, default=str,
        ).encode("utf-8")).hexdigest()
        if current != preview.get("fingerprint"):
            return self.json({"error": "rf_lifecycle_preview_stale"}, status_code=409)

        manager = _get_manager(self.hass)
        canonical_storage = manager.storage if manager and getattr(manager, "storage", None) else None
        original = deepcopy(data)
        original_storage = deepcopy(canonical_storage.data) if canonical_storage else None
        audit_before = deepcopy(source.get(sensor_id))

        async def _apply_mutation():
            if action == "exclude":
                row = deepcopy(paired[sensor_id])
                row["enabled"] = False
                row["excluded_at"] = datetime.now(timezone.utc).isoformat()
                excluded[sensor_id] = row
                if manager:
                    manager.delete_integrated_sensor(sensor_id)
                else:
                    paired.pop(sensor_id, None)
            elif action == "restore":
                row = deepcopy(excluded.pop(sensor_id))
                row["enabled"] = False
                row.pop("excluded_at", None)
                paired[sensor_id] = row
                if manager:
                    manager.sync_managed_sensor(sensor_id, row)
                    managed = manager.storage.data.get("sensor_manager", {}).get("sensors", {}).get(sensor_id)
                    if isinstance(managed, dict):
                        managed["enabled"] = False
                pairing_mgr = self.hass.data.get(DOMAIN, {}).get("pairing_manager")
                if pairing_mgr:
                    pairing_mgr.ensure_model(
                        sensor_id,
                        ownership={
                            "primary_codes": row.get("signature", []),
                            "baseline": row.get("baseline", row.get("signature", [])),
                            "trigger_capable_codes": [],
                        },
                        user_type=row.get("type"),
                    )
            elif action == "purge":
                row = excluded.pop(sensor_id)
                tombstones[sensor_id] = {
                    "name": row.get("name"), "type": row.get("type"),
                    "signature_fingerprint": _rf_signature_fingerprint(row.get("signature")),
                    "suppressed_at": datetime.now(timezone.utc).isoformat(),
                }
            else:
                tombstones.pop(sensor_id, None)
            if manager and getattr(manager, "storage", None):
                manager.storage.append_config_audit(
                    category="rf_bridge",
                    action=action,
                    target_type="rf_bridge_sensor",
                    target_id=sensor_id,
                    target_name=(audit_before or {}).get("name"),
                    before=audit_before,
                    after=(
                        deepcopy(paired.get(sensor_id))
                        or deepcopy(excluded.get(sensor_id))
                        or deepcopy(tombstones.get(sensor_id))
                    ),
                    metadata={"source": "rf_bridge_lifecycle", "history_preserved": True},
                )
            await store.async_save(data)

        try:
            async with config_lock_transaction(request, canonical_storage):
                await _apply_mutation()
        except BaseException:
            restore_mapping_in_place(data, original)
            if original_storage is not None:
                restore_configuration_snapshot(canonical_storage.data, original_storage)
                restored_rf = canonical_storage.get_rf_bridge()
                restore_mapping_in_place(data, restored_rf)
                self.hass.data[DOMAIN]["data"] = data
            if manager:
                try:
                    await await_started_operation(
                        self.hass, manager.async_reload(), timeout=5.0
                    )
                except Exception:
                    _LOGGER.exception("home_alarm: RF lifecycle rollback reconciliation failed")
            raise
        async def finalize_lifecycle_commit():
            # Consume the confirmation only after canonical persistence has
            # succeeded. A failed write remains safely retryable.
            if preview_cache.get(token) is preview:
                preview_cache.pop(token, None)
            if manager:
                await await_started_operation(
                    self.hass, manager.async_reload(), timeout=5.0
                )
            return {
                "response_patch": {"runtime_reconciliation": "ok"},
            }

        defer_post_commit(
            request,
            finalize_lifecycle_commit,
            name="rf_bridge",
            required=True,
        )
        return self.json({
            "status": "ok",
            "operation": action,
            "sensor_id": sensor_id,
            "runtime_reconciliation": "pending",
        })


class RFBridgeActivityView(HomeAssistantView):
    """Live RF activity endpoint."""

    url = f"{API_PREFIX}/activity"
    name = "api:home_alarm:rf_bridge:activity"
    requires_auth = True

    def __init__(self, hass: HomeAssistant):
        self.hass = hass

    async def get(self, request):
        if admin_err := _require_admin_session(self, request):
            return admin_err
        activity = self.hass.data.get(DOMAIN, {}).get("live_activity", {})
        return self.json({"now": datetime.now(timezone.utc).timestamp(), "activity": activity})


class RFBridgePairingStartView(HomeAssistantView):
    """Start a pairing window."""

    url = f"{API_PREFIX}/pairing/start"
    name = "api:home_alarm:rf_bridge:pairing:start"
    requires_auth = True
    # Capture is operational. Sensor creation remains a protected commit.
    config_lock_exempt = True

    def __init__(self, hass: HomeAssistant):
        self.hass = hass

    async def post(self, request):
        if admin_err := _require_admin_session(self, request):
            return admin_err

        if not _runtime_active(self.hass):
            return _integrated_disabled_response(self)

        domain_data = self.hass.data.setdefault(DOMAIN, {})
        ui = domain_data.setdefault("pairing_ui", {})
        pairing_mgr = domain_data.get("pairing_manager")
        if ui.get("active") or (
            pairing_mgr and pairing_mgr.pairing_accepts_late_bursts()
        ):
            return self.json({"error": "pairing already active"}, status_code=409)

        try:
            payload = await _request_json_object(request)
        except Exception:
            payload = {}
        payload = payload if isinstance(payload, dict) else {}

        profile = normalize_pairing_profile(payload.get("profile"))
        requested_window = payload.get("window_seconds")
        window_seconds = PAIRING_WINDOW_SECONDS
        if requested_window is not None:
            try:
                window_seconds = int(round(float(requested_window)))
            except (TypeError, ValueError):
                return self.json({"error": "invalid_window_seconds"}, status_code=400)
            if not (
                MIN_PAIRING_WINDOW_SECONDS
                <= window_seconds
                <= MAX_PAIRING_WINDOW_SECONDS
            ):
                return self.json(
                    {
                        "error": "invalid_window_seconds",
                        "min": MIN_PAIRING_WINDOW_SECONDS,
                        "max": MAX_PAIRING_WINDOW_SECONDS,
                    },
                    status_code=400,
                )

        start_pairing = domain_data.get("rf_bridge_start_pairing")
        if not callable(start_pairing):
            return self.json({"error": "pairing_runtime_unavailable"}, status_code=503)
        await start_pairing({
            "source": "api_view",
            "window_seconds": window_seconds,
            "profile": profile,
        })

        if pairing_mgr and not pairing_mgr.is_active():
            return self.json({"error": "pairing_not_armed"}, status_code=500)

        return self.json(
            {
                "status": "started",
                "started_at": ui.get("started_at"),
                "expires_at": ui.get("expires_at"),
                "final_expires_at": ui.get("final_expires_at"),
                "expires_in": ui.get("window_seconds", PAIRING_WINDOW_SECONDS),
                "safety_window_sec": ui.get("safety_window_sec", 0.0),
                "window_seconds": ui.get(
                    "window_seconds",
                    PAIRING_WINDOW_SECONDS,
                ),
                "profile": ui.get("profile", profile),
            }
        )


class RFBridgePairingStatusView(HomeAssistantView):
    """Return current pairing countdown state."""

    url = f"{API_PREFIX}/pairing/status"
    name = "api:home_alarm:rf_bridge:pairing:status"
    requires_auth = True

    def __init__(self, hass: HomeAssistant):
        self.hass = hass

    async def get(self, request):
        if admin_err := _require_admin_session(self, request):
            return admin_err
        domain_data = self.hass.data.get(DOMAIN, {})
        ui = domain_data.get("pairing_ui", {})
        pairing_mgr = domain_data.get("pairing_manager")
        now = datetime.now(timezone.utc).timestamp()
        manager_active = pairing_mgr.is_active(now) if pairing_mgr else False
        in_safety_window = (
            pairing_mgr.is_in_safety_window(now) if pairing_mgr else False
        )
        accepts_late_bursts = (
            pairing_mgr.pairing_accepts_late_bursts(now) if pairing_mgr else False
        )

        if ui.get("active") and not accepts_late_bursts:
            ui["active"] = False

        if not ui.get("active") or not accepts_late_bursts:
            return self.json(
                {
                    "active": False,
                    "phase": "idle",
                    "in_safety_window": False,
                    "accepting_late_bursts": False,
                }
            )

        remaining = max(0, ui.get("expires_at", 0) - now)
        final_expires_at = ui.get("final_expires_at")
        grace_remaining = max(
            0,
            (float(final_expires_at) if isinstance(final_expires_at, (int, float)) else 0)
            - now,
        )
        return self.json(
            {
                "active": True,
                "phase": "grace" if in_safety_window and not manager_active else "active",
                "started_at": ui.get("started_at"),
                "expires_at": ui.get("expires_at"),
                "final_expires_at": final_expires_at,
                "remaining": remaining,
                "grace_remaining": grace_remaining if in_safety_window else 0,
                "in_safety_window": in_safety_window,
                "accepting_late_bursts": accepts_late_bursts,
                "safety_window_sec": ui.get("safety_window_sec", 0.0),
                "window_seconds": ui.get(
                    "window_seconds",
                    PAIRING_WINDOW_SECONDS,
                ),
                "profile": ui.get("profile", PAIRING_PROFILE_AUTO),
                "signals_heard": pairing_mgr.pairing_signals_heard,
            }
        )


class RFBridgePairingResultView(HomeAssistantView):
    """Return last pairing result."""

    url = f"{API_PREFIX}/pairing/result"
    name = "api:home_alarm:rf_bridge:pairing:result"
    requires_auth = True

    def __init__(self, hass: HomeAssistant):
        self.hass = hass

    async def get(self, request):
        if admin_err := _require_admin_session(self, request):
            return admin_err
        domain = self.hass.data.get(DOMAIN, {})
        ui = domain.get("pairing_ui", {})
        result = ui.get("last_result")
        # Once a new attempt has started, an older unfinished one is not its result.
        # "active" clears before the new result is ready, so it can't tell.
        if not result and not ui.get("started_at"):
            result = _latest_pending_pairing_review_result(domain.get("data", {}))
        if not result:
            return self.json({"status": "none"})
        return self.json(result)


class RFBridgePairingConfirmView(HomeAssistantView):
    """Save or review a pending guided pairing result."""

    url = f"{API_PREFIX}/pairing/confirm"
    name = "api:home_alarm:rf_bridge:pairing:confirm"
    requires_auth = True

    def __init__(self, hass: HomeAssistant):
        self.hass = hass

    async def post(self, request):
        if admin_err := _require_admin_session(self, request):
            return admin_err

        try:
            payload = await _request_json_object(request)
        except Exception:
            payload = {}
        payload = payload if isinstance(payload, dict) else {}
        save_mode = str(payload.get("save_mode") or "unknown").strip().lower()
        name = payload.get("name")

        domain = self.hass.data.get(DOMAIN, {})
        ui = domain.get("pairing_ui", {})
        data = domain.get("data", {})
        review_id = (
            payload.get("review_id")
            or ui.get("pending_review_id")
            or (ui.get("last_result") or {}).get("pending_review_id")
        )
        review = _find_pending_pairing_review(
            data if isinstance(data, dict) else {},
            str(review_id).strip() if review_id else None,
        )
        legacy_pending = ui.get("pending_result")
        if review is not None:
            pending = pairing_result_from_review_payload(review.get("result"))
        elif legacy_pending is not None:
            pending = legacy_pending
        else:
            return self.json({"error": "no_pending_pairing_result"}, status_code=409)

        profile = normalize_pairing_profile(
            payload.get("profile")
            or (review or {}).get("profile")
            or ui.get("profile")
            or (ui.get("last_result") or {}).get("profile")
        )
        sensor_id, result = await _save_pending_pairing_result(
            self.hass,
            pending,
            profile=profile,
            save_mode=save_mode,
            name=name if isinstance(name, str) else None,
        )
        if sensor_id is None:
            body = {"error": result.get("error", "save_failed")}
            if result.get("conflicting_sensor_id"):
                body["conflicting_sensor_id"] = result["conflicting_sensor_id"]
            return self.json(body, status_code=int(result.get("status", 400)))

        last_result = dict(ui.get("last_result") or {})
        last_result.update(
            {
                "status": "succeeded",
                "reason": "saved_for_review" if save_mode == "review" else "ok",
                "sensor_id": sensor_id,
                "sensor_data": deepcopy(result),
                "sensor_name": result.get("name"),
                "signature": list(pending.primary_codes or []),
                "primary_codes": list(pending.primary_codes or []),
                "secondary_codes": list(pending.secondary_codes or []),
                "trigger_capable_codes": list(
                    [] if save_mode == "review" else (pending.trigger_capable_codes or [])
                ),
                "save_mode": save_mode,
            }
        )
        if review is not None:
            review["status"] = "saved_for_review" if save_mode == "review" else "saved"
            review["saved_at"] = ha_local_iso()
            review["saved_sensor_id"] = sensor_id
            review["save_mode"] = save_mode
            review["last_result"] = deepcopy(last_result)
            await domain["store"].async_save(data)
        ui["pending_review_id"] = None
        ui.pop("pending_result", None)
        ui["last_result"] = last_result
        return self.json(last_result)


class RFBridgeDiagnosticsView(HomeAssistantView):
    """Return diagnostics snapshot for support/debugging."""

    url = f"{API_PREFIX}/diagnostics"
    name = "api:home_alarm:rf_bridge:diagnostics"
    requires_auth = True

    def __init__(self, hass: HomeAssistant):
        self.hass = hass

    async def get(self, request):
        if admin_err := _require_admin_session(self, request):
            return admin_err
        try:
            domain = self.hass.data.get(DOMAIN, {})
            data = domain.get("data", {})
            pairing_mgr = domain.get("pairing_manager")

            meta = {
                "generated_at": ha_local_iso(),
                "ha_version": HA_VERSION,
                "python": platform.python_version(),
                "time_zone": getattr(self.hass.config, "time_zone", None),
            }

            sensors = {}
            for sensor_id, sensor in data.get("paired_sensors", {}).items():
                if not isinstance(sensor, dict):
                    continue
                behavior_snapshot = (
                    pairing_mgr.get_behavior_snapshot(sensor_id)
                    if pairing_mgr
                    else None
                )
                managed_context = _build_managed_sensor_context(self.hass, sensor_id)
                sensors[sensor_id] = build_sensor_response(
                    sensor_id,
                    sensor,
                    behavior_snapshot=behavior_snapshot,
                    managed_context=managed_context,
                )

            counter = Counter()
            for burst in data.get("bursts", []):
                if not isinstance(burst, dict):
                    continue
                payload = burst.get("payload")
                if not isinstance(payload, list):
                    continue
                for frame in payload:
                    if isinstance(frame, dict) and frame.get("v"):
                        counter[str(frame["v"])] += 1

            sensor_rows = list(sensors.values())

            return self.json(
                {
                    "meta": meta,
                    "paired_sensors": sensors,
                    "warning_definitions": _warning_definition_payload(),
                    "warning_summary": _summarize_warning_groups(sensor_rows),
                    "anomaly_review": _flatten_anomaly_review_items(sensor_rows),
                    "last_pairing": domain.get("pairing_ui", {}).get("last_result"),
                    "merge_debug": domain.get("merge_debug", {}),
                    "learning_debug": (
                        pairing_mgr.debug_snapshot()
                        if pairing_mgr
                        else None
                    ),
                    "rf_environment": {
                        "unique_codes_seen": len(counter),
                        "dominant_codes": [
                            {"code": code, "count": count}
                            for code, count in counter.most_common(10)
                        ],
                    },
                }
            )

        except Exception as err:
            _LOGGER.warning("RF Bridge diagnostics failed (%s)", type(err).__name__)
            return self.json(
                {
                    "meta": {
                        "generated_at": ha_local_iso(),
                        "error": "diagnostics_failed",
                        "error_type": type(err).__name__,
                        "time_zone": getattr(self.hass.config, "time_zone", None),
                    },
                    "paired_sensors": {},
                    "warning_definitions": _warning_definition_payload(),
                    "warning_summary": _summarize_warning_groups([]),
                    "anomaly_review": [],
                    "rf_environment": {
                        "unique_codes_seen": 0,
                        "dominant_codes": [],
                    },
                }
            )


class RFBridgeAnomalyActionView(HomeAssistantView):
    """Apply safe anomaly-review actions without changing trigger capability."""

    url = f"{API_PREFIX}/anomaly/action"
    name = "api:home_alarm:rf_bridge:anomaly:action"
    requires_auth = True

    def __init__(self, hass: HomeAssistant):
        self.hass = hass

    async def post(self, request):
        if admin_err := _require_admin_session(self, request):
            return admin_err

        try:
            payload = await _request_json_object(request)
        except Exception:
            return self.json({"error": "invalid_json"}, status_code=400)
        sensor_id = payload.get("sensor_id")
        action = str(payload.get("action") or "").strip()
        code = payload.get("code")
        kind = payload.get("kind")

        domain = self.hass.data[DOMAIN]
        data = domain["data"]
        sensors = data["paired_sensors"]

        pairing_mgr = domain.get("pairing_manager")
        if pairing_mgr is None:
            return self.json({"error": "pairing_manager_unavailable"}, status_code=409)

        if action == "dismiss_all_anomalies":
            sensor_id = sensor_id.strip() if isinstance(sensor_id, str) else None
            if sensor_id and not isinstance(sensors.get(sensor_id), dict):
                return self.json({"error": "sensor_not_found"}, status_code=404)
            updated = pairing_mgr.dismiss_all_anomalies(sensor_id)
            sensor_rows: list[dict[str, Any]] = []
            for current_sensor_id, current_sensor in sensors.items():
                if sensor_id and current_sensor_id != sensor_id:
                    continue
                if not isinstance(current_sensor, dict):
                    continue
                model_snapshot = pairing_mgr.export_model(current_sensor_id)
                if model_snapshot:
                    current_sensor["model"] = model_snapshot
                behavior_snapshot = pairing_mgr.get_behavior_snapshot(current_sensor_id)
                managed_context = _build_managed_sensor_context(
                    self.hass, current_sensor_id
                )
                sensor_rows.append(
                    build_sensor_response(
                        current_sensor_id,
                        current_sensor,
                        behavior_snapshot=behavior_snapshot,
                        managed_context=managed_context,
                    )
                )
            await domain["store"].async_save(data)
            return self.json(
                {
                    "status": "ok",
                    "action": action,
                    "updated": updated,
                    "sensor": sensor_rows[0] if len(sensor_rows) == 1 else None,
                    "sensors": sensor_rows,
                    "warning_summary": _summarize_warning_groups(sensor_rows),
                }
            )

        if not isinstance(sensor_id, str) or not sensor_id.strip():
            return self.json({"error": "sensor_id_required"}, status_code=400)
        sensor_id = sensor_id.strip()

        sensor = sensors.get(sensor_id)
        if not isinstance(sensor, dict):
            return self.json({"error": "sensor_not_found"}, status_code=404)

        if not isinstance(code, str) or not code.strip():
            return self.json({"error": "code_required"}, status_code=400)
        code = code.strip()

        if kind is not None:
            normalized_kind = str(kind).strip().lower()
            if normalized_kind not in VALID_NON_TRIGGERING_KINDS:
                return self.json({"error": "invalid_kind"}, status_code=400)
            kind = normalized_kind

        action_map = {
            "dismiss_anomaly": lambda: pairing_mgr.dismiss_anomaly(sensor_id, code),
            "undismiss_anomaly": lambda: pairing_mgr.undismiss_anomaly(sensor_id, code),
            "associate_non_triggering": lambda: pairing_mgr.associate_non_triggering(
                sensor_id, code, kind=kind
            ),
            "unassociate_code": lambda: pairing_mgr.unassociate_code(sensor_id, code),
            "mark_kind": lambda: pairing_mgr.mark_associated_kind(sensor_id, code, str(kind)),
        }
        handler = action_map.get(action)
        if handler is None:
            return self.json({"error": "invalid_action"}, status_code=400)
        if action == "mark_kind" and kind is None:
            return self.json({"error": "kind_required"}, status_code=400)

        updated_item = handler()
        if updated_item is None:
            return self.json({"error": "code_not_found"}, status_code=404)

        model_snapshot = pairing_mgr.export_model(sensor_id)
        if model_snapshot:
            sensor["model"] = model_snapshot
        await domain["store"].async_save(data)

        behavior_snapshot = pairing_mgr.get_behavior_snapshot(sensor_id)
        managed_context = _build_managed_sensor_context(self.hass, sensor_id)
        sensor_row = build_sensor_response(
            sensor_id,
            sensor,
            behavior_snapshot=behavior_snapshot,
            managed_context=managed_context,
        )
        return self.json(
            {
                "status": "ok",
                "action": action,
                "sensor": sensor_row,
                "item": next(
                    (
                        item
                        for item in (
                            sensor_row.get("unresolved_anomalies", [])
                            + sensor_row.get("associated_codes", [])
                            + sensor_row.get("dismissed_anomalies", [])
                        )
                        if item.get("code") == code
                    ),
                    updated_item,
                ),
                "warning_summary": _summarize_warning_groups([sensor_row]),
            }
        )


class RFBridgeHelpView(HomeAssistantView):
    url = f"{API_PREFIX}/help"
    name = "api:home_alarm:rf_bridge:help"
    requires_auth = True

    def __init__(self, hass: HomeAssistant) -> None:
        self.hass = hass

    async def get(self, request):
        if admin_err := _require_admin_session(self, request):
            return admin_err
        data = _domain_data(self.hass).get("data", {})
        return self.json(rf_bridge_help_payload(data))


def async_register_rf_bridge_api(hass: HomeAssistant) -> None:
    # Read-only diagnostics and live pairing/listening operations must remain
    # available while Config Lock is enabled. Only the final pairing save and
    # persistent/destructive mutations are protected below.
    unprotected = {
        RFBridgeSensorsView,
        RFBridgeSensorExportView,
        RFBridgeActivityView,
        RFBridgePairingStatusView,
        RFBridgePairingResultView,
        RFBridgeSensorImportValidateView,
        RFBridgeDiagnosticsView,
        RFBridgeHelpView,
    }
    registration_state = hass.data.get(_RF_API_GUARD_KEY)
    if registration_state is True:
        return
    if not isinstance(registration_state, dict):
        registration_state = {"complete": False, "views": set()}
        hass.data[_RF_API_GUARD_KEY] = registration_state
    if registration_state.get("complete"):
        return
    registered_views = registration_state.setdefault("views", set())
    if not isinstance(registered_views, set):
        registered_views = set(registered_views or ())
        registration_state["views"] = registered_views

    for view in (
        RFBridgeSensorsView,
        RFBridgeSensorExportView,
        RFBridgeSensorImportValidateView,
        RFBridgeSensorImportApplyView,
        RFBridgeSensorUpdateView,
        RFBridgeSensorDeleteView,
        RFBridgeActivityView,
        RFBridgePairingStartView,
        RFBridgePairingStatusView,
        RFBridgePairingResultView,
        RFBridgePairingConfirmView,
        RFBridgeDiagnosticsView,
        RFBridgeAnomalyActionView,
        RFBridgeHelpView,
    ):
        view_key = str(getattr(view, "name", "") or view.__name__)
        if view_key in registered_views:
            continue
        if view not in unprotected and hasattr(view, "post") and not getattr(view.post, "_rf_scoped", False):
            original_post = view.post

            @wraps(original_post)
            async def scoped_post(instance, request, _original=original_post):
                manager = _get_manager(instance.hass)
                runtime = getattr(getattr(manager, "storage", None), "_rf_runtime", None)
                if runtime is not None and runtime.enabled:
                    async with runtime.control():
                        return await _original(instance, request)
                return await _original(instance, request)

            scoped_post._rf_scoped = True
            view.post = scoped_post
        register_config_lock_view(hass, view(hass), protect=view not in unprotected)
        registered_views.add(view_key)
    registration_state["complete"] = True
