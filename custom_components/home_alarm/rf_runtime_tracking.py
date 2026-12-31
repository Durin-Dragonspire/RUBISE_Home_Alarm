"""Record persisted RF learning mutations without importing integration services."""
from __future__ import annotations

from collections import deque
from contextvars import ContextVar
from dataclasses import is_dataclass
import asyncio
import copy

try:
    from .history_journal import MutationPath
except ImportError:
    from history_journal import MutationPath

RF_CONTROL = ContextVar("home_alarm_rf_control", default=None)
_IDENTITY_VALUE_TYPES = frozenset({str, int, bool, type(None)})
_SCALAR_VALUE_TYPES = _IDENTITY_VALUE_TYPES | {float}
_TRIGGER_GUARD_FIELDS = frozenset({"anomaly_candidates", "associated_codes", "dismissed_anomalies"})


def current_control(store=None):
    control = RF_CONTROL.get()
    if control is None:
        return None
    try:
        owner = asyncio.current_task()
    except RuntimeError:
        return None
    if (control is not None and control.owner is owner
            and (store is None or control.store is store)):
        return control
    return None


MODEL_FIELDS = frozenset({
    "primary_codes", "secondary_codes", "background_baseline", "trigger_capable_codes",
    "user_type", "inferred_type", "effective_type", "behavior_evidence", "state_model",
    "anomaly_candidates", "associated_codes", "dismissed_anomalies", "last_activation_ts",
    "last_cluster_codes", "observed_owned_codes", "pattern_counts", "code_evidence",
    "recent_detection_window", "anomaly_activation_window",
    "recognition_mode", "total_recognition_attempts", "recognized_bursts_seen",
    "suppressed_bursts_seen", "last_suppressed_codes", "last_suppressed_ts",
    "last_suppressed_reason", "last_suppressed_best_candidate", "last_suppressed_best_score",
    "suppression_history", "slice_empty_after_gate_count", "last_slice_empty_ts",
    "last_slice_empty_reason", "last_slice_empty_details", "slice_empty_history",
    "mixed_door_burst_count", "last_mixed_door_burst", "last_model_lifecycle_action",
})
SENSOR_RUNTIME_FIELDS = frozenset({
    "model", "last_state", "confidence", "variants_seen", "battery_reported", "last_seen",
})
NONPERSISTED_MODEL_FIELDS = frozenset({
    "last_ownership_decision", "last_recognition_decision", "last_activation_decision",
    "last_state_learning_decision",
    "last_activation_context",
    "activations_without_battery_code",
})
NESTED_MODEL_FIELDS = {
    "CodeEvidence": frozenset({"code", "times_seen_total", "times_seen_recent", "last_seen_ts",
        "first_seen_ts", "side_affinity_a", "side_affinity_b", "trigger_affinity", "reliability_ratio",
        "confidence_score", "role", "promotion_reason", "demotion_reason", "last_role_change_ts", "pinned"}),
    "BehaviorEvidence": frozenset({"activations_seen", "clusters_seen", "single_code_clusters",
        "multi_code_clusters", "distinct_owned_codes_seen", "state_bucket_a_hits", "state_bucket_b_hits",
        "state_transitions_ab", "state_transitions_ba", "same_bucket_repeats", "long_idle_resolutions_a",
        "long_idle_resolutions_b", "unclassified_clusters", "remote_like_action_count",
        "pir_like_trigger_count", "door_like_cycle_count"}),
    "AnomalyCandidate": frozenset({"code", "times_seen", "sessions_seen", "co_occurs_with_primary",
        "co_occurs_with_secondary", "appears_before_primary", "appears_after_primary", "first_seen_ts",
        "last_seen_ts", "last_session_ts", "kind_guess", "owner_conflict", "associated", "associated_kind",
        "associated_at_ts", "dismissed", "dismissed_at_ts", "dismissed_reason", "dismissed_times_seen",
        "dismissed_sessions_seen"}),
    "StateModel": frozenset({"kind", "bucket_a_codes", "bucket_b_codes", "seed_bucket_a_codes",
        "seed_bucket_b_codes", "semantic_mapping", "semantic_mapping_source", "last_bucket",
        "last_semantic_state", "transition_counts", "bucket_assignment_locked", "semantic_mapping_locked",
        "bucket_support"}),
}
_RECORD_NAMES = frozenset({"SensorModel", *NESTED_MODEL_FIELDS})


