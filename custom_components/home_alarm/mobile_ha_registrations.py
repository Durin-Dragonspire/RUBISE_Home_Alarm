"""Keep Home Assistant's mobile_app devices in step with RUBISE app registrations.

Every RUBISE app login registers with Home Assistant's ``mobile_app``
integration, which creates an HA device plus its sensors. RUBISE owns the
lifecycle of those registrations: when it revokes one (inactive expiry, admin
revoke, or a relogin that replaces it) the matching HA device is removed, and
until then a non-active registration's entities are hidden from RUBISE pickers.

Only entries whose ``app_id`` is a RUBISE app id are ever touched; Home
Assistant Companion registrations are never removed.
"""

from __future__ import annotations

import logging
from collections.abc import Mapping
from datetime import datetime, timedelta, timezone

from .notification_targets import RUBISE_NATIVE_APP_IDS

_LOGGER = logging.getLogger(__name__)

MOBILE_STORAGE_KEY = "mobile_app"
# A registration this new may still be completing its RUBISE session start.
RECENT_ENTRY_GRACE = timedelta(hours=1)
ACTIVE_STATUSES = frozenset({"active", "pending"})
INACTIVE_STATUSES = frozenset({"signed_out", "disabled"})


def device_records(storage_data: Mapping | None) -> list[dict]:
    root = (storage_data or {}).get(MOBILE_STORAGE_KEY) if isinstance(storage_data, Mapping) else None
    devices = root.get("devices") if isinstance(root, Mapping) else None
    return [record for record in (devices or {}).values() if isinstance(record, dict)]


def rubise_app_entries(hass) -> list:
    config_entries = getattr(hass, "config_entries", None)
    if config_entries is None:
        return []
    try:
        entries = list(config_entries.async_entries("mobile_app"))
    except Exception:  # noqa: BLE001 - config entries unavailable during startup
        return []
    return [
        entry
        for entry in entries
        if isinstance(getattr(entry, "data", None), Mapping)
        and entry.data.get("app_id") in RUBISE_NATIVE_APP_IDS
    ]


def _record_status(record: dict) -> str:
    status = str(record.get("status") or "pending")
    if status in ACTIVE_STATUSES:
        return "active"
    if status in INACTIVE_STATUSES:
        return "inactive"
    return "stale"


def classify_entries(entries: list, records: list[dict]) -> dict[str, str]:
    """``active``, ``inactive`` or ``stale`` for each RUBISE mobile_app entry.

    Home Assistant keeps one registration per app and device id and replaces
    the old one on a relogin, so an entry whose device id matches a live
    RUBISE record is that phone's current registration even before RUBISE has
    stored its new webhook. The webhook only decides between genuine
    duplicates (for example a legacy app id alongside the current one).
    """
    result: dict[str, str] = {}
    by_device: dict[str, list] = {}
    for entry in entries:
        by_device.setdefault(str(entry.data.get("device_id") or ""), []).append(entry)
    for device_id, group in by_device.items():
        live = [
            record
            for record in records
            if device_id
            and record.get("installation_id") == device_id
            and record.get("status") != "revoked"
        ]
        if not live:
            for entry in group:
                result[entry.entry_id] = "stale"
            continue
        live.sort(key=lambda record: _record_status(record) != "active")
        record = live[0]
        status = _record_status(record)
        if len(group) == 1:
            result[group[0].entry_id] = status
            continue
        stored = {str(item.get("ha_registration_id") or "") for item in live} - {""}
        owners = [entry for entry in group if str(entry.data.get("webhook_id") or "") in stored]
        if not owners:
            # No stored webhook to decide by: keep the newest registration.
            owners = [max(group, key=lambda entry: _created_at(entry) or datetime.min.replace(tzinfo=timezone.utc))]
        for entry in group:
            result[entry.entry_id] = status if entry in owners else "stale"
    return result


