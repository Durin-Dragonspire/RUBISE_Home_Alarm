from __future__ import annotations

from types import SimpleNamespace
from typing import Any

from .const import (
    PAIRING_PROFILE_AUTO,
    PAIRING_PROFILE_DOOR_CONTACT,
    PAIRING_PROFILE_PIR_MOTION,
    PAIRING_PROFILE_REMOTE_OTHER,
    PAIRING_PROFILES,
    SENSOR_TYPE_DOOR,
    SENSOR_TYPE_PIR,
    SENSOR_TYPE_REMOTE,
    SENSOR_TYPE_UNKNOWN,
)

GUIDED_PAIRING_EXPECTED_TYPES = {
    PAIRING_PROFILE_AUTO: SENSOR_TYPE_UNKNOWN,
    PAIRING_PROFILE_DOOR_CONTACT: SENSOR_TYPE_DOOR,
    PAIRING_PROFILE_PIR_MOTION: SENSOR_TYPE_PIR,
    PAIRING_PROFILE_REMOTE_OTHER: SENSOR_TYPE_REMOTE,
}


def _json_safe(value: Any) -> Any:
    """Return a storage/API-safe representation of pairing analysis metadata."""

    if value is None or isinstance(value, (str, int, float, bool)):
        return value
    if isinstance(value, dict):
        return {str(key): _json_safe(item) for key, item in value.items()}
    if isinstance(value, (list, tuple, set)):
        return [_json_safe(item) for item in value]
    return str(value)


def _string_list(value: Any) -> list[str]:
    if not isinstance(value, (list, tuple, set)):
        return []
    return [str(item) for item in value if item is not None]


def normalize_pairing_profile(value: Any) -> str:
    """Return a supported guided pairing profile without changing old callers."""

    profile = str(value or PAIRING_PROFILE_AUTO).strip().lower()
    return profile if profile in PAIRING_PROFILES else PAIRING_PROFILE_AUTO


def detected_pairing_type(result: Any) -> str:
    """Infer the detected sensor type from the existing pairing profile payload."""

    profile = result.pairing_profile if result and isinstance(result.pairing_profile, dict) else {}
    classification = str(profile.get("classification_kind") or "").strip().lower()
    if classification in {SENSOR_TYPE_DOOR, SENSOR_TYPE_PIR, SENSOR_TYPE_REMOTE}:
        return classification
    if classification in {"motion", "stateless"}:
        return SENSOR_TYPE_PIR
    if profile.get("door_inference_close_but_failed"):
        return SENSOR_TYPE_DOOR
    # The analysis always looks for a second side, so having looked means nothing
    # once it settled on a stateless sensor (one code: motion, button or remote).
    if classification != "stateless_simple" and profile.get("door_inference_attempted"):
        return SENSOR_TYPE_DOOR
    if len(profile.get("seed_bucket_a_codes") or []) and len(profile.get("seed_bucket_b_codes") or []):
        return SENSOR_TYPE_DOOR
    if result and result.primary_codes and result.trigger_capable_codes:
        return SENSOR_TYPE_UNKNOWN
    return SENSOR_TYPE_UNKNOWN


def door_side_authority(result: Any) -> dict[str, Any]:
    """Summarize trusted A/B-side evidence from the pairing result."""

    profile = result.pairing_profile if result and isinstance(result.pairing_profile, dict) else {}
    trigger_capable = set(result.trigger_capable_codes or [])
    side_a = [code for code in (profile.get("seed_bucket_a_codes") or []) if code in trigger_capable]
    side_b = [code for code in (profile.get("seed_bucket_b_codes") or []) if code in trigger_capable]
    return {
        "side_a_codes": list(profile.get("seed_bucket_a_codes") or []),
        "side_b_codes": list(profile.get("seed_bucket_b_codes") or []),
        "side_a_trigger_capable_codes": side_a,
        "side_b_trigger_capable_codes": side_b,
        "side_count": int(bool(side_a)) + int(bool(side_b)),
    }


def guided_pairing_validation(result: Any, profile: str) -> dict[str, Any]:
    """Validate a finalized pairing result against the selected guided profile."""

    normalized_profile = normalize_pairing_profile(profile)
    detected_type = detected_pairing_type(result)
    pairing_profile = result.pairing_profile if isinstance(result.pairing_profile, dict) else {}
    details = {
        "pairing_profile_mode": pairing_profile.get("mode"),
        "classification_kind": pairing_profile.get("classification_kind"),
        "seed_bucket_a_codes": list(pairing_profile.get("seed_bucket_a_codes") or []),
        "seed_bucket_b_codes": list(pairing_profile.get("seed_bucket_b_codes") or []),
        "trigger_capable_codes": list(result.trigger_capable_codes or []),
    }

    if result.status == "duplicate":
        return {
            "status": "failed",
            "reason": "duplicate_sensor",
            "details": {**details, "duplicate_owner_id": result.duplicate_owner_id},
        }
    if result.status != "success":
        return {
            "status": "failed",
            "reason": result.reason or "not_enough_evidence",
            "details": details,
        }
    if pairing_profile.get("door_sides_unclear"):
        return {"status": "needs_review", "reason": "door_semantic_mapping_ambiguous", "details": details}
    if normalized_profile == PAIRING_PROFILE_AUTO:
        return {"status": "passed", "reason": "auto_mode", "details": details}
    if not result.trigger_capable_codes:
        reason = (
            "door_no_trigger_anchor"
            if normalized_profile == PAIRING_PROFILE_DOOR_CONTACT
            else "pir_no_reliable_trigger"
        )
        return {"status": "failed", "reason": reason, "details": details}

    if normalized_profile == PAIRING_PROFILE_DOOR_CONTACT:
        side_authority = door_side_authority(result)
        details = {**details, "door_side_evidence": side_authority}
        has_two_seed_sides = bool(details["seed_bucket_a_codes"]) and bool(details["seed_bucket_b_codes"])
        has_two_trusted_sides = side_authority["side_count"] >= 2
        if not has_two_seed_sides or not has_two_trusted_sides:
            return {"status": "needs_review", "reason": "door_missing_second_state", "details": details}
        if detected_type != SENSOR_TYPE_DOOR:
            return {"status": "needs_review", "reason": "door_semantic_mapping_ambiguous", "details": details}
        return {"status": "passed", "reason": "door_two_state_confirmed", "details": details}

    if normalized_profile == PAIRING_PROFILE_PIR_MOTION:
        if detected_type == SENSOR_TYPE_DOOR:
            return {"status": "needs_review", "reason": "pir_looks_two_state", "details": details}
        return {"status": "passed", "reason": "pir_stateless_trigger_confirmed", "details": details}

    if normalized_profile == PAIRING_PROFILE_REMOTE_OTHER:
        if detected_type == SENSOR_TYPE_DOOR:
            return {"status": "needs_review", "reason": "remote_looks_two_state", "details": details}
        return {"status": "passed", "reason": "remote_stateless_trigger_confirmed", "details": details}

    return {"status": "passed", "reason": "guided_profile_not_applicable", "details": details}


