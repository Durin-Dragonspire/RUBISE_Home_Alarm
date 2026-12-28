"""Independent RF learning persistence and recoverable configuration activation."""
from __future__ import annotations

import asyncio
from contextlib import asynccontextmanager, contextmanager
import copy
from functools import wraps
import logging
from pathlib import Path
import secrets
import shutil
import time

from .durable_store import DurableStore
from .history_journal import HistoryJournal, HistoryMutations, MutationPath, apply_operations, digest
from .rf_runtime_tracking import SENSOR_RUNTIME_FIELDS, WatchedDict, serial_value, watch, current_control, RF_CONTROL

_LOGGER = logging.getLogger(__name__)
_ROOT_OWNERS = {}
_SCALAR_VALUE_TYPES = frozenset({str, int, float, bool, type(None)})
_MISSING = object()
# Migration stays gated until RF restore isolation and all release checks pass.
# Existing layout-4 stores must still be readable regardless of this switch.
RF_LEARNING_MIGRATION_ENABLED = False


def operator_policy(sensor):
    """Keep explicit decisions separate from automatically inferred evidence."""
    model = sensor.get("model") or {}
    state = model.get("state_model") or {}
    policy = {"associations": {}, "dismissals": {}, "pinned_roles": {}}
    for code, candidate in model.get("anomaly_candidates", {}).items():
        if candidate.get("associated") is True:
            policy["associations"][code] = {
                key: copy.deepcopy(candidate.get(key))
                for key in ("associated_kind", "associated_at_ts")}
        if candidate.get("dismissed") is True:
            policy["dismissals"][code] = {
                key: copy.deepcopy(candidate.get(key)) for key in (
                    "dismissed_at_ts", "dismissed_reason", "dismissed_times_seen",
                    "dismissed_sessions_seen")}
    for code, evidence in model.get("code_evidence", {}).items():
        if evidence.get("pinned") is True:
            policy["pinned_roles"][code] = evidence.get("role")
    if state.get("semantic_mapping_source") == "manual":
        policy["manual_mapping"] = {
            key: copy.deepcopy(state.get(key)) for key in (
                "semantic_mapping", "semantic_mapping_locked", "bucket_assignment_locked")}
    return policy


def runtime_fields(sensor):
    return {key: copy.deepcopy(value) for key, value in sensor.items()
            if key in SENSOR_RUNTIME_FIELDS}


def config_fields(sensor):
    return {key: copy.deepcopy(value) for key, value in sensor.items()
            if key not in SENSOR_RUNTIME_FIELDS}


def configuration_rf(rf):
    """Project configuration without visiting learning collections."""
    return {key: ({sensor_id: config_fields(sensor) for sensor_id, sensor in value.items()}
                  if key == "paired_sensors" else copy.deepcopy(value))
            for key, value in rf.items() if key not in {"bursts", "anchors"}}


def capture_runtime_references(data):
    """Rollback can retain learning without copying or visiting its records."""
    rf = data.get("rf_bridge", {})
    return {sensor_id: {key: sensor[key] for key in SENSOR_RUNTIME_FIELDS if key in sensor}
            for sensor_id, sensor in rf.get("paired_sensors", {}).items()}, rf.get("anchors")


def restore_runtime_references(data, captured):
    rows, anchors = captured
    rf = data.get("rf_bridge", {})
    for sensor_id, sensor in rf.get("paired_sensors", {}).items():
        for key, value in rows.get(sensor_id, {}).items():
            dict.__setitem__(sensor, key, value)
    if anchors is not None:
        dict.__setitem__(rf, "anchors", anchors)


@contextmanager
def preserve_rf_runtime(data):
    """Configuration rollback/repair is not an RF deletion transaction."""
    captured = capture_runtime_references(data)
    owner = getattr(data.get("rf_bridge"), "store", None)
    previous = owner._projecting if owner is not None else None
    if owner is not None: owner._projecting = True
    try:
        yield
    finally:
        try:
            restore_runtime_references(data, captured)
            if owner is not None and owner.enabled:
                data["schema_version"] = 1
                owner.attach_data(data)
        finally:
            if owner is not None: owner._projecting = previous


def _changes(before, after, path=()):
    """Bulk/control operations may compare private models; ordinary flushes cannot."""
    if isinstance(before, dict) and isinstance(after, dict):
        result = []
        for key in before.keys() - after.keys():
            result.append({"op": "delete", "path": list(path + (key,))})
        for key, value in after.items():
            if key not in before:
                result.append({"op": "set", "path": list(path + (key,)),
                               "value": copy.deepcopy(value)})
            else:
                result.extend(_changes(before[key], value, path + (key,)))
        return result
    if before == after:
        return []
    return [{"op": "set", "path": list(path), "value": copy.deepcopy(after)}]


