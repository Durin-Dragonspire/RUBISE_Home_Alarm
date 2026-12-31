"""SQL-free history journal and independently scheduled snapshot consolidation."""
from __future__ import annotations

import asyncio
from bisect import bisect_left
import copy
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timedelta, timezone
from decimal import Decimal
from functools import lru_cache
import hashlib
import json
import logging
import os
from pathlib import Path
import shutil
import threading
import time
from uuid import uuid4

_LOGGER = logging.getLogger(__name__)
SOFT_JOURNAL_BYTES = 8 * 1024 * 1024
MIN_RESERVE_BYTES = 32 * 1024 * 1024
BLOCK_BYTES = 64 * 1024
MAX_BATCH_OPERATIONS = 1024
MAX_BATCH_PAYLOAD_BYTES = 256 * 1024
_OWNERS = set()
_OWNERS_LOCK = threading.Lock()
_ATOMIC_VALUE_TYPES = frozenset({str, int, float, bool, type(None)})


class JournalMaintenance:
    """Fair consolidation capacity shared by journals; writers never acquire it."""

    def __init__(self):
        self.lock = asyncio.Lock()
        self.journals = set()

    def reserve_bytes(self):
        now = time.monotonic()
        growth = sum(size for journal in tuple(self.journals)
                     for when, size in journal._growth if now - when < 900)
        return max(MIN_RESERVE_BYTES, growth * 2)


def canonical(value):
    return json.dumps(value, sort_keys=True, separators=(",", ":"),
                      ensure_ascii=True, allow_nan=False).encode("utf-8")


def digest(value):
    return hashlib.sha256(canonical(value)).hexdigest()


def estimated_json_bytes(value):
    """Cheap conservative JSON size estimate; never used for integrity checks."""
    kind = type(value)
    if kind is str:
        return 2 + 12 * len(value)
    if kind is int:
        return 2 + value.bit_length()
    if kind is float:
        return 32
    if value is None or kind is bool:
        return 5
    if isinstance(value, dict):
        return 2 + sum(estimated_json_bytes(key) + estimated_json_bytes(item) + 2
                       for key, item in value.items())
    if isinstance(value, (list, tuple)):
        return 2 + sum(estimated_json_bytes(item) + 1 for item in value)
    return 128


@lru_cache(maxsize=8192)
def _estimated_path_bytes(path):
    # RF updates repeatedly address the same leaves. Bound the cache across
    # generations; values and mutable payloads are never retained here.
    return estimated_json_bytes(path)


class MutationPath(tuple):
    """Validated, immutable internal address; JSON replay still validates lists."""

    __slots__ = ()

    def __new__(cls, parts):
        path = tuple(parts)
        if not path or any(type(key) is not str and
                           (type(key) is not int or key < 0) for key in path):
            raise ValueError("history_journal_path_invalid")
        return tuple.__new__(cls, path)


def apply_operations(payload, operations):
    """Apply ordered mutations; paths refer only to the history document."""
    for change in operations:
        path = change["path"]
        if not isinstance(path, (list, tuple)) or not path:
            raise ValueError("history_journal_path_invalid")
        if type(path) is not MutationPath:
            for key in path:
                kind = type(key)
                if kind is not str and (kind is not int or key < 0):
                    raise ValueError("history_journal_path_invalid")
        node = payload
        for key in path[:-1]:
            try:
                node = node[key]
            except KeyError:
                if isinstance(node, dict):
                    node = node.setdefault(key, {})
                else:
                    raise
        key = path[-1]
        operation = change["op"]
        if operation == "copy":
            source = change.get("source")
            if (not isinstance(source, list) or not source or
                    any(type(part) not in {str, int} for part in source)):
                raise ValueError("journal_copy_source_invalid")
            value = payload
            for part in source:
                value = value[part]
            node[key] = copy.deepcopy(value)
        elif operation == "set":
            value = change["value"]
            node[key] = value if type(value) in _ATOMIC_VALUE_TYPES else copy.deepcopy(value)
        elif operation == "delete":
            if isinstance(node, dict):
                node.pop(key, None)
            else:
                del node[key]
        elif operation == "append":
            if isinstance(node, dict):
                node.setdefault(key, []).extend(copy.deepcopy(change["value"]))
            else:
                node[key].extend(copy.deepcopy(change["value"]))
        elif operation in {"set_add", "set_remove"}:
            values = node[key]
            for value in change["value"]:
                index = bisect_left(values, value)
                present = index < len(values) and values[index] == value
                if operation == "set_add" and not present:
                    values.insert(index, value)
                elif operation == "set_remove" and present:
                    del values[index]
        elif operation == "trim":
            if type(change.get("count")) is not int or change["count"] < 0:
                raise ValueError("history_journal_trim_invalid")
            del node[key][:change["count"]]
        else:
            raise ValueError("history_journal_operation_invalid")


