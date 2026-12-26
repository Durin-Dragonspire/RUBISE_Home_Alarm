"""Unified lifecycle management for general RUBISE resources.

ESPHome Manager devices and integrated RF Bridge resources are deliberately
outside this module. Eligibility requires the absence of a stable link to a
currently managed specialised owner; platform names alone never imply
ownership.
"""

from __future__ import annotations

import copy
import hashlib
import hmac
import json
import logging
import secrets
from datetime import datetime, timedelta, timezone
from typing import Any, Iterable


_LOGGER = logging.getLogger(__name__)

try:
    from .const import SOS_ZONE
    from .device_capabilities import (
        detach_discovered_entity_links,
        exclude_discovered_entity,
        purge_discovered_entity,
        restore_discovered_entity,
    )
    from .notification_device_lifecycle import (
        exclude_notification_target,
        notification_target_is_active,
        purge_notification_target,
        reconcile_sensor_alert_dependency_suspensions,
        restore_notification_target,
        sensor_alert_rule_ids_for_notification_target,
    )
    from .recipe_engine import reconcile_recipe_dependencies, suspend_recipe_dependencies
except ImportError:  # Standalone unit tests.
    from const import SOS_ZONE
    from device_capabilities import (
        detach_discovered_entity_links,
        exclude_discovered_entity,
        purge_discovered_entity,
        restore_discovered_entity,
    )
    from notification_device_lifecycle import (
        exclude_notification_target,
        notification_target_is_active,
        purge_notification_target,
        reconcile_sensor_alert_dependency_suspensions,
        restore_notification_target,
        sensor_alert_rule_ids_for_notification_target,
    )
    try:
        from recipe_engine import reconcile_recipe_dependencies, suspend_recipe_dependencies
    except ImportError:
        def _standalone_recipe_records(data):
            recipes = data.setdefault("sensor_manager", {}).setdefault("recipes", {})
            for collection, rows in recipes.items():
                if not isinstance(rows, list):
                    continue
                for row in rows:
                    if isinstance(row, dict):
                        yield collection, row

        def suspend_recipe_dependencies(data, *, target_ids=None, entity_ids=None, now="", reason="resource_excluded"):
            target_ids = {str(value) for value in (target_ids or set())}
            entity_ids = {str(value) for value in (entity_ids or set())}
            changed = []
            for collection, row in _standalone_recipe_records(data):
                actions = [
                    action
                    for field in ("actions", "start_actions", "end_actions", "on_success_actions")
                    for action in (row.get(field, []) if isinstance(row.get(field), list) else [])
                    if isinstance(action, dict)
                ]
                matched_targets = {str(action.get("target_id")) for action in actions if str(action.get("target_id") or "") in target_ids}
                matched_entities = {str(action.get("entity_id")) for action in actions if str(action.get("entity_id") or "") in entity_ids}
                if not matched_targets and not matched_entities:
                    continue
                existing = row.get("dependency_suspension") if isinstance(row.get("dependency_suspension"), dict) else {}
                row["dependency_suspension"] = {
                    **existing, "version": 1, "reason": reason, "since": existing.get("since") or now,
                    "missing_target_ids": sorted(set(existing.get("missing_target_ids", [])) | matched_targets),
                    "missing_entity_ids": sorted(set(existing.get("missing_entity_ids", [])) | matched_entities),
                    "recovery_possible": True,
                }
                changed.append({"collection": collection, "id": row.get("id")})
            return {"suspended": len(changed), "recipes": changed}

        def reconcile_recipe_dependencies(data, *, restored_target_ids=None, restored_entity_ids=None, purged_target_ids=None, purged_entity_ids=None):
            restored_targets = {str(value) for value in (restored_target_ids or set())}
            restored_entities = {str(value) for value in (restored_entity_ids or set())}
            purged_targets = {str(value) for value in (purged_target_ids or set())}
            purged_entities = {str(value) for value in (purged_entity_ids or set())}
            recovered, attention = [], []
            for collection, row in _standalone_recipe_records(data):
                suspension = row.get("dependency_suspension")
                if not isinstance(suspension, dict):
                    continue
                missing_targets = {str(value) for value in suspension.get("missing_target_ids", [])}
                missing_entities = {str(value) for value in suspension.get("missing_entity_ids", [])}
                if missing_targets & purged_targets or missing_entities & purged_entities:
                    suspension.update({"recovery_possible": False, "requires_manual_retarget": True, "reason": "dependency_purged"})
                    attention.append({"collection": collection, "id": row.get("id")})
                    continue
                suspension["missing_target_ids"] = sorted(missing_targets - restored_targets)
                suspension["missing_entity_ids"] = sorted(missing_entities - restored_entities)
                if not suspension["missing_target_ids"] and not suspension["missing_entity_ids"]:
                    row.pop("dependency_suspension", None)
                    recovered.append({"collection": collection, "id": row.get("id")})
            return {"recovered": len(recovered), "needs_attention": len(attention), "recipes": recovered + attention}


REGISTRY_VERSION = 1
RECOVERY_VERSION = 1
PREVIEW_TTL_SECONDS = 300
MAX_RETAINED_PREVIEWS = 256
RESOURCE_TYPES = frozenset({
    "alarm_sensor", "action_target", "event_source",
    "notification_target", "credential_reader",
})
LIFECYCLE_STATES = frozenset({"active", "excluded", "suppressed"})
OPERATIONS = frozenset({"enable", "disable", "exclude", "restore", "purge", "forget"})
SPECIALIZED_OWNER_TYPES = frozenset({"esphome_manager", "integrated_rf_bridge"})


def _now() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="seconds")


def _hash(value: Any) -> str:
    raw = json.dumps(value, sort_keys=True, separators=(",", ":"), default=str)
    return hashlib.sha256(raw.encode("utf-8")).hexdigest()


def resource_key(resource_type: str, resource_id: str) -> str:
    kind = str(resource_type or "").strip().lower()
    identity = str(resource_id or "").strip()
    if kind not in RESOURCE_TYPES:
        raise ValueError("invalid_lifecycle_resource_type")
    if not identity:
        raise ValueError("lifecycle_resource_id_required")
    return f"{kind}:{identity}"


def ensure_resource_lifecycle(data: dict[str, Any], *, migrate: bool = True) -> dict[str, Any]:
    registry_missing = "resource_lifecycle" not in data
    registry = data.setdefault("resource_lifecycle", {})
    if not isinstance(registry, dict):
        # An explicitly stored non-object registry is corrupt input, not a
        # legacy absence. Replacing it would erase suppression state and could
        # make intentionally removed resources discoverable again.
        raise ValueError("unsupported_lifecycle_registry_version")
    explicit_version = "version" in registry
    raw_version = registry.get("version", REGISTRY_VERSION)
    if isinstance(raw_version, bool) or not isinstance(raw_version, int):
        raise ValueError("unsupported_lifecycle_registry_version")
    stored_version = raw_version
    if explicit_version and stored_version != REGISTRY_VERSION:
        raise ValueError("unsupported_lifecycle_registry_version")
    if not registry_missing:
        for raw in (registry.get("records") or {}).values() if isinstance(registry.get("records"), dict) else ():
            recovery = raw.get("exclusion_recovery") if isinstance(raw, dict) else None
            recovery_version = recovery.get("version") if isinstance(recovery, dict) else None
            if isinstance(recovery, dict) and "version" in recovery and (isinstance(recovery_version, bool) or not isinstance(recovery_version, int) or recovery_version != RECOVERY_VERSION):
                raise ValueError("unsupported_lifecycle_recovery_version")
        for raw in (registry.get("tombstones") or {}).values() if isinstance(registry.get("tombstones"), dict) else ():
            tombstone_version = raw.get("version") if isinstance(raw, dict) else None
            if isinstance(raw, dict) and "version" in raw and (isinstance(tombstone_version, bool) or not isinstance(tombstone_version, int) or tombstone_version != RECOVERY_VERSION):
                raise ValueError("unsupported_lifecycle_recovery_version")
    registry["version"] = REGISTRY_VERSION
    for field in ("records", "tombstones"):
        if field in registry and not isinstance(registry.get(field), dict):
            # These collections carry rediscovery suppression and recovery
            # authority. Treat malformed stored values as corruption instead
            # of silently discarding them.
            raise ValueError("unsupported_lifecycle_registry_version")
        registry.setdefault(field, {})
    if "migration" in registry and not isinstance(registry.get("migration"), dict):
        raise ValueError("unsupported_lifecycle_registry_version")
    migration = registry.setdefault("migration", {})
    if migrate and not migration.get("legacy_v1_complete"):
        _migrate_legacy(data, registry)
        migration["legacy_v1_complete"] = True
        migration["completed_at"] = _now()
    refresh_resource_records(data)
    return registry


