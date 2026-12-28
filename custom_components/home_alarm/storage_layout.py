"""Versioned split persistence for configuration and high-volume history."""
from __future__ import annotations

import asyncio
import copy
import hashlib
import json
import logging
import secrets
import shutil
import time
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

from .const import DEFAULT_MODES
from .durable_store import DurableStore as Store

from .history_journal import HistoryJournal, HistoryMutations, JournalMaintenance

_LOGGER = logging.getLogger(__name__)


LAYOUT_VERSION = 2
LOGICAL_SCHEMA_VERSION = 1
HISTORY_SCHEMA_VERSION = 1
HISTORY_STORE_KEY = "home_alarm_history_storage"
HISTORY_STORE_VERSION = 1
HISTORY_HEAD_STORE_KEY = "home_alarm_history_head"
HISTORY_HEAD_STORE_VERSION = 1
MIGRATION_STORE_KEY = "home_alarm_storage_layout_migration"
MIGRATION_STORE_VERSION = 1
RECOVERY_STORE_KEY = "home_alarm_storage_layout_recovery"
RECOVERY_STORE_VERSION = 1
CLEANUP_STORE_KEY = "home_alarm_history_cleanup"
CLEANUP_STORE_VERSION = 1
MAX_PENDING_HISTORY_CLEANUP = 4096
_LAYOUT_OWNERS = {}

# Only payload-bearing paths live in the history store. Settings and active
# workflow state beside these paths remain part of the configuration commit.
HISTORY_PATHS: tuple[tuple[str, ...], ...] = (
    ("activity_log",),
    ("alarm_triggers",),
    ("user_activity_log",),
    ("sensor_stats",),
    ("credential_audit_log",),
    ("sos_audit_log",),
    ("phone_departure_history", "records"),
    ("phone_departure_history", "last_cleanup_at"),
    ("phone_departure_history", "capacity_warning"),
    ("notifications", "history", "records"),
    ("notifications", "history", "receipt_diagnostics"),
    ("notifications", "history", "last_cleanup_at"),
    ("rf_bridge", "bursts"),
    ("history", "purge_recovery", "snapshots"),
)

_MISSING = object()
_HISTORY_PATH_TREE: dict = {}
for _history_path in HISTORY_PATHS:
    _node = _HISTORY_PATH_TREE
    for _index, _key in enumerate(_history_path):
        if _index == len(_history_path) - 1:
            _node[_key] = None
        else:
            _node = _node.setdefault(_key, {})


def _now() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="seconds")


def _canonical(value: Any) -> bytes:
    return json.dumps(
        value, sort_keys=True, separators=(",", ":"), ensure_ascii=True
    ).encode("utf-8")


def checksum(value: Any) -> str:
    return hashlib.sha256(_canonical(value)).hexdigest()


def _get(root: dict, path: tuple[str, ...]) -> Any:
    node: Any = root
    for key in path:
        if not isinstance(node, dict) or key not in node:
            return _MISSING
        node = node[key]
    return node


def _set(root: dict, path: tuple[str, ...], value: Any) -> None:
    node = root
    for key in path[:-1]:
        child = node.get(key)
        if not isinstance(child, dict):
            child = {}
            node[key] = child
        node = child
    node[path[-1]] = copy.deepcopy(value)


def _delete(root: dict, path: tuple[str, ...]) -> None:
    node: Any = root
    for key in path[:-1]:
        if not isinstance(node, dict) or not isinstance(node.get(key), dict):
            return
        node = node[key]
    if isinstance(node, dict):
        node.pop(path[-1], None)


def history_payload(data: dict) -> dict:
    payload: dict = {}
    for path in HISTORY_PATHS:
        value = _get(data, path)
        if value is not _MISSING:
            _set(payload, path, value)
    return payload


def history_validation_payload(data: dict) -> dict:
    """Return schema-shape placeholders without copying historical records."""
    payload: dict = {}
    for path in HISTORY_PATHS:
        value = _get(data, path)
        if isinstance(value, list):
            shape = []
        elif isinstance(value, dict):
            shape = {}
        elif value is _MISSING:
            continue
        else:
            shape = copy.deepcopy(value)
        _set(payload, path, shape)
    return payload


def overlay_history_shapes(projection: dict, shapes: dict) -> dict:
    """Return validation input: ``projection`` plus history-shaped placeholders.

    Only the parent mappings on history paths are copied, so the projection
    (which is what gets saved) is never mutated and no history rows are copied.
    """
    result = dict(projection)
    copied = {id(result)}
    for path in HISTORY_PATHS:
        value = _get(shapes, path)
        if value is _MISSING:
            continue
        node = result
        for key in path[:-1]:
            child = node.get(key)
            if not isinstance(child, dict):
                child = {}
            elif id(child) not in copied:
                child = dict(child)
            copied.add(id(child))
            node[key] = child
            node = child
        node[path[-1]] = copy.deepcopy(value)
    return result


def _copy_without_history(value: Any, tree: dict | None) -> Any:
    """Deep-copy a mapping while skipping history-owned leaf paths."""
    if not isinstance(value, dict) or not tree:
        return copy.deepcopy(value)
    result = {}
    for key, child in value.items():
        if key not in tree:
            result[key] = copy.deepcopy(child)
            continue
        branch = tree[key]
        if branch is None:
            continue
        result[key] = _copy_without_history(child, branch)
    return result


