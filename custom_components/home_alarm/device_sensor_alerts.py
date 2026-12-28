"""Device-owned sensor alert persistence, independent of panel alert rules."""

from __future__ import annotations

import asyncio
import copy
import hashlib
import json
import uuid
from functools import lru_cache
from pathlib import Path
from datetime import datetime, timedelta, timezone

from .storage_transaction import (
    create_config_transaction_task,
    finish_config_transaction_task,
    storage_config_transaction,
)


class DeviceAlertError(ValueError):
    def __init__(self, code: str):
        super().__init__(code)
        self.code = code


def _utc_now() -> str:
    return datetime.now(timezone.utc).isoformat()


# Read once at import: HA imports integrations in an executor, whereas a lazy read
# would block the event loop the first time a notice is rendered.
_NOTICE_LABELS = json.loads(Path(__file__).with_name("device_alert_labels.json").read_text(encoding="utf-8"))


def _notice_labels() -> dict:
    return _NOTICE_LABELS


def notice_text(notice: dict, language: str = "en", *, testing: bool = False) -> tuple[str, str]:
    catalogs = _notice_labels()
    labels = catalogs.get(language) or catalogs.get(language.split("-")[0]) or catalogs["en"]
    operation = labels["deviceAlertsTest"] if testing else labels[
        "deviceAlertsDelete" if notice.get("operation") == "delete" else "deviceAlertsEdit"]
    title = f"{labels['deviceAlertsRules']}: {operation}"
    details = [notice["rule_name"]]
    if not testing:
        details.extend([notice.get("actor_name") or notice["actor_id"], notice["created_at"]])
        before, after = notice.get("before") or {}, notice.get("after") or {}
        fields = {"name": "deviceAlertsName", "enabled": "deviceAlertsEnabled", "severity": "deviceAlertsSeverity",
                  "cooldown_seconds": "deviceAlertsCooldown", "schedule": "deviceAlertsSchedule",
                  "expires_at": "deviceAlertsExpires", "sensor_ids": "deviceAlertsSensors", "zone_ids": "deviceAlertsZones"}
        if after:
            for field, label in fields.items():
                if before.get(field) != after.get(field):
                    details.append(labels[label] if field != "enabled" else labels[
                        "deviceAlertsActive" if after.get(field) else "deviceAlertsDisabled"])
    return title, " · ".join(details)[:1800]


def _text(value, code: str, limit: int = 128) -> str:
    if not isinstance(value, str) or not value.strip() or len(value) > limit:
        raise DeviceAlertError(code)
    return value.strip()