def sync_legacy_lifecycle_projections(data: dict[str, Any]) -> dict[str, Any]:
    """Import compatibility lifecycle mutations without granting legacy ownership."""
    registry = ensure_resource_lifecycle(data, migrate=False)
    _migrate_legacy(data, registry)
    refresh_resource_records(data)
    exclusions = data.get("device_capability_registry", {}).get("discovery_exclusions", {})
    for key, row in registry["records"].items():
        if not isinstance(row, dict) or row.get("lifecycle_state") != "excluded":
            continue
        recovery = row.get("exclusion_recovery")
        kind = str(row.get("resource_type") or "")
        if not isinstance(recovery, dict) or not (
            recovery.get("legacy") or kind in {"action_target", "event_source"}
        ):
            continue
        source_identity = str(row.get("source_identity") or "")
        legacy_rows = exclusions.get(kind, {}) if isinstance(exclusions, dict) else {}
        if source_identity not in legacy_rows and _find_live(data, kind, str(row.get("resource_id") or "")):
            row.update({"lifecycle_state": "active", "enabled": False, "excluded_at": None, "exclusion_recovery": None})
    return registry


def retain_suppression_tombstone(
    data: dict[str, Any],
    resource_type: str,
    resource_id: str,
    *,
    name: str | None = None,
    source_provider: str | None = None,
    source_identity: str | None = None,
    needs_attention: bool = False,
) -> dict[str, Any]:
    """Retain common suppression after a compatibility endpoint purges data.

    Older contextual lifecycle handlers remove their discovery exclusion as
    part of purge.  Importing legacy projections after that point would lose
    the rediscovery guard and accidentally implement ``forget``.  This narrow
    adapter preserves the common Purge contract without granting legacy code
    ownership of the lifecycle registry.
    """
    key = resource_key(resource_type, resource_id)
    registry = ensure_resource_lifecycle(data, migrate=False)
    previous = registry["records"].pop(key, None)
    previous = previous if isinstance(previous, dict) else {}
    provider = str(source_provider or previous.get("source_provider") or "home_assistant")
    identity = str(source_identity or previous.get("source_identity") or resource_id)
    tombstone = {
        "version": 1,
        "resource_type": str(resource_type),
        "resource_id": str(resource_id),
        "name": str(name or previous.get("name") or resource_id)[:256],
        "source_provider": provider[:64],
        "source_identity": identity[:512],
        "source_fingerprint": str(
            previous.get("source_fingerprint")
            or _hash({"provider": provider, "identity": identity})
        ),
        "revision": int(previous.get("revision", 1) or 1) + 1,
        "suppressed_at": _now(),
        "needs_attention": bool(needs_attention),
    }
    registry["tombstones"][key] = tombstone
    return copy.deepcopy(tombstone)


def _managed_esphome_ids(data: dict[str, Any]) -> tuple[set[str], dict[str, str]]:
    devices = data.get("esphome_manager", {}).get("devices", {})
    if not isinstance(devices, dict):
        return set(), {}
    return (
        {str(key) for key, row in devices.items() if isinstance(row, dict)},
        {str(row.get("ha_device_id")): str(key) for key, row in devices.items()
         if isinstance(row, dict) and row.get("ha_device_id")},
    )


def specialized_owner(data: dict[str, Any], record: dict[str, Any]) -> dict[str, str] | None:
    """Return a specialised owner only for a stable, currently valid link."""
    if not isinstance(record, dict):
        return None
    managed_ids, ha_owners = _managed_esphome_ids(data)
    binding = record.get("source_binding") if isinstance(record.get("source_binding"), dict) else {}
    candidates = (
        record.get("managed_device_id"), record.get("owner_managed_device_id"),
        binding.get("managed_device_id"),
        binding.get("device_id") if str(record.get("source_type") or "") == "esphome" else None,
    )
    for candidate in candidates:
        if candidate and str(candidate) in managed_ids:
            return {"owner_type": "esphome_manager", "owner_id": str(candidate)}
    ha_device_id = str(record.get("ha_device_id") or binding.get("ha_device_id") or "")
    if ha_device_id and ha_device_id in ha_owners:
        return {"owner_type": "esphome_manager", "owner_id": ha_owners[ha_device_id]}

    paired = data.get("rf_bridge", {}).get("paired_sensors", {})
    paired = paired if isinstance(paired, dict) else {}
    record_sensor_id = str(record.get("sensor_id") or "")
    if (
        str(record.get("origin") or "") == "integrated_rf_bridge"
        and record_sensor_id
        and record_sensor_id in paired
    ):
        return {"owner_type": "integrated_rf_bridge", "owner_id": record_sensor_id}
    owner_id = str(
        record.get("rf_bridge_sensor_id")
        or record.get("paired_sensor_id")
        or record.get("source_owner_id")
        or ""
    )
    explicit_rf = str(record.get("source_owner_type") or record.get("owner_type") or "") == "integrated_rf_bridge"
    if owner_id and owner_id in paired and explicit_rf:
        return {"owner_type": "integrated_rf_bridge", "owner_id": owner_id}
    for item in record.get("bindings", []) if isinstance(record.get("bindings"), list) else []:
        if not isinstance(item, dict) or str(item.get("kind") or "") != "rf_bridge_event":
            continue
        cfg = item.get("config") if isinstance(item.get("config"), dict) else {}
        linked = str(cfg.get("paired_sensor_id") or cfg.get("sensor_id") or owner_id)
        if linked and linked in paired and str(cfg.get("source") or "integrated") not in {"external", "standalone"}:
            return {"owner_type": "integrated_rf_bridge", "owner_id": linked}
    return None


def classify_specialized_owner(data: dict[str, Any], record: dict[str, Any]) -> dict[str, str]:
    """Classify ownership without treating platform labels or names as proof."""
    owner = specialized_owner(data, record)
    if owner:
        return {"classification": "esphome_owned" if owner["owner_type"] == "esphome_manager" else "rf_owned", **owner}
    binding = record.get("source_binding") if isinstance(record, dict) and isinstance(record.get("source_binding"), dict) else {}
    explicit_esphome = str(
        (record or {}).get("managed_device_id")
        or (record or {}).get("owner_managed_device_id")
        or binding.get("managed_device_id")
        or (binding.get("device_id") if str((record or {}).get("source_type") or "") == "esphome" else "")
        or ""
    )
    explicit_rf = str(
        (record or {}).get("rf_bridge_sensor_id")
        or (record or {}).get("paired_sensor_id")
        or ((record or {}).get("sensor_id") if str((record or {}).get("origin") or "") == "integrated_rf_bridge" else "")
        or ""
    )
    declared = str((record or {}).get("source_owner_type") or (record or {}).get("owner_type") or "")
    if explicit_esphome or explicit_rf or declared in SPECIALIZED_OWNER_TYPES:
        return {"classification": "orphaned_specialized", "owner_type": declared or ("esphome_manager" if explicit_esphome else "integrated_rf_bridge"), "owner_id": explicit_esphome or explicit_rf}
    return {"classification": "general", "owner_type": "", "owner_id": ""}


def _record(*, kind: str, identity: str, name: str, provider: str,
            enabled: bool, lifecycle: str = "active", source_identity: str = "",
            revision: int = 1, recovery: dict | None = None) -> dict[str, Any]:
    return {
        "resource_type": kind,
        "resource_id": identity,
        "name": str(name or identity)[:256],
        "lifecycle_state": lifecycle if lifecycle in LIFECYCLE_STATES else "active",
        "enabled": bool(enabled),
        "revision": max(1, int(revision or 1)),
        "source_provider": str(provider or "manual")[:64],
        "source_identity": str(source_identity or identity)[:512],
        "source_fingerprint": _hash({"provider": provider, "identity": source_identity or identity}),
        "exclusion_recovery": copy.deepcopy(recovery) if isinstance(recovery, dict) else None,
        "updated_at": _now(),
    }


def _iter_live(data: dict[str, Any]) -> Iterable[tuple[str, str, dict[str, Any], str, str]]:
    notifications = data.get("notifications", {}).get("devices", {})
    for identity, row in notifications.items() if isinstance(notifications, dict) else []:
        if isinstance(row, dict):
            yield "notification_target", str(identity), row, str(row.get("target_type") or "home_assistant"), str(row.get("entity_id") or row.get("service") or identity)
    targets = data.get("device_capability_registry", {}).get("registered_targets", {})
    for identity, row in targets.items() if isinstance(targets, dict) else []:
        if isinstance(row, dict):
            yield "action_target", str(identity), row, str(row.get("source_provider") or "home_assistant"), str(row.get("entity_id") or identity)
    sensors = data.get("sensor_manager", {}).get("sensors", {})
    for identity, row in sensors.items() if isinstance(sensors, dict) else []:
        if isinstance(row, dict):
            yield "alarm_sensor", str(identity), row, str(row.get("origin") or row.get("source") or "manual"), str(row.get("entity_id") or identity)
    sources = data.get("sensor_manager", {}).get("external_event_sources", [])
    for row in sources if isinstance(sources, list) else []:
        if isinstance(row, dict):
            identity = str(row.get("id") or row.get("source_id") or row.get("entity_id") or "")
            if identity:
                yield "event_source", identity, row, str(row.get("source_provider") or "home_assistant"), str(row.get("entity_id") or identity)
    adapters = data.get("sensor_manager", {}).get("recipes", {}).get("input_adapters", [])
    for row in adapters if isinstance(adapters, list) else []:
        if isinstance(row, dict):
            identity = str(row.get("id") or "")
            if identity:
                yield "event_source", identity, row, str(row.get("source_provider") or "home_assistant"), str(row.get("entity_id") or identity)
    readers = data.get("credential_identity", {}).get("readers", [])
    for row in readers if isinstance(readers, list) else []:
        if isinstance(row, dict):
            identity = str(row.get("reader_id") or "")
            if identity:
                yield "credential_reader", identity, row, str(row.get("source_type") or "manual"), identity