def serial_value(value):
    if type(value) in _SCALAR_VALUE_TYPES:
        return value
    if hasattr(value, "serialize"):
        return value.serialize()
    if isinstance(value, set):
        return sorted(value)
    if isinstance(value, dict):
        return {key: serial_value(item) for key, item in value.items()}
    if isinstance(value, (list, tuple, deque)):
        return [serial_value(item) for item in value]
    return value


class TrackedRecord:
    def __setattr__(self, name, value):
        attributes = self.__dict__
        previous = attributes.get(name, _MISSING)
        kind = type(value)
        if previous is value and kind in _IDENTITY_VALUE_TYPES:
            return
        if kind in _SCALAR_VALUE_TYPES:
            attributes[name] = value
            if type(previous) is kind and previous == value:
                return
            callback = attributes.get("_rf_callback")
            if callback is not None and name in attributes.get("_rf_fields", ()):
                paths = attributes["_rf_field_paths"]
                path = paths.get(name)
                if path is None:
                    path = paths[name] = MutationPath(self._rf_path + (name,))
                callback("set", path, value)
            return
        callback = attributes.get("_rf_callback")
        fields = attributes.get("_rf_fields", ())
        if callback is not None and name in fields:
            if value is None or isinstance(value, (str, int, float, bool)):
                attributes[name] = value
                if previous != value or type(previous) is not type(value):
                    callback("set", self._rf_path + (name,), value)
                return
            if previous is value:
                return
            value = watch(value, callback, self._rf_path + (name,))
            attributes[name] = value
            if previous != value:
                callback("set", self._rf_path + (name,), serial_value(value))
        else:
            attributes[name] = value

    def __deepcopy__(self, memo):
        result = object.__new__(type(self))
        memo[id(self)] = result
        for name, value in self.__dict__.items():
            if not name.startswith("_rf_"):
                object.__setattr__(result, name, copy.deepcopy(value, memo))
        return result


class WatchedDict(dict):
    def __init__(self, value, callback, path):
        self.callback, self.path = callback, path
        dict.__init__(self, ((key, watch(item, callback, path + (key,)))
                             for key, item in value.items()))

    def __setitem__(self, key, value):
        previous = self.get(key, _MISSING)
        value = watch(value, self.callback, self.path + (key,))
        dict.__setitem__(self, key, value)
        if previous is _MISSING or previous != value:
            self.callback("set", self.path + (key,), serial_value(value))

    def __delitem__(self, key):
        dict.__delitem__(self, key)
        self.callback("delete", self.path + (key,), None)

    def setdefault(self, key, default=None):
        if key not in self:
            self[key] = default
        return self[key]

    def pop(self, key, *default):
        if key not in self:
            if default:
                return default[0]
            raise KeyError(key)
        result = self[key]
        del self[key]
        return result

    def popitem(self):
        if not self:
            raise KeyError("popitem(): dictionary is empty")
        key = next(reversed(self))
        return key, self.pop(key)

    def clear(self):
        for key in tuple(self):
            del self[key]

    def update(self, *args, **kwargs):
        for key, value in dict(*args, **kwargs).items():
            self[key] = value

    def __ior__(self, other):
        self.update(other)
        return self

    def __deepcopy__(self, memo):
        return copy.deepcopy(dict(self), memo)


