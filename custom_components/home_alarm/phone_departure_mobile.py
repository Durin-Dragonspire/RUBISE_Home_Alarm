"""Phone Departure Arming for the RUBISE mobile app.

A device can view every departure rule, but without elevation it can only
create and edit rules it owns that watch its own RUBISE tracker. Admin
elevation is a short-lived, server-side grant bound to the live connection; it
never creates a second login or session, so the app registration is untouched.

Rule writes go through the same normalization, validation and runtime reload
as the config panel. Wi-Fi evidence is only evidence: the Smart Arm manager
decides whether to arm, through the household guard and the alarm pipeline.
"""

from __future__ import annotations

import asyncio
import copy
import hashlib
import json
import re
import time
import uuid
from datetime import datetime, timezone

from .const import DOMAIN
from .storage_transaction import (storage_config_transaction, capture_config_containers,
                                  create_config_transaction_task, finish_config_transaction_task)

from .mobile_admin_access import ELEVATION_TTL_SECONDS, admin_access_for  # noqa: F401 - re-exported
MAX_REQUEST_BYTES = 64 * 1024
RECEIPT_RETENTION_SECONDS = 7 * 86400
MAX_MUTATION_RECEIPTS = 100000
REPORTING_MODES = ("off", "zone_only", "interval")
BACKGROUND_EXECUTIONS = ("continuous", "system_managed")
_BSSID = re.compile(r"^[0-9a-f]{2}(:[0-9a-f]{2}){5}$")
# Fields a device may set on its own rule. Ownership, entities, revision and
# runtime are always server-controlled.
OWNED_RULE_FIELDS = frozenset({
    "name", "enabled", "target_action", "behavior", "quick_arm_authentication",
    "no_pin_acknowledged", "confirmation_route", "confirmation_targets",
    "blocked_result_route", "fallback_targets", "grace_minutes",
    "grace_radius_enabled", "grace_radius_distance", "grace_radius_unit",
    "manual_disarm_suppression", "require_recent_update", "recent_update_hours",
    "location_reliability", "activity_history", "conditions",
    "safety_acknowledged", "notifications", "household_guard_exempt",
    "household_guard_exempt_acknowledged", "wifi_arming",
    "require_confirmed_location",
})
# Elevated edits may also set the watched entities and routing, like the panel.
ELEVATED_RULE_FIELDS = OWNED_RULE_FIELDS | frozenset({
    "trigger_policy", "primary_entity", "entities", "notification_target",
    "quick_arm_device_id", "assigned_user_id",
})
OPERATIONS = {
    "create": {"operation", "request_id", "rule"},
    "update": {"operation", "request_id", "rule_id", "expected_revision", "rule"},
    "delete": {"operation", "request_id", "rule_id", "expected_revision"},
    "household_guard": {"operation", "request_id", "household_guard"},
    "feature": {"operation", "request_id", "enabled"},
    "location_reporting": {"operation", "request_id", "location_reporting", "expected_reporting_revision"},
    "departure_grace": {"operation", "request_id", "departure_grace_meters"},
    "wifi": {"operation", "request_id", "rule_id", "kind", "left_at", "grace_seconds"},
}


class PhoneDepartureError(ValueError):
    def __init__(self, code: str):
        super().__init__(code)
        self.code = code


def default_location_reporting() -> dict:
    return {
        "mode": "off",
        "background_execution": "continuous",
        "interval_minutes": 5,
        "wifi_burst": {"enabled": True, "duration_minutes": 10, "interval_minutes": 1},
        "home_wifi_networks": [],
        "block_arm_on_home_wifi": True,
    }


def _bounded_int(value, fallback: int, minimum: int, maximum: int, *, strict: bool, code: str) -> int:
    if type(value) is int and minimum <= value <= maximum:
        return value
    if strict and value is not None:
        raise PhoneDepartureError(code)
    return fallback


