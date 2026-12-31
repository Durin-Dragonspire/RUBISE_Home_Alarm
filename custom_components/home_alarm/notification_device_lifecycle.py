"""Lifecycle and reference cleanup for notification targets.

Excluded targets stay in the canonical device map so Home Assistant discovery
cannot silently recreate them.  The functions in this module are deliberately
runtime-independent and can be exercised without a Home Assistant install.
"""

from __future__ import annotations

import copy
import hashlib
import json
from typing import Any

try:
    from .notification_targets import (
        TARGET_MOBILE_APP,
        TARGET_RUBISE_NATIVE_APP,
        normalize_target_type,
    )
except ImportError:  # Imported directly by standalone tools and tests.
    from notification_targets import (
        TARGET_MOBILE_APP,
        TARGET_RUBISE_NATIVE_APP,
        normalize_target_type,
    )


LIFECYCLE_ACTIVE = "active"
LIFECYCLE_EXCLUDED = "excluded"
# Clears kept for removed devices until they are sent.
_MAX_PENDING_CLEARS = 100
LIFECYCLE_STATES = {LIFECYCLE_ACTIVE, LIFECYCLE_EXCLUDED}
EXCLUSION_REASON_USER_REMOVED = "user_removed"
EXCLUSION_RECOVERY_VERSION = 1


def notification_target_id_is_valid(value: object) -> bool:
    """Reject browser event stringification artifacts as persistent IDs."""
    target_id = str(value or "").strip()
    if not target_id:
        return False
    lowered = target_id.lower()
    return not (lowered.startswith("[object ") and lowered.endswith("]"))


def drop_invalid_notification_targets(notifications: object) -> bool:
    """Forget a browser event that an old panel saved as a device.

    The panel can't remove such a record itself, because its ID is refused.
    """
    if not isinstance(notifications, dict):
        return False
    changed = False
    devices = notifications.get("devices")
    if isinstance(devices, dict):
        for device_id in [key for key in devices if not notification_target_id_is_valid(key)]:
            del devices[device_id]
            changed = True
    groups, rules = notifications.get("groups"), notifications.get("rules")
    lists = list(groups.values()) if isinstance(groups, dict) else []
    for rule in rules.values() if isinstance(rules, dict) else ():
        target = rule.get("target") if isinstance(rule, dict) else None
        lists.append(target.get("devices") if isinstance(target, dict) else None)
    for members in lists:
        if isinstance(members, list) and not all(map(notification_target_id_is_valid, members)):
            members[:] = [member for member in members if notification_target_id_is_valid(member)]
            changed = True
    return changed


def normalize_notification_device_lifecycle(device: dict[str, Any]) -> bool:
    """Normalize lifecycle fields in place and return whether they changed."""
    before = (
        device.get("lifecycle_state"),
        device.get("excluded_at"),
        device.get("exclusion_reason"),
        device.get("enabled"),
    )
    state = str(device.get("lifecycle_state") or LIFECYCLE_ACTIVE).strip().lower()
    if state not in LIFECYCLE_STATES:
        state = LIFECYCLE_ACTIVE
    device["lifecycle_state"] = state
    if state == LIFECYCLE_EXCLUDED:
        device["enabled"] = False
        device["excluded_at"] = str(device.get("excluded_at") or "").strip() or None
        device["exclusion_reason"] = (
            str(device.get("exclusion_reason") or EXCLUSION_REASON_USER_REMOVED).strip()
            or EXCLUSION_REASON_USER_REMOVED
        )
    else:
        device["excluded_at"] = None
        device["exclusion_reason"] = None
        device.pop("exclusion_recovery", None)
    after = (
        device.get("lifecycle_state"),
        device.get("excluded_at"),
        device.get("exclusion_reason"),
        device.get("enabled"),
    )
    return before != after


def notification_target_is_active(device: object) -> bool:
    """Return whether a device record participates in configuration/runtime."""
    return isinstance(device, dict) and str(
        device.get("lifecycle_state") or LIFECYCLE_ACTIVE
    ).strip().lower() != LIFECYCLE_EXCLUDED


def _native_target_has_owner(device: dict) -> bool:
    """A person's phone needs its person; an Alarm Panel belongs to the home.

    Reconciliation only turns on the target of a panel that is approved.
    """
    return bool(device.get("rubise_assigned_user_id")) or (
        device.get("rubise_usage_profile") == "shared_alarm_interface"
    )


def notification_target_is_enabled(device: object) -> bool:
    """Return whether a target is active, explicitly enabled and authorized."""
    if not notification_target_is_active(device) or device.get("enabled") is not True:
        return False
    if device.get("target_type") == "rubise_native_app":
        return (
            device.get("rubise_mobile_status") == "active"
            and _native_target_has_owner(device)
            and bool(device.get("rubise_mobile_device_id"))
            and bool(device.get("mobile_app_webhook_id"))
        )
    return True


def notification_target_inactive_reason(device: object) -> str:
    """Return a stable routing/test rejection code for an inactive target."""
    if not isinstance(device, dict):
        return "target_not_found"
    if not notification_target_is_active(device):
        return "target_excluded"
    if device.get("target_type") == "rubise_native_app":
        status = str(device.get("rubise_mobile_status") or "unlinked").strip()
        if status != "active" or not _native_target_has_owner(device):
            return f"rubise_native_device_{status}"
        if not device.get("mobile_app_webhook_id"):
            return "rubise_native_registration_unlinked"
    return "device_disabled"

def _remove_from_list(container: object, key: str, target_id: str) -> int:
    if not isinstance(container, dict) or not isinstance(container.get(key), list):
        return 0
    previous = container[key]
    container[key] = [value for value in previous if str(value) != target_id]
    return len(previous) - len(container[key])


def _remove_target_members(target: object, target_id: str) -> int:
    return _remove_from_list(target, "devices", target_id)