class DeviceAlertStore:
    """Commit rules, retry receipts, and admin notices as a single storage write.

    Callers must authenticate the actor and normalize the rule before mutation.
    Owner identifiers are always supplied by the authenticated service boundary.
    """

    def __init__(self, storage):
        self.storage = storage
        storage._device_alert_store = self
        self._lock = asyncio.Lock()
        self._pending = False
        self._previous = None

    @property
    def data(self) -> dict:
        value = (self._previous or {}) if self._pending else self.storage.data.get("device_sensor_alerts", {})
        if not isinstance(value, dict) or value.get("schema_version", 1) != 1 or any(
            not isinstance(value.get(key, {}), dict) for key in ("rules", "receipts", "change_notices", "test_notices")
        ):
            raise DeviceAlertError("device_alert_storage_unavailable")
        return value

    def list(self, owner_device_id: str | None = None) -> list[dict]:
        return [copy.deepcopy(rule) for rule in self.data.get("rules", {}).values()
                if owner_device_id is None or rule.get("owner_device_id") == owner_device_id]

    def get(self, rule_id: str, owner_device_id: str | None = None) -> dict:
        rule = self.data.get("rules", {}).get(rule_id)
        if not isinstance(rule, dict) or (
            owner_device_id is not None and rule.get("owner_device_id") != owner_device_id
        ):
            raise DeviceAlertError("device_alert_not_found")
        return copy.deepcopy(rule)

    def replay(self, *, actor_id: str, request: dict, administrator: bool = False,
               owner_device_id: str | None = None) -> dict | None:
        request_id = _text(request.get("request_id"), "invalid_request_id")
        digest = hashlib.sha256(json.dumps(request, sort_keys=True, separators=(",", ":")).encode()).hexdigest()
        for receipt in self.data.get("receipts", {}).values():
            if receipt.get("actor_id") != actor_id or receipt.get("request_id") != request_id or receipt.get("administrator") != administrator:
                continue
            if owner_device_id is not None and receipt.get("owner_device_id") != owner_device_id:
                continue
            if receipt.get("request_digest") != digest:
                raise DeviceAlertError("device_alert_request_conflict")
            return copy.deepcopy(receipt["result"])
        return None

    async def mutate(
        self, *, owner_device_id: str, actor_id: str, request_id: str,
        operation: str, rule_id: str | None = None, expected_revision: int | None = None,
        configuration: dict | None = None, administrator: bool = False,
        request_payload: dict | None = None,
        actor_name: str | None = None,
    ) -> dict:
        owner_device_id = _text(owner_device_id, "invalid_device")
        actor_id = _text(actor_id, "invalid_actor")
        request_id = _text(request_id, "invalid_request_id")
        if operation not in {"create", "update", "delete", "test"}:
            raise DeviceAlertError("invalid_device_alert_operation")
        if administrator and operation == "create":
            raise DeviceAlertError("device_alert_owner_required")
        if operation != "create" and (
            type(expected_revision) is not int or expected_revision < 1
        ):
            raise DeviceAlertError("device_alert_revision_required")
        if operation in {"create", "update"} and not isinstance(configuration, dict):
            raise DeviceAlertError("invalid_device_alert_configuration")
        if configuration and set(configuration) & {
            "id", "owner_device_id", "revision", "created_at", "updated_at",
            "last_triggered", "last_triggered_by_source", "target", "targets",
        }:
            raise DeviceAlertError("device_alert_protected_field")
        digest = hashlib.sha256(json.dumps({
            "operation": operation, "rule_id": rule_id, "revision": expected_revision,
            "configuration": configuration, "owner": owner_device_id,
        }, sort_keys=True, separators=(",", ":")).encode()).hexdigest()
        receipt_key = json.dumps([administrator, actor_id, owner_device_id, request_id])
        async with self._lock:
            _ = self.data  # Reject unknown future schemas instead of overwriting them.
            if getattr(self.storage, "_system_restore_active", False):
                raise DeviceAlertError("system_restore_in_progress")
            previous = self.storage.data.get("device_sensor_alerts")
            candidate = copy.deepcopy(previous) if isinstance(previous, dict) else {}
            candidate.setdefault("schema_version", 1)
            rules = candidate.setdefault("rules", {})
            receipts = candidate.setdefault("receipts", {})
            receipt = receipts.get(receipt_key)
            if receipt:
                request_digest = hashlib.sha256(json.dumps(request_payload, sort_keys=True, separators=(",", ":")).encode()).hexdigest()
                if receipt["digest"] != digest or receipt.get("request_digest") != request_digest:
                    raise DeviceAlertError("device_alert_request_conflict")
                return copy.deepcopy(receipt["result"])
            old = None
            if operation != "create":
                old = rules.get(rule_id)
                if not isinstance(old, dict) or old.get("owner_device_id") != owner_device_id:
                    raise DeviceAlertError("device_alert_not_found")
                if old.get("revision") != expected_revision:
                    raise DeviceAlertError("device_alert_revision_conflict")
            elif sum(r.get("owner_device_id") == owner_device_id for r in rules.values()) >= 100:
                raise DeviceAlertError("device_alert_limit_reached")
            # Never evict retry receipts: forgetting a successful create permits
            # a delayed retransmission to create a duplicate rule.
            if len(receipts) >= 100000:
                raise DeviceAlertError("device_alert_receipt_capacity")
            now = _utc_now()
            identity = rule_id if old else uuid.uuid4().hex
            revision = old["revision"] + 1 if old else 1
            if operation == "test":
                from .notifications import sensor_alert_rule_expired
                if sensor_alert_rule_expired(old):
                    raise DeviceAlertError("device_alert_expired")
                if old.get("enabled", True) is False or (old.get("schedule") or {}).get("mode") == "disabled":
                    # A real alert could not fire, so a test must not imply it can.
                    raise DeviceAlertError("device_alert_disabled")
                recent_tests = candidate.setdefault("test_notices", {})
                current_time = datetime.now(timezone.utc)
                if any(item.get("owner_device_id") == owner_device_id and
                       (current_time - datetime.fromisoformat(item["created_at"])).total_seconds() < 30
                       for item in recent_tests.values()):
                    raise DeviceAlertError("device_alert_test_rate_limited")
                notice_id = uuid.uuid4().hex
                recent_tests[notice_id] = {
                    "id": notice_id, "owner_device_id": owner_device_id,
                    "rule_id": identity, "rule_name": old.get("name", identity),
                    "created_at": now, "delivery_state": "pending", "attempts": 0,
                    "expires_at": old.get("expires_at"),
                    "rule_revision": old["revision"],
                    "severity": old.get("severity") or "info",
                }
                result = {"id": identity, "revision": old["revision"], "test_id": notice_id, "status": "queued"}
            elif operation == "delete":
                del rules[identity]
                result = {"id": identity, "revision": revision, "deleted": True}
            else:
                updated = {
                    **copy.deepcopy(configuration), "id": identity,
                    "owner_device_id": owner_device_id, "revision": revision,
                    "created_at": old["created_at"] if old else now, "updated_at": now,
                    "last_triggered": old.get("last_triggered") if old else None,
                    "last_triggered_by_source": copy.deepcopy(old.get("last_triggered_by_source", {})) if old else {},
                }
                rules[identity] = updated
                result = copy.deepcopy(updated)
            if administrator and operation != "test":
                outbox = candidate.setdefault("change_notices", {})
                if len(outbox) >= 100000:
                    raise DeviceAlertError("device_alert_notice_capacity")
                notice_id = uuid.uuid4().hex
                outbox[notice_id] = {
                    "id": notice_id, "owner_device_id": owner_device_id,
                    "rule_id": identity, "rule_name": old.get("name", identity),
                    "actor_id": actor_id, "operation": operation, "created_at": now,
                    "actor_name": str(actor_name or actor_id)[:160],
                    "revision": revision, "before": copy.deepcopy(old),
                    "after": None if operation == "delete" else copy.deepcopy(result),
                    "delivery_state": "pending", "attempts": 0,
                }
            receipts[receipt_key] = {"digest": digest, "result": copy.deepcopy(result),
                "actor_id": actor_id, "owner_device_id": owner_device_id, "request_id": request_id,
                "administrator": administrator, "request_digest": hashlib.sha256(json.dumps(
                    request_payload, sort_keys=True, separators=(",", ":")).encode()).hexdigest()}
            candidate["revision"] = int(candidate.get("revision", 0)) + 1
            # Do not publish tentative state while awaiting persistence. The
            # storage write lock also serializes unrelated save snapshots.
            async with self.storage._persistence_lock:
                self._pending = True
                self._previous = previous
                self.storage.data["device_sensor_alerts"] = candidate
                persisted = False
                try:
                    save_task = create_config_transaction_task(
                        self.storage._save_system_restore_state_locked(
                            emit_config_changed=True,
                            changed_domains={"notifications"},
                            change_source="device_sensor_alerts",
                            operation_id=request_id,
                        )
                    )
                    try:
                        await asyncio.shield(save_task)
                        persisted = True
                    except asyncio.CancelledError:
                        # A disconnected requester must not erase the receipt for
                        # a write that reached disk while cancellation arrived.
                        await finish_config_transaction_task(save_task)
                        persisted = True
                        raise
                except BaseException:
                    if not persisted:
                        if previous is None:
                            self.storage.data.pop("device_sensor_alerts", None)
                        else:
                            self.storage.data["device_sensor_alerts"] = previous
                    raise
                finally:
                    self._pending = False
                    self._previous = None
            return copy.deepcopy(result)


