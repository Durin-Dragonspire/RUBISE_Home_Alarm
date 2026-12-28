"""Bounded MQTT ingress and durable, credential-free bridge bookkeeping."""
from __future__ import annotations

import asyncio
import copy
import hashlib
import json
import math
from datetime import datetime, timezone


RUNTIME_SCHEMA_VERSION = 1
# Sensor snapshots change with every report, so their writes are grouped.
SNAPSHOT_SAVE_DELAY_SECONDS = 2.0

# Command protocols. "strict" needs a request ID and expiry on every arm or
# disarm; "compatible" (opt-in) accepts what Alarmo-style panels and HA's
# MQTT alarm panel send.
COMMAND_PROTOCOLS = ("strict", "compatible")
# Configurable compatible-mode payload names, keyed by action.
COMPAT_COMMAND_PAYLOAD_KEYS = {
    "arm_away": "ARM_AWAY",
    "arm_home": "ARM_HOME",
    "arm_night": "ARM_NIGHT",
    "arm_vacation": "ARM_VACATION",
    "arm_custom_bypass": "ARM_CUSTOM_BYPASS",
    "disarm": "DISARM",
}
# Alarm states whose state-topic value can be renamed.
STATE_PAYLOAD_KEYS = (
    "disarmed", "arming_home", "arming_away", "armed_home", "armed_away",
    "armed_night", "armed_vacation", "armed_custom_bypass", "pending", "triggered",
)


def validate_payload_names(value, allowed_keys) -> bool:
    """A {key: name} map of unique names for known keys.

    A blank name clears a custom one: that key uses its standard name again.
    """
    if not isinstance(value, dict) or set(value) - set(allowed_keys):
        return False
    names = []
    for name in value.values():
        if not isinstance(name, str) or len(name) > 64 or name != name.strip():
            return False
        if name:
            names.append(name.casefold())
    return len(names) == len(set(names))


def _valid_command_record(key, value) -> bool:
    if (
        not isinstance(key, str)
        or len(key) != 64
        or any(ch not in "0123456789abcdef" for ch in key)
        or not isinstance(value, dict)
    ):
        return False
    command = value.get("command")
    expiry = value.get("expiry")
    result = value.get("result")
    if (
        not isinstance(command, str)
        or not command
        or len(command) > 128
        or not isinstance(expiry, (int, float))
        or isinstance(expiry, bool)
        or not math.isfinite(float(expiry))
    ):
        return False
    return result is None or (
        isinstance(result, dict)
        and isinstance(result.get("accepted"), bool)
        and (
            result.get("reason") is None
            or isinstance(result.get("reason"), str)
        )
    )


def retained_policy(config: dict) -> str:
    policy = config.get("retained_policy")
    if policy in {"ignore", "state_only", "trigger"}:
        return policy
    return "trigger" if not config.get("ignore_retained", True) and config.get("retained_can_trigger_alarm", False) else "ignore"


def expiry_timestamp(value) -> float:
    if not isinstance(value, str):
        raise ValueError("missing_expiry")
    try:
        parsed = datetime.fromisoformat(value.replace("Z", "+00:00"))
        if parsed.tzinfo is None:
            raise ValueError
        return parsed.timestamp()
    except (ValueError, OverflowError) as exc:
        raise ValueError("invalid_expiry") from exc


def match_sensor_ids(value) -> set[str]:
    """The IDs a binding matches: one ID, or a list (an RF door sensor sends
    one code for open and another for closed)."""
    if isinstance(value, list):
        return {str(item) for item in value if item not in (None, "")}
    return set() if value in (None, "") else {str(value)}


def binding_filters_overlap(left: dict, right: dict) -> bool:
    """Only equal JSON ID paths with disjoint IDs prove disjoint subscriptions."""
    left_ids = match_sensor_ids(left.get("match_sensor_id"))
    right_ids = match_sensor_ids(right.get("match_sensor_id"))
    return not (
        str(left.get("payload_format") or "text").strip().lower()
        == str(right.get("payload_format") or "text").strip().lower()
        == "json"
        and left_ids
        and right_ids
        and (left.get("json_sensor_id_path") or "id") == (right.get("json_sensor_id_path") or "id")
        and not left_ids & right_ids
    )