def classify_entry(entry, records: list[dict]) -> str:
    return classify_entries([entry], records)[entry.entry_id]


def _created_at(entry) -> datetime | None:
    value = getattr(entry, "created_at", None)
    if isinstance(value, datetime):
        return value if value.tzinfo else value.replace(tzinfo=timezone.utc)
    return None


def _entry_summary(entry, status: str) -> dict:
    data = entry.data
    return {
        "entry_id": entry.entry_id,
        "device_name": str(data.get("device_name") or getattr(entry, "title", "") or ""),
        "app_version": str(data.get("app_version") or ""),
        "status": status,
    }


def stale_entries(hass, records: list[dict], *, now: datetime | None = None) -> list[dict]:
    """Stale RUBISE entries that are safe to remove now."""
    now = now or datetime.now(timezone.utc)
    result = []
    entries = rubise_app_entries(hass)
    statuses = classify_entries(entries, records)
    for entry in entries:
        status = statuses[entry.entry_id]
        if status != "stale":
            continue
        created = _created_at(entry)
        if created is not None and now - created < RECENT_ENTRY_GRACE:
            continue
        if created is None and not any(
            record.get("installation_id") == entry.data.get("device_id")
            and record.get("status") == "revoked"
            for record in records
        ):
            # Unknown age (older Home Assistant): only remove a registration
            # RUBISE itself revoked, never one merely missing a record.
            continue
        result.append(_entry_summary(entry, status))
    return result


async def _remove(hass, entry_ids: list[str]) -> list[str]:
    removed = []
    for entry_id in entry_ids:
        try:
            await hass.config_entries.async_remove(entry_id)
            removed.append(entry_id)
        except Exception:  # noqa: BLE001 - retried by the next maintenance run
            _LOGGER.warning("Could not remove a stale RUBISE app registration from Home Assistant", exc_info=True)
    return removed


async def async_sweep_stale(hass, records: list[dict], *, now: datetime | None = None) -> list[dict]:
    """Remove every stale RUBISE app registration from Home Assistant."""
    candidates = stale_entries(hass, records, now=now)
    removed = set(await _remove(hass, [item["entry_id"] for item in candidates]))
    return [item for item in candidates if item["entry_id"] in removed]


async def async_remove_for_revoked(hass, revoked: list[dict], records: list[dict]) -> list[str]:
    """Remove exactly the HA registrations of records RUBISE just revoked.

    Matching needs both the installation id and the stored webhook id: after
    a relogin with a stable id, Home Assistant already holds the *new*
    registration under the same device id, and that one must survive.
    Records without a stored webhook are left to the sweep's grace period.
    """
    pairs = {
        (str(record.get("installation_id") or ""), str(record.get("ha_registration_id") or ""))
        for record in revoked
        if record.get("installation_id") and record.get("ha_registration_id")
    }
    if not pairs:
        return []
    entries = rubise_app_entries(hass)
    statuses = classify_entries(entries, records)
    targets = [
        entry.entry_id
        for entry in entries
        if (str(entry.data.get("device_id") or ""), str(entry.data.get("webhook_id") or "")) in pairs
        and statuses[entry.entry_id] == "stale"
    ]
    return await _remove(hass, targets)


def rubise_app_entity_status(hass, storage_data: Mapping | None) -> dict[str, str]:
    """Map each RUBISE app entity to its registration's status."""
    entries = rubise_app_entries(hass)
    if not entries:
        return {}
    by_entry = classify_entries(entries, device_records(storage_data))
    try:
        from homeassistant.helpers import entity_registry as er

        registry = er.async_get(hass)
        registry_entries = list(registry.entities.values())
    except Exception:  # noqa: BLE001 - registry unavailable during startup
        return {}
    return {
        item.entity_id: by_entry[item.config_entry_id]
        for item in registry_entries
        if getattr(item, "config_entry_id", None) in by_entry
    }