def normalize_location_reporting(raw, *, strict: bool = False) -> dict:
    """Per-device reporting settings. ``strict`` rejects instead of repairing."""
    defaults = default_location_reporting()
    if not isinstance(raw, dict):
        if strict:
            raise PhoneDepartureError("invalid_location_reporting")
        return defaults
    mode = raw.get("mode", defaults["mode"])
    if mode not in REPORTING_MODES:
        if strict:
            raise PhoneDepartureError("invalid_location_reporting_mode")
        mode = defaults["mode"]
    execution = raw.get("background_execution", "continuous")
    if execution not in BACKGROUND_EXECUTIONS:
        raise PhoneDepartureError("invalid_background_execution")
    interval = _bounded_int(
        raw.get("interval_minutes"), 15 if execution == "system_managed" else 5,
        15 if execution == "system_managed" and mode == "interval" else 1, 60,
        strict=strict or execution == "system_managed" and mode == "interval", code="invalid_location_interval",
    )
    burst_raw = raw.get("wifi_burst", {})
    if not isinstance(burst_raw, dict):
        if strict:
            raise PhoneDepartureError("invalid_wifi_burst")
        burst_raw = {}
    enabled = burst_raw.get("enabled", True)
    if type(enabled) is not bool:
        if strict:
            raise PhoneDepartureError("invalid_wifi_burst")
        enabled = True
    networks: list[dict] = []
    seen: set[tuple[str, str]] = set()
    raw_networks = raw.get("home_wifi_networks", [])
    if not isinstance(raw_networks, list):
        if strict:
            raise PhoneDepartureError("invalid_home_wifi_networks")
        raw_networks = []
    for item in raw_networks:
        ssid = item.get("ssid") if isinstance(item, dict) else None
        bssid = (item.get("bssid") or "") if isinstance(item, dict) else ""
        valid = (
            isinstance(ssid, str)
            and 1 <= len(ssid.encode("utf-8")) <= 32
            and isinstance(bssid, str)
            and (not bssid or _BSSID.match(bssid.lower()))
        )
        if not valid:
            if strict:
                raise PhoneDepartureError("invalid_home_wifi_network")
            continue
        key = (ssid, bssid.lower())
        if key in seen:
            continue
        seen.add(key)
        networks.append({"ssid": ssid, **({"bssid": bssid.lower()} if bssid else {})})
    block_on_home_wifi = raw.get("block_arm_on_home_wifi", True)
    if type(block_on_home_wifi) is not bool:
        if strict:
            raise PhoneDepartureError("invalid_home_wifi_guard")
        block_on_home_wifi = True
    return {
        "mode": mode,
        "background_execution": execution,
        "interval_minutes": interval,
        "wifi_burst": {
            "enabled": enabled,
            "duration_minutes": _bounded_int(
                burst_raw.get("duration_minutes"), 10, 1, 60, strict=strict, code="invalid_wifi_burst",
            ),
            "interval_minutes": _bounded_int(
                burst_raw.get("interval_minutes"), 1, 1, 5, strict=strict, code="invalid_wifi_burst",
            ),
        },
        "home_wifi_networks": networks,
        "block_arm_on_home_wifi": block_on_home_wifi,
    }


def stored_departure_grace(record) -> int:
    """This phone's extra range before a reading counts as away. Absent is 0."""
    from .smart_arm_triggers import LOCATION_DEPARTURE_GRACE_MAX_METERS

    value = record.get("departure_grace_meters") if isinstance(record, dict) else None
    return value if type(value) is int and 0 <= value <= LOCATION_DEPARTURE_GRACE_MAX_METERS else 0


def _utc_now() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="seconds")