class ScopedRFData(dict):
    """Existing callers retain one RF mapping; controls see a private candidate."""

    def __init__(self, value, store):
        dict.__init__(self, value)
        self.store = store

    def _mapping(self):
        control = current_control(self.store)
        return (control.candidate if control is not None
                and not (control.bulk_restore and control.committed) else self)

    def __getitem__(self, key):
        mapping = self._mapping()
        # Raw history observations always belong to their independent owner.
        if key == "bursts" or mapping is self:
            return dict.__getitem__(self, key)
        return mapping[key]

    def __setitem__(self, key, value):
        mapping = self._mapping()
        if key == "bursts" or mapping is self:
            dict.__setitem__(self, key, value)
        else:
            mapping[key] = value

    def __delitem__(self, key):
        mapping = self._mapping()
        if mapping is self:
            dict.__delitem__(self, key)
        else:
            del mapping[key]

    def get(self, key, default=None):
        try: return self[key]
        except KeyError: return default

    def __contains__(self, key):
        mapping = self._mapping()
        return dict.__contains__(self, key) if mapping is self else key in mapping

    def __iter__(self):
        mapping = self._mapping()
        return dict.__iter__(self) if mapping is self else iter(mapping)

    def __len__(self):
        mapping = self._mapping()
        return dict.__len__(self) if mapping is self else len(mapping)

    def keys(self):
        mapping = self._mapping()
        return dict.keys(self) if mapping is self else mapping.keys()

    def items(self):
        return ((key, self[key]) for key in self.keys())

    def values(self):
        return (self[key] for key in self.keys())

    def setdefault(self, key, default=None):
        if key not in self: self[key] = default
        return self[key]

    def update(self, *args, **kwargs):
        for key, value in dict(*args, **kwargs).items(): self[key] = value

    def pop(self, key, *default):
        if key not in self:
            if default: return default[0]
            raise KeyError(key)
        value = self[key]
        del self[key]
        return value

    def clear(self):
        for key in tuple(self): del self[key]

    def __deepcopy__(self, memo):
        result = {}
        memo[id(self)] = result
        for key, value in self.items(): result[key] = copy.deepcopy(value, memo)
        return result


class SensorRuntimeRow(WatchedDict):
    """Observe sensor leaves; the manager already records model mutations.

    The model projection must remain a plain dictionary, not a second complete
    observer tree. Binding both copies duplicates objects and GC traversal.
    """

    def __init__(self, value, callback):
        self.callback, self.path = callback, ()
        dict.__init__(self, value)
        self.rebind(callback)

    def rebind(self, callback):
        self.callback = callback
        for key, value in tuple(self.items()):
            if key in SENSOR_RUNTIME_FIELDS and key != "model":
                dict.__setitem__(self, key, watch(value, callback, (key,)))

    def __setitem__(self, key, value):
        previous = self.get(key, _ABSENT)
        if key in SENSOR_RUNTIME_FIELDS and key != "model":
            value = watch(value, self.callback, (key,))
        dict.__setitem__(self, key, value)
        if key in SENSOR_RUNTIME_FIELDS and (previous is _ABSENT or previous != value):
            self.callback("set", (key,), serial_value(value))


_ABSENT = object()


class RFControl:
    def __init__(self, store):
        self.store = store
        self.owner = asyncio.current_task()
        rf = store.storage.data.get("rf_bridge", {})
        self.baseline = {key: copy.deepcopy(value) for key, value in rf.items()
                         if key != "bursts"}
        self.candidate = copy.deepcopy(self.baseline)
        self.candidate["bursts"] = rf.get("bursts", [])
        self.models = ({id(manager): copy.deepcopy(manager._committed_models)
                        for manager in store.managers})
        self.original_models = {manager_id: {key: id(value) for key, value in models.items()}
                                for manager_id, models in self.models.items()}
        self.committed = False
        self.bulk_restore = False
        self.restore_sequence = None
        self.preserved_epochs = None


def rf_controlled(storage):
    def decorate(callback):
        @wraps(callback)
        async def run(*args, **kwargs):
            runtime = getattr(storage, "_rf_runtime", None)
            if runtime is None or not runtime.enabled:
                return await callback(*args, **kwargs)
            async with runtime.control():
                return await callback(*args, **kwargs)
        return run
    return decorate


