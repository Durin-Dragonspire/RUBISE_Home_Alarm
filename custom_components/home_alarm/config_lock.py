from __future__ import annotations

import asyncio
import functools
import logging
import math
import copy
import uuid
import hashlib
import json
import secrets
import time
from contextvars import ContextVar
from contextlib import asynccontextmanager
from datetime import timedelta, timezone
from typing import Any, Callable

from aiohttp import web
from homeassistant.util.dt import parse_datetime, utcnow

from .pin_checks import async_prime_pin
from .storage_compat import (
    restore_mapping_in_place,
    restore_mapping_roots_in_place,
    snapshot_mapping_roots,
)
from . import panel_operations
from .runtime_deadline import finish_requests
from .storage_layout import apply_history_payload, configuration_snapshot, history_payload
from .storage_transaction import current_config_transaction, storage_config_transaction

_LOGGER = logging.getLogger(__name__)

DOMAIN = "home_alarm"
AUTH_FIELD = "config_lock_authorization"
CONFIG_LOCK_TRANSACTION_FLAG = "home_alarm_config_lock_transaction_held"
STALE_CONFIG_REVISION = "stale_config_revision"
POST_COMMIT_CALLBACKS = "home_alarm_post_commit_callbacks"
POST_COMMIT_TIMEOUT_SECONDS = 2.0
BACKGROUND_POST_COMMIT_TIMEOUT_SECONDS = 30.0
_SPECIALIZED_OPERATION_CONTEXT: ContextVar[dict | None] = ContextVar(
    "home_alarm_specialized_operation", default=None
)
_SPECIALIZED_OPERATION_OWNER: ContextVar[asyncio.Task | None] = ContextVar(
    "home_alarm_specialized_operation_owner", default=None
)
_MISSING_RUNTIME_VALUE = object()
_RUNTIME_PRESERVED_PATHS = (
    ("state",),
    ("last_armed",),
    ("alarm_transition",),
    ("security_runtime",),
    # PIN attempt bookkeeping is recorded before the endpoint mutation; a
    # rollback must neither forget failures nor undo a verified admin PIN.
    ("security", "failed_attempts"),
    ("security", "last_failed_ts"),
    ("security", "lock_until"),
    ("security", "lockout_count"),
    ("security", "users"),
    ("security", "sos", "runtime"),
    ("security", "sos", "active_incident_id"),
    ("rf_bridge", "pairing"),
    ("credential_identity", "active_enrollment"),
    ("sensor_manager", "recipes", "smart_arm_triggers", "runtime"),
)
MUTATION_METHODS = {"POST", "PUT", "PATCH", "DELETE"}
MAX_FAILED_ATTEMPTS = 5
LOCKOUT_SECONDS = 60
MAX_CONFIG_LOCK_SECRET_LENGTH = 256
SOS_INCIDENT_SECTIONS = {
    "security_sos_acknowledge",
    "security_sos_clear",
}

EDITING_GRANT_SECONDS = 300
PANEL_WRITE_CONTRACT = 1
_PANEL_WRITE_META_FIELDS = {
    "panel_write_contract", "operation_id", "base_revision",
}
_STRICT_SPECIALIZED_PREFIXES = (
    "/api/home_alarm/esphome_builder/module",
    "/api/home_alarm/esphome_builder/validate",
    "/api/home_alarm/esphome_builder/generate",
    "/api/home_alarm/esphome_manager/device",
    "/api/home_alarm/credential_readers",
    "/api/home_alarm/device_capabilities/register_target",
    "/api/home_alarm/device_capabilities/target/",
    "/api/home_alarm/rf_bridge/pairing/confirm",
    "/api/home_alarm/rf_bridge/sensors/update",
    "/api/home_alarm/rf_bridge/sensors/delete",
    "/api/home_alarm/rf_bridge/sensors/import/apply",
    "/api/home_alarm/rf_bridge/anomaly/action",
    "/api/home_alarm/notification_history/clear",
    "/api/home_alarm/phone_departure_history/clear",
    "/api/home_alarm/phone_departure_history/settings",
    "/api/home_alarm/storage_health/migration_recovery/remove",
)


def _requires_specialized_contract(path: str, body: dict) -> bool:
    if path in {
        "/api/home_alarm/esphome_builder/validate",
        "/api/home_alarm/esphome_builder/generate",
    } and not str(body.get("id") or "").strip():
        return False
    return any(str(path or "").startswith(prefix) for prefix in _STRICT_SPECIALIZED_PREFIXES)


def _specialized_intent(request, body: dict) -> tuple[str, dict]:
    action = str(body.get("action") or "").strip().lower()
    fingerprint_scope = f"{request.method.upper()} {request.path}"
    if action:
        fingerprint_scope = f"{fingerprint_scope}#{action}"
    intent = copy.deepcopy(body)
    for key in (*_PANEL_WRITE_META_FIELDS, AUTH_FIELD, "config_lock_secret", "config_lock_method"):
        intent.pop(key, None)
    return fingerprint_scope, intent


def _specialized_domains(path: str) -> set[str]:
    routes = (
        ("/esphome_", "esphome"),
        ("/rf_bridge/", "rf_bridge"),
        ("/credentials", "credentials"),
        ("/credential_", "credentials"),
        ("/mqtt", "mqtt"),
        ("/notification", "notifications"),
        ("/phone_departure_history", "history"),
        ("/notification_history", "history"),
        ("/companion_", "devices"),
        ("/device_capabilities", "devices"),
        ("/backup/", "system"),
        ("/audit_log", "system"),
    )
    return {domain for marker, domain in routes if marker in path} or {"system"}


def _specialized_roots(domains: set[str]) -> tuple[str, ...] | None:
    roots = {
        "esphome": {
            "esphome_builder", "esphome_manager", "credential_identity",
            "credential_readers", "users",
        },
        "rf_bridge": {"rf_bridge", "sensor_manager", "resource_lifecycle"},
        # MQTT sensor import also places sensors in zones and may add a
        # Sensor Alert rule for hazard sensors.
        "mqtt": {
            "mqtt", "sensor_manager", "credential_identity", "credential_readers",
            "zones", "notifications",
        },
        "credentials": {"credential_identity", "credential_readers", "users"},
        "notifications": {"notifications", "mobile_app", "users"},
        # Device target mutations also maintain the legacy sensor-manager
        # projection and may suspend or restore recipe dependencies there.
        # Those roots must roll back with the registry when persistence fails.
        "devices": {
            "device_capability_registry", "resource_lifecycle", "sensor_manager",
        },
        "history": {
            "notification_history", "phone_departure_history", "audit_log",
            "user_activity_log",
        },
    }
    if "system" in domains:
        return None
    selected = set()
    for domain in domains:
        selected.update(roots.get(domain, {domain}))
    # Receipts, audit, and revision are owned by every specialized transaction.
    selected.update({
        panel_operations.ROOT, "audit_log", "_panel_sync",
        "_history_projection_outbox",
    })
    return tuple(sorted(selected))


