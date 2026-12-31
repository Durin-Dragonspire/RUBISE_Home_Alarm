from __future__ import annotations

import asyncio
import copy
import logging
import re
from datetime import datetime, timedelta, timezone
from typing import Any, TYPE_CHECKING

try:
    from .time_utils import parse_utc_timestamp
except ImportError:  # pragma: no cover - direct local unit tests
    from time_utils import parse_utc_timestamp

try:
    from homeassistant.util.dt import parse_datetime, utcnow
except ModuleNotFoundError:  # pragma: no cover - direct local unit tests
    def utcnow():
        return datetime.now(timezone.utc)

    def parse_datetime(value):
        if not value:
            return None
        try:
            text = str(value)
            if text.endswith("Z"):
                text = f"{text[:-1]}+00:00"
            return datetime.fromisoformat(text)
        except (TypeError, ValueError):
            return None

if TYPE_CHECKING:
    from homeassistant.core import Event, HomeAssistant
else:  # pragma: no cover - keeps local unit tests importable without HA installed
    Event = Any
    HomeAssistant = Any

try:
    from .sos_event_privacy import public_escalation_payload, with_private_facts
except ImportError:  # pragma: no cover - direct local unit tests
    from sos_event_privacy import public_escalation_payload, with_private_facts

try:
    from .notification_device_lifecycle import notification_target_is_enabled
except ImportError:  # pragma: no cover - direct local unit tests
    from notification_device_lifecycle import notification_target_is_enabled

try:
    from .storage_compat import restore_mapping_roots_in_place, snapshot_mapping_roots
except ImportError:  # pragma: no cover - direct local unit tests
    from storage_compat import restore_mapping_roots_in_place, snapshot_mapping_roots

_LOGGER = logging.getLogger(__name__)

ESCALATION_KINDS: tuple[str, str] = ("alarm", "sos")
ESCALATION_RETRY_SECONDS = 60
ESCALATION_SEVERITIES: tuple[str, ...] = ("info", "warning", "critical", "emergency")
MIN_ESCALATION_DELAY_SECONDS = 60
# The longest a due step waits for Home Assistant to finish starting.
ESCALATION_STARTUP_WAIT_SECONDS = 180
DEFAULT_ESCALATION_DELAY_SECONDS = 600
DEFAULT_ESCALATION_EVENT_NAMES = {
    "alarm": "rubise_home_alarm_alarm_escalated",
    "sos": "rubise_home_alarm_sos_escalated",
}
ESCALATION_EVENT_TYPES = {
    "alarm": "alarm_escalation",
    "sos": "sos_escalation",
    "duress": "duress_escalation",
}
_EVENT_NAME_RE = re.compile(r"^[A-Za-z_][A-Za-z0-9_]*$")


def _normalize_escalation_severity(value: Any, fallback: str = "emergency") -> str:
    severity = str(value or "").strip().lower()
    return severity if severity in ESCALATION_SEVERITIES else fallback


def default_escalation_kind(kind: str) -> dict:
    kind = "sos" if kind == "sos" else "alarm"
    return {
        "enabled": False,
        "delay_seconds": DEFAULT_ESCALATION_DELAY_SECONDS,
        "targets": {"groups": [], "devices": [], "users": []},
        "severity": "emergency",
        "repeat_enabled": False,
        "repeat_interval_seconds": DEFAULT_ESCALATION_DELAY_SECONDS,
        "max_repeats": 0,
        "fire_event": True,
        "event_name": DEFAULT_ESCALATION_EVENT_NAMES[kind],
        **({"stop_when_acknowledged": False} if kind == "sos" else {}),
    }


def default_escalation_config() -> dict:
    return {
        "alarm": default_escalation_kind("alarm"),
        "sos": default_escalation_kind("sos"),
        "runtime": {
            "active_alarm_escalations": {},
            "active_sos_escalations": {},
            "history": [],
        },
    }


def _as_unique_str_list(value: Any) -> list[str]:
    if not isinstance(value, list):
        return []
    seen: set[str] = set()
    result: list[str] = []
    for item in value:
        text = str(item or "").strip()
        if text and text not in seen:
            seen.add(text)
            result.append(text)
    return result


def _normalize_int(value: Any, fallback: int, *, minimum: int, maximum: int | None = None) -> int:
    try:
        number = int(value)
    except (TypeError, ValueError):
        number = fallback
    number = max(minimum, number)
    if maximum is not None:
        number = min(maximum, number)
    return number


def _stored_bool(
    source: dict,
    key: str,
    default: bool,
    *,
    invalid: bool = False,
) -> bool:
    """Restore persisted booleans without treating non-empty strings as true."""
    if key not in source:
        return default
    value = source.get(key)
    return value if isinstance(value, bool) else invalid


def _normalize_event_name(value: Any, fallback: str) -> str:
    name = str(value or "").strip()
    return name if _EVENT_NAME_RE.fullmatch(name) else fallback


