"""Persistent shadow-mode coordinator for guided installation tests."""

from __future__ import annotations

import copy
import asyncio
from functools import wraps
import logging
import uuid
from datetime import timedelta
from typing import Any

from homeassistant.helpers.event import async_call_later
from homeassistant.helpers.storage import Store
from homeassistant.util.dt import utcnow

from .const import DOMAIN
from .storage_compat import restore_mapping_in_place
from .time_utils import parse_utc_timestamp

_LOGGER = logging.getLogger(__name__)

STORE_KEY = "home_alarm.guided_test_sessions"
STORE_VERSION = 1
DEFAULT_DURATION_MINUTES = 30
MAX_DURATION_MINUTES = 60
MAX_REPORTS = 20
REPORT_RETENTION_DAYS = 30
CONTACT_TYPES = {"door", "contact", "window", "opening"}
IGNORED_SOURCE_MARKERS = {"inject", "manual_test", "replay", "retained"}
ACTIVE_STATES = {"active", "on", "open", "motion", "detected", "wet"}
INACTIVE_STATES = {"inactive", "off", "closed", "clear", "dry"}
VALID_PHASES = {"walk_test", "delays", "credentials", "notifications", "actions", "review"}


def _iso_now() -> str:
    return utcnow().replace(microsecond=0).isoformat()


def _safe_text(value: Any, limit: int = 160) -> str:
    return str(value or "").strip()[:limit]


class _ReentrantAsyncLock:
    """Small task-reentrant lock for public mutation entry points."""

    def __init__(self) -> None:
        self._lock = asyncio.Lock()
        self._owner = None
        self._depth = 0

    async def __aenter__(self):
        task = asyncio.current_task()
        if task is not None and task is self._owner:
            self._depth += 1
            return self
        await self._lock.acquire()
        self._owner = task
        self._depth = 1
        return self

    async def __aexit__(self, _exc_type, _exc, _tb) -> None:
        self._depth -= 1
        if self._depth == 0:
            self._owner = None
            self._lock.release()


def _serialized_mutation(method):
    """Serialize one guided-test mutation, including nested commands."""

    @wraps(method)
    async def _wrapped(self, *args, **kwargs):
        async with self._mutation_lock:
            return await method(self, *args, **kwargs)

    return _wrapped