def refresh_resource_records(data: dict[str, Any]) -> dict[str, Any]:
    registry = data.setdefault(
        "resource_lifecycle",
        {"version": REGISTRY_VERSION, "records": {}, "tombstones": {}, "migration": {}},
    )
    records = registry.setdefault("records", {})
    tombstones = registry.setdefault("tombstones", {})
    seen: set[str] = set()
    for kind, identity, row, provider, source_identity in _iter_live(data):
        classification = classify_specialized_owner(data, row)["classification"]
        if classification != "general":
            owned_key = resource_key(kind, identity)
            records.pop(owned_key, None)
            if classification in {"esphome_owned", "rf_owned"}:
                tombstones.pop(owned_key, None)
            continue
        key = resource_key(kind, identity)
        suppressed = key in tombstones or any(
            isinstance(tombstone, dict)
            and tombstone.get("resource_type") == kind
            and str(tombstone.get("source_identity") or "") == str(source_identity)
            for tombstone in tombstones.values()
        )
        if suppressed:
            records.pop(key, None)
            continue
        seen.add(key)
        existing = records.get(key) if isinstance(records.get(key), dict) else {}
        lifecycle = str(existing.get("lifecycle_state") or "active")
        if kind == "notification_target" and not notification_target_is_active(row):
            lifecycle = "excluded"
        if kind == "credential_reader" and str(row.get("lifecycle_state") or "active") in {"removed", "orphaned", "replaced"}:
            lifecycle = "excluded"
        normalized = _record(
            kind=kind,
            identity=identity,
            name=str(row.get("name") or row.get("sensor_name") or row.get("friendly_name") or identity),
            provider=provider,
            enabled=bool(row.get("enabled", True)) and lifecycle == "active",
            lifecycle=lifecycle,
            source_identity=source_identity,
            revision=int(existing.get("revision", row.get("revision", 1)) or 1),
            recovery=existing.get("exclusion_recovery"),
        )
        for field in ("excluded_at", "exclusion_reason", "dependency_health"):
            if field in existing:
                normalized[field] = existing[field]
        records[key] = normalized
    event_ids = [identity for kind, identity, _row, _provider, _source in _iter_live(data) if kind == "event_source"]
    for identity in {value for value in event_ids if event_ids.count(value) > 1}:
        key = resource_key("event_source", identity)
        if isinstance(records.get(key), dict):
            records[key]["dependency_health"] = "needs_attention"
    for key, row in list(records.items()):
        if key not in seen and isinstance(row, dict):
            # Earlier versions listed a removed event source a second time,
            # under its entity ID and without anything to restore.
            if _is_event_source_duplicate(records, row):
                records.pop(key, None)
                continue
            # Excluded notification targets store recovery on the live device.
            # Once that device is gone, restore is impossible and the leftover
            # must not remain in Lifecycle Center.
            if (
                str(row.get("resource_type") or "") == "notification_target"
                and str(row.get("lifecycle_state") or "") == "excluded"
            ):
                records.pop(key, None)
                continue
            if row.get("lifecycle_state") != "excluded":
                records.pop(key, None)
    return registry


def _has_recovery_snapshot(row: Any) -> bool:
    recovery = row.get("exclusion_recovery") if isinstance(row, dict) else None
    return (
        isinstance(recovery, dict)
        and row.get("lifecycle_state") == "excluded"
        and isinstance(recovery.get("resource"), dict)
    )


def _is_event_source_duplicate(records: dict[str, Any], row: dict[str, Any]) -> bool:
    source = str(row.get("source_identity") or "")
    return (
        row.get("resource_type") == "event_source"
        and row.get("lifecycle_state") == "excluded"
        and not _has_recovery_snapshot(row)
        and str(row.get("resource_id") or "") == source
        and any(
            other.get("resource_type") == "event_source"
            and str(other.get("source_identity") or "") == source
            for other in records.values()
            if _has_recovery_snapshot(other)
        )
    )


def _migrate_legacy(data: dict[str, Any], registry: dict[str, Any]) -> None:
    records = registry["records"]
    tombstones = registry["tombstones"]
    exclusions = data.get("device_capability_registry", {}).get("discovery_exclusions", {})
    for kind in ("action_target", "alarm_sensor", "event_source"):
        rows = exclusions.get(kind, {}) if isinstance(exclusions, dict) else {}
        for identity, row in rows.items() if isinstance(rows, dict) else []:
            if not isinstance(row, dict) or specialized_owner(data, row):
                continue
            stable_ids = [str(identity)]
            if kind != "alarm_sensor" and isinstance(row.get("linked_target_ids"), list):
                stable_ids = [str(value) for value in row.get("linked_target_ids", []) if str(value)] or stable_ids
            for stable_id in stable_ids:
                key = resource_key(kind, stable_id)
                # A removal made here also writes the exclusion being read.
                # Its record holds the settings needed to restore it.
                if _has_recovery_snapshot(records.get(key)):
                    continue
                records[key] = _record(
                    kind=kind, identity=stable_id, name=str(row.get("name") or identity),
                    provider="home_assistant", enabled=False, lifecycle="excluded",
                    source_identity=str(row.get("entity_id") or identity),
                    recovery={"version": RECOVERY_VERSION, "legacy": True},
                )
    devices = data.get("notifications", {}).get("devices", {})
    for identity, row in devices.items() if isinstance(devices, dict) else []:
        if isinstance(row, dict) and not notification_target_is_active(row):
            key = resource_key("notification_target", str(identity))
            records[key] = _record(
                kind="notification_target", identity=str(identity),
                name=str(row.get("name") or identity),
                provider=str(row.get("target_type") or "home_assistant"),
                enabled=False, lifecycle="excluded",
                source_identity=str(row.get("entity_id") or row.get("service") or identity),
                recovery=row.get("exclusion_recovery"),
            )
    old_tombstones = data.get("notifications", {}).get("device_discovery_tombstones", {})
    for identity, row in old_tombstones.items() if isinstance(old_tombstones, dict) else []:
        if isinstance(row, dict):
            key = resource_key("notification_target", str(identity))
            tombstones[key] = {
                "version": 1, "resource_type": "notification_target",
                "resource_id": str(identity),
                "source_fingerprint": _hash(row.get("match_keys", [])),
                "source_provider": "home_assistant",
                "suppressed_at": row.get("purged_at") or _now(),
            }
    # The historical 24-hour deletion race guard does not retain a stable
    # source identity. Converting those public IDs into permanent suppression
    # would be a guess and could block an unrelated future sensor. Record a
    # safe migration warning instead.
    recent_deletions = data.get("sensor_manager", {}).get("recent_sensor_deletions", [])
    uncertain = sum(
        1 for row in (recent_deletions if isinstance(recent_deletions, list) else [])
        if isinstance(row, dict) and str(row.get("sensor_id") or "")
    )
    migration = registry.setdefault("migration", {})
    warnings = migration.setdefault("warnings", [])
    warnings = warnings if isinstance(warnings, list) else []
    migration["warnings"] = warnings
    warnings[:] = [
        item for item in warnings
        if not isinstance(item, dict) or item.get("code") != "managed_sensor_guard_identity_uncertain"
    ]
    if uncertain:
        warnings.append({
            "code": "managed_sensor_guard_identity_uncertain",
            "count": uncertain,
        })


def _find_live(data: dict[str, Any], kind: str, identity: str) -> dict[str, Any] | None:
    matches = [
        row for candidate_kind, candidate_id, row, _provider, _source in _iter_live(data)
        if candidate_kind == kind and candidate_id == identity
    ]
    if kind == "event_source" and len(matches) > 1:
        raise ValueError("lifecycle_event_source_id_collision")
    return matches[0] if matches else None


def _event_source_location(data: dict[str, Any], identity: str) -> tuple[str, list, dict[str, Any]]:
    manager = data.setdefault("sensor_manager", {})
    external = manager.setdefault("external_event_sources", [])
    recipes = manager.setdefault("recipes", {})
    adapters = recipes.setdefault("input_adapters", [])
    matches: list[tuple[str, list, dict[str, Any]]] = []
    for subtype, collection in (("external_event_source", external), ("input_adapter", adapters)):
        if not isinstance(collection, list):
            continue
        for row in collection:
            if isinstance(row, dict) and str(row.get("id") or row.get("source_id") or row.get("entity_id") or "") == identity:
                matches.append((subtype, collection, row))
    if len(matches) > 1:
        raise ValueError("lifecycle_event_source_id_collision")
    if not matches:
        raise KeyError("lifecycle_resource_not_found")
    return matches[0]


def _sensor_aliases(sensor_id: str, row: dict[str, Any] | None) -> set[str]:
    result = {str(sensor_id)}
    if not isinstance(row, dict):
        return result
    for value in (row.get("entity_id"), row.get("source_entity_id"), row.get("ha_entity_id")):
        if value:
            result.add(str(value))
    for binding in row.get("bindings", []) if isinstance(row.get("bindings"), list) else []:
        if isinstance(binding, dict):
            config = binding.get("config") if isinstance(binding.get("config"), dict) else {}
            for value in (binding.get("entity_id"), config.get("entity_id")):
                if value:
                    result.add(str(value))
    return result


