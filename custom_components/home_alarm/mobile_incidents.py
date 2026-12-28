"""Permission-scoped incident projections. No proximity-based correlation."""
from __future__ import annotations

import hashlib
import json
from collections import defaultdict

from .mobile_admin_access import admin_access_for
from .mobile_feeds import (
    _active_device, _bounded, _message_preview, _mobile_receipt_timeline,
    _notification_belongs_to, _timestamp,
)
from .mobile_protocol import MobileProtocolError
from .notification_history import (
    normalize_notification_history_schema, public_delivery_attempts,
    public_notification_history_record, retained_notification_history_records,
)


def _reference(row):
    extra = row.get("extra") if isinstance(row.get("extra"), dict) else {}
    return _bounded(row.get("incident_id") or row.get("alarm_incident_id") or row.get("sos_incident_id")
                    or extra.get("incident_id") or extra.get("alarm_incident_id")
                    or extra.get("sos_incident_id"), 160)


def _stable_rows(rows):
    duplicates = defaultdict(int)
    for row in rows:
        identity = {key: row[key] for key in ("id", "ts", "observed_at", "action", "result",
                    "channel", "status", "stage", "user_id") if key in row}
        digest = hashlib.sha256(json.dumps(identity, sort_keys=True, default=str).encode()).hexdigest()[:24]
        ordinal = duplicates[digest]
        duplicates[digest] += 1
        yield f"{digest}:{ordinal}", row