def configuration_snapshot(data: dict) -> dict:
    """Return a config-only deep copy for rollback without history records.

    Rollback paths reapply live history through ``apply_history_payload``, so
    the snapshot must not carry activity logs, triggers, or delivery history.
    """
    if not isinstance(data, dict):
        return {}
    if (data.get("_storage_layout") or {}).get("version") == 4:
        from .rf_storage import configuration_rf
        tree = {**_HISTORY_PATH_TREE, "rf_bridge": None}
        result = _copy_without_history(data, tree)
        result["rf_bridge"] = configuration_rf(data.get("rf_bridge", {}))
        return result
    return _copy_without_history(data, _HISTORY_PATH_TREE)


def configuration_payload(data: dict, generation: str) -> dict:
    payload = configuration_snapshot(data)
    modes = data.get("modes")
    promoted_fields = {"enabled", "exit_delay", "entry_delay", "trigger_delay",
                       "watchdog_retrigger", "trigger_type", "zones", "excluded_sensors"}
    if isinstance(modes, dict) and DEFAULT_MODES.keys() <= modes.keys() and all(
            isinstance(mode, dict) and promoted_fields <= mode.keys() for mode in modes.values()):
        # These legacy duplicates no longer control fully promoted modes.
        # Exact migration/recovery sources are kept separately, untouched.
        payload.pop("armed_modes_policy", None)
        payload.pop("delays", None)
    layout_version = (data.get("_storage_layout") or {}).get("version")
    # Old releases treat unknown layouts carrying schema 1 as unsplit logical
    # data. A future physical config marker makes those readers fail closed.
    payload["schema_version"] = 2 if layout_version == 4 else LOGICAL_SCHEMA_VERSION
    payload["_storage_layout"] = {
        "version": layout_version if layout_version in {3, 4} else LAYOUT_VERSION,
        "history_schema_version": HISTORY_SCHEMA_VERSION,
        "history_generation": generation,
    }
    return payload


def compose(configuration: dict, history_document: dict) -> dict:
    payload = history_document.get("payload")
    if not isinstance(payload, dict):
        raise ValueError("history_payload_invalid")
    result = copy.deepcopy(configuration)
    for path in HISTORY_PATHS:
        value = _get(payload, path)
        if value is not _MISSING:
            _set(result, path, value)
    return result


def apply_history_payload(target: dict, payload: dict) -> None:
    """Restore only history-owned paths into an existing composed document."""
    for path in HISTORY_PATHS:
        value = _get(payload, path)
        if value is _MISSING:
            _delete(target, path)
        else:
            _set(target, path, value)


def _merge_runtime_delta(target: Any, baseline: Any, live: Any) -> Any:
    if isinstance(baseline, dict) and isinstance(live, dict):
        result = copy.deepcopy(target) if isinstance(target, dict) else {}
        for key, live_value in live.items():
            if key not in baseline:
                empty_baseline = {} if isinstance(live_value, dict) else (
                    [] if isinstance(live_value, list) else _MISSING
                )
                result[key] = _merge_runtime_delta(
                    result.get(key, _MISSING), empty_baseline, live_value
                )
                continue
            result[key] = _merge_runtime_delta(
                result.get(key, _MISSING), baseline[key], live_value
            )
        return result
    if isinstance(baseline, list) and isinstance(live, list):
        result = copy.deepcopy(target) if isinstance(target, list) else []
        overlap = min(len(baseline), len(live))
        while overlap and baseline[-overlap:] != live[:overlap]:
            overlap -= 1
        additions = live[overlap:] if overlap or not baseline else []
        for item in additions:
            if item not in result:
                result.append(copy.deepcopy(item))
        return result
    if live != baseline:
        return copy.deepcopy(live)
    return copy.deepcopy(target) if target is not _MISSING else copy.deepcopy(live)


def merge_history_runtime_delta(target: dict, baseline: dict, live: dict) -> dict:
    """Carry observations created during a restore into its staged target."""
    for path in HISTORY_PATHS:
        baseline_value = _get(baseline, path)
        live_value = _get(live, path)
        if baseline_value is _MISSING or live_value is _MISSING:
            if baseline_value is _MISSING and live_value is not _MISSING:
                target_value = _get(target, path)
                empty_baseline = {} if isinstance(live_value, dict) else (
                    [] if isinstance(live_value, list) else _MISSING
                )
                _set(
                    target,
                    path,
                    _merge_runtime_delta(target_value, empty_baseline, live_value),
                )
            continue
        target_value = _get(target, path)
        merged = _merge_runtime_delta(target_value, baseline_value, live_value)
        _set(target, path, merged)
    return target

def history_document(data: dict, generation: str, *, sequence: int = 0) -> dict:
    payload = history_payload(data)
    return {
        "schema_version": HISTORY_SCHEMA_VERSION,
        "generation": generation,
        "history_sequence": max(0, int(sequence)),
        "created_at": _now(),
        "payload_checksum": checksum(payload),
        "payload": payload,
    }


def validate_history_document(document: Any, generation: str) -> None:
    if not isinstance(document, dict):
        raise ValueError("history_store_missing")
    if document.get("schema_version") != HISTORY_SCHEMA_VERSION:
        raise ValueError("history_schema_unsupported")
    if str(document.get("generation") or "") != str(generation or ""):
        raise ValueError("history_generation_mismatch")
    payload = document.get("payload")
    if not isinstance(payload, dict):
        raise ValueError("history_payload_invalid")
    if str(document.get("payload_checksum") or "") != checksum(payload):
        raise ValueError("history_checksum_mismatch")