def _notification_devices(data: dict[str, Any]) -> dict[str, Any]:
    notifications = data.setdefault("notifications", {})
    if not isinstance(notifications, dict):
        raise ValueError("notifications_invalid")
    devices = notifications.setdefault("devices", {})
    if not isinstance(devices, dict):
        raise ValueError("notification_devices_invalid")
    return devices


def _members_fingerprint(values: object) -> str:
    members = [str(value) for value in values] if isinstance(values, list) else []
    encoded = json.dumps(members, ensure_ascii=True, separators=(",", ":"))
    return hashlib.sha256(encoded.encode("utf-8")).hexdigest()[:20]


def _target_devices(target: object) -> list:
    if not isinstance(target, dict):
        return []
    values = target.get("devices")
    return values if isinstance(values, list) else []


def _sensor_alert_rules(data: dict[str, Any]):
    notifications = data.get("notifications") if isinstance(data, dict) else None
    for collection, block in (
        ("notifications", notifications.get("sensor_alerts") if isinstance(notifications, dict) else None),
        ("legacy", data.get("sensor_alerts") if isinstance(data, dict) else None),
    ):
        rules = block.get("rules") if isinstance(block, dict) else None
        if isinstance(rules, list):
            for index, rule in enumerate(rules):
                if isinstance(rule, dict):
                    yield collection, index, rule


def security_admin_fallback_target_ids(data: dict[str, Any]) -> set[str]:
    """Enabled phones assigned to an enabled RUBISE administrator.

    Security Admin falls back to these when none of its explicit members can
    receive a notification.
    """
    notifications = data.get("notifications") if isinstance(data, dict) else {}
    notifications = notifications if isinstance(notifications, dict) else {}
    devices = notifications.get("devices") if isinstance(notifications.get("devices"), dict) else {}
    users = data.get("users") if isinstance(data, dict) else None
    users = list(users.values()) if isinstance(users, dict) else users if isinstance(users, list) else []
    admins = {
        str(user.get("id"))
        for user in users
        if isinstance(user, dict) and user.get("id")
        and user.get("enabled", True) is not False
        and str(user.get("role") or "").lower() == "admin"
    }
    resolved: set[str] = set()
    for device_id, device in devices.items():
        if not notification_target_is_enabled(device):
            continue
        target_type = normalize_target_type(
            device.get("target_type"),
            device_id=str(device_id),
            service=str(device.get("service") or ""),
        )
        if target_type not in {TARGET_MOBILE_APP, TARGET_RUBISE_NATIVE_APP}:
            continue
        security = device.get("companion_security")
        assigned = str(
            (security.get("assigned_user_id") if isinstance(security, dict) else "")
            or device.get("rubise_assigned_user_id")
            or ""
        ).strip()
        if assigned in admins:
            resolved.add(str(device_id))
    return resolved


def _effective_sensor_alert_target_ids(data: dict[str, Any], rule: dict[str, Any]) -> set[str]:
    notifications = data.get("notifications") if isinstance(data, dict) else {}
    notifications = notifications if isinstance(notifications, dict) else {}
    devices = notifications.get("devices") if isinstance(notifications.get("devices"), dict) else {}
    groups = notifications.get("groups") if isinstance(notifications.get("groups"), dict) else {}
    target = rule.get("targets") or rule.get("target") or {}
    resolved: set[str] = set()
    if not isinstance(target, dict):
        return resolved
    for group_id in target.get("groups", []) if isinstance(target.get("groups"), list) else []:
        if str(group_id) == "all":
            resolved.update(str(device_id) for device_id, device in devices.items() if notification_target_is_enabled(device))
            continue
        members = groups.get(str(group_id), [])
        if isinstance(members, dict):
            members = members.get("devices") or members.get("device_ids") or []
        usable = {
            str(device_id) for device_id in members
            if notification_target_is_enabled(devices.get(str(device_id)))
        } if isinstance(members, list) else set()
        if str(group_id) == "security_admin" and not usable:
            usable = security_admin_fallback_target_ids(data)
        resolved.update(usable)
    resolved.update(
        str(device_id)
        for device_id in target.get("devices", []) if isinstance(target.get("devices"), list)
        if notification_target_is_enabled(devices.get(str(device_id)))
    )
    return resolved


def _names_an_enabled_person(data: dict[str, Any], rule: dict[str, Any]) -> bool:
    """Whether a rule names an enabled person.

    Their phones are looked up when an alert is sent, so such a rule never
    depends on one device and is never suspended for a missing one.
    """
    target = rule.get("targets") or rule.get("target")
    named = target.get("users") if isinstance(target, dict) else None
    if not isinstance(named, list) or not named:
        return False
    wanted = {str(value) for value in named}
    users = data.get("users")
    users = users.values() if isinstance(users, dict) else users if isinstance(users, list) else ()
    return any(
        isinstance(user, dict) and str(user.get("id") or "") in wanted
        and user.get("enabled", True) is not False
        for user in users
    )


def sensor_alert_rule_ids_for_notification_target(
    data: dict[str, Any], target_id: str
) -> set[str]:
    """Return rules whose configured delivery path includes ``target_id``."""
    notifications = data.get("notifications") if isinstance(data, dict) else {}
    notifications = notifications if isinstance(notifications, dict) else {}
    groups = notifications.get("groups") if isinstance(notifications.get("groups"), dict) else {}
    affected_groups: set[str] = set()
    for group_id, raw_members in groups.items():
        members = raw_members
        if isinstance(members, dict):
            members = members.get("devices") or members.get("device_ids") or []
        if isinstance(members, list) and target_id in {str(value) for value in members}:
            affected_groups.add(str(group_id))

    affected: set[str] = set()
    for collection, index, rule in _sensor_alert_rules(data):
        target = rule.get("targets") or rule.get("target") or {}
        if not isinstance(target, dict):
            continue
        devices = {
            str(value)
            for value in target.get("devices", [])
            if isinstance(target.get("devices"), list)
        }
        target_groups = {
            str(value)
            for value in target.get("groups", [])
            if isinstance(target.get("groups"), list)
        }
        if (
            target_id in devices
            or "all" in target_groups
            or bool(target_groups & affected_groups)
        ):
            affected.add(str(rule.get("id") or f"{collection}:{index}"))
    return affected