# MQTT Discovery object IDs. Installs that published under the pre-rebrand
# node ID are migrated once by MQTTManager.async_publish_discovery.
DISCOVERY_NODE_ID = "rubise_home_alarm"
LEGACY_DISCOVERY_NODE_ID = "spike_home_alarm"
DISCOVERY_NODE_IDS = (DISCOVERY_NODE_ID, LEGACY_DISCOVERY_NODE_ID)


def discovery_alarm_topic(prefix: str, node_id: str = DISCOVERY_NODE_ID) -> str:
    return f"{prefix}/alarm_control_panel/{node_id}/config"


def discovery_sensor_topic(prefix: str, slug: str, node_id: str = DISCOVERY_NODE_ID) -> str:
    return f"{prefix}/binary_sensor/{node_id}_{slug}/config"


def output_topic_conflict(topic: str, config: dict) -> bool:
    base = str(config.get("base_topic") or "home_alarm").strip().strip("/")
    prefix = str(config.get("discovery", {}).get("prefix") or "homeassistant").strip().strip("/")
    return topic.startswith(f"{base}/sensors/") or any(
        topic.startswith(f"{prefix}/binary_sensor/{node_id}_") or topic == discovery_alarm_topic(prefix, node_id)
        for node_id in DISCOVERY_NODE_IDS
    )


class MQTTRuntime:
    """One serialized HA Store; claims must reach disk before actions execute."""

    def __init__(self, store):
        self.store = store
        self.lock = asyncio.Lock()
        self.loaded = False
        self.pending = {}
        self.unsaved = False
        self.data = {"version": RUNTIME_SCHEMA_VERSION, "commands": {}, "discovery": [], "identities": {}, "snapshots": {}, "cleanup": {}, "availability": None, "health": {}, "readings": {}, "legacy_discovery_cleared": False}

    async def load(self):
        async with self.lock:
            if not self.loaded:
                stored = await self.store.async_load()
                if stored is not None:
                    if not isinstance(stored, dict):
                        raise RuntimeError("mqtt_runtime_store_invalid")
                    version = stored.get("version", 0)
                    if version not in {0, RUNTIME_SCHEMA_VERSION}:
                        raise RuntimeError("mqtt_runtime_store_version_unsupported")
                    commands = stored.get("commands", {})
                    if (
                        not isinstance(commands, dict)
                        or len(commands) > 2048
                        or not all(
                            _valid_command_record(key, value)
                            for key, value in commands.items()
                        )
                    ):
                        raise RuntimeError("mqtt_runtime_command_ledger_invalid")
                    for key in ("discovery", "identities", "snapshots", "cleanup", "health", "readings", "legacy_discovery_cleared"):
                        if not isinstance(stored.get(key, self.data[key]), type(self.data[key])):
                            raise RuntimeError("mqtt_runtime_store_invalid")
                    availability = stored.get("availability")
                    if availability is not None and not isinstance(availability, str):
                        raise RuntimeError("mqtt_runtime_store_invalid")
                    self.data.update({
                        key: copy.deepcopy(stored.get(key, default))
                        for key, default in self.data.items()
                        if key != "version"
                    })
                self.loaded = True

    async def _save(self, candidate):
        # A full write cancels any delayed one and carries its data. If it
        # fails, the next change must be able to schedule a new write.
        self.unsaved = False
        await self.store.async_save(candidate)

    async def update_soon(self, **changes):
        """Apply now, write shortly: for display state, never for commands."""
        async with self.lock:
            self.data = {**self.data, **copy.deepcopy(changes)}
            if self.unsaved:
                return
            self.unsaved = True
            # Home Assistant's Store also writes this out when it stops.
            self.store.async_delay_save(self._delayed_data, SNAPSHOT_SAVE_DELAY_SECONDS)

    def _delayed_data(self):
        self.unsaved = False
        return self.data

    async def flush(self):
        async with self.lock:
            if self.unsaved:
                await self._save(self.data)

    async def update(self, **changes):
        async with self.lock:
            candidate = {**self.data, **copy.deepcopy(changes)}
            await self._save(candidate)
            self.data = candidate

    async def claim(self, source: str, request_id: str, command: str, expiry: float):
        now = datetime.now(timezone.utc).timestamp()
        if expiry <= now:
            raise ValueError("command_expired")
        if expiry > now + 60:
            raise ValueError("expiry_too_far")
        # Bind idempotency to request_id alone so free-form ``source`` cannot
        # mint parallel claims for the same request under a different label.
        key = hashlib.sha256(json.dumps(["request", request_id]).encode()).hexdigest()
        async with self.lock:
            records = {k: v for k, v in self.data["commands"].items() if v.get("expiry", 0) > now}
            for expired_key in set(self.pending) - set(records):
                waiter = self.pending.pop(expired_key)
                if not waiter.done():
                    waiter.set_result({"accepted": False, "reason": "outcome_unknown"})
            existing = records.get(key)
            if existing:
                if existing["command"] != command or existing["expiry"] != expiry:
                    raise ValueError("request_id_conflict")
                if existing.get("result") is None and key in self.pending:
                    return key, {"waiter": self.pending[key]}
                return key, dict(existing.get("result") or {"accepted": False, "reason": "outcome_unknown"})
            if len(records) >= 2048:
                raise ValueError("command_ledger_full")
            records[key] = {
                "command": command,
                "expiry": expiry,
                "result": None,
                "source": source,
            }
            candidate = {**self.data, "commands": records}
            await self._save(candidate)
            self.data = candidate
            self.pending[key] = asyncio.get_running_loop().create_future()
            return key, None

    async def complete(self, key: str, accepted: bool, reason: str | None):
        result = {"accepted": bool(accepted), "reason": reason}
        async with self.lock:
            records = copy.deepcopy(self.data["commands"])
            if key not in records:
                return
            records[key]["result"] = result
            candidate = {**self.data, "commands": records}
            persisted = False
            try:
                await self._save(candidate)
                self.data = candidate
                persisted = True
            finally:
                waiter = self.pending.pop(key, None)
                if waiter and not waiter.done():
                    waiter.set_result(
                        result if persisted else {"accepted": False, "reason": "outcome_unknown"}
                    )

    async def abandon(self, key: str):
        """Release in-process duplicate waiters while leaving a durable unknown claim."""
        async with self.lock:
            waiter = self.pending.pop(key, None)
            if waiter and not waiter.done():
                waiter.set_result({"accepted": False, "reason": "outcome_unknown"})


