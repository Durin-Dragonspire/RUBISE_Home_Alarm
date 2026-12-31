from __future__ import annotations

from copy import deepcopy
import hashlib
import json
import math
from typing import Iterable, Mapping

from .const import (
    IMPORT_EXPORT_FORMAT,
    IMPORT_EXPORT_VERSION,
    SENSOR_TYPE_DOOR,
    SENSOR_TYPE_PIR,
    SENSOR_TYPE_REMOTE,
    SENSOR_TYPE_UNKNOWN,
)

VALID_SENSOR_TYPES = {
    SENSOR_TYPE_DOOR,
    SENSOR_TYPE_PIR,
    SENSOR_TYPE_REMOTE,
    SENSOR_TYPE_UNKNOWN,
}

# Sensors the user removed from the alarm, reversibly or for good.
REMOVED_SENSOR_COLLECTIONS = ("excluded_sensors", "suppression_tombstones")

MAX_IMPORT_SENSORS = 512
MAX_IMPORT_FILE_BYTES = 5 * 1024 * 1024


def export_import_compatibility(payload, request_limit=None):
    """Report file/service and HTTP-envelope limits without dropping evidence."""
    valid, error, _ = validate_import_payload(payload)
    file_bytes = len(json.dumps(payload, indent=2, ensure_ascii=True).encode("utf-8"))
    body_bytes = len(json.dumps({"strategy": "replace_conflicts", "data": payload},
                               ensure_ascii=True, separators=(",", ":")).encode("utf-8"))
    # Leave room for this report in the downloaded file and import envelope.
    estimated_file = file_bytes + 4096
    estimated_request = body_bytes + 4096
    known_limit = type(request_limit) is int and request_limit > 0
    fits_file = valid and estimated_file <= MAX_IMPORT_FILE_BYTES
    fits_request = valid and estimated_request <= request_limit if known_limit else None
    return {"fits_import_limits": fits_file and fits_request if known_limit else False if not fits_file else None,
            "fits_file_import_limits": fits_file, "fits_http_import_limits": fits_request,
            "schema_valid": valid, "schema_error": error, "sensor_count": len(payload.get("paired_sensors", {})),
            "estimated_file_bytes": estimated_file, "estimated_apply_request_bytes": estimated_request,
            "file_limit_bytes": MAX_IMPORT_FILE_BYTES, "request_limit_bytes": request_limit if known_limit else None,
            "max_sensors": MAX_IMPORT_SENSORS,
            "near_limit_warning": estimated_file >= .8 * MAX_IMPORT_FILE_BYTES or
                known_limit and estimated_request >= .8 * request_limit}


MAX_SENSOR_ID_LENGTH = 128
MAX_SENSOR_NAME_LENGTH = 256
MAX_SIGNATURE_CODES = 128
MAX_SIGNATURE_CODE_LENGTH = 512


def sensor_ownership(sensor: dict) -> dict[str, list[str]]:
    """Keep trigger authority separate from legacy signature ownership."""
    signature = [code for code in sensor.get("signature", [])
                 if isinstance(code, str) and code.strip()]
    baseline = [code for code in sensor.get("baseline", signature)
                if isinstance(code, str) and code.strip()]
    model = sensor.get("model")
    model = model if isinstance(model, dict) else {}
    background = model.get("background_baseline")
    if not isinstance(background, list):
        background = baseline
    trigger_capable = model.get("trigger_capable_codes")
    if not isinstance(trigger_capable, list):
        trigger_capable = []
    return {
        "primary_codes": signature,
        "secondary_codes": [code for code in baseline if code not in set(signature)],
        "background_baseline": [code for code in background
                                if isinstance(code, str) and code.strip()],
        "trigger_capable_codes": [code for code in trigger_capable
                                  if isinstance(code, str) and code.strip()],
    }


def edited_trigger_codes(sensor: dict, signature: Iterable[str]) -> list[str]:
    """Return which codes of an edited signature may trigger the sensor.

    Codes the user adds can trigger. A code that was already paired without
    trigger authority keeps that choice.
    """

    model = sensor.get("model")
    model = model if isinstance(model, dict) else {}
    state_model = model.get("state_model")
    state_model = state_model if isinstance(state_model, dict) else {}
    triggers = set(model.get("trigger_capable_codes") or [])
    seeds_a = state_model.get("seed_bucket_a_codes") or []
    seeds_b = state_model.get("seed_bucket_b_codes") or []
    if seeds_a and seeds_b:
        triggers |= {*seeds_a, *seeds_b}
    current = set(sensor.get("signature") or [])
    return [code for code in signature if code in triggers or code not in current]


def _signature_fingerprint(codes) -> str:
    normalized = sorted({str(code).strip() for code in (codes or []) if str(code).strip()})
    return hashlib.sha256(json.dumps(normalized, separators=(",", ":")).encode("utf-8")).hexdigest()