class HistoryMutations:
    """Immutable deltas captured when an owner mutates history, not at flush."""

    def __init__(self, *, track_rebases=True, immutable_paths=False):
        self.owner = uuid4().hex
        self.track_rebases = track_rebases
        self.immutable_paths = immutable_paths
        self.sequence = 0
        self.pending = []
        self.sources = {}
        self.anchors = {}
        self.appended_rows = {}
        self.sizes = {}
        self.pending_bytes = 0

    def record(self, operation, path, value=None, *, count=None, anchors=()):
        if type(path) is not MutationPath:
            path = tuple(path)
        self.sequence += 1
        change = {"sequence": self.sequence, "op": operation,
                  "path": path if self.immutable_paths else list(path)}
        if operation in {"set", "append", "set_add", "set_remove"}:
            change["value"] = value if type(value) in _ATOMIC_VALUE_TYPES else copy.deepcopy(value)
        if operation == "trim":
            change["count"] = count
        self.pending.append(change)
        size = 96 + _estimated_path_bytes(path)
        if "value" in change:
            size += estimated_json_bytes(change["value"])
        self.sizes[self.sequence] = size
        self.pending_bytes += size
        if self.track_rebases:
            self.anchors[self.sequence] = tuple(anchors)
            if operation == "append":
                self.appended_rows[self.sequence] = tuple(id(row) for row in value)
            try:
                task = asyncio.current_task()
            except RuntimeError:
                task = None
            self.sources[self.sequence] = id(task) if task else None

    def capture(self):
        return list(self.pending)

    def committed(self, sequence):
        self.pending[:] = [item for item in self.pending if item["sequence"] > sequence]
        self.sources = {key: source for key, source in self.sources.items() if key > sequence}
        self.anchors = {key: value for key, value in self.anchors.items() if key > sequence}
        self.appended_rows = {key: value for key, value in self.appended_rows.items() if key > sequence}
        self.sizes = {key: value for key, value in self.sizes.items() if key > sequence}
        self.pending_bytes = sum(self.sizes.values())

    def retain_pending(self):
        sequences = {item["sequence"] for item in self.pending}
        for name in ("sources", "anchors", "appended_rows", "sizes"):
            setattr(self, name, {key: value for key, value in getattr(self, name).items() if key in sequences})
        self.pending_bytes = sum(self.sizes.values())

    def health(self):
        return {"pending_mutation_count": len(self.pending),
                "pending_mutation_estimated_bytes": self.pending_bytes,
                "pending_bytes_are_estimates": True}

    def rebase(self, payload, changes, indexes):
        """Translate concurrent row addresses when a bulk edit rolls back."""
        if not self.track_rebases:
            raise RuntimeError("journal_row_rebasing_disabled")
        rebased = []
        for change in changes:
            path = list(change["path"])
            for position, identity in self.anchors.get(change["sequence"], ()):
                index = indexes.get(tuple(path[:position]), {}).get(identity)
                if index is None:
                    break
                path[position] = index
            else:
                item = {**change, "path": path}
                node = payload
                for key in path[:-1]:
                    node = node.get(key, {}) if isinstance(node, dict) else node[key]
                previous = node.get(path[-1], []) if isinstance(node, dict) else node[path[-1]]
                length = len(previous) if isinstance(previous, list) else 0
                apply_operations(payload, [item])
                if item["op"] == "append":
                    mapping = indexes.setdefault(tuple(path), {})
                    for offset, identity in enumerate(self.appended_rows.get(item["sequence"], ())):
                        mapping[identity] = length + offset
                elif item["op"] == "delete" and isinstance(path[-1], int):
                    indexes[tuple(path[:-1])] = {
                        identity: index - int(index > path[-1])
                        for identity, index in indexes.get(tuple(path[:-1]), {}).items() if index != path[-1]}
                elif item["op"] == "trim":
                    indexes[tuple(path)] = {
                        identity: index - item["count"]
                        for identity, index in indexes.get(tuple(path), {}).items() if index >= item["count"]}
                rebased.append(item)
        return rebased


class MergeStopped(Exception):
    """Cooperative stop leaves the previous published snapshot authoritative."""