def _smart_arm_sensor_refs(rule: dict[str, Any]) -> set[str]:
    refs: set[str] = set()
    source = rule.get("source") if isinstance(rule.get("source"), dict) else {}
    refs.update(str(value) for value in (source.get("id"), source.get("entity_id")) if value)
    conditions = rule.get("conditions") if isinstance(rule.get("conditions"), dict) else {}
    for field in ("required_clear_sensors", "no_motion_sensors", "sensor_ids", "sensors"):
        values = conditions.get(field)
        if isinstance(values, list):
            refs.update(str(value) for value in values if str(value))
    return refs


def _sensor_alert_sensor_refs(rule: dict[str, Any]) -> set[str]:
    refs = {
        str(value)
        for field in ("sensor_ids", "sensors")
        for value in (rule.get(field) if isinstance(rule.get(field), list) else [])
        if str(value)
    }
    if rule.get("sensor_id"):
        refs.add(str(rule.get("sensor_id")))
    return refs


def _sensor_reference_is_enabled(
    sensors: object, reference: str, excluded_aliases: set[str]
) -> bool:
    """Resolve a Sensor Alert reference through every canonical sensor alias."""
    if not isinstance(sensors, dict) or reference in excluded_aliases:
        return False
    for candidate_id, candidate in sensors.items():
        if not isinstance(candidate, dict) or candidate.get("enabled", True) is not True:
            continue
        if reference in _sensor_aliases(str(candidate_id), candidate):
            return True
    return False


def _suspend_smart_arm_for_sensor(data: dict[str, Any], aliases: set[str]) -> int:
    rules = data.get("sensor_manager", {}).get("recipes", {}).get("smart_arm_triggers", {}).get("rules", [])
    count = 0
    for rule in rules if isinstance(rules, list) else []:
        if not isinstance(rule, dict) or not (_smart_arm_sensor_refs(rule) & aliases):
            continue
        suspension = rule.get("dependency_suspension") if isinstance(rule.get("dependency_suspension"), dict) else {}
        missing = {str(value) for value in suspension.get("missing_sensor_ids", []) if str(value)} | aliases
        rule["dependency_suspension"] = {
            **copy.deepcopy(suspension),
            "version": RECOVERY_VERSION,
            "reason": "sensor_excluded",
            "since": str(suspension.get("since") or _now()),
            "missing_sensor_ids": sorted(missing),
            "expected_sensor_fingerprint": str(suspension.get("expected_sensor_fingerprint") or _hash(sorted(_smart_arm_sensor_refs(rule)))),
            "recovery_possible": True,
            "requires_manual_retarget": bool(suspension.get("requires_manual_retarget", False)),
        }
        count += 1
    return count


def _suspend_sensor_alerts_for_sensor(
    data: dict[str, Any], sensor_id: str, aliases: set[str]
) -> int:
    sensors = data.get("sensor_manager", {}).get("sensors", {})
    alerts = data.get("notifications", {}).get("sensor_alerts", {}).get("rules", [])
    count = 0
    for rule in alerts if isinstance(alerts, list) else []:
        if not isinstance(rule, dict) or not (_sensor_alert_sensor_refs(rule) & aliases):
            continue
        usable_alternative = False
        for candidate in _sensor_alert_sensor_refs(rule) - aliases:
            if _sensor_reference_is_enabled(sensors, candidate, aliases):
                usable_alternative = True
                break
        if usable_alternative:
            continue
        existing = (
            rule.get("dependency_suspension")
            if isinstance(rule.get("dependency_suspension"), dict)
            else {}
        )
        missing = {
            str(value)
            for value in existing.get("missing_sensor_ids", [])
            if str(value)
        }
        missing.add(sensor_id)
        rule["dependency_suspension"] = {
            **copy.deepcopy(existing),
            "version": RECOVERY_VERSION,
            "reason": "sensor_disabled",
            "since": str(existing.get("since") or _now()),
            "missing_sensor_ids": sorted(missing),
            "missing_target_ids": sorted({
                str(value)
                for value in existing.get("missing_target_ids", [])
                if str(value)
            }),
            "expected_sensor_fingerprint": str(
                existing.get("expected_sensor_fingerprint")
                or _hash(sorted(_sensor_alert_sensor_refs(rule)))
            ),
            "recovery_possible": bool(existing.get("recovery_possible", True)),
            "requires_manual_retarget": bool(
                existing.get("requires_manual_retarget", False)
            ),
        }
        count += 1
    return count


def _enable_sensor_dependencies(data: dict[str, Any], aliases: set[str]) -> dict[str, int]:
    counts = {"smart_arm_resumed": 0, "sensor_alerts_resumed": 0}
    rules = data.get("sensor_manager", {}).get("recipes", {}).get("smart_arm_triggers", {}).get("rules", [])
    for rule in rules if isinstance(rules, list) else []:
        suspension = rule.get("dependency_suspension") if isinstance(rule, dict) else None
        if not isinstance(suspension, dict) or suspension.get("requires_manual_retarget"):
            continue
        missing = {str(value) for value in suspension.get("missing_sensor_ids", []) if str(value)} - aliases
        expected = str(suspension.get("expected_sensor_fingerprint") or "")
        if expected and expected != _hash(sorted(_smart_arm_sensor_refs(rule))):
            suspension.update({"recovery_possible": False, "requires_manual_retarget": True, "reason": "rule_changed_while_suspended"})
            continue
        suspension["missing_sensor_ids"] = sorted(missing)
        if not missing and not suspension.get("missing_target_ids"):
            rule.pop("dependency_suspension", None)
            counts["smart_arm_resumed"] += 1
    alerts = data.get("notifications", {}).get("sensor_alerts", {}).get("rules", [])
    for rule in alerts if isinstance(alerts, list) else []:
        suspension = rule.get("dependency_suspension") if isinstance(rule, dict) else None
        if not isinstance(suspension, dict) or suspension.get("requires_manual_retarget"):
            continue
        missing = {str(value) for value in suspension.get("missing_sensor_ids", []) if str(value)} - aliases
        expected = str(suspension.get("expected_sensor_fingerprint") or "")
        if expected and expected != _hash(sorted(_sensor_alert_sensor_refs(rule))):
            suspension.update({
                "recovery_possible": False,
                "requires_manual_retarget": True,
                "reason": "rule_changed_while_suspended",
            })
            continue
        suspension["missing_sensor_ids"] = sorted(missing)
        if not missing and not suspension.get("missing_target_ids"):
            rule.pop("dependency_suspension", None)
            counts["sensor_alerts_resumed"] += 1
    return counts


def _mark_sensor_dependency_attention(data: dict[str, Any], aliases: set[str]) -> None:
    collections = (
        data.get("sensor_manager", {}).get("recipes", {}).get("smart_arm_triggers", {}).get("rules", []),
        data.get("notifications", {}).get("sensor_alerts", {}).get("rules", []),
    )
    for rules in collections:
        for rule in rules if isinstance(rules, list) else []:
            suspension = rule.get("dependency_suspension") if isinstance(rule, dict) else None
            if not isinstance(suspension, dict):
                continue
            missing = {str(value) for value in suspension.get("missing_sensor_ids", []) if str(value)}
            if missing & aliases:
                suspension.update({
                    "reason": "sensor_purged",
                    "recovery_possible": False,
                    "requires_manual_retarget": True,
                })


def _fingerprint_members(value: Any) -> str:
    return _hash(value)


def _uses_managed_sensor(source: Any, sensor_id: str) -> bool:
    if not isinstance(source, dict):
        return False
    config = source.get("config") if isinstance(source.get("config"), dict) else {}
    return sensor_id in (source.get("managed_sensor_id"), config.get("managed_sensor_id"))


def _sos_sources(data: dict[str, Any]) -> list:
    security = data.get("security") if isinstance(data.get("security"), dict) else {}
    sos = security.get("sos") if isinstance(security.get("sos"), dict) else {}
    sources = sos.get("trigger_sources")
    return sources if isinstance(sources, list) else []


def _remove_purged_sensor_references(data: dict[str, Any], sensor_id: str) -> dict[str, int]:
    """Clear what exclusion kept, so a new sensor with this ID inherits nothing."""
    counts = {"modes": 0, "sos_sources": 0, "event_sources": 0}
    for mode in data.get("modes", {}).values():
        for field in ("excluded_sensors", "allow_open_sensors"):
            members = mode.get(field) if isinstance(mode, dict) else None
            if isinstance(members, list) and sensor_id in members:
                mode[field] = [value for value in members if value != sensor_id]
                counts["modes"] += 1
    external = data.get("sensor_manager", {}).get("external_event_sources")
    for name, sources in (("sos_sources", _sos_sources(data)), ("event_sources", external)):
        if isinstance(sources, list):
            kept = [source for source in sources if not _uses_managed_sensor(source, sensor_id)]
            counts[name] = len(sources) - len(kept)
            sources[:] = kept
    return counts