def _restore_specialized_snapshot(storage, original: dict, domains: set[str]) -> None:
    """Roll back owned configuration while preserving unrelated live state."""
    roots = _specialized_roots(domains)
    if roots is None:
        _restore_configuration_snapshot(storage.data, original)
        return
    current_rf = (
        copy.deepcopy(storage.data.get("rf_bridge"))
        if "rf_bridge" in domains
        and isinstance(storage.data.get("rf_bridge"), dict)
        else None
    )
    _restore_configuration_roots_snapshot(storage.data, original, roots)
    if current_rf is None:
        return
    restored_rf = storage.data.get("rf_bridge")
    if not isinstance(restored_rf, dict):
        return
    # Ingress and learning are runtime evidence, even though legacy storage
    # colocates them with RF configuration. Never erase observations received
    # while an administrator write was awaiting persistence.
    for key in ("bursts", "anchors"):
        if key in current_rf:
            restored_rf[key] = current_rf[key]
    current_sensors = current_rf.get("paired_sensors")
    restored_sensors = restored_rf.get("paired_sensors")
    if isinstance(current_sensors, dict) and isinstance(restored_sensors, dict):
        runtime_fields = (
            "model", "last_state", "confidence", "variants_seen",
            "battery_reported", "last_seen",
        )
        for sensor_id, current_sensor in current_sensors.items():
            restored_sensor = restored_sensors.get(sensor_id)
            if not isinstance(current_sensor, dict) or not isinstance(restored_sensor, dict):
                continue
            for field in runtime_fields:
                    if field in current_sensor:
                        restored_sensor[field] = copy.deepcopy(current_sensor[field])


def _runtime_path_value(source: dict, path: tuple[str, ...]):
    node = source
    for key in path:
        if not isinstance(node, dict) or key not in node:
            return _MISSING_RUNTIME_VALUE
        node = node[key]
    return copy.deepcopy(node)


def _apply_runtime_path(target: dict, path: tuple[str, ...], value) -> None:
    if value is _MISSING_RUNTIME_VALUE:
        node = target
        for key in path[:-1]:
            if not isinstance(node, dict):
                return
            child = node.get(key)
            if not isinstance(child, dict):
                return
            node = child
        node.pop(path[-1], None)
        return

    node = target
    for key in path[:-1]:
        child = node.get(key)
        if not isinstance(child, dict):
            child = {}
            node[key] = child
        node = child
    node[path[-1]] = value


def _restore_configuration_snapshot(target: dict, original: dict) -> None:
    """Restore configuration without rewinding concurrent runtime evidence."""
    live_history = history_payload(target)
    from .rf_storage import preserve_rf_runtime
    live_runtime = {
        path: _runtime_path_value(target, path)
        for path in _RUNTIME_PRESERVED_PATHS
    }
    with preserve_rf_runtime(target):
        restore_mapping_in_place(target, original)
        apply_history_payload(target, live_history)
    for path, value in live_runtime.items():
        _apply_runtime_path(target, path, value)


def _restore_configuration_roots_snapshot(
    target: dict, original: dict, roots: tuple[str, ...] | list[str] | set[str]
) -> None:
    """Restore selected roots without wiping concurrent history or runtime."""
    live_history = history_payload(target)
    from .rf_storage import preserve_rf_runtime
    live_runtime = {
        path: _runtime_path_value(target, path)
        for path in _RUNTIME_PRESERVED_PATHS
    }
    with preserve_rf_runtime(target):
        restore_mapping_roots_in_place(target, original, roots)
        apply_history_payload(target, live_history)
    for path, value in live_runtime.items():
        _apply_runtime_path(target, path, value)


# Public alias for API / specialized rollback paths that must preserve PIN and
# runtime evidence the same way the Config Lock wrapper does.
restore_configuration_snapshot = _restore_configuration_snapshot
restore_configuration_roots_snapshot = _restore_configuration_roots_snapshot


async def _public_panel_snapshot(request, *, scope: str = "full") -> dict | None:
    try:
        from .api import async_build_panel_config_snapshot, _get_storage
        hass = request.app["hass"]
        storage = _get_storage(hass)
        if storage is None:
            return None
        return await async_build_panel_config_snapshot(hass, storage, scope=scope)
    except Exception:
        _LOGGER.exception("Unable to construct authoritative panel snapshot")
        return None


async def attach_commit_snapshot(request, storage, response):
    """Attach a commit-scope snapshot after the config lock is released.

    Successful commits, replays, and stale-revision conflicts all carry an
    authoritative snapshot; none of them may build it while holding the lock.
    If another write advanced the revision meanwhile, the newer sync metadata
    is adopted so the panel's snapshot/sync equality check still holds.
    """
    if storage is None:
        return response
    status = getattr(response, "status", 200)
    payload = _response_json(response)
    if not payload:
        return response
    stale_conflict = status == 409 and payload.get("code") == STALE_CONFIG_REVISION
    if status >= 400 and not stale_conflict:
        return response
    if payload.get("snapshot") is not None:
        return response
    commit = payload.get("commit")
    if not isinstance(commit, dict) and "sync" not in payload:
        return response
    snapshot = await _public_panel_snapshot(request, scope="commit")
    if not isinstance(snapshot, dict):
        return response
    payload["snapshot"] = snapshot
    snapshot_sync = snapshot.get("_sync") if isinstance(snapshot.get("_sync"), dict) else {}
    response_sync = payload.get("sync") if isinstance(payload.get("sync"), dict) else {}
    try:
        snapshot_revision = int(snapshot_sync.get("revision") or 0)
        response_revision = int(response_sync.get("revision") or 0)
    except (TypeError, ValueError):
        snapshot_revision = 0
        response_revision = 0
    if snapshot_revision >= response_revision and snapshot_sync:
        payload["sync"] = copy.deepcopy(snapshot_sync)
    return _replace_json_response(response, payload)