def normalize_escalation_kind(kind: str, value: Any, *, strict: bool = False, current: dict | None = None, notifications: dict | None = None) -> dict:
    base = default_escalation_kind(kind)
    source = copy.deepcopy(current) if isinstance(current, dict) else {}
    if isinstance(value, dict):
        source.update(copy.deepcopy(value))
    targets = source.get("targets") if isinstance(source.get("targets"), dict) else {}
    normalized = {
        **base,
        "enabled": _stored_bool(source, "enabled", base["enabled"]),
        "delay_seconds": _normalize_int(
            source.get("delay_seconds"),
            base["delay_seconds"],
            minimum=MIN_ESCALATION_DELAY_SECONDS,
            maximum=24 * 60 * 60,
        ),
        "targets": {
            "groups": _as_unique_str_list(targets.get("groups")),
            "devices": _as_unique_str_list(targets.get("devices")),
            "users": _as_unique_str_list(targets.get("users")),
        },
        "severity": _normalize_escalation_severity(source.get("severity"), fallback=base["severity"]),
        "repeat_enabled": _stored_bool(source, "repeat_enabled", base["repeat_enabled"]),
        "repeat_interval_seconds": _normalize_int(
            source.get("repeat_interval_seconds"),
            base["repeat_interval_seconds"],
            minimum=MIN_ESCALATION_DELAY_SECONDS,
            maximum=24 * 60 * 60,
        ),
        "max_repeats": _normalize_int(source.get("max_repeats"), base["max_repeats"], minimum=0, maximum=1000),
        "fire_event": _stored_bool(
            source, "fire_event", base["fire_event"], invalid=False
        ),
        "event_name": _normalize_event_name(source.get("event_name"), base["event_name"]),
    }
    if kind == "sos":
        normalized["stop_when_acknowledged"] = _stored_bool(
            source, "stop_when_acknowledged", False
        )

    if strict:
        notif = notifications if isinstance(notifications, dict) else {}
        groups = notif.get("groups") if isinstance(notif.get("groups"), dict) else {}
        devices = notif.get("devices") if isinstance(notif.get("devices"), dict) else {}
        # A target that was saved earlier and has since been deleted is dropped,
        # so it can't block every later change to the escalation settings.
        saved = current.get("targets") if isinstance(current, dict) and isinstance(current.get("targets"), dict) else {}
        for key, known in (("groups", {*groups, "all"}), ("devices", set(devices))):
            deleted = set(_as_unique_str_list(saved.get(key))) - known
            normalized["targets"][key] = [item for item in normalized["targets"][key] if item not in deleted]
        if normalized["enabled"] and not normalized["fire_event"] and not (
            normalized["targets"]["groups"] or normalized["targets"]["devices"]
            or normalized["targets"]["users"]
        ):
            raise ValueError("escalation_requires_targets_or_event")
        missing_groups = [group for group in normalized["targets"]["groups"] if group not in groups and group != "all"]
        missing_devices = [device for device in normalized["targets"]["devices"] if device not in devices]
        if missing_groups:
            raise ValueError(f"unknown_escalation_group:{missing_groups[0]}")
        if missing_devices:
            raise ValueError(f"unknown_escalation_device:{missing_devices[0]}")
    return normalized


def normalize_escalation_schema(data: dict | None) -> dict:
    target = data if isinstance(data, dict) else {}
    escalation = target.setdefault("escalation", {})
    if not isinstance(escalation, dict):
        escalation = {}
        target["escalation"] = escalation
    raw_sos_before_defaults = escalation.get("sos") if isinstance(escalation, dict) else None
    sos_policy_configured = (
        isinstance(raw_sos_before_defaults, dict) and "enabled" in raw_sos_before_defaults
    )
    for kind in ESCALATION_KINDS:
        escalation[kind] = normalize_escalation_kind(kind, escalation.get(kind), current=escalation.get(kind))
    runtime = escalation.setdefault("runtime", {})
    if not isinstance(runtime, dict):
        runtime = {}
        escalation["runtime"] = runtime
    runtime.setdefault("active_alarm_escalations", {})
    runtime.setdefault("active_sos_escalations", {})
    runtime.setdefault("history", [])
    if not isinstance(runtime.get("active_alarm_escalations"), dict):
        runtime["active_alarm_escalations"] = {}
    if not isinstance(runtime.get("active_sos_escalations"), dict):
        runtime["active_sos_escalations"] = {}
    if not isinstance(runtime.get("history"), list):
        runtime["history"] = []

    # Copy the older SOS escalation fields once, when this install has no
    # incident-escalation policy yet. A later explicit disable must stay off
    # even if the legacy flag remains true.
    sos_settings = (
        target.get("security", {})
        .get("sos", {})
        .get("notification_settings", {})
        if isinstance(target.get("security"), dict)
        else {}
    )
    if (
        isinstance(sos_settings, dict)
        and sos_settings.get("escalation_enabled") is True
        and not sos_policy_configured
    ):
        escalation["sos"].update(
            normalize_escalation_kind(
                "sos",
                {
                    "enabled": True,
                    "delay_seconds": sos_settings.get("escalate_after_seconds", DEFAULT_ESCALATION_DELAY_SECONDS),
                    "targets": {
                        "groups": sos_settings.get("escalate_to_groups", []),
                        "devices": sos_settings.get("escalate_to_devices", []),
                    },
                    "severity": sos_settings.get("severity", "emergency"),
                    "fire_event": True,
                },
            )
        )
    return escalation


def normalize_escalation_update(data: Any, current: dict | None = None, notifications: dict | None = None) -> dict:
    if not isinstance(data, dict):
        raise ValueError("escalation_payload_must_be_object")
    existing = copy.deepcopy(current) if isinstance(current, dict) else default_escalation_config()
    normalized = default_escalation_config()
    for kind in ESCALATION_KINDS:
        incoming = data.get(kind, existing.get(kind, {}))
        normalized[kind] = normalize_escalation_kind(
            kind,
            incoming,
            strict=True,
            current=existing.get(kind),
            notifications=notifications,
        )
    if isinstance(existing.get("runtime"), dict):
        normalized["runtime"] = copy.deepcopy(existing["runtime"])
        normalize_escalation_schema({"escalation": normalized})
    return normalized


def escalation_public_payload(data: dict | None) -> dict:
    escalation = normalize_escalation_schema(data or {})
    return copy.deepcopy(escalation)


class EscalationDeliveryIncomplete(Exception):
    """One or more configured escalation targets were not delivered.

    ``failures`` maps each target that was tried and not delivered to its
    failure code. Without it (nothing could be tried) the whole send is
    retried as before.
    """

    def __init__(self, delivered: set[str] | None = None,
                 failures: dict[str, str] | None = None) -> None:
        super().__init__("escalation_not_delivered")
        self.delivered = set(delivered or ())
        self.failures = dict(failures or {})


# A target that failed is retried on its own this many times per repeat; the
# schedule for everyone else moves on regardless.
ESCALATION_TARGET_MAX_RETRIES = 3
_PERMANENT_FAILURE_CODES = frozenset({
    "mobile_registration_missing",
    "mobile_registration_ambiguous",
    "companion_registration_is_rubise_native",
    "device_disabled",
    "device_unsubscribed",
    "superseded_before_delivery",
    "no_longer_targeted",
    "user_absent",
    "user_disabled",
    "user_access_ended",
})
# What a notify service or browser that is still loading looks like: retried.
_LOADING_FAILURE_CODES = frozenset({
    "html5_entity_missing",
    "html5_pending_reload",
    "html5_temporarily_unavailable",
    "html5_unknown",
})
_PERMANENT_FAILURE_PREFIXES = (
    "html5_",  # expired, removed or disabled subscription
    "target_",  # excluded, not found, unavailable
    "rubise_native_device_",
    "rubise_native_registration_",
)