class WatchedList(list):
    def __init__(self, value, callback, path):
        self.callback, self.path = callback, path
        list.__init__(self, (watch(item, callback, path + (index,))
                             for index, item in enumerate(value)))

    def _replace(self):
        for index, value in enumerate(self):
            list.__setitem__(self, index, watch(value, self.callback, self.path + (index,)))
        self.callback("set", self.path, serial_value(self))

    def append(self, value):
        list.append(self, watch(value, self.callback, self.path + (len(self),)))
        self.callback("append", self.path, [serial_value(value)])

    def extend(self, values):
        if values is self: values = tuple(self)
        for value in values:
            self.append(value)

    def __setitem__(self, index, value):
        if isinstance(index, slice):
            list.__setitem__(self, index, value)
            self._replace()
        else:
            normalized = index if index >= 0 else len(self) + index
            previous = self[index]
            value = watch(value, self.callback, self.path + (normalized,))
            list.__setitem__(self, index, value)
            if previous != value:
                self.callback("set", self.path + (normalized,), serial_value(value))

    def __delitem__(self, index):
        list.__delitem__(self, index)
        self._replace()

    def pop(self, index=-1):
        value = list.pop(self, index)
        self._replace()
        return value

    def insert(self, index, value):
        list.insert(self, index, value)
        self._replace()

    def remove(self, value):
        list.remove(self, value)
        self._replace()

    def clear(self):
        if self:
            list.clear(self)
            self._replace()

    def reverse(self):
        list.reverse(self)
        self._replace()

    def sort(self, *args, **kwargs):
        list.sort(self, *args, **kwargs)
        self._replace()

    def __iadd__(self, values):
        self.extend(values)
        return self

    def __imul__(self, count):
        list.__imul__(self, count)
        self._replace()
        return self

    def __deepcopy__(self, memo):
        return copy.deepcopy(list(self), memo)


class WatchedSet(set):
    def __init__(self, value, callback, path):
        set.__init__(self, value)
        self.callback, self.path = callback, path

    def add(self, value):
        if value not in self:
            set.add(self, value)
            self.callback("set_add", self.path, [value])

    def discard(self, value):
        if value in self:
            set.remove(self, value)
            self.callback("set_remove", self.path, [value])

    def remove(self, value):
        if value not in self:
            raise KeyError(value)
        self.discard(value)

    def pop(self):
        value = set.pop(self)
        self.callback("set_remove", self.path, [value])
        return value

    def clear(self):
        if self:
            set.clear(self)
            self.callback("set", self.path, [])

    def update(self, *values):
        for group in values:
            for value in group: self.add(value)

    def difference_update(self, *values):
        for group in values:
            for value in tuple(group) if group is self else group: self.discard(value)

    def intersection_update(self, *values):
        for group in values:
            retained = set(group)
            for value in tuple(self):
                if value not in retained: self.discard(value)

    def symmetric_difference_update(self, values):
        for value in set(values):
            if value in self: self.discard(value)
            else: self.add(value)
    def __ior__(self, other): self.update(other); return self
    def __isub__(self, other): self.difference_update(other); return self
    def __iand__(self, other): self.intersection_update(other); return self
    def __ixor__(self, other): self.symmetric_difference_update(other); return self
    def __deepcopy__(self, memo): return copy.deepcopy(set(self), memo)