def defer_post_commit(
    request,
    callback,
    *,
    name: str,
    background: bool = False,
    required: bool = False,
) -> None:
    """Schedule bounded runtime reconciliation after the config lock is released.

    ``required`` callbacks guard a security boundary: the response waits for
    them (up to the background cap) instead of reporting ``pending``.
    """
    callbacks = request.get(POST_COMMIT_CALLBACKS)
    if not isinstance(callbacks, list):
        callbacks = []
        request[POST_COMMIT_CALLBACKS] = callbacks
    callbacks.append((name, callback, bool(background), bool(required)))


def _consume_late_post_commit_result(task: asyncio.Task) -> None:
    if task.cancelled():
        return
    task.exception()


async def _run_bounded_post_commit(callback, *, timeout: float, on_late=None):
    task = asyncio.create_task(callback())
    try:
        return await asyncio.wait_for(asyncio.shield(task), timeout=timeout)
    except asyncio.TimeoutError:
        task.add_done_callback(on_late or _consume_late_post_commit_result)
        raise


def _report_late_post_commit_result(name: str, hass):
    def report(task: asyncio.Task) -> None:
        status = "ok"
        if task.cancelled():
            status = "outcome_unknown"
        elif (error := task.exception()) is not None:
            status = "failed"
            _LOGGER.error(
                "Post-commit runtime reconciliation failed after response: %s",
                name,
                exc_info=error,
            )
        elif isinstance(task.result(), dict):
            status = str(task.result().get("status") or "ok")
        if hass is not None:
            hass.bus.async_fire(
                "home_alarm_runtime_application",
                {"component": name, "status": status},
            )

    return report


def current_specialized_operation() -> dict | None:
    """Return request-local commit metadata for specialized persistence."""
    if _SPECIALIZED_OPERATION_OWNER.get() is not asyncio.current_task():
        return None
    value = _SPECIALIZED_OPERATION_CONTEXT.get()
    return copy.deepcopy(value) if isinstance(value, dict) else None


async def _run_post_commit_callbacks(request, response):
    callbacks = request.pop(POST_COMMIT_CALLBACKS, [])
    if not callbacks or getattr(response, "status", 200) >= 400:
        return response
    results = {}
    response_patch = {}
    for item in callbacks:
        name, callback, *options = item
        background = bool(options[0]) if options else False
        required = bool(options[1]) if len(options) > 1 else False
        if background and not required:
            async def run_background(
                callback=callback,
                name=name,
                hass=request.app.get("hass"),
            ):
                status = "ok"
                try:
                    callback_result = await _run_bounded_post_commit(
                        callback,
                        timeout=BACKGROUND_POST_COMMIT_TIMEOUT_SECONDS,
                    )
                    if isinstance(callback_result, dict):
                        status = str(callback_result.get("status") or "ok")
                except asyncio.TimeoutError:
                    status = "outcome_unknown"
                    _LOGGER.warning(
                        "Post-commit runtime reconciliation timed out: %s",
                        name,
                    )
                except Exception:
                    status = "failed"
                    _LOGGER.exception(
                        "Post-commit runtime reconciliation failed: %s",
                        name,
                    )
                if hass is not None:
                    hass.bus.async_fire(
                        "home_alarm_runtime_application",
                        {"component": name, "status": status},
                    )

            hass = request.app.get("hass")
            if hass is not None and hasattr(hass, "async_create_task"):
                hass.async_create_task(
                    run_background(),
                    f"home_alarm post-commit {name}",
                )
            else:
                asyncio.create_task(run_background())
            results[name] = "scheduled"
            continue
        try:
            callback_result = await _run_bounded_post_commit(
                callback,
                timeout=(
                    BACKGROUND_POST_COMMIT_TIMEOUT_SECONDS if required
                    else POST_COMMIT_TIMEOUT_SECONDS
                ),
                on_late=_report_late_post_commit_result(
                    name, getattr(request, "app", {}).get("hass"),
                ),
            )
            callback_status = (
                str(callback_result.get("status") or "ok")
                if isinstance(callback_result, dict) else "ok"
            )
            results[name] = callback_status if callback_status in {
                "ok", "partial_failure", "failed", "outcome_unknown", "unavailable",
                "disabled",
            } else "failed"
            if isinstance(callback_result, dict):
                patch = callback_result.get("response_patch")
                if isinstance(patch, dict):
                    response_patch.update(copy.deepcopy(patch))
        except asyncio.TimeoutError:
            # The shielded callback keeps running; report pending instead of
            # blocking the HTTP response for the remainder of the reload.
            results[name] = "outcome_unknown" if required else "pending"
            _LOGGER.warning(
                "Post-commit runtime reconciliation still running: %s", name
            )
        except Exception:
            results[name] = "failed"
            _LOGGER.exception("Post-commit runtime reconciliation failed: %s", name)
    payload = _response_json(response)
    if payload:
        payload.update(response_patch)
        incomplete = any(
            status in {
                "failed", "partial_failure", "outcome_unknown", "unavailable", "disabled",
            }
            for status in results.values()
        )
        if incomplete and payload.get("result") in {"ok", "success"}:
            payload["result"] = "partial_failure"
        payload["runtime_application"] = {
            "status": (
                "failed" if "failed" in results.values()
                else "outcome_unknown" if "outcome_unknown" in results.values()
                else "unavailable" if "unavailable" in results.values()
                else "partial_failure" if "partial_failure" in results.values()
                else "disabled" if "disabled" in results.values()
                else "pending" if "pending" in results.values()
                else "scheduled" if "scheduled" in results.values()
                else "ok"
            ),
            "components": results,
        }
        return _replace_json_response(response, payload)
    return response


def _response_json(response) -> dict:
    try:
        payload = json.loads(response.body.decode("utf-8"))
    except (AttributeError, UnicodeDecodeError, json.JSONDecodeError):
        payload = {}
    return payload if isinstance(payload, dict) else {}


def _replace_json_response(response, payload: dict):
    replacement = web.json_response(payload, status=getattr(response, "status", 200))
    for key, value in getattr(response, "headers", {}).items():
        if key.lower() not in {"content-type", "content-length"}:
            replacement.headers[key] = value
    return replacement


def _install_sanitized_request_body(request, body: dict) -> None:
    sanitized = copy.deepcopy(body)
    for key in ("panel_write_contract", "base_revision"):
        sanitized.pop(key, None)
    request._read_bytes = json.dumps(
        sanitized, separators=(",", ":"), ensure_ascii=True
    ).encode("utf-8")