def removed_sensor_matches(data: dict, sensor_id: str, sensor: dict) -> tuple[set[str], bool]:
    """Compare an imported sensor with the excluded and suppressed ones.

    Returns the IDs under which this same device was removed, and whether the
    imported ID belongs to a different removed device.
    """

    codes = set(sensor.get("signature") or [])
    fingerprint = _signature_fingerprint(codes)
    same: set[str] = set()
    id_taken = False
    for key in REMOVED_SENSOR_COLLECTIONS:
        collection = data.get(key)
        for removed_id, row in (collection if isinstance(collection, dict) else {}).items():
            row = row if isinstance(row, dict) else {}
            if codes & set(row.get("signature") or []) or (
                row.get("signature_fingerprint") == fingerprint
            ):
                same.add(str(removed_id))
            elif str(removed_id) == sensor_id:
                id_taken = True
    return same, id_taken


def release_removed_sensors(data: dict, sensor_ids: Iterable[str]) -> None:
    """Forget removal records of devices an import has paired again.

    An ID held by two collections can be neither deleted nor restored.
    """

    for key in REMOVED_SENSOR_COLLECTIONS:
        collection = data.get(key)
        if isinstance(collection, dict):
            for sensor_id in sensor_ids:
                collection.pop(sensor_id, None)


def restore_imported_sensor_models(pairing_manager, sensors, sensor_ids) -> None:
    """Replace only applied models; an existing runtime model is not the backup."""
    for sensor_id in sensor_ids:
        sensor = sensors[sensor_id]
        pairing_manager._sensor_models.pop(sensor_id, None)
        pairing_manager.ensure_model(
            sensor_id, ownership=sensor_ownership(sensor),
            stored_model=sensor.get("model"), user_type=sensor.get("type"),
        )
        sensor["model"] = pairing_manager.export_model(sensor_id)


def normalize_import_payload(payload: dict) -> dict | None:
    """Normalize import payloads to the canonical paired_sensors envelope.

    The canonical contract is:
    {
        "format": "rf_bridge_sensors",
        "version": 1,
        "paired_sensors": {...}
    }

    Legacy compatibility:
    - Older HTTP exports used top-level "sensors"
    - Older service backups omitted format/version metadata
    """

    if not isinstance(payload, dict):
        return None

    if "paired_sensors" in payload:
        sensors = payload.get("paired_sensors")
    else:
        sensors = payload.get("sensors")

    if not isinstance(sensors, dict):
        return None

    return {
        "format": IMPORT_EXPORT_FORMAT,
        "version": IMPORT_EXPORT_VERSION,
        "paired_sensors": sensors,
    }


def validate_sensor_structure(sensor_id: str, sensor: dict) -> str | None:
    """Validate one stored/imported sensor record."""

    if not isinstance(sensor_id, str) or not sensor_id.strip() or len(sensor_id) > MAX_SENSOR_ID_LENGTH:
        return "invalid_sensor_id"

    if not isinstance(sensor, dict):
        return f"sensor {sensor_id} must be an object"

    name = sensor.get("name")
    if name is not None and (not isinstance(name, str) or len(name) > MAX_SENSOR_NAME_LENGTH):
        return f"sensor {sensor_id} has invalid name"

    signature = sensor.get("signature")
    if not isinstance(signature, list) or not signature:
        return f"sensor {sensor_id} has invalid signature"

    if len(signature) > MAX_SIGNATURE_CODES:
        return f"sensor {sensor_id} has too many signature codes"

    if any(
        not isinstance(code, str)
        or not code.strip()
        or len(code) > MAX_SIGNATURE_CODE_LENGTH
        for code in signature
    ):
        return f"sensor {sensor_id} has invalid signature codes"

    sensor_type = sensor.get("type", SENSOR_TYPE_UNKNOWN)
    if sensor_type not in VALID_SENSOR_TYPES:
        return f"sensor {sensor_id} has invalid type"

    baseline = sensor.get("baseline")
    if baseline is not None:
        if not isinstance(baseline, list) or not baseline:
            return f"sensor {sensor_id} has invalid baseline"
        if len(baseline) > MAX_SIGNATURE_CODES:
            return f"sensor {sensor_id} has too many baseline codes"
        if any(
            not isinstance(code, str)
            or not code.strip()
            or len(code) > MAX_SIGNATURE_CODE_LENGTH
            for code in baseline
        ):
            return f"sensor {sensor_id} has invalid baseline codes"

    confidence = sensor.get("confidence")
    if confidence is not None and (
        isinstance(confidence, bool)
        or not isinstance(confidence, (int, float))
        or not math.isfinite(float(confidence))
        or not 0.0 <= float(confidence) <= 1.0
    ):
        return f"sensor {sensor_id} has invalid confidence"

    if "battery_reported" in sensor and not isinstance(
        sensor.get("battery_reported"), bool
    ):
        return f"sensor {sensor_id} has invalid battery_reported"

    return None


