"""Explicit, preview-first migration helpers for RUBISE mobile clients.

The helper deliberately works on the canonical notification and Smart Arm
configuration trees.  It never edits Home Assistant's mobile_app registration,
the source Companion target, RUBISE device assignment, or mobile credentials.
"""

from __future__ import annotations

import copy
import hashlib
import json
from collections import OrderedDict
from datetime import datetime, timedelta, timezone
from uuid import uuid4

from .const import DOMAIN
from .notification_device_lifecycle import (
    notification_target_is_active,
    notification_target_is_enabled,
)
from .notification_targets import TARGET_MOBILE_APP, normalize_target_type
from .notifications import (
    NOTIFICATION_LOCK_SCREEN_PRIVACY_MODES,
    NOTIFICATION_MODES,
    NOTIFICATION_OVERRIDE_PROFILES,
    NOTIFICATION_RECEIPT_POLICIES,
    SEVERITY_LEVELS,
    normalize_notification_lock_screen_privacy,
    normalize_notification_mode,
    normalize_notification_receipt_policy,
)
from .smart_arm_triggers import validate_smart_arm_config_update
from .runtime_deadline import await_started_operation


_PREVIEW_TTL = timedelta(minutes=5)
_MAX_PREVIEWS = 64
_UNKNOWN_STATES = frozenset({"", "unknown", "unavailable", "none", "null"})


class MobileMigrationError(ValueError):
    """Stable, non-sensitive migration error exposed over the mobile protocol."""

    def __init__(self, code: str) -> None:
        super().__init__(code)
        self.code = code


def _now() -> datetime:
    return datetime.now(timezone.utc)


def _required_id(value: object, field: str) -> str:
    text = str(value or "").strip()
    if not text or len(text) > 160 or any(ord(char) < 33 for char in text):
        raise MobileMigrationError(f"invalid_{field}")
    return text


def _fingerprint(value: dict) -> str:
    encoded = json.dumps(
        value,
        ensure_ascii=True,
        sort_keys=True,
        separators=(",", ":"),
    ).encode("utf-8")
    return hashlib.sha256(encoded).hexdigest()


def _safe_label(value: object, fallback: str) -> str:
    text = "".join(
        char for char in str(value or "").strip() if char >= " " and char != "\x7f"
    )
    return (text or fallback)[:80]


def _safe_notification_route(value: object) -> dict:
    """Expose route identity only; never serialize transport or action secrets."""
    source = value if isinstance(value, dict) else {}
    result: dict = {}
    for key in (
        "target_id",
        "notification_target_id",
        "device_id",
        "group_id",
    ):
        item = source.get(key)
        if isinstance(item, str) and 1 <= len(item.strip()) <= 160:
            result[key] = item.strip()
    if isinstance(source.get("enabled"), bool):
        result["enabled"] = source["enabled"]
    for key in ("devices", "groups"):
        items = source.get(key)
        if isinstance(items, list):
            result[key] = [
                item.strip()
                for item in items[:64]
                if isinstance(item, str) and 1 <= len(item.strip()) <= 160
            ]
    return result


def _allowed_notification_settings(settings: object) -> dict:
    """Project only the settings explicitly approved for migration."""
    source = settings if isinstance(settings, dict) else {}
    result: dict = {}
    language = source.get("language")
    if isinstance(language, str) and 1 <= len(language.strip()) <= 16:
        result["language"] = language.strip()
    mode = normalize_notification_mode(source.get("notification_mode"), fallback=None)
    if mode in NOTIFICATION_MODES:
        result["notification_mode"] = mode
    severity_modes = source.get("severity_modes")
    if isinstance(severity_modes, dict):
        clean_modes = {
            severity: normalized
            for severity in SEVERITY_LEVELS
            if (
                normalized := normalize_notification_mode(
                    severity_modes.get(severity), fallback=None
                )
            )
            in NOTIFICATION_MODES
        }
        if clean_modes:
            result["severity_modes"] = clean_modes
    if isinstance(source.get("allow_volume_override"), bool):
        result["allow_volume_override"] = source["allow_volume_override"]
    profile = str(source.get("override_profile") or "").strip().lower()
    if profile in NOTIFICATION_OVERRIDE_PROFILES:
        result["override_profile"] = profile
    severities = source.get("override_severities")
    if isinstance(severities, dict):
        result["override_severities"] = {
            severity: severities[severity]
            for severity in SEVERITY_LEVELS
            if isinstance(severities.get(severity), bool)
        }
    receipt = normalize_notification_receipt_policy(
        source.get("receipt_tracking"), fallback=""
    )
    if receipt in NOTIFICATION_RECEIPT_POLICIES:
        result["receipt_tracking"] = receipt
    if "lock_screen_privacy" in source:
        privacy = normalize_notification_lock_screen_privacy(
            source.get("lock_screen_privacy"),
            fallback="generic",
        )
        if privacy in NOTIFICATION_LOCK_SCREEN_PRIVACY_MODES:
            result["lock_screen_privacy"] = privacy
    return result