def _editing_policy(storage) -> str:
    cfg = storage.get_config_lock()
    authorizers = []
    for user in storage.data.get("users", []):
        if not isinstance(user, dict) or user.get("role") != "admin":
            continue
        authorizers.append({key: user.get(key) for key in (
            "id", "role", "enabled", "pin_hash", "temporary_access",
        )})
    authorizers.sort(key=lambda item: str(item.get("id") or ""))
    policy = {
        "lock": {key: cfg.get(key) for key in ("enabled", "unlock_method", "password_hash")},
        "authorizers": authorizers,
    }
    return hashlib.sha256(json.dumps(policy, sort_keys=True, default=str).encode()).hexdigest()

def _editing_grants(storage) -> dict:
    grants = getattr(storage, "_config_editing_grants", None)
    if grants is None:
        grants = storage._config_editing_grants = {}
    now = time.monotonic()
    for key, grant in list(grants.items()):
        if grant["expires"] <= now:
            grants.pop(key, None)
    return grants

def _editing_grant_valid(request, storage, body) -> bool:
    auth = body.get(AUTH_FIELD)
    if not isinstance(auth, dict):
        return False
    token = auth.get("grant")
    if not isinstance(token, str) or not 32 <= len(token) <= 256:
        return False
    grant = _editing_grants(storage).get(hashlib.sha256(token.encode()).hexdigest())
    return bool(grant and grant["ha_user_id"] == request["hass_user"].id
                and grant["panel_id"] == auth.get("panel_id")
                and grant["policy"] == _editing_policy(storage))

async def async_config_editing_grant(request):
    user = request["hass_user"]
    if not getattr(user, "is_admin", False):
        return _json({"error": "permission_denied"}, status=403)
    storage = _get_storage(request)
    if storage is None:
        return _json({"error": "storage_unavailable"}, status=503)
    body = await _request_json(request)
    panel_id = body.get("panel_id")
    if not isinstance(panel_id, str) or not 16 <= len(panel_id) <= 128:
        return _json({"error": "invalid_panel_id"}, status=400)
    async with config_lock_transaction(request, storage):
        grants = _editing_grants(storage)
        if body.get("action") == "revoke":
            for key, grant in list(grants.items()):
                if grant["ha_user_id"] == user.id and grant["panel_id"] == panel_id:
                    grants.pop(key, None)
            return _json({"ok": True})
        if body.get("action") != "unlock" or not _extract_auth(body)[0]:
            return _json({"error": "config_locked"}, status=423)
        # Existing grants cannot authorize minting a new five-minute window.
        if isinstance(body.get(AUTH_FIELD), dict) and body[AUTH_FIELD].get("grant"):
            return _json({"error": "config_locked"}, status=423)
        if not storage.get_config_lock().get("enabled"):
            return _json({"error": "config_lock_not_enabled"}, status=409)
        blocked = await async_require_config_change_authorized(request, action_id="config_editing_unlock")
        if blocked is not None:
            return blocked
        for key, grant in list(grants.items()):
            if grant["ha_user_id"] == user.id and grant["panel_id"] == panel_id:
                grants.pop(key, None)
        if len(grants) >= 128:
            return _json({"error": "config_editing_grant_limit"}, status=429)
        token = secrets.token_urlsafe(32)
        grants[hashlib.sha256(token.encode()).hexdigest()] = {
            "ha_user_id": user.id, "panel_id": panel_id,
            "policy": _editing_policy(storage),
            "expires": time.monotonic() + EDITING_GRANT_SECONDS,
        }
        return _json({"grant": token, "expires_at": (
            utcnow() + timedelta(seconds=EDITING_GRANT_SECONDS)).isoformat()})


def _json(payload: dict, status: int = 200):
    return web.json_response(payload, status=status)


def _configuration_failure_response(
    *,
    action_id: str,
    error: Exception,
    rolled_back: bool,
    committed: bool,
    revision: int | None,
):
    """Log an unexpected mutation failure and return a safe JSON contract."""

    correlation_id = uuid.uuid4().hex[:12]
    _LOGGER.exception(
        "Protected configuration mutation failed [%s] for %s",
        correlation_id,
        action_id,
        exc_info=error,
    )
    code = (
        "configuration_committed_runtime_degraded"
        if committed
        else "configuration_update_failed"
    )
    return _json(
        {
            "ok": False,
            "error": code,
            "code": code,
            "correlation_id": correlation_id,
            "retryable": not committed,
            "rolled_back": rolled_back,
            "committed": committed,
            "revision": revision,
        },
        status=500,
    )


def _get_storage(request):
    hass = request.app.get("hass")
    storage = hass.data.get(DOMAIN, {}).get("storage") if hass else None
    # During an integration reload the storage object exists before its data does.
    if storage is not None and getattr(storage, "data", {}) is None:
        return None
    return storage


@asynccontextmanager
async def config_lock_transaction(request, storage):
    """Reuse the request transaction installed by Config Lock."""
    if storage is None:
        yield
        return
    if request.get(CONFIG_LOCK_TRANSACTION_FLAG):
        if not current_config_transaction():
            raise RuntimeError("configuration transaction marker has no lock owner")
        yield
        return
    async with storage_config_transaction(storage):
        request[CONFIG_LOCK_TRANSACTION_FLAG] = True
        try:
            yield
        finally:
            request.pop(CONFIG_LOCK_TRANSACTION_FLAG, None)


def _seconds_until(value: str | None) -> int:
    if not value:
        return 0
    when = parse_datetime(value)
    if when is None:
        return 0
    if when.tzinfo is None:
        when = when.replace(tzinfo=timezone.utc)
    delta = when - utcnow()
    return max(0, math.ceil(delta.total_seconds()))


async def _request_json(request) -> dict:
    try:
        body = await request.json()
    except Exception:
        body = {}
    return body if isinstance(body, dict) else {}


def _audit(storage, *, user: dict | None, action: str, result: str, action_id: str | None, method: str | None = None):
    now = utcnow()
    day = now.date().isoformat()
    entry = {
        "ts": now.isoformat(timespec="milliseconds"),
        "user_id": user.get("id") if user else None,
        "user_name": user.get("name") if user else None,
        "action": action,
        "result": result,
        "details": action_id,
    }
    if method:
        entry["method"] = method
    invalidate = getattr(storage, "_touch_mobile_activity", None)
    if callable(invalidate):
        invalidate()
    storage.data.setdefault("user_activity_log", {}).setdefault(day, []).append(entry)
    note = getattr(storage, "record_history_rows", None)
    if callable(note):
        note(("user_activity_log", day))
    prune = getattr(storage, "_prune_user_activity", None)
    if callable(prune):
        prune()
    return entry