def validate_signature_uniqueness(
    sensors: Mapping[str, dict],
    *,
    ignore_sensor_id: str | None = None,
) -> str | None:
    """Ensure signature codes are uniquely owned across sensors."""

    seen_codes: dict[str, str] = {}

    for sensor_id, sensor in sensors.items():
        if sensor_id == ignore_sensor_id:
            continue

        for code in sensor.get("signature", []):
            owner = seen_codes.get(code)
            if owner is not None:
                return f"signature code {code} is owned by both {owner} and {sensor_id}"
            seen_codes[code] = sensor_id

    return None


def find_signature_match(
    signature: Iterable[str],
    existing_sensors: Mapping[str, dict],
    *,
    ignore_sensor_id: str | None = None,
) -> tuple[str | None, bool]:
    """Return (sensor_id, exact_match) for matching signature ownership."""

    incoming = set(signature)

    for sensor_id, sensor in existing_sensors.items():
        if sensor_id == ignore_sensor_id:
            continue

        existing = set(sensor.get("signature", []))
        if incoming == existing:
            return sensor_id, True
        if incoming & existing:
            return sensor_id, False

    return None, False


def validate_import_payload(payload: dict) -> tuple[bool, str | None, dict | None]:
    """Validate import payload and return canonical normalized payload."""

    if not isinstance(payload, dict):
        return False, "invalid_import_data", None

    fmt = payload.get("format")
    if fmt is not None and fmt != IMPORT_EXPORT_FORMAT:
        return False, "invalid_format", None

    version = payload.get("version")
    if version is not None and version != IMPORT_EXPORT_VERSION:
        return False, "unsupported_version", None

    normalized = normalize_import_payload(payload)
    if normalized is None:
        return False, "invalid_sensors", None

    paired_sensors = normalized["paired_sensors"]
    if len(paired_sensors) > MAX_IMPORT_SENSORS:
        return False, "too_many_sensors", None
    for sensor_id, sensor in paired_sensors.items():
        if error := validate_sensor_structure(sensor_id, sensor):
            return False, error, None

    if error := validate_signature_uniqueness(paired_sensors):
        return False, error, None

    return True, None, normalized


def classify_import_sensors(
    incoming_sensors: Mapping[str, dict],
    existing_sensors: Mapping[str, dict],
    rf_data: dict | None = None,
) -> tuple[dict, dict]:
    """Classify incoming sensors as safe, duplicate, or conflict.

    A sensor the user removed earlier is a conflict, so it is never brought
    back as a plain addition.
    """

    details: dict[str, str] = {}
    summary = {
        "total": len(incoming_sensors),
        "safe": 0,
        "duplicates": 0,
        "conflicts": 0,
    }

    for sensor_id, sensor in incoming_sensors.items():
        match_id, exact = find_signature_match(
            sensor.get("signature", []),
            existing_sensors,
        )

        if exact:
            status = "duplicate"
        elif match_id or any(removed_sensor_matches(rf_data or {}, sensor_id, sensor)):
            status = "conflict"
        else:
            status = "safe"

        details[sensor_id] = status
        if status == "safe":
            summary["safe"] += 1
        elif status == "duplicate":
            summary["duplicates"] += 1
        else:
            summary["conflicts"] += 1

    return summary, details


def normalize_sensor_record(sensor_id: str, sensor: dict) -> dict:
    """Return a sanitized copy ready to persist."""

    normalized = deepcopy(sensor)

    name = normalized.get("name")
    normalized["name"] = name if isinstance(name, str) and name.strip() else sensor_id

    sensor_type = normalized.get("type", SENSOR_TYPE_UNKNOWN)
    normalized["type"] = (
        sensor_type if sensor_type in VALID_SENSOR_TYPES else SENSOR_TYPE_UNKNOWN
    )

    signature = normalized.get("signature", [])
    if not isinstance(signature, list):
        signature = []
    normalized["signature"] = [
        code for code in signature if isinstance(code, str) and code.strip()
    ]

    baseline = normalized.get("baseline")
    if not isinstance(baseline, list):
        baseline = normalized["signature"]
    normalized["baseline"] = [
        code for code in baseline if isinstance(code, str) and code.strip()
    ] or list(normalized["signature"])

    confidence = normalized.get("confidence", 0.0)
    try:
        parsed_confidence = float(confidence)
        normalized["confidence"] = (
            min(1.0, max(0.0, parsed_confidence))
            if math.isfinite(parsed_confidence)
            else 0.0
        )
    except (TypeError, ValueError):
        normalized["confidence"] = 0.0

    normalized["last_state"] = normalized.get("last_state")
    normalized["variants_seen"] = (
        normalized.get("variants_seen")
        if isinstance(normalized.get("variants_seen"), dict)
        else {}
    )
    normalized["battery_reported"] = (
        normalized.get("battery_reported")
        if isinstance(normalized.get("battery_reported"), bool)
        else False
    )

    if "model" in normalized and not isinstance(normalized["model"], dict):
        normalized.pop("model", None)

    return normalized