class RFLearningStorage:
    def __init__(self, storage, maintenance):
        self.storage = storage
        self.maintenance = maintenance
        path = getattr(getattr(storage._hass, "config", None), "path", None)
        self.root = Path(path(".storage", "home_alarm_rf")) if callable(path) else None
        self.catalog = DurableStore(storage._hass, 1, "home_alarm_rf/transactions", private=True)
        self.recovery = DurableStore(storage._hass, 1, "home_alarm_rf/migration_recovery", private=True)
        self.enabled = False
        self.journals = {}
        self.journal = None
        self.payload = {"models": {}, "prepared": {}}
        self.active_metadata = {}
        self._projecting = False
        # RF transactions use model epochs, never history row-identity rebasing.
        self.mutations = HistoryMutations(track_rebases=False, immutable_paths=True)
        self.managers = set()
        self._control_lock = asyncio.Lock()
        self._flush_lock = asyncio.Lock()
        self._runner = None
        self._wake = asyncio.Event()
        self._stop = False
        self._closed = False
        self._close_task = None
        self._staged = None
        self._cleanup_admitted = False
        self._cleanup_runner = None
        self._cleanup_wake = asyncio.Event()
        self._cleanup_lock = asyncio.Lock()
        self.restore_requested = False
        self.dirty_since = None
        self._code_evidence_batch = None
        self.metrics = {"commits": 0, "commit_failures": 0, "last_commit_ms": 0.0,
                        "last_commit_at": None, "cleanup_backlog": 0,
                        "activation_pending": False, "committed_bytes": 0,
                        "consecutive_commit_failures": 0}

    def claim(self):
        key = str(self.root.resolve())
        previous = _ROOT_OWNERS.get(key)
        if previous is not None and previous is not self:
            raise RuntimeError("rf_storage_predecessor_still_owns_files")
        _ROOT_OWNERS[key] = self
        self._owned_root = key

    def get_journal(self, generation):
        if generation not in self.journals:
            self.journals[generation] = HistoryJournal(
                HistoryJournal.directory_for(self.root, generation), generation,
                recovery_archive=False, snapshot_prefix="learning", maintenance=self.maintenance)
        return self.journals[generation]

    async def migrate(self, data):
        if self.root is None or self.enabled:
            return data
        self.claim()
        state = await self.catalog.async_load() or {"version": 1, "cleanup": []}
        if state.get("migration"):
            await self.resolve_migration()
        await self.cleanup_generations()
        await self._check_stage_capacity()
        if await self._load_recovery_archive() is None:
            original = await self.storage._store.async_load()
            archive = {"version": 1, "configuration": original,
                       "logical_source": copy.deepcopy(data)}
            archive["checksum"] = digest(archive)
            await self.recovery.async_save(archive)
            if await self.recovery.async_load() != archive:
                raise ValueError("rf_migration_recovery_verification_failed")
        generation = secrets.token_hex(16)
        metadata = {"version": 1, "generation": generation, "epochs": {}, "policies": {}}
        payload = {"models": {}, "prepared": {}}
        for sensor_id, sensor in data.get("rf_bridge", {}).get("paired_sensors", {}).items():
            epoch = secrets.token_hex(16)
            metadata["epochs"][sensor_id] = epoch
            metadata["policies"][sensor_id] = operator_policy(sensor)
            payload["models"][epoch] = runtime_fields(sensor)
        if "anchors" in data.get("rf_bridge", {}):
            payload["anchors"] = copy.deepcopy(data["rf_bridge"]["anchors"])
        previous = await self.storage._store.async_load()
        migration = {"generation": generation, "previous": previous, "status": "preparing"}
        migration["checksum"] = digest(migration)
        state["migration"] = migration
        await self.catalog.async_save(state)
        if await self.catalog.async_load() != state:
            raise ValueError("rf_migration_preparation_failed")
        journal = self.get_journal(generation)
        try:
            await journal.create(payload, [])
            loaded, _ = await journal.load()
            if loaded != payload:
                raise ValueError("rf_migration_model_verification_failed")
            from .storage_layout import configuration_payload
            candidate_data = {**data, "_rf_storage": metadata,
                              "_storage_layout": {**data["_storage_layout"], "version": 4}}
            candidate = configuration_payload(candidate_data, data["_storage_layout"]["history_generation"])
            for key in ("armed_modes_policy", "delays"):
                if key in data:
                    candidate[key] = copy.deepcopy(data[key])
            reconstructed = self.compose(candidate, loaded)
            expected = copy.deepcopy(data)
            reconstructed.pop("_rf_storage", None)
            reconstructed["_storage_layout"] = expected["_storage_layout"]
            # Composition of configuration omits the independent history payload.
            from .storage_layout import apply_history_payload, history_payload
            apply_history_payload(reconstructed, history_payload(expected))
            if reconstructed != expected:
                raise ValueError("rf_migration_logical_verification_failed")
            await self.storage._store.async_save(candidate)
            if await self.storage._store.async_load() != candidate:
                raise ValueError("rf_migration_pointer_verification_failed")
            migration["status"] = "committed"
            migration.pop("checksum", None)
            migration["checksum"] = digest(migration)
            await self.catalog.async_save(state)
        except BaseException:
            # An uncertain write is resolved from the verified configuration pointer.
            actual = await self.storage._store.async_load()
            if (actual or {}).get("_rf_storage", {}).get("generation") != generation:
                await journal.close()
                raise
            self.metrics["activation_pending"] = True
            raise
        data["_rf_storage"] = metadata
        data["_storage_layout"]["version"] = 4
        self.payload, self.journal, self.enabled = loaded, journal, True
        self.active_metadata = copy.deepcopy(metadata)
        await self._finish_migration(state)
        self.attach_data(data)
        return data

    async def resolve_migration(self):
        if self.root is None or not await asyncio.to_thread(self.root.exists):
            return
        self.claim()
        if await asyncio.to_thread(lambda: any(self.root.glob("transactions.corrupt.*"))):
            raise ValueError("rf_transaction_catalog_corrupt")
        state = await self.catalog.async_load()
        if await asyncio.to_thread(lambda: any(self.root.glob("transactions.corrupt.*"))):
            raise ValueError("rf_transaction_catalog_corrupt")
        if state is None:
            return
        if (not isinstance(state, dict) or state.get("version") != 1
                or not isinstance(state.get("cleanup", []), list)
                or any(not isinstance(value, str) or not value for value in state.get("cleanup", []))):
            raise ValueError("rf_transaction_catalog_invalid")
        migration = state.get("migration")
        if migration:
            if await self._load_recovery_archive() is None:
                raise ValueError("rf_migration_recovery_missing")
            body = {key: value for key, value in migration.items() if key != "checksum"}
            if digest(body) != migration.get("checksum"):
                raise ValueError("rf_migration_state_corrupt")
            current = await self.storage._store.async_load()
            if (current or {}).get("_rf_storage", {}).get("generation") == migration["generation"]:
                await self.get_journal(migration["generation"]).load()
                await self._finish_migration(state)
            elif current == migration["previous"]:
                state["cleanup"] = list(dict.fromkeys(state.get("cleanup", []) + [migration["generation"]]))
                state.pop("migration", None)
                await self.catalog.async_save(state)
            else:
                raise ValueError("rf_migration_configuration_mismatch")

    async def _load_recovery_archive(self):
        def quarantined():
            return self.root is not None and any(self.root.glob("migration_recovery.corrupt.*"))

        if await asyncio.to_thread(quarantined):
            raise ValueError("rf_migration_recovery_corrupt")
        archive = await self.recovery.async_load()
        if await asyncio.to_thread(quarantined):
            raise ValueError("rf_migration_recovery_corrupt")
        if archive is not None:
            if (not isinstance(archive, dict) or type(archive.get("version")) is not int
                    or archive["version"] != 1 or not isinstance(archive.get("configuration"), dict)
                    or not isinstance(archive.get("logical_source"), dict)):
                raise ValueError("rf_migration_recovery_invalid")
            body = {key: value for key, value in archive.items() if key != "checksum"}
            if await asyncio.to_thread(digest, body) != archive.get("checksum"):
                raise ValueError("rf_migration_recovery_corrupt")
        return archive

    async def _finish_migration(self, state):
        state.pop("migration", None)
        await self.catalog.async_save(state)
        if await self.catalog.async_load() != state:
            raise ValueError("rf_migration_completion_failed")

    async def _check_stage_capacity(self):
        if self.root.exists():
            directories = await asyncio.to_thread(lambda: [path for path in self.root.iterdir() if path.is_dir()])
            if len(directories) >= 2:
                raise RuntimeError("rf_bulk_cleanup_required")

    async def prepare_generation(self, data):
        """Only explicit bulk transactions can construct a complete new RF image."""
        if not self.enabled:
            return
        await self.cleanup_generations()
        source_generation = data.get("_rf_storage", {}).get("generation")
        reuse = (source_generation and (source_generation != self.active_metadata.get("generation")
                                       or self._staged is not None)
                 and HistoryJournal.directory_for(self.root, source_generation).exists())
        if not reuse:
            await self._check_stage_capacity()
        generation = source_generation if reuse else secrets.token_hex(16)
        metadata = {"version": 1, "generation": generation, "epochs": {}, "policies": {}}
        payload = {"models": {}, "prepared": {}}
        for sensor_id, sensor in data.get("rf_bridge", {}).get("paired_sensors", {}).items():
            epoch = secrets.token_hex(16)
            metadata["epochs"][sensor_id] = epoch
            metadata["policies"][sensor_id] = operator_policy(sensor)
            payload["models"][epoch] = runtime_fields(sensor)
        if "anchors" in data.get("rf_bridge", {}):
            payload["anchors"] = copy.deepcopy(data["rf_bridge"]["anchors"])
        # No await separates this boundary from the captured image. Observations
        # during preparation must follow it, not disappear into its watermark.
        control = current_control(self)
        snapshot_sequence = (control.restore_sequence if control is not None
                             and control.bulk_restore and not control.committed
                             and control.restore_sequence is not None else self.mutations.sequence)
        preserved_epochs = (control.preserved_epochs if control is not None
                            and control.bulk_restore and not control.committed else None)
        state = await self.catalog.async_load() or {"version": 1, "cleanup": []}
        previous_generation = self.active_metadata["generation"]
        state["cleanup"] = list(dict.fromkeys(state.get("cleanup", []) + [previous_generation, generation]))
        await self.catalog.async_save(state)
        if await self.catalog.async_load() != state:
            raise ValueError("rf_generation_preparation_failed")
        journal = self.get_journal(generation)
        self._staged = {"journal": journal, "payload": payload, "metadata": metadata,
                        "snapshot_sequence": snapshot_sequence,
                        "applied_sequence": snapshot_sequence,
                        "preserved_epochs": preserved_epochs,
                        "previous_metadata": copy.deepcopy(self.active_metadata), "reused": bool(reuse)}
        if reuse:
            existing, _ = await journal.load()
            existing["models"].update(payload["models"])
            existing["prepared"] = {}
            if "anchors" in payload:
                existing["anchors"] = payload["anchors"]
            payload = existing
            bulk = HistoryMutations()
            for key, value in payload.items():
                bulk.record("set", (key,), value)
            await journal.append(bulk.owner, bulk.capture())
        else:
            await journal.create(payload, [])
        loaded, _ = await journal.load()
        if loaded != payload:
            raise ValueError("rf_generation_verification_failed")
        self._staged["payload"] = loaded
        data["_rf_storage"] = metadata

    async def commit_generation(self):
        staged = self._staged
        if staged is None:
            return
        old_epochs = staged["previous_metadata"]["epochs"]
        new_epochs = staged["metadata"]["epochs"]
        replacements = {epoch: new_epochs[sensor_id] for sensor_id, epoch in old_epochs.items()
                        if sensor_id in new_epochs and (staged.get("preserved_epochs") is None
                                                       or epoch in staged["preserved_epochs"])}
        while True:
            watermark = self.mutations.sequence
            extra = [copy.deepcopy(change) for change in self.mutations.capture()
                     if change["sequence"] > staged["applied_sequence"] and
                     (change["path"][0] == "anchors" or
                      change["path"][0] == "models" and change["path"][1] in replacements)]
            for change in extra:
                if change["path"][0] == "models":
                    path = change["path"]
                    change["path"] = (path[0], replacements[path[1]], *path[2:])
            if extra:
                # A failed append leaves both the pending operations and staged
                # image unchanged. The backend deduplicates uncertain commits.
                await staged["journal"].append(self.mutations.owner, extra)
                apply_operations(staged["payload"], extra)
            staged["applied_sequence"] = watermark
            if watermark == self.mutations.sequence:
                break
        self.mutations.committed(watermark)
        self.journal, self.payload = staged["journal"], staged["payload"]
        self.active_metadata = copy.deepcopy(staged["metadata"])
        self.dirty_since = None
        self._publish(self.storage.data["rf_bridge"])
        self._committed_mutation_sequence = watermark
        self._staged = None
        if self.storage._split_layout._merges_admitted:
            self.start(self.storage.get_history_settings()["merge_interval_minutes"])

    async def discard_generation(self):
        if self._staged is not None:
            journal = self._staged["journal"]
            current = await self.storage._store.async_load()
            if (current or {}).get("_rf_storage", {}).get("generation") == journal.generation:
                raise RuntimeError("rf_generation_still_referenced")
            await journal.close()
            reused = self._staged.get("reused")
            self._staged = None
            self.journals.pop(journal.generation, None)
            if reused:
                return
            directory = journal.directory.resolve()
            if directory.parent != self.root.resolve():
                raise ValueError("rf_cleanup_path_invalid")
            try:
                if directory.exists():
                    await asyncio.to_thread(shutil.rmtree, directory)
            except OSError:
                self.metrics["cleanup_backlog"] += 1

    async def cleanup_generations(self):
        async with self._cleanup_lock:
            await self._cleanup_generations()

    async def _cleanup_generations(self):
        if self.root is None:
            return
        state = await self.catalog.async_load()
        if not state:
            return
        current = await self.storage._store.async_load()
        active = (current or {}).get("_rf_storage", {}).get("generation")
        protected = {active, self.active_metadata.get("generation")}
        if self._staged is not None:
            protected.add(self._staged["metadata"]["generation"])
        if (getattr(self.storage, "_system_restore_active", False)
                or getattr(self.storage._split_layout, "_activation_unresolved", False)
                or not self._cleanup_admitted and active):
            return
        remaining = []
        for generation in state.get("cleanup", []):
            if generation in protected:
                remaining.append(generation)
                continue
            directory = HistoryJournal.directory_for(self.root, generation).resolve()
            if directory.parent != self.root.resolve():
                raise ValueError("rf_cleanup_path_invalid")
            try:
                journal = self.journals.get(generation)
                if journal is not None:
                    await journal.close()
                    self.journals.pop(generation, None)
                if directory.exists():
                    await asyncio.to_thread(shutil.rmtree, directory)
            except OSError:
                remaining.append(generation)
                _LOGGER.warning("RF generation cleanup will be retried", exc_info=True)
        if remaining != state.get("cleanup", []):
            state["cleanup"] = remaining
            await self.catalog.async_save(state)
        self.metrics["cleanup_backlog"] = len([value for value in remaining if value not in protected])

    def compose(self, configuration, payload):
        result = copy.deepcopy(configuration)
        result["schema_version"] = 1
        metadata = configuration.get("_rf_storage") or {}
        sensors = result.get("rf_bridge", {}).get("paired_sensors", {})
        if set(metadata.get("epochs", {})) != set(sensors):
            raise ValueError("rf_storage_sensor_pointer_mismatch")
        for sensor_id, epoch in metadata["epochs"].items():
            if epoch not in payload.get("models", {}):
                raise ValueError("rf_storage_model_missing")
            sensors[sensor_id].update(copy.deepcopy(payload["models"][epoch]))
        if "anchors" in payload:
            result.setdefault("rf_bridge", {})["anchors"] = copy.deepcopy(payload["anchors"])
        return result

    async def load(self, configuration):
        self.claim()
        metadata = configuration.get("_rf_storage") or {}
        if (metadata.get("version") != 1 or not isinstance(metadata.get("generation"), str)
                or not metadata["generation"] or not isinstance(metadata.get("epochs"), dict)
                or any(not isinstance(epoch, str) or not epoch for epoch in metadata["epochs"].values())
                or len(set(metadata["epochs"].values())) != len(metadata["epochs"])
                or not isinstance(metadata.get("policies"), dict)):
            raise ValueError("rf_storage_pointer_invalid")
        self.journal = self.get_journal(metadata["generation"])
        self.payload, _ = await self.journal.load()
        if not isinstance(self.payload.get("models"), dict) or not isinstance(self.payload.get("prepared"), dict):
            raise ValueError("rf_storage_payload_invalid")
        self.enabled = True
        self.active_metadata = copy.deepcopy(metadata)
        await self.resolve_control(configuration)
        return self.compose(configuration, self.payload)

    def attach_data(self, data):
        rf = data.setdefault("rf_bridge", {})
        if not isinstance(rf, ScopedRFData):
            rf = ScopedRFData(rf, self)
            data["rf_bridge"] = rf
        dict.setdefault(rf, "paired_sensors", {})
        for sensor_id, sensor in dict.__getitem__(rf, "paired_sensors").items():
            epoch = data["_rf_storage"]["epochs"][sensor_id]
            sensors = dict.__getitem__(rf, "paired_sensors")
            callback = self._sensor_callback(sensor_id, epoch)
            if isinstance(sensor, SensorRuntimeRow):
                sensor.rebind(callback)
            else:
                sensors[sensor_id] = SensorRuntimeRow(sensor, callback)
            self._link_model_projection(sensors[sensor_id], epoch)
        if dict.__contains__(rf, "anchors"):
            def changed(operation, path, value):
                if not self._projecting:
                    self.record(operation, ("anchors",) + path, value)
            dict.__setitem__(rf, "anchors", watch(dict.__getitem__(rf, "anchors"), changed, ()))
        return rf

    def _link_model_projection(self, sensor, epoch):
        runtime = self.payload.get("models", {}).get(epoch)
        if runtime is not None and "model" in sensor:
            # One mutable JSON projection, plus immutable captured journal values.
            # Linking retains the public dictionary's identity after rollback.
            runtime["model"] = sensor["model"]

    def _sensor_callback(self, sensor_id, epoch):
        def changed(operation, path, value):
            if (not self._projecting and path and path[0] in SENSOR_RUNTIME_FIELDS
                    and self.active_metadata.get("epochs", {}).get(sensor_id) == epoch):
                self.record(operation, ("models", epoch) + path, value)
        return changed

    def record(self, operation, path, value=None):
        if self._closed:
            raise RuntimeError("rf_storage_closed")
        scalar = operation == "set" and type(path) is MutationPath and type(value) in _SCALAR_VALUE_TYPES
        batch = self._code_evidence_batch
        if batch is not None:
            if (scalar and len(path) == 6 and path[0] == "models"
                    and path[2:4] == ("model", "code_evidence")):
                node = self.payload
                for key in path[:-1]:
                    node = node[key]
                previous = node.get(path[-1], _MISSING)
                if path not in batch:
                    batch[path] = [previous, value]
                else:
                    batch[path][1] = value
                node[path[-1]] = value
                return
            self._drain_code_evidence_batch()
        self.mutations.record(operation, path, value,
                              count=value if operation == "trim" else None)
        change = self.mutations.pending[-1]
        if scalar:
            # Resolve from the live root; replacements cannot leave a cached parent.
            node = self.payload
            try:
                for key in path[:-1]:
                    node = node[key]
            except KeyError:
                apply_operations(self.payload, [change])
            else:
                node[path[-1]] = value
        else:
            apply_operations(self.payload, [change])
        if self.dirty_since is None:
            self.dirty_since = time.monotonic()
        self._ensure_runner()

    def _drain_code_evidence_batch(self):
        batch = self._code_evidence_batch
        if not batch:
            return
        for path, (previous, value) in batch.items():
            if type(previous) is not type(value) or previous != value:
                self.mutations.record("set", path, value)
                if self.dirty_since is None:
                    self.dirty_since = time.monotonic()
        batch.clear()
        if self.dirty_since is not None:
            self._ensure_runner()

    @contextmanager
    def _coalesce_code_evidence(self):
        """Coalesce commuting leaves within one synchronous role calculation."""
        if self._code_evidence_batch is not None:
            yield
            return
        self._code_evidence_batch = {}
        try:
            yield
        finally:
            try:
                self._drain_code_evidence_batch()
            finally:
                self._code_evidence_batch = None

    def bind_model(self, manager, sensor_id):
        if not self.enabled or current_control(self) is not None:
            return
        self.managers.add(manager)
        model = manager._sensor_models.get(sensor_id)
        if model is None:
            return
        sensor = self.storage.data["rf_bridge"]["paired_sensors"][sensor_id]
        epoch = self.active_metadata["epochs"][sensor_id]
        if model.__dict__.get("_rf_epoch") == epoch:
            return
        projection = model.serialize()
        if sensor.get("model") != projection:
            sensor["model"] = projection
        self._link_model_projection(sensor, epoch)

        def changed(operation, path, value):
            if manager not in self.managers or self.active_metadata.get("epochs", {}).get(sensor_id) != epoch:
                return
            self.record(operation, path, value)

        watch(model, changed, ("models", epoch, "model"))
        object.__setattr__(model, "_rf_epoch", epoch)

    def _ensure_runner(self):
        if self._stop or self._runner is not None and not self._runner.done():
            return

        async def run():
            failures = 0
            while self.mutations.pending and not self._stop:
                self._wake.clear()
                interval = self.storage.get_history_settings()["flush_interval_seconds"]
                deadline = (self.dirty_since or time.monotonic()) + interval
                if failures:
                    deadline = time.monotonic() + (5, 30, 120, 600)[min(failures - 1, 3)]
                try:
                    await asyncio.wait_for(self._wake.wait(), max(0, deadline - time.monotonic()))
                    continue
                except asyncio.TimeoutError:
                    pass
                try:
                    if not await self.flush("interval"):
                        await asyncio.sleep(0.1)
                        continue
                    failures = 0
                except Exception:
                    failures += 1
                    _LOGGER.exception("RF learning commit failed; observations remain pending")
        self._runner = asyncio.create_task(run())

    async def flush(self, reason="explicit"):
        if not self.enabled:
            return True
        if self.storage._system_restore_active:
            return False
        self._drain_code_evidence_batch()
        target = self.mutations.sequence
        async with self._flush_lock:
            changes = [change for change in self.mutations.capture() if change["sequence"] <= target]
            if not changes:
                return True
            started = time.perf_counter()
            try:
                previous_bytes = self.journal.metrics["writer_bytes_written"]
                sequence = await self.journal.append(self.mutations.owner, changes)
                self.mutations.committed(sequence)
                self._committed_mutation_sequence = sequence
                self.metrics["commits"] += 1
                self.metrics["consecutive_commit_failures"] = 0
                self.metrics["last_commit_ms"] = round((time.perf_counter() - started) * 1000, 3)
                self.metrics["last_commit_at"] = time.time()
                self.metrics["committed_bytes"] += self.journal.metrics["writer_bytes_written"] - previous_bytes
                self.dirty_since = time.monotonic() if self.mutations.pending else None
                return True
            except BaseException:
                self.metrics["commit_failures"] += 1
                self.metrics["consecutive_commit_failures"] += 1
                raise

    @asynccontextmanager
    async def control(self):
        if not self.enabled or current_control(self) is not None:
            yield
            return
        async with self._control_lock:
            if self.metrics["activation_pending"]:
                await self.resolve_control(await self.storage._store.async_load())
            control = RFControl(self)
            token = RF_CONTROL.set(control)
            try:
                yield control
            finally:
                RF_CONTROL.reset(token)

    @asynccontextmanager
    async def restore_scope(self):
        """Isolate a bulk RF candidate until its configuration pointer commits."""
        async with self.control():
            control = current_control(self)
            if control is not None:
                control.bulk_restore = True
                # Preflight snapshots must see learning committed/collected
                # during their own I/O, not the control's initial private copy.
                control.committed = True
            yield

    def stage_restore(self, snapshot, *, preserve_learning=False):
        from .storage_compat import restore_mapping_in_place
        control = current_control(self)
        if not self.enabled:
            restore_mapping_in_place(self.storage.data, snapshot)
            return
        if control is None or not control.bulk_restore:
            raise RuntimeError("rf_restore_scope_required")
        # Capture compatibility before redirecting this task's RF mapping. An
        # explicit replacement/reset must not inherit old-incarnation updates.
        rf = self.storage.data["rf_bridge"]
        live = dict.__getitem__(rf, "paired_sensors")
        target = copy.deepcopy(snapshot.get("rf_bridge", {}))
        identity_fields = ("id", "type", "signature", "baseline", "created_at")
        if preserve_learning:
            for sensor_id, sensor in target.get("paired_sensors", {}).items():
                if sensor_id in live and all(live[sensor_id].get(key) == sensor.get(key)
                                             for key in identity_fields):
                    sensor.update(runtime_fields(live[sensor_id]))
            if dict.__contains__(rf, "anchors"):
                target["anchors"] = copy.deepcopy(dict.__getitem__(rf, "anchors"))
        control.preserved_epochs = {
            epoch for sensor_id, epoch in self.active_metadata["epochs"].items()
            if sensor_id in target.get("paired_sensors", {}) and sensor_id in live
            and snapshot.get("_rf_storage", {}).get("epochs", {}).get(sensor_id, epoch) == epoch
            and all(live[sensor_id].get(key) == target["paired_sensors"][sensor_id].get(key)
                    for key in identity_fields)
            and live[sensor_id].get("model") == target["paired_sensors"][sensor_id].get("model")
        }
        control.restore_sequence = self.mutations.sequence
        control.candidate = target
        control.candidate.setdefault("bursts", [])
        control.committed = False
        restore_mapping_in_place(self.storage.data, {**snapshot, "rf_bridge": control.candidate})

    async def commit_control(self, save_callback):
        control = current_control(self)
        if control is None:
            raise RuntimeError("rf_control_scope_required")
        for manager in self.managers:
            for sensor_id, model in manager._sensor_models.items():
                sensor = control.candidate.get("paired_sensors", {}).get(sensor_id)
                if sensor is not None:
                    sensor["model"] = model.serialize()
        before = control.baseline.get("paired_sensors", {})
        after = control.candidate.get("paired_sensors", {})
        previous = copy.deepcopy(self.storage.data["_rf_storage"])
        metadata = copy.deepcopy(previous)
        transaction = secrets.token_hex(16)
        metadata["transaction"] = transaction
        prepared = {"epochs": {}, "changes": {}, "removed": [], "policies": {}, "replacements": {}}
        replaced = {sensor_id for manager_id, models in control.models.items()
                    for sensor_id, model in models.items()
                    if control.original_models[manager_id].get(sensor_id) != id(model)}
        for sensor_id, sensor in after.items():
            changes = _changes(runtime_fields(before.get(sensor_id, {})), runtime_fields(sensor))
            old_epoch = previous["epochs"].get(sensor_id)
            if changes or old_epoch is None or sensor_id in replaced:
                epoch = secrets.token_hex(16)
                prepared["epochs"][sensor_id] = {"old": old_epoch, "new": epoch}
                prepared["changes"][sensor_id] = changes
                metadata["epochs"][sensor_id] = epoch
                if sensor_id in replaced:
                    prepared["replacements"][sensor_id] = runtime_fields(sensor)
            prepared["policies"][sensor_id] = operator_policy(sensor)
        for sensor_id in before.keys() - after.keys():
            old_epoch = metadata["epochs"].pop(sensor_id)
            prepared["removed"].append(old_epoch)
        metadata["policies"] = prepared["policies"]
        prepared["metadata"] = metadata
        try:
            self.record("set", ("prepared", transaction), prepared)
            if not await self.flush("control_prepare"):
                raise RuntimeError("rf_control_commit_deferred")
            self.storage.data["_rf_storage"] = metadata
            await save_callback()
        except BaseException:
            persisted = await self.storage._store.async_load()
            if (persisted or {}).get("_rf_storage", {}).get("transaction") == transaction:
                self.metrics["activation_pending"] = True
            else:
                self.storage.data["_rf_storage"] = previous
                self.record("delete", ("prepared", transaction))
            raise
        self.metrics["activation_pending"] = True
        await self._activate(transaction, candidate=control.candidate)
        control.committed = True
        self.metrics["activation_pending"] = False

    async def _activate(self, transaction, *, candidate=None, metadata=None):
        if self.payload.get("activated_transaction") == transaction:
            if not await self.flush("control_activation_retry"):
                raise RuntimeError("rf_control_activation_deferred")
            self._housekeep_control(metadata or self.storage.data["_rf_storage"])
            return
        prepared = self.payload.get("prepared", {}).get(transaction)
        if prepared is None:
            raise ValueError("rf_prepared_control_missing")
        if not await self.flush("pre_activation"):
            raise RuntimeError("rf_control_activation_deferred")
        for sensor_id, epochs in prepared["epochs"].items():
            epoch, old = epochs["new"], epochs["old"]
            replacement = prepared.get("replacements", {}).get(sensor_id)
            if replacement is not None:
                self.record("set", ("models", epoch), replacement)
            elif old is not None:
                self.mutations.record("copy", ("models", epoch))
                change = self.mutations.pending[-1]
                change["source"] = ["models", old]
                apply_operations(self.payload, [change])
            else:
                self.record("set", ("models", epoch), {})
            for operation in prepared["changes"][sensor_id]:
                self.record(operation["op"], ("models", epoch) + tuple(operation["path"]), operation.get("value"))
        self.record("set", ("activated_transaction",), transaction)
        if candidate is not None:
            # No await separates the fork from publication. Later observations
            # target the new epoch and follow its activation in journal order.
            self._publish(candidate)
        if not await self.flush("control_activation"):
            raise RuntimeError("rf_control_activation_deferred")
        # Deletion after activation is ordinary, retryable journal housekeeping.
        self._housekeep_control(prepared["metadata"])

    def _housekeep_control(self, metadata):
        active = set(metadata["epochs"].values())
        for epoch in tuple(self.payload["models"]):
            if epoch not in active:
                self.record("delete", ("models", epoch))
        for name in tuple(self.payload["prepared"]):
            self.record("delete", ("prepared", name))

    async def resolve_control(self, configuration):
        transaction = (configuration or {}).get("_rf_storage", {}).get("transaction")
        if transaction:
            await self._activate(transaction, metadata=configuration["_rf_storage"])
        else:
            # Unreferenced preparations never became configuration authority.
            self._housekeep_control((configuration or {})["_rf_storage"])
        if self.metrics["activation_pending"] and isinstance((self.storage.data or {}).get("rf_bridge"), ScopedRFData):
            self.storage.data["_rf_storage"] = copy.deepcopy(configuration["_rf_storage"])
            self._publish(self.compose(configuration, self.payload)["rf_bridge"])
        self.metrics["activation_pending"] = False

    def _publish(self, candidate):
        rf = self.storage.data["rf_bridge"]
        committed = {key: copy.deepcopy(value) for key, value in candidate.items() if key != "bursts"}
        metadata = self.storage.data["_rf_storage"]
        self.active_metadata = copy.deepcopy(metadata)
        for sensor_id, epoch in metadata["epochs"].items():
            committed["paired_sensors"][sensor_id].update(copy.deepcopy(self.payload["models"][epoch]))
        committed["bursts"] = dict.get(rf, "bursts", [])
        from .storage_compat import restore_mapping_in_place
        token = RF_CONTROL.set(None)
        self._projecting = True
        try:
            restore_mapping_in_place(rf, committed)
            self.attach_data(self.storage.data)
        finally:
            self._projecting = False
            RF_CONTROL.reset(token)
        for manager in self.managers:
            from .rf_bridge.pairing_types import SensorModel
            manager._committed_models.clear()
            for sensor_id, sensor in dict.__getitem__(rf, "paired_sensors").items():
                model = sensor.get("model")
                if model is not None:
                    ownership = {key: model.get(key, []) for key in (
                        "primary_codes", "secondary_codes", "background_baseline", "trigger_capable_codes")}
                    manager._committed_models[sensor_id] = SensorModel.restore(ownership, model)
            # Bind against committed state even though the calling control is still active.
            token = RF_CONTROL.set(None)
            try:
                for sensor_id in manager._committed_models: self.bind_model(manager, sensor_id)
            finally:
                RF_CONTROL.reset(token)
        control = current_control(self)
        if control is not None and control.bulk_restore:
            control.committed = True

    def start(self, interval_minutes=15):
        if self.enabled and not self._stop:
            self.journal.start(interval_minutes)
            if self._cleanup_admitted and (self._cleanup_runner is None or self._cleanup_runner.done()):
                self._cleanup_runner = asyncio.create_task(self._run_cleanup())

    async def _run_cleanup(self):
        # Admission follows mandatory restore recovery. Maintenance shares the
        # startup grace period; cleanup failures never enter the writer's path.
        delay = 120
        while not self._stop:
            self._cleanup_wake.clear()
            try:
                await asyncio.wait_for(self._cleanup_wake.wait(), delay)
            except asyncio.TimeoutError:
                pass
            if self._stop:
                break
            try:
                await self.cleanup_generations()
                delay = 60 if self.metrics["cleanup_backlog"] else 900
            except Exception:
                _LOGGER.warning("RF storage cleanup remains pending", exc_info=True)
                delay = 60

    def persistence_priority(self, pending):
        for journal in self.journals.values():
            if pending: journal._persistence_pending.set()
            else: journal._persistence_pending.clear()

    def stop_merges(self):
        self._stop = True
        self._wake.set()
        self._cleanup_wake.set()
        for journal in self.journals.values(): journal.stop_merges()

    async def close(self):
        if self._close_task is None or self._close_task.done() and not self._closed:
            self._close_task = asyncio.create_task(self._close())
        cancellation = None
        deadline = time.monotonic() + 10
        diagnosed = False
        while True:
            try:
                if diagnosed:
                    await asyncio.shield(self._close_task)
                else:
                    await asyncio.wait_for(asyncio.shield(self._close_task),
                                           max(0, deadline - time.monotonic()))
                break
            except asyncio.TimeoutError:
                diagnosed = True
                _LOGGER.error("RF storage shutdown stalled; predecessor retains file ownership")
            except asyncio.CancelledError as error:
                if self._close_task.done():
                    self._close_task.result()
                cancellation = cancellation or error
        if cancellation is not None:
            raise cancellation

    async def _close(self):
        self.stop_merges()
        for task in (self._runner, self._cleanup_runner):
            if task is not None and not task.cancelled():
                await asyncio.shield(task)
        if self.metrics["activation_pending"]:
            await self.resolve_control(await self.storage._store.async_load())
        if not await self.flush("shutdown"):
            raise RuntimeError("rf_shutdown_commit_deferred")
        for journal in self.journals.values(): await journal.close()
        self._closed = True
        key = getattr(self, "_owned_root", None)
        if key is not None and _ROOT_OWNERS.get(key) is self:
            _ROOT_OWNERS.pop(key)

    def health(self):
        return {**(self.journal.metrics if self.journal else {}), **self.metrics,
                **self.mutations.health(),
                "enabled": self.enabled, "dirty": bool(self.mutations.pending),
                "oldest_unsaved_seconds": round(time.monotonic() - self.dirty_since, 3)
                    if self.dirty_since is not None else 0}
