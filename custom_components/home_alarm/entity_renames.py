"""entity_renames.py: keep RUBISE pointing at a Home Assistant entity that is renamed.

Sensors, alert rules, cameras, recipes and actions store the entity ID they
use. Changing that ID in Home Assistant used to leave the stored one behind, so
the sensor silently stopped protecting. Home Assistant reports every such
change with the old and the new ID, and this module applies it to the saved
configuration in one transaction, then restarts the listeners involved.
"""

from __future__ import annotations

import asyncio
import logging
import re

from .resource_lifecycle import (
    _hash as _sensor_fingerprint,
    _sensor_alert_sensor_refs,
    _smart_arm_sensor_refs,
)
from .storage_transaction import capture_containers, storage_config_transaction

_LOGGER = logging.getLogger(__name__)

EVENT_ENTITY_REGISTRY_UPDATED = "entity_registry_updated"
_RETRY_DELAYS_SECONDS = (30, 120, 600)

# Saved sections that can name a Home Assistant entity, with the panel domains
# to refresh. History and the audit log keep the ID that was true at the time.
_CONFIG_DOMAINS = {
    "sensor_manager": {"sensors", "recipes"},
    "camera_registry": {"sensors"},
    "device_capability_registry": {"devices"},
    "notifications": {"notifications", "sensor_alerts"},
    "security": {"sos"},
    "escalation": {"notifications"},
    "modes": {"modes"},
    "zones": {"zones"},
    "users": {"users"},
    "credential_identity": {"devices"},
    "arming_policy": {"system"},
    "compatibility": {"system"},
    "resource_lifecycle": {"devices"},
}
_ENTITY_FIELD_RE = re.compile(r"(?:^|_)entit(?:y|ies)(?:_ids?)?$")
# Fields that hold either a RUBISE sensor ID or an entity ID. A RUBISE sensor
# ID never has the "domain.name" form, so only entity IDs can match here.
_REFERENCE_FIELDS = frozenset({
    "source_ref", "source_id", "sensor_id", "sensor_ids", "sensors",
    "missing_sensor_ids", "required_clear_sensors", "no_motion_sensors",
})
# Records of what someone removed from discovery are looked up by their old ID.
_SKIPPED_FIELDS = frozenset({"discovery_exclusions", "history"})


def _is_reference(parent: str, field: str) -> bool:
    return bool(
        _ENTITY_FIELD_RE.search(field)
        or field in _REFERENCE_FIELDS
        or parent == "controls"  # Camera movement buttons, by direction.
        or (parent == "source" and field == "id")
    )


def _rewrite(value, old: str, new: str, path: str, parent: str, field: str, changes: list) -> None:
    """Replace the entity ID in place, only in fields that refer to an entity.

    Identifiers such as ``target_id`` keep their value even when they were made
    from the old entity ID, because other records point at them.
    """
    if isinstance(value, dict):
        for key, item in list(value.items()):
            name = str(key)
            if name in _SKIPPED_FIELDS:
                continue
            item_path = f"{path}.{name}"
            if isinstance(item, str):
                if item == old and _is_reference(field, name):
                    value[key] = new
                    changes.append({"path": item_path, "before": old, "after": new})
            else:
                _rewrite(item, old, new, item_path, field, name, changes)
        return
    if not isinstance(value, list):
        return
    if old in value and _is_reference(parent, field):
        replaced = []
        for item in value:
            item = new if item == old else item
            if item != new or new not in replaced:
                replaced.append(item)
        value[:] = replaced
        changes.append({"path": path, "before": old, "after": new})
    for index, item in enumerate(value):
        if isinstance(item, (dict, list)):
            _rewrite(item, old, new, f"{path}[{index}]", parent, field, changes)


def _implicit_targets(data: dict, old: str):
    """Yield targets that name their entity only through their own ID."""
    for section, collection in (
        ("notifications", "devices"),
        ("device_capability_registry", "registered_targets"),
    ):
        rows = data.get(section)
        rows = rows.get(collection) if isinstance(rows, dict) else None
        row = rows.get(old) if isinstance(rows, dict) else None
        if isinstance(row, dict) and not row.get("entity_id"):
            yield f"{section}.{collection}.{old}.entity_id", row