def _excluded_sensor_alert_blockers(data: dict[str, Any], rule_id: str) -> set[str]:
    """Return excluded targets whose recovery snapshot affected this rule."""
    notifications = data.get("notifications") if isinstance(data, dict) else None
    devices = notifications.get("devices") if isinstance(notifications, dict) else None
    if not isinstance(devices, dict):
        return set()
    blockers: set[str] = set()
    for target_id, device in devices.items():
        if not isinstance(device, dict) or notification_target_is_active(device):
            continue
        recovery = device.get("exclusion_recovery")
        affected = recovery.get("affected_sensor_alert_rule_ids") if isinstance(recovery, dict) else None
        if isinstance(affected, list) and rule_id in {str(value) for value in affected}:
            blockers.add(str(target_id))
    return blockers

def reconcile_sensor_alert_dependency_suspensions(
    data: dict[str, Any],
    *,
    now: str,
    affected_rule_ids: set[str] | None = None,
    missing_target_id: str | None = None,
) -> dict[str, int]:
    """Reconcile effective Sensor Alert delivery without changing user intent."""
    affected = {str(value) for value in (affected_rule_ids or set())}
    counts = {"suspended": 0, "resumed": 0, "unchanged": 0}
    for collection, index, rule in _sensor_alert_rules(data):
        rule_id = str(rule.get("id") or f"{collection}:{index}")
        suspension = rule.get("dependency_suspension")
        suspension = suspension if isinstance(suspension, dict) else None
        if _effective_sensor_alert_target_ids(data, rule) or _names_an_enabled_person(data, rule):
            missing_sensors = list((suspension or {}).get("missing_sensor_ids", []))
            # A rule stranded only by a removed notification device has been
            # retargeted once it reaches an enabled device again (restored,
            # re-pointed by the user, or a group member returned). Sensor
            # reasons keep their manual review.
            retargeted = bool(
                suspension
                and suspension.get("requires_manual_retarget")
                and suspension.get("reason") == "notification_target_permanently_removed"
            )
            if suspension and (retargeted or not suspension.get("requires_manual_retarget")) and not missing_sensors:
                rule.pop("dependency_suspension", None)
                counts["resumed"] += 1
            elif suspension:
                suspension["missing_target_ids"] = []
                counts["unchanged"] += 1
            else:
                counts["unchanged"] += 1
            continue
        should_suspend = bool(suspension) or rule_id in affected
        if not should_suspend or rule.get("enabled", True) is False:
            counts["unchanged"] += 1
            continue
        blockers = _excluded_sensor_alert_blockers(data, rule_id)
        if suspension and suspension.get("requires_manual_retarget"):
            missing = {str(value) for value in suspension.get("missing_target_ids", []) if str(value)}
        else:
            missing = blockers
        if missing_target_id:
            target = _notification_devices(data).get(str(missing_target_id))
            if not notification_target_is_enabled(target):
                missing.add(str(missing_target_id))
        preserved = copy.deepcopy(suspension) if isinstance(suspension, dict) else {}
        preserved.update({
            "version": EXCLUSION_RECOVERY_VERSION,
            "reason": str((suspension or {}).get("reason") or "notification_target_excluded"),
            "missing_target_ids": sorted(missing),
            "missing_sensor_ids": sorted({str(value) for value in (suspension or {}).get("missing_sensor_ids", []) if str(value)}),
            "since": str((suspension or {}).get("since") or now),
            "recovery_possible": bool((suspension or {}).get("recovery_possible", True)),
            "requires_manual_retarget": bool((suspension or {}).get("requires_manual_retarget", False)),
        })
        rule["dependency_suspension"] = preserved
        counts["suspended"] += 1
    return counts