def _rollback_config_lock_bookkeeping(storage, snapshot, audit_entry=None) -> None:
    """Undo Config Lock auth mutations without wiping concurrent activity logs.

    Save failure must rewind ``config_lock`` counters/lockout. The audit row for
    this attempt is dropped by identity; any other ``user_activity_log`` appends
    that landed during the await are kept.
    """
    invalidate = getattr(storage, "_touch_mobile_activity", None)
    if callable(invalidate):
        invalidate()
    restore_mapping_roots_in_place(storage.data, snapshot, ("config_lock",))
    if not isinstance(audit_entry, dict):
        return
    log = storage.data.get("user_activity_log")
    if not isinstance(log, dict):
        return
    for day, entries in list(log.items()):
        if not isinstance(entries, list):
            continue
        for index in range(len(entries) - 1, -1, -1):
            if entries[index] is audit_entry:
                note = getattr(storage, "record_history_change", None)
                if callable(note):
                    note(("user_activity_log", day, index), operation="delete")
                del entries[index]
                if not entries:
                    if callable(note):
                        note(("user_activity_log", day), operation="delete")
                    log.pop(day, None)
                return


def _extract_auth(body: dict) -> tuple[str | None, str]:
    auth = body.get(AUTH_FIELD)
    if isinstance(auth, dict):
        secret = str(auth.get("secret") or "")
        method = str(auth.get("method") or "auto").strip().lower() or "auto"
        return (secret or None, method)
    secret = str(body.get("config_lock_secret") or "")
    if secret:
        method = str(body.get("config_lock_method") or "auto").strip().lower() or "auto"
        return secret, method
    # Existing sensitive config updates already send admin PIN in this field.
    # Accept it as a per-change Config Lock authorization too.
    pin = str(body.get("pin") or "")
    if pin:
        return pin, "admin_pin"
    return None, "auto"


def _section_is_incident_security_exception(request, body: dict) -> bool:
    if request.path != "/api/home_alarm/config/update":
        return False
    return str(body.get("section") or "").strip() in SOS_INCIDENT_SECTIONS


def _method_allowed(configured: str, requested: str) -> bool:
    if requested in {"", "auto"}:
        return True
    if configured == "admin_pin_or_password":
        return requested in {"admin_pin", "password"}
    return requested == configured


def config_lock_methods(storage) -> list[str]:
    """Secrets the current Config Lock accepts, or [] when it is off."""
    cfg = storage.get_config_lock()
    if not cfg.get("enabled"):
        return []
    configured = str(cfg.get("unlock_method") or "admin_pin_or_password")
    methods = []
    if configured in {"admin_pin", "admin_pin_or_password"}:
        methods.append("admin_pin")
    if configured in {"password", "admin_pin_or_password"} and cfg.get("password_hash"):
        methods.append("password")
    return methods


def config_lock_policy_digest(storage) -> str:
    """Changes whenever Config Lock or the set of administrators changes."""
    return _editing_policy(storage)


async def async_authorize_config_lock_secret(
    storage, secret: str, requested_method: str, action_id: str, *, find_admin_by_password=None
) -> dict:
    """Check one Config Lock secret with the lock's own lockout and audit.

    Shared by panel requests and the RUBISE app, so a secret tried from a
    phone counts against the same failure budget as one typed in the panel.
    ``find_admin_by_password`` is given only by the app, for an administrator's
    app password typed where the lock accepts an admin PIN.
    Returns ``ok``, ``admin_user``, ``method``, ``error`` and ``retry_after``.
    """
    cfg = storage.get_config_lock()
    retry_after = _seconds_until(cfg.get("lockout_until"))
    if retry_after > 0:
        return {"ok": False, "error": "config_lock_locked_out", "retry_after": retry_after}
    secret = str(secret or "")
    password_admin = None
    if secret and len(secret) <= MAX_CONFIG_LOCK_SECRET_LENGTH:
        if find_admin_by_password is not None:
            password_admin = await find_admin_by_password(secret)
        else:
            await async_prime_pin(storage, secret, "admins", "config_lock", ignore_lockout=True)
        # Another wrong secret may have locked it while this one was hashed.
        cfg = storage.get_config_lock()
        retry_after = _seconds_until(cfg.get("lockout_until"))
        if retry_after > 0:
            return {"ok": False, "error": "config_lock_locked_out", "retry_after": retry_after}
    configured_method = str(cfg.get("unlock_method") or "admin_pin_or_password")
    admin_user = None
    authorized_method = None
    if secret and len(secret) <= MAX_CONFIG_LOCK_SECRET_LENGTH and _method_allowed(configured_method, requested_method):
        if find_admin_by_password is not None:
            admin_user = password_admin if requested_method == "admin_pin" else None
            if admin_user:
                authorized_method = "admin_password"
        elif requested_method in {"auto", "admin_pin"}:
            admin_user = storage.find_authorized_admin_by_pin(secret)
            if admin_user:
                authorized_method = "admin_pin"
        if authorized_method is None and requested_method in {"auto", "password"}:
            if configured_method in {"admin_pin_or_password", "password"} and storage.verify_config_lock_password(secret):
                authorized_method = "password"

    bookkeeping_snapshot = snapshot_mapping_roots(storage.data, ("config_lock",))
    if authorized_method:
        cfg["failed_attempts"] = 0
        cfg["lockout_until"] = None
        cfg["last_authorized_at"] = utcnow().isoformat(timespec="seconds")
        cfg["last_authorized_action"] = action_id
        audit_entry = _audit(
            storage,
            user=admin_user,
            action="config_lock_change_authorized",
            result="success",
            action_id=action_id,
            method=authorized_method,
        )
        try:
            await storage.save(emit_config_changed=False)
        except BaseException:
            _rollback_config_lock_bookkeeping(
                storage, bookkeeping_snapshot, audit_entry
            )
            raise
        return {"ok": True, "admin_user": admin_user, "method": authorized_method}

    cfg["failed_attempts"] = int(cfg.get("failed_attempts") or 0) + 1
    if cfg["failed_attempts"] >= MAX_FAILED_ATTEMPTS:
        cfg["lockout_until"] = (utcnow() + timedelta(seconds=LOCKOUT_SECONDS)).isoformat(timespec="seconds")
    audit_entry = _audit(
        storage,
        user=None,
        action="config_lock_failed_authorization",
        result="failure",
        action_id=action_id,
        method=requested_method,
    )
    try:
        await storage.save(emit_config_changed=False)
    except BaseException:
        _rollback_config_lock_bookkeeping(
            storage, bookkeeping_snapshot, audit_entry
        )
        raise
    retry_after = _seconds_until(cfg.get("lockout_until"))
    return {"ok": False, "error": "config_lock_invalid_secret", "retry_after": max(0, retry_after)}