def _sensor_bindings(data: dict[str, Any], sensor_id: str) -> list[dict[str, Any]]:
    bindings: list[dict[str, Any]] = []
    for zone_id, zone in data.get("zones", {}).items():
        members = zone.get("sensors", []) if isinstance(zone, dict) else []
        if sensor_id in members:
            bindings.append({"kind": "zone", "owner_id": str(zone_id), "field": "sensors"})
    for mode_id, mode in data.get("modes", {}).items():
        if not isinstance(mode, dict):
            continue
        for field in ("sensors", "sensor_ids"):
            if sensor_id in (mode.get(field) or []):
                bindings.append({"kind": "mode", "owner_id": str(mode_id), "field": field})
    return bindings


def _detach_sensor(data: dict[str, Any], sensor_id: str) -> tuple[dict[str, Any], dict[str, int]]:
    sensors = data.get("sensor_manager", {}).get("sensors", {})
    row = sensors.get(sensor_id) if isinstance(sensors, dict) else None
    if not isinstance(row, dict):
        raise KeyError("lifecycle_resource_not_found")
    recovery_bindings = _sensor_bindings(data, sensor_id)
    aliases = _sensor_aliases(sensor_id, row)
    counts = {"zones": 0, "modes": 0, "sensor_alerts": 0, "recipes": 0, "smart_arm": 0}
    for binding in recovery_bindings:
        owners = data.get("zones" if binding["kind"] == "zone" else "modes", {})
        owner = owners.get(binding["owner_id"], {}) if isinstance(owners, dict) else {}
        members = owner.get(binding["field"], []) if isinstance(owner, dict) else []
        before = len(members) if isinstance(members, list) else 0
        if isinstance(members, list):
            owner[binding["field"]] = [value for value in members if str(value) != sensor_id]
            counts["zones" if binding["kind"] == "zone" else "modes"] += before - len(owner[binding["field"]])
    alert_bindings: list[dict[str, Any]] = []
    alerts = data.get("notifications", {}).get("sensor_alerts", {}).get("rules", [])
    for index, rule in enumerate(alerts if isinstance(alerts, list) else []):
        if not isinstance(rule, dict):
            continue
        removed_values = {
            field: [value for value in rule.get(field, []) if str(value) in aliases]
            for field in ("sensor_ids", "sensors")
            if isinstance(rule.get(field), list)
            and any(str(value) in aliases for value in rule.get(field, []))
        }
        scalar_value = rule.get("sensor_id")
        scalar_match = str(scalar_value or "") in aliases
        if removed_values or scalar_match:
            for field in removed_values:
                rule[field] = [value for value in rule[field] if str(value) not in aliases]
            if scalar_match:
                rule["sensor_id"] = ""
            remaining = {
                str(value)
                for field in ("sensor_ids", "sensors")
                for value in (rule.get(field) if isinstance(rule.get(field), list) else [])
                if str(value)
            }
            fingerprint_material = {
                "sensor_ids": rule.get("sensor_ids"),
                "sensors": rule.get("sensors"),
                "sensor_id": rule.get("sensor_id"),
            }
            alert_bindings.append({
                "kind": "sensor_alert",
                "owner_id": str(rule.get("id") or f"index:{index}"),
                "owner_index": index,
                "removed_values": copy.deepcopy(removed_values),
                "scalar_value": copy.deepcopy(scalar_value) if scalar_match else None,
                "expected_after_fingerprint": _fingerprint_members(fingerprint_material),
            })
            if remaining:
                continue
            suspension = rule.setdefault("dependency_suspension", {})
            missing = {str(v) for v in suspension.get("missing_sensor_ids", [])}
            missing.add(sensor_id)
            preserved = copy.deepcopy(suspension)
            preserved.update({
                "version": RECOVERY_VERSION,
                "reason": "resource_excluded",
                "missing_sensor_ids": sorted(missing),
                "missing_target_ids": sorted({str(v) for v in suspension.get("missing_target_ids", []) if str(v)}),
                "recovery_possible": True,
                "requires_manual_retarget": bool(suspension.get("requires_manual_retarget", False)),
                "since": str(suspension.get("since") or _now()),
            })
            rule["dependency_suspension"] = preserved
            counts["sensor_alerts"] += 1
    recipe_result = suspend_recipe_dependencies(
        data, target_ids=set(), entity_ids=aliases, now=_now(),
        reason="resource_excluded",
    )
    counts["recipes"] = int(recipe_result.get("suspended", 0))
    counts["smart_arm"] = _suspend_smart_arm_for_sensor(data, aliases)
    counts["sos_sources"] = sum(_uses_managed_sensor(source, sensor_id) for source in _sos_sources(data))
    snapshot = copy.deepcopy(row)
    sensors.pop(sensor_id, None)
    return ({
        "version": RECOVERY_VERSION,
        "resource": snapshot,
        "bindings": recovery_bindings + alert_bindings,
        "created_at": _now(),
    }, counts)


def _restore_sensor(data: dict[str, Any], sensor_id: str, recovery: dict[str, Any]) -> dict[str, Any]:
    sensors = data.setdefault("sensor_manager", {}).setdefault("sensors", {})
    if sensor_id in sensors:
        raise ValueError("lifecycle_restore_conflict")
    snapshot = copy.deepcopy(recovery.get("resource"))
    if not isinstance(snapshot, dict):
        raise ValueError("lifecycle_recovery_unavailable")
    snapshot["enabled"] = False
    sensors[sensor_id] = snapshot
    restored, conflicts = [], []
    for binding in recovery.get("bindings", []):
        if not isinstance(binding, dict):
            continue
        if binding.get("kind") == "sensor_alert":
            alerts = data.get("notifications", {}).get("sensor_alerts", {}).get("rules", [])
            rule = None
            if isinstance(alerts, list):
                owner_id = str(binding.get("owner_id") or "")
                rule = next((
                    item for item in alerts
                    if isinstance(item, dict) and str(item.get("id") or "") == owner_id
                ), None)
                if rule is None and owner_id.startswith("index:"):
                    index = binding.get("owner_index")
                    if isinstance(index, int) and 0 <= index < len(alerts) and isinstance(alerts[index], dict):
                        rule = alerts[index]
            if not isinstance(rule, dict):
                conflicts.append({**binding, "reason": "owner_missing"})
                continue
            material = {
                "sensor_ids": rule.get("sensor_ids"),
                "sensors": rule.get("sensors"),
                "sensor_id": rule.get("sensor_id"),
            }
            if _fingerprint_members(material) != binding.get("expected_after_fingerprint"):
                conflicts.append({**binding, "reason": "owner_edited_while_excluded"})
                # The administrator changed this rule after exclusion.  Keep
                # the dependency fail-closed: enabling the restored sensor
                # must not clear the suspension and silently reactivate a
                # rule whose original binding was deliberately not restored.
                suspension = (
                    rule.get("dependency_suspension")
                    if isinstance(rule.get("dependency_suspension"), dict)
                    else {}
                )
                missing = {
                    str(value)
                    for value in suspension.get("missing_sensor_ids", [])
                    if str(value)
                }
                missing.add(sensor_id)
                rule["dependency_suspension"] = {
                    **copy.deepcopy(suspension),
                    "version": RECOVERY_VERSION,
                    "reason": "rule_changed_while_suspended",
                    "missing_sensor_ids": sorted(missing),
                    "recovery_possible": False,
                    "requires_manual_retarget": True,
                }
                continue
            removed_values = binding.get("removed_values")
            if not isinstance(removed_values, dict):
                # Version-1 records created before alias-aware recovery stored
                # only field names and always represented the stable sensor ID.
                removed_values = {
                    field: [sensor_id]
                    for field in binding.get("list_fields", [])
                    if isinstance(field, str)
                }
            for field, values in removed_values.items():
                members = rule.get(field)
                if not isinstance(members, list) or not isinstance(values, list):
                    continue
                for value in values:
                    if value not in members:
                        members.append(value)
            if binding.get("scalar_value") is not None:
                rule["sensor_id"] = binding.get("scalar_value")
            elif binding.get("scalar_field"):
                rule["sensor_id"] = sensor_id
            restored.append(binding)
            continue
        owners = data.get("zones" if binding.get("kind") == "zone" else "modes", {})
        owner = owners.get(str(binding.get("owner_id"))) if isinstance(owners, dict) else None
        members = owner.setdefault(str(binding.get("field")), []) if isinstance(owner, dict) else None
        if isinstance(members, list):
            if sensor_id not in members:
                members.append(sensor_id)
            restored.append(binding)
        elif binding.get("owner_id") != SOS_ZONE:
            conflicts.append({**binding, "reason": "owner_missing"})
        # The hidden SOS zone is rebuilt from the SOS sources instead.
    return {
        "restored_bindings": restored,
        "conflicts": conflicts,
        "manual_dependencies": (
            [{"kind": "sensor_alert", "reason": "enable_sensor_before_resume"}]
            if any(binding.get("kind") == "sensor_alert" for binding in restored)
            else []
        ),
    }


def allowed_operations(row: dict[str, Any]) -> list[str]:
    state = str(row.get("lifecycle_state") or "active")
    if state == "active":
        return (["disable"] if bool(row.get("enabled", False)) else ["enable"]) + ["exclude"]
    if state == "excluded":
        return ["restore", "purge"]
    if state == "suppressed":
        return ["forget"]
    return []