def excluded_notification_target_references(data: dict[str, Any]) -> list[dict[str, str]]:
    """List live configuration paths that still reference excluded targets."""
    notifications = data.get("notifications") if isinstance(data, dict) else None
    devices = notifications.get("devices") if isinstance(notifications, dict) else None
    if not isinstance(devices, dict):
        return []
    excluded = {
        str(target_id) for target_id, device in devices.items()
        if isinstance(device, dict) and not notification_target_is_active(device)
    }
    if not excluded:
        return []
    found: list[dict[str, str]] = []

    def inspect_members(path: str, members: object) -> None:
        if not isinstance(members, list):
            return
        for target_id in members:
            normalized = str(target_id)
            if normalized in excluded:
                found.append({"path": path, "target_id": normalized})

    def inspect_target(path: str, target: object) -> None:
        if isinstance(target, dict):
            inspect_members(f"{path}.devices", target.get("devices"))

    groups = notifications.get("groups")
    if isinstance(groups, dict):
        for group_id, members in groups.items():
            if isinstance(members, dict):
                inspect_members(f"notifications.groups.{group_id}.devices", members.get("devices"))
                inspect_members(f"notifications.groups.{group_id}.device_ids", members.get("device_ids"))
            else:
                inspect_members(f"notifications.groups.{group_id}", members)
    rules = notifications.get("rules")
    if isinstance(rules, dict):
        for rule_id, rule in rules.items():
            if isinstance(rule, dict):
                inspect_target(f"notifications.rules.{rule_id}.target", rule.get("target"))
    for prefix, sensor_alerts in (
        ("notifications.sensor_alerts", notifications.get("sensor_alerts")),
        ("sensor_alerts", data.get("sensor_alerts")),
    ):
        rules = sensor_alerts.get("rules") if isinstance(sensor_alerts, dict) else None
        if isinstance(rules, list):
            for index, rule in enumerate(rules):
                if isinstance(rule, dict):
                    inspect_target(f"{prefix}.rules.{index}.targets", rule.get("targets"))
                    inspect_target(f"{prefix}.rules.{index}.target", rule.get("target"))
    security = data.get("security")
    sos = security.get("sos") if isinstance(security, dict) else None
    if isinstance(sos, dict):
        inspect_target("security.sos.notification_targets", sos.get("notification_targets"))
        settings = sos.get("notification_settings")
        if isinstance(settings, dict):
            inspect_members("security.sos.notification_settings.escalate_to_devices", settings.get("escalate_to_devices"))
        inspect_members("security.sos.trusted_clear_devices", sos.get("trusted_clear_devices"))
    escalation = data.get("escalation")
    if isinstance(escalation, dict):
        for kind in ("alarm", "sos"):
            policy = escalation.get(kind)
            if isinstance(policy, dict):
                inspect_target(f"escalation.{kind}.targets", policy.get("targets"))
    actionable = notifications.get("actionable")
    actionable_sos = actionable.get("sos") if isinstance(actionable, dict) else None
    if isinstance(actionable_sos, dict):
        inspect_members("notifications.actionable.sos.trusted_clear_devices", actionable_sos.get("trusted_clear_devices"))
    sensor_manager = data.get("sensor_manager")
    recipes = sensor_manager.get("recipes") if isinstance(sensor_manager, dict) else None
    smart_arm = recipes.get("smart_arm_triggers") if isinstance(recipes, dict) else None
    location = smart_arm.get("location_aware_arming") if isinstance(smart_arm, dict) else None
    profiles = location.get("profiles") if isinstance(location, dict) else None
    if isinstance(profiles, list):
        for index, profile in enumerate(profiles):
            if not isinstance(profile, dict):
                continue
            inspect_target(f"sensor_manager.recipes.smart_arm_triggers.location_aware_arming.profiles.{index}.notification_target", profile.get("notification_target"))
            inspect_target(f"sensor_manager.recipes.smart_arm_triggers.location_aware_arming.profiles.{index}.primary_notification_target", profile.get("primary_notification_target"))
            quick_arm = str(profile.get("quick_arm_device_id") or "")
            if quick_arm in excluded:
                found.append({
                    "path": f"sensor_manager.recipes.smart_arm_triggers.location_aware_arming.profiles.{index}.quick_arm_device_id",
                    "target_id": quick_arm,
                })
    return found

def _build_exclusion_recovery(data: dict[str, Any], target_id: str, *, excluded_at: str) -> dict[str, Any]:
    notifications = data.get("notifications") if isinstance(data.get("notifications"), dict) else {}
    bindings: list[dict[str, Any]] = []
    manual: list[dict[str, str]] = []
    affected_groups: set[str] = set()
    affected_sensor_rules: set[str] = set()

    def add_binding(kind: str, owner_id: str, field: str, members: object, *, collection: str = "") -> None:
        if not isinstance(members, list) or target_id not in {str(value) for value in members}:
            return
        after = [str(value) for value in members if str(value) != target_id]
        bindings.append({
            "kind": kind,
            "owner_id": str(owner_id),
            "field": field,
            "collection": collection,
            "expected_after_members": after,
            "expected_after_fingerprint": _members_fingerprint(after),
        })

    groups = notifications.get("groups")
    if isinstance(groups, dict):
        for group_id, group in groups.items():
            # The built-in `all` route is resolved dynamically from currently
            # enabled targets and must never become a static recovery binding.
            if str(group_id) == "all":
                continue
            if isinstance(group, list):
                before = len(bindings)
                add_binding("notification_group", str(group_id), "members", group)
            elif isinstance(group, dict):
                before = len(bindings)
                add_binding("notification_group", str(group_id), "devices", group.get("devices"))
                add_binding("notification_group", str(group_id), "device_ids", group.get("device_ids"))
            else:
                continue
            if len(bindings) > before:
                affected_groups.add(str(group_id))

    rules = notifications.get("rules")
    if isinstance(rules, dict):
        for rule_id, rule in rules.items():
            if isinstance(rule, dict):
                add_binding("notification_rule", str(rule_id), "target.devices", _target_devices(rule.get("target")))

    for collection, index, rule in _sensor_alert_rules(data):
        rule_id = str(rule.get("id") or f"{collection}:{index}")
        direct = target_id in {str(value) for value in _target_devices(rule.get("targets")) + _target_devices(rule.get("target"))}
        target = rule.get("targets") or rule.get("target") or {}
        target_groups = {str(value) for value in target.get("groups", [])} if isinstance(target, dict) and isinstance(target.get("groups"), list) else set()
        if direct or "all" in target_groups or bool(target_groups.intersection(affected_groups)):
            affected_sensor_rules.add(rule_id)
        add_binding("sensor_alert_rule", rule_id, "targets.devices", _target_devices(rule.get("targets")), collection=collection)
        add_binding("sensor_alert_rule", rule_id, "target.devices", _target_devices(rule.get("target")), collection=collection)

    security = data.get("security") if isinstance(data.get("security"), dict) else {}
    sos = security.get("sos") if isinstance(security.get("sos"), dict) else {}
    add_binding("sos_delivery", "sos", "notification_targets.devices", _target_devices(sos.get("notification_targets")))
    settings = sos.get("notification_settings") if isinstance(sos.get("notification_settings"), dict) else {}
    add_binding("sos_delivery", "sos", "notification_settings.escalate_to_devices", settings.get("escalate_to_devices"))
    if target_id in {str(value) for value in sos.get("trusted_clear_devices", []) if isinstance(sos.get("trusted_clear_devices"), list)}:
        manual.append({"kind": "trusted_sos_clear", "owner_id": "sos", "reason": "security_reapproval_required"})

    escalation = data.get("escalation") if isinstance(data.get("escalation"), dict) else {}
    for policy_id in ("alarm", "sos"):
        policy = escalation.get(policy_id)
        if isinstance(policy, dict):
            add_binding("escalation_policy", policy_id, "targets.devices", _target_devices(policy.get("targets")))

    recipes = data.get("sensor_manager", {}).get("recipes", {}) if isinstance(data.get("sensor_manager"), dict) else {}
    smart_arm = recipes.get("smart_arm_triggers") if isinstance(recipes, dict) else {}
    location = smart_arm.get("location_aware_arming") if isinstance(smart_arm, dict) else {}
    profiles = location.get("profiles") if isinstance(location, dict) else []
    if isinstance(profiles, list):
        for index, profile in enumerate(profiles):
            if not isinstance(profile, dict):
                continue
            profile_id = str(profile.get("id") or f"index:{index}")
            add_binding("smart_arm_profile", profile_id, "notification_target.devices", _target_devices(profile.get("notification_target")))
            add_binding("smart_arm_profile", profile_id, "primary_notification_target.devices", _target_devices(profile.get("primary_notification_target")))
            if str(profile.get("quick_arm_device_id") or "") == target_id:
                manual.append({"kind": "quick_arm_device", "owner_id": profile_id, "reason": "security_reapproval_required"})

    actionable = notifications.get("actionable") if isinstance(notifications.get("actionable"), dict) else {}
    actionable_sos = actionable.get("sos") if isinstance(actionable.get("sos"), dict) else {}
    if target_id in {str(value) for value in actionable_sos.get("trusted_clear_devices", []) if isinstance(actionable_sos.get("trusted_clear_devices"), list)}:
        manual.append({"kind": "trusted_actionable_clear", "owner_id": "sos", "reason": "security_reapproval_required"})
    runtime = actionable.get("runtime") if isinstance(actionable.get("runtime"), dict) else {}
    pending = sum(1 for value in (runtime.get("actions") or {}).values() if isinstance(value, dict) and str(value.get("target_device_id") or "") == target_id) if isinstance(runtime.get("actions"), dict) else 0
    tags = sum(1 for value in (runtime.get("incident_tags") or {}).values() if isinstance(value, dict) and str(value.get("device_id") or "") == target_id) if isinstance(runtime.get("incident_tags"), dict) else 0
    if pending:
        manual.append({"kind": "pending_actions", "owner_id": target_id, "reason": "runtime_revoked", "count": pending})
    if tags:
        manual.append({"kind": "incident_tags", "owner_id": target_id, "reason": "runtime_revoked", "count": tags})

    return {
        "version": EXCLUSION_RECOVERY_VERSION,
        "created_at": str(excluded_at or ""),
        "bindings": bindings,
        "manual_dependencies": manual,
        "affected_sensor_alert_rule_ids": sorted(affected_sensor_rules),
    }