class PhoneDepartureService:
    """Mobile entry point for Phone Departure Arming."""

    def __init__(self, protocol, *, clock=time.monotonic, wall_clock=time.time):
        from .mobile_secure_actions import MobileRegistrationRecoveryAuthority

        self.protocol = protocol
        self.hass = protocol.hass
        self.storage = protocol.storage
        self.authority = MobileRegistrationRecoveryAuthority(
            protocol.devices, operation="phone_departure_request"
        )
        self._clock = clock
        self._wall_clock = wall_clock
        self._uncertain_creates: set[str] = set()
        self.access = admin_access_for(protocol, clock=clock, error=PhoneDepartureError)

    # --- identity -----------------------------------------------------------

    def _device(self, profile_id: str, ha_user_id: str) -> dict:
        from .mobile_device_manager import role_controls_paused

        record = self.protocol.devices.require_for_connection(profile_id, ha_user_id)
        if record.get("status") != "active":
            raise PhoneDepartureError("phone_departure_approval_required")
        if record.get("usage_profile") != "personal" or role_controls_paused(record):
            raise PhoneDepartureError("phone_departure_role_unavailable")
        return record

    def _smart_arm(self):
        manager = self.hass.data.get(DOMAIN, {}).get("smart_arm_triggers")
        if manager is None:
            raise PhoneDepartureError("phone_departure_unavailable")
        return manager

    def own_tracker(self, record: dict) -> str | None:
        return self.protocol._dedicated_mobile_tracker(record, self.hass.data.get(DOMAIN, {}))

    def device_reporting(self, device_id: str) -> dict:
        record = self.protocol.devices.data.get("devices", {}).get(device_id)
        stored = record.get("location_reporting") if isinstance(record, dict) else None
        return normalize_location_reporting(stored)

    def location_required_rule_ids(self, record: dict) -> list[str]:
        smart_arm = self.storage.data.get("sensor_manager", {}).get("recipes", {}).get("smart_arm_triggers", {})
        root = smart_arm.get("location_aware_arming", {})
        tracker = self.own_tracker(record)
        if not tracker or smart_arm.get("enabled") is False or root.get("enabled") is not True:
            return []
        result = []
        for rule in root.get("profiles", []):
            if not isinstance(rule, dict) or rule.get("enabled") is False:
                continue
            entities = rule.get("entities") or []
            if rule.get("trigger_policy", "specific_person") == "specific_person":
                entities = [rule.get("primary_entity") or (entities[0] if entities else "")]
            if tracker in entities and isinstance(rule.get("id"), str):
                result.append(rule["id"])
        return result

    def location_precision_rule_ids(self, record: dict) -> list[str]:
        """Enabled rules that use this phone's location. Wi-Fi-only rules do not."""
        smart_arm = self.storage.data.get("sensor_manager", {}).get("recipes", {}).get("smart_arm_triggers", {})
        root = smart_arm.get("location_aware_arming", {})
        tracker = self.own_tracker(record)
        if not tracker or smart_arm.get("enabled") is False or root.get("enabled") is not True:
            return []
        manager = self.hass.data.get(DOMAIN, {}).get("smart_arm_triggers")
        result = []
        for rule in root.get("profiles", []):
            if not isinstance(rule, dict) or rule.get("enabled") is False or not isinstance(rule.get("id"), str):
                continue
            wifi = rule.get("wifi_arming") if isinstance(rule.get("wifi_arming"), dict) else {}
            if wifi.get("enabled") and wifi.get("mode") == "wifi_only":
                continue
            entities = rule.get("entities") or []
            if rule.get("trigger_policy", "specific_person") == "specific_person":
                entities = [rule.get("primary_entity") or (entities[0] if entities else "")]
            members = set(entities)
            if manager is not None:
                # A person rule follows every tracker of that person.
                for entity_id in entities:
                    if str(entity_id).startswith("person."):
                        members |= set(manager._presence_identity(entity_id))
            if tracker in members:
                result.append(rule["id"])
        return result

    @staticmethod
    def reporting_revision(record: dict) -> int:
        value = record.get("location_reporting_revision", 0)
        return value if type(value) is int and value >= 0 else 0

    def reporting_for_owner(self, device_id: str) -> dict | None:
        """Resolver used by the Smart Arm manager to pace stale-Home checks."""
        record = self.protocol.devices.data.get("devices", {}).get(device_id)
        if not isinstance(record, dict) or record.get("status") != "active":
            return None
        return self.device_reporting(device_id)

    # --- elevation ----------------------------------------------------------
    # Admin access is shared with the other app tools; see mobile_admin_access.

    def elevation_methods(self, principal=None) -> list[str]:
        return self.access.methods(principal)

    def elevation(self, profile_id: str, device_id: str, connection=None) -> dict | None:
        return self.access.grant(profile_id, device_id, connection)

    def _elevation_view(self, profile_id: str, device_id: str, connection) -> dict:
        return self.access.view(profile_id, device_id, connection)

    def _principal(self, connection, profile_id: str):
        return self.access._principal(connection, profile_id)

    async def elevate(self, profile_id: str, ha_user_id: str, connection, *, method: str, credential: str) -> dict:
        record = self._device(profile_id, ha_user_id)
        return await self.access.elevate(
            profile_id, ha_user_id, connection, record, method=method, credential=credential,
        )

    def end_elevation(self, profile_id: str, ha_user_id: str) -> dict:
        record = self._device(profile_id, ha_user_id)
        return self.access.end(profile_id, record["device_id"])

    # --- repair -------------------------------------------------------------

    async def async_repair_owned_rules(self, profile_id: str, ha_user_id: str) -> set[str]:
        """Point this phone's own rules at its current notification target.

        After a relogin replaces the phone's RUBISE record, its rules still name
        the old, now disabled target, and an automatic arm refuses to run
        without a reachable one. Only rules whose route no longer resolves are
        changed, so a working target chosen by an administrator is kept.
        """
        from .smart_arm_triggers import inspect_location_aware_profile

        record = self._device(profile_id, ha_user_id)
        target = self.protocol._mobile_notification_target(record)
        manager = self.hass.data.get(DOMAIN, {}).get("smart_arm_triggers")
        if manager is None:
            return set()
        tracker = self.own_tracker(record)
        devices = self.protocol.devices.data.get("devices", {})

        def orphaned_mine(profile) -> bool:
            # A restore or a relogin before ownership moved can leave a rule
            # owned by a record that no longer exists. It is adopted only if
            # it watches exactly this phone's own tracker.
            owner = str(profile.get("owner_device_id") or "")
            if isinstance(record.get("reenrollment"), dict):
                # Explicit review transfers accepted rules in the enrollment
                # transaction. Neither choice permits later tracker-only adoption.
                return False
            if not owner or owner == record["device_id"] or not self._watches_only(profile, tracker):
                return False
            owner_record = devices.get(owner)
            return not isinstance(owner_record, dict) or owner_record.get("status") == "revoked"

        def needs_repair(profile) -> bool:
            if not isinstance(profile, dict):
                return False
            if isinstance(record.get("reenrollment"), dict):
                # Enrollment has already reviewed and committed exact routing.
                # A missing/admin-edited route needs an explicit settings edit.
                return False
            if orphaned_mine(profile):
                return True
            if profile.get("owner_device_id") != record["device_id"] or not target:
                return False
            inspected = inspect_location_aware_profile(profile)
            route_ok = manager._resolve_location_notification_target(inspected).get("ok")
            quick_ok = (
                inspected.get("behavior") != "quick_arm_prompt"
                or manager._resolve_location_quick_arm_target(inspected).get("ok")
            )
            return not (route_ok and quick_ok)

        # Read-only check first: the common case takes no lock at all.
        if not any(needs_repair(profile) for profile in self._location_root().get("profiles", []) or []):
            return set()
        changed: set[str] = set()
        async with storage_config_transaction(self.storage):
            root = self._location_root()
            before = copy.deepcopy(root)
            for profile in root.get("profiles", []) or []:
                if not needs_repair(profile):
                    continue
                if orphaned_mine(profile):
                    profile["owner_device_id"] = record["device_id"]
                # Re-checked as this phone's rule: fix the route only if broken.
                if target and needs_repair(profile):
                    profile["notification_target"] = {"devices": [target], "groups": []}
                    profile["quick_arm_device_id"] = target
                profile["revision"] = int(profile.get("revision") or 0) + 1
                changed.add(str(profile.get("id") or ""))
            if changed:
                try:
                    await self.storage.save(
                        emit_config_changed=True,
                        changed_domains={"sensor_manager"},
                        change_source="mobile_phone_departure",
                        operation="phone_departure_repair_target",
                    )
                except Exception:
                    root.clear()
                    root.update(before)
                    raise
        if changed:
            await manager.async_reload_after_profile_change(changed)
        return changed

    # --- read ---------------------------------------------------------------

    def overview(self, profile_id: str, ha_user_id: str, connection=None) -> dict:
        record = self._device(profile_id, ha_user_id)
        manager = self._smart_arm()
        payload = manager.location_payload()
        device_id = record["device_id"]
        tracker = self.own_tracker(record)
        elevated = self.elevation(profile_id, device_id, connection) is not None
        names = self._device_names()
        rules = []
        for profile in payload.get("profiles", []):
            owned = profile.get("owner_device_id") == device_id
            item = copy.deepcopy(profile)
            item["owned"] = owned
            item["editable"] = elevated or (owned and self._watches_only(profile, tracker))
            item["owner_device_name"] = names.get(profile.get("owner_device_id") or "", "")
            rules.append(item)
        return {
            "schema_version": 1,
            "enabled": payload.get("enabled"),
            "background_wifi_v1": True,
            "home_wifi_guard_v1": True,
            # Rules accept the "phone_arming_devices" result recipients.
            "departure_recipients_v1": True,
            # Rules accept "require_confirmed_location".
            "departure_confirmed_location_v1": True,
            # The "departure_grace" operation exists.
            "departure_grace_v1": True,
            "rules": rules,
            "household_guard": payload.get("household_guard"),
            "household": payload.get("household"),
            "home_zone": payload.get("home_zone"),
            "readiness": payload.get("readiness"),
            "trigger_policies": payload.get("trigger_policies"),
            "condition_operators": payload.get("condition_operators"),
            "wifi_arming_modes": payload.get("wifi_arming_modes"),
            "presence_entities": payload.get("presence_entities") if elevated else [],
            "device": {
                "device_id": device_id,
                "tracker_entity_id": tracker,
                "notification_target": self.protocol._mobile_notification_target(record),
                "location_reporting": self.device_reporting(device_id),
                "departure_grace_meters": stored_departure_grace(record),
                "location_required": bool(self.location_required_rule_ids(record)),
                "location_required_rule_ids": self.location_required_rule_ids(record),
                # Absent on older servers; the app then uses its own rule check.
                "location_precision_required": bool(self.location_precision_rule_ids(record)),
                "location_reporting_revision": self.reporting_revision(record),
                # A re-enrolled phone cannot arm anything until it confirms that its
                # location collector is running; tell it so it does that by itself.
                "location_activation_pending": bool(
                    record.get("departure_evidence_after") and not record.get("departure_location_activated_at")
                ),
                "location_reporting_stored": isinstance(
                    self.protocol.devices.data.get("devices", {}).get(device_id, {}).get("location_reporting"), dict
                ),
            },
            "elevation": self._elevation_view(profile_id, device_id, connection),
            "elevation_methods": self.elevation_methods(self._principal(connection, profile_id))
            if connection is not None else self.elevation_methods(),
            "admin_password_accepted": self.access.admin_password_accepted(),
        }

    def _device_names(self) -> dict:
        return {
            device_id: str(item.get("device_name") or item.get("name") or device_id)[:120]
            for device_id, item in self.protocol.devices.data.get("devices", {}).items()
            if isinstance(item, dict)
        }

    @staticmethod
    def _watches_only(profile: dict, tracker: str | None) -> bool:
        return bool(tracker) and list(profile.get("entities") or []) == [tracker] and (
            profile.get("primary_entity") in {tracker, ""}
        )

    # --- signed writes ------------------------------------------------------

    @staticmethod
    def _validate_request(request: dict) -> None:
        if not isinstance(request, dict):
            raise PhoneDepartureError("invalid_phone_departure_request")
        fields = OPERATIONS.get(request.get("operation"))
        optional_revision = request.get("operation") == "location_reporting" and fields is not None and set(request) == fields - {"expected_reporting_revision"}
        if fields is None or (set(request) != fields and not optional_revision):
            raise PhoneDepartureError("invalid_phone_departure_request")
        request_id = request.get("request_id")
        if not isinstance(request_id, str) or not 8 <= len(request_id) <= 128:
            raise PhoneDepartureError("invalid_request_id")
        if len(json.dumps(request)) > MAX_REQUEST_BYTES:
            raise PhoneDepartureError("phone_departure_request_too_large")

    def challenge(self, profile_id: str, ha_user_id: str, request: dict) -> dict:
        self._validate_request(request)
        record = self._device(profile_id, ha_user_id)
        return self.authority.issue(
            record=record, ha_user_id=ha_user_id,
            server_generation=self.protocol.devices.server_generation, candidate=request,
        )

    async def execute(self, profile_id: str, ha_user_id: str, request: dict, authorization: dict, connection=None, *, authority_check=None) -> dict:
        self._validate_request(request)
        record = self._device(profile_id, ha_user_id)
        reason = self.authority.verify(
            record=record, ha_user_id=ha_user_id,
            server_generation=self.protocol.devices.server_generation,
            candidate=request, authorization=authorization if isinstance(authorization, dict) else {},
        )
        if reason:
            raise PhoneDepartureError(reason)
        operation = request["operation"]
        if operation == "wifi":
            if authority_check is None and connection is not None:
                def authority_check():
                    return self._principal(connection, profile_id)
            return await self._wifi(record, request, ha_user_id=ha_user_id, authority_check=authority_check)
        if operation == "location_reporting":
            return await self._location_reporting(record, request)
        if operation == "departure_grace":
            return await self._departure_grace(record, request)
        grant = self.elevation(profile_id, record["device_id"], connection)
        task = create_config_transaction_task(self._rule_mutation(copy.deepcopy(record), request, grant=grant,
            ha_user_id=ha_user_id, generation=self.protocol.devices.server_generation, connection=connection))
        try:
            return await asyncio.shield(task)
        except asyncio.CancelledError:
            await finish_config_transaction_task(task)
            raise

    async def _wifi(self, record: dict, request: dict, *, ha_user_id: str, authority_check=None) -> dict:
        kind = request.get("kind")
        if kind not in {"left", "departed", "returned", "home_confirmed"}:
            raise PhoneDepartureError("invalid_wifi_evidence")
        grace = request.get("grace_seconds")
        if type(grace) is not int or not 0 <= grace <= 24 * 3600:
            raise PhoneDepartureError("invalid_wifi_evidence")
        profile = self._rule(request.get("rule_id"))
        if profile.get("owner_device_id") != record["device_id"]:
            raise PhoneDepartureError("phone_departure_not_owner")
        epoch = record.get("security_epoch", 0)
        def current_authority():
            if authority_check is not None and not authority_check():
                return False
            current = self._device(record["profile_id"], ha_user_id)
            rule = self._rule(profile["id"])
            return (current["device_id"] == record["device_id"]
                    and current.get("security_epoch", 0) == epoch
                    and rule.get("owner_device_id") == record["device_id"]
                    and rule.get("revision") == profile.get("revision"))

        result = await self._smart_arm().async_handle_wifi_evidence(profile["id"], {
            "kind": kind,
            "request_id": f"{record['device_id']}:{request['request_id']}",
            "left_at": request.get("left_at"),
            "grace_seconds": grace,
        }, authorization_check=current_authority)
        # Coordinate-free and alarm-state-free: the phone only learns the outcome.
        return {"schema_version": 1, "result": {
            "ok": bool(result.get("ok")),
            "reason": result.get("reason"),
            "pending": bool(result.get("pending")),
            **({"required_seconds": result["required_seconds"]} if type(result.get("required_seconds")) is int else {}),
        }}

    async def _location_reporting(self, record: dict, request: dict) -> dict:
        async with storage_config_transaction(self.storage):
            stored = self.protocol.devices.data.get("devices", {}).get(record["device_id"])
            if not isinstance(stored, dict):
                raise PhoneDepartureError("phone_departure_session_changed")
            raw = request.get("location_reporting")
            if not isinstance(raw, dict):
                raise PhoneDepartureError("invalid_location_reporting")
            # Legacy clients may edit cadence without knowing newer settings.
            current_reporting = self.device_reporting(record["device_id"])
            reporting = normalize_location_reporting({
                **raw,
                "background_execution": raw.get(
                    "background_execution", current_reporting["background_execution"],
                ),
                "block_arm_on_home_wifi": raw.get(
                    "block_arm_on_home_wifi", current_reporting["block_arm_on_home_wifi"],
                ),
            }, strict=True)
            revision = self.reporting_revision(stored)
            if "expected_reporting_revision" in request:
                expected = request["expected_reporting_revision"]
                if type(expected) is not int or expected != revision:
                    raise PhoneDepartureError("location_reporting_revision_conflict")
            if reporting["mode"] == "off" and self.location_required_rule_ids(stored):
                raise PhoneDepartureError("location_required_for_departure")
            previous = copy.deepcopy(stored.get("location_reporting"))
            previous_revision = stored.get("location_reporting_revision")
            stored["location_reporting"] = reporting
            stored["location_reporting_revision"] = revision + 1
            try:
                await self.storage.save(
                    emit_config_changed=False,
                    changed_domains={"mobile_app"},
                    change_source="mobile_phone_departure",
                    operation="phone_departure_location_reporting",
                )
            except Exception:
                if previous is None:
                    stored.pop("location_reporting", None)
                else:
                    stored["location_reporting"] = previous
                if previous_revision is None:
                    stored.pop("location_reporting_revision", None)
                else:
                    stored["location_reporting_revision"] = previous_revision
                raise
        manager = self.hass.data.get(DOMAIN, {}).get("smart_arm_triggers")
        if manager is not None:
            manager._reschedule_location_reliability_checks()
        return {"schema_version": 1, "result": {
            "location_reporting": reporting, "location_reporting_revision": revision + 1,
        }}

    async def _departure_grace(self, record: dict, request: dict) -> dict:
        """Set this phone's own grace. Every rule using the phone follows it."""
        from .smart_arm_triggers import LOCATION_DEPARTURE_GRACE_MAX_METERS

        value = request.get("departure_grace_meters")
        if type(value) is not int or not 0 <= value <= LOCATION_DEPARTURE_GRACE_MAX_METERS:
            raise PhoneDepartureError("invalid_departure_grace")
        async with storage_config_transaction(self.storage):
            stored = self.protocol.devices.data.get("devices", {}).get(record["device_id"])
            if not isinstance(stored, dict):
                raise PhoneDepartureError("phone_departure_session_changed")
            missing = object()
            previous = stored.get("departure_grace_meters", missing)
            # Zero is the absence of the setting, so turning it off leaves no trace.
            if value:
                stored["departure_grace_meters"] = value
            else:
                stored.pop("departure_grace_meters", None)
            try:
                await self.storage.save(
                    emit_config_changed=False,
                    changed_domains={"mobile_app"},
                    change_source="mobile_phone_departure",
                    operation="phone_departure_grace",
                )
            except Exception:
                if previous is missing:
                    stored.pop("departure_grace_meters", None)
                else:
                    stored["departure_grace_meters"] = previous
                raise
        return {"schema_version": 1, "result": {"departure_grace_meters": value}}

    def _location_root(self) -> dict:
        recipes = self.storage.data.setdefault("sensor_manager", {}).setdefault("recipes", {})
        smart_arm = recipes.setdefault("smart_arm_triggers", {"enabled": True, "rules": [], "runtime": {"pending": None}})
        return smart_arm.setdefault("location_aware_arming", {"enabled": False, "profiles": []})

    def _rule(self, rule_id) -> dict:
        from .smart_arm_triggers import inspect_location_aware_profile

        for item in self._location_root().get("profiles", []):
            if isinstance(item, dict) and item.get("id") == rule_id:
                return inspect_location_aware_profile(item)
        raise PhoneDepartureError("phone_departure_rule_not_found")

    async def _rule_mutation(self, record: dict, request: dict, *, grant: dict | None,
                             ha_user_id: str, generation: str, connection=None) -> dict:
        result, changed = await self._commit_rule_mutation(record, request, grant=grant, ha_user_id=ha_user_id,
                                                  generation=generation, connection=connection)
        manager = self.hass.data.get(DOMAIN, {}).get("smart_arm_triggers")
        if request["operation"] == "create":
            key = self._receipt_key(record, request, ha_user_id, generation)
            receipt = self.storage.data.get("mobile_app", {}).get("phone_departure_receipts", {}).get(key)
            if isinstance(receipt, dict) and receipt.get("runtime_pending") is True:
                if manager is None:
                    raise PhoneDepartureError("phone_departure_unavailable")
                await manager.async_reload_after_profile_change({result["result"]["rule"]["id"]})
                async with storage_config_transaction(self.storage):
                    if self.protocol.devices.server_generation != generation:
                        raise PhoneDepartureError("phone_departure_session_changed")
                    current = self.storage.data.get("mobile_app", {}).get("phone_departure_receipts", {}).get(key)
                    if current is receipt and current.get("runtime_pending") is True:
                        current["runtime_pending"] = False
                        try:
                            await self.storage.save(include_history=False, emit_config_changed=False,
                                changed_domains={"mobile_app"}, change_source="mobile_phone_departure",
                                operation="phone_departure_runtime_reconciled")
                        except BaseException:
                            current["runtime_pending"] = True
                            raise
        elif manager is not None:
            await manager.async_reload_after_profile_change(changed)
        return result

    @staticmethod
    def _receipt_key(record, request, ha_user_id, generation):
        return json.dumps([generation, ha_user_id, record.get("assigned_user_id"), record["device_id"],
                           record.get("security_epoch", 0), request["operation"], request["request_id"]])

    async def _commit_rule_mutation(self, record: dict, request: dict, *, grant: dict | None,
                                    ha_user_id: str, generation: str, connection=None) -> tuple[dict, set[str]]:
        from .smart_arm_triggers import (
            home_zone_ready,
            inspect_location_aware_profile,
            location_arming_newly_enabled,
            location_profile_content,
            normalize_location_household_guard,
            storage_location_aware_profile_from_normalized,
        )

        operation = request["operation"]
        device_id = record["device_id"]
        tracker = self.own_tracker(record)
        elevated = grant is not None
        actor = {"type": "mobile_device", "id": device_id, "elevated": elevated}
        if grant is not None:
            actor.update(elevated_by=grant["admin_user_id"] or None, elevation_method=grant["proof"])
        async with storage_config_transaction(self.storage):
            fresh = self._device(record["profile_id"], ha_user_id)
            if (fresh.get("device_id") != device_id
                    or fresh.get("assigned_user_id") != record.get("assigned_user_id")
                    or fresh.get("security_epoch", 0) != record.get("security_epoch", 0)
                    or self.protocol.devices.server_generation != generation):
                raise PhoneDepartureError("phone_departure_session_changed")
            if grant is not None and self.elevation(record["profile_id"], device_id, connection) != grant:
                raise PhoneDepartureError("phone_departure_elevation_expired")
            root = self._location_root()
            before = copy.deepcopy(root)
            rollback = capture_config_containers(self.storage.data, (
                "sensor_manager", "mobile_app", "audit_log", "_history_projection_outbox"))
            receipt_key = self._receipt_key(record, request, ha_user_id, generation)
            digest = hashlib.sha256(json.dumps(request, sort_keys=True, separators=(",", ":")).encode()).hexdigest()
            existing_receipts = self.storage.data.get("mobile_app", {}).get("phone_departure_receipts", {})
            receipt = existing_receipts.get(receipt_key) if operation == "create" else None
            if receipt is not None and receipt.get("at", 0) > self._wall_clock() - RECEIPT_RETENTION_SECONDS:
                if receipt.get("elevated") and not elevated:
                    raise PhoneDepartureError("phone_departure_admin_required")
                if receipt.get("digest") != digest:
                    raise PhoneDepartureError("phone_departure_request_conflict")
                if receipt_key in self._uncertain_creates:
                    # A failed read-back cannot prove rollback. Commit the same
                    # candidate/receipt, never generate a replacement rule.
                    await self.storage.save(
                        include_history=False, emit_config_changed=True,
                        changed_domains={"sensor_manager", "mobile_app"},
                        change_source="mobile_phone_departure",
                        operation="phone_departure_create_recovered",
                    )
                    self._uncertain_creates.discard(receipt_key)
                return {"schema_version": 1, "result": copy.deepcopy(receipt["result"])}, set()
            receipts = {key: value for key, value in existing_receipts.items()
                        if value.get("at", 0) > self._wall_clock() - RECEIPT_RETENTION_SECONDS}
            if operation == "create" and len(receipts) >= MAX_MUTATION_RECEIPTS:
                raise PhoneDepartureError("phone_departure_receipt_capacity")
            profiles = root.setdefault("profiles", [])
            changed: set[str] = set()
            result: dict
            if operation == "feature":
                if not elevated:
                    raise PhoneDepartureError("phone_departure_admin_required")
                if type(request.get("enabled")) is not bool:
                    raise PhoneDepartureError("invalid_phone_departure_request")
                root["enabled"] = request["enabled"]
                changed.update(str(item.get("id") or "") for item in profiles if isinstance(item, dict))
                result = {"enabled": root["enabled"]}
            elif operation == "household_guard":
                if not elevated:
                    raise PhoneDepartureError("phone_departure_admin_required")
                raw = request.get("household_guard")
                if not isinstance(raw, dict) or set(raw) - {"enabled", "unknown_policy", "extra_entities"}:
                    raise PhoneDepartureError("invalid_household_guard")
                if "enabled" in raw and type(raw["enabled"]) is not bool:
                    raise PhoneDepartureError("invalid_household_guard")
                root["household_guard"] = normalize_location_household_guard(raw)
                changed.update(str(item.get("id") or "") for item in profiles if isinstance(item, dict))
                result = {"household_guard": root["household_guard"]}
            else:
                index, current = self._find(profiles, request.get("rule_id"))
                if operation in {"update", "delete"}:
                    if current is None:
                        raise PhoneDepartureError("phone_departure_rule_not_found")
                    if not elevated and not (
                        current.get("owner_device_id") == device_id and self._watches_only(current, tracker)
                    ):
                        raise PhoneDepartureError("phone_departure_not_owner")
                    if request.get("expected_revision") != int(current.get("revision") or 0):
                        raise PhoneDepartureError("location_profile_revision_conflict")
                if operation == "delete":
                    profiles.pop(index)
                    changed.add(current["id"])
                    result = {"deleted": current["id"]}
                else:
                    rule = self._build_rule(request.get("rule"), current, record, tracker, elevated=elevated)
                    inspected = inspect_location_aware_profile(rule)
                    errors = inspected.get("validation_errors") or []
                    if errors and inspected.get("enabled", True):
                        raise PhoneDepartureError(errors[0])
                    stored = storage_location_aware_profile_from_normalized(inspected)
                    if current is None:
                        stored["revision"] = 1
                        stored["runtime"] = {}
                        profiles.append(stored)
                    else:
                        stored["runtime"] = copy.deepcopy(current.get("runtime") or {})
                        same = location_profile_content(stored) == location_profile_content(current)
                        stored["revision"] = int(current.get("revision") or 0) + (0 if same else 1)
                        profiles[index] = stored
                    changed.add(stored["id"])
                    # The global switch stays an administrator decision.
                    result = {"rule": stored, "feature_enabled": bool(root.get("enabled"))}
            # Departures are measured from the Home zone. Turning departure
            # arming on without one is refused; turning it off never is.
            if location_arming_newly_enabled(before, root) and not home_zone_ready(self.hass):
                rollback()
                raise PhoneDepartureError("phone_departure_home_zone_required")
            try:
                if operation == "create":
                    receipts[receipt_key] = {"at": self._wall_clock(), "digest": digest, "result": copy.deepcopy(result),
                                             "elevated": elevated, "runtime_pending": True}
                    self.storage.data.setdefault("mobile_app", {})["phone_departure_receipts"] = receipts
                self.storage.append_config_audit(
                    category="recipes",
                    action=operation,
                    target_type="phone_departure",
                    target_id=str(request.get("rule_id") or result.get("rule", {}).get("id") or "household_guard"),
                    target_name=str(result.get("rule", {}).get("name") or ""),
                    before=before,
                    after=copy.deepcopy(root),
                    actor=actor,
                    metadata={"source": "mobile_phone_departure"},
                )
                await self.storage.save(
                    include_history=False,
                    emit_config_changed=True,
                    changed_domains={"sensor_manager", "mobile_app"} if operation == "create" else {"sensor_manager"},
                    change_source="mobile_phone_departure",
                    operation=f"phone_departure_{operation}",
                )
            except BaseException:
                durable = False
                preserve_candidate = False
                store = getattr(self.storage, "_store", None)
                if operation == "create" and store is not None:
                    try:
                        persisted = await store.async_load()
                        # The configuration Store publishes rule, audit and receipt
                        # atomically. RF/history projections need not equal live data.
                        durable = (isinstance(persisted, dict) and
                            persisted.get("mobile_app", {}).get("phone_departure_receipts", {}).get(receipt_key)
                            == receipts[receipt_key])
                    except BaseException:
                        self._uncertain_creates.add(receipt_key)
                        preserve_candidate = True
                if not durable and not preserve_candidate:
                    rollback()
                raise
        return {"schema_version": 1, "result": result}, changed

    @staticmethod
    def _find(profiles: list, rule_id) -> tuple[int, dict | None]:
        for index, item in enumerate(profiles):
            if isinstance(item, dict) and item.get("id") == rule_id:
                return index, item
        return -1, None

    def _build_rule(self, raw, current: dict | None, record: dict, tracker: str | None, *, elevated: bool) -> dict:
        if not isinstance(raw, dict):
            raise PhoneDepartureError("invalid_phone_departure_rule")
        allowed = ELEVATED_RULE_FIELDS if elevated else OWNED_RULE_FIELDS
        if set(raw) - allowed:
            raise PhoneDepartureError("phone_departure_field_not_allowed")
        rule = copy.deepcopy(current) if current is not None else {}
        rule.update(copy.deepcopy(raw))
        if current is None:
            # Every rule created on a phone is owned by that phone.
            rule["id"] = f"location_arm_{uuid.uuid4().hex[:8]}"
            rule["owner_device_id"] = record["device_id"]
        if not elevated or (current is None and "entities" not in raw):
            # An own-phone rule always watches exactly this phone's tracker.
            if not tracker:
                raise PhoneDepartureError("phone_departure_tracker_unavailable")
            rule["entities"] = [tracker]
            rule["primary_entity"] = tracker
            rule["trigger_policy"] = "specific_person"
        if current is None and "notification_target" not in raw:
            target = self.protocol._mobile_notification_target(record)
            if target:
                rule["notification_target"] = {"devices": [target], "groups": []}
        return rule


def service_for(protocol) -> PhoneDepartureService:
    service = getattr(protocol, "_phone_departure_service", None)
    if service is None:
        service = PhoneDepartureService(protocol)
        protocol._phone_departure_service = service
    return service