class HistoryJournal:
    """One generation: two snapshots, two journals and independent heads.

    Only the writer touches runtime.json. Only the merger touches checkpoint.json.
    Journal rotation uses the last fully published checkpoint, never a merge lock.
    """

    def __init__(self, directory, generation, *, recovery_archive=True,
                 snapshot_prefix="history", maintenance=None):
        self.directory = Path(directory)
        self._ownership_key = str(self.directory.resolve())
        with _OWNERS_LOCK:
            if self._ownership_key in _OWNERS:
                raise RuntimeError("history_journal_predecessor_still_owns_files")
            _OWNERS.add(self._ownership_key)
        self.generation = str(generation)
        self.recovery_archive = recovery_archive
        self.snapshot_prefix = snapshot_prefix
        self.maintenance = maintenance
        if maintenance is not None:
            maintenance.journals.add(self)
        self._writer_executor = ThreadPoolExecutor(max_workers=1, thread_name_prefix="alarm-journal")
        self._merge_executor = ThreadPoolExecutor(max_workers=1, thread_name_prefix="alarm-merge")
        self._write_lock = asyncio.Lock()
        self._merge_task = None
        self._scheduler = None
        self._stop = threading.Event()
        self._write_pending = threading.Event()
        self._persistence_pending = threading.Event()
        self._worker_futures = set()
        self._closed = False
        self._closing = False
        self._close_task = None
        self._writer = None
        self._checkpoint = None
        self._ready_at = None
        self._wake = asyncio.Event()
        self._interval = 900
        self._merge_requested = False
        self._last_merge_monotonic = time.monotonic()
        self._growth = []
        self._growth_started_at = time.monotonic()
        self._recovery_cleanup_due = 0
        self._writer_staging_pending = set()
        self._merge_staging_pending = set()
        self._loop = None
        self.metrics = {"merge_running": False, "merge_failures": 0, "merges": 0,
                        "merge_stage": "idle", "consecutive_merge_failures": 0,
                        "last_merge_at": None, "last_merge_ms": 0.0,
                        "replay_ms": 0.0, "journal_bytes": 0, "unmerged_bytes": 0,
                        "cleanup_backlog": 0, "cleanup_failures": 0, "file_count": 0,
                        "writer_bytes_written": 0, "maintenance_bytes_written": 0,
                        "commit_batches": 0, "oversized_mutations": 0,
                        "max_batch_operations": MAX_BATCH_OPERATIONS,
                        "max_batch_payload_bytes": MAX_BATCH_PAYLOAD_BYTES}

    @staticmethod
    def directory_for(root, generation):
        return Path(root) / hashlib.sha256(str(generation).encode()).hexdigest()[:32]

    def _load_json(self, name):
        with (self.directory / name).open("rb") as handle:
            if name.startswith(self.snapshot_prefix + ".") or name == "purge_recovery.json":
                value = self._decode_stream(handle)
            else:
                value = json.load(handle)
        if name in {"runtime.json", "checkpoint.json"}:
            expected = value.pop("head_checksum", None)
            if digest(value) != expected:
                raise ValueError("history_journal_metadata_checksum_mismatch")
        return value

    def _decode_stream(self, handle, *, compatible=False):
        import ijson
        from ijson.common import ObjectBuilder

        maintenance = threading.current_thread().name.startswith("alarm-merge")
        cooperate = self._cooperate if maintenance else lambda: None

        class Reader:
            def read(self, size=-1):
                cooperate()
                if maintenance:
                    time.sleep(0)
                return handle.read(min(size, BLOCK_BYTES) if size >= 0 else BLOCK_BYTES)

        parser = ijson.get_backend("python") if compatible else ijson
        builder = ObjectBuilder()
        keys = {}
        try:
            for index, (event, value) in enumerate(parser.basic_parse(Reader(), buf_size=BLOCK_BYTES)):
                if index % 512 == 0:
                    cooperate()
                    if maintenance:
                        time.sleep(0)
                if event == "map_key":
                    value = keys.setdefault(value, value)
                builder.event(event, float(value) if isinstance(value, Decimal) else value)
        except ijson.JSONError as error:
            if maintenance:
                self._release_private_payload(builder.value)
            raise ValueError("history_json_stream_invalid") from error
        except BaseException:
            if maintenance:
                self._release_private_payload(builder.value)
            raise
        return builder.value

    @staticmethod
    def _release_private_payload(payload):
        # Dropping a large tree in one refcount operation can itself hold the GIL.
        stack = [payload]
        steps = 0
        while stack:
            node = stack[-1]
            if isinstance(node, dict) and node:
                _, value = node.popitem()
            elif isinstance(node, list) and node:
                value = node.pop()
            else:
                stack.pop()
                continue
            if isinstance(value, (dict, list)):
                stack.append(value)
            steps += 1
            if steps % 2048 == 0:
                # A zero-duration yield can immediately reacquire the GIL on
                # Windows and starve the loop throughout a large destruction.
                # Cleanup cannot be cancelled halfway and drop the remaining
                # tree synchronously, but it can relinquish CPU in short steps.
                time.sleep(0.001)

    def _compatible_document(self, name):
        # YAJL replaces lone UTF-16 surrogates, which Python JSON preserves.
        # Reparse the same bytes with the library's Python backend when the
        # stored checksum disagrees; never substitute another generation.
        with (self.directory / name).open("rb") as handle:
            return self._decode_stream(handle, compatible=True)

    def _maintenance_digest(self, value):
        checksum = hashlib.sha256()
        pending = bytearray()
        for fragment in json.JSONEncoder(sort_keys=True, ensure_ascii=True,
                                         allow_nan=False, separators=(",", ":")).iterencode(value):
            pending.extend(fragment.encode())
            if len(pending) >= BLOCK_BYTES:
                self._cooperate()
                checksum.update(pending)
                pending.clear()
        checksum.update(pending)
        return checksum.hexdigest()

    def _open_private(self, path, *, truncate=False):
        flags = os.O_RDWR | os.O_CREAT | (os.O_TRUNC if truncate else 0)
        return os.fdopen(os.open(path, flags, 0o600), "w+b")

    def _sync_directory(self):
        if os.name != "nt":
            descriptor = os.open(self.directory, os.O_RDONLY)
            try:
                os.fsync(descriptor)
            finally:
                os.close(descriptor)

    def _cooperate(self, *, reserve=False):
        if self._stop.is_set():
            raise MergeStopped()
        journals = tuple(self.maintenance.journals) if self.maintenance is not None else (self,)
        while any(journal._write_pending.is_set() or journal._persistence_pending.is_set()
                  for journal in journals):
            if self._stop.wait(0.005):
                raise MergeStopped()
        if reserve:
            recent = sum(size for when, size in self._growth if time.monotonic() - when < 900)
            reserved = (self.maintenance.reserve_bytes() if self.maintenance is not None
                        else max(MIN_RESERVE_BYTES, recent * 2))
            if shutil.disk_usage(self.directory).free < reserved + BLOCK_BYTES:
                raise OSError("history_merge_journal_reserve")

    def _atomic_json(self, name, value, *, maintenance=False):
        if name in {"runtime.json", "checkpoint.json"}:
            value = {**value, "head_checksum": digest(value)}
        path = self.directory / name
        temporary = path.with_suffix(path.suffix + ".tmp")
        file_checksum = hashlib.sha256()
        metric = "maintenance_bytes_written" if maintenance else "writer_bytes_written"
        try:
            with self._open_private(temporary, truncate=True) as handle:
                pending = bytearray()
                for fragment in json.JSONEncoder(sort_keys=True, ensure_ascii=True,
                                                 allow_nan=False, separators=(",", ":")).iterencode(value):
                    pending.extend(fragment.encode())
                    while len(pending) >= BLOCK_BYTES:
                        if maintenance:
                            self._cooperate(reserve=True)
                        block = pending[:BLOCK_BYTES]
                        handle.write(block)
                        self.metrics[metric] += len(block)
                        file_checksum.update(block)
                        del pending[:BLOCK_BYTES]
                if maintenance:
                    self._cooperate(reserve=True)
                handle.write(pending)
                self.metrics[metric] += len(pending)
                file_checksum.update(pending)
                handle.flush()
                os.fsync(handle.fileno())
            if maintenance:
                self._cooperate()
            os.replace(temporary, path)
            self._sync_directory()
            return file_checksum.hexdigest()
        finally:
            self._remove_staging(temporary)

    def _remove_staging(self, path):
        pending = (self._writer_staging_pending if path.name == "runtime.json.tmp"
                   else self._merge_staging_pending)
        try:
            path.unlink(missing_ok=True)
            pending.discard(path.name)
        except OSError:
            pending.add(path.name)
            self.metrics["cleanup_failures"] += 1
            if self._loop is not None and not self._stop.is_set():
                self._loop.call_soon_threadsafe(self._wake.set)
            _LOGGER.warning("History staging cleanup will be retried", exc_info=True)
        self.metrics["cleanup_backlog"] = (
            len(self._writer_staging_pending) + len(self._merge_staging_pending))

    def _cleanup_staging(self, writer):
        # Each executor removes only its own staging names, between publications.
        # Pending journal writes take priority over optional writer housekeeping.
        pending = self._writer_staging_pending if writer else self._merge_staging_pending
        for name in tuple(pending):
            if self._stop.is_set() or writer and self._write_pending.is_set():
                return
            if not writer:
                self._cooperate()
            self._remove_staging(self.directory / name)

    async def cleanup_staging(self):
        if self._stop.is_set():
            return
        if self._writer_staging_pending:
            await self._run(self._writer_executor, self._cleanup_staging, True)
        if self._merge_staging_pending:
            await self._run(self._merge_executor, self._cleanup_staging, False)

    async def _run(self, executor, callback, *args):
        if self._closed or self._closing:
            raise RuntimeError("history_journal_closed")
        future = executor.submit(callback, *args)
        self._worker_futures.add(future)
        wrapped = asyncio.wrap_future(future)
        cancellation = None
        try:
            while True:
                try:
                    result = await asyncio.shield(wrapped)
                    break
                except asyncio.CancelledError as err:
                    if wrapped.cancelled():
                        raise
                    cancellation = cancellation or err
                    if executor is self._merge_executor:
                        self._stop.set()
            if cancellation is not None:
                raise cancellation
            return result
        finally:
            self._worker_futures.discard(future)

    def _create(self, payload, recovery):
        self.directory.parent.mkdir(parents=True, exist_ok=True, mode=0o700 if os.name != "nt" else 0o755)
        self.directory.mkdir(exist_ok=True, mode=0o700 if os.name != "nt" else 0o755)
        document = {"version": 1, "generation": self.generation, "sequence": 0,
                    "payload": payload, "checksum": digest(payload)}
        self._atomic_json(f"{self.snapshot_prefix}.0.json", document)
        if self.recovery_archive:
            self._atomic_json("purge_recovery.json", {"version": 1, "snapshots": recovery, "checksum": digest(recovery)})
        checkpoint = {"version": 1, "generation": self.generation, "sequence": 0,
                      "slot": 0, "checksum": document["checksum"], "covered": {}}
        segment = {"slot": 0, "base_sequence": 0, "sequence": 0, "offset": 0, "checksum": ""}
        with self._open_private(self.directory / "runtime.0.jsonl", truncate=True) as handle:
            handle.flush()
            os.fsync(handle.fileno())
        writer = {"version": 1, "generation": self.generation, "sequence": 0,
                  "active": 0, "segments": [segment], "owner": "", "mutation_sequence": 0}
        self._atomic_json("checkpoint.json", checkpoint)
        self._atomic_json("runtime.json", writer)
        self._checkpoint, self._writer = checkpoint, writer
        self._recovery_cleanup_due = self._recovery_deadline(recovery)
        return self._replay(checkpoint, writer)

    async def create(self, payload, recovery):
        return await self._run(self._writer_executor, self._create, payload, recovery)

    def _validate_heads(self, checkpoint, writer):
        for head in (checkpoint, writer):
            if head.get("version") != 1 or head.get("generation") != self.generation:
                raise ValueError("history_journal_head_invalid")
            if type(head.get("sequence")) is not int or head["sequence"] < 0:
                raise ValueError("history_journal_sequence_invalid")
        if type(checkpoint.get("slot")) is not int or checkpoint["slot"] not in {0, 1}:
            raise ValueError("history_journal_snapshot_slot_invalid")
        if checkpoint["sequence"] > writer["sequence"]:
            raise ValueError("history_journal_sequence_invalid")
        segments = writer["segments"]
        if not 1 <= len(segments) <= 2 or {s["slot"] for s in segments} - {0, 1}:
            raise ValueError("history_journal_segments_invalid")
        if len({s["slot"] for s in segments}) != len(segments) or writer["active"] != segments[-1]["slot"]:
            raise ValueError("history_journal_segments_invalid")
        if segments[-1]["sequence"] != writer["sequence"]:
            raise ValueError("history_journal_sequence_invalid")
        for segment in segments:
            if any(type(segment.get(key)) is not int or segment[key] < 0
                   for key in ("slot", "sequence", "base_sequence", "offset")):
                raise ValueError("history_journal_segment_boundary_invalid")
            if segment["base_sequence"] > segment["sequence"]:
                raise ValueError("history_journal_segment_boundary_invalid")

    def _replay(self, checkpoint, writer, *, maintenance=False):
        self._validate_heads(checkpoint, writer)
        if maintenance:
            self._cooperate()
        document = self._load_json(f"{self.snapshot_prefix}.{checkpoint['slot']}.json")
        try:
            return self._replay_document(document, checkpoint, writer, maintenance=maintenance)
        except BaseException:
            if maintenance:
                # Cancellation or corruption after parsing must not destroy a
                # whole private snapshot in one synchronous refcount operation.
                self._release_private_payload(document)
            raise

    def _replay_document(self, document, checkpoint, writer, *, maintenance):
        checksum = self._maintenance_digest if maintenance else digest
        actual_checksum = checksum(document["payload"])
        if actual_checksum != document.get("checksum"):
            replacement = self._compatible_document(f"{self.snapshot_prefix}.{checkpoint['slot']}.json")
            if maintenance:
                self._release_private_payload(document)
            document.clear()
            document.update(replacement)
            actual_checksum = checksum(document["payload"])
        if (document.get("generation") != self.generation or
                document.get("sequence") != checkpoint["sequence"] or
                actual_checksum != document.get("checksum") or
                document["checksum"] != checkpoint["checksum"]):
            raise ValueError("history_snapshot_checksum_mismatch")
        payload = document["payload"]
        sequence = checkpoint["sequence"]
        for segment in writer["segments"]:
            if segment["sequence"] <= sequence:
                continue
            previous = ""
            frame_sequence = segment["base_sequence"]
            consumed = 0
            with (self.directory / f"runtime.{segment['slot']}.jsonl").open("rb") as handle:
                while consumed < segment["offset"]:
                    if maintenance:
                        self._cooperate()
                    line = handle.readline(segment["offset"] - consumed)
                    consumed += len(line)
                    if not line.endswith(b"\n"):
                        raise ValueError("history_journal_committed_tail_incomplete")
                    frame = json.loads(line)
                    checksum = frame.pop("checksum")
                    if (digest(frame) != checksum or frame["previous"] != previous or
                            frame["generation"] != self.generation or frame["version"] != 1 or
                            frame["sequence"] != frame_sequence + 1):
                        raise ValueError("history_journal_checksum_mismatch")
                    previous = checksum
                    frame_sequence = frame["sequence"]
                    if frame_sequence > sequence:
                        if frame_sequence != sequence + 1:
                            raise ValueError("history_journal_sequence_gap")
                        apply_operations(payload, frame["operations"])
                        sequence = frame_sequence
            if (consumed != segment["offset"] or previous != segment["checksum"] or
                    frame_sequence != segment["sequence"]):
                raise ValueError("history_journal_commit_boundary_mismatch")
        if sequence != writer["sequence"]:
            raise ValueError("history_journal_sequence_gap")
        return payload

    def _load(self):
        started = time.monotonic()
        checkpoint = self._load_json("checkpoint.json")
        writer = self._load_json("runtime.json")
        payload = self._replay(checkpoint, writer)
        recovery = {"snapshots": []}
        if self.recovery_archive:
            recovery = self._load_json("purge_recovery.json")
            if digest(recovery["snapshots"]) != recovery.get("checksum"):
                recovery = self._compatible_document("purge_recovery.json")
            if recovery.get("version") != 1 or digest(recovery["snapshots"]) != recovery.get("checksum"):
                raise ValueError("history_purge_recovery_checksum_mismatch")
        # Only bytes beyond a verified commit boundary are safe to discard.
        for segment in writer["segments"]:
            path = self.directory / f"runtime.{segment['slot']}.jsonl"
            if path.exists():
                with path.open("r+b") as handle:
                    handle.truncate(segment["offset"])
        if not self.metrics["merge_running"]:
            for name in ("runtime.json.tmp", "checkpoint.json.tmp", f"{self.snapshot_prefix}.0.json.tmp",
                         f"{self.snapshot_prefix}.1.json.tmp", "purge_recovery.json.tmp"):
                self._remove_staging(self.directory / name)
        self._writer, self._checkpoint = writer, checkpoint
        self._recovery_cleanup_due = self._recovery_deadline(recovery["snapshots"])
        self.metrics["replay_ms"] = round((time.monotonic() - started) * 1000, 2)
        self._refresh_metrics(count_files=True)
        return payload, recovery["snapshots"]

    @staticmethod
    def _recovery_deadline(snapshots):
        deadline = float("inf")
        for snapshot in snapshots:
            try:
                created = datetime.fromisoformat(snapshot.get("created_at") or "")
                expires = datetime.fromisoformat(snapshot.get("expires_at") or "")
                created = created.replace(tzinfo=timezone.utc) if created.tzinfo is None else created
                expires = expires.replace(tzinfo=timezone.utc) if expires.tzinfo is None else expires
                if expires < created + timedelta(days=30):
                    return 0
                deadline = min(deadline, expires.timestamp())
            except (TypeError, ValueError):
                return 0
        return deadline

    def _cleanup_recovery(self, now=None):
        """Expire the cold archive without modifying snapshots or writer heads."""
        if now is None and time.time() <= self._recovery_cleanup_due:
            return
        self._cooperate()
        archive = self._load_json("purge_recovery.json")
        actual_checksum = self._maintenance_digest(archive.get("snapshots"))
        if actual_checksum != archive.get("checksum"):
            archive = self._compatible_document("purge_recovery.json")
            actual_checksum = self._maintenance_digest(archive.get("snapshots"))
        snapshots = archive.get("snapshots")
        if archive.get("version") != 1 or not isinstance(snapshots, list) or actual_checksum != archive.get("checksum"):
            raise ValueError("history_purge_recovery_checksum_mismatch")
        now = now or datetime.now(timezone.utc)
        kept = []
        changed = False
        for snapshot in snapshots:
            self._cooperate()
            created, expires = None, None
            for key in ("created_at", "expires_at"):
                try:
                    value = datetime.fromisoformat(snapshot.get(key) or "")
                    value = value.replace(tzinfo=timezone.utc) if value.tzinfo is None else value
                except (ValueError, TypeError):
                    value = None
                if key == "created_at":
                    created = value
                else:
                    expires = value
            if created and (expires is None or expires < created + timedelta(days=30)):
                expires = created + timedelta(days=30)
                snapshot["expires_at"] = expires.isoformat(timespec="seconds")
                changed = True
            if expires and expires < now:
                changed = True
                continue
            kept.append(snapshot)
        if changed:
            self._atomic_json("purge_recovery.json", {
                "version": 1, "snapshots": kept, "checksum": self._maintenance_digest(kept)}, maintenance=True)
            verified = self._load_json("purge_recovery.json")
            if self._maintenance_digest(verified["snapshots"]) != verified.get("checksum"):
                raise ValueError("history_purge_recovery_cleanup_verification_failed")
        self._recovery_cleanup_due = self._recovery_deadline(kept)
        self.metrics["recovery_cleanup_pending"] = False

    async def cleanup_recovery(self, now=None):
        if self._stop.is_set() or not self.recovery_archive:
            return
        try:
            await self._run(self._merge_executor, self._cleanup_recovery, now)
        except MergeStopped:
            return
        except Exception:
            self.metrics["recovery_cleanup_pending"] = True
            _LOGGER.warning("History recovery archive cleanup will be retried", exc_info=True)

    async def load(self):
        return await self._run(self._writer_executor, self._load)

    def _refresh_metrics(self, *, count_files=False):
        self.metrics["journal_bytes"] = sum(s["offset"] for s in self._writer["segments"])
        covered = self._checkpoint.get("covered", {})
        self.metrics["unmerged_bytes"] = sum(
            max(0, s["offset"] - (covered.get(str(s["slot"]), 0)
                if s["base_sequence"] < self._checkpoint["sequence"] else 0))
            for s in self._writer["segments"])
        if count_files:
            self.metrics["file_count"] = sum(path.is_file() for path in self.directory.iterdir())

    def _append(self, owner, changes):
        # Reload the tiny head: a previous uncertain publication may have committed.
        state = self._load_json("runtime.json")
        if state["owner"] == owner:
            changes = [c for c in changes if c["sequence"] > state["mutation_sequence"]]
        if not changes:
            self._writer = state
            self._refresh_metrics(count_files=True)
            return state["mutation_sequence"] if state["owner"] == owner else 0
        checkpoint = self._checkpoint
        segments = copy.deepcopy(state["segments"])
        if len(segments) == 2 and segments[0]["sequence"] <= checkpoint["sequence"]:
            segments.pop(0)
        active = segments[-1]
        # Rotation never waits for the merger. The old committed file is untouched
        # until the replacement writer head is durable.
        if len(segments) == 1 and active["offset"] and (
                active["offset"] >= SOFT_JOURNAL_BYTES or
                checkpoint["sequence"] > active["base_sequence"]):
            slot = 1 - active["slot"]
            active = {"slot": slot, "base_sequence": state["sequence"],
                      "sequence": state["sequence"], "offset": 0, "checksum": ""}
            segments.append(active)
        path = self.directory / f"runtime.{active['slot']}.jsonl"
        frame = {"version": 1, "generation": self.generation,
                 "sequence": state["sequence"] + 1, "previous": active["checksum"],
                 "operations": changes}
        frame["checksum"] = digest(frame)
        serialized = canonical(frame) + b"\n"
        with self._open_private(path) as handle:
            handle.truncate(active["offset"])
            handle.seek(active["offset"])
            for offset in range(0, len(serialized), BLOCK_BYTES):
                block = serialized[offset:offset + BLOCK_BYTES]
                handle.write(block)
                self.metrics["writer_bytes_written"] += len(block)
            handle.flush()
            os.fsync(handle.fileno())
            handle.seek(active["offset"])
            if handle.read(len(serialized)) != serialized:
                raise ValueError("history_journal_write_verification_failed")
        active.update(sequence=frame["sequence"], offset=active["offset"] + len(serialized), checksum=frame["checksum"])
        state.update(sequence=frame["sequence"], active=active["slot"], segments=segments,
                     owner=owner, mutation_sequence=changes[-1]["sequence"])
        self._atomic_json("runtime.json", state)
        if self._load_json("runtime.json") != state:
            raise ValueError("history_journal_head_verification_failed")
        self._writer = state
        now = time.monotonic()
        self._growth = [(when, size) for when, size in self._growth if now - when < 900]
        self._growth.append((now, len(serialized)))
        self._refresh_metrics(count_files=True)
        self.metrics["commit_batches"] += 1
        return state["mutation_sequence"]

    def _append_bounded(self, owner, changes):
        # Encoding and partitioning belong to writer capacity, never the loop.
        # A partially committed prefix is retained on failure and deduplicated
        # from its verified head on retry. No caller acknowledges that prefix.
        state = self._load_json("runtime.json")
        committed = state["mutation_sequence"] if state["owner"] == owner else 0
        batch, size = [], 0
        for change in changes:
            if change["sequence"] <= committed:
                continue
            encoded_size = len(canonical(change)) + 1
            if batch and (len(batch) >= MAX_BATCH_OPERATIONS or
                          size + encoded_size > MAX_BATCH_PAYLOAD_BYTES):
                self._append(owner, batch)
                batch, size = [], 0
            if encoded_size > MAX_BATCH_PAYLOAD_BYTES:
                # An atomic mutation cannot be split or discarded safely.
                self.metrics["oversized_mutations"] += 1
            batch.append(change)
            size += encoded_size
        return self._append(owner, batch)

    async def append(self, owner, changes):
        async with self._write_lock:
            self._write_pending.set()
            try:
                result = await self._run(self._writer_executor, self._append_bounded, owner, changes)
            finally:
                self._write_pending.clear()
        if self.metrics["unmerged_bytes"] >= SOFT_JOURNAL_BYTES:
            self._wake.set()
        return result

    def _merge(self, checkpoint, writer):
        self.metrics["merge_stage"] = "replay"
        # An earlier publication can be durable even if its read-back failed.
        # Resolve that head before selecting a slot; never overwrite its snapshot.
        checkpoint = self._load_json("checkpoint.json")
        if checkpoint["sequence"] == writer["sequence"]:
            return checkpoint
        payload = self._replay(checkpoint, writer, maintenance=True)
        try:
            self._cooperate(reserve=True)
            slot = 1 - checkpoint["slot"]
            document = {"version": 1, "generation": self.generation,
                        "sequence": writer["sequence"], "payload": payload, "checksum": self._maintenance_digest(payload)}
            self.metrics["merge_stage"] = "snapshot_write"
            file_checksum = self._atomic_json(f"{self.snapshot_prefix}.{slot}.json", document, maintenance=True)
            self.metrics["merge_stage"] = "snapshot_verify"
            self._verify_snapshot_file(f"{self.snapshot_prefix}.{slot}.json", file_checksum)
            self._cooperate()
            published = {"version": 1, "generation": self.generation,
                         "sequence": writer["sequence"], "slot": slot,
                         "checksum": document["checksum"],
                         "covered": {str(s["slot"]): s["offset"] for s in writer["segments"]}}
            # Once publication starts, finish it even if stop is signalled.
            self.metrics["merge_stage"] = "publication"
            self._atomic_json("checkpoint.json", published)
            if self._load_json("checkpoint.json") != published:
                raise ValueError("history_merge_head_verification_failed")
            self.metrics["file_count"] = sum(path.is_file() for path in self.directory.iterdir())
            return published
        finally:
            self.metrics["merge_stage"] = "cleanup"
            self._release_private_payload(payload)

    def _verify_snapshot_file(self, name, expected_checksum):
        # The streamed digest includes the exact payload, generation and covered
        # sequence just serialized; verification needs no second full object.
        actual = hashlib.sha256()
        with (self.directory / name).open("rb") as handle:
            while block := handle.read(BLOCK_BYTES):
                self._cooperate()
                actual.update(block)
        if actual.hexdigest() != expected_checksum:
            raise ValueError("history_merge_verification_failed")

    async def merge(self):
        if self._stop.is_set() or self._writer["sequence"] <= self._checkpoint["sequence"]:
            return False
        if self._merge_task and not self._merge_task.done():
            self._merge_requested = True
            self._wake.set()
            return await asyncio.shield(self._merge_task)

        async def run():
            started = time.monotonic()
            self.metrics["merge_running"] = True
            acquired = False
            acquisition = None
            try:
                if self.maintenance is not None:
                    acquisition = asyncio.create_task(self.maintenance.lock.acquire())
                    self.metrics["merge_stage"] = "waiting"
                    while not self._stop.is_set():
                        done, _ = await asyncio.wait({acquisition}, timeout=0.1)
                        if done:
                            acquired = acquisition.result()
                            break
                    if not acquired:
                        return False
                published = await self._run(self._merge_executor, self._merge,
                                            copy.deepcopy(self._checkpoint), copy.deepcopy(self._writer))
                self._checkpoint = published
                self.metrics["merges"] += 1
                self.metrics["consecutive_merge_failures"] = 0
                self.metrics["last_merge_at"] = time.time()
                self.metrics["last_merge_ms"] = round((time.monotonic() - started) * 1000, 2)
                self._last_merge_monotonic = time.monotonic()
                self._refresh_metrics()
                return True
            except MergeStopped:
                return False
            except Exception:
                self.metrics["merge_failures"] += 1
                self.metrics["consecutive_merge_failures"] += 1
                _LOGGER.exception("History merge failed; journal persistence remains available")
                return False
            finally:
                if acquisition is not None and not acquired:
                    acquisition.cancel()
                    try:
                        acquired = await acquisition
                    except asyncio.CancelledError:
                        pass
                if acquired:
                    self.maintenance.lock.release()
                self.metrics["merge_running"] = False
                self.metrics["merge_stage"] = "idle"

        self._merge_task = asyncio.create_task(run())
        return await asyncio.shield(self._merge_task)

    def start(self, interval_minutes=15, *, startup_delay=120):
        self._loop = asyncio.get_running_loop()
        self._interval = interval_minutes * 60
        if self._scheduler is not None or self._stop.is_set():
            self._wake.set()
            return
        self._ready_at = time.monotonic() + startup_delay

        async def schedule():
            retry_at = 0.0
            failures = 0
            cleanup_retry_at = 0.0
            cleanup_failures = 0
            startup_pending = True
            while not self._stop.is_set():
                self._wake.clear()
                due = max(self._ready_at, retry_at,
                          self._last_merge_monotonic + self._interval)
                if startup_pending or failures:
                    due = max(self._ready_at, retry_at)
                if self.metrics["unmerged_bytes"] >= SOFT_JOURNAL_BYTES:
                    due = max(self._ready_at, retry_at)
                if self._merge_requested:
                    due = max(self._ready_at, retry_at)
                cleanup_due = (max(self._ready_at, cleanup_retry_at)
                               if self.metrics["cleanup_backlog"] else float("inf"))
                timeout = max(0.0, min(due, cleanup_due) - time.monotonic())
                if timeout:
                    try:
                        await asyncio.wait_for(self._wake.wait(), timeout)
                        continue
                    except asyncio.TimeoutError:
                        pass
                if self._stop.is_set():
                    break
                if time.monotonic() >= cleanup_due:
                    try:
                        await self.cleanup_staging()
                    except MergeStopped:
                        break
                    except Exception:
                        _LOGGER.warning("History staging cleanup will be retried", exc_info=True)
                    cleanup_failures = cleanup_failures + 1 if self.metrics["cleanup_backlog"] else 0
                    cleanup_retry_at = time.monotonic() + (
                        (5, 30, 120, 600)[min(cleanup_failures - 1, 3)] if cleanup_failures else 0)
                if time.monotonic() < due:
                    continue
                startup_pending = False
                if self._writer["sequence"] <= self._checkpoint["sequence"]:
                    self._merge_requested = False
                    await self.cleanup_recovery()
                    self._last_merge_monotonic = time.monotonic()
                    continue
                self._merge_requested = False
                if await self.merge():
                    failures = 0
                    retry_at = 0
                else:
                    failures += 1
                    retry_at = time.monotonic() + (5, 30, 120, 600)[min(failures - 1, 3)]
                await self.cleanup_recovery()

        self._scheduler = asyncio.create_task(schedule())

    def stop_merges(self):
        self._stop.set()
        self._wake.set()

    async def close(self):
        if self._close_task is None or self._close_task.done() and not self._closed:
            self._close_task = asyncio.create_task(self._close())
        cancellation = None
        while True:
            try:
                await asyncio.shield(self._close_task)
                break
            except asyncio.CancelledError as err:
                if self._close_task.done():
                    self._close_task.result()
                cancellation = cancellation or err
        if cancellation is not None:
            raise cancellation

    async def _close(self):
        if self._closed:
            return
        self.stop_merges()
        for task in (self._scheduler, self._merge_task):
            if task and not task.done():
                try:
                    await asyncio.wait_for(asyncio.shield(task), 10)
                except asyncio.TimeoutError:
                    _LOGGER.error("History worker has not drained after 10 seconds; retaining ownership")
                    await asyncio.shield(task)
        try:
            await asyncio.wait_for(self._write_lock.acquire(), 10)
        except asyncio.TimeoutError:
            _LOGGER.error("History writer has not drained after 10 seconds; retaining ownership")
            await self._write_lock.acquire()
        try:
            self._closing = True
            # Shutdown never abandons running worker futures.
            await asyncio.to_thread(self._writer_executor.shutdown, wait=True)
            await asyncio.to_thread(self._merge_executor.shutdown, wait=True)
            self._closed = True
            with _OWNERS_LOCK:
                _OWNERS.discard(self._ownership_key)
            if self.maintenance is not None:
                self.maintenance.journals.discard(self)
        finally:
            self._write_lock.release()