def _find_sensor_alert_rule(data: dict[str, Any], collection: str, owner_id: str) -> dict[str, Any] | None:
    for candidate_collection, index, rule in _sensor_alert_rules(data):
        if candidate_collection != collection:
            continue
        if str(rule.get("id") or f"{candidate_collection}:{index}") == owner_id:
            return rule
    return None


def _find_smart_arm_profile(data: dict[str, Any], owner_id: str) -> dict[str, Any] | None:
    recipes = data.get("sensor_manager", {}).get("recipes", {}) if isinstance(data.get("sensor_manager"), dict) else {}
    smart_arm = recipes.get("smart_arm_triggers") if isinstance(recipes, dict) else {}
    location = smart_arm.get("location_aware_arming") if isinstance(smart_arm, dict) else {}
    profiles = location.get("profiles") if isinstance(location, dict) else []
    for index, profile in enumerate(profiles if isinstance(profiles, list) else []):
        if isinstance(profile, dict) and str(profile.get("id") or f"index:{index}") == owner_id:
            return profile
    return None


def _binding_members(data: dict[str, Any], binding: dict[str, Any]) -> list | None:
    notifications = data.get("notifications") if isinstance(data.get("notifications"), dict) else {}
    kind = str(binding.get("kind") or "")
    owner_id = str(binding.get("owner_id") or "")
    field = str(binding.get("field") or "")
    owner: object = None
    if kind == "notification_group":
        owner = notifications.get("groups", {}).get(owner_id) if isinstance(notifications.get("groups"), dict) else None
        if field == "members":
            return owner if isinstance(owner, list) else None
    elif kind == "notification_rule":
        owner = notifications.get("rules", {}).get(owner_id) if isinstance(notifications.get("rules"), dict) else None
    elif kind == "sensor_alert_rule":
        owner = _find_sensor_alert_rule(data, str(binding.get("collection") or "notifications"), owner_id)
    elif kind == "sos_delivery":
        owner = data.get("security", {}).get("sos") if isinstance(data.get("security"), dict) else None
    elif kind == "escalation_policy":
        owner = data.get("escalation", {}).get(owner_id) if isinstance(data.get("escalation"), dict) else None
    elif kind == "smart_arm_profile":
        owner = _find_smart_arm_profile(data, owner_id)
    if not isinstance(owner, dict):
        return None
    current: object = owner
    for part in field.split("."):
        if not isinstance(current, dict) or part not in current:
            return None
        current = current.get(part)
    return current if isinstance(current, list) else None


def _binding_identity(binding: dict[str, Any]) -> tuple[str, str, str, str]:
    return tuple(str(binding.get(key) or "") for key in ("kind", "owner_id", "field", "collection"))