def _suspended_rules(data: dict):
    """Yield paused rules whose saved fingerprint still matches their sensors."""
    recipes = (data.get("sensor_manager") or {}).get("recipes") or {}
    smart_arm = (recipes.get("smart_arm_triggers") or {}).get("rules")
    alerts = ((data.get("notifications") or {}).get("sensor_alerts") or {}).get("rules")
    for rules, references in (
        (smart_arm, _smart_arm_sensor_refs), (alerts, _sensor_alert_sensor_refs),
    ):
        for rule in rules if isinstance(rules, list) else ():
            suspension = rule.get("dependency_suspension") if isinstance(rule, dict) else None
            if (
                isinstance(suspension, dict)
                and suspension.get("expected_sensor_fingerprint")
                == _sensor_fingerprint(sorted(references(rule)))
            ):
                yield rule, references


def _drop_new_discovery(data: dict, new: str, targets: list) -> None:
    """Remove the copy that discovery made of a renamed target, if still unused."""
    devices = (data.get("notifications") or {}).get("devices")
    if not isinstance(devices, dict):
        return
    copy = devices.get(new)
    if (
        isinstance(copy, dict)
        and copy.get("auto_discovered") is True
        and copy.get("enabled") is not True
        and any(row is not copy and row in targets for row in devices.values())
    ):
        devices.pop(new)


def rename_entity_references(data: dict, old: str, new: str) -> tuple[list[dict], set[str]]:
    """Point the saved configuration at a renamed entity; return what changed."""
    if not old or not new or old == new:
        return [], set()
    changes: list[dict] = []
    domains: set[str] = set()
    suspended = list(_suspended_rules(data))
    devices = (data.get("notifications") or {}).get("devices")
    targets = [
        row for key, row in (devices.items() if isinstance(devices, dict) else ())
        if isinstance(row, dict) and str(row.get("entity_id") or key) == old
    ]
    for path, row in list(_implicit_targets(data, old)):
        row["entity_id"] = new
        changes.append({"path": path, "before": old, "after": new})
        domains |= _CONFIG_DOMAINS[path.partition(".")[0]]
    for section, section_domains in _CONFIG_DOMAINS.items():
        before = len(changes)
        root = data.get(section)
        if section == "resource_lifecycle":
            # A removed sensor can be restored, so its saved copy follows too.
            # Other removed items are found again by the ID they had then.
            removed = root.get("tombstones") if isinstance(root, dict) else None
            root = {
                key: row.get("exclusion_recovery") for key, row in removed.items()
                if isinstance(row, dict) and row.get("resource_type") == "alarm_sensor"
            } if isinstance(removed, dict) else None
        _rewrite(root, old, new, section, "", section, changes)
        if len(changes) > before:
            domains |= section_domains
    for rule, references in suspended:
        rule["dependency_suspension"]["expected_sensor_fingerprint"] = _sensor_fingerprint(
            sorted(references(rule))
        )
    if targets:
        _drop_new_discovery(data, new, targets)
    return changes, domains