# Stored sections that record what happened rather than what is configured.
_NON_CONFIG_KEYS = frozenset({
    MOBILE_STORAGE_KEY, "history", "alarm_history", "notification_history",
    "phone_departure_history", "audit", "config_audit", "audit_log", "runtime",
    "sensor_stats", "tombstones", "recent_evaluations", "receipts",
})


def entities_in_use(storage_data: Mapping | None, candidates: set[str]) -> set[str]:
    """Candidates referenced anywhere in RUBISE's saved configuration.

    Used so hiding a non-active app's entities never hides one a binding,
    rule, alert, condition or action target already relies on.
    """
    found: set[str] = set()
    if not candidates or not isinstance(storage_data, Mapping):
        return found
    stack: list = [storage_data]
    while stack and found != candidates:
        value = stack.pop()
        if isinstance(value, Mapping):
            stack.extend(item for key, item in value.items() if key not in _NON_CONFIG_KEYS)
        elif isinstance(value, (list, tuple)):
            stack.extend(value)
        elif isinstance(value, str) and value in candidates:
            found.add(value)
    return found


def hidden_app_entities(hass, storage_data: Mapping | None) -> tuple[set[str], set[str]]:
    """(entities to hide from pickers, active RUBISE app entities).

    Entities of signed-out, disabled, revoked or orphaned RUBISE app
    registrations are hidden unless RUBISE's configuration already uses them.
    """
    statuses = rubise_app_entity_status(hass, storage_data)
    hidden = {entity_id for entity_id, status in statuses.items() if status != "active"}
    hidden -= entities_in_use(storage_data, hidden)
    active = {entity_id for entity_id, status in statuses.items() if status == "active"}
    return hidden, active


# ---------------------------------------------------------------------------
# Notify-name collisions
#
# Home Assistant's mobile_app names each phone's legacy notify service after
# the registration's device name (``notify.mobile_app_<slug>``). When a RUBISE
# app registration and another app's registration (for example the Home
# Assistant Companion) share a device name, only one of them owns the service
# and the other's automations silently deliver to the wrong app, or to an app
# that has since been uninstalled. RUBISE never delivers by that name, so the
# collision only harms the other app; it must be surfaced, never ignored.
# ---------------------------------------------------------------------------

NOTIFY_NAME_CONFLICT_ISSUE_PREFIX = "rubise_app_notify_name_conflict_"


def notify_service_slug(value: object) -> str:
    """Return the slug Home Assistant uses for ``notify.mobile_app_<slug>``."""
    try:
        from homeassistant.util import slugify  # noqa: PLC0415

        slug = slugify(str(value or ""))
    except Exception:  # noqa: BLE001 - tests and older cores
        import re
        import unicodedata

        text = unicodedata.normalize("NFKD", str(value or ""))
        text = text.encode("ascii", "ignore").decode("ascii").lower()
        slug = re.sub(r"[^a-z0-9]+", "_", text).strip("_")
    slug = str(slug or "").strip("_")
    return slug if slug and slug != "unknown" else ""


def _entry_device_name(entry) -> str:
    data = getattr(entry, "data", None)
    data = data if isinstance(data, Mapping) else {}
    return str(data.get("device_name") or getattr(entry, "title", "") or "").strip()