def _adjust_other_excluded_recovery_bindings(
    data: dict[str, Any],
    changed_target_id: str,
    identities: set[tuple[str, str, str, str]],
    *,
    add: bool,
) -> None:
    """Account for another lifecycle mutation without blessing admin edits."""
    for target_id, device in _notification_devices(data).items():
        if str(target_id) == changed_target_id or notification_target_is_active(device):
            continue
        recovery = device.get("exclusion_recovery") if isinstance(device, dict) else None
        bindings = recovery.get("bindings") if isinstance(recovery, dict) else None
        for binding in bindings if isinstance(bindings, list) else []:
            if not isinstance(binding, dict) or _binding_identity(binding) not in identities:
                continue
            expected = binding.get("expected_after_members")
            if not isinstance(expected, list):
                # Older recovery records have only a one-way fingerprint. They
                # cannot be adjusted safely and therefore retain conflict-safe
                # behavior.
                continue
            members = [str(value) for value in expected if str(value) != changed_target_id]
            if add and changed_target_id not in members:
                members.append(changed_target_id)
            binding["expected_after_members"] = members
            binding["expected_after_fingerprint"] = _members_fingerprint(members)

def _restore_safe_bindings(data: dict[str, Any], target_id: str, recovery: dict[str, Any], *, apply: bool = True) -> dict[str, Any]:
    restored: list[dict[str, str]] = []
    conflicts: list[dict[str, str]] = []
    for raw in recovery.get("bindings", []) if isinstance(recovery.get("bindings"), list) else []:
        if not isinstance(raw, dict):
            continue
        members = _binding_members(data, raw)
        summary = {key: str(raw.get(key) or "") for key in ("kind", "owner_id", "field", "collection")}
        if members is None:
            conflicts.append({**summary, "reason": "owner_or_field_missing"})
            continue
        if _members_fingerprint(members) != str(raw.get("expected_after_fingerprint") or ""):
            conflicts.append({**summary, "reason": "owner_edited_while_excluded"})
            continue
        if apply and target_id not in {str(value) for value in members}:
            members.append(target_id)
        restored.append(summary)
    return {"restored_bindings": restored, "conflicts": conflicts}


def preview_notification_target_lifecycle(data: dict[str, Any], target_id: str, action: str, *, now: str) -> dict[str, Any]:
    """Return a safe exact preview by applying the lifecycle action to a copy."""
    clone = copy.deepcopy(data)
    action = str(action or "").strip().lower()
    target_id = str(target_id or "").strip()
    if action == "exclude":
        counts = exclude_notification_target(clone, target_id, excluded_at=now)
        recovery = clone["notifications"]["devices"][target_id].get("exclusion_recovery") or {}
        return {"action": action, "device_id": target_id, "detached_references": counts, "recoverable_bindings": recovery.get("bindings", []), "manual_dependencies": recovery.get("manual_dependencies", []), "affected_sensor_alert_rule_ids": recovery.get("affected_sensor_alert_rule_ids", [])}
    if action == "restore":
        result = restore_notification_target(clone, target_id, restored_at=now)
        return {"action": action, **result}
    if action in {"purge", "delete_permanently"}:
        device = clone.get("notifications", {}).get("devices", {}).get(target_id, {})
        recovery = copy.deepcopy(device.get("exclusion_recovery") or {}) if isinstance(device, dict) else {}
        result = purge_notification_target(clone, target_id, purged_at=now)
        return {"action": "purge", **result, "discarded_recovery": recovery}
    raise ValueError("invalid_notification_device_lifecycle_action")