class DeviceAlertService:
    """Authenticate device ownership before exposing rules or source metadata."""

    def __init__(self, protocol):
        from .mobile_secure_actions import MobileRegistrationRecoveryAuthority
        self.protocol = protocol
        self.store = DeviceAlertStore(protocol.storage)
        self.authority = MobileRegistrationRecoveryAuthority(
            protocol.devices, operation="device_sensor_alert_request")

    def _device(self, profile_id: str, ha_user_id: str, *, inbox: bool = False) -> dict:
        from .mobile_device_manager import role_controls_paused
        record = self.protocol.devices.require_for_connection(profile_id, ha_user_id)
        if record.get("status") != "active":
            raise DeviceAlertError("device_alert_approval_required")
        if not inbox and (record.get("usage_profile") not in {"personal", "notification_only"} or role_controls_paused(record)):
            raise DeviceAlertError("device_alert_role_unavailable")
        return record

    def challenge(self, profile_id: str, ha_user_id: str, request: dict) -> dict:
        self._validate_request(request)
        record = self._device(profile_id, ha_user_id, inbox=request.get("operation") == "inbox")
        return self.authority.issue(record=record, ha_user_id=ha_user_id,
            server_generation=self.protocol.devices.server_generation, candidate=request)

    @staticmethod
    def _validate_request(request: dict) -> None:
        if not isinstance(request, dict) or set(request) - {
            "operation", "request_id", "rule_id", "expected_revision", "configuration", "limit", "cursor"
        }:
            raise DeviceAlertError("invalid_device_alert_request")
        if request.get("operation") not in {"list", "inbox", "create", "update", "delete", "test"}:
            raise DeviceAlertError("invalid_device_alert_operation")
        operation = request["operation"]
        fields = {
            "list": {"operation"}, "inbox": {"operation", "limit", "cursor"},
            "create": {"operation", "request_id", "configuration"},
            "update": {"operation", "request_id", "rule_id", "expected_revision", "configuration"},
            "delete": {"operation", "request_id", "rule_id", "expected_revision"},
            "test": {"operation", "request_id", "rule_id", "expected_revision"},
        }[operation]
        if set(request) - fields or (operation not in {"list", "inbox"} and set(request) != fields):
            raise DeviceAlertError("invalid_device_alert_request")
        if operation not in {"list", "inbox"}:
            _text(request.get("request_id"), "invalid_request_id")
        if operation in {"update", "delete", "test"}:
            _text(request.get("rule_id"), "invalid_device_alert_rule")
        if len(json.dumps(request)) > 16384:
            raise DeviceAlertError("device_alert_request_too_large")

    def sources(self) -> dict:
        data = self.protocol.storage.data
        sensors = data.get("sensor_manager", {}).get("sensors", {})
        zones = data.get("zones", {})
        return {
            "sensors": [{"id": key, "name": str(value.get("sensor_name") or value.get("name") or key)[:160]}
                        for key, value in sensors.items() if isinstance(value, dict)],
            "zones": [{"id": key, "name": str(value.get("name") or key)[:160]}
                      for key, value in zones.items() if isinstance(value, dict)],
        }

    def normalize(self, value: dict, *, existing: dict | None = None) -> dict:
        from .notifications import normalize_sensor_alert_expiry, normalize_sensor_alert_schedule, sensor_alert_rule_expired, sensor_alert_local_expiry
        allowed = {"name", "enabled", "source_type", "sensor_ids", "zone_ids", "severity",
                   "cooldown_seconds", "schedule", "expires_at", "expires_at_local"}
        if not isinstance(value, dict) or set(value) - allowed:
            raise DeviceAlertError("invalid_device_alert_configuration")
        schedule = value.get("schedule", {})
        if not isinstance(schedule, dict) or not isinstance(schedule.get("windows", []), list) or len(schedule.get("windows", [])) > 32:
            raise DeviceAlertError("invalid_schedule_window")
        source = value.get("source_type", "sensor")
        if source not in {"sensor", "zone"}:
            raise DeviceAlertError("invalid_device_alert_source")
        field = "sensor_ids" if source == "sensor" else "zone_ids"
        other = "zone_ids" if source == "sensor" else "sensor_ids"
        selected = value.get(field)
        if not isinstance(selected, list) or not 1 <= len(selected) <= 100 or any(
            not isinstance(item, str) for item in selected
        ) or value.get(other):
            raise DeviceAlertError("invalid_device_alert_sources")
        known = {item["id"] for item in self.sources()["sensors" if source == "sensor" else "zones"]}
        retaining_disabled_sources = (value.get("enabled") is False and existing is not None
            and source == existing.get("source_type") and selected == existing.get(field))
        if set(selected) - known and not retaining_disabled_sources:
            raise DeviceAlertError("device_alert_source_unavailable")
        cooldown = value.get("cooldown_seconds", 300)
        if type(cooldown) is not int or not 0 <= cooldown <= 86400:
            raise DeviceAlertError("invalid_cooldown")
        enabled = value.get("enabled", True)
        if type(enabled) is not bool:
            raise DeviceAlertError("invalid_device_alert_enabled")
        severity = value.get("severity", "info")
        if severity not in {"info", "warning", "critical"}:
            raise DeviceAlertError("invalid_severity")
        try:
            result = {
                "name": _text(value.get("name"), "device_alert_name_required", 160),
                "enabled": enabled, "source": "managed_sensor", "source_type": source,
                field: list(dict.fromkeys(selected)), "severity": severity,
                "cooldown_seconds": cooldown,
                "schedule": normalize_sensor_alert_schedule(value.get("schedule"), strict=True),
                "expires_at": (sensor_alert_local_expiry(value["expires_at_local"], self.protocol.hass.config.time_zone)
                    if "expires_at_local" in value else normalize_sensor_alert_expiry(value.get("expires_at"))),
                "fire_ha_event": False,
            }
        except ValueError as error:
            raise DeviceAlertError(str(error)) from error
        if enabled and sensor_alert_rule_expired(result):
            raise DeviceAlertError("device_alert_expiry_must_be_future")
        return result

    async def execute(self, profile_id: str, ha_user_id: str, request: dict, authorization: dict) -> dict:
        self._validate_request(request)
        record = self._device(profile_id, ha_user_id, inbox=request.get("operation") == "inbox")
        reason = self.authority.verify(record=record, ha_user_id=ha_user_id,
            server_generation=self.protocol.devices.server_generation,
            candidate=request, authorization=authorization)
        if reason:
            raise DeviceAlertError(reason)
        owner = record["device_id"]
        if request["operation"] == "inbox":
            from .mobile_feeds import mobile_notification_feed
            limit, cursor = request.get("limit", 50), request.get("cursor", 0)
            if type(limit) is not int or not 1 <= limit <= 100 or type(cursor) is not int or cursor < 0:
                raise DeviceAlertError("invalid_device_alert_request")
            return mobile_notification_feed(self.protocol.storage, self.protocol.devices,
                profile_id, ha_user_id, limit=limit, cursor=cursor, include_device_notices=True)
        if request["operation"] == "list":
            return self.catalog(record)
        replay = self.store.replay(actor_id=owner, owner_device_id=owner, request=request)
        if replay is not None:
            return {"schema_version": 1, "result": replay}
        epoch = record.get("security_epoch")
        async with storage_config_transaction(self.protocol.storage):
            fresh = self._device(profile_id, ha_user_id)
            if fresh.get("device_id") != owner or fresh.get("security_epoch") != epoch:
                raise DeviceAlertError("device_alert_session_changed")
            configuration = request.get("configuration")
            if request["operation"] in {"create", "update"}:
                existing = self.store.get(request.get("rule_id"), owner) if request["operation"] == "update" else None
                configuration = self.normalize(configuration, existing=existing)
            result = await self.store.mutate(owner_device_id=owner, actor_id=owner,
                request_id=request.get("request_id"), operation=request["operation"],
                rule_id=request.get("rule_id"), expected_revision=request.get("expected_revision"),
                configuration=configuration, request_payload=request)
        return {"schema_version": 1, "result": result}

    async def deliver_pending(self) -> None:
        from .notifications import async_send_notification, sensor_alert_rule_expired
        for pool in ("change_notices", "test_notices"):
            notices = list(self.store.data.get(pool, {}).values())
            attempts = 0
            for notice in [item for item in notices if item.get("delivery_state") == "pending"]:
                record = self.protocol.devices.data.get("devices", {}).get(notice["owner_device_id"])
                if not record or record.get("status") != "active":
                    continue
                target = self.protocol._mobile_notification_target(record)
                if not target:
                    continue
                next_attempt = notice.get("next_attempt_at")
                if next_attempt and datetime.fromisoformat(next_attempt) > datetime.now(timezone.utc):
                    continue
                if attempts >= 5:
                    break
                attempts += 1
                stable_id = f"device_alert_notice_{notice['id']}"
                accepted = any(item.get("id") == stable_id and item.get("status") == "accepted"
                    and item.get("resolved_device_id") == target for item in
                    self.protocol.storage.data.get("notifications", {}).get("history", {}).get("records", []))
                if accepted:
                    await self._delivery_state(pool, notice["id"], "accepted")
                    continue
                testing = pool == "test_notices"
                if testing and (sensor_alert_rule_expired(notice) or
                    (datetime.now(timezone.utc) - datetime.fromisoformat(notice["created_at"])).total_seconds() >= 300):
                    await self._delivery_state(pool, notice["id"], "expired")
                    continue
                reports = {}
                language = self.protocol.storage.data.get("notifications", {}).get("devices", {}).get(target, {}).get("settings", {}).get("language", "en")
                title, message = notice_text(notice, language, testing=testing)
                targets = await async_send_notification(self.protocol.hass, self.protocol.storage,
                    "sensor_alert", {"rule_name": notice["rule_name"], "sensor": notice["rule_name"],
                        "severity": (notice.get("severity") or "info") if testing else "warning", "test": testing,
                        "force_notification_test": testing, "mode": "Test" if testing else "",
                        "source": "device_alert_test" if testing else "device_alert_admin_change",
                        "notification_title": title, "notification_message": message},
                    target_device_id=target, _include_mirrors=False, delivery_reports=reports,
                    _stable_delivery_id=stable_id,
                    _dispatch_guard=lambda: self._notice_dispatch_allowed(notice, testing, target))
                if target in targets and reports.get(target, {}).get("accepted") is True:
                    await self._delivery_state(pool, notice["id"], "accepted")
                else:
                    await self._delivery_state(pool, notice["id"], "pending")

    def _notice_dispatch_allowed(self, notice: dict, testing: bool, target: str) -> bool:
        from .notifications import sensor_alert_rule_expired
        from .mobile_device_manager import role_controls_paused
        record = self.protocol.devices.data.get("devices", {}).get(notice["owner_device_id"])
        if not record or record.get("status") != "active" or self.protocol._mobile_notification_target(record) != target:
            return False
        if not testing:
            return True
        rule = self.store.data.get("rules", {}).get(notice.get("rule_id"))
        if not rule or sensor_alert_rule_expired(rule) or rule.get("revision") != notice.get("rule_revision", rule.get("revision")):
            return False
        if rule.get("enabled", True) is False or (rule.get("schedule") or {}).get("mode") == "disabled":
            return False
        return (record.get("usage_profile") in {"personal", "notification_only"} and not role_controls_paused(record)
            and not sensor_alert_rule_expired(notice) and
            (datetime.now(timezone.utc) - datetime.fromisoformat(notice["created_at"])).total_seconds() < 300)

    async def _delivery_state(self, pool: str, notice_id: str, state: str) -> None:
        async with storage_config_transaction(self.protocol.storage):
            await self._delivery_state_locked(pool, notice_id, state)

    async def _delivery_state_locked(self, pool: str, notice_id: str, state: str) -> None:
        async with self.store._lock:
            async with self.protocol.storage._persistence_lock:
                notice = self.store.data.get(pool, {}).get(notice_id)
                if notice is None:
                    return
                previous = copy.deepcopy(notice)
                notice["delivery_state"] = state
                notice["attempts"] = int(notice.get("attempts", 0)) + 1
                notice["next_attempt_at"] = (datetime.now(timezone.utc) + timedelta(
                    seconds=min(3600, 30 * (2 ** min(notice["attempts"], 7))))).isoformat() if state == "pending" else None
                try:
                    # A delivery-state change never touches history.
                    await self.protocol.storage._save_system_restore_state_locked(include_history=False)
                except BaseException:
                    notice.clear()
                    notice.update(previous)
                    raise

    async def run_delivery(self) -> None:
        import logging
        while True:
            try:
                await self.deliver_pending()
            except asyncio.CancelledError:
                raise
            except Exception:
                logging.getLogger(__name__).warning("Device alert notice delivery deferred")
            await asyncio.sleep(30)

    def catalog(self, record: dict) -> dict:
        from .notifications import sensor_alert_rule_expired
        from .mobile_device_manager import role_controls_paused
        rules = self.store.list(record["device_id"])
        target = self.protocol._mobile_notification_target(record)
        sources = self.sources()
        for rule in rules:
            known = {item["id"] for item in sources["zones" if rule["source_type"] == "zone" else "sensors"]}
            selected = rule.get("zone_ids" if rule["source_type"] == "zone" else "sensor_ids", [])
            rule["state"] = (
                "expired" if sensor_alert_rule_expired(rule) else
                "disabled" if not rule.get("enabled") or rule.get("schedule", {}).get("mode") == "disabled" else
                "needs_attention" if not target or set(selected) - known or role_controls_paused(record) or
                    record.get("status") != "active" or record.get("usage_profile") not in {"personal", "notification_only"} else "active"
            )
        return {"schema_version": 1, "rules": rules, "sources": sources,
                "timezone": self.protocol.hass.config.time_zone,
                "notification_ready": bool(target), "revision": self.store.data.get("revision", 0)}


def service_for(protocol) -> DeviceAlertService:
    service = getattr(protocol, "_device_alert_service", None)
    if service is None:
        service = DeviceAlertService(protocol)
        protocol._device_alert_service = service
    return service