class MQTTIngress:
    """Fixed workers preserve topic order without unbounded callback tasks."""

    def __init__(self, valid, failed, dropped=None):
        self.valid = valid
        self.failed = failed
        self.on_dropped = dropped
        self.queues = [asyncio.Queue(64), asyncio.Queue(64)] + [asyncio.Queue(128) for _ in range(4)]
        self.workers = []
        self.dropped = 0
        self.dropped_by_kind = {"command": 0, "credential": 0, "sensor": 0}

    def submit(self, kind, topic, generation, callback, message):
        if not self.valid(generation):
            return
        if not self.workers:
            self.workers = [asyncio.create_task(self._work(q), name="home_alarm_mqtt_ingress") for q in self.queues]
        index = 0 if kind == "command" else 1 if kind == "credential" else 2 + int.from_bytes(hashlib.sha256(topic.encode()).digest()[:2], "big") % 4
        try:
            self.queues[index].put_nowait((generation, callback, message))
        except asyncio.QueueFull:
            self.dropped += 1
            self.dropped_by_kind[kind] = self.dropped_by_kind.get(kind, 0) + 1
            if self.on_dropped:
                self.on_dropped(kind, topic, message)
            return False
        return True

    async def _work(self, queue):
        while True:
            generation, callback, message = await queue.get()
            try:
                if self.valid(generation):
                    await callback(message)
            except asyncio.CancelledError:
                raise
            except Exception as exc:
                self.failed(exc)
            finally:
                queue.task_done()

    def invalidate(self, *, keep_sensors=False):
        """Drop queued work. A sensor report already received can be kept."""
        for queue in self.queues[:2] if keep_sensors else self.queues:
            while not queue.empty():
                queue.get_nowait()
                queue.task_done()

    async def stop(self):
        self.invalidate()
        # In-flight alarm actions may already have committed. Drain them before
        # retiring workers rather than interrupting their side effects.
        await asyncio.gather(*(q.join() for q in self.queues))
        for worker in self.workers:
            worker.cancel()
        await asyncio.gather(*self.workers, return_exceptions=True)
        self.workers = []