class GuidedTestManager:
    """Coordinate one reconnectable, persistent guided test session."""

    def __init__(self, hass, storage) -> None:
        self.hass = hass
        self.storage = storage
        self._store = Store(hass, STORE_VERSION, STORE_KEY)
        self._data: dict[str, Any] = {"active_session": None, "reports": []}
        self._expiry_cancel = None
        self._last_observation: dict[str, tuple[str, str]] = {}
        self._mutation_lock = _ReentrantAsyncLock()
        self._save_lock = asyncio.Lock()
        self._last_persisted = copy.deepcopy(self._data)

    async def async_setup(self) -> None:
        loaded = await self._store.async_load()
        if isinstance(loaded, dict):
            self._data.update(loaded)
        self._prune_reports()
        self._last_persisted = copy.deepcopy(self._data)
        session = self._data.get("active_session")
        if not isinstance(session, dict):
            self._data["active_session"] = None
            session = None
        if session and session.get("status") in {"active", "paused", "starting"}:
            expires = parse_utc_timestamp(session.get("expires_at"))
            if not expires or expires <= utcnow():
                await self._expire_session()
            else:
                self._schedule_expiry()

    async def async_unload(self) -> None:
        if self._expiry_cancel:
            self._expiry_cancel()
            self._expiry_cancel = None

    @property
    def active_session(self) -> dict[str, Any] | None:
        session = self._data.get("active_session")
        if not isinstance(session, dict):
            return None
        if session.get("status") not in {"active", "paused", "starting"}:
            return None
        return session

    def should_suppress_sensor_effects(self, sensor_id: str) -> bool:
        """Return whether a real normalized sensor event belongs to shadow mode."""
        session = self.active_session
        return bool(
            session
            and session.get("status") in {"active", "paused", "starting"}
        )

    def should_suppress_credential_effects(self) -> bool:
        session = self.active_session
        return bool(
            session
            and session.get("status") in {"active", "paused", "starting"}
        )

    def blocks_live_alarm_actions(self) -> bool:
        """Return whether the current shadow session must keep the alarm inert."""
        session = self.active_session
        return bool(session and session.get("status") in {"active", "paused", "starting"})

    def end_for_emergency(self, reason: str) -> bool:
        """End the session at once so a real SOS or duress is never swallowed.

        The session stops shadowing synchronously, before the emergency runs,
        and its report is written afterwards under the mutation lock.
        """
        session = self.active_session
        if not session:
            return False
        session["status"] = "ending"
        self._append_event(session, "ended_by_emergency", {"reason": _safe_text(reason, 40)})
        create_task = getattr(self.hass, "async_create_task", None)
        if callable(create_task):
            create_task(self._finish_emergency_end())
        return True

    @_serialized_mutation
    async def _finish_emergency_end(self) -> None:
        session = self._data.get("active_session")
        if not isinstance(session, dict) or session.get("status") != "ending":
            return
        await self._complete(cancelled=True, final_status="cancelled")

    def public_state(self) -> dict[str, Any]:
        return {
            "active_session": copy.deepcopy(self._data.get("active_session")),
            "reports": copy.deepcopy(self._data.get("reports", [])),
            "readiness": self._readiness(),
            "catalog": self._catalog(),
            "limits": {
                "default_duration_minutes": DEFAULT_DURATION_MINUTES,
                "max_duration_minutes": MAX_DURATION_MINUTES,
                "report_retention_days": REPORT_RETENTION_DAYS,
                "max_reports": MAX_REPORTS,
            },
        }

    def _catalog(self) -> dict[str, Any]:
        data = self.storage.data
        managed = data.get("sensor_manager", {}).get("sensors", {})
        zones = data.get("zones", {})
        sensor_zone: dict[str, str] = {}
        zone_rows = []
        for zone_id, zone in zones.items():
            ids = [str(item) for item in zone.get("sensors", [])]
            for sensor_id in ids:
                sensor_zone[sensor_id] = str(zone_id)
            zone_rows.append({
                "id": str(zone_id),
                "name": _safe_text(zone.get("name") or zone_id),
                "sensor_ids": ids,
            })
        sensors = []
        for sensor_id, sensor in managed.items():
            sensors.append({
                "id": str(sensor_id),
                "name": _safe_text(sensor.get("sensor_name") or sensor.get("name") or sensor_id),
                "type": _safe_text(sensor.get("type") or sensor.get("sensor_type") or "unknown"),
                "enabled": sensor.get("enabled", True) is not False,
                "zone_id": sensor_zone.get(str(sensor_id)),
                "bindings": len(sensor.get("bindings") or []),
            })
        modes = []
        for mode_id, mode in data.get("modes", {}).items():
            if isinstance(mode, dict):
                modes.append({
                    "id": str(mode_id),
                    "name": _safe_text(mode.get("label") or mode.get("name") or mode_id),
                    "enabled": mode.get("enabled", True) is not False,
                    "exit_delay": int(mode.get("exit_delay") or 0),
                    "entry_delay": int(mode.get("entry_delay") or 0),
                    "trigger_delay": int(mode.get("trigger_delay") or 0),
                })
        notifications = data.get("notifications", {})
        notification_devices = []
        for device_id, device in (notifications.get("devices", {}) or {}).items():
            if not isinstance(device, dict):
                continue
            notification_devices.append({
                "id": str(device_id),
                "name": _safe_text(device.get("name") or device.get("label") or device_id),
                "enabled": device.get("enabled", True) is not False,
            })
        action_targets = []
        for target in self.storage.get_registered_action_targets():
            if not isinstance(target, dict):
                continue
            target_id = str(target.get("id") or target.get("target_id") or target.get("entity_id") or "")
            if not target_id:
                continue
            action_targets.append({
                "id": target_id,
                "name": _safe_text(target.get("name") or target.get("label") or target.get("entity_id") or target_id),
                "entity_id": _safe_text(target.get("entity_id")),
                "enabled": target.get("enabled", True) is not False,
            })
        credential_payload = self.storage.credential_identity_public_payload()
        credentials = [{
            "id": str(row.get("credential_id") or ""),
            "name": _safe_text(row.get("label") or row.get("user_name") or row.get("credential_type") or "Credential"),
            "user_name": _safe_text(row.get("user_name")),
            "type": _safe_text(row.get("credential_type") or "credential"),
            "enabled": row.get("effective_status") == "active",
        } for row in credential_payload.get("identities", []) if row.get("credential_id")]
        readers = [{
            "id": str(row.get("reader_id") or ""),
            "name": _safe_text(row.get("name") or row.get("label") or row.get("reader_id") or "Reader"),
            "type": _safe_text(row.get("reader_type") or row.get("source") or "reader"),
            "enabled": row.get("enabled", True) is not False,
        } for row in credential_payload.get("readers", []) if row.get("reader_id")]
        return {
            "zones": zone_rows,
            "sensors": sensors,
            "modes": modes,
            "notification_devices": notification_devices,
            "action_targets": action_targets,
            "credentials": credentials,
            "readers": readers,
        }

    def _readiness(self) -> dict[str, Any]:
        domain_data = self.hass.data.get(DOMAIN, {})
        alarm_entity = domain_data.get("alarm_entity")
        state = _safe_text(
            getattr(alarm_entity, "_state", None)
            or self.storage.data.get("state")
            or "disarmed"
        ).lower()
        blockers: list[dict[str, Any]] = []
        warnings: list[dict[str, Any]] = []
        if state != "disarmed":
            blockers.append({"code": "alarm_not_disarmed", "state": state})
        if alarm_entity and (
            getattr(alarm_entity, "_deadline", None)
            or getattr(alarm_entity, "_alarm_incident_id", None)
        ):
            blockers.append({"code": "alarm_transition_or_incident_active"})
        security_runtime = self.storage.data.get("security_runtime")
        if not isinstance(security_runtime, dict):
            security_runtime = {}
        if security_runtime.get("sos_active") or security_runtime.get("duress_active"):
            blockers.append({"code": "sos_incident_active"})
        if (
            domain_data.get("restore_in_progress")
            or domain_data.get("system_restore_in_progress")
            or domain_data.get("backup_restore_in_progress")
        ):
            blockers.append({"code": "system_restore_active"})
        if self.active_session:
            blockers.append({"code": "session_already_active"})
        credential_manager = domain_data.get("credential_manager")
        if credential_manager and getattr(credential_manager, "active_enrollment", None):
            warnings.append({"code": "credential_enrollment_active"})
        rf_data = self.storage.data.get("rf_bridge")
        rf_pairing = rf_data.get("pairing") if isinstance(rf_data, dict) else None
        pairing_manager = domain_data.get("pairing_manager")
        if rf_pairing or (
            pairing_manager
            and (
                getattr(pairing_manager, "active_session", None)
                or getattr(pairing_manager, "pairing_active", False)
            )
        ):
            warnings.append({"code": "rf_pairing_active"})
        return {
            "ready": not blockers,
            "alarm_state": state,
            "blockers": blockers,
            "warnings": warnings,
        }

    @_serialized_mutation
    async def create_session(self, payload: dict[str, Any]) -> dict[str, Any]:
        if self.active_session:
            raise ValueError("session_already_active")
        if payload.get("acknowledged") is not True:
            raise ValueError("safety_acknowledgement_required")
        readiness = self._readiness()
        if readiness["blockers"]:
            raise ValueError(readiness["blockers"][0]["code"])
        catalog = self._catalog()
        known = {row["id"]: row for row in catalog["sensors"]}
        phases = [
            str(item) for item in payload.get("phases")
            or ["walk_test", "delays", "credentials", "notifications", "actions", "review"]
            if str(item) in VALID_PHASES
        ]
        phases = list(dict.fromkeys(phases))
        if not phases:
            raise ValueError("no_test_phases_selected")
        selected = [str(item) for item in payload.get("sensor_ids") or [] if str(item) in known]
        if not selected:
            zone_ids = {str(item) for item in payload.get("zone_ids") or []}
            for zone in catalog["zones"]:
                if zone["id"] in zone_ids:
                    selected.extend(zone["sensor_ids"])
        selected = list(dict.fromkeys(sensor_id for sensor_id in selected if sensor_id in known))
        if "walk_test" in phases and not selected:
            raise ValueError("no_sensors_selected")
        duration = max(1, min(MAX_DURATION_MINUTES, int(payload.get("duration_minutes") or DEFAULT_DURATION_MINUTES)))
        known_credentials = {row["id"] for row in catalog["credentials"]}
        known_readers = {row["id"] for row in catalog["readers"]}
        known_notifications = {row["id"] for row in catalog["notification_devices"]}
        known_actions = {row["id"] for row in catalog["action_targets"]}
        credential_ids = [
            str(item) for item in payload.get("credential_ids") or []
            if str(item) in known_credentials
        ]
        reader_ids = [
            str(item) for item in payload.get("reader_ids") or []
            if str(item) in known_readers
        ]
        notification_ids = [
            str(item) for item in payload.get("notification_device_ids") or []
            if str(item) in known_notifications
        ]
        action_ids = [
            str(item) for item in payload.get("action_target_ids") or []
            if str(item) in known_actions
        ]
        meaningful_scope = bool(selected)
        meaningful_scope = meaningful_scope or ("delays" in phases and bool(payload.get("mode_id")))
        meaningful_scope = meaningful_scope or ("credentials" in phases and bool(credential_ids or reader_ids))
        meaningful_scope = meaningful_scope or ("notifications" in phases and bool(notification_ids))
        meaningful_scope = meaningful_scope or ("actions" in phases and bool(action_ids))
        if not meaningful_scope:
            raise ValueError("no_test_items_selected")
        now = utcnow().replace(microsecond=0)
        items = {}
        for sensor_id in selected:
            sensor = known[sensor_id]
            contact = sensor["type"].lower() in CONTACT_TYPES
            items[sensor_id] = {
                "sensor_id": sensor_id,
                "name": sensor["name"],
                "sensor_type": sensor["type"],
                "zone_id": sensor.get("zone_id"),
                "status": "waiting" if sensor["enabled"] else "unavailable",
                "requires": ["open", "closed"] if contact else ["activation"],
                "observed": [],
                "observations": [],
            }
        session = {
            "id": f"test_{uuid.uuid4().hex}",
            "name": _safe_text(payload.get("name") or f"Guided test {now.date().isoformat()}"),
            "session_type": _safe_text(payload.get("session_type") or "full_installation"),
            "status": "starting",
            "created_at": now.isoformat(),
            "started_at": None,
            "expires_at": (now + timedelta(minutes=duration)).isoformat(),
            "duration_minutes": duration,
            "mode_id": _safe_text(payload.get("mode_id")),
            "zone_ids": [str(item) for item in payload.get("zone_ids") or []],
            "credential_ids": credential_ids,
            "reader_ids": reader_ids,
            "notification_device_ids": notification_ids,
            "action_target_ids": action_ids,
            "phases": phases,
            "phase": phases[0] if phases else "walk_test",
            "items": items,
            "credential_observations": [],
            "phase_results": {},
            "events": [],
            "summary": {},
            "mode_snapshot": self._mode_snapshot(_safe_text(payload.get("mode_id"))),
        }
        self._data["active_session"] = session
        await self._save()
        self._schedule_expiry()
        return self.public_state()

    def _mode_snapshot(self, mode_id: str) -> dict[str, Any] | None:
        mode = self.storage.data.get("modes", {}).get(mode_id)
        if not isinstance(mode, dict):
            return None
        return {
            "id": mode_id,
            "name": _safe_text(mode.get("label") or mode.get("name") or mode_id),
            "exit_delay": max(0, int(mode.get("exit_delay") or 0)),
            "entry_delay": max(0, int(mode.get("entry_delay") or 0)),
            "trigger_delay": max(0, int(mode.get("trigger_delay") or 0)),
            "zone_trigger_delays": {
                _safe_text(key): max(0, int(value or 0))
                for key, value in (mode.get("zone_trigger_delays") or {}).items()
                if isinstance(value, (int, float))
            },
        }

    @_serialized_mutation
    async def async_rehearse_delays(self) -> dict[str, Any]:
        """Evaluate timing configuration without starting a live timer."""
        session = self.active_session
        if not session:
            raise ValueError("no_active_session")
        if session.get("status") != "active":
            raise ValueError("session_not_active")
        snapshot = session.get("mode_snapshot")
        if not isinstance(snapshot, dict):
            raise ValueError("mode_reference_required")
        evidence = {
            "mode_name": snapshot.get("name"),
            "exit_delay": snapshot.get("exit_delay", 0),
            "entry_delay": snapshot.get("entry_delay", 0),
            "trigger_delay": snapshot.get("trigger_delay", 0),
            "zone_trigger_delays": copy.deepcopy(snapshot.get("zone_trigger_delays") or {}),
            "live_timer_started": False,
            "alarm_state_changed": False,
        }
        self._set_machine_phase_result(
            session, "delays", "passed",
            "Timing configuration rehearsed in shadow mode.", evidence=evidence,
        )
        self._append_event(session, "delay_rehearsal_completed", {"phase": "delays", "status": "passed"})
        await self._save()
        return self.public_state()

    @_serialized_mutation
    async def async_test_notification(self, device_id: str) -> dict[str, Any]:
        """Send one selected notification through the normal delivery pipeline."""
        session = self.active_session
        if not session:
            raise ValueError("no_active_session")
        if session.get("status") != "active":
            raise ValueError("session_not_active")
        if device_id not in set(session.get("notification_device_ids") or []):
            raise ValueError("notification_target_not_selected")
        device = self.storage.data.get("notifications", {}).get("devices", {}).get(device_id)
        if not isinstance(device, dict):
            raise ValueError("notification_device_not_found")
        if device.get("enabled") is not True:
            raise ValueError("notification_device_disabled")
        if device.get("target_type") == "custom_event":
            raise ValueError("notification_test_requires_notify_device")
        from .notifications import async_send_notification

        ctx = {
            "sensor": "Guided alarm test",
            "mode": "Shadow test",
            "severity": "info",
            "test": True,
            "force_notification_test": True,
            "notification_title": "RUBISE guided test",
            "notification_message": "Notification path test. No alarm action was performed.",
        }
        try:
            result = await async_send_notification(
                self.hass, self.storage, "sensor_alert", ctx, target_device_id=device_id,
            )
        except Exception:
            _LOGGER.exception("Guided test notification submission failed")
            result = set()
        evidence = {
            "device_id": device_id,
            "device_name": _safe_text(device.get("name") or device.get("label") or device_id),
            "history_pipeline_used": True,
            "alarm_state_changed": False,
            "accepted": bool(result),
        }
        status = "passed" if result else "failed"
        self._set_machine_phase_result(
            session, "notifications", status,
            "Notification test submitted through the normal delivery pipeline." if result
            else "Notification test did not produce an accepted delivery attempt.",
            evidence=evidence,
        )
        self._append_event(session, "notification_test_completed", {
            "phase": "notifications", "status": status, "target_name": evidence["device_name"],
        })
        await self._save()
        return self.public_state()

    @_serialized_mutation
    async def async_test_action(self, target_id: str, *, confirm_risky: bool = False) -> dict[str, Any]:
        """Run one explicitly selected output target after API authorization."""
        session = self.active_session
        if not session:
            raise ValueError("no_active_session")
        if session.get("status") != "active":
            raise ValueError("session_not_active")
        if target_id not in set(session.get("action_target_ids") or []):
            raise ValueError("action_target_not_selected")
        target = next(
            (item for item in self.storage.get_registered_action_targets() if str(item.get("id")) == target_id),
            None,
        )
        if not isinstance(target, dict):
            raise ValueError("target_not_found")
        entity_id = _safe_text(target.get("entity_id"))
        action_id = _safe_text(target.get("preferred_action") or "turn_on")
        params = target.get("default_parameters") if isinstance(target.get("default_parameters"), dict) else {}
        from .device_capabilities import async_test_action_target, validate_action_target

        validation = validate_action_target(self.hass, entity_id, action_id, params)
        action = validation.get("action") if isinstance(validation.get("action"), dict) else {}
        if action.get("requires_confirmation") and not confirm_risky:
            raise ValueError("confirmation_required")
        result = await async_test_action_target(self.hass, entity_id, action_id, params)
        evidence = {
            "target_id": target_id,
            "target_name": _safe_text(target.get("name") or entity_id),
            "entity_id": entity_id,
            "action_id": action_id,
            "ok": bool(result.get("ok")),
            "focused_live_test": True,
        }
        status = "passed" if result.get("ok") else "failed"
        self._set_machine_phase_result(
            session, "actions", status,
            "Focused live output test completed." if result.get("ok") else "Focused live output test failed.",
            evidence=evidence,
        )
        self._append_event(session, "action_test_completed", {
            "phase": "actions", "status": status, "target_name": evidence["target_name"],
        })
        await self._save()
        return self.public_state()

    def _set_machine_phase_result(
        self, session: dict[str, Any], phase: str, status: str, summary: str, *, evidence: dict[str, Any],
    ) -> None:
        """Store a passed result only from observed or executed test evidence."""
        session.setdefault("phase_results", {})[phase] = {
            "status": status,
            "summary": _safe_text(summary, 300),
            "evidence": copy.deepcopy(evidence),
            "updated_at": _iso_now(),
        }

    @_serialized_mutation
    async def command(self, action: str, payload: dict[str, Any]) -> dict[str, Any]:
        session = self._data.get("active_session")
        if action == "create":
            return await self.create_session(payload)
        if not isinstance(session, dict):
            raise ValueError("no_active_session")
        if action == "start":
            readiness = self._readiness()
            readiness["blockers"] = [
                item for item in readiness["blockers"] if item.get("code") != "session_already_active"
            ]
            if readiness["blockers"]:
                raise ValueError(readiness["blockers"][0]["code"])
            session["status"] = "active"
            session["started_at"] = _iso_now()
            self._schedule_expiry()
        elif action == "pause":
            session["status"] = "paused"
        elif action == "resume":
            session["status"] = "active"
        elif action == "phase":
            phase = _safe_text(payload.get("phase"))
            if phase not in session.get("phases", []):
                raise ValueError("invalid_phase")
            session["phase"] = phase
        elif action in {"needs_review", "skip", "inaccessible", "retest_sensor"}:
            sensor_id = _safe_text(payload.get("sensor_id"))
            item = session.get("items", {}).get(sensor_id)
            if not item:
                raise ValueError("unknown_sensor")
            if action == "retest_sensor":
                item["status"] = "waiting"
                item["observed"] = []
                item["observations"] = []
                item.pop("note", None)
            else:
                item["status"] = {
                    "needs_review": "needs_review",
                    "skip": "skipped",
                    "inaccessible": "inaccessible",
                }[action]
                item["note"] = _safe_text(payload.get("note"), 300)
        elif action == "retest_failed":
            for item in session.get("items", {}).values():
                if item.get("status") != "passed":
                    item["status"] = "waiting"
                    item["observed"] = []
                    item["observations"] = []
                    item.pop("note", None)
            session["status"] = "active"
            session["phase"] = "walk_test"
        elif action in {"finish", "cancel"}:
            return await self._complete(cancelled=action == "cancel")
        else:
            raise ValueError("invalid_action")
        self._append_event(session, action, payload)
        await self._save()
        return self.public_state()

    @_serialized_mutation
    async def observe_sensor(self, payload: dict[str, Any]) -> bool:
        """Record a real normalized event and return whether live effects must stop."""
        session = self.active_session
        sensor_id = _safe_text(payload.get("sensor_id"))
        if not session:
            return False
        if session.get("status") in {"paused", "starting"}:
            return True
        source = f"{payload.get('source_type') or ''} {payload.get('source') or ''}".lower()
        if any(marker in source for marker in IGNORED_SOURCE_MARKERS):
            self._append_event(session, "observation_ignored", {"sensor_id": sensor_id, "reason": "non_physical_source"})
            await self._save()
            return True
        timestamp = _safe_text(payload.get("ts") or _iso_now())
        event = _safe_text(payload.get("event")).lower()
        state = _safe_text(payload.get("state")).lower()
        if sensor_id not in session.get("items", {}):
            self._append_event(session, "out_of_scope_sensor_observed", {
                "sensor_id": sensor_id,
                "event": event,
                "state": state,
                "reason": "not_in_test_plan",
            })
            await self._save()
            return True
        signature = (event, state)
        if self._last_observation.get(sensor_id) == signature:
            last = session["items"][sensor_id].get("observations", [])
            if last and last[-1].get("ts") == timestamp:
                return True
        self._last_observation[sensor_id] = signature
        item = session["items"][sensor_id]
        observed = set(item.get("observed", []))
        if item.get("sensor_type", "").lower() in CONTACT_TYPES:
            if event in {"open", "opened", "contact_open"} or state in ACTIVE_STATES:
                observed.add("open")
            if event in {"close", "closed", "contact_closed"} or state in INACTIVE_STATES:
                observed.add("closed")
        else:
            observed.add("activation")
        item["observed"] = sorted(observed)
        item["observations"].append({
            "ts": timestamp,
            "event": event,
            "state": state,
            "source_type": _safe_text(payload.get("source_type")),
        })
        item["observations"] = item["observations"][-20:]
        item["status"] = "passed" if set(item["requires"]).issubset(observed) else "in_progress"
        self._append_event(session, "sensor_observed", {"sensor_id": sensor_id, "event": event, "state": state})
        await self._save()
        return True

    @_serialized_mutation
    async def observe_credential(
        self,
        presentation: dict[str, Any],
        *,
        user=None,
        reader=None,
        identity=None,
        action_tag=None,
    ) -> bool:
        """Record credential recognition before any live credential action."""
        session = self.active_session
        if not session or not self.should_suppress_credential_effects():
            return False
        # Paused and recovering sessions remain inert but do not advance evidence.
        if session.get("status") in {"paused", "starting"}:
            return True
        credential_id = _safe_text((identity or {}).get("credential_id") or (identity or {}).get("id"))
        reader_id = _safe_text((reader or {}).get("reader_id") or (reader or {}).get("id"))
        selected_credentials = set(session.get("credential_ids") or [])
        selected_readers = set(session.get("reader_ids") or [])
        if (
            (selected_credentials and credential_id not in selected_credentials)
            or (selected_readers and reader_id not in selected_readers)
        ):
            self._append_event(session, "out_of_scope_credential_observed", {
                "user_name": _safe_text((user or {}).get("name")),
                "reader_name": _safe_text((reader or {}).get("name")),
            })
            await self._save()
            return True
        observation = {
            "ts": _iso_now(),
            "status": "recognized" if user or action_tag else "denied",
            "classification": (
                "action_tag" if action_tag else "known" if user and identity else "unknown"
            ),
            "tag_name": _safe_text((action_tag or {}).get("name")),
            "credential_id": credential_id,
            "user_id": _safe_text((user or {}).get("id")),
            "user_name": _safe_text((user or {}).get("name")),
            "reader_id": reader_id,
            "reader_name": _safe_text((reader or {}).get("name")),
            "credential_type": "action_tag" if action_tag else _safe_text(presentation.get("credential_type") or presentation.get("alias_kind") or "credential"),
            "uid_byte_length": max(0, min(10, int(presentation.get("uid_byte_length") or 0))),
            "masked_identifier": _safe_text(presentation.get("masked_value"), 32),
        }
        session["credential_observations"].append(observation)
        session["credential_observations"] = session["credential_observations"][-100:]
        self._append_event(session, "credential_observed", observation)
        await self._save()
        return True

    @_serialized_mutation
    async def record_phase_result(self, phase: str, payload: dict[str, Any]) -> dict[str, Any]:
        session = self.active_session
        if not session:
            raise ValueError("no_active_session")
        if phase not in session.get("phases", []):
            raise ValueError("invalid_phase")
        allowed = {
            key: payload.get(key)
            for key in ("summary", "accepted", "confirmed", "limitations")
            if key in payload
        }
        requested_status = _safe_text(payload.get("status")).lower()
        allowed["status"] = requested_status if requested_status in {
            "skipped", "inaccessible", "needs_review", "failed"
        } else "needs_review"
        allowed["updated_at"] = _iso_now()
        session["phase_results"][phase] = allowed
        self._append_event(session, "phase_result", {"phase": phase, "status": allowed.get("status")})
        await self._save()
        return self.public_state()

    def get_report(self, report_id: str) -> dict[str, Any] | None:
        """Return one report without exposing mutable internal storage."""
        report = next(
            (item for item in self._data.get("reports", []) if item.get("report_id") == report_id),
            None,
        )
        return copy.deepcopy(report) if report else None

    async def _complete(
        self,
        *,
        cancelled: bool = False,
        final_status: str | None = None,
    ) -> dict[str, Any]:
        session = self._data.get("active_session")
        if not session:
            raise ValueError("no_active_session")
        if self._expiry_cancel:
            self._expiry_cancel()
            self._expiry_cancel = None
        session["status"] = final_status or ("cancelled" if cancelled else "completed")
        session["completed_at"] = _iso_now()
        counts: dict[str, int] = {}
        for item in session.get("items", {}).values():
            status = item.get("status") or "waiting"
            if not cancelled and status in {"waiting", "in_progress"}:
                status = "needs_review"
                item["status"] = status
            counts[status] = counts.get(status, 0) + 1
        session["summary"] = counts
        report = copy.deepcopy(session)
        report["report_id"] = f"report_{uuid.uuid4().hex}"
        self._data.setdefault("reports", []).insert(0, report)
        self._data["active_session"] = None
        self._prune_reports()
        await self._save()
        return self.public_state()

    @_serialized_mutation
    async def _expire_session(self, _now=None) -> None:
        session = self._data.get("active_session")
        if not session:
            return
        session["status"] = "expired"
        await self._complete(final_status="expired")

    def _schedule_expiry(self) -> None:
        if self._expiry_cancel:
            self._expiry_cancel()
        session = self.active_session
        expires_value = (session or {}).get("expires_at")
        expires = parse_utc_timestamp(expires_value)
        delay = max(1, (expires - utcnow()).total_seconds()) if expires else 1
        self._expiry_cancel = async_call_later(self.hass, delay, self._expire_session)

    def _append_event(self, session: dict[str, Any], event_type: str, payload: dict[str, Any]) -> None:
        safe = {
            key: _safe_text(value)
            for key, value in payload.items()
            if key in {"sensor_id", "event", "state", "reason", "phase", "status", "user_name", "reader_name", "target_name"}
        }
        session.setdefault("events", []).append({"ts": _iso_now(), "type": event_type, **safe})
        session["events"] = session["events"][-500:]

    def _prune_reports(self) -> None:
        cutoff = utcnow() - timedelta(days=REPORT_RETENTION_DAYS)
        reports = []
        stored_reports = self._data.get("reports", [])
        if not isinstance(stored_reports, list):
            stored_reports = []
        for report in stored_reports[: MAX_REPORTS * 2]:
            if not isinstance(report, dict):
                continue
            completed_value = report.get("completed_at")
            completed = parse_utc_timestamp(completed_value)
            if not completed or completed >= cutoff:
                reports.append(report)
        self._data["reports"] = reports[:MAX_REPORTS]

    async def _save(self) -> None:
        async with self._save_lock:
            try:
                await self._store.async_save(self._data)
            except Exception:
                # Guided tests suppress live alarm effects. Never acknowledge a
                # state change that was not durable, and restore the last known
                # persisted state without invalidating readers of this mapping.
                restore_mapping_in_place(self._data, self._last_persisted)
                _LOGGER.exception("Unable to persist guided test session")
                raise
            self._last_persisted = copy.deepcopy(self._data)
        self._refresh_health()

    def _refresh_health(self) -> None:
        """Let Overview's guided-test item follow the session and its report."""
        domain_data = getattr(self.hass, "data", {}).get(DOMAIN, {})
        registry = domain_data.get("system_health_registry") if isinstance(domain_data, dict) else None
        refresh = getattr(registry, "schedule_dependency_refresh", None)
        if not callable(refresh):
            return
        try:
            refresh({"guided_test"})
        except Exception:  # noqa: BLE001 - health is advisory and never blocks a test
            _LOGGER.debug("Guided test health refresh failed", exc_info=True)










