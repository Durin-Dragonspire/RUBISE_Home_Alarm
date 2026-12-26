"""Owner-scoped device setup; presentation preferences never grant authority."""

from __future__ import annotations

import asyncio
import copy
import hashlib
import json
import time
import uuid
from contextlib import AsyncExitStack

from .mobile_device_manager import MobileDeviceError, role_controls_paused
from .notification_settings_sync import (
    LANGUAGE_FIELDS,
    MAX_CHANGES_PER_REQUEST,
    change_time,
    field_versions,
    read_path,
    stamp,
    stamp_differences,
    valid_path,
    wins,
    write_path,
)
from .notification_subscriptions import DIRECT_SUBSCRIPTION_KEYS, SAFETY_SUBSCRIPTION_KEYS
from .storage_transaction import (
    create_config_transaction_task,
    finish_config_transaction_task,
    storage_config_transaction,
)


class MobileSetupError(MobileDeviceError):
    pass


RESERVED_GROUPS = frozenset({"all", "security_admin"})
# Guided setup leaves these on. A person should learn the alarm was armed,
# including by a departure or schedule they did not start themselves.
_RECOMMENDED_ON_SUBSCRIPTIONS = SAFETY_SUBSCRIPTION_KEYS | {"alarm_armed"}
OWNER_SETTINGS = frozenset({
    "language", "language_schema_version", "language_mode",
    "language_explicit", "observed_device_locale", "resolved_language",
    "notification_mode", "severity_modes", "alarm_presentation", "action_input",
    "subscriptions", "event_modes", "skip_own_actions", "push_fallback",
})
OWNER_SETTINGS_INPUT = OWNER_SETTINGS - {"language_schema_version"}
# Request receipts let a retry get its original answer; per-setting patches
# make many of them, so they are kept for a week.
RECEIPT_RETENTION_SECONDS = 7 * 86400
RECEIPTS_PER_DEVICE = 256


def revision(value) -> str:
    return hashlib.sha256(json.dumps(value, sort_keys=True, separators=(",", ":")).encode()).hexdigest()


def bounded_text(value, maximum=80):
    if (not isinstance(value, str) or not value.strip() or len(value) > maximum
            or any(ord(c) < 32 or 127 <= ord(c) <= 159 for c in value)):
        raise MobileSetupError("invalid_setup_text")
    return value.strip()