def _navigation_for(kind: str) -> str:
    return {
        "alarm_sensor": "devices/alarm_sensors",
        "action_target": "devices/alarm_actions",
        "event_source": "devices/event_sources",
        "notification_target": "devices/notification_devices",
        "credential_reader": "credential_manager/readers",
    }.get(kind, "devices/lifecycle")


def build_catalog(data: dict[str, Any]) -> dict[str, Any]:
    # Catalog generation is read-only. Canonical storage normally already has
    # the registry, while a copy also lets diagnostics safely project legacy
    # data without altering the caller.
    snapshot = copy.deepcopy(data)
    registry = ensure_resource_lifecycle(snapshot)
    rows: list[dict[str, Any]] = []
    for key, row in registry["records"].items():
        if not isinstance(row, dict):
            continue
        live = _find_live(snapshot, str(row.get("resource_type")), str(row.get("resource_id")))
        if live is not None and specialized_owner(snapshot, live):
            continue
        state = str(row.get("lifecycle_state") or "active")
        if (
            str(row.get("resource_type") or "") == "notification_target"
            and state == "excluded"
            and live is None
        ):
            continue
        rows.append({
            "resource_key": key,
            "resource_type": row.get("resource_type"),
            "resource_id": row.get("resource_id"),
            "name": row.get("name"),
            "lifecycle_state": state,
            "enabled": bool(row.get("enabled", False)) if state == "active" else False,
            "availability": "unknown",
            "source_provider": row.get("source_provider"),
            "revision": int(row.get("revision", 1)),
            "dependency_health": row.get("dependency_health") or "ok",
            "allowed_operations": allowed_operations(row),
            "navigation_target": _navigation_for(str(row.get("resource_type"))),
        })
    for key, row in registry["tombstones"].items():
        if not isinstance(row, dict):
            continue
        rows.append({
            "resource_key": key,
            "resource_type": row.get("resource_type"),
            "resource_id": row.get("resource_id"),
            "name": row.get("name") or row.get("resource_id"),
            "lifecycle_state": "suppressed",
            "enabled": False,
            "availability": "unknown",
            "source_provider": row.get("source_provider"),
            "revision": int(row.get("revision", 1)),
            "dependency_health": "needs_attention" if row.get("needs_attention") else "ok",
            "allowed_operations": ["forget"],
            "navigation_target": _navigation_for(str(row.get("resource_type"))),
        })
    counts = {state: sum(1 for row in rows if row["lifecycle_state"] == state) for state in LIFECYCLE_STATES}
    counts["needs_attention"] = sum(1 for row in rows if row["dependency_health"] == "needs_attention")
    return {
        "version": REGISTRY_VERSION,
        "resources": sorted(rows, key=lambda row: (str(row["resource_type"]), str(row["name"]).lower())),
        "counts": counts,
    }