class MobileMigrationCoordinator:
    """Own short-lived previews and apply confirmed canonical mutations."""

    def __init__(self, hass, storage, devices, protocol) -> None:
        self.hass = hass
        self.storage = storage
        self.devices = devices
        self.protocol = protocol
        self._previews: OrderedDict[str, dict] = OrderedDict()

    def _record(self, profile_id: str, ha_user_id: str) -> dict:
        return self.devices.require_for_connection(profile_id, ha_user_id)

    def _destination_target(self, record: dict) -> str:
        target_id = self.protocol._mobile_notification_target(record)
        if not target_id:
            raise MobileMigrationError("notification_target_unavailable")
        return str(target_id)

    def _destination_tracker(self, record: dict) -> str:
        tracker = self.protocol._dedicated_mobile_tracker(
            record, self.hass.data.get(DOMAIN, {})
        )
        if not tracker:
            raise MobileMigrationError("dedicated_tracker_unavailable")
        return str(tracker)

    def _notifications(self) -> dict:
        notifications = self.storage.data.get("notifications")
        if not isinstance(notifications, dict):
            raise MobileMigrationError("notifications_unavailable")
        return notifications

    def _location_root(self) -> dict:
        root = (
            self.storage.data.get("sensor_manager", {})
            .get("recipes", {})
            .get("smart_arm_triggers", {})
        )
        if not isinstance(root, dict):
            raise MobileMigrationError("phone_departure_unavailable")
        return root

    def _profiles(self) -> list[dict]:
        location = self._location_root().get("location_aware_arming", {})
        profiles = location.get("profiles", []) if isinstance(location, dict) else []
        return [item for item in profiles if isinstance(item, dict)]

    def _assigned_user(self, record: dict) -> dict:
        user_id = str(record.get("assigned_user_id") or "")
        user = next(
            (
                item
                for item in self.storage.data.get("users", [])
                if isinstance(item, dict) and str(item.get("id") or "") == user_id
            ),
            None,
        )
        return {
            "id": user_id or None,
            "name": _safe_label((user or {}).get("name"), "Unassigned")
            if user_id
            else "Unassigned",
        }

    def _tracker_sample(self, tracker_id: str) -> dict:
        state = self.hass.states.get(tracker_id) if getattr(self.hass, "states", None) else None
        attributes = getattr(state, "attributes", {}) if state is not None else {}
        latitude = attributes.get("latitude") if isinstance(attributes, dict) else None
        longitude = attributes.get("longitude") if isinstance(attributes, dict) else None
        coordinates_valid = (
            isinstance(latitude, (int, float))
            and not isinstance(latitude, bool)
            and -90 <= float(latitude) <= 90
            and isinstance(longitude, (int, float))
            and not isinstance(longitude, bool)
            and -180 <= float(longitude) <= 180
        )
        state_text = str(getattr(state, "state", "") or "").strip().lower()
        updated = getattr(state, "last_updated", None)
        valid = bool(
            state is not None
            and state_text not in _UNKNOWN_STATES
            and coordinates_valid
            and isinstance(updated, datetime)
        )
        return {
            "valid": valid,
            "state_available": state is not None and state_text not in _UNKNOWN_STATES,
            "coordinates_available": coordinates_valid,
            "last_sample_at": updated.astimezone(timezone.utc).isoformat()
            if isinstance(updated, datetime) and updated.tzinfo is not None
            else None,
        }

    def _phone_readiness(self, profile_id: str) -> dict:
        manager = self.hass.data.get(DOMAIN, {}).get("smart_arm_triggers")
        if manager is None or not hasattr(manager, "location_readiness"):
            return {
                "available": False,
                "ready": False,
                "status": "runtime_unavailable",
                "reason": "runtime_unavailable",
                "reliability_warning_preserved": True,
            }
        payload = manager.location_readiness(profile_id=profile_id)
        profiles = payload.get("profiles", []) if isinstance(payload, dict) else []
        item = profiles[0] if profiles and isinstance(profiles[0], dict) else {}
        return {
            "available": bool(item),
            "ready": item.get("ready") is True,
            "status": str(item.get("status") or "unknown")[:64],
            "reason": str(item.get("reason") or "unknown")[:64],
            "reliability_warning_preserved": True,
        }

    def overview(self, profile_id: str, ha_user_id: str) -> dict:
        record = self._record(profile_id, ha_user_id)
        notifications = self._notifications()
        devices = notifications.get("devices", {})
        destination_target = self.protocol._mobile_notification_target(record)
        destination_tracker = self.protocol._dedicated_mobile_tracker(
            record, self.hass.data.get(DOMAIN, {})
        )
        candidates = []
        if isinstance(devices, dict):
            for target_id, target in devices.items():
                if (
                    str(target_id) == str(destination_target or "")
                    or not isinstance(target, dict)
                    or not notification_target_is_active(target)
                    or normalize_target_type(
                        target.get("target_type"),
                        device_id=str(target_id),
                        service=str(target.get("service") or ""),
                    )
                    != TARGET_MOBILE_APP
                ):
                    continue
                candidates.append(
                    {
                        "id": str(target_id),
                        "name": _safe_label(target.get("name"), str(target_id)),
                        "enabled": notification_target_is_enabled(target),
                        "available": target.get("available") is True,
                    }
                )
        assigned_user_id = record.get("assigned_user_id")
        phone_profiles = []
        for profile in self._profiles():
            if profile.get("assigned_user_id") not in {None, "", assigned_user_id}:
                continue
            entities = [str(item) for item in profile.get("entities", []) if isinstance(item, str)]
            trackers = [item for item in entities if item.startswith("device_tracker.")]
            phone_profiles.append(
                {
                    "id": str(profile.get("id") or ""),
                    "name": _safe_label(profile.get("name"), "Phone Departure"),
                    "enabled": profile.get("enabled") is not False,
                    "current_trackers": trackers,
                    "notification_target": _safe_notification_route(profile.get("notification_target")),
                    "location_readiness": self._phone_readiness(str(profile.get("id") or "")),
                }
            )
        return {
            "schema_version": 1,
            "assigned_user": self._assigned_user(record),
            "destination_notification_target": str(destination_target) if destination_target else None,
            "destination_tracker": str(destination_tracker) if destination_tracker else None,
            "destination_tracker_sample": self._tracker_sample(str(destination_tracker))
            if destination_tracker
            else {"valid": False},
            "notification_sources": sorted(candidates, key=lambda item: (item["name"], item["id"])),
            "phone_departure_profiles": phone_profiles,
            "safety": {
                "source_companion_unchanged": True,
                "no_automatic_group_membership": True,
                "explicit_confirmation_required": True,
            },
        }

    def _notification_plan(self, record: dict, source_target_id: str) -> dict:
        destination_id = self._destination_target(record)
        source_target_id = _required_id(source_target_id, "source_target_id")
        if source_target_id == destination_id:
            raise MobileMigrationError("migration_targets_must_differ")
        notifications = self._notifications()
        devices = notifications.get("devices", {})
        source = devices.get(source_target_id) if isinstance(devices, dict) else None
        destination = devices.get(destination_id) if isinstance(devices, dict) else None
        if not isinstance(source, dict) or not notification_target_is_active(source):
            raise MobileMigrationError("source_notification_target_unavailable")
        if not isinstance(destination, dict) or not notification_target_is_active(destination):
            raise MobileMigrationError("destination_notification_target_unavailable")
        if normalize_target_type(
            source.get("target_type"),
            device_id=source_target_id,
            service=str(source.get("service") or ""),
        ) != TARGET_MOBILE_APP:
            raise MobileMigrationError("source_notification_target_not_mobile")
        groups = notifications.get("groups", {})
        memberships = sorted(
            str(group_id)
            for group_id, members in (groups.items() if isinstance(groups, dict) else ())
            if (
                isinstance(members, list)
                and source_target_id in members
                and destination_id not in members
            )
        )
        templates = notifications.get("message_templates", {})
        overrides = templates.get("device_overrides", {}) if isinstance(templates, dict) else {}
        source_override = (
            copy.deepcopy(overrides.get(source_target_id))
            if isinstance(overrides, dict) and isinstance(overrides.get(source_target_id), dict)
            else None
        )
        allowed = _allowed_notification_settings(source.get("settings"))
        return {
            "source": {
                "id": source_target_id,
                "name": _safe_label(source.get("name"), source_target_id),
                "remains_enabled": notification_target_is_enabled(source),
            },
            "destination": {
                "id": destination_id,
                "name": _safe_label(destination.get("name"), destination_id),
            },
            "copied_settings": allowed,
            "group_memberships_to_add": memberships,
            "message_editor_override_event_count": len(source_override or {}),
            "has_message_editor_overrides": source_override is not None,
            "source_companion_will_be_changed": False,
            "forbidden_fields_copied": [],
            "_source_override": source_override,
        }

    def _store_preview(self, *, actor_id: str, profile_id: str, kind: str, request: dict, plan: dict) -> dict:
        now = _now()
        for key in [
            key
            for key, value in self._previews.items()
            if not isinstance(value, dict) or value.get("expires_at") <= now
        ]:
            self._previews.pop(key, None)
        operation_id = uuid4().hex
        public_plan = {key: copy.deepcopy(value) for key, value in plan.items() if not key.startswith("_")}
        self._previews[operation_id] = {
            "actor_id": actor_id,
            "profile_id": profile_id,
            "kind": kind,
            "request": copy.deepcopy(request),
            "fingerprint": _fingerprint(plan),
            "expires_at": now + _PREVIEW_TTL,
            "response": None,
        }
        while len(self._previews) > _MAX_PREVIEWS:
            self._previews.popitem(last=False)
        return {
            "schema_version": 1,
            "operation_id": operation_id,
            "expires_at": (now + _PREVIEW_TTL).isoformat(),
            "preview": public_plan,
        }

    def preview_notification(self, profile_id: str, ha_user_id: str, source_target_id: str) -> dict:
        record = self._record(profile_id, ha_user_id)
        plan = self._notification_plan(record, source_target_id)
        return self._store_preview(
            actor_id=ha_user_id,
            profile_id=profile_id,
            kind="notification",
            request={"source_target_id": source_target_id},
            plan=plan,
        )

    def _operation(self, operation_id: str, actor_id: str, profile_id: str, kind: str) -> dict:
        operation = self._previews.get(_required_id(operation_id, "operation_id"))
        if not isinstance(operation, dict) or operation.get("expires_at") <= _now():
            self._previews.pop(str(operation_id), None)
            raise MobileMigrationError("migration_preview_required")
        if (
            operation.get("actor_id") != actor_id
            or operation.get("profile_id") != profile_id
            or operation.get("kind") != kind
        ):
            raise MobileMigrationError("migration_preview_mismatch")
        return operation

    async def confirm_notification(self, profile_id: str, ha_user_id: str, operation_id: str) -> dict:
        record = self._record(profile_id, ha_user_id)
        operation = self._operation(operation_id, ha_user_id, profile_id, "notification")
        if operation.get("response") is not None:
            return copy.deepcopy(operation["response"])
        plan = self._notification_plan(record, operation["request"]["source_target_id"])
        if _fingerprint(plan) != operation.get("fingerprint"):
            raise MobileMigrationError("migration_preview_stale")
        notifications = self._notifications()
        previous_notifications = copy.deepcopy(notifications)
        destination_id = plan["destination"]["id"]
        try:
            destination = notifications["devices"][destination_id]
            destination.setdefault("settings", {}).update(
                copy.deepcopy(plan["copied_settings"])
            )
            # Remember what this phone took over, so revoking it later can
            # offer to bring the previous device back.
            destination["migrated_from_target_id"] = plan["source"]["id"]
            for members in notifications.get("groups", {}).values():
                if not isinstance(members, list):
                    continue
                if plan["source"]["id"] in members and destination_id not in members:
                    members.append(destination_id)
            templates = notifications.setdefault("message_templates", {})
            overrides = templates.setdefault("device_overrides", {})
            if plan["_source_override"] is None:
                overrides.pop(destination_id, None)
            else:
                overrides[destination_id] = copy.deepcopy(plan["_source_override"])
            await self.storage.save(
                emit_config_changed=True,
                changed_domains={"notifications"},
                change_source="mobile_migration",
                operation="mobile_notification_migration_confirmed",
            )
        except Exception:
            self.storage.data["notifications"] = previous_notifications
            raise
        response = {
            "schema_version": 1,
            "status": "applied",
            "source_target_id": plan["source"]["id"],
            "destination_target_id": destination_id,
            "copied_setting_keys": sorted(plan["copied_settings"]),
            "group_memberships_added": plan["group_memberships_to_add"],
            "message_editor_overrides_copied": plan["has_message_editor_overrides"],
            "source_companion_changed": False,
        }
        operation["response"] = copy.deepcopy(response)
        return response

    def _tracker_plan(self, record: dict, profile_id: str, current_tracker_id: str) -> dict:
        profile_id = _required_id(profile_id, "phone_departure_profile_id")
        current_tracker_id = _required_id(current_tracker_id, "current_tracker_id")
        new_tracker_id = self._destination_tracker(record)
        profile = next((item for item in self._profiles() if str(item.get("id") or "") == profile_id), None)
        if profile is None:
            raise MobileMigrationError("phone_departure_profile_unavailable")
        if profile.get("assigned_user_id") not in {None, "", record.get("assigned_user_id")}:
            raise MobileMigrationError("phone_departure_user_mismatch")
        entities = profile.get("entities", [])
        if not isinstance(entities, list) or current_tracker_id not in entities:
            raise MobileMigrationError("current_tracker_not_selected")
        if current_tracker_id == new_tracker_id:
            raise MobileMigrationError("tracker_already_selected")
        sample = self._tracker_sample(new_tracker_id)
        return {
            "phone_departure_profile": {
                "id": profile_id,
                "name": _safe_label(profile.get("name"), "Phone Departure"),
            },
            "current_tracker": current_tracker_id,
            "new_tracker": new_tracker_id,
            "assigned_user": self._assigned_user(record),
            "notification_target": _safe_notification_route(profile.get("notification_target")),
            "new_tracker_sample": sample,
            "location_readiness": self._phone_readiness(profile_id),
            "reliability_warning_preserved": True,
            "official_companion_registration_will_be_changed": False,
            "_entities": copy.deepcopy(entities),
            "_primary_entity": profile.get("primary_entity"),
        }

    def preview_tracker(self, profile_id: str, ha_user_id: str, phone_departure_profile_id: str, current_tracker_id: str) -> dict:
        record = self._record(profile_id, ha_user_id)
        plan = self._tracker_plan(record, phone_departure_profile_id, current_tracker_id)
        return self._store_preview(
            actor_id=ha_user_id,
            profile_id=profile_id,
            kind="tracker",
            request={
                "phone_departure_profile_id": phone_departure_profile_id,
                "current_tracker_id": current_tracker_id,
            },
            plan=plan,
        )

    async def confirm_tracker(self, profile_id: str, ha_user_id: str, operation_id: str) -> dict:
        record = self._record(profile_id, ha_user_id)
        operation = self._operation(operation_id, ha_user_id, profile_id, "tracker")
        if operation.get("response") is not None:
            return copy.deepcopy(operation["response"])
        request = operation["request"]
        plan = self._tracker_plan(
            record,
            request["phone_departure_profile_id"],
            request["current_tracker_id"],
        )
        if _fingerprint(plan) != operation.get("fingerprint"):
            raise MobileMigrationError("migration_preview_stale")
        if plan["new_tracker_sample"].get("valid") is not True:
            raise MobileMigrationError("new_tracker_sample_required")

        recipes = self.storage.data.setdefault("sensor_manager", {}).setdefault("recipes", {})
        old_config = copy.deepcopy(recipes.get("smart_arm_triggers", {}))
        replacement = copy.deepcopy(old_config)
        location = replacement.setdefault("location_aware_arming", {})
        profiles = location.setdefault("profiles", [])
        target = next(
            item
            for item in profiles
            if isinstance(item, dict)
            and str(item.get("id") or "") == plan["phone_departure_profile"]["id"]
        )
        target["entities"] = [
            plan["new_tracker"] if item == plan["current_tracker"] else item
            for item in target.get("entities", [])
        ]
        if target.get("primary_entity") == plan["current_tracker"]:
            target["primary_entity"] = plan["new_tracker"]
        replacement = validate_smart_arm_config_update(replacement, old_config)
        recipes["smart_arm_triggers"] = replacement
        manager = self.hass.data.get(DOMAIN, {}).get("smart_arm_triggers")
        try:
            if manager is not None:
                await await_started_operation(
                    self.hass,
                    manager.async_reload(preserve_location_episodes=False),
                    timeout=15.0,
                )
            await self.storage.save(
                emit_config_changed=True,
                changed_domains={"recipes"},
                change_source="mobile_migration",
                operation="phone_departure_tracker_migration_confirmed",
            )
        except Exception:
            recipes["smart_arm_triggers"] = old_config
            if manager is not None:
                try:
                    await await_started_operation(
                        self.hass,
                        manager.async_reload(preserve_location_episodes=True),
                        timeout=15.0,
                    )
                except Exception:
                    pass
            raise
        response = {
            "schema_version": 1,
            "status": "applied",
            "phone_departure_profile_id": plan["phone_departure_profile"]["id"],
            "previous_tracker": plan["current_tracker"],
            "new_tracker": plan["new_tracker"],
            "reliability_warning_preserved": True,
            "official_companion_changed": False,
        }
        operation["response"] = copy.deepcopy(response)
        return response