def escalation_failure_is_permanent(code: str) -> bool:
    """A failure a retry cannot fix: recorded as a skip, not retried."""
    code = str(code or "")
    if code in _LOADING_FAILURE_CODES:
        return False
    return code in _PERMANENT_FAILURE_CODES or code.startswith(_PERMANENT_FAILURE_PREFIXES)


def _record_is_finished(record: Any) -> bool:
    """Nothing left to send: kept only so a restart does not replay it."""
    return isinstance(record, dict) and not (record.get("next_at") or record.get("retry_targets"))


class EscalationManager:
    """Incident-level alarm and SOS escalation coordinator."""

    def __init__(self, hass: HomeAssistant, storage) -> None:
        self._hass = hass
        self._storage = storage
        self._unsubs: list = []
        self._tasks: dict[str, asyncio.Task] = {}
        self._lifecycle_lock = asyncio.Lock()
        self._tearing_down = False

    async def async_setup(self) -> None:
        async with self._lifecycle_lock:
            self._tearing_down = False
            await self._async_teardown_locked()
            try:
                await self._async_setup_locked()
            except Exception:
                await self._async_teardown_locked()
                raise

    async def _async_setup_locked(self) -> None:
        normalize_escalation_schema(self._storage.data)
        self._unsubs.clear()
        for event_type, handler in (
            ("home_alarm_triggered", self._on_alarm_triggered),
            ("home_alarm_state_changed", self._on_alarm_state_changed),
            ("home_alarm_sos_triggered", self._on_sos_triggered),
            ("home_alarm_sos_acknowledged", self._on_sos_acknowledged),
            ("home_alarm_sos_cleared", self._on_sos_cleared),
        ):
            self._unsubs.append(self._hass.bus.async_listen(event_type, handler))
        await self.async_restore_pending()

    async def async_teardown(self) -> None:
        self._tearing_down = True
        async with self._lifecycle_lock:
            await self._async_teardown_locked()

    async def _async_teardown_locked(self) -> None:
        await self._cancel_tasks()
        for unsub in self._unsubs:
            try:
                unsub()
            except Exception:  # noqa: BLE001
                _LOGGER.debug("home_alarm: escalation listener teardown failed", exc_info=True)
        self._unsubs.clear()

    async def async_reload(self) -> None:
        async with self._lifecycle_lock:
            if self._tearing_down:
                return
            normalize_escalation_schema(self._storage.data)
            cfg = self._storage.data.get("escalation", {})
            if not cfg.get("alarm", {}).get("enabled"):
                await self.cancel_alarm_escalation("disabled")
            if not cfg.get("sos", {}).get("enabled"):
                await self.cancel_sos_escalation("disabled")

    async def async_restore_pending(self) -> None:
        state = self._storage.data.get("state")
        if state == "triggered":
            restored = await self._restore_persisted_kind("alarm")
            if not restored:
                await self.schedule_alarm_escalation({
                    "triggered_at": utcnow().isoformat(timespec="seconds"),
                    "initial_sensor": "Alarm",
                    "armed_mode": self._storage.data.get("last_armed"),
                    "restored": True,
                }, restored=True)
        elif self._active_records("alarm"):
            self._active_records("alarm").clear()
            await self._storage.save(emit_config_changed=False)
        runtime = self._storage.get_sos_runtime() if hasattr(self._storage, "get_sos_runtime") else {}
        if runtime.get("sos_active"):
            restored = await self._restore_persisted_kind(
                "sos",
                expected_key=f"sos:{runtime.get('sos_incident_id')}",
            )
            if not restored:
                await self.schedule_sos_escalation({
                    "incident_id": runtime.get("sos_incident_id"),
                    "profile": runtime.get("sos_profile"),
                    "behavior": runtime.get("sos_behavior"),
                    "trigger_type": runtime.get("sos_trigger_type"),
                    "trigger_source": runtime.get("sos_trigger_source"),
                    "alarm_state_before": runtime.get("sos_last_alarm_state"),
                    "triggered_at": runtime.get("sos_triggered_at"),
                    "restored": True,
                }, restored=True)
        elif self._active_records("sos"):
            self._active_records("sos").clear()
            await self._storage.save(emit_config_changed=False)

    async def _restore_persisted_kind(
        self,
        kind: str,
        *,
        expected_key: str | None = None,
    ) -> bool:
        """Resume one authoritative durable record without resetting its delay."""
        active = self._active_records(kind)
        candidates = [
            (key, record)
            for key, record in active.items()
            if isinstance(record, dict)
            and (expected_key is None or key == expected_key)
        ]
        if not candidates:
            if active:
                active.clear()
                await self._storage.save(emit_config_changed=False)
            return False
        key, record = max(
            candidates,
            key=lambda item: str(
                item[1].get("scheduled_at")
                or item[1].get("payload", {}).get("triggered_at")
                or ""
            ),
        )
        stale_keys = [candidate_key for candidate_key in active if candidate_key != key]
        for stale_key in stale_keys:
            active.pop(stale_key, None)
        if stale_keys:
            await self._storage.save(emit_config_changed=False)
        # A completed record is an incident-scoped tombstone. It prevents a
        # one-shot or maxed-out escalation from replaying after HA restarts.
        if record.get("next_at") or record.get("retry_targets"):
            self._start_task(kind, key)
        return True

    async def schedule_alarm_escalation(self, payload: dict, *, restored: bool = False) -> None:
        if self._tearing_down:
            return
        cfg = normalize_escalation_schema(self._storage.data).get("alarm", {})
        if not cfg.get("enabled"):
            return
        started_at = payload.get("triggered_at") or utcnow().isoformat(timespec="seconds")
        key = f"alarm:{started_at}"
        await self._schedule("alarm", key, payload, restored=restored)

    async def schedule_sos_escalation(self, payload: dict, *, restored: bool = False) -> None:
        if self._tearing_down:
            return
        cfg = normalize_escalation_schema(self._storage.data).get("sos", {})
        if not cfg.get("enabled"):
            return
        incident_id = payload.get("incident_id") or self._storage.get_sos_runtime().get("sos_incident_id")
        if not incident_id:
            return
        key = f"sos:{incident_id}"
        await self._schedule("sos", key, payload, restored=restored)

    async def cancel_alarm_escalation(self, reason: str = "resolved") -> None:
        await self._cancel_kind("alarm", reason)

    async def cancel_sos_escalation(self, reason: str = "cleared") -> None:
        await self._cancel_kind("sos", reason)

    async def test_notification(self, kind: str) -> dict:
        kind = "sos" if kind == "sos" else "alarm"
        cfg = normalize_escalation_schema(self._storage.data).get(kind, {})
        try:
            target_ids = await self._send_notification(kind, cfg, {
                "is_test": True,
                "test": True,
                "source": "config_panel",
                "trigger": "test",
                "sensor": "Test escalation",
                "mode": "test",
                "duration": cfg.get("delay_seconds", DEFAULT_ESCALATION_DELAY_SECONDS),
                "incident_id": "test_incident",
                "severity": cfg.get("severity", "emergency"),
            }, repeat_index=0)
        except EscalationDeliveryIncomplete as exc:
            return {
                "ok": False,
                "reason": "escalation_not_delivered",
                "targeted_devices": sorted(exc.delivered),
            }
        return {"ok": True, "targeted_devices": sorted(target_ids)}

    async def test_event(self, kind: str) -> dict:
        kind = "sos" if kind == "sos" else "alarm"
        cfg = normalize_escalation_schema(self._storage.data).get(kind, {})
        event_name = cfg.get("event_name") or DEFAULT_ESCALATION_EVENT_NAMES[kind]
        payload = self._event_payload(kind, cfg, {"test": True, "source": "config_panel"}, repeat_index=0)
        payload["is_test"] = True
        self._hass.bus.async_fire(event_name, payload)
        return {"ok": True, "event_name": event_name, "payload": payload}

    async def _schedule(self, kind: str, key: str, payload: dict, *, restored: bool) -> None:
        active = self._active_records(kind)
        # SOS raised again in an incident whose escalation already finished is
        # a new call for help, so it escalates again.
        if key in active and (restored or not _record_is_finished(active[key])):
            if (active[key].get("next_at") or active[key].get("retry_targets")) and (
                key not in self._tasks or self._tasks[key].done()
            ):
                self._start_task(kind, key)
            return
        snapshot_roots = ("escalation",)
        data_snapshot = snapshot_mapping_roots(self._storage.data, snapshot_roots)
        cfg = normalize_escalation_schema(self._storage.data).get(kind, {})
        now = utcnow()
        scheduled_at = now.isoformat(timespec="seconds")
        next_at = (now + timedelta(seconds=int(cfg.get("delay_seconds", DEFAULT_ESCALATION_DELAY_SECONDS)))).isoformat(timespec="seconds")
        if restored and key in active and active[key].get("next_at"):
            next_at = active[key]["next_at"]
        active[key] = {
            "kind": kind,
            "key": key,
            "state": "scheduled",
            "scheduled_at": scheduled_at,
            "next_at": next_at,
            "repeat_index": 0,
            "payload": copy.deepcopy(payload),
        }
        try:
            await self._log_history(f"{kind}_escalation_scheduled", kind=kind, key=key, payload=payload)
            await self._storage.save(emit_config_changed=False)
        except BaseException:
            restore_mapping_roots_in_place(
                self._storage.data, data_snapshot, snapshot_roots
            )
            raise
        self._start_task(kind, key)

    def _start_task(self, kind: str, key: str) -> None:
        if self._tearing_down:
            return
        if key in self._tasks and not self._tasks[key].done():
            return
        coro = self._run(kind, key)
        # Repeats can sleep for minutes and are restored at startup. As tracked
        # tasks they held HA's startup and shutdown; the durable record keeps
        # the escalation pending when HA cancels this background task.
        creator = getattr(self._hass, "async_create_background_task", None)
        try:
            if callable(creator):
                task = creator(coro, f"home_alarm_escalation_{kind}_{key}")
            else:
                task = self._hass.async_create_task(coro)
        except Exception:
            close = getattr(coro, "close", None)
            if callable(close):
                close()
            _LOGGER.exception("home_alarm: escalation task creation failed for %s", key)
            raise
        self._tasks[key] = task

    async def _run(self, kind: str, key: str) -> None:
        try:
            while True:
                record = self._active_records(kind).get(key)
                if not record:
                    return
                if not self._is_still_active(kind, record):
                    await self._cancel_record(kind, key, "resolved")
                    return
                next_at = parse_utc_timestamp(record.get("next_at"))
                retry_at = parse_utc_timestamp(record.get("retry_at")) if record.get("retry_targets") else None
                if next_at is None and retry_at is None:
                    return
                retry_due = retry_at is not None and (next_at is None or retry_at < next_at)
                wake = retry_at if retry_due else next_at
                delay = max(0.0, ((wake or utcnow()) - utcnow()).total_seconds())
                if delay:
                    await asyncio.sleep(delay)
                await self._async_wait_until_started()
                record = self._active_records(kind).get(key)
                if not record or not self._is_still_active(kind, record):
                    await self._cancel_record(kind, key, "resolved")
                    return
                cfg = normalize_escalation_schema(self._storage.data).get(kind, {})
                if not cfg.get("enabled"):
                    await self._cancel_record(kind, key, "disabled")
                    return
                if retry_due:
                    await self._retry_failed_targets(kind, cfg, record)
                    if not await self._persist_record_until_saved(kind, key):
                        return
                    continue
                repeat_index = int(record.get("repeat_index") or 0) + 1
                ctx = copy.deepcopy(record.get("payload") or {})
                partial: EscalationDeliveryIncomplete | None = None
                try:
                    await self._send(kind, cfg, ctx, repeat_index=repeat_index)
                except asyncio.CancelledError:
                    raise
                except EscalationDeliveryIncomplete as exc:
                    if not exc.failures:
                        # Nobody could be tried: keep the step pending.
                        self._schedule_whole_retry(key, record, ctx, exc)
                        if not await self._persist_record_until_saved(kind, key):
                            return
                        continue
                    # Some targets failed: the schedule moves on for everyone
                    # and those targets are retried on their own.
                    partial = exc
                except Exception as exc:  # noqa: BLE001
                    self._schedule_whole_retry(key, record, ctx, exc)
                    if not await self._persist_record_until_saved(kind, key):
                        return
                    continue
                ctx.pop("delivered_device_ids", None)
                ctx.pop("escalation_event_fired", None)
                record["payload"] = ctx
                record["state"] = "sent" if repeat_index == 1 else "repeated"
                record["last_sent_at"] = utcnow().isoformat(timespec="seconds")
                record["repeat_index"] = repeat_index
                # A new step supersedes the previous step's pending retries.
                record.pop("retry_targets", None)
                record.pop("retry_at", None)
                if partial is not None:
                    self._record_target_failures(record, partial.failures, attempts=1)
                    try:
                        await self._log_history(
                            f"{kind}_escalation_partial", kind=kind, payload=ctx,
                            repeat_index=repeat_index, target_ids=sorted(partial.delivered),
                            failed_targets=sorted(partial.failures),
                        )
                    except Exception:  # noqa: BLE001
                        _LOGGER.exception("home_alarm: escalation delivery history failed")
                repeats_done = not cfg.get("repeat_enabled") or (
                    int(cfg.get("max_repeats") or 0) > 0
                    # The first message is not a repeat.
                    and repeat_index - 1 >= int(cfg.get("max_repeats") or 0)
                )
                if repeats_done:
                    record["next_at"] = None
                    if not record.get("retry_targets"):
                        record["state"] = "completed"
                        record["completed_at"] = utcnow().isoformat(timespec="seconds")
                        await self._persist_record_until_saved(kind, key)
                        if self._active_records(kind).get(key) is record:
                            return
                        continue  # SOS was raised again while this was saved.
                else:
                    record["next_at"] = (utcnow() + timedelta(seconds=int(cfg.get("repeat_interval_seconds", DEFAULT_ESCALATION_DELAY_SECONDS)))).isoformat(timespec="seconds")
                if not await self._persist_record_until_saved(kind, key):
                    return
        except asyncio.CancelledError:
            raise
        except Exception as exc:  # noqa: BLE001
            _LOGGER.error(
                "home_alarm: escalation task failed for %s error_type=%s",
                key,
                type(exc).__name__,
            )
        finally:
            self._tasks.pop(key, None)

    async def _async_wait_until_started(self) -> None:
        """Let notify services load before a step that is due during startup.

        Bounded: a slow startup delays the message and never withholds it.
        """
        state = getattr(self._hass, "state", None)
        if str(getattr(state, "value", state)).upper() not in {"NOT_RUNNING", "STARTING"}:
            return
        started = asyncio.Event()

        async def on_started(_event: Event) -> None:
            started.set()

        unsub = self._hass.bus.async_listen_once("homeassistant_started", on_started)
        try:
            await asyncio.wait_for(started.wait(), ESCALATION_STARTUP_WAIT_SECONDS)
        except asyncio.TimeoutError:
            _LOGGER.warning("home_alarm: Home Assistant is still starting; escalation continues")
        finally:
            if not started.is_set():
                unsub()

    def _schedule_whole_retry(self, key: str, record: dict, ctx: dict, exc: Exception) -> None:
        """Keep the step pending and retry it after a bounded delay."""
        record["payload"] = ctx
        # A transient notify/service failure must not silently kill
        # the only owner of a critical escalation. Keep the durable
        # record pending and retry with a bounded minimum delay.
        record["state"] = "retry_wait"
        record["failure_count"] = int(record.get("failure_count") or 0) + 1
        record["last_failure_at"] = utcnow().isoformat(timespec="seconds")
        record["last_failure_type"] = type(exc).__name__
        record["next_at"] = (
            utcnow() + timedelta(seconds=ESCALATION_RETRY_SECONDS)
        ).isoformat(timespec="seconds")
        _LOGGER.exception(
            "home_alarm: escalation delivery failed; retry scheduled key=%s",
            key,
        )

    def _record_target_failures(self, record: dict, failures: dict[str, str], *, attempts: int) -> None:
        """Queue transient failures for their own retry; record permanent ones as skips."""
        retry = record.get("retry_targets") if isinstance(record.get("retry_targets"), dict) else {}
        skipped = record.get("skipped_targets") if isinstance(record.get("skipped_targets"), dict) else {}
        for device_id, code in failures.items():
            if escalation_failure_is_permanent(code):
                skipped[device_id] = code
                retry.pop(device_id, None)
            elif attempts > ESCALATION_TARGET_MAX_RETRIES:
                skipped[device_id] = "retry_exhausted"
                retry.pop(device_id, None)
            else:
                retry[device_id] = {"attempts": attempts, "last_failure": code}
        record["skipped_targets"] = skipped
        if retry:
            record["retry_targets"] = retry
            record["retry_at"] = (
                utcnow() + timedelta(seconds=ESCALATION_RETRY_SECONDS)
            ).isoformat(timespec="seconds")
        else:
            record.pop("retry_targets", None)
            record.pop("retry_at", None)

    async def _retry_failed_targets(self, kind: str, cfg: dict, record: dict) -> None:
        """Retry the current step for the targets that failed, and only them."""
        retry = record.get("retry_targets") if isinstance(record.get("retry_targets"), dict) else {}
        targets = set(retry)
        attempts = 1 + max(
            (int(entry.get("attempts") or 1) for entry in retry.values() if isinstance(entry, dict)),
            default=1,
        )
        ctx = copy.deepcopy(record.get("payload") or {})
        ctx.pop("delivered_device_ids", None)
        ctx["escalation_event_fired"] = True  # the event already fired for this step
        repeat_index = int(record.get("repeat_index") or 1)
        failures: dict[str, str] = {}
        try:
            await self._send_notification(
                kind, cfg, ctx, repeat_index=repeat_index, only_targets=targets,
            )
        except asyncio.CancelledError:
            raise
        except EscalationDeliveryIncomplete as exc:
            # Without per-target reasons nothing was tried; all stay pending.
            failures = exc.failures or {
                device_id: "not_tried" for device_id in targets - exc.delivered
            }
        except Exception as exc:  # noqa: BLE001
            _LOGGER.exception("home_alarm: escalation target retry failed")
            failures = {device_id: type(exc).__name__ for device_id in targets}
        record.pop("retry_targets", None)
        record.pop("retry_at", None)
        self._record_target_failures(record, failures, attempts=attempts)
        if record.get("next_at") is None and not record.get("retry_targets"):
            record["state"] = "completed"
            record["completed_at"] = utcnow().isoformat(timespec="seconds")

    async def _persist_record_until_saved(self, kind: str, key: str) -> bool:
        """Persist escalation progress without losing the task on storage outage."""
        while key in self._active_records(kind):
            try:
                await self._storage.save(emit_config_changed=False)
                return True
            except asyncio.CancelledError:
                raise
            except Exception:  # noqa: BLE001
                _LOGGER.exception(
                    "home_alarm: escalation progress persistence failed; retrying key=%s",
                    key,
                )
                await asyncio.sleep(ESCALATION_RETRY_SECONDS)
                record = self._active_records(kind).get(key)
                if not record or not self._is_still_active(kind, record):
                    return False
        return False

    def _started_by_test(self, kind: str, context: dict) -> bool:
        """Whether only a panel test started this incident.

        Read when the event fires, because a real SOS or sensor can join a test.
        """
        runtime = self._storage.data.get("security_runtime")
        incident_id = context.get("incident_id")
        if not isinstance(runtime, dict) or not incident_id:
            return False
        if kind == "alarm":
            return runtime.get("alarm_test_incident_id") == incident_id
        return (
            runtime.get("sos_active") is True
            and runtime.get("sos_is_test") is True
            and runtime.get("sos_incident_id") == incident_id
        )

    def _fire_escalation_event_once(
        self,
        kind: str,
        cfg: dict,
        context: dict,
        *,
        repeat_index: int,
        target_ids: set[str],
    ) -> None:
        if not cfg.get("fire_event", True) or context.get("escalation_event_fired"):
            return
        event_name = cfg.get("event_name") or DEFAULT_ESCALATION_EVENT_NAMES[kind]
        payload = self._event_payload(
            kind, cfg, context, repeat_index=repeat_index, target_ids=target_ids,
        )
        if self._started_by_test(kind, context):
            payload["is_test"] = True
        if kind == "sos":
            get_sos_config = getattr(self._storage, "get_sos_config", None)
            payload = public_escalation_payload(
                payload, context,
                get_sos_config() if callable(get_sos_config) else {},
                self._resolve_target_devices(cfg.get("targets") or {}),
            )
        self._hass.bus.async_fire(event_name, payload)
        context["escalation_event_fired"] = True

    async def _send(self, kind: str, cfg: dict, context: dict, *, repeat_index: int) -> None:
        try:
            target_ids = await self._send_notification(kind, cfg, context, repeat_index=repeat_index)
        except EscalationDeliveryIncomplete as exc:
            self._fire_escalation_event_once(
                kind, cfg, context, repeat_index=repeat_index, target_ids=exc.delivered,
            )
            raise
        self._fire_escalation_event_once(
            kind, cfg, context, repeat_index=repeat_index, target_ids=target_ids,
        )
        action = f"{kind}_escalation_sent" if repeat_index == 1 else f"{kind}_escalation_repeated"
        try:
            await self._log_history(action, kind=kind, payload=context, repeat_index=repeat_index, target_ids=sorted(target_ids))
        except Exception:  # noqa: BLE001
            # Delivery already happened. An optional audit sink failure must not
            # cause a duplicate critical notification on the retry path.
            _LOGGER.exception("home_alarm: escalation delivery history failed")

    async def _send_notification(self, kind: str, cfg: dict, context: dict, *, repeat_index: int,
                                 only_targets: set[str] | None = None) -> set[str]:
        """Send one escalation step; ``only_targets`` retries just those targets.

        Each target is tried on its own. Targets that were tried and not
        delivered are reported per target in EscalationDeliveryIncomplete.
        """
        try:
            from .notifications import (
                async_send_notification, duress_origin_target_ids, independent_delivery_ids,
                same_phone_fallbacks,
            )
        except ImportError:  # pragma: no cover - direct local unit tests
            from notifications import (
                async_send_notification, duress_origin_target_ids, independent_delivery_ids,
                same_phone_fallbacks,
            )

        if kind == "sos" and hasattr(self._storage, "get_sos_runtime"):
            # A record scheduled for an ordinary SOS must follow it into duress.
            runtime = self._storage.get_sos_runtime()
            if (
                runtime.get("sos_active") is True
                and runtime.get("sos_profile") == "duress"
                and runtime.get("sos_incident_id") == context.get("incident_id")
            ):
                context.update(profile="duress", behavior=runtime.get("sos_behavior"))

        event_type = ESCALATION_EVENT_TYPES["alarm" if kind == "alarm" else ("duress" if context.get("profile") == "duress" else "sos")]
        ctx = {
            key: value
            for key, value in context.items()
            if key not in {"delivered_device_ids", "escalation_event_fired"}
        }
        ctx.update({
            "severity": cfg.get("severity", "emergency"),
            "duration": context.get("duration") or cfg.get("delay_seconds", DEFAULT_ESCALATION_DELAY_SECONDS),
            "repeat_index": repeat_index,
            "is_escalation": True,
        })
        configured_targets = cfg.get("targets") if isinstance(cfg.get("targets"), dict) else {}
        configured = bool(
            _as_unique_str_list(configured_targets.get("groups"))
            or _as_unique_str_list(configured_targets.get("devices"))
            or _as_unique_str_list(configured_targets.get("users"))
        )
        already = {
            str(device_id)
            for device_id in (context.get("delivered_device_ids") or [])
            if str(device_id or "").strip()
        }
        requested = self._resolve_target_devices(configured_targets, event_type, ctx)
        # independent_delivery_ids leaves out the Companion copy of a phone
        # RUBISE reaches now (one phone, one alert); it is the fallback if that
        # RUBISE send is refused.
        fallbacks = same_phone_fallbacks(self._storage, requested)
        delivery_ids = independent_delivery_ids(self._storage, event_type, ctx, requested)
        target_ids = [device_id for device_id in delivery_ids if device_id not in already]
        failures: dict[str, str] = {}
        if only_targets is not None:
            # A retry reaches only the targets that failed, and only while the
            # escalation still targets them (the duress origin stays excluded).
            failures.update({
                device_id: "no_longer_targeted"
                for device_id in sorted(only_targets - set(target_ids) - already)
            })
            target_ids = [device_id for device_id in target_ids if device_id in only_targets]
        elif configured and not target_ids and not already:
            # Only the phone that raised duress was configured. Retrying could
            # never reach anyone, and it must not be told.
            if requested and set(requested) <= duress_origin_target_ids(self._storage, event_type, ctx):
                return set()
            raise EscalationDeliveryIncomplete(set())
        sent = set(already)
        notif = self._storage.data.get("notifications", {}) if isinstance(self._storage.data, dict) else {}
        if target_ids and isinstance(notif, dict) and notif.get("enabled") is not True:
            # Notifications are switched off for everyone: no target is at
            # fault, so the whole step stays pending as before.
            context["delivered_device_ids"] = sorted(sent)
            raise EscalationDeliveryIncomplete(sent)
        try:
            from .user_absence import absence_skipped_target_ids
        except ImportError:  # pragma: no cover - direct local unit tests
            from user_absence import absence_skipped_target_ids
        notif_devices = (self._storage.data.get("notifications", {}) or {}).get("devices", {}) \
            if isinstance(self._storage.data, dict) else {}
        # An absent person is not escalated to (SOS and duress still are);
        # skipping them is not a failed delivery.
        absent = absence_skipped_target_ids(self._storage, notif_devices, event_type, ctx)
        for device_id in target_ids:
            if device_id in absent:
                continue
            reports: dict[str, dict] = {}
            error: Exception | None = None
            try:
                delivered = await async_send_notification(
                    self._hass,
                    self._storage,
                    event_type,
                    ctx,
                    target_device_id=device_id,
                    propagate_target_errors=True,
                    delivery_reports=reports,
                    _include_mirrors=False,
                    _companion_fallback=fallbacks.get(device_id),
                )
            except asyncio.CancelledError:
                raise
            except Exception as exc:  # noqa: BLE001
                delivered = set()
                error = exc
                _LOGGER.exception(
                    "home_alarm: escalation target delivery failed device=%s",
                    device_id,
                )
            if delivered:
                sent.update(str(item) for item in delivered)
            else:
                failures[device_id] = self._failure_code(device_id, reports, error)
        context["delivered_device_ids"] = sorted(sent)
        if failures:
            raise EscalationDeliveryIncomplete(sent, failures)
        everyone_absent = bool(absent) and set(target_ids) <= absent
        if only_targets is None and configured and not sent and not everyone_absent:
            raise EscalationDeliveryIncomplete(sent)
        return sent

    def _failure_code(self, device_id: str, reports: dict, error: Exception | None) -> str:
        """Why one target was not delivered, as a stable code."""
        report = reports.get(device_id) if isinstance(reports.get(device_id), dict) else {}
        code = str(report.get("error_code") or "")
        if code:
            return code
        text = str(error or "")
        if error is not None and re.fullmatch(r"[a-z0-9_]{3,80}", text):
            return text  # identity / html5 readiness codes are raised as their code
        if error is not None:
            return "delivery_failed"
        # Nothing was sent and nothing failed: the target was skipped (turned
        # off, unavailable or removed since the escalation resolved it).
        try:
            from .notification_device_lifecycle import (
                notification_target_inactive_reason, notification_target_is_enabled as enabled,
            )
        except ImportError:  # pragma: no cover - direct local unit tests
            from notification_device_lifecycle import (
                notification_target_inactive_reason, notification_target_is_enabled as enabled,
            )
        notif = self._storage.data.get("notifications", {}) if isinstance(self._storage.data, dict) else {}
        device = (notif.get("devices") or {}).get(device_id) if isinstance(notif, dict) else None
        if not enabled(device):
            return notification_target_inactive_reason(device)
        return "target_unavailable"

    def _resolve_target_devices(self, targets: dict, event_type: str = "alarm_escalation",
                                context: dict | None = None) -> list[str]:
        notif = self._storage.data.get("notifications", {})
        devices = notif.get("devices") if isinstance(notif.get("devices"), dict) else {}
        groups = notif.get("groups") if isinstance(notif.get("groups"), dict) else {}
        result: list[str] = []
        seen: set[str] = set()

        def add(device_id: str) -> None:
            if device_id in seen:
                return
            if notification_target_is_enabled(devices.get(device_id)):
                seen.add(device_id)
                result.append(device_id)

        for group in _as_unique_str_list((targets or {}).get("groups")):
            if group == "all":
                try:
                    from .notifications import all_group_target_ids
                except ImportError:  # pragma: no cover - direct local unit tests
                    from notifications import all_group_target_ids
                members = all_group_target_ids(devices, event_type, context or {})
            else:
                members = groups.get(group, [])
            members = [
                str(device_id) for device_id in members
                if notification_target_is_enabled(devices.get(str(device_id)))
            ] if isinstance(members, list) else []
            if group == "security_admin":
                # The same safety route rules and Sensor Alerts use.
                try:
                    from .notifications import security_admin_member_ids
                except ImportError:  # pragma: no cover - direct local unit tests
                    from notifications import security_admin_member_ids
                members = security_admin_member_ids(
                    self._storage, devices, members, event_type, context or {}, mutate=False,
                )
            for device_id in members:
                add(device_id)
        for device_id in _as_unique_str_list((targets or {}).get("devices")):
            add(device_id)
        # A person: each enabled phone assigned to them.
        users = _as_unique_str_list((targets or {}).get("users"))
        if users:
            try:
                from .notifications import assigned_user_target_ids
            except ImportError:  # pragma: no cover - direct local unit tests
                from notifications import assigned_user_target_ids
        for user_id in users:
            for device_id in assigned_user_target_ids(self._storage, devices, user_id, mutate=False):
                add(device_id)
        return result

    def _event_payload(self, kind: str, cfg: dict, context: dict, *, repeat_index: int, target_ids: set[str] | None = None) -> dict:
        now = utcnow().isoformat(timespec="seconds")
        return {
            "source": kind,
            "incident_id": context.get("incident_id"),
            "alarm_state": self._storage.data.get("state"),
            "profile": context.get("profile"),
            "behavior": context.get("behavior"),
            "started_at": context.get("triggered_at") or context.get("started_at"),
            "escalated_at": now,
            "delay_seconds": cfg.get("delay_seconds", DEFAULT_ESCALATION_DELAY_SECONDS),
            "repeat_index": repeat_index,
            "targeted_devices": sorted(target_ids or []),
        }

    async def _cancel_tasks(self) -> None:
        for task in list(self._tasks.values()):
            if not task.done():
                task.cancel()
                try:
                    await task
                except asyncio.CancelledError:
                    pass
        self._tasks.clear()

    async def _cancel_kind(self, kind: str, reason: str) -> None:
        active = self._active_records(kind)
        for key in list(active):
            if reason == "manual_cancel" and _record_is_finished(active.get(key)):
                continue
            await self._cancel_record(kind, key, reason)

    async def _cancel_record(self, kind: str, key: str, reason: str) -> None:
        active = self._active_records(kind)
        if key not in active:
            return
        snapshot_roots = ("escalation",)
        data_snapshot = snapshot_mapping_roots(self._storage.data, snapshot_roots)
        record = active.pop(key, None)
        if reason == "manual_cancel" and isinstance(record, dict):
            # Kept until the incident ends, so a restart does not schedule it again.
            record = {name: value for name, value in record.items()
                      if name not in {"retry_targets", "retry_at"}}
            active[key] = {**record, "state": "cancelled", "next_at": None}
        task = self._tasks.pop(key, None)
        if task and not task.done() and task is not asyncio.current_task():
            task.cancel()
            try:
                await task
            except asyncio.CancelledError:
                pass
        try:
            await self._log_history(f"{kind}_escalation_cancelled", kind=kind, key=key, reason=reason)
            await self._storage.save(emit_config_changed=False)
        except BaseException:
            restore_mapping_roots_in_place(
                self._storage.data, data_snapshot, snapshot_roots
            )
            restored = self._active_records(kind).get(key)
            if (
                restored
                and (restored.get("next_at") or restored.get("retry_targets"))
                and self._is_still_active(kind, restored)
                and not self._tearing_down
            ):
                self._start_task(kind, key)
            raise

    def _active_records(self, kind: str) -> dict:
        runtime = normalize_escalation_schema(self._storage.data).setdefault("runtime", {})
        key = "active_sos_escalations" if kind == "sos" else "active_alarm_escalations"
        records = runtime.setdefault(key, {})
        if not isinstance(records, dict):
            records = {}
            runtime[key] = records
        return records

    def _is_still_active(self, kind: str, record: dict) -> bool:
        if kind == "alarm":
            return self._storage.data.get("state") == "triggered"
        runtime = self._storage.get_sos_runtime()
        if not runtime.get("sos_active"):
            return False
        cfg = normalize_escalation_schema(self._storage.data).get("sos", {})
        policy = (
            self._storage.get_sos_config().get("incident_policy", {})
            if hasattr(self._storage, "get_sos_config")
            else {}
        )
        if (
            (cfg.get("stop_when_acknowledged") or bool(policy.get("acknowledge_stops_escalation", False)))
            and runtime.get("sos_incident_state") == "acknowledged"
        ):
            return False
        incident_id = record.get("payload", {}).get("incident_id")
        return not incident_id or incident_id == runtime.get("sos_incident_id")

    async def _log_history(self, action: str, **extra: Any) -> None:
        escalation = normalize_escalation_schema(self._storage.data)
        history = escalation.setdefault("runtime", {}).setdefault("history", [])
        entry = {
            "ts": utcnow().isoformat(timespec="milliseconds"),
            "action": action,
            **{k: v for k, v in extra.items() if v not in (None, "", [], {})},
        }
        history.append(entry)
        del history[:-200]
        if str(action).startswith("sos_") and hasattr(self._storage, "log_sos_audit"):
            await self._storage.log_sos_audit(action, extra={k: v for k, v in extra.items() if k not in {"payload"}})

    async def _on_alarm_triggered(self, event: Event) -> None:
        if not self._accept_internal_event(event, "home_alarm_triggered"):
            return
        payload = dict(event.data or {})
        payload.setdefault("triggered_at", utcnow().isoformat(timespec="seconds"))
        payload.setdefault("sensor", payload.get("initial_sensor") or "Alarm")
        payload.setdefault("mode", payload.get("armed_mode") or self._storage.data.get("last_armed") or "triggered")
        await self.schedule_alarm_escalation(payload)

    async def _on_alarm_state_changed(self, event: Event) -> None:
        if not self._accept_internal_event(event, "home_alarm_state_changed"):
            return
        new_state = event.data.get("new_state")
        if new_state != "triggered":
            await self.cancel_alarm_escalation("alarm_left_triggered")

    async def _on_sos_triggered(self, event: Event) -> None:
        if not self._accept_internal_event(event, "home_alarm_sos_triggered"):
            return
        await self.schedule_sos_escalation(
            with_private_facts(self._hass, self._storage, event.data),
        )

    async def _on_sos_acknowledged(self, event: Event) -> None:
        if not self._accept_internal_event(event, "home_alarm_sos_acknowledged"):
            return
        cfg = normalize_escalation_schema(self._storage.data).get("sos", {})
        policy = (
            self._storage.get_sos_config().get("incident_policy", {})
            if hasattr(self._storage, "get_sos_config")
            else {}
        )
        if cfg.get("stop_when_acknowledged") or bool(policy.get("acknowledge_stops_escalation", False)):
            await self.cancel_sos_escalation("acknowledged")

    async def _on_sos_cleared(self, event: Event) -> None:
        if not self._accept_internal_event(event, "home_alarm_sos_cleared"):
            return
        await self.cancel_sos_escalation("cleared")

    def _accept_internal_event(self, event: Event, event_name: str) -> bool:
        """Accept integration/system events, never authenticated event spoofing."""
        context = getattr(event, "context", None)
        user_id = getattr(context, "user_id", None)
        if user_id:
            _LOGGER.warning(
                "home_alarm: ignored user-originated internal escalation event type=%s",
                event_name,
            )
            return False
        return True