class MobileIncidents:
    def __init__(self, protocol):
        self.protocol = protocol
        self.storage = protocol.storage
        self._version = None
        self._index = {}

    def _records(self):
        storage = self.storage
        version = (id(storage.data), getattr(storage, "_history_dirty_seq", None),
                   getattr(storage, "_history_epoch", None))
        if version == self._version and version[1] is not None:
            return self._index
        index = defaultdict(lambda: {"trigger": None, "audit": [], "notifications": [], "sos": []})
        for row in storage.data.get("alarm_triggers", []):
            if not isinstance(row, dict) or not _timestamp(row.get("start")):
                continue
            incident = _reference(row) or "legacy_" + hashlib.sha256(
                f"{row.get('start')}\0{row.get('initial_sensor')}\0{row.get('mode')}".encode()
            ).hexdigest()[:28]
            index[incident]["trigger"] = row
        for rows in storage.data.get("user_activity_log", {}).values():
            for row in rows if isinstance(rows, list) else []:
                if isinstance(row, dict) and (incident := _reference(row)):
                    index[incident]["audit"].append(row)
        for row in storage.data.get("sos_audit_log", []):
            if isinstance(row, dict) and (incident := _reference(row)):
                index[incident]["sos"].append(row)
        history = normalize_notification_history_schema(storage.data)
        for row in retained_notification_history_records(history):
            if isinstance(row, dict) and (incident := _reference(row)):
                index[incident]["notifications"].append(row)
        self._version, self._index = version, dict(index)
        return self._index

    def read(self, profile, ha_user, connection, *, incident_id=None, household=False,
             limit=50, cursor=0):
        device = _active_device(self.protocol.devices, profile, ha_user)
        elevated = admin_access_for(self.protocol).grant(profile, device["device_id"], connection)
        if household and not elevated:
            raise MobileProtocolError("admin_required")
        aliases = {str(device.get(key)) for key in ("device_id", "ha_registration_id", "profile_id") if device.get(key)}
        user = str(device.get("assigned_user_id") or "")
        visible = {}
        for key, records in self._records().items():
            notifications = [row for row in records["notifications"]
                             if household or (_notification_belongs_to(row, aliases)
                                              and row.get("hidden_from_origin_feed") is not True)]
            # SOS and private actions cannot be discovered through counts/IDs.
            if not records["trigger"] and not notifications and not (household and records["sos"]):
                continue
            visible[key] = {**records, "notifications": notifications,
                           "sos": records["sos"] if household else [],
                           "audit": [row for row in records["audit"] if household or
                                     user in {str(row.get(k) or "") for k in
                                              ("user_id", "actor_user_id", "subject_user_id")}]}
        if incident_id is not None:
            records = visible.get(incident_id)
            if records is None:
                raise MobileProtocolError("incident_unavailable")
            summary, timeline = self._project(incident_id, records)
            return {"schema_version": 1, "incident": summary,
                    "items": timeline[cursor:cursor + limit],
                    "next_cursor": str(cursor + limit) if cursor + limit < len(timeline) else None,
                    "visibility": "household" if household else "device",
                    "admin_remaining_seconds": admin_access_for(self.protocol).view(profile, device["device_id"], connection).get("remaining_seconds", 0) if household else 0}
        summaries = [self._project(key, value, summary_only=True)[0] for key, value in visible.items()]
        summaries.sort(key=lambda row: (row["started_at"], row["id"]), reverse=True)
        return {"schema_version": 1, "items": summaries[cursor:cursor + limit],
                "next_cursor": str(cursor + limit) if cursor + limit < len(summaries) else None,
                "visibility": "household" if household else "device",
                "admin_remaining_seconds": admin_access_for(self.protocol).view(profile, device["device_id"], connection).get("remaining_seconds", 0) if household else 0}

    def _project(self, incident, records, summary_only=False):
        trigger = records["trigger"] or {}
        times = [value for value in [_timestamp(trigger.get("start")), *[
            _timestamp(row.get("ts") or row.get("created_at")) for section in ("sos", "notifications", "audit")
            for row in records[section]]] if value]
        start = min(times) if times else "1970-01-01T00:00:00.000+00:00"
        closed = _timestamp(trigger.get("closed"))
        outcome = _bounded(trigger.get("closure_reason"), 48) if closed else None
        for row in records["sos"]:
            if row.get("action") == "sos_cleared":
                closed, outcome = _timestamp(row.get("ts")), "sos_cleared"
        summary = {"id": incident, "kind": "alarm" if trigger else "sos" if records["sos"] or incident.startswith("sos_") else "incident",
                   "started_at": start, "closed_at": closed, "outcome": outcome,
                   "initial_sensor": _bounded(trigger.get("initial_sensor")),
                   "mode": _bounded(trigger.get("mode"), 80),
                   "partial": (not bool(trigger.get("incident_id")) or bool(trigger.get("events_dropped"))
                               or not records["notifications"]),
                   "notification_count": len(records["notifications"])}
        if summary_only:
            return summary, []
        events = []
        def append(key, at, kind, **fields):
            if (stamp := _timestamp(at)):
                events.append({"id": f"{incident}:{key}", "observed_at": stamp, "kind": kind, **fields})
        if trigger:
            append("start", trigger.get("start"), "trigger", sensor=summary["initial_sensor"])
        for i, row in enumerate(trigger.get("events", [])):
            append(f"activity:{i}", row.get("ts"), "activity", sensor=_bounded(row.get("sensor")),
                   context=_bounded(row.get("context"), 48))
        if closed:
            append("closed", closed, "outcome", outcome=outcome or "closed_reason_unknown")
        for section in ("audit", "sos"):
            for i, row in _stable_rows(records[section]):
                actor = next((row.get(key) for key in ("user_name", "acknowledged_by", "cleared_by")
                              if isinstance(row.get(key), str)), None)
                append(f"{section}:{i}", row.get("ts"), "action", action=_bounded(row.get("action"), 80),
                       result=_bounded(row.get("result"), 48), actor=_bounded(actor, 120),
                       command_id=_bounded(row.get("correlation_id") or row.get("command_id"), 160))
        for raw in records["notifications"]:
            row = public_notification_history_record(raw)
            nid = _bounded(row.get("id"), 160)
            previews = normalize_notification_history_schema(self.storage.data).get("store_message_preview") is True
            title, _, body = _message_preview(row) if previews else (None, None, None)
            append(f"notification:{nid}", row.get("created_at"), "notification",
                   notification_id=nid, title=title, body=body,
                   status=_bounded(row.get("status"), 48),
                   failure_message=_bounded(row.get("failure_message_safe"), 240),
                   target=_bounded(row.get("resolved_device_name")),
                   action_outcome=_bounded(row.get("action_result"), 80))
            if row.get("action_result"):
                append(f"action-result:{nid}", row.get("action_result_at"), "action",
                       action=_bounded(row.get("interaction_action_key"), 80),
                       result=_bounded(row.get("action_result"), 48))
            for i, attempt in _stable_rows(public_delivery_attempts(raw)):
                append(f"attempt:{nid}:{i}", attempt.get("observed_at"), "transport",
                       channel=attempt.get("channel"), status=attempt.get("status"))
            for i, receipt in _stable_rows(_mobile_receipt_timeline(raw)):
                append(f"receipt:{nid}:{i}", receipt["observed_at"], "receipt", stage=receipt["stage"])
        events.sort(key=lambda row: (row["observed_at"], row["id"]))
        return summary, events


def service_for(protocol):
    service = getattr(protocol, "_mobile_incidents", None)
    if service is None:
        service = protocol._mobile_incidents = MobileIncidents(protocol)
    return service