class MobileSetupService:
    def __init__(self, storage, devices, *, clock=time.time, normalize=None, readiness=None,
                 subscriptions=None):
        self.storage = storage
        self.devices = devices
        self.clock = clock
        self.normalize = normalize
        self.readiness = readiness
        # (storage, target_id) -> "What you receive" rows; see notification_subscriptions.
        self.subscriptions = subscriptions

    def _record(self, principal):
        record = self.devices.require_for_connection(principal.profile_id, principal.ha_user_id)
        personal = (principal.scope == "personal" and principal.user_id
                    and record.get("assigned_user_id") == principal.user_id
                    and record.get("usage_profile") in {"personal", "notification_only"})
        shared = (principal.scope == "shared_terminal" and not principal.user_id
                  and record.get("usage_profile") == "shared_alarm_interface"
                  and record.get("approved_usage_profile") == "shared_alarm_interface")
        if (not (personal or shared) or record.get("device_id") != principal.device_id
                or record.get("status") != "active" or role_controls_paused(record)):
            raise MobileSetupError("setup_owner_required")
        return record

    def _target(self, record, notifications):
        target_id = record.get("native_target_id")
        target = notifications.get("devices", {}).get(target_id)
        if (not isinstance(target, dict)
                or target.get("rubise_mobile_device_id") != record["device_id"]
                or target.get("lifecycle_state", "active") != "active"):
            raise MobileSetupError("setup_notification_target_unavailable")
        return target_id, target

    def _editable(self, record, target):
        settings = target.get("settings") or {}
        return {"name": record.get("admin_alias") or record.get("device_name") or record.get("name") or "",
                "enabled": target.get("enabled") is True,
                "settings": {key: copy.deepcopy(settings[key]) for key in OWNER_SETTINGS if key in settings}}

    def read(self, principal):
        record = self._record(principal)
        shared = principal.scope == "shared_terminal"
        notifications = self.storage.data.get("notifications", {})
        target_id, target = self._target(record, notifications)
        editable = self._editable(record, target)
        from .notification_i18n import get_mobile_language_options
        from .notification_targets import (
            ALARM_SIREN_MINUTES, default_action_input, default_alarm_presentation,
        )
        used = 0 if shared else self._used(notifications, principal.user_id)
        limit = 0 if shared else self._limit(notifications)
        resets_at = None if shared else self._next_quota_reset(
            notifications, principal.user_id
        )
        settings = target.get("settings") if isinstance(target.get("settings"), dict) else {}
        rows = [] if shared else self._subscriptions(target_id)
        return {"schema_version": 1, "device_id": record["device_id"],
                "user_id": principal.user_id, "security_epoch": record.get("security_epoch", 0),
                "role": record.get("usage_profile"), "configuration": editable,
                # What a triggered alarm looks like here until the owner changes it.
                "alarm_presentation_defaults": default_alarm_presentation(record.get("usage_profile")),
                # Tells the app this Home Assistant keeps alarm_presentation.siren_minutes;
                # an older one refuses the whole alarm_presentation with an unknown key.
                "siren_minutes_choices": list(ALARM_SIREN_MINUTES),
                # Likewise for alarm_presentation.vibration.
                "alarm_vibration": True,
                "action_input_default": default_action_input(record.get("usage_profile")),
                "configuration_editable": not shared,
                "language_editable": True,
                "revision": revision(editable), "languages": get_mobile_language_options(),
                "completed": bool(record.get("mobile_setup_completed_at")),
                "onboarding_required": record.get("mobile_setup_required") is True and not record.get("mobile_setup_completed_at"),
                "readiness": self._readiness(record, target_id, target),
                "groups": [] if shared else self._groups(notifications, target_id),
                "group_creation_limit": limit,
                "group_creations_used": used,
                "group_creations_remaining": max(0, limit - used),
                "group_creation_resets_at": resets_at,
                # Per-setting sync: send changes with the version last seen.
                "capabilities": {"patch_v1": True, "subscriptions_v1": True,
                                 "recommended_defaults_v1": True,
                                 # Per-type delivery modes (event_modes.<type>).
                                 "event_modes_v1": True,
                                 # "Skip my own actions" (skip_own_actions).
                                 "skip_own_actions_v1": True,
                                 # "Use push for" (push_fallback).
                                 "push_fallback_v1": True,
                                 # sos_feature_enabled below is reported.
                                 "sos_feature_state_v1": True},
                # With SOS off nothing can raise one, so missing SOS recipients
                # are not a problem for this phone. Anything unclear reads as off
                # here, matching how storage reads the setting.
                "sos_feature_enabled": self._sos_feature_enabled(),
                "recommended_defaults": self._recommendations(record, target, shared),
                "settings_seq": int(target.get("settings_seq") or 0),
                "field_versions": field_versions(target),
                # Older apps count every row here, so types they cannot show
                # are listed apart.
                "subscriptions": [row for row in rows if row["key"] not in DIRECT_SUBSCRIPTION_KEYS],
                "direct_subscriptions": [row for row in rows if row["key"] in DIRECT_SUBSCRIPTION_KEYS],
                # The household makes emergencies ring through this phone's settings.
                "override_active": settings.get("allow_volume_override") is True}

    def _sos_feature_enabled(self):
        security = self.storage.data.get("security")
        sos = security.get("sos") if isinstance(security, dict) else None
        return isinstance(sos, dict) and sos.get("enabled") is True

    def _recommendations(self, record, target, shared):
        settings = copy.deepcopy(self._editable(record, target)["settings"])
        subscriptions = dict(settings.get("subscriptions") or {})
        if not shared:
            for row in self._subscriptions(record["native_target_id"]):
                if row["key"] in DIRECT_SUBSCRIPTION_KEYS:
                    # These are on unless turned off, so the default stores nothing.
                    subscriptions.pop(row["key"], None)
                elif row.get("changeable"):
                    subscriptions[row["key"]] = row["key"] in _RECOMMENDED_ON_SUBSCRIPTIONS
                else:
                    subscriptions.pop(row["key"], None)
            settings.update(notification_mode="vibrate",
                            severity_modes={"info": "silent", "warning": "vibrate",
                                            "critical": "sound", "emergency": "sound"},
                            alarm_presentation={"style": "notification", "sound": "default",
                                                "persistent": False, "repeat_sound": False},
                            subscriptions=subscriptions)
            if record.get("platform") == "android":
                settings["severity_modes"] = {key: "vibrate" for key in ("info", "warning", "critical", "emergency")}
        return {"version": 1,
                "eligible": not shared and record.get("notification_setup_defaults_eligible") is True
                            and not record.get("mobile_setup_completed_at")
                            and not any(path not in {"language", "name"} for path in field_versions(target)),
                "configuration": {**self._editable(record, target),
                                  "enabled": True if not shared else target.get("enabled") is True,
                                  "settings": settings}}

    def _validate_subscription_changes(self, target_id, before, after):
        old = before.get("subscriptions") or {}
        new = after.get("subscriptions") or {}
        if old == new:
            return
        rows = {row["key"]: row for row in self._subscriptions(target_id)}
        for key in old.keys() | new.keys():
            if old.get(key) == new.get(key):
                continue
            row = rows.get(key, {})
            value = new.get(key)
            if ((value is False and row.get("targeted") and row.get("locked"))
                    or (value is True and not row.get("targeted") and not row.get("changeable"))):
                raise MobileSetupError("setup_subscription_policy_changed")

    def _subscriptions(self, target_id):
        rows_for = self.subscriptions
        if rows_for is None:
            from .notifications import device_subscription_rows_for as rows_for
        return rows_for(self.storage, target_id)

    def _readiness(self, record, target_id, target):
        evaluator = self.readiness
        if evaluator is None:
            role = record.get("usage_profile")
            key = record.get("action_key")
            checks = {
                "registration_active": record.get("status") == "active",
                "role_confirmed": record.get("approved_usage_profile") == role,
                "role_not_pending": (record.get("role_request") or {}).get("status") != "pending_approval",
            }
            if role == "personal":
                checks["authenticated_action_key"] = (
                    isinstance(key, dict) and bool(key.get("public_key"))
                    and key.get("authentication_required") is True
                )
            elif role == "shared_alarm_interface":
                checks["device_anchor"] = bool((record.get("device_anchor_key") or {}).get("public_key"))
            security = {"ready": role != "notification_only" and all(checks.values()),
                        "applicable": role != "notification_only", "checks": checks,
                        "reason": "status_only" if role == "notification_only" else
                            next((name for name, passed in checks.items() if not passed),
                                 "operator_authentication_required" if role == "shared_alarm_interface" else "ready")}
        else:
            security = evaluator(self.storage, target_id, copy.deepcopy(target), live=True)
        return {"registration": "ready", "protected_actions": security,
                "notifications": "disabled" if target.get("enabled") is not True else "unverified"}

    @staticmethod
    def _limit(notifications):
        limit = notifications.get("mobile_group_creation_limit", 5)
        return limit if type(limit) is int and 0 <= limit <= 100 else 5

    def _used(self, notifications, user_id):
        return len(self._active_creation_rows(notifications, user_id))

    def _active_creation_rows(self, notifications, user_id):
        cutoff = self.clock() - 86400
        rows = notifications.get("mobile_setup", {}).get("group_creations", [])
        if not isinstance(rows, list):
            return []
        return [
            row for row in rows
            if isinstance(row, dict)
            and row.get("user_id") == user_id
            and type(row.get("at")) in {int, float}
            and row["at"] > cutoff
        ]

    def _next_quota_reset(self, notifications, user_id):
        rows = self._active_creation_rows(notifications, user_id)
        return min((row["at"] + 86400 for row in rows), default=None)

    @staticmethod
    def _groups(notifications, target_id):
        metadata = notifications.get("group_metadata", {})
        labels = notifications.get("group_labels", {})
        groups = notifications.get("groups", {})
        rows = []
        all_members = groups.get("all", [])
        if isinstance(all_members, list):
            rows.append({
                "id": "all",
                "label": labels.get("all", "All devices"),
                "joined": target_id in all_members,
                "automatic": True,
                "revision": revision({"members": all_members}),
            })
        rows.extend(
            {"id": key, "label": labels.get(key, key),
             "joined": target_id in members, "automatic": False,
             "revision": revision({"members": members, "metadata": metadata.get(key, {})})}
            for key, members in groups.items()
            if key not in RESERVED_GROUPS and isinstance(members, list)
            and metadata.get(key, {}).get("self_join") is True
        )
        return rows

    def _mutation_response(self, result, principal):
        return {**copy.deepcopy(result), "setup": self.read(principal)}

    async def mutate(self, authorize, request):
        if not isinstance(request, dict) or set(request) - {
            "operation", "request_id", "expected_revision", "security_epoch", "configuration", "group_id", "label",
            "expected_device_id", "expected_user_id", "changes", "complete",
        }:
            raise MobileSetupError("invalid_setup_request")
        request_id = bounded_text(request.get("request_id"), 128)
        operation = request.get("operation")
        if operation not in {"save", "save_language", "complete_shared", "create_group", "join_group", "leave_group",
                             "patch"}:
            raise MobileSetupError("invalid_setup_operation")
        digest = revision(request)
        async with AsyncExitStack() as stack:
            await stack.enter_async_context(storage_config_transaction(self.storage))
            await stack.enter_async_context(self.storage._persistence_lock)
            if getattr(self.storage, "_system_restore_active", False):
                raise MobileSetupError("system_restore_in_progress")
            principal = authorize()
            record = self._record(principal)
            shared = principal.scope == "shared_terminal"
            if (request.get("expected_device_id", principal.device_id) != principal.device_id
                    or request.get("expected_user_id", principal.user_id) != principal.user_id):
                raise MobileSetupError("setup_session_changed")
            if type(request.get("security_epoch")) is not int or request["security_epoch"] != record.get("security_epoch", 0):
                raise MobileSetupError("setup_session_changed")
            previous = self.storage.data.get("notifications", {})
            candidate = copy.deepcopy(previous)
            target_id, target = self._target(record, candidate)
            state = candidate.setdefault("mobile_setup", {"schema_version": 1})
            if state.get("schema_version") != 1:
                raise MobileSetupError("unsupported_setup_schema")
            receipts = state.setdefault("receipts", {})
            receipt_key = json.dumps([principal.user_id, principal.device_id, request_id])
            receipt = receipts.get(receipt_key)
            if receipt:
                if receipt["digest"] != digest:
                    raise MobileSetupError("setup_request_conflict")
                return self._mutation_response(receipt["result"], principal)
            cutoff = self.clock() - RECEIPT_RETENTION_SECONDS
            for key in [key for key, row in receipts.items()
                        if isinstance(row, dict) and type(row.get("at")) in {int, float} and row["at"] < cutoff]:
                del receipts[key]
            # Receipts only answer retries, so a busy phone forgets its own
            # oldest ones instead of filling the shared store.
            receipt_prefix = json.dumps([principal.user_id, principal.device_id])[:-1] + ","
            own = sorted(
                (key for key in receipts if key.startswith(receipt_prefix)),
                key=lambda key: receipts[key].get("at", 0) if isinstance(receipts[key], dict) else 0,
            )
            for key in own[:max(0, len(own) - RECEIPTS_PER_DEVICE + 1)]:
                del receipts[key]
            if len(receipts) >= 100000:
                raise MobileSetupError("setup_receipt_capacity")
            updated_record = copy.deepcopy(record)
            target_before = copy.deepcopy(target)
            if shared and operation not in {"complete_shared", "save_language", "patch"}:
                raise MobileSetupError("setup_owner_required")
            if not shared and operation == "complete_shared":
                raise MobileSetupError("invalid_setup_operation")
            if operation == "complete_shared":
                if request.get("expected_revision") != revision(self._editable(record, target)):
                    raise MobileSetupError("setup_revision_conflict")
                updated_record["mobile_setup_completed_at"] = self.clock()
                result = {"status": "saved", "revision": request["expected_revision"]}
            elif operation in {"save", "save_language"}:
                if request.get("expected_revision") != revision(self._editable(record, target)):
                    raise MobileSetupError("setup_revision_conflict")
                configuration = request.get("configuration")
                allowed_configuration = (
                    {"settings"} if operation == "save_language"
                    else {"name", "enabled", "settings"}
                )
                if (not isinstance(configuration, dict)
                        or set(configuration) - allowed_configuration
                        or operation == "save_language" and set(configuration) != {"settings"}):
                    raise MobileSetupError("setup_protected_field")
                settings = configuration.get("settings", {})
                allowed_settings = (
                    OWNER_SETTINGS if operation == "save"
                    else OWNER_SETTINGS & {
                        "language", "language_schema_version", "language_mode",
                        "language_explicit", "observed_device_locale",
                        "resolved_language",
                    }
                )
                if not isinstance(settings, dict) or set(settings) - allowed_settings:
                    raise MobileSetupError("setup_protected_field")
                input_settings = {
                    key: value for key, value in settings.items()
                    if key in OWNER_SETTINGS_INPUT
                }
                normalizer = self.normalize
                if normalizer is None:
                    from .api import _normalize_notification_settings_patch
                    normalizer = _normalize_notification_settings_patch
                try:
                    clean = normalizer(input_settings)
                except ValueError as error:
                    raise MobileSetupError("invalid_notification_settings") from error
                clean = self._normalize_language_settings(
                    input_settings, clean, target.get("settings") or {})
                self._validate_subscription_changes(target_id, target.get("settings") or {},
                                                    {**(target.get("settings") or {}), **clean})
                if operation == "save" and "name" in configuration:
                    updated_record["device_name"] = bounded_text(configuration["name"])
                    updated_record["admin_alias"] = updated_record["device_name"]
                    target["name"] = updated_record["device_name"]
                if operation == "save" and "enabled" in configuration:
                    if type(configuration["enabled"]) is not bool:
                        raise MobileSetupError("invalid_notification_settings")
                    target["enabled"] = configuration["enabled"]
                    target["delivery_preference_configured"] = True
                target.setdefault("settings", {}).update(clean)
                stamp_differences(target_before, target, by="phone", at=self.clock())
                if operation == "save":
                    updated_record["mobile_setup_completed_at"] = self.clock()
                if operation == "save" or any(key not in LANGUAGE_FIELDS for key in clean):
                    updated_record["notification_setup_defaults_eligible"] = False
                result = {"status": "saved", "revision": revision(self._editable(updated_record, target))}
            elif operation == "patch":
                results = self._apply_patch(request, target, target_id, updated_record, shared)
                if any(row.get("outcome") == "applied" and row.get("path") not in {"name", "language"}
                       for row in results):
                    updated_record["notification_setup_defaults_eligible"] = False
                if request.get("complete", False) is True:
                    updated_record["mobile_setup_completed_at"] = self.clock()
                    updated_record["notification_setup_defaults_eligible"] = False
                elif request.get("complete", False) is not False:
                    raise MobileSetupError("invalid_setup_request")
                result = {"status": "saved", "results": results,
                          "settings_seq": int(target.get("settings_seq") or 0)}
            else:
                groups = candidate.setdefault("groups", {})
                metadata = candidate.setdefault("group_metadata", {})
                if operation == "create_group":
                    label = bounded_text(request.get("label"))
                    if self._used(candidate, principal.user_id) >= self._limit(candidate):
                        raise MobileSetupError("setup_group_limit_reached")
                    group_id = "mobile_" + uuid.uuid4().hex
                    groups[group_id] = [target_id]
                    candidate.setdefault("group_labels", {})[group_id] = label
                    metadata[group_id] = {"self_join": True, "created_by": principal.user_id,
                                          "created_by_device_id": principal.device_id,
                                          "created_by_profile_id": principal.profile_id,
                                          "created_at": self.clock(), "revision": 1}
                    ledger = state.setdefault("group_creations", [])
                    ledger[:] = [row for row in ledger if row.get("at", 0) > self.clock() - 86400]
                    ledger.append({"user_id": principal.user_id,
                                   "profile_id": principal.profile_id,
                                   "device_id": principal.device_id,
                                   "group_id": group_id,
                                   "request_id": request_id,
                                   "at": self.clock()})
                else:
                    group_id = request.get("group_id")
                    if (not isinstance(group_id, str) or group_id in RESERVED_GROUPS or group_id not in groups
                            or metadata.get(group_id, {}).get("self_join") is not True):
                        raise MobileSetupError("setup_group_unavailable")
                    expected = revision({"members": groups[group_id], "metadata": metadata.get(group_id, {})})
                    if request.get("expected_revision") != expected:
                        raise MobileSetupError("setup_revision_conflict")
                    if operation == "join_group" and target_id not in groups[group_id]:
                        groups[group_id].append(target_id)
                    elif operation == "leave_group":
                        groups[group_id] = [item for item in groups[group_id] if item != target_id]
                result = {"status": "saved", "group_id": group_id}
            receipts[receipt_key] = {"digest": digest, "result": result, "at": self.clock()}
            self.storage.data["notifications"] = candidate
            live = self.devices.data["devices"][principal.device_id]
            old_record = copy.deepcopy(live)
            live.update(updated_record)
            persisted = False
            try:
                task = create_config_transaction_task(
                    self.storage._save_system_restore_state_locked(
                        emit_config_changed=True,
                        changed_domains={"notifications", "mobile_app"},
                        change_source="mobile_setup",
                        operation_id=request_id,
                    )
                )
                try:
                    await asyncio.shield(task)
                    persisted = True
                except asyncio.CancelledError:
                    await finish_config_transaction_task(task)
                    persisted = True
                    raise
            except BaseException:
                if not persisted:
                    self.storage.data["notifications"] = previous
                    live.clear()
                    live.update(old_record)
                raise
            return self._mutation_response(result, principal)

    def _apply_patch(self, request, target, target_id, updated_record, shared):
        """Apply each change on its own; the latest edit of a setting wins."""
        changes = request.get("changes")
        if not isinstance(changes, list) or not changes or len(changes) > MAX_CHANGES_PER_REQUEST:
            raise MobileSetupError("invalid_setup_request")
        now = self.clock()
        rows = None
        results = []
        for change in changes:
            if (not isinstance(change, dict) or "path" not in change
                    or set(change) - {"path", "value", "base_version", "age_ms"}):
                raise MobileSetupError("invalid_setup_request")
            path = change["path"]
            if not valid_path(path):
                results.append({"path": str(path)[:80], "outcome": "invalid"})
                continue
            # An alarm panel only chooses its alert language.
            if shared and path != "language":
                raise MobileSetupError("setup_owner_required")
            try:
                value = self._patch_value(path, change.get("value"), target)
            except (MobileSetupError, ValueError):
                results.append({"path": path, "outcome": "invalid"})
                continue
            if path.startswith("subscriptions.") and value is not None:
                if rows is None:
                    rows = {row["key"]: row for row in self._subscriptions(target_id)}
                row = rows.get(path.partition(".")[2])
                if row is not None and value is False and row["targeted"] and row["locked"]:
                    results.append({"path": path, "outcome": "locked", "value": read_path(target, path)})
                    continue
                if (row is None or not row["changeable"]) and value is True and not (row or {}).get("targeted"):
                    results.append({"path": path, "outcome": "restricted", "value": read_path(target, path)})
                    continue
            changed_at = change_time(now, change.get("age_ms"))
            if not wins(target, path, base_version=change.get("base_version"), changed_at=changed_at):
                results.append({"path": path, "outcome": "superseded",
                                "version": field_versions(target).get(path, 0),
                                "value": read_path(target, path)})
                continue
            write_path(target, path, value)
            if path == "name":
                updated_record["device_name"] = value
                updated_record["admin_alias"] = value
            version = stamp(target, path, by="phone", at=changed_at)
            results.append({"path": path, "outcome": "applied", "version": version,
                            "value": read_path(target, path)})
        return results

    def _patch_value(self, path, value, target):
        normalizer = self.normalize
        if normalizer is None:
            from .api import _normalize_notification_settings_patch
            normalizer = _normalize_notification_settings_patch
        if path == "enabled":
            if type(value) is not bool:
                raise MobileSetupError("invalid_notification_settings")
            return value
        if path == "name":
            return bounded_text(value)
        if path == "language":
            if not isinstance(value, dict) or set(value) - (set(LANGUAGE_FIELDS) - {"language_schema_version"}):
                raise MobileSetupError("invalid_notification_settings")
            clean = normalizer(dict(value))
            return self._normalize_language_settings(value, clean, target.get("settings") or {})
        if path in {"action_input", "alarm_presentation"} and value is None:
            return None
        head, _, tail = path.partition(".")
        if head == "subscriptions":
            if value is not None and type(value) is not bool:
                raise MobileSetupError("invalid_notification_settings")
            return value
        if head == "severity_modes":
            return normalizer({"severity_modes": {tail: value}})["severity_modes"][tail]
        if head == "event_modes":
            # None returns the type to the phone's default mode.
            if value is None:
                normalizer({"event_modes": {tail: None}})
                return None
            return normalizer({"event_modes": {tail: value}})["event_modes"][tail]
        return normalizer({path: value})[path]

    @staticmethod
    def _normalize_language_settings(settings, clean, current):
        from .notification_i18n import (
            get_mobile_language_options,
            resolve_mobile_device_language,
        )

        official = {item["id"] for item in get_mobile_language_options()}
        mode = settings.get("language_mode")
        if mode is None:
            # Older apps only sent a concrete language. Preserve that behavior.
            language = clean.get("language")
            if language is None:
                return clean
            if language not in official and language != current.get("language"):
                raise MobileSetupError("invalid_notification_settings")
            clean.update({
                "language_schema_version": 2,
                "language_mode": "explicit",
                "language_explicit": language,
                "resolved_language": language,
            })
            return clean
        if mode not in {"follow_app", "explicit"}:
            raise MobileSetupError("invalid_notification_settings")
        clean["language_schema_version"] = 2
        clean["language_mode"] = mode
        if mode == "explicit":
            language = settings.get("language_explicit") or clean.get("language")
            if language not in official and language != current.get("language"):
                raise MobileSetupError("invalid_notification_settings")
            clean["language"] = language
            clean["language_explicit"] = language
            clean["resolved_language"] = language
            return clean
        observed = settings.get("observed_device_locale")
        if (not isinstance(observed, str) or not observed.strip()
                or len(observed) > 40
                or any(ord(char) < 32 for char in observed)):
            raise MobileSetupError("invalid_notification_settings")
        clean["observed_device_locale"] = observed.strip().replace("_", "-")
        resolved = settings.get("resolved_language")
        if resolved is not None:
            if resolved not in official:
                raise MobileSetupError("invalid_notification_settings")
            clean["resolved_language"] = resolved
        else:
            clean["resolved_language"] = resolve_mobile_device_language(observed)
        clean["language"] = clean["resolved_language"]
        return clean