def _apply_one(data: dict[str, Any], operation: dict[str, Any]) -> dict[str, Any]:
    registry = ensure_resource_lifecycle(data)
    kind = str(operation.get("resource_type") or "")
    identity = str(operation.get("resource_id") or "")
    action = str(operation.get("action") or "").lower()
    key = resource_key(kind, identity)
    if action not in OPERATIONS:
        raise ValueError("invalid_lifecycle_action")
    row = registry["records"].get(key)
    tombstone = registry["tombstones"].get(key)
    if (
        action == "purge"
        and kind == "notification_target"
        and not isinstance(row, dict)
    ):
        return {
            "resource_key": key,
            "action": action,
            "already_removed": True,
            "tombstone_created": False,
        }
    if action == "forget":
        if not isinstance(tombstone, dict):
            raise ValueError("lifecycle_resource_not_suppressed")
        expected = operation.get("expected_revision")
        if expected is not None and int(expected) != int(tombstone.get("revision", 1)):
            raise ValueError("lifecycle_resource_revision_stale")
        if str(tombstone.get("resource_type") or "") == "notification_target":
            legacy = data.get("notifications", {}).get("device_discovery_tombstones", {})
            if isinstance(legacy, dict):
                source_identity = str(tombstone.get("source_identity") or "").lower()
                for legacy_id, legacy_row in list(legacy.items()):
                    keys = {
                        str(value or "").lower()
                        for value in (legacy_row.get("match_keys", []) if isinstance(legacy_row, dict) else [])
                    }
                    if str(legacy_id) == identity or any(
                        value.endswith(f":{identity.lower()}")
                        or (source_identity and value.endswith(f":{source_identity}"))
                        for value in keys
                    ):
                        legacy.pop(legacy_id, None)
        registry["tombstones"].pop(key, None)
        return {"resource_key": key, "action": action, "forgotten": True}
    if not isinstance(row, dict):
        raise KeyError("lifecycle_resource_not_found")
    expected = operation.get("expected_revision")
    if expected is not None and int(expected) != int(row.get("revision", 1)):
        raise ValueError("lifecycle_resource_revision_stale")
    live = _find_live(data, kind, identity)
    if live is not None and specialized_owner(data, live):
        raise ValueError("lifecycle_resource_specialized_owner")
    state = str(row.get("lifecycle_state") or "active")
    details: dict[str, Any] = {}

    if action == "enable":
        if state != "active" or not isinstance(live, dict):
            raise ValueError("lifecycle_resource_not_active")
        if bool(row.get("enabled", False)):
            raise ValueError("lifecycle_resource_already_enabled")
        live["enabled"] = True
        row["enabled"] = True
        if kind == "action_target":
            entity_id = str(live.get("entity_id") or row.get("source_identity") or identity)
            details["dependencies"] = reconcile_recipe_dependencies(
                data, restored_target_ids={identity}, restored_entity_ids={entity_id}
            )
        elif kind == "alarm_sensor":
            aliases = _sensor_aliases(identity, live)
            details["dependencies"] = {
                **_enable_sensor_dependencies(data, aliases),
                "recipes": reconcile_recipe_dependencies(data, restored_entity_ids=aliases),
            }
        elif kind == "notification_target":
            affected = sensor_alert_rule_ids_for_notification_target(data, identity)
            details["dependencies"] = reconcile_sensor_alert_dependency_suspensions(
                data,
                now=_now(),
                affected_rule_ids=affected,
            )
        elif kind == "credential_reader":
            # Credential Manager keeps a compatibility lifecycle field in the
            # reader record.  A restored reader is deliberately `disabled`;
            # common Enable must transition that field too or the catalog says
            # enabled while every presentation is still rejected at runtime.
            live["lifecycle_state"] = "active"
    elif action == "disable":
        if state != "active" or not isinstance(live, dict):
            raise ValueError("lifecycle_resource_not_active")
        if not bool(row.get("enabled", False)):
            raise ValueError("lifecycle_resource_already_disabled")
        live["enabled"] = False
        row["enabled"] = False
        if kind == "action_target":
            entity_id = str(live.get("entity_id") or row.get("source_identity") or identity)
            details["dependencies"] = suspend_recipe_dependencies(
                data,
                target_ids={identity},
                entity_ids={entity_id},
                now=_now(),
                reason="resource_disabled",
            )
        elif kind == "alarm_sensor":
            aliases = _sensor_aliases(identity, live)
            details["dependencies"] = {
                "recipes": suspend_recipe_dependencies(
                    data,
                    target_ids=set(),
                    entity_ids=aliases,
                    now=_now(),
                    reason="sensor_disabled",
                ),
                "smart_arm_suspended": _suspend_smart_arm_for_sensor(data, aliases),
                "sensor_alerts_suspended": _suspend_sensor_alerts_for_sensor(
                    data, identity, aliases
                ),
            }
        elif kind == "notification_target":
            affected = sensor_alert_rule_ids_for_notification_target(data, identity)
            details["dependencies"] = reconcile_sensor_alert_dependency_suspensions(
                data,
                now=_now(),
                affected_rule_ids=affected,
                missing_target_id=identity,
            )
        elif kind == "credential_reader":
            live["lifecycle_state"] = "disabled"
    elif action == "exclude":
        if state != "active":
            raise ValueError("lifecycle_resource_not_active")
        if kind == "notification_target":
            details["detached"] = exclude_notification_target(data, identity, excluded_at=_now())
            live = _find_live(data, kind, identity)
            recovery = copy.deepcopy(live.get("exclusion_recovery")) if isinstance(live, dict) else None
        elif kind == "alarm_sensor":
            recovery, counts = _detach_sensor(data, identity)
            details["detached"] = counts
        elif kind in {"action_target", "event_source"}:
            if not isinstance(live, dict):
                raise KeyError("lifecycle_resource_not_found")
            entity_id = str(live.get("entity_id") or identity)
            if kind == "event_source":
                subtype, collection, exact = _event_source_location(data, identity)
                recovery = {"version": RECOVERY_VERSION, "resource": copy.deepcopy(exact), "resource_subtype": subtype, "created_at": _now()}
                collection.remove(exact)
                details["detached"] = {"event_sources": 1}
            else:
                recovery = {"version": RECOVERY_VERSION, "resource": copy.deepcopy(live), "created_at": _now()}
                details["detached"] = detach_discovered_entity_links(data, kind, entity_id)
            exclude_discovered_entity(
                data, kind, entity_id, name=row.get("name"),
                linked_target_ids=[identity],
                linked_targets=[live] if kind == "action_target" else [],
            )
            if kind == "action_target":
                details["dependencies"] = suspend_recipe_dependencies(
                    data, target_ids={identity}, entity_ids={entity_id},
                    now=_now(), reason="resource_excluded",
                )
        elif kind == "credential_reader":
            if not isinstance(live, dict):
                raise KeyError("lifecycle_resource_not_found")
            recovery = {
                "version": RECOVERY_VERSION,
                "resource": copy.deepcopy(live),
                "manual_dependencies": [{"kind": "reader_authority", "reason": "manual_reapproval_required"}],
                "created_at": _now(),
            }
            live.update({"enabled": False, "lifecycle_state": "removed", "removed_at": _now()})
            identity_registry = data.get("credential_identity", {})
            for collection in ("reader_bindings", "reader_overrides"):
                for binding in identity_registry.get(collection, []) if isinstance(identity_registry, dict) else []:
                    if isinstance(binding, dict) and str(binding.get("reader_id")) == identity:
                        binding.update({
                            "enabled": False,
                            "orphaned": True,
                            "orphan_reason": "reader_removed",
                        })
            if isinstance(identity_registry, dict):
                identity_registry["pending_actions"] = [
                    item for item in identity_registry.get("pending_actions", [])
                    if not isinstance(item, dict) or str(item.get("reader_id")) != identity
                ]
        row.update({
            "lifecycle_state": "excluded", "enabled": False,
            "excluded_at": _now(), "exclusion_reason": "user_excluded",
            "exclusion_recovery": recovery,
        })
    elif action == "restore":
        if state != "excluded":
            raise ValueError("lifecycle_resource_not_excluded")
        recovery = row.get("exclusion_recovery") if isinstance(row.get("exclusion_recovery"), dict) else {}
        if kind == "notification_target":
            details.update(restore_notification_target(data, identity, restored_at=_now()))
        elif kind == "alarm_sensor":
            details.update(_restore_sensor(data, identity, recovery))
        elif kind in {"action_target", "event_source"}:
            snapshot = copy.deepcopy(recovery.get("resource"))
            if not isinstance(snapshot, dict):
                raise ValueError("lifecycle_recovery_unavailable")
            entity_id = str(snapshot.get("entity_id") or row.get("source_identity") or identity)
            existing_live = _find_live(data, kind, identity)
            if isinstance(existing_live, dict):
                raise ValueError("lifecycle_restore_conflict")
            if kind == "action_target":
                targets = data.get("device_capability_registry", {}).get("registered_targets", {})
                endpoint_in_use = any(
                    isinstance(item, dict)
                    and str(item.get("entity_id") or "") == entity_id
                    for item in (targets.values() if isinstance(targets, dict) else [])
                )
            else:
                manager = data.setdefault("sensor_manager", {})
                subtype = str(recovery.get("resource_subtype") or "external_event_source")
                sources = manager.setdefault("recipes", {}).setdefault("input_adapters", []) if subtype == "input_adapter" else manager.setdefault("external_event_sources", [])
                endpoint_in_use = any(isinstance(item, dict) and str(item.get("entity_id") or "") == entity_id for item in (sources if isinstance(sources, list) else []))
                if subtype == "input_adapter":
                    target_sensor_id = str(snapshot.get("target_sensor_id") or "")
                    sensors = manager.get("sensors", {})
                    if target_sensor_id and (not isinstance(sensors, dict) or target_sensor_id not in sensors):
                        raise ValueError("lifecycle_restore_owner_missing")
            if endpoint_in_use:
                raise ValueError("lifecycle_restore_endpoint_conflict")
            try:
                restore_discovered_entity(data, kind, entity_id)
            except KeyError:
                _LOGGER.debug(
                    "Lifecycle restore had no legacy discovery exclusion to remove "
                    "kind=%s entity_id=%s",
                    kind,
                    entity_id,
                )
            snapshot["enabled"] = False
            if kind == "action_target":
                data.setdefault("device_capability_registry", {}).setdefault("registered_targets", {})[identity] = snapshot
            else:
                sources.append(snapshot)
            details["manual_dependencies"] = []
        elif kind == "credential_reader":
            snapshot = copy.deepcopy(recovery.get("resource"))
            if not isinstance(snapshot, dict):
                raise ValueError("lifecycle_recovery_unavailable")
            # Delivery-style relationships may be recovered automatically,
            # but a reader's authentication/direct-action authority may not.
            # Restore it as identity-only and require an administrator to
            # deliberately approve trust, bindings, and overrides again.
            snapshot.update({
                "enabled": False,
                "lifecycle_state": "disabled",
                "removed_at": None,
                "trust_level": "identity_only",
                "security_capability": "identity_only",
                "direct_action": None,
                "authorization_policy": {
                    "behavior": "identify_only",
                    "trust_level": "identity_only",
                },
            })
            readers = data.setdefault("credential_identity", {}).setdefault("readers", [])
            readers[:] = [item for item in readers if not isinstance(item, dict) or str(item.get("reader_id")) != identity]
            readers.append(snapshot)
            details["manual_dependencies"] = recovery.get("manual_dependencies", [])
        row.update({
            "lifecycle_state": "active", "enabled": False,
            "excluded_at": None, "exclusion_reason": None,
            "exclusion_recovery": None,
        })
    elif action == "purge":
        if state != "excluded":
            raise ValueError("lifecycle_resource_not_excluded")
        if kind == "notification_target":
            try:
                details.update(purge_notification_target(data, identity, purged_at=_now()))
            except KeyError:
                details["already_removed"] = True
                details["tombstone_created"] = False
        elif kind in {"action_target", "event_source"}:
            entity_id = str(row.get("source_identity") or identity)
            try:
                purge_discovered_entity(data, kind, entity_id)
            except KeyError:
                _LOGGER.debug(
                    "Lifecycle purge had no legacy discovery record to remove "
                    "kind=%s entity_id=%s",
                    kind,
                    entity_id,
                )
            if kind == "action_target":
                details["dependencies"] = reconcile_recipe_dependencies(
                    data, purged_target_ids={identity}, purged_entity_ids={entity_id}
                )
        elif kind == "credential_reader":
            identity_registry = data.setdefault("credential_identity", {})
            identity_registry["readers"] = [item for item in identity_registry.get("readers", []) if not isinstance(item, dict) or str(item.get("reader_id")) != identity]
            identity_registry["reader_bindings"] = [item for item in identity_registry.get("reader_bindings", []) if not isinstance(item, dict) or str(item.get("reader_id")) != identity]
        elif kind == "alarm_sensor":
            recovery = row.get("exclusion_recovery") if isinstance(row.get("exclusion_recovery"), dict) else {}
            snapshot = recovery.get("resource") if isinstance(recovery, dict) else {}
            aliases = _sensor_aliases(identity, snapshot if isinstance(snapshot, dict) else None)
            details["dependencies"] = reconcile_recipe_dependencies(
                data, purged_target_ids=set(), purged_entity_ids=aliases
            )
            _mark_sensor_dependency_attention(data, aliases)
            details["removed"] = _remove_purged_sensor_references(data, identity)
        registry["records"].pop(key, None)
        registry["tombstones"][key] = {
            "version": 1, "resource_type": kind, "resource_id": identity,
            "name": row.get("name"), "source_provider": row.get("source_provider"),
            "source_identity": row.get("source_identity"),
            "source_fingerprint": row.get("source_fingerprint"),
            "revision": int(row.get("revision", 1)) + 1,
            "suppressed_at": _now(),
            "needs_attention": bool(details.get("dependencies", {}).get("needs_attention")),
        }
        return {"resource_key": key, "action": action, **details}
    if key in registry["records"]:
        registry["records"][key]["revision"] = int(row.get("revision", 1)) + 1
        registry["records"][key]["updated_at"] = _now()
    return {"resource_key": key, "action": action, **details}