def notify_name_conflicts(hass) -> list[dict]:
    """RUBISE registrations sharing a notify name with another app's registration.

    One row per colliding ``notify.mobile_app_<slug>`` service. Only a
    collision between a RUBISE entry and a non-RUBISE entry is reported; RUBISE
    delivers to its own registration by webhook, so two RUBISE entries sharing
    a name cannot misroute anything.
    """
    config_entries = getattr(hass, "config_entries", None)
    if config_entries is None:
        return []
    try:
        entries = list(config_entries.async_entries("mobile_app"))
    except Exception:  # noqa: BLE001 - config entries unavailable during startup
        return []
    by_slug: dict[str, list] = {}
    for entry in entries:
        slug = notify_service_slug(_entry_device_name(entry))
        if slug:
            by_slug.setdefault(slug, []).append(entry)
    conflicts = []
    for slug, group in sorted(by_slug.items()):
        rubise = [
            entry for entry in group
            if isinstance(getattr(entry, "data", None), Mapping)
            and entry.data.get("app_id") in RUBISE_NATIVE_APP_IDS
        ]
        others = [entry for entry in group if entry not in rubise]
        if not rubise or not others:
            continue
        conflicts.append({
            "notify_service": f"notify.mobile_app_{slug}",
            "device_name": _entry_device_name(rubise[0])[:80],
            "rubise_entry_ids": sorted(entry.entry_id for entry in rubise),
            "other_entry_ids": sorted(entry.entry_id for entry in others),
            "other_app_ids": sorted({
                str(entry.data.get("app_id") or "")
                for entry in others
                if isinstance(getattr(entry, "data", None), Mapping)
            } - {""}),
        })
    return conflicts


def conflicting_rubise_installations(hass) -> dict[str, str]:
    """``installation_id -> notify service`` for RUBISE entries in a collision."""
    result: dict[str, str] = {}
    config_entries = getattr(hass, "config_entries", None)
    if config_entries is None:
        return result
    conflicts = notify_name_conflicts(hass)
    if not conflicts:
        return result
    by_id = {entry.entry_id: entry for entry in rubise_app_entries(hass)}
    for conflict in conflicts:
        for entry_id in conflict["rubise_entry_ids"]:
            entry = by_id.get(entry_id)
            if entry is None:
                continue
            app_data = entry.data.get("app_data") if isinstance(entry.data.get("app_data"), Mapping) else {}
            installation = str(app_data.get("installation_id") or entry.data.get("device_id") or "")
            if installation:
                result[installation] = conflict["notify_service"]
    return result


def async_update_notify_name_conflict_issues(hass) -> list[dict]:
    """Raise one repair notice per collision and clear notices that ended."""
    conflicts = notify_name_conflicts(hass)
    try:
        from homeassistant.helpers import issue_registry as ir  # noqa: PLC0415
    except Exception:  # noqa: BLE001 - tests without Home Assistant
        return conflicts
    wanted = {}
    for conflict in conflicts:
        slug = conflict["notify_service"].removeprefix("notify.mobile_app_")
        wanted[NOTIFY_NAME_CONFLICT_ISSUE_PREFIX + slug[:60]] = conflict
    try:
        registry = ir.async_get(hass)
        existing = [
            issue_id for (domain, issue_id) in list(getattr(registry, "issues", {}).keys())
            if domain == "home_alarm" and issue_id.startswith(NOTIFY_NAME_CONFLICT_ISSUE_PREFIX)
        ]
    except Exception:  # noqa: BLE001
        existing = []
    for issue_id in existing:
        if issue_id not in wanted:
            try:
                ir.async_delete_issue(hass, "home_alarm", issue_id)
            except Exception:  # noqa: BLE001 - a notice never affects delivery
                _LOGGER.debug("RUBISE could not clear a notify name conflict notice")
    for issue_id, conflict in wanted.items():
        try:
            ir.async_create_issue(
                hass, "home_alarm", issue_id,
                is_fixable=False, severity=ir.IssueSeverity.WARNING,
                translation_key="rubise_app_notify_name_conflict",
                translation_placeholders={
                    "service": conflict["notify_service"],
                    "device": conflict["device_name"] or "phone",
                },
            )
        except Exception:  # noqa: BLE001 - a notice never affects delivery
            _LOGGER.debug("RUBISE could not raise a notify name conflict notice")
    if conflicts:
        _LOGGER.warning(
            "RUBISE app registrations share a Home Assistant notify name with another "
            "app (%s). Automations using that service may not reach the intended app.",
            ", ".join(item["notify_service"] for item in conflicts),
        )
    return conflicts