def pairing_result_payload(result: Any, profile: str, validation: dict[str, Any]) -> dict[str, Any]:
    """Build guided pairing metadata shared by saved and review result payloads."""

    normalized_profile = normalize_pairing_profile(profile)
    detected_type = detected_pairing_type(result)
    expected_type = GUIDED_PAIRING_EXPECTED_TYPES.get(normalized_profile, SENSOR_TYPE_UNKNOWN)
    return {
        "profile": normalized_profile,
        "expected_type": expected_type,
        "detected_type": detected_type,
        "profile_matched": (
            normalized_profile == PAIRING_PROFILE_AUTO
            or expected_type == SENSOR_TYPE_UNKNOWN
            or expected_type == detected_type
        ),
        "guided_validation": validation,
        "shared_codes": _shared_codes(getattr(result, "shared_codes", None)),
    }


def _shared_codes(value: Any) -> list[dict[str, Any]]:
    """Keep only well-formed {code, sensor_ids} shared-ownership warnings."""

    if not isinstance(value, list):
        return []
    return [
        {"code": item["code"], "sensor_ids": _string_list(item.get("sensor_ids"))}
        for item in value
        if isinstance(item, dict) and isinstance(item.get("code"), str) and item["code"]
    ]


def pairing_result_to_review_payload(result: Any) -> dict[str, Any]:
    """Convert a live PairingResult into plain JSON-compatible review data."""

    return {
        "status": str(getattr(result, "status", "") or ""),
        "reason": str(getattr(result, "reason", "") or ""),
        "primary_codes": _string_list(getattr(result, "primary_codes", [])),
        "secondary_codes": _string_list(getattr(result, "secondary_codes", [])),
        "background_codes": _string_list(getattr(result, "background_codes", [])),
        "trigger_capable_codes": _string_list(getattr(result, "trigger_capable_codes", [])),
        "duplicate_owner_id": (
            str(getattr(result, "duplicate_owner_id"))
            if getattr(result, "duplicate_owner_id", None)
            else None
        ),
        "stats": _json_safe(getattr(result, "stats", {}) or {}),
        "pairing_profile": _json_safe(getattr(result, "pairing_profile", {}) or {}),
        "shared_codes": _shared_codes(getattr(result, "shared_codes", None)),
    }


def pairing_result_from_review_payload(payload: Any) -> Any:
    """Rehydrate stored review data into the attribute shape existing code expects."""

    data = payload if isinstance(payload, dict) else {}
    return SimpleNamespace(
        status=str(data.get("status") or ""),
        reason=str(data.get("reason") or ""),
        primary_codes=_string_list(data.get("primary_codes")),
        secondary_codes=_string_list(data.get("secondary_codes")),
        background_codes=_string_list(data.get("background_codes")),
        trigger_capable_codes=_string_list(data.get("trigger_capable_codes")),
        duplicate_owner_id=data.get("duplicate_owner_id"),
        stats=data.get("stats") if isinstance(data.get("stats"), dict) else {},
        pairing_profile=data.get("pairing_profile")
        if isinstance(data.get("pairing_profile"), dict)
        else {},
        shared_codes=_shared_codes(data.get("shared_codes")),
    )


def sensor_type_for_guided_save(profile: str, result: Any, mode: str = "trusted") -> str:
    """Choose the persisted sensor type for a guided pairing save action."""

    normalized_profile = normalize_pairing_profile(profile)
    if mode in {"unknown", "review"}:
        return SENSOR_TYPE_UNKNOWN
    if normalized_profile == PAIRING_PROFILE_AUTO:
        return SENSOR_TYPE_UNKNOWN
    if normalized_profile == PAIRING_PROFILE_DOOR_CONTACT:
        return SENSOR_TYPE_DOOR
    if normalized_profile == PAIRING_PROFILE_PIR_MOTION:
        return SENSOR_TYPE_PIR
    if normalized_profile == PAIRING_PROFILE_REMOTE_OTHER:
        return SENSOR_TYPE_REMOTE
    detected = detected_pairing_type(result)
    return detected if detected in {SENSOR_TYPE_DOOR, SENSOR_TYPE_PIR, SENSOR_TYPE_REMOTE} else SENSOR_TYPE_UNKNOWN