class SplitStorageLayout:
    """Own split-store activation, verification, and exact recovery state."""

    def __init__(self, hass, main_store) -> None:
        self._hass = hass
        self.main_store = main_store
        self._legacy_history_store = Store(
            hass, HISTORY_STORE_VERSION, HISTORY_STORE_KEY
        )
        self.history_store = self._legacy_history_store
        self._history_stores: dict[str, Any] = {}
        self._history_head_stores: dict[str, Any] = {}
        self._active_generation = ""
        self.migration_store = Store(
            hass, MIGRATION_STORE_VERSION, MIGRATION_STORE_KEY
        )
        self.recovery_store = Store(
            hass, RECOVERY_STORE_VERSION, RECOVERY_STORE_KEY, private=True
        )
        self.cleanup_store = Store(
            hass, CLEANUP_STORE_VERSION, CLEANUP_STORE_KEY
        )
        self.last_report: dict[str, Any] | None = None
        self._committed_heads: dict[str, tuple[int, str]] = {}
        self.last_metrics: dict[str, float] = {}
        self._journals = {}
        self.maintenance = JournalMaintenance()
        self.mutations = HistoryMutations()
        config_path = getattr(getattr(hass, "config", None), "path", None)
        self.journal_root = config_path(".storage", "home_alarm_history") if callable(config_path) else None
        self.journal_enabled = False
        self._merges_admitted = False
        self._merge_interval_minutes = 15
        self._cleanup_admitted = False
        self._cleanup_lock = asyncio.Lock()
        self._cleanup_task = None
        self._cleanup_stop = asyncio.Event()
        self._cleanup_wakeup = asyncio.Event()

    @property
    def layout_version(self):
        if getattr(self, "rf_enabled", False):
            return 4
        return 3 if getattr(self, "journal_enabled", False) else LAYOUT_VERSION

    def _journal(self, generation):
        journal = self._journals.get(generation)
        if journal is None:
            if not self.journal_root:
                raise ValueError("history_journal_directory_unavailable")
            journal = HistoryJournal(HistoryJournal.directory_for(self.journal_root, generation), generation,
                                     maintenance=self.maintenance)
            self._journals[generation] = journal
        return journal

    def _claim_journal_root(self):
        if not self.journal_root:
            raise ValueError("history_journal_directory_unavailable")
        key = str(Path(self.journal_root).resolve())
        owner = _LAYOUT_OWNERS.get(key)
        if owner is not None and owner is not self:
            raise RuntimeError("history_storage_predecessor_still_owns_files")
        _LAYOUT_OWNERS[key] = self
        self._owned_root = key

    def persistence_priority(self, pending):
        for journal in getattr(self, "_journals", {}).values():
            if pending:
                journal._persistence_pending.set()
            else:
                journal._persistence_pending.clear()

    def record_mutation(self, operation, path, value=None, *, count=None, anchors=()):
        if getattr(self, "journal_enabled", False):
            self.mutations.record(operation, path, value, count=count, anchors=anchors)

    async def commit_mutations(self, generation, changes):
        journal = self._journal(generation)
        sequence = await journal.append(self.mutations.owner, changes)
        self.mutations.committed(sequence)
        self.last_metrics = {key: 0.0 for key in ("snapshot_ms", "checksum_ms", "readback_ms", "head_ms")}

    async def migrate_to_journal(self, data):
        if not self.journal_root or self.journal_enabled:
            return data
        self._claim_journal_root()
        generation = secrets.token_hex(16)
        candidate = configuration_payload(data, generation)
        candidate["_storage_layout"]["version"] = 3
        # Preserve this migration's exact logical source independently of earlier
        # migration recovery material, which must never be overwritten.
        recovery = self._journal_migration_recovery_store()
        if await recovery.async_load() is None:
            source_configuration = await self.main_store.async_load()
            source_generation = data.get("_storage_layout", {}).get("history_generation")
            source_document = await self._generation_store(source_generation).async_load()
            source_head_store = self._generation_head_store(source_generation)
            await recovery.async_save({
                "version": 1, "configuration": source_configuration,
                "history_document": source_document,
                "history_head": await source_head_store.async_load() if source_head_store else None,
                "logical_source": copy.deepcopy(data),
            })
        await self.queue_generation_cleanup(generation)
        self.journal_enabled = True
        try:
            await self.prepare_activation(generation)
            await self.save_history(data, generation)
            verified = await self._journal(generation).load()
            payload, recovery_rows = verified
            payload.setdefault("history", {}).setdefault("purge_recovery", {})["snapshots"] = recovery_rows
            expected = history_payload(data)
            if payload != expected:
                raise ValueError("history_journal_migration_verification_failed")
            await self.main_store.async_save(candidate)
            if await self.main_store.async_load() != candidate:
                raise ValueError("history_journal_configuration_verification_failed")
            await self.commit_activation(generation)
        except BaseException:
            try:
                await self.rollback_activation(generation)
            finally:
                self.journal_enabled = False
            raise
        data["_storage_layout"] = copy.deepcopy(candidate["_storage_layout"])
        self.activate_generation(generation)
        self.mutations.pending.clear()
        self.mutations.retain_pending()
        await self.clear_activation()
        await self.cleanup_pending_generations(generation)
        return data

    def start_merges(self, interval_minutes=15):
        if self._cleanup_stop.is_set():
            return
        self._merges_admitted = True
        self._merge_interval_minutes = interval_minutes
        if self.journal_enabled:
            self._journal(self._active_generation).start(interval_minutes)
            self._start_cleanup()

    def _start_cleanup(self, *, startup_delay=120):
        self._cleanup_wakeup.set()
        if self._cleanup_task is not None or self._cleanup_stop.is_set():
            return

        async def run():
            deadline = time.monotonic() + startup_delay
            failures = 0
            while not self._cleanup_stop.is_set():
                self._cleanup_wakeup.clear()
                try:
                    await asyncio.wait_for(self._cleanup_wakeup.wait(), max(0, deadline - time.monotonic()))
                    continue
                except asyncio.TimeoutError:
                    pass
                if self._cleanup_stop.is_set():
                    break
                try:
                    await self.cleanup_pending_generations(self._active_generation)
                    failures = failures + 1 if getattr(self, "_generation_cleanup_backlog", 0) or getattr(self, "_activation_cleanup_backlog", False) else 0
                except Exception:
                    failures += 1
                    _LOGGER.warning("History generation cleanup will be retried", exc_info=True)
                delay = (5, 30, 120, 600)[min(failures - 1, 3)] if failures else self._merge_interval_minutes * 60
                deadline = time.monotonic() + delay

        self._cleanup_task = asyncio.create_task(run())

    def _journal_migration_recovery_store(self):
        store = getattr(self, "_journal_migration_recovery", None)
        if store is None:
            store = self._journal_migration_recovery = Store(
                self._hass, 1, "home_alarm_history/journal_migration_recovery", private=True)
        return store

    def _activation_store(self):
        store = getattr(self, "_generation_activation", None)
        if store is None:
            store = self._generation_activation = Store(
                self._hass, 1, "home_alarm_history/generation_activation", private=True)
        return store

    async def prepare_activation(self, generation):
        if not self.journal_enabled:
            return
        self._activation_unresolved = True
        previous = await self.main_store.async_load()
        state = {"version": 1, "status": "preparing", "generation": generation,
                 "previous_configuration": previous, "checksum": await self._checksum(previous)}
        state["state_checksum"] = await self._checksum(state)
        await self._activation_store().async_save(state)
        if await self._activation_store().async_load() != state:
            raise ValueError("history_activation_preparation_failed")

    async def commit_activation(self, generation):
        if not self.journal_enabled:
            return
        state = await self._activation_store().async_load()
        if not isinstance(state, dict) or state.get("generation") != generation:
            raise ValueError("history_activation_state_invalid")
        await self._validate_activation(state)
        state["status"] = "committed"
        state.pop("state_checksum", None)
        state["state_checksum"] = await self._checksum(state)
        await self._activation_store().async_save(state)
        if await self._activation_store().async_load() != state:
            raise ValueError("history_activation_commit_failed")
        self._activation_unresolved = False

    async def rollback_activation(self, generation=None):
        if not self.journal_enabled:
            return
        state = await self._activation_store().async_load()
        if state is None:
            self._activation_unresolved = False
            return
        await self._validate_activation(state)
        if generation is not None and state["generation"] != generation:
            raise ValueError("history_activation_rollback_generation_mismatch")
        previous = state["previous_configuration"]
        if await self.main_store.async_load() != previous:
            await self.main_store.async_save(previous)
            if await self.main_store.async_load() != previous:
                raise ValueError("history_activation_rollback_failed")
        state["status"] = "rolled_back"
        state.pop("state_checksum", None)
        state["state_checksum"] = await self._checksum(state)
        await self._activation_store().async_save(state)
        if await self._activation_store().async_load() != state:
            raise ValueError("history_activation_rollback_verification_failed")
        self._activation_unresolved = False
        await self.clear_activation()

    async def _validate_activation(self, state):
        if (not isinstance(state, dict) or state.get("version") != 1 or
                state.get("status") not in {"preparing", "committed", "rolled_back"} or
                not isinstance(state.get("generation"), str) or not state["generation"] or
                not isinstance(state.get("previous_configuration"), dict) or
                await self._checksum(state["previous_configuration"]) != state.get("checksum")):
            raise ValueError("history_activation_recovery_invalid")
        content = {key: value for key, value in state.items() if key != "state_checksum"}
        if await self._checksum(content) != state.get("state_checksum"):
            raise ValueError("history_activation_state_checksum_invalid")

    async def resolve_activation(self):
        if not self.journal_root:
            return
        self._claim_journal_root()
        if await asyncio.to_thread(lambda: any(Path(self.journal_root).glob("generation_activation.corrupt.*"))):
            raise ValueError("history_activation_recovery_corrupt")
        state = await self._activation_store().async_load()
        if state is None:
            if await asyncio.to_thread(lambda: any(Path(self.journal_root).glob("generation_activation.corrupt.*"))):
                raise ValueError("history_activation_recovery_corrupt")
            return
        await self._validate_activation(state)
        current = await self.main_store.async_load()
        previous = state["previous_configuration"]
        if state["status"] == "preparing":
            if current != previous:
                await self.main_store.async_save(previous)
                if await self.main_store.async_load() != previous:
                    raise ValueError("history_activation_rollback_failed")
        elif (not isinstance(current, dict) or
              current.get("_storage_layout", {}).get("history_generation") != (
                  previous.get("_storage_layout", {}).get("history_generation")
                  if state["status"] == "rolled_back" or current == previous else state["generation"])):
            raise ValueError("history_activation_pointer_mismatch")
        self._activation_unresolved = False
        await self.clear_activation()

    async def clear_activation(self):
        if not self.journal_root:
            return
        try:
            await self._activation_store().async_remove()
            if await self._activation_store().async_load() is not None:
                raise OSError("history_activation_cleanup_failed")
            self._activation_cleanup_backlog = False
        except Exception:
            # The terminal record remains safe to replay and cleanup can retry.
            self._activation_cleanup_backlog = True

    def stop_merges(self):
        self._merges_admitted = False
        stop = getattr(self, "_cleanup_stop", None)
        if stop is not None:
            stop.set()
            self._cleanup_wakeup.set()
        for journal in getattr(self, "_journals", {}).values():
            journal.stop_merges()

    async def shutdown_journals(self):
        cancellation = None
        self.stop_merges()
        cleanup = getattr(self, "_cleanup_task", None)
        if cleanup is not None:
            caller = asyncio.current_task()
            cancellation_requests = caller.cancelling()
            try:
                try:
                    await asyncio.wait_for(asyncio.shield(cleanup), 10)
                except asyncio.TimeoutError:
                    _LOGGER.error("History cleanup has not drained after 10 seconds; retaining ownership")
                except asyncio.CancelledError as err:
                    if not cleanup.cancelled() or caller.cancelling() > cancellation_requests:
                        cancellation = err
                while not cleanup.done():
                    try:
                        await asyncio.shield(cleanup)
                    except asyncio.CancelledError as err:
                        if not cleanup.cancelled() or caller.cancelling() > cancellation_requests:
                            cancellation = cancellation or err
                # Cancellation of optional cleanup is not cancellation of unload.
                if not cleanup.cancelled():
                    cleanup.result()
            except Exception:
                _LOGGER.warning("History cleanup failed during shutdown; closing journal workers", exc_info=True)
        for journal in list(getattr(self, "_journals", {}).values()):
            try:
                await journal.close()
            except asyncio.CancelledError as err:
                cancellation = cancellation or err
        key = getattr(self, "_owned_root", None)
        if key and _LAYOUT_OWNERS.get(key) is self:
            _LAYOUT_OWNERS.pop(key, None)
        if cancellation is not None:
            raise cancellation

    def journal_health(self):
        journal = getattr(self, "_journals", {}).get(getattr(self, "_active_generation", ""))
        metrics = dict(journal.metrics) if journal else {}
        metrics["cleanup_backlog"] = metrics.get("cleanup_backlog", 0) + int(
            getattr(self, "_activation_cleanup_backlog", False)) + int(metrics.get("recovery_cleanup_pending", False)) + getattr(self, "_generation_cleanup_backlog", 0)
        metrics["activation_unresolved"] = getattr(self, "_activation_unresolved", False)
        return metrics

    def _head_cache(self) -> dict[str, tuple[int, str]]:
        if not hasattr(self, "_committed_heads"):
            self._committed_heads = {}
        return self._committed_heads

    async def _checksum(self, payload: dict) -> str:
        executor = getattr(getattr(self, "_hass", None), "async_add_executor_job", None)
        if callable(executor):
            return await executor(checksum, payload)
        return checksum(payload)

    async def _validate_document(self, document, generation: str) -> None:
        if not isinstance(document, dict):
            raise ValueError("history_store_missing")
        if document.get("schema_version") != HISTORY_SCHEMA_VERSION:
            raise ValueError("history_schema_unsupported")
        if str(document.get("generation") or "") != generation:
            raise ValueError("history_generation_mismatch")
        payload = document.get("payload")
        if not isinstance(payload, dict):
            raise ValueError("history_payload_invalid")
        if str(document.get("payload_checksum") or "") != await self._checksum(payload):
            raise ValueError("history_checksum_mismatch")

    def _generation_store(self, generation: str):
        # Object-level MemoryStore replacements keep the migration unit tests
        # independent from Home Assistant. Production uses one physical Store
        # per generation so staged restores cannot overwrite active history.
        if not hasattr(self, "_hass"):
            return self.history_store
        key = hashlib.sha256(str(generation).encode("utf-8")).hexdigest()[:32]
        store = self._history_stores.get(key)
        if store is None:
            store = Store(
                self._hass,
                HISTORY_STORE_VERSION,
                f"{HISTORY_STORE_KEY}.{key}",
            )
            self._history_stores[key] = store
        return store

    def _generation_head_store(self, generation: str):
        if not hasattr(self, "_hass"):
            return None
        key = hashlib.sha256(str(generation).encode("utf-8")).hexdigest()[:32]
        store = self._history_head_stores.get(key)
        if store is None:
            store = Store(
                self._hass,
                HISTORY_HEAD_STORE_VERSION,
                f"{HISTORY_HEAD_STORE_KEY}.{key}",
            )
            self._history_head_stores[key] = store
        return store
    def activate_generation(self, generation: str) -> None:
        self._active_generation = str(generation)
        if getattr(self, "journal_enabled", False):
            if self._merges_admitted:
                self._journal(generation).start(self._merge_interval_minutes)
            return
        self.history_store = self._generation_store(generation)

    async def remove_generation(self, generation: str) -> bool:
        generation = str(generation or "")
        self._head_cache().pop(generation, None)
        if not generation or generation == self._active_generation:
            return False
        if getattr(self, "journal_root", None):
            directory = HistoryJournal.directory_for(self.journal_root, generation)
            if directory.exists():
                root = Path(self.journal_root).resolve()
                if directory.resolve().parent != root:
                    raise ValueError("history_cleanup_path_invalid")
                journal = self._journals.pop(generation, None)
                if journal:
                    await journal.close()
                # Keep cleanup owned until the real deletion completes, even
                # when HA cancels its task. No cancellable task wraps the worker.
                removal = asyncio.get_running_loop().run_in_executor(None, shutil.rmtree, directory)
                cancellation = None
                while True:
                    try:
                        await asyncio.shield(removal)
                        break
                    except asyncio.CancelledError as err:
                        if removal.cancelled():
                            raise
                        cancellation = cancellation or err
                if cancellation is not None:
                    raise cancellation
                return not directory.exists()
        store = self._generation_store(generation)
        await store.async_remove()
        head_store = self._generation_head_store(generation)
        if head_store is not None:
            await head_store.async_remove()
        return await store.async_load() is None

    async def queue_generation_cleanup(self, *generations: str) -> None:
        """Durably record generations that may be abandoned or superseded."""
        lock = getattr(self, "_cleanup_lock", None)
        if lock is None:
            return await self._queue_generation_cleanup(*generations)
        async with lock:
            return await self._queue_generation_cleanup(*generations)

    async def _queue_generation_cleanup(self, *generations):
        state = await self.cleanup_store.async_load()
        if state is None:
            state = {"version": CLEANUP_STORE_VERSION, "pending": []}
        if (
            not isinstance(state, dict)
            or state.get("version") != CLEANUP_STORE_VERSION
            or not isinstance(state.get("pending"), list)
            or len(state["pending"]) > MAX_PENDING_HISTORY_CLEANUP
            or any(
                not isinstance(item, str) or not item or len(item) > 128
                for item in state["pending"]
            )
        ):
            raise ValueError("history_cleanup_journal_invalid")
        pending = list(dict.fromkeys(state["pending"]))
        for generation in generations:
            generation = str(generation or "")
            if generation and generation not in pending:
                pending.append(generation)
        if len(pending) > MAX_PENDING_HISTORY_CLEANUP:
            raise ValueError("history_cleanup_journal_full")
        state["pending"] = pending
        await self.cleanup_store.async_save(state)

    async def cleanup_pending_generations(self, active_generation: str) -> None:
        """Remove non-active generations after activation is known durable."""
        lock = getattr(self, "_cleanup_lock", None)
        if lock is None:
            return await self._cleanup_pending_generations(active_generation)
        async with lock:
            return await self._cleanup_pending_generations(active_generation)

    async def _cleanup_pending_generations(self, active_generation):
        if getattr(self, "journal_root", None) and not self._cleanup_admitted:
            return
        allowed = getattr(self, "_cleanup_runtime_allowed", None)
        if callable(allowed) and not allowed():
            return
        if getattr(self, "_activation_unresolved", False):
            return
        if getattr(self, "_activation_cleanup_backlog", False):
            await self.clear_activation()
        state = await self.cleanup_store.async_load()
        if state is None:
            return
        if (
            not isinstance(state, dict)
            or state.get("version") != CLEANUP_STORE_VERSION
            or not isinstance(state.get("pending"), list)
        ):
            raise ValueError("history_cleanup_journal_invalid")
        active_generation = str(active_generation or "")
        remaining: list[str] = []
        changed = False
        for generation in dict.fromkeys(state["pending"]):
            if (
                not isinstance(generation, str)
                or not generation
                or len(generation) > 128
            ):
                raise ValueError("history_cleanup_journal_invalid")
            if generation in {active_generation, getattr(self, "_active_generation", "")}:
                changed = True
                continue
            try:
                removed = await self.remove_generation(generation)
            except Exception:
                removed = False
            if removed:
                changed = True
            else:
                remaining.append(generation)
        self._generation_cleanup_backlog = len(remaining)
        if changed or remaining != state["pending"]:
            await self.cleanup_store.async_save({
                "version": CLEANUP_STORE_VERSION,
                "pending": remaining,
            })

    async def _resolve_history_head(
        self, generation: str, document: dict, head_store
    ) -> dict | None:
        try:
            head = await self._resolve_history_head_uncached(generation, document, head_store)
            self._head_cache()[generation] = (
                max(0, int(document.get("history_sequence") or 0)),
                str(document.get("payload_checksum") or ""),
            )
            return head
        except BaseException:
            self._head_cache().pop(generation, None)
            raise

    async def _resolve_history_head_uncached(
        self, generation: str, document: dict, head_store
    ) -> dict | None:
        if head_store is None:
            return None
        expected_sequence = max(0, int(document.get("history_sequence") or 0))
        expected_checksum = str(document.get("payload_checksum") or "")
        head = await head_store.async_load()
        if head is None:
            committed = {
                "version": HISTORY_HEAD_STORE_VERSION,
                "generation": generation,
                "state": "committed",
                "sequence": expected_sequence,
                "payload_checksum": expected_checksum,
                "committed_at": _now(),
            }
            await head_store.async_save(committed)
            return committed
        try:
            valid = (
                isinstance(head, dict)
                and head.get("version") == HISTORY_HEAD_STORE_VERSION
                and str(head.get("generation") or "") == generation
                and str(head.get("state") or "committed")
                in {"committed", "preparing"}
            )
            if not valid:
                raise ValueError
            state = str(head.get("state") or "committed")
            head_sequence = max(0, int(head.get("sequence") or 0))
            head_checksum = str(head.get("payload_checksum") or "")
            if state == "committed":
                if (
                    head_sequence != expected_sequence
                    or head_checksum != expected_checksum
                ):
                    raise ValueError
                return head
            previous_sequence = max(0, int(head.get("previous_sequence") or 0))
            previous_checksum = str(head.get("previous_payload_checksum") or "")
        except (TypeError, ValueError):
            raise ValueError("history_head_mismatch") from None
        if (expected_sequence, expected_checksum) == (head_sequence, head_checksum):
            resolved_sequence, resolved_checksum = head_sequence, head_checksum
        elif (expected_sequence, expected_checksum) == (
            previous_sequence,
            previous_checksum,
        ):
            resolved_sequence, resolved_checksum = previous_sequence, previous_checksum
        else:
            raise ValueError("history_head_mismatch")
        committed = {
            "version": HISTORY_HEAD_STORE_VERSION,
            "generation": generation,
            "state": "committed",
            "sequence": resolved_sequence,
            "payload_checksum": resolved_checksum,
            "committed_at": _now(),
        }
        await head_store.async_save(committed)
        verified = await head_store.async_load()
        if verified != committed:
            raise ValueError("history_head_verification_failed")
        return committed
    async def load_composed(self, configuration: dict) -> dict:
        self._head_cache().clear()
        try:
            return await self._load_composed(configuration)
        except BaseException:
            self._head_cache().clear()
            raise

    async def _load_composed(self, configuration: dict) -> dict:
        layout = configuration.get("_storage_layout")
        if isinstance(layout, dict) and layout.get("version") in {3, 4}:
            self._claim_journal_root()
            if layout.get("history_schema_version") != HISTORY_SCHEMA_VERSION:
                raise ValueError("history_schema_unsupported")
            generation = str(layout.get("history_generation") or "")
            if not generation:
                raise ValueError("history_generation_missing")
            payload, recovery = await self._journal(generation).load()
            payload.setdefault("history", {}).setdefault("purge_recovery", {})["snapshots"] = recovery
            self.journal_enabled = True
            self.activate_generation(generation)
            return compose(configuration, {"payload": payload})
        if not isinstance(layout, dict) or layout.get("version") != LAYOUT_VERSION:
            raise ValueError("storage_layout_invalid")
        if layout.get("history_schema_version") != HISTORY_SCHEMA_VERSION:
            raise ValueError("history_schema_unsupported")
        generation = str(layout.get("history_generation") or "")
        if not generation:
            raise ValueError("history_generation_missing")
        store = self._generation_store(generation)
        document = await store.async_load()
        if document is None and hasattr(self, "_legacy_history_store"):
            # Promote the initial split-layout implementation without losing
            # compatibility with installations that briefly used one key.
            legacy = await self._legacy_history_store.async_load()
            if legacy is not None:
                await self._validate_document(legacy, generation)
                await store.async_save(legacy)
                document = await store.async_load()
                await self._validate_document(document, generation)
                await self._legacy_history_store.async_remove()
        await self._validate_document(document, generation)
        head_store = self._generation_head_store(generation)
        await self._resolve_history_head(generation, document, head_store)
        self.activate_generation(generation)
        journal = await self.migration_store.async_load()
        if (
            isinstance(journal, dict)
            and journal.get("generation") == generation
            and journal.get("status") in {"staging_history", "verifying"}
        ):
            journal.update({
                "status": "complete_after_restart",
                "completed_at": _now(),
            })
            await self.migration_store.async_save(journal)
        return compose(configuration, document)

    async def save_history(self, data: dict, generation: str, *, payload: dict | None = None) -> dict:
        """Commit one immutable payload using the existing preparing-head protocol."""
        if getattr(self, "journal_enabled", False):
            payload = history_payload(data) if payload is None else copy.deepcopy(payload)
            self._last_snapshot_mutation_sequence = self.mutations.sequence
            recovery = payload.get("history", {}).get("purge_recovery", {}).pop("snapshots", [])
            # Preserve the original projection's empty parent shape.
            result = await self._journal(generation).create(payload, recovery)
            self.last_metrics = {key: 0.0 for key in ("snapshot_ms", "checksum_ms", "readback_ms", "head_ms")}
            return {"payload": result}
        generation = str(generation)
        self.last_metrics = {key: 0.0 for key in ("snapshot_ms", "checksum_ms", "readback_ms", "head_ms")}
        try:
            return await self._save_history(data, generation, payload=payload)
        except BaseException:
            self._head_cache().pop(generation, None)
            raise

    async def _save_history(self, data: dict, generation: str, *, payload: dict | None) -> dict:
        store = self._generation_store(generation)
        head_store = self._generation_head_store(generation)
        cached = self._head_cache().get(generation)
        if cached is None:
            previous_document = await store.async_load()
            if previous_document is not None:
                await self._validate_document(previous_document, generation)
                await self._resolve_history_head(generation, previous_document, head_store)
                cached = self._head_cache()[generation]
            else:
                previous_head = await head_store.async_load() if head_store is not None else None
                if previous_head is not None:
                    raise ValueError("history_head_without_document")
                cached = (0, "")
        previous_sequence, previous_checksum = cached
        started = time.monotonic()
        if payload is None:
            payload = history_payload(data)
        self.last_metrics["snapshot_ms"] = (time.monotonic() - started) * 1000
        started = time.monotonic()
        payload_checksum = await self._checksum(payload)
        self.last_metrics["checksum_ms"] = (time.monotonic() - started) * 1000
        document = {
            "schema_version": HISTORY_SCHEMA_VERSION,
            "generation": generation,
            "history_sequence": previous_sequence + 1,
            "created_at": _now(),
            "payload_checksum": payload_checksum,
            "payload": payload,
        }
        if head_store is not None:
            preparing = {
                "version": HISTORY_HEAD_STORE_VERSION,
                "generation": generation,
                "state": "preparing",
                "sequence": int(document["history_sequence"]),
                "payload_checksum": str(document["payload_checksum"]),
                "previous_sequence": previous_sequence,
                "previous_payload_checksum": previous_checksum,
                "prepared_at": _now(),
            }
            started = time.monotonic()
            await head_store.async_save(preparing)
            self.last_metrics["head_ms"] += (time.monotonic() - started) * 1000
        await store.async_save(document)
        started = time.monotonic()
        persisted = await store.async_load()
        self.last_metrics["readback_ms"] = (time.monotonic() - started) * 1000
        started = time.monotonic()
        await self._validate_document(persisted, generation)
        self.last_metrics["checksum_ms"] += (time.monotonic() - started) * 1000
        if (persisted.get("history_sequence"), persisted.get("payload_checksum")) != (
            document["history_sequence"], document["payload_checksum"]
        ):
            raise ValueError("history_document_verification_failed")
        if head_store is not None:
            head = {
                "version": HISTORY_HEAD_STORE_VERSION,
                "generation": generation,
                "state": "committed",
                "sequence": int(document["history_sequence"]),
                "payload_checksum": str(document["payload_checksum"]),
                "committed_at": _now(),
            }
            started = time.monotonic()
            await head_store.async_save(head)
            self.last_metrics["head_ms"] += (time.monotonic() - started) * 1000
        self._head_cache()[generation] = (document["history_sequence"], payload_checksum)
        return persisted
    async def save_configuration(self, data: dict, generation: str) -> dict:
        payload = configuration_payload(data, generation)
        await self.main_store.async_save(payload)
        return payload

    async def migrate(self, source: dict, normalized: dict) -> tuple[dict, dict]:
        """Stage history, verify recomposition, then activate schema 2."""
        self._head_cache().clear()
        try:
            return await self._migrate(source, normalized)
        except BaseException:
            self._head_cache().clear()
            raise

    async def _migrate(self, source: dict, normalized: dict) -> tuple[dict, dict]:
        source_checksum = await self._checksum(source)
        existing = await self.migration_store.async_load()
        if isinstance(existing, dict) and existing.get("source_checksum") == source_checksum:
            generation = str(existing.get("generation") or "") or secrets.token_hex(16)
        else:
            generation = secrets.token_hex(16)
        recovery = await self.recovery_store.async_load()
        if not isinstance(recovery, dict):
            recovery = {
                "created_at": _now(),
                "source_schema_version": source.get("schema_version", 0),
                "source_checksum": source_checksum,
                "data": copy.deepcopy(source),
            }
            await self.recovery_store.async_save(recovery)
        journal = {
            "version": 1,
            "status": "staging_history",
            "started_at": _now(),
            "source_schema_version": source.get("schema_version", 0),
            "source_checksum": source_checksum,
            "recovery_source_checksum": str(
                recovery.get("source_checksum") or ""
            ),
            "generation": generation,
        }
        await self.migration_store.async_save(journal)
        document = await self.save_history(normalized, generation)
        journal["status"] = "verifying"
        await self.migration_store.async_save(journal)
        candidate = configuration_payload(normalized, generation)
        recomposed = compose(candidate, document)
        if history_payload(recomposed) != history_payload(normalized):
            raise ValueError("history_partition_verification_failed")
        comparable = copy.deepcopy(normalized)
        comparable["schema_version"] = LOGICAL_SCHEMA_VERSION
        comparable["_storage_layout"] = copy.deepcopy(candidate["_storage_layout"])
        if recomposed != comparable:
            raise ValueError("storage_recomposition_mismatch")
        await self.main_store.async_save(candidate)
        persisted = await self.main_store.async_load()
        if not isinstance(persisted, dict) or await self._checksum(persisted) != await self._checksum(candidate):
            raise ValueError("configuration_activation_verification_failed")
        self.activate_generation(generation)
        journal.update({"status": "complete", "completed_at": _now()})
        await self.migration_store.async_save(journal)
        self.last_report = {
            "ok": True,
            "layout_version": self.layout_version,
            "source_schema_version": source.get("schema_version", 0),
            "history_generation": generation,
            "recovery_retained": True,
            "committed": True,
        }
        return recomposed, copy.deepcopy(self.last_report)

    async def recovery_status(self) -> dict:
        recovery = await self.recovery_store.async_load()
        journal = await self.migration_store.async_load()
        return {
            "layout_version": self.layout_version,
            "migration": {
                key: journal.get(key)
                for key in ("status", "started_at", "completed_at", "source_schema_version")
            } if isinstance(journal, dict) else None,
            "recovery": {
                key: recovery.get(key)
                for key in ("created_at", "source_schema_version")
            } if isinstance(recovery, dict) else None,
        }

    async def remove_recovery(self) -> bool:
        """Remove the exact source copy only after migration is settled."""
        journal = await self.migration_store.async_load()
        if not isinstance(journal, dict) or journal.get("status") not in {
            "complete", "complete_after_restart"
        }:
            raise ValueError("storage_migration_recovery_in_use")
        removed = False
        if getattr(self, "journal_root", None) and self.journal_enabled:
            journal_recovery = self._journal_migration_recovery_store()
            source = await journal_recovery.async_load()
            if isinstance(source, dict):
                configuration = source.get("configuration", source)
                old_generation = configuration.get("_storage_layout", {}).get("history_generation")
                if old_generation and old_generation != self._active_generation:
                    await self.remove_generation(old_generation)
                await journal_recovery.async_remove()
                if await journal_recovery.async_load() is not None:
                    raise ValueError("storage_migration_recovery_removal_failed")
                removed = True
        recovery = await self.recovery_store.async_load()
        if isinstance(recovery, dict):
            await self.recovery_store.async_remove()
            if await self.recovery_store.async_load() is not None:
                raise ValueError("storage_migration_recovery_removal_failed")
            removed = True
        return removed