class EntityRenameManager:
    """Apply Home Assistant entity renames to the configuration, in order."""

    def __init__(self, hass, storage, domain_data: dict) -> None:
        self._hass = hass
        self._storage = storage
        self._domain_data = domain_data
        self._pending: list[tuple[str, str]] = []
        self._task: asyncio.Task | None = None
        self._unsub = None

    def async_setup(self) -> None:
        async def on_registry_updated(event) -> None:
            self.handle_registry_event(event)

        self._unsub = self._hass.bus.async_listen(
            EVENT_ENTITY_REGISTRY_UPDATED, on_registry_updated
        )

    def async_teardown(self) -> None:
        unsub, self._unsub = self._unsub, None
        if unsub is not None:
            unsub()
        self._pending.clear()
        if self._task is not None and not self._task.done():
            self._task.cancel()

    def handle_registry_event(self, event) -> None:
        data = getattr(event, "data", None) or {}
        old = str(data.get("old_entity_id") or "").strip()
        new = str(data.get("entity_id") or "").strip()
        if data.get("action") != "update" or not old or not new or old == new:
            return
        self._pending.append((old, new))
        if self._task is None or self._task.done():
            self._task = self._hass.async_create_background_task(
                self._drain(), "RUBISE entity rename"
            )

    async def _drain(self) -> None:
        failures = 0
        while self._pending:
            batch = list(self._pending)
            try:
                applied, domains = await self._apply(batch)
            except asyncio.CancelledError:
                raise
            except Exception:  # noqa: BLE001 - keep the renames and try again
                if failures >= len(_RETRY_DELAYS_SECONDS):
                    self._pending.clear()
                    _LOGGER.exception(
                        "home_alarm: renamed Home Assistant entities could not be saved; "
                        "choose them again in RUBISE"
                    )
                    return
                _LOGGER.warning(
                    "home_alarm: saving renamed Home Assistant entities failed; retrying",
                    exc_info=True,
                )
                await asyncio.sleep(_RETRY_DELAYS_SECONDS[failures])
                failures += 1
                continue
            failures = 0
            del self._pending[:len(batch)]
            if applied:
                await self._reload(applied, domains)

    async def _apply(self, batch: list[tuple[str, str]]) -> tuple[list[tuple[str, str]], set[str]]:
        applied: list[tuple[str, str]] = []
        domains: set[str] = set()
        async with storage_config_transaction(self._storage):
            data = self._storage.data
            rollback = capture_containers(
                data, [*_CONFIG_DOMAINS, "audit_log", "_history_projection_outbox"]
            )
            try:
                for old, new in batch:
                    changes, changed_domains = rename_entity_references(data, old, new)
                    if not changes:
                        continue
                    applied.append((old, new))
                    domains |= changed_domains
                    self._storage.append_config_audit(
                        category="sensors" if "sensors" in changed_domains else "system",
                        action="updated",
                        target_type="entity",
                        target_id=new,
                        target_name=new,
                        changes=changes,
                        actor={"type": "system", "method": "system", "reason": "ha_entity_renamed"},
                        metadata={"source": "home_assistant_entity_registry"},
                    )
                if applied:
                    rollback.keep_changed()
                    await self._storage.save(
                        emit_config_changed=True,
                        changed_domains=domains,
                        change_source="ha_entity_renamed",
                        operation="ha_entity_renamed",
                    )
            except BaseException:
                rollback()
                raise
        for old, new in applied:
            _LOGGER.info("home_alarm: now following renamed entity %s as %s", old, new)
        return applied, domains

    async def _reload(self, applied: list[tuple[str, str]], domains: set[str]) -> None:
        """Restart what listens to entities; one failure must not stop the rest."""
        adapters = self._domain_data.get("event_adapters")
        if adapters is not None:
            for old, new in applied:
                adapters.rename_entity(old, new)
        steps = [
            ("event_adapters", "async_reload", {}),
            ("smart_arm_triggers", "async_reload", {"preserve_location_episodes": True}),
            ("recipe_engine", "async_reload", {}),
            ("camera_manager", "async_reload", {"force": False}),
            ("mqtt_manager", "async_reload", {}),
            ("notification_manager", "async_schedule_sensor_alert_reload", {}),
            ("alarm_entity", "_watch_open_sensor_bypass", {}),
        ]
        for key, method_name, kwargs in steps:
            method = getattr(self._domain_data.get(key), method_name, None)
            if not callable(method):
                continue
            try:
                result = method(**kwargs)
                if asyncio.iscoroutine(result):
                    await result
            except Exception:  # noqa: BLE001
                _LOGGER.exception(
                    "home_alarm: reload after an entity rename failed subsystem=%s", key
                )