async def async_require_config_change_authorized(request, action_id: str | None = None):
    """Return a JSON error response when Config Lock blocks a mutating request."""
    if str(request.method).upper() not in MUTATION_METHODS:
        return None
    try:
        hass_user = request["hass_user"]
    except (KeyError, TypeError):
        hass_user = None
    if not getattr(hass_user, "is_admin", False):
        return _json({
            "ok": False,
            "error": "permission_denied",
            "message": "Home Assistant administrator permission is required.",
        }, status=403)
    storage = _get_storage(request)
    if storage is None:
        return _json({
            "ok": False,
            "error": "storage_unavailable",
            "message": "Configuration storage is unavailable.",
        }, status=503)
    cfg = storage.get_config_lock()
    if not cfg.get("enabled"):
        return None

    body = await _request_json(request)
    if _section_is_incident_security_exception(request, body):
        return None

    action_id = action_id or f"{request.method} {request.path}"
    retry_after = _seconds_until(cfg.get("lockout_until"))
    if retry_after > 0:
        return _json({
            "ok": False,
            "error": "config_lock_locked_out",
            "message": "Configuration changes are temporarily locked after failed attempts.",
            "retry_after": retry_after,
            "action_id": action_id,
        }, status=423)

    secret, requested_method = _extract_auth(body)
    if _editing_grant_valid(request, storage, body):
        return None
    if not secret:
        return _json({
            "ok": False,
            "error": "config_locked",
            "message": "Configuration Lock authorization is required for this change.",
            "action_id": action_id,
            "methods": ["admin_pin", "password"] if cfg.get("password_hash") else ["admin_pin"],
        }, status=423)

    outcome = await async_authorize_config_lock_secret(
        storage, secret, requested_method, action_id
    )
    if outcome["ok"]:
        return None
    payload = {
        "ok": False,
        "error": "config_lock_invalid_secret",
        "message": "The Config Lock authorization was not accepted.",
        "action_id": action_id,
    }
    if outcome.get("retry_after"):
        payload["retry_after"] = outcome["retry_after"]
    return _json(payload, status=403)


async def async_require_trusted_service_caller(
    hass,
    call,
    action_id: str,
) -> None:
    """Allow integration/system calls and HA administrator service calls only.

    Hardware integrations and automations run without a user id. A service
    call carrying a Home Assistant user id is an interactive/API-originated
    call and must not be allowed to impersonate a trusted alarm peripheral.
    """
    from homeassistant.exceptions import HomeAssistantError

    context = getattr(call, "context", None)
    user_id = getattr(context, "user_id", None)
    if not user_id:
        return
    hass_user = await hass.auth.async_get_user(user_id)
    if getattr(hass_user, "is_admin", False):
        return
    raise HomeAssistantError(
        f"Home Assistant administrator permission is required for {action_id}."
    )


async def async_require_service_config_change_authorized(
    hass,
    call,
    storage,
    action_id: str,
) -> None:
    """Require an HA administrator and Config Lock secret for a config service."""
    from homeassistant.exceptions import HomeAssistantError

    context = getattr(call, "context", None)
    user_id = getattr(context, "user_id", None)
    hass_user = await hass.auth.async_get_user(user_id) if user_id else None
    if not getattr(hass_user, "is_admin", False):
        raise HomeAssistantError(
            "Home Assistant administrator permission is required for this configuration service."
        )

    cfg = storage.get_config_lock()
    if not cfg.get("enabled"):
        return

    retry_after = _seconds_until(cfg.get("lockout_until"))
    if retry_after > 0:
        raise HomeAssistantError(
            f"Configuration changes are temporarily locked; retry in {retry_after} seconds."
        )

    data = call.data if isinstance(getattr(call, "data", None), dict) else {}
    secret, requested_method = _extract_auth(data)
    if not secret:
        raise HomeAssistantError(
            "Config Lock authorization is required; provide config_lock_secret."
        )
    if len(secret) <= MAX_CONFIG_LOCK_SECRET_LENGTH:
        await async_prime_pin(storage, secret, "admins", "config_lock", ignore_lockout=True)
        # Another wrong secret may have locked it while this one was hashed.
        cfg = storage.get_config_lock()
        retry_after = _seconds_until(cfg.get("lockout_until"))
        if retry_after > 0:
            raise HomeAssistantError(
                f"Configuration changes are temporarily locked; retry in {retry_after} seconds."
            )

    configured_method = str(cfg.get("unlock_method") or "admin_pin_or_password")
    authorized_method = None
    if len(secret) <= MAX_CONFIG_LOCK_SECRET_LENGTH and _method_allowed(configured_method, requested_method):
        if requested_method in {"auto", "admin_pin"} and storage.find_authorized_admin_by_pin(secret):
            authorized_method = "admin_pin"
        if (
            authorized_method is None
            and requested_method in {"auto", "password"}
            and configured_method in {"admin_pin_or_password", "password"}
            and storage.verify_config_lock_password(secret)
        ):
            authorized_method = "password"

    audit_user = {
        "id": str(getattr(hass_user, "id", user_id) or user_id),
        "name": str(getattr(hass_user, "name", "Home Assistant administrator")),
    }
    bookkeeping_snapshot = snapshot_mapping_roots(storage.data, ("config_lock",))
    if authorized_method:
        cfg["failed_attempts"] = 0
        cfg["lockout_until"] = None
        cfg["last_authorized_at"] = utcnow().isoformat(timespec="seconds")
        cfg["last_authorized_action"] = action_id
        audit_entry = _audit(
            storage,
            user=audit_user,
            action="config_lock_change_authorized",
            result="success",
            action_id=action_id,
            method=authorized_method,
        )
        try:
            await storage.save(emit_config_changed=False)
        except BaseException:
            _rollback_config_lock_bookkeeping(
                storage, bookkeeping_snapshot, audit_entry
            )
            raise
        return

    cfg["failed_attempts"] = int(cfg.get("failed_attempts") or 0) + 1
    if cfg["failed_attempts"] >= MAX_FAILED_ATTEMPTS:
        cfg["lockout_until"] = (
            utcnow() + timedelta(seconds=LOCKOUT_SECONDS)
        ).isoformat(timespec="seconds")
    audit_entry = _audit(
        storage,
        user=audit_user,
        action="config_lock_failed_authorization",
        result="failure",
        action_id=action_id,
        method=requested_method,
    )
    try:
        await storage.save(emit_config_changed=False)
    except BaseException:
        _rollback_config_lock_bookkeeping(
            storage, bookkeeping_snapshot, audit_entry
        )
        raise
    raise HomeAssistantError("The Config Lock authorization was not accepted.")