def exclude_notification_target(
    data: dict[str, Any],
    target_id: str,
    *,
    excluded_at: str,
) -> dict[str, int]:
    """Exclude a target and atomically detach every live routing reference."""
    target_id = str(target_id or "").strip()
    devices = _notification_devices(data)
    device = devices.get(target_id)
    if not isinstance(device, dict):
        raise KeyError("notification_device_not_found")

    was_active = notification_target_is_active(device)
    if was_active and not isinstance(device.get("exclusion_recovery"), dict):
        device["exclusion_recovery"] = _build_exclusion_recovery(
            data, target_id, excluded_at=str(excluded_at or "")
        )
    effective_excluded_at = (
        str(excluded_at or "").strip()
        if was_active
        else str(device.get("excluded_at") or excluded_at or "").strip()
    )
    device["lifecycle_state"] = LIFECYCLE_EXCLUDED
    device["enabled"] = False
    device["excluded_at"] = effective_excluded_at or None
    device["exclusion_reason"] = EXCLUSION_REASON_USER_REMOVED

    counts = {
        "groups": 0,
        "rules": 0,
        "sensor_alert_rules": 0,
        "sos_targets": 0,
        "escalation_targets": 0,
        "trusted_devices": 0,
        "smart_arm_profiles": 0,
        "pending_actions": 0,
        "incident_tags": 0,
    }
    notifications = data["notifications"]

    groups = notifications.get("groups")
    if isinstance(groups, dict):
        for members in groups.values():
            if isinstance(members, list):
                prior = len(members)
                members[:] = [value for value in members if str(value) != target_id]
                counts["groups"] += prior - len(members)
            elif isinstance(members, dict):
                counts["groups"] += _remove_from_list(members, "devices", target_id)
                counts["groups"] += _remove_from_list(members, "device_ids", target_id)

    rules = notifications.get("rules")
    if isinstance(rules, dict):
        for rule in rules.values():
            if isinstance(rule, dict):
                counts["rules"] += _remove_target_members(rule.get("target"), target_id)

    for sensor_alerts in (notifications.get("sensor_alerts"), data.get("sensor_alerts")):
        sensor_rules = sensor_alerts.get("rules") if isinstance(sensor_alerts, dict) else None
        if not isinstance(sensor_rules, list):
            continue
        for rule in sensor_rules:
            if not isinstance(rule, dict):
                continue
            removed = _remove_target_members(rule.get("targets"), target_id)
            removed += _remove_target_members(rule.get("target"), target_id)
            if removed:
                counts["sensor_alert_rules"] += removed

    security = data.get("security")
    sos = security.get("sos") if isinstance(security, dict) else None
    if isinstance(sos, dict):
        counts["sos_targets"] += _remove_target_members(
            sos.get("notification_targets"), target_id
        )
        settings = sos.get("notification_settings")
        counts["sos_targets"] += _remove_from_list(
            settings, "escalate_to_devices", target_id
        )
        counts["trusted_devices"] += _remove_from_list(
            sos, "trusted_clear_devices", target_id
        )

    escalation = data.get("escalation")
    if isinstance(escalation, dict):
        for kind in ("alarm", "sos"):
            policy = escalation.get(kind)
            if isinstance(policy, dict):
                counts["escalation_targets"] += _remove_target_members(
                    policy.get("targets"), target_id
                )

    sensor_manager = data.get("sensor_manager")
    recipes = sensor_manager.get("recipes") if isinstance(sensor_manager, dict) else None
    smart_arm = recipes.get("smart_arm_triggers") if isinstance(recipes, dict) else None
    location = smart_arm.get("location_aware_arming") if isinstance(smart_arm, dict) else None
    profiles = location.get("profiles") if isinstance(location, dict) else None
    if isinstance(profiles, list):
        for profile in profiles:
            if not isinstance(profile, dict):
                continue
            removed = 0
            for field in ("notification_target", "primary_notification_target"):
                removed += _remove_target_members(profile.get(field), target_id)
            if str(profile.get("quick_arm_device_id") or "") == target_id:
                profile["quick_arm_device_id"] = ""
                removed += 1
            if removed:
                counts["smart_arm_profiles"] += 1

    actionable = notifications.get("actionable")
    actionable_sos = actionable.get("sos") if isinstance(actionable, dict) else None
    counts["trusted_devices"] += _remove_from_list(
        actionable_sos, "trusted_clear_devices", target_id
    )
    runtime = actionable.get("runtime") if isinstance(actionable, dict) else None
    actions = runtime.get("actions") if isinstance(runtime, dict) else None
    if isinstance(actions, dict):
        for action_id, record in list(actions.items()):
            if isinstance(record, dict) and str(record.get("target_device_id") or "") == target_id:
                actions.pop(action_id, None)
                counts["pending_actions"] += 1
    tags = runtime.get("incident_tags") if isinstance(runtime, dict) else None
    if isinstance(tags, dict):
        pending = runtime.get("pending_clears")
        if not isinstance(pending, list):
            pending = runtime["pending_clears"] = []
        for tag_id, record in list(tags.items()):
            if isinstance(record, dict) and str(record.get("device_id") or "") == target_id:
                tags.pop(tag_id, None)
                # The phone may still show these alerts; their clears are sent
                # (async_flush_pending_incident_clears) instead of forgotten.
                pending.append(copy.deepcopy(record))
                counts["incident_tags"] += 1
        del pending[:-_MAX_PENDING_CLEARS]

    recovery = device.get("exclusion_recovery") if isinstance(device.get("exclusion_recovery"), dict) else {}
    changed_identities = {
        _binding_identity(binding)
        for binding in recovery.get("bindings", [])
        if isinstance(binding, dict)
    }
    _adjust_other_excluded_recovery_bindings(
        data, target_id, changed_identities, add=False
    )
    suspension_counts = reconcile_sensor_alert_dependency_suspensions(
        data,
        now=str(excluded_at or ""),
        affected_rule_ids=set(recovery.get("affected_sensor_alert_rule_ids", [])),
        missing_target_id=target_id,
    )
    counts["sensor_alerts_suspended"] = suspension_counts["suspended"]
    return counts


def restore_notification_target(
    data: dict[str, Any],
    target_id: str,
    *,
    restored_at: str = "",
) -> dict[str, Any]:
    """Restore unchanged safe routes while keeping the target disabled."""
    target_id = str(target_id or "").strip()
    device = _notification_devices(data).get(target_id)
    if not isinstance(device, dict):
        raise KeyError("notification_device_not_found")
    if notification_target_is_active(device):
        raise ValueError("notification_device_not_excluded")
    recovery = copy.deepcopy(device.get("exclusion_recovery")) if isinstance(device.get("exclusion_recovery"), dict) else None
    # Assess the untouched post-removal state first. Cleaning stale references
    # before this check would erase evidence of an administrator/import edit
    # and could incorrectly authorize automatic restoration.
    restoration = _restore_safe_bindings(
        data, target_id, recovery or {"bindings": []}, apply=False
    )
    # Then detach defensively and apply only the bindings that passed the
    # fingerprint check above. Security-sensitive references are never in the
    # accepted binding set and therefore stay detached.
    exclude_notification_target(data, target_id, excluded_at=str(device.get("excluded_at") or ""))
    accepted = {
        (item["kind"], item["owner_id"], item["field"], item["collection"])
        for item in restoration["restored_bindings"]
    }
    for raw in (recovery or {}).get("bindings", []):
        if not isinstance(raw, dict):
            continue
        identity = _binding_identity(raw)
        if identity not in accepted:
            continue
        members = _binding_members(data, raw)
        if members is not None and target_id not in {str(value) for value in members}:
            members.append(target_id)
    _adjust_other_excluded_recovery_bindings(
        data, target_id, accepted, add=True
    )
    device = _notification_devices(data)[target_id]
    device["lifecycle_state"] = LIFECYCLE_ACTIVE
    device["enabled"] = False
    device["excluded_at"] = None
    device["exclusion_reason"] = None
    device.pop("exclusion_recovery", None)
    sensor_counts = reconcile_sensor_alert_dependency_suspensions(
        data,
        now=str(restored_at or ""),
    )
    return {
        "device_id": target_id,
        "lifecycle_state": LIFECYCLE_ACTIVE,
        "enabled": False,
        "excluded_at": None,
        "exclusion_reason": None,
        "restored_enabled": False,
        "restored_routed": bool(restoration["restored_bindings"]),
        "legacy_without_recovery": recovery is None,
        "restored_bindings": restoration["restored_bindings"],
        "conflicts": restoration["conflicts"],
        "manual_dependencies": list((recovery or {}).get("manual_dependencies", [])),
        "sensor_alerts": sensor_counts,
    }

