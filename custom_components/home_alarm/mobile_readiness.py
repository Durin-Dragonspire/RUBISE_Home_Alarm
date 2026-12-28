"""Explicit, bounded diagnostics. Never submits an alarm command."""
from __future__ import annotations

import asyncio
import copy
import re
import logging
from datetime import datetime, timedelta, timezone

from .storage_transaction import (storage_config_transaction, create_config_transaction_task,
                                  finish_config_transaction_task)
from .mobile_protocol import MobileProtocolError
from .mobile_receipts import mobile_notification_delivery_status

_ID = re.compile(r"^[A-Za-z0-9_-]{16,100}$")
_ACTIVE = {"scheduled", "running"}
_LOGGER = logging.getLogger(__name__)


def _now():
    return datetime.now(timezone.utc)


class MobileReadiness:
    def __init__(self, protocol):
        self.protocol = protocol
        self.storage = protocol.storage
        self._tasks = set()
        self._jobs = {}
        self._closed = False
        self._sleep = asyncio.sleep

    def _rows(self):
        return self.protocol.devices.data.setdefault("readiness_checks", {})

    def _scope(self, profile, ha_user):
        device = self.protocol.devices.require_for_connection(profile, ha_user)
        if device.get("status") != "active" or not device.get("assigned_user_id"):
            raise MobileProtocolError("device_not_active")
        if self.protocol._assigned_user(device) is None:
            raise MobileProtocolError("user_unavailable")
        return {"profile_id": profile, "device_id": device["device_id"],
                "user_id": device["assigned_user_id"], "ha_user_id": ha_user,
                "generation": self.protocol.devices.server_generation,
                "security_epoch": device.get("security_epoch", 0)}

    def _require(self, run_id, profile, ha_user):
        row = self._rows().get(run_id)
        if not row or row["scope"] != self._scope(profile, ha_user):
            raise MobileProtocolError("readiness_check_unavailable")
        return row

    async def _change(self, mutate):
        async with storage_config_transaction(self.storage):
            rows = self._rows()
            before = copy.deepcopy(rows)
            committed = False
            try:
                result = mutate(rows)
                task = create_config_transaction_task(self.storage.save(emit_config_changed=False, include_history=False,
                    changed_domains={"mobile_app"}, change_source="mobile_readiness",
                    operation="mobile_readiness_check"))
                try:
                    saved = await asyncio.shield(task)
                except asyncio.CancelledError:
                    saved = await finish_config_transaction_task(task)
                    committed = saved is not False
                    raise
                if saved is False:
                    raise MobileProtocolError("readiness_persistence_unavailable")
                committed = True
                return result
            except BaseException:
                if not committed:
                    rows.clear()
                    rows.update(before)
                raise

    async def initialize(self):
        if any(row.get("status") in _ACTIVE for row in self._rows().values()):
            def interrupt(rows):
                for row in rows.values():
                    if row.get("status") in _ACTIVE:
                        row["status"] = "interrupted"
            await self._change(interrupt)

    async def start(self, profile, ha_user, run_id, *, notifications):
        if self._closed or not _ID.fullmatch(run_id):
            raise MobileProtocolError("invalid_readiness_request")
        scope = self._scope(profile, ha_user)
        def create(rows):
            if run_id in rows:
                old = self._require(run_id, profile, ha_user)
                if old["notifications"] is not notifications:
                    raise MobileProtocolError("idempotency_conflict")
                return False
            now = _now()
            for key, row in list(rows.items()):
                old_scope = row.get("scope", {})
                if row.get("status") in _ACTIVE and (
                    old_scope.get("generation") != scope["generation"] or
                    (old_scope.get("device_id") == scope["device_id"] and old_scope != scope)
                ):
                    row["status"] = "interrupted"
                if datetime.fromisoformat(row["expires_at"]) <= now:
                    if row.get("status") in _ACTIVE:
                        row["status"] = "expired"
                    if datetime.fromisoformat(row["created_at"]) < now - timedelta(days=1):
                        del rows[key]
            if any(row["scope"]["device_id"] == scope["device_id"] and row.get("status") in _ACTIVE
                   for row in rows.values()):
                raise MobileProtocolError("readiness_check_active")
            if len(rows) >= 128:
                terminal = [key for key, row in rows.items() if row.get("status") not in _ACTIVE]
                if not terminal:
                    raise MobileProtocolError("readiness_capacity_reached")
                del rows[terminal[0]]
            rows[run_id] = {"scope": scope, "status": "scheduled", "notifications": notifications,
                           "created_at": now.isoformat(), "expires_at": (now + timedelta(minutes=15)).isoformat(),
                           "foreground": {"status": "pending" if notifications else "off"},
                           "background": {"status": "pending" if notifications else "off"}}
            return True
        created = await self._change(create)
        if created:
            task = asyncio.create_task(self._run(run_id), name=f"RUBISE readiness {run_id}")
            self._tasks.add(task)
            self._jobs[run_id] = task
            def done(finished):
                self._tasks.discard(finished)
                if self._jobs.get(run_id) is finished:
                    self._jobs.pop(run_id, None)
                if not finished.cancelled() and finished.exception() is not None:
                    _LOGGER.error("RUBISE readiness persistence failed; the check remains unverified")
            task.add_done_callback(done)
        return self.status(profile, ha_user, run_id)

    async def _dispatch(self, run_id, step):
        def claim(rows):
            row = rows[run_id]
            self._require(run_id, row["scope"]["profile_id"], row["scope"]["ha_user_id"])
            if self._closed or row["status"] not in _ACTIVE or _now() >= datetime.fromisoformat(row["expires_at"]):
                raise MobileProtocolError("readiness_check_inactive")
            if row[step]["status"] != "pending":
                raise MobileProtocolError("readiness_already_dispatched")
            row["status"] = "running"
            row[step] = {"status": "dispatching", "requested_at": _now().isoformat()}
            return dict(row["scope"])
        scope = await self._change(claim)
        # The durable claim is never replayed. Lost responses remain uncertain.
        try:
            result = await self.protocol.async_test_notification({
                "schema_version": 1, "profile_id": scope["profile_id"],
                "request_id": f"readiness_{run_id}_{step}",
                "idempotency_key": f"readiness_{run_id}_{step}", "mode": "direct",
            }, scope["ha_user_id"])
            evidence = {"status": "submitted", "delivery_id": result.get("delivery_id"),
                        "requested_at": self._rows()[run_id][step]["requested_at"]}
        except asyncio.CancelledError:
            raise
        except Exception:
            evidence = {"status": "unconfirmed"}
        def record(rows):
            row = rows.get(run_id)
            if row is not None:
                row[step] = evidence
        await self._change(record)

    async def _run(self, run_id):
        try:
            if self._rows()[run_id]["notifications"]:
                await self._dispatch(run_id, "foreground")
                requested = datetime.fromisoformat(self._rows()[run_id]["foreground"].get("requested_at") or self._rows()[run_id]["created_at"])
                # Existing per-phone diagnostic rate limit is 30 seconds.
                await self._sleep(max(0, 31 - (_now() - requested).total_seconds()))
                await self._dispatch(run_id, "background")
                await self._sleep(120)
            def complete(rows):
                if rows[run_id]["status"] in _ACTIVE:
                    rows[run_id]["status"] = "completed"
            await self._change(complete)
        except asyncio.CancelledError:
            return
        except Exception:
            def interrupt(rows):
                if run_id in rows and rows[run_id]["status"] in _ACTIVE:
                    rows[run_id]["status"] = "interrupted"
            await self._change(interrupt)

    def status(self, profile, ha_user, run_id):
        row = self._require(run_id, profile, ha_user)
        result = {key: copy.deepcopy(row[key]) for key in
                  ("status", "created_at", "expires_at", "foreground", "background")}
        result.update(schema_version=1, run_id=run_id)
        if row["status"] in _ACTIVE and _now() >= datetime.fromisoformat(row["expires_at"]):
            result["status"] = "expired"
        if "location_diagnostic" in row:
            result["location_diagnostic"] = copy.deepcopy(row["location_diagnostic"])
        for step in ("foreground", "background"):
            part = result[step]
            delivery = part.get("delivery_id")
            requested = part.get("requested_at")
            if delivery and requested:
                receipt = mobile_notification_delivery_status(self.storage, self.protocol.devices,
                    profile_id=profile, ha_user_id=ha_user, delivery_id=delivery)
                part["receipt"] = receipt
                start = datetime.fromisoformat(requested)
                receipt["receipt_timeline"] = [item for item in receipt.get("receipt_timeline", [])
                    if item.get("observed_at") and start <= datetime.fromisoformat(
                        item["observed_at"].replace("Z", "+00:00")) <= start + timedelta(minutes=2)]
                delivered = any(item.get("stage") in {"app_received", "displayed"}
                                for item in receipt["receipt_timeline"])
                receipt["status"] = ("delivered" if delivered else
                                     "failed" if receipt.get("status") == "failed" else "unverified")
                if _now() > datetime.fromisoformat(requested) + timedelta(minutes=2) and receipt["status"] != "delivered":
                    part["status"] = "unconfirmed"
        return result

    async def location(self, profile, ha_user, run_id, sample_time, accuracy):
        from .phone_departure_mobile import service_for as departure_for
        self._scope(profile, ha_user)
        device = self.protocol.devices.require_for_connection(profile, ha_user)
        if not departure_for(self.protocol).location_required_rule_ids(device):
            raise MobileProtocolError("diagnostic_location_not_required")
        try:
            sample = datetime.fromisoformat(sample_time.replace("Z", "+00:00"))
            if sample.tzinfo is None or abs((_now() - sample).total_seconds()) > 60:
                raise ValueError
            if type(accuracy) is not int or not 1 <= accuracy <= 100000:
                raise ValueError
        except (ValueError, TypeError):
            raise MobileProtocolError("diagnostic_location_invalid") from None
        def record(rows):
            row = self._require(run_id, profile, ha_user)
            if _now() >= datetime.fromisoformat(row["expires_at"]):
                raise MobileProtocolError("readiness_check_inactive")
            if "location_diagnostic" in row:
                return
            row["location_diagnostic"] = {"sample_time": sample.isoformat(),
                "recorded_at": _now().isoformat(), "accuracy": accuracy, "status": "sample_checked"}
        await self._change(record)
        return self.status(profile, ha_user, run_id)

    async def cancel(self, profile, ha_user, run_id):
        def cancel(rows):
            row = self._require(run_id, profile, ha_user)
            if row["status"] in _ACTIVE:
                row["status"] = "cancelled"
        await self._change(cancel)
        task = self._jobs.get(run_id)
        if task is not None:
            task.cancel()
            await asyncio.gather(task, return_exceptions=True)
        return self.status(profile, ha_user, run_id)

    def begin_stop(self):
        self._closed = True
        for task in list(self._tasks):
            task.cancel()

    async def close(self):
        self.begin_stop()
        tasks = list(self._tasks)
        for task in tasks:
            task.cancel()
        await asyncio.gather(*tasks, return_exceptions=True)
        await self.initialize()


def service_for(protocol):
    service = getattr(protocol, "_mobile_readiness", None)
    if service is None:
        service = protocol._mobile_readiness = MobileReadiness(protocol)
    return service