def dependency_fingerprint(data: dict[str, Any], operations: list[dict[str, Any]]) -> str:
    keys = sorted(
        resource_key(item.get("resource_type"), item.get("resource_id"))
        for item in operations
    )
    # Fingerprinting is an authorization/read operation.  It must never run a
    # migration or otherwise mutate the live configuration before apply.
    snapshot = copy.deepcopy(data)
    registry = ensure_resource_lifecycle(snapshot)
    volatile_keys = {
        "runtime", "recent_alerts", "last_run", "last_result", "last_tested",
        "last_seen", "last_triggered", "last_activity", "runtime_status",
        # Lifecycle projection and recovery bookkeeping timestamps are
        # regenerated when legacy/current records are materialized on a
        # read-only snapshot. They do not change operation authority.
        "created_at", "updated_at", "completed_at", "excluded_at",
        "suppressed_at", "suspended_at", "since",
    }

    def configuration_only(value: Any) -> Any:
        if isinstance(value, dict):
            return {
                key: configuration_only(item)
                for key, item in value.items()
                if str(key) not in volatile_keys
            }
        if isinstance(value, list):
            return [configuration_only(item) for item in value]
        return value

    material = configuration_only({
        "keys": keys,
        "records": {
            key: registry["records"].get(key) or registry["tombstones"].get(key)
            for key in keys
        },
        "zones": snapshot.get("zones", {}),
        "modes": snapshot.get("modes", {}),
        "sensor_manager": {
            "sensors": snapshot.get("sensor_manager", {}).get("sensors", {}),
            "external_event_sources": snapshot.get("sensor_manager", {}).get("external_event_sources", []),
            "input_adapters": snapshot.get("sensor_manager", {}).get("recipes", {}).get("input_adapters", []),
        },
        "device_capabilities": snapshot.get("device_capability_registry", {}),
        "recipes": snapshot.get("sensor_manager", {}).get("recipes", {}),
        "notifications": {
            "groups": snapshot.get("notifications", {}).get("groups", {}),
            "rules": snapshot.get("notifications", {}).get("rules", {}),
            "sensor_alerts": snapshot.get("notifications", {}).get("sensor_alerts", {}),
        },
        "credential_identity": {
            "readers": snapshot.get("credential_identity", {}).get("readers", []),
            "reader_bindings": snapshot.get("credential_identity", {}).get("reader_bindings", []),
            "reader_overrides": snapshot.get("credential_identity", {}).get("reader_overrides", []),
        },
        "security": snapshot.get("security", {}),
        "escalation": snapshot.get("escalation", {}),
    })
    return _hash(material)


class UnifiedLifecycleManager:
    """Create short-lived previews and reapply them to current canonical data."""

    def __init__(self) -> None:
        self._secret = secrets.token_bytes(32)
        self._previews: dict[str, dict[str, Any]] = {}

    def preview(
        self,
        data: dict[str, Any],
        operations: list[dict[str, Any]],
        *,
        config_revision: int,
        actor_id: str = "",
    ) -> dict[str, Any]:
        if not isinstance(operations, list) or not 1 <= len(operations) <= 50:
            raise ValueError("lifecycle_operation_count_invalid")
        operation_keys = [
            resource_key(item.get("resource_type"), item.get("resource_id"))
            for item in operations
            if isinstance(item, dict)
        ]
        if len(operation_keys) != len(operations):
            raise ValueError("invalid_lifecycle_operation")
        if len(set(operation_keys)) != len(operation_keys):
            raise ValueError("duplicate_lifecycle_resource_operation")
        now = datetime.now(timezone.utc)
        self._previews = {
            key: value for key, value in self._previews.items()
            if isinstance(value, dict) and value.get("expires_at") > now
        }
        while len(self._previews) >= MAX_RETAINED_PREVIEWS:
            oldest = min(
                self._previews,
                key=lambda key: self._previews[key]["expires_at"],
            )
            self._previews.pop(oldest, None)
        clone = copy.deepcopy(data)
        fingerprint = dependency_fingerprint(data, operations)
        results = [_apply_one(clone, item) for item in operations]
        expires_at = datetime.now(timezone.utc) + timedelta(
            seconds=PREVIEW_TTL_SECONDS
        )
        nonce = secrets.token_urlsafe(24)
        signature = hmac.new(
            self._secret,
            f"{nonce}:{config_revision}:{fingerprint}:{actor_id}".encode(),
            hashlib.sha256,
        ).hexdigest()
        token = f"{nonce}.{signature}"
        self._previews[token] = {
            "expires_at": expires_at,
            "config_revision": int(config_revision),
            "fingerprint": fingerprint,
            "operations": copy.deepcopy(operations),
            "results": results,
            "actor_id": str(actor_id or ""),
        }
        return {
            "preview_token": token,
            "expires_at": expires_at.isoformat(timespec="seconds"),
            "configuration_revision": int(config_revision),
            "dependency_fingerprint": fingerprint,
            "results": results,
        }

    def consume(
        self,
        token: str,
        data: dict[str, Any],
        *,
        config_revision: int,
        actor_id: str = "",
        consume: bool = True,
    ) -> tuple[dict[str, Any], list[dict[str, Any]]]:
        token = str(token or "")
        preview = (
            self._previews.pop(token, None)
            if consume
            else self._previews.get(token)
        )
        if not isinstance(preview, dict):
            raise ValueError("lifecycle_preview_invalid")
        if preview["expires_at"] <= datetime.now(timezone.utc):
            if not consume:
                self._previews.pop(token, None)
            raise ValueError("lifecycle_preview_expired")
        if not hmac.compare_digest(str(preview.get("actor_id") or ""), str(actor_id or "")):
            if not consume:
                self._previews.pop(token, None)
            raise ValueError("lifecycle_preview_actor_mismatch")
        # The global panel revision also advances for unrelated background
        # settings saves. Treating any such advance as a conflict made an
        # otherwise unchanged confirmation fail intermittently. Relevant
        # safety is provided by signed resource revisions and the complete
        # configuration-only dependency fingerprint below.
        if dependency_fingerprint(data, preview["operations"]) != preview["fingerprint"]:
            if not consume:
                self._previews.pop(token, None)
            raise ValueError("lifecycle_preview_stale")
        # Reapply to the current authoritative configuration after all token,
        # revision, and dependency checks. Keeping a preview-time snapshot
        # would roll back unrelated state and audit updates made before apply.
        clone = copy.deepcopy(data)
        results = [_apply_one(clone, item) for item in preview["operations"]]
        return clone, results

    def discard_preview(self, token: str) -> None:
        """Consume a prepared preview after its configuration commit succeeds."""
        self._previews.pop(str(token or ""), None)


def resource_is_suppressed(
    data: dict[str, Any],
    resource_type: str,
    *,
    resource_id: str = "",
    source_identity: str = "",
    source_provider: str = "",
) -> bool:
    registry = data.get("resource_lifecycle") if isinstance(data, dict) else None
    if not isinstance(registry, dict):
        registry = ensure_resource_lifecycle(copy.deepcopy(data if isinstance(data, dict) else {}))
    wanted = {str(resource_id).strip(), str(source_identity).strip()}
    for row in registry["tombstones"].values():
        if not isinstance(row, dict) or row.get("resource_type") != resource_type:
            continue
        if source_provider and row.get("source_provider") not in {
            source_provider,
            None,
            "",
        }:
            continue
        if wanted.intersection(
            {
                str(row.get("resource_id") or ""),
                str(row.get("source_identity") or ""),
            }
        ):
            return True
    return False


def specialized_parity_report(data: dict[str, Any]) -> dict[str, Any]:
    """Read-only ownership audit; this never mutates either subsystem."""
    common = ensure_resource_lifecycle(copy.deepcopy(data))
    leaks = []
    for key, row in common["records"].items():
        live = _find_live(
            data,
            str(row.get("resource_type")),
            str(row.get("resource_id")),
        )
        owner = specialized_owner(data, live) if isinstance(live, dict) else None
        if owner:
            leaks.append({"resource_key": key, **owner})
    orphaned = []
    owner_claims: dict[tuple[str, str, str], list[dict[str, str]]] = {}
    managed_ids, _managed_ha_ids = _managed_esphome_ids(data)
    paired = data.get("rf_bridge", {}).get("paired_sensors", {})
    paired_ids = set(paired) if isinstance(paired, dict) else set()
    for kind, identity, row, _provider, _source in _iter_live(data):
        declared = str(
            row.get("source_owner_type") or row.get("owner_type") or ""
        )
        owner = specialized_owner(data, row)
        if owner:
            claim = (owner["owner_type"], owner["owner_id"], kind)
            owner_claims.setdefault(claim, []).append({
                "resource_type": kind, "resource_id": identity,
            })
        explicit_esphome_id = str(
            row.get("managed_device_id")
            or row.get("owner_managed_device_id")
            or (row.get("source_binding") or {}).get("managed_device_id")
            or ((row.get("source_binding") or {}).get("device_id") if str(row.get("source_type") or "") == "esphome" else "")
            or ""
        ) if isinstance(row.get("source_binding") or {}, dict) else ""
        explicit_rf_id = str(
            row.get("rf_bridge_sensor_id")
            or row.get("paired_sensor_id")
            or (row.get("sensor_id") if str(row.get("origin") or "") == "integrated_rf_bridge" else "")
            or ""
        )
        missing_explicit_owner = (
            bool(explicit_esphome_id) and explicit_esphome_id not in managed_ids
        ) or (
            bool(explicit_rf_id) and explicit_rf_id not in paired_ids
        )
        if (declared in SPECIALIZED_OWNER_TYPES or missing_explicit_owner) and not owner:
            orphaned.append(
                {
                    "resource_type": kind,
                    "resource_id": identity,
                    "declared_owner_type": declared or (
                        "esphome_manager" if explicit_esphome_id else "integrated_rf_bridge"
                    ),
                }
            )
    duplicates = [
        {
            "owner_type": claim[0],
            "owner_id": claim[1],
            "resource_type": claim[2],
            "resources": rows,
        }
        for claim, rows in owner_claims.items()
        if len(rows) > 1
    ]
    return {
        "ok": not leaks and not orphaned and not duplicates,
        "common_registry_leaks": leaks,
        "orphaned_derived_records": orphaned,
        "duplicate_derived_records": duplicates,
    }