DISCOVERY_TOMBSTONES_KEY = "device_discovery_tombstones"
_DISCOVERABLE_TARGET_TYPES = {"mobile_app", "rubise_native_app", "html5_push", "notify_entity"}


def notification_target_discovery_keys(
    target_id: str,
    device: dict[str, Any] | None = None,
) -> list[str]:
    """Return stable, non-secret identifiers used only for rediscovery suppression."""
    record = device if isinstance(device, dict) else {}
    values = {
        "id": target_id,
        "entity": record.get("entity_id"),
        "service": str(record.get("service") or "").removeprefix("notify."),
    }
    return sorted({
        f"{kind}:{str(value or '').strip().lower()}"
        for kind, value in values.items()
        if str(value or "").strip()
    })


def notification_target_is_tombstoned(
    data: dict[str, Any],
    *,
    target_id: str = "",
    entity_id: str = "",
    service: str = "",
) -> bool:
    """Return whether a discovery identity was permanently removed from RUBISE."""
    notifications = data.get("notifications") if isinstance(data, dict) else None
    tombstones = (
        notifications.get(DISCOVERY_TOMBSTONES_KEY)
        if isinstance(notifications, dict)
        else None
    )
    if not isinstance(tombstones, dict):
        return False
    probe = notification_target_discovery_keys(target_id, {
        "entity_id": entity_id,
        "service": service,
    })
    if not probe:
        return False
    wanted = set(probe)
    return any(
        isinstance(record, dict)
        and bool(wanted.intersection({
            str(value).strip().lower()
            for value in record.get("match_keys", [])
            if str(value).strip()
        }))
        for record in tombstones.values()
    )


def purge_notification_target(
    data: dict[str, Any],
    target_id: str,
    *,
    purged_at: str,
) -> dict[str, Any]:
    """Permanently delete an excluded RUBISE record while suppressing rediscovery."""
    target_id = str(target_id or "").strip()
    devices = _notification_devices(data)
    device = devices.get(target_id)
    if not isinstance(device, dict):
        raise KeyError("notification_device_not_found")
    if notification_target_is_active(device):
        raise ValueError("notification_device_must_be_excluded")

    recovery = copy.deepcopy(device.get("exclusion_recovery")) if isinstance(device.get("exclusion_recovery"), dict) else {}
    assessment = _restore_safe_bindings(
        data, target_id, recovery or {"bindings": []}, apply=False
    )
    # Re-run detachment defensively in case an imported backup or external edit
    # attached a reference after exclusion.
    detached = exclude_notification_target(
        data,
        target_id,
        excluded_at=str(device.get("excluded_at") or purged_at),
    )
    permanently_affected_rules: list[str] = []
    for collection, index, rule in _sensor_alert_rules(data):
        suspension = rule.get("dependency_suspension")
        if not isinstance(suspension, dict) or target_id not in {str(value) for value in suspension.get("missing_target_ids", [])}:
            continue
        rule_id = str(rule.get("id") or f"{collection}:{index}")
        # Another excluded device on this rule can still be restored, so the
        # rule is not yet permanently stranded: drop only the purged device.
        remaining = sorted(
            str(value) for value in suspension.get("missing_target_ids", [])
            if str(value) and str(value) != target_id
            and isinstance(devices.get(str(value)), dict)
        )
        if remaining and not suspension.get("requires_manual_retarget"):
            rule["dependency_suspension"] = {**suspension, "missing_target_ids": remaining}
            continue
        rule["dependency_suspension"] = {
            **suspension,
            "missing_target_ids": remaining,
            "reason": "notification_target_permanently_removed",
            "recovery_possible": False,
            "requires_manual_retarget": True,
        }
        permanently_affected_rules.append(rule_id)
    target_type = str(device.get("target_type") or "").strip().lower()
    discoverable = bool(device.get("auto_discovered")) or target_type in _DISCOVERABLE_TARGET_TYPES
    tombstone_created = False
    if discoverable:
        tombstones = data["notifications"].setdefault(DISCOVERY_TOMBSTONES_KEY, {})
        if not isinstance(tombstones, dict):
            raise ValueError("notification_device_tombstones_invalid")
        tombstones[target_id] = {
            "target_type": target_type or "unknown",
            "match_keys": notification_target_discovery_keys(target_id, device),
            "purged_at": str(purged_at or "").strip(),
        }
        tombstone_created = True

    templates = data["notifications"].get("message_templates")
    overrides = templates.get("device_overrides") if isinstance(templates, dict) else None
    template_overrides_removed = int(
        isinstance(overrides, dict) and overrides.pop(target_id, None) is not None
    )
    devices.pop(target_id, None)
    return {
        "device_id": target_id,
        "target_type": target_type,
        "tombstone_created": tombstone_created,
        "template_overrides_removed": template_overrides_removed,
        "detached_references": detached,
        "discarded_recoverable_bindings": len(recovery.get("bindings", [])) if isinstance(recovery.get("bindings"), list) else 0,
        "conflicts": assessment["conflicts"],
        "manual_dependencies": list(recovery.get("manual_dependencies", [])) if isinstance(recovery.get("manual_dependencies"), list) else [],
        "sensor_alert_rules_needing_attention": permanently_affected_rules,
    }