def wrap_config_lock_view_class(view_cls: type, *, protect: bool = True) -> type:
    if not protect or getattr(view_cls, "config_lock_exempt", False):
        return view_cls
    if getattr(view_cls, "_config_lock_wrapped", False):
        return view_cls

    for method_name in ("post", "put", "patch", "delete"):
        original = getattr(view_cls, method_name, None)
        if original is None:
            continue

        @functools.wraps(original)
        # URL parameters (e.g. ``{target_id}``) arrive as keyword arguments
        # and must reach the view, or aiohttp raises a TypeError (HTTP 500).
        async def wrapped(self, request, *args, __original: Callable = original,
                          __method_name: str = method_name, **kwargs):
            exempt_actions = frozenset(
                getattr(view_cls, "config_lock_exempt_actions", ()) or ()
            )
            if exempt_actions and __method_name in {"post", "put", "patch"}:
                action = ""
                try:
                    payload = await request.json()
                    if isinstance(payload, dict):
                        action = str(payload.get("action") or "").strip()
                except Exception:
                    action = ""
                if action in exempt_actions:
                    return await __original(self, request, *args, **kwargs)

            action_id = f"{request.method} {getattr(self, 'url', request.path)}"

            async def authorize_and_invoke():
                blocked = await async_require_config_change_authorized(
                    request, action_id=action_id
                )
                if blocked is not None:
                    return blocked
                storage = _get_storage(request)
                if storage is None:
                    try:
                        return await __original(self, request, *args, **kwargs)
                    except asyncio.CancelledError:
                        raise
                    except web.HTTPException:
                        raise
                    except Exception as err:
                        return _configuration_failure_response(
                            action_id=action_id,
                            error=err,
                            rolled_back=False,
                            committed=False,
                            revision=None,
                        )

                contract_body = await _request_json(request)
                if (
                    request.path != "/api/home_alarm/config/update"
                    and _requires_specialized_contract(request.path, contract_body)
                    and contract_body.get("panel_write_contract") != PANEL_WRITE_CONTRACT
                ):
                    return _json({
                        "error": "panel_update_required",
                        "code": "panel_update_required",
                    }, status=409)
                specialized_contract = (
                    request.path != "/api/home_alarm/config/update"
                    and contract_body.get("panel_write_contract") == PANEL_WRITE_CONTRACT
                )
                operation_id = ""
                fingerprint_scope = ""
                receipt_intent: dict = {}
                actor_id = str(getattr(request.get("hass_user"), "id", "") or "")
                if specialized_contract:
                    operation_id = contract_body.get("operation_id") or ""
                    if (
                        not isinstance(operation_id, str)
                        or not 8 <= len(operation_id) <= 128
                    ):
                        return _json({"error": "invalid_operation_id"}, status=400)
                    try:
                        base_revision = int(contract_body.get("base_revision"))
                    except (TypeError, ValueError):
                        return _json(
                            {"error": "base_revision must be an integer"},
                            status=400,
                        )
                    fingerprint_scope, receipt_intent = _specialized_intent(
                        request, contract_body
                    )
                    rf_runtime = getattr(storage, "_rf_runtime", None)
                    if rf_runtime is not None and rf_runtime.metrics["activation_pending"]:
                        await rf_runtime.resolve_control(await storage._store.async_load())
                    try:
                        receipt = panel_operations.lookup(
                            storage,
                            actor_id,
                            operation_id,
                            fingerprint_scope,
                            receipt_intent,
                        )
                    except ValueError as error:
                        code = str(error)
                        return _json(
                            {"error": code, "code": code},
                            status=409 if code == "operation_id_reused" else 503,
                        )
                    # Replay and stale responses omit the snapshot; the wrapper
                    # attaches it once the configuration lock is released.
                    if receipt is not None:
                        outcome = dict(receipt.get("outcome") or {})
                        outcome.pop("snapshot", None)
                        return _json({
                            "result": "ok",
                            "replayed": True,
                            "commit": {
                                "operation_id": operation_id,
                                "committed_revision": int(receipt.get("revision") or 0),
                                "affected_domains": sorted(_specialized_domains(request.path)),
                                "replayed": True,
                            },
                            "sync": storage.get_panel_sync_state(),
                            **outcome,
                        })
                    current_sync = storage.get_panel_sync_state()
                    if base_revision != int(current_sync.get("revision") or 0):
                        return _json({
                            "error": "Configuration changed in another panel.",
                            "code": STALE_CONFIG_REVISION,
                            "sync": current_sync,
                        }, status=409)

                # Authorization is intentionally outside this snapshot: a
                # successful Config Lock audit is itself durable state. The
                # endpoint mutation that follows must either commit a new panel
                # revision or leave the canonical in-memory configuration as it
                # was when the endpoint began.
                original = configuration_snapshot(storage.data)
                get_sync = getattr(storage, "get_panel_sync_state", None)
                original_revision = (
                    int(get_sync().get("revision") or 0)
                    if callable(get_sync)
                    else None
                )

                if specialized_contract:
                    predicted_revision = int(original_revision or 0) + 1
                    panel_operations.stage(
                        storage,
                        actor_id,
                        operation_id,
                        fingerprint_scope,
                        receipt_intent,
                        predicted_revision,
                    )
                    append_audit = getattr(storage, "append_config_audit", None)
                    if (
                        callable(append_audit)
                        and not getattr(view_cls, "specialized_audit_owned", False)
                    ):
                        append_audit(
                            category=next(iter(_specialized_domains(request.path))),
                            action=str(contract_body.get("action") or "updated"),
                            target_type="panel_api",
                            target_id=request.path,
                            actor={
                                "ha_user_id": actor_id,
                                "method": "panel_atomic_commit",
                            },
                            metadata={
                                "operation_id": operation_id,
                                "method": request.method.upper(),
                                "path": request.path,
                            },
                        )
                    # Domain handlers retain their payload contract. Shared
                    # transaction metadata is consumed at this boundary.
                    _install_sanitized_request_body(request, contract_body)

                def current_revision() -> int | None:
                    return (
                        int(get_sync().get("revision") or 0)
                        if callable(get_sync)
                        else original_revision
                    )

                def rollback_if_uncommitted() -> bool:
                    invalidate = getattr(storage, "_touch_mobile_activity", None)
                    if callable(invalidate):
                        invalidate()
                    revision = current_revision()
                    if revision != original_revision:
                        # A durable receipt proves that a revision change was
                        # committed. Without one, cancellation or a failed
                        # Store write must not leave the staged candidate live.
                        if specialized_contract:
                            try:
                                committed_receipt = panel_operations.outcome(
                                    storage, actor_id, operation_id
                                )
                            except ValueError:
                                committed_receipt = None
                            if (
                                committed_receipt is not None
                                and int(committed_receipt.get("revision") or 0)
                                == int(revision or 0)
                            ):
                                return False
                        else:
                            return False
                        if specialized_contract:
                            _restore_specialized_snapshot(
                                storage,
                                original,
                                _specialized_domains(request.path),
                            )
                        else:
                            _restore_configuration_snapshot(
                                storage.data, original
                            )
                        return True
                    # restore_mapping_in_place keeps concurrent RUBISE App
                    # registrations that were written without this lock.
                    if specialized_contract:
                        _restore_specialized_snapshot(
                            storage,
                            original,
                            _specialized_domains(request.path),
                        )
                    else:
                        _restore_configuration_snapshot(storage.data, original)
                    return True

                pending_key = (actor_id, operation_id) if specialized_contract else None
                pending_operations = getattr(storage, "_panel_pending_operations", None)
                if pending_operations is None:
                    pending_operations = storage._panel_pending_operations = set()
                if pending_key:
                    pending_operations.add(pending_key)

                def clear_pending() -> None:
                    if pending_key:
                        pending_operations.discard(pending_key)

                operation_context_token = None
                operation_owner_token = None
                if specialized_contract:
                    operation_context_token = _SPECIALIZED_OPERATION_CONTEXT.set({
                        "operation_id": operation_id,
                        "base_revision": base_revision,
                        "domains": sorted(_specialized_domains(request.path)),
                    })
                    operation_owner_token = _SPECIALIZED_OPERATION_OWNER.set(
                        asyncio.current_task()
                    )
                try:
                    response = await __original(self, request, *args, **kwargs)
                except asyncio.CancelledError:
                    if operation_context_token is not None:
                        _SPECIALIZED_OPERATION_CONTEXT.reset(operation_context_token)
                        _SPECIALIZED_OPERATION_OWNER.reset(operation_owner_token)
                    clear_pending()
                    rollback_if_uncommitted()
                    raise
                except web.HTTPException:
                    if operation_context_token is not None:
                        _SPECIALIZED_OPERATION_CONTEXT.reset(operation_context_token)
                        _SPECIALIZED_OPERATION_OWNER.reset(operation_owner_token)
                    clear_pending()
                    rollback_if_uncommitted()
                    raise
                except Exception as err:
                    if operation_context_token is not None:
                        _SPECIALIZED_OPERATION_CONTEXT.reset(operation_context_token)
                        _SPECIALIZED_OPERATION_OWNER.reset(operation_owner_token)
                    clear_pending()
                    rolled_back = rollback_if_uncommitted()
                    revision = current_revision()
                    return _configuration_failure_response(
                        action_id=action_id,
                        error=err,
                        rolled_back=rolled_back,
                        committed=(
                            not rolled_back
                            and original_revision is not None
                            and revision != original_revision
                        ),
                        revision=revision,
                    )
                if operation_context_token is not None:
                    _SPECIALIZED_OPERATION_CONTEXT.reset(operation_context_token)
                    _SPECIALIZED_OPERATION_OWNER.reset(operation_owner_token)
                if getattr(response, "status", 200) >= 400:
                    clear_pending()
                    rollback_if_uncommitted()
                    return response
                if specialized_contract:
                    try:
                        revision = current_revision()
                        if revision == original_revision:
                            await storage.save(
                                emit_config_changed=True,
                                changed_domains=_specialized_domains(request.path),
                                change_source="specialized_panel_api",
                                operation_id=operation_id,
                            )
                            revision = current_revision()
                        payload = _response_json(response)
                        payload.update({
                            "commit": {
                                "operation_id": operation_id,
                                "committed_revision": int(revision or 0),
                                "affected_domains": sorted(_specialized_domains(request.path)),
                                "replayed": False,
                            },
                            "sync": storage.get_panel_sync_state(),
                        })
                        return _replace_json_response(response, payload)
                    finally:
                        clear_pending()
                clear_pending()
                return response

            # Reject non-admin callers before they can occupy the global
            # transaction lock or reach secret verification.
            try:
                hass_user = request["hass_user"]
            except (KeyError, TypeError):
                hass_user = None
            if not getattr(hass_user, "is_admin", False):
                return await authorize_and_invoke()

            storage = _get_storage(request)
            transaction_flag = CONFIG_LOCK_TRANSACTION_FLAG
            if storage is None or request.get(transaction_flag):
                return await authorize_and_invoke()
            # Read the body before waiting for the lock: once the sender has
            # left, a body that was not read yet is gone.
            await _request_json(request)
            async with storage_config_transaction(storage):
                request[transaction_flag] = True
                try:
                    response = await authorize_and_invoke()
                finally:
                    request.pop(transaction_flag, None)
            response = await attach_commit_snapshot(
                request, storage, response
            )
            return await _run_post_commit_callbacks(request, response)
        setattr(view_cls, method_name, wrapped)

    view_cls._config_lock_wrapped = True
    return view_cls


def register_config_lock_view(hass, view_or_cls: Any, *, protect: bool = True) -> None:
    from .mobile_panel_access import wrap_app_panel_access_view_class

    view_cls = view_or_cls if isinstance(view_or_cls, type) else type(view_or_cls)
    wrap_config_lock_view_class(view_cls, protect=protect)
    # In-app panel access is decided before Config Lock runs.
    wrap_app_panel_access_view_class(view_cls)
    # Outermost: a change that arrived is completed even if its sender leaves.
    finish_requests(view_cls)
    hass.http.register_view(view_or_cls)
