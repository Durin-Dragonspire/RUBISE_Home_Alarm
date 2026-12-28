"""Bounded durable receipts for idempotent panel configuration mutations."""
from __future__ import annotations

import hashlib
import hmac
import json
import secrets
import time
import math

RECEIPT_TTL = 86400
MAX_RECEIPTS = 2048
ROOT = "_panel_write_receipts"
_SAFE_OUTCOME_KEYS = frozenset({
    "id", "managed_id", "module_id", "sensor_id", "reader_id", "credential_id",
    "operation", "action", "status", "result", "created", "updated", "deleted",
    "affected_count", "runtime_application",
})
def _valid_hex(value, length):
    return (
        isinstance(value, str)
        and len(value) == length
        and all(ch in "0123456789abcdef" for ch in value)
    )


def _valid_outcome(value):
    if not isinstance(value, dict) or len(value) > len(_SAFE_OUTCOME_KEYS):
        return False
    for key, item in value.items():
        if key not in _SAFE_OUTCOME_KEYS:
            return False
        if isinstance(item, str):
            if len(item) > 256:
                return False
        elif isinstance(item, bool) or item is None:
            continue
        elif isinstance(item, int):
            continue
        elif isinstance(item, float):
            if not math.isfinite(item):
                return False
        else:
            return False
    return True


def _state(storage):
    state = storage.data.get(ROOT)
    if state is None:
        state = {"key": secrets.token_hex(32), "receipts": {}}
        storage.data[ROOT] = state
    if (
        not isinstance(state, dict)
        or not _valid_hex(state.get("key"), 64)
        or not isinstance(state.get("receipts"), dict)
        or len(state["receipts"]) > MAX_RECEIPTS
    ):
        raise ValueError("panel_receipt_storage_invalid")
    for key, receipt in state["receipts"].items():
        if (
            not _valid_hex(key, 64)
            or not isinstance(receipt, dict)
            or not _valid_hex(receipt.get("digest"), 64)
            or not isinstance(receipt.get("revision"), int)
            or isinstance(receipt.get("revision"), bool)
            or receipt["revision"] < 0
            or not isinstance(receipt.get("expires_at"), (int, float))
            or isinstance(receipt.get("expires_at"), bool)
            or not math.isfinite(float(receipt["expires_at"]))
            or not _valid_outcome(receipt.get("outcome", {}))
        ):
            raise ValueError("panel_receipt_storage_invalid")
    return state

def operation_key(actor_id, operation_id):
    return hashlib.sha256(json.dumps([actor_id, operation_id]).encode()).hexdigest()

def fingerprint(storage, section, data):
    state = _state(storage)
    payload = json.dumps([section, data], sort_keys=True, separators=(",", ":"), ensure_ascii=True)
    return hmac.new(bytes.fromhex(state["key"]), payload.encode(), hashlib.sha256).hexdigest()

def lookup(storage, actor_id, operation_id, section, data):
    if not operation_id:
        return None
    state = _state(storage)
    receipt = state["receipts"].get(operation_key(actor_id, operation_id))
    if receipt is None or receipt["expires_at"] <= time.time():
        return None
    if not hmac.compare_digest(receipt["digest"], fingerprint(storage, section, data)):
        raise ValueError("operation_id_reused")
    return dict(receipt)

def _safe_outcome(value):
    """Return a small allowlisted replay outcome with no secret-bearing fields."""
    if not isinstance(value, dict):
        return {}
    safe = {}
    for key, item in value.items():
        if key not in _SAFE_OUTCOME_KEYS:
            continue
        if isinstance(item, str) and len(item) <= 256:
            safe[key] = item
        elif isinstance(item, bool) or item is None or isinstance(item, int):
            safe[key] = item
        elif isinstance(item, float) and math.isfinite(item):
            safe[key] = item
    return safe


def stage(storage, actor_id, operation_id, section, data, revision, *, outcome=None):
    """Stage with the config/audit mutation; the enclosing save commits all three."""
    if not operation_id:
        return
    state = _state(storage)
    now = time.time()
    receipts = state["receipts"]
    for key, receipt in list(receipts.items()):
        if receipt["expires_at"] <= now:
            receipts.pop(key, None)
    while len(receipts) >= MAX_RECEIPTS:
        receipts.pop(min(receipts, key=lambda key: receipts[key]["expires_at"]))
    receipts[operation_key(actor_id, operation_id)] = {
        "digest": fingerprint(storage, section, data),
        "revision": revision,
        "expires_at": now + RECEIPT_TTL,
        "outcome": _safe_outcome(outcome),
    }


def outcome(storage, actor_id, operation_id):
    """Return an actor-scoped receipt without requiring the original payload."""
    if not operation_id:
        return None
    state = _state(storage)
    receipt = state["receipts"].get(operation_key(actor_id, operation_id))
    if receipt is None or float(receipt.get("expires_at") or 0) <= time.time():
        return None
    return {
        "revision": int(receipt.get("revision") or 0),
        "expires_at": float(receipt.get("expires_at") or 0),
        "outcome": _safe_outcome(receipt.get("outcome")),
    }


def update_outcome(storage, actor_id, operation_id, value) -> bool:
    """Attach a safe result before the enclosing transaction is persisted."""
    if not operation_id:
        return False
    receipt = _state(storage)["receipts"].get(
        operation_key(actor_id, operation_id)
    )
    if not isinstance(receipt, dict):
        return False
    receipt["outcome"] = _safe_outcome(value)
    return True