class WatchedDeque(deque):
    def __init__(self, value, callback, path):
        self.callback, self.path = callback, path
        self.origin = 0
        deque.__init__(self, (watch(item, self._entry_callback(index), ())
                             for index, item in enumerate(value)), maxlen=value.maxlen)

    def _entry_callback(self, absolute_index):
        def changed(operation, path, value):
            index = absolute_index - self.origin
            if 0 <= index < len(self):
                self.callback(operation, self.path + (index,) + path, value)
        return changed

    def _rebind(self):
        self.origin = 0
        for index, item in enumerate(self):
            deque.__setitem__(self, index, watch(item, self._entry_callback(index), ()))

    def _replace(self):
        self._rebind()
        self.callback("set", self.path, serial_value(self))

    def append(self, value):
        if self.maxlen == 0:
            return
        full = self.maxlen is not None and len(self) == self.maxlen
        absolute_index = self.origin + len(self)
        if full: self.origin += 1
        deque.append(self, watch(value, self._entry_callback(absolute_index), ()))
        if full:
            self.callback("trim", self.path, 1)
        self.callback("append", self.path, [serial_value(value)])

    def appendleft(self, value):
        deque.appendleft(self, value)
        self._replace()

    def extend(self, values):
        if values is self: values = tuple(self)
        for value in values: self.append(value)

    def extendleft(self, values):
        for value in values: self.appendleft(value)

    def clear(self):
        if self:
            deque.clear(self)
            self.callback("set", self.path, [])

    def pop(self):
        result = deque.pop(self)
        self.callback("delete", self.path + (len(self),), None)
        return result

    def popleft(self):
        result = deque.popleft(self)
        self.origin += 1
        self.callback("trim", self.path, 1)
        return result

    def __setitem__(self, index, value):
        normalized = index if index >= 0 else len(self) + index
        value = watch(value, self._entry_callback(self.origin + normalized), ())
        deque.__setitem__(self, index, value)
        self.callback("set", self.path + (index if index >= 0 else len(self) + index,), serial_value(value))

    def __delitem__(self, index):
        deque.__delitem__(self, index)
        self._replace()

    def rotate(self, count=1):
        deque.rotate(self, count)
        self._replace()

    def remove(self, value):
        deque.remove(self, value)
        self._replace()

    def reverse(self):
        deque.reverse(self)
        self._replace()

    def insert(self, index, value):
        deque.insert(self, index, value)
        self._replace()

    def __iadd__(self, values):
        self.extend(values)
        return self

    def __imul__(self, count):
        deque.__imul__(self, count)
        self._replace()
        return self

    def __deepcopy__(self, memo):
        return copy.deepcopy(deque(self, maxlen=self.maxlen), memo)


_MISSING = object()
_RECORD_TYPES = {}


def watch(value, callback, path):
    if type(value) in _SCALAR_VALUE_TYPES:
        return value
    name = getattr(type(value), "_rf_record_name", type(value).__name__)
    if (not isinstance(value, TrackedRecord) and name in _RECORD_NAMES
            and is_dataclass(value)):
        original_type = type(value)
        tracked_type = _RECORD_TYPES.get(original_type)
        if tracked_type is None:
            tracked_type = type("Watched" + name, (TrackedRecord, original_type),
                                {"_rf_record_name": name, "__module__": original_type.__module__})
            _RECORD_TYPES[original_type] = tracked_type
        # Observers bind in place only when RF storage is admitted. Legacy
        # learning retains the original dataclass's fast attribute assignment.
        value.__class__ = tracked_type
    if isinstance(value, TrackedRecord):
        fields = MODEL_FIELDS if name == "SensorModel" else NESTED_MODEL_FIELDS[name]
        if name == "SensorModel":
            model, forward, position = value, callback, len(path)
            object.__setattr__(model, "_rf_trigger_blocked", None)

            def changed(operation, changed_path, changed_value):
                if len(changed_path) > position and changed_path[position] in _TRIGGER_GUARD_FIELDS:
                    model.__dict__["_rf_trigger_blocked"] = None
                forward(operation, changed_path, changed_value)

            callback = changed
        object.__setattr__(value, "_rf_callback", callback)
        object.__setattr__(value, "_rf_path", path)
        object.__setattr__(value, "_rf_fields", fields)
        object.__setattr__(value, "_rf_field_paths", {})
        for field in fields:
            object.__setattr__(value, field, watch(getattr(value, field), callback, path + (field,)))
        return value
    if isinstance(value, WatchedDict):
        value.callback, value.path = callback, path
        for key, item in tuple(value.items()):
            dict.__setitem__(value, key, watch(item, callback, path + (key,)))
        return value
    if isinstance(value, WatchedList):
        value.callback, value.path = callback, path
        for index, item in enumerate(value):
            list.__setitem__(value, index, watch(item, callback, path + (index,)))
        return value
    if isinstance(value, (WatchedSet, WatchedDeque)):
        value.callback, value.path = callback, path
        if isinstance(value, WatchedDeque): value._rebind()
        return value
    if isinstance(value, dict): return WatchedDict(value, callback, path)
    if isinstance(value, list): return WatchedList(value, callback, path)
    if isinstance(value, set): return WatchedSet(value, callback, path)
    if isinstance(value, deque): return WatchedDeque(value, callback, path)
    return value
