"""Persistent device identity and assignment authority for RUBISE mobile clients.

The Home Assistant OAuth user authenticates the connection. A separate RUBISE
device record controls assignment, usage profile, keys, and alarm permissions.
Neither identity may be substituted for the other.
"""

from __future__ import annotations

import asyncio
import copy
import logging
import re
import time
from datetime import datetime, timedelta, timezone

from uuid import uuid4

from .storage_transaction import (
    capture_containers,
    create_config_transaction_task,
    finish_config_transaction_task,
    storage_config_transaction,
)


MOBILE_STORAGE_KEY = "mobile_app"
MOBILE_STORAGE_VERSION = 1


def role_controls_paused(record: dict) -> bool:
    request = record.get("role_request")
    return isinstance(request, dict) and request.get("status") == "pending_approval"


def _remember_approved_role(record: dict) -> None:
    # Migrate existing active records at a lifecycle boundary, not from intent.
    if record.get("status") == "active" and record.get("usage_profile") in USAGE_PROFILES:
        record["approved_usage_profile"] = record["usage_profile"]


def _restored_device_status(record: dict) -> str:
    role = record.get("usage_profile")
    if role == "personal":
        return "active" if record.get("assigned_user_id") else "pending"
    if role in {"shared_alarm_interface", "notification_only"} and (
        record.get("status") == "active" or record.get("approved_usage_profile") == role
    ):
        return "active"
    return "pending"

DEVICE_STATUSES = frozenset({"pending", "active", "signed_out", "disabled", "revoked"})
DEFAULT_INACTIVE_REGISTRATION_DAYS = 10
DEFAULT_REVOKED_RETENTION_DAYS = 30
DEPARTURE_RECONCILIATION_INITIAL_SECONDS = 5
MIN_INACTIVE_REGISTRATION_DAYS = 1
MAX_INACTIVE_REGISTRATION_DAYS = 365
MIN_REVOKED_RETENTION_DAYS = 7
MAX_REVOKED_RETENTION_DAYS = 365
# A Home Assistant user cannot pile up unfinished registrations; abandoned
# ones stop counting after a day and the inactivity sweep removes them.
MAX_RECENT_PENDING_PER_HA_USER = 5
PENDING_REGISTRATION_WINDOW_SECONDS = 24 * 60 * 60
USAGE_PROFILES = frozenset(
    {"personal", "shared_alarm_interface", "notification_only"}
)
PLATFORMS = frozenset({"android", "ios"})
NOTIFICATION_PERMISSIONS = frozenset(
    {"authorized", "provisional", "denied", "not_determined", "unknown"}
)
WIDGET_FAMILIES = frozenset(
    {
        "quick_action",
        "quick_controls",
        "full_controls",
        "large_controls",
        "large_activity",
        "android_small",
        "android_medium",
        "android_large",
        "android_responsive",
        "systemSmall",
        "systemMedium",
        "systemLarge",
        "accessoryCircular",
        "accessoryRectangular",
        "accessoryInline",
        "accessory_status",
    }
)
_OPAQUE_ID = re.compile(r"^[A-Za-z0-9_.:-]{1,128}$")
_LOGGER = logging.getLogger(__name__)


def _notification_target_webhook_ids(device: dict | None) -> set[str]:
    target = device if isinstance(device, dict) else {}
    runtime = target.get("runtime") if isinstance(target.get("runtime"), dict) else {}
    details = (
        runtime.get("detected_platform_details")
        if isinstance(runtime.get("detected_platform_details"), dict)
        else {}
    )
    settings = target.get("settings") if isinstance(target.get("settings"), dict) else {}
    return {
        str(value).strip()
        for value in (
            target.get("webhook_id"),
            target.get("mobile_app_webhook_id"),
            details.get("webhook_id"),
            settings.get("webhook_id"),
        )
        if str(value or "").strip()
    }


class MobileDeviceError(ValueError):
    """Safe, protocol-facing device lifecycle error."""

    def __init__(self, code: str) -> None:
        super().__init__(code)
        self.code = code


def _utc_iso() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="milliseconds")


def _required_id(value: object, code: str) -> str:
    text = str(value or "").strip()
    if not _OPAQUE_ID.fullmatch(text):
        raise MobileDeviceError(code)
    return text


def _bounded_text(value: object, limit: int) -> str:
    return "".join(
        char
        for char in str(value or "").strip()
        if char >= " "
        and not "\x7f" <= char <= "\x9f"
        and char not in {"\u200e", "\u200f", "\u2028", "\u2029", "\u2060", "\ufeff"}
        and not "\u202a" <= char <= "\u202e"
        and not "\u2066" <= char <= "\u2069"
    )[:limit]


def _required_bounded_text(value: object, limit: int, code: str) -> str:
    if not isinstance(value, str):
        raise MobileDeviceError(code)
    stripped = value.strip()
    clean = _bounded_text(value, limit)
    if not clean or clean != stripped or len(stripped) > limit:
        raise MobileDeviceError(code)
    return clean


def _admin_alias(value: object) -> str:
    if not isinstance(value, str):
        raise MobileDeviceError("invalid_mobile_device_alias")
    stripped = value.strip()
    alias = _bounded_text(value, 80)
    if len(stripped) > 80 or alias != stripped:
        raise MobileDeviceError("invalid_mobile_device_alias")
    return alias


def _bounded_days(value: object, default: int, minimum: int, maximum: int) -> int:
    try:
        parsed = int(value)
    except (TypeError, ValueError):
        return default
    return max(minimum, min(maximum, parsed))

def _parse_utc(value: object) -> datetime | None:
    try:
        parsed = datetime.fromisoformat(str(value or "").replace("Z", "+00:00"))
    except (TypeError, ValueError):
        return None
    if parsed.tzinfo is None:
        return None
    return parsed.astimezone(timezone.utc)

def _optional_utc_iso(value: object, code: str) -> str | None:
    if value is None:
        return None
    text = str(value).strip()
    try:
        parsed = datetime.fromisoformat(text.replace("Z", "+00:00"))
    except (TypeError, ValueError) as error:
        raise MobileDeviceError(code) from error
    if parsed.tzinfo is None:
        raise MobileDeviceError(code)
    return parsed.astimezone(timezone.utc).isoformat(timespec="milliseconds")


def sos_button_granted(record: object) -> bool:
    """Whether an administrator turned the SOS button on for this exact phone.

    The grant names the person, login and installation it was given for, so it
    never carries over to someone else. Absent means off; nothing is migrated.
    """
    if not isinstance(record, dict) or record.get("usage_profile") != "personal":
        return False
    grant = record.get("sos_button")
    if not isinstance(grant, dict) or grant.get("enabled") is not True:
        return False
    return all(
        record.get(key) and grant.get(key) == record.get(key)
        for key in ("assigned_user_id", "ha_user_id", "installation_id")
    )


class MobileDeviceManager:
    """Owns the canonical ``mobile_app`` storage subtree."""

    def __init__(self, hass, storage) -> None:
        self.hass = hass
        self.storage = storage
        self._unsubscribe_maintenance = None
        self._unsubscribe_mobile_app_entries = None
        self._maintenance_lock = asyncio.Lock()
        self._monotonic = time.monotonic
        self._inactivity_counted_at: float | None = None
        self._role_request_lock = asyncio.Lock()
        self._departure_reconciliation_lock = asyncio.Lock()
        self._departure_reconciliation_task = None
        self._started = False

    @property
    def data(self) -> dict:
        root = self.storage.data.get(MOBILE_STORAGE_KEY)
        if not isinstance(root, dict):
            root = {}
            self.storage.data[MOBILE_STORAGE_KEY] = root
        # Never replace an existing registration tree merely because the
        # version marker is missing. That would empty App Registrations and
        # leave HA notify leftovers behind as Companion cards.
        if root.get("version") != MOBILE_STORAGE_VERSION:
            root["version"] = MOBILE_STORAGE_VERSION
        root.setdefault("devices", {})
        if not isinstance(root.get("devices"), dict):
            root["devices"] = {}
        for record in root["devices"].values():
            if isinstance(record, dict):
                record.setdefault("trusted_unlocked_actions_enabled", False)
        root.setdefault("tombstones", {})
        if not isinstance(root.get("tombstones"), dict):
            root["tombstones"] = {}
        root.setdefault("server_generation", uuid4().hex)
        settings = root.setdefault("registration_settings", {})
        if not isinstance(settings, dict):
            settings = {}
            root["registration_settings"] = settings
        settings["inactive_days"] = _bounded_days(
            settings.get("inactive_days"), DEFAULT_INACTIVE_REGISTRATION_DAYS,
            MIN_INACTIVE_REGISTRATION_DAYS, MAX_INACTIVE_REGISTRATION_DAYS,
        )
        settings["revoked_retention_days"] = _bounded_days(
            settings.get("revoked_retention_days"), DEFAULT_REVOKED_RETENTION_DAYS,
            MIN_REVOKED_RETENTION_DAYS, MAX_REVOKED_RETENTION_DAYS,
        )
        root.setdefault("revision", 0)
        return root

    @property
    def server_generation(self) -> str:
        return str(self.data["server_generation"])

    async def async_migrate_profile_registration(self) -> None:
        """Default missing enrollment choices once without overriding restrictions."""
        async with storage_config_transaction(
            self.storage, fallback_lock=self._role_request_lock
        ):
            if self.data.get("profile_registration_migration", 0) >= 1:
                return
            users = copy.deepcopy(self.storage.data.get("users", []))
            root = copy.deepcopy(self.data)
            try:
                for user in self.storage.data.get("users", []):
                    if isinstance(user, dict):
                        user.setdefault("allow_personal_device_registration", True)
                self.data["profile_registration_migration"] = 1
                await self._persist("mobile_profile_registration_migrated",
                                    changed_domains={"users", "mobile_app"}, reconcile_targets=False)
            except Exception:
                self.storage.data["users"] = users
                self.data.clear()
                self.data.update(root)
                raise

    @property
    def revision(self) -> int:
        return int(self.data.get("revision", 0))

    def get_by_profile(self, profile_id: str) -> dict | None:
        profile_id = _required_id(profile_id, "invalid_profile_id")
        for record in self.data["devices"].values():
            if isinstance(record, dict) and record.get("profile_id") == profile_id:
                return copy.deepcopy(record)
        return None

    def require_for_connection(self, profile_id: str, ha_user_id: str) -> dict:
        record = self.get_by_profile(profile_id)
        if record is None:
            raise MobileDeviceError("device_not_registered")
        if record.get("ha_user_id") != _required_id(ha_user_id, "invalid_ha_user"):
            raise MobileDeviceError("device_connection_mismatch")
        status = record.get("status")
        if status == "revoked":
            raise MobileDeviceError("device_revoked")
        if status == "disabled":
            raise MobileDeviceError("device_disabled")
        return record

    async def async_discover_registration(self, **metadata) -> dict:
        """Expose only bootstrap identity until RUBISE/device proof succeeds."""
        existing = self.get_by_profile(metadata["profile_id"])
        if existing is not None:
            record = self.require_for_connection(
                metadata["profile_id"], metadata["ha_user_id"]
            )
            if record.get("installation_id") != metadata["installation_id"]:
                raise MobileDeviceError("installation_mismatch")
        else:
            try:
                record = await self.async_register_pending(**metadata)
            except MobileDeviceError as error:
                if error.code == "installation_already_registered":
                    reenrollment = getattr(self, "_reenrollment", None)
                    if reenrollment is not None:
                        reenrollment._matches(metadata["ha_user_id"], metadata["installation_id"],
                                              replace_active=True)
                        raise MobileDeviceError("installation_replacement_required") from None
                raise
        self._ensure_departure_reconciliation_runner()
        return {
            "device_id": record["device_id"],
            "profile_id": record["profile_id"],
            "installation_id": record["installation_id"],
        }

    async def async_register_pending(self, **metadata) -> dict:
        async with storage_config_transaction(
            self.storage, fallback_lock=self._role_request_lock
        ):
            task = create_config_transaction_task(
                self._async_register_pending(**metadata)
            )
            try:
                return await asyncio.shield(task)
            except asyncio.CancelledError:
                await finish_config_transaction_task(task)
                raise

    def _capture_registration_rollback(self, *, notifications=False):
        absent = object()
        roots = {MOBILE_STORAGE_KEY: self.data}
        containers = []
        seen = set()

        def capture(value, *, recursive=True):
            if not isinstance(value, (dict, list)) or id(value) in seen:
                return
            seen.add(id(value))
            containers.append((value, value.copy()))
            if recursive:
                for child in value.values() if isinstance(value, dict) else value:
                    capture(child)

        capture(roots[MOBILE_STORAGE_KEY])
        if notifications:
            roots["notifications"] = self.storage.data.get("notifications", absent)
            capture(roots["notifications"], recursive=False)
            if isinstance(roots["notifications"], dict):
                capture(roots["notifications"].get("devices"))

        def rollback():
            for container, contents in containers:
                if isinstance(container, dict):
                    container.clear()
                    container.update(contents)
                else:
                    container[:] = contents
            for key, value in roots.items():
                if value is absent:
                    self.storage.data.pop(key, None)
                else:
                    self.storage.data[key] = value
            invalidate = getattr(self.storage, "_touch_mobile_activity", None)
            if callable(invalidate):
                invalidate()

        return rollback

    async def _async_register_pending(self, **metadata) -> dict:
        rollback = self._capture_registration_rollback()
        try:
            record, existing, metadata_changed = self._register_pending_in_memory(**metadata)
            if existing:
                await self._persist_existing_session_refresh(metadata_changed=metadata_changed)
            else:
                await self._persist("mobile_device_registered", reconcile_targets=False)
        except BaseException:
            rollback()
            raise

        device_id = record["device_id"]
        live, rebound = self._rebind_live_record(device_id, record)
        if rebound:
            await self._persist("mobile_device_registered_repaired", reconcile_targets=False)
        live = self.data["devices"].get(device_id) or live
        if not isinstance(self.data["devices"].get(device_id), dict):
            self.data["devices"][device_id] = record
            await self._persist("mobile_device_registered_repaired", reconcile_targets=False)
            live = record
        self._ensure_departure_reconciliation_runner()
        return self.public_record(live)

    def _register_pending_in_memory(
        self,
        *,
        profile_id: str,
        ha_user_id: str,
        installation_id: str,
        platform: str,
        app_version: str,
        device_name: str,
        ha_registration_id: str | None = None,
    ) -> tuple[dict, bool, bool]:
        profile_id = _required_id(profile_id, "invalid_profile_id")
        ha_user_id = _required_id(ha_user_id, "invalid_ha_user")
        installation_id = _required_id(installation_id, "invalid_installation_id")
        platform = str(platform or "").strip().lower()
        if platform not in PLATFORMS:
            raise MobileDeviceError("unsupported_platform")
        now = _utc_iso()
        root = self.data
        existing = self.get_by_profile(profile_id)
        metadata_changed = False
        if existing:
            if existing.get("ha_user_id") != ha_user_id:
                raise MobileDeviceError("device_connection_mismatch")
            if existing.get("installation_id") != installation_id:
                raise MobileDeviceError("installation_mismatch")
            if existing.get("status") == "revoked":
                raise MobileDeviceError("device_revoked")
            if existing.get("status") == "disabled":
                raise MobileDeviceError("device_disabled")
            device_id = existing["device_id"]
            record = root["devices"][device_id]
            refreshed = {
                "platform": platform,
                "app_version": _bounded_text(app_version, 64),
                "device_name": _bounded_text(device_name, 80),
                # A transient Companion metadata omission must not sever the
                # existing notification identity during an app upgrade.
                "ha_registration_id": (
                    _bounded_text(ha_registration_id, 160)
                    or record.get("ha_registration_id")
                    or None
                ),
            }
            metadata_changed = any(
                record.get(key) != value for key, value in refreshed.items()
            )
            record.update(refreshed)
            record["last_seen_at"] = now
            record["last_trusted_activity_at"] = now
            if metadata_changed:
                record["updated_at"] = now
        else:
            matches = [record for record in root["devices"].values()
                       if isinstance(record, dict)
                       and record.get("installation_id") == installation_id]
            if any(record.get("ha_user_id") != ha_user_id for record in matches):
                raise MobileDeviceError("installation_already_registered")
            if any(record.get("status") == "disabled" for record in matches):
                raise MobileDeviceError("device_disabled")
            if any(record.get("status") != "revoked" for record in matches):
                raise MobileDeviceError("installation_already_registered")
            if matches:
                raise MobileDeviceError("device_revoked")
            if self._recent_unfinished_registrations(ha_user_id) >= MAX_RECENT_PENDING_PER_HA_USER:
                raise MobileDeviceError("too_many_pending_registrations")
            device_id = f"mobile_{uuid4().hex}"
            record = {
                "device_id": device_id,
                "profile_id": profile_id,
                "installation_id": installation_id,
                "ha_user_id": ha_user_id,
                "assigned_user_id": None,
                "usage_profile": "personal",
                "status": "pending",
                "mobile_setup_required": True,
                "notification_setup_defaults_eligible": True,
                "platform": platform,
                "app_version": _bounded_text(app_version, 64),
                "device_name": _bounded_text(device_name, 80),
                "ha_registration_id": _bounded_text(ha_registration_id, 160)
                or None,
                "identity_key": None,
                "action_key": None,
                "recovery_key": None,
                "trusted_action_key": None,
                "trusted_unlocked_actions_enabled": False,
                "device_anchor_key": None,
                "widget_action_key": None,
                "widget_confirmed_action_key": None,
                "security_epoch": 0,
                "created_at": now,
                "updated_at": now,
                "last_seen_at": now,
                "last_trusted_activity_at": now,
            }
            root["devices"][device_id] = record
        return record, existing is not None, metadata_changed

    def _recent_unfinished_registrations(self, ha_user_id: str) -> int:
        """Count this HA user's recent pending records that never set a device key."""
        cutoff = datetime.now(timezone.utc) - timedelta(seconds=PENDING_REGISTRATION_WINDOW_SECONDS)
        count = 0
        for record in self.data["devices"].values():
            if (not isinstance(record, dict) or record.get("ha_user_id") != ha_user_id
                    or record.get("status") != "pending" or record.get("device_anchor_key")):
                continue
            try:
                created = datetime.fromisoformat(str(record.get("created_at")))
            except ValueError:
                continue
            if created.tzinfo is None:
                created = created.replace(tzinfo=timezone.utc)
            if created >= cutoff:
                count += 1
        return count

    async def _persist_existing_session_refresh(
        self, *, metadata_changed: bool
    ) -> None:
        """Persist non-authoritative session observations off the connect path."""
        root = self.data
        if metadata_changed:
            root["revision"] = int(root.get("revision", 0)) + 1
        scheduler = getattr(self.storage, "schedule_save", None)
        if callable(scheduler):
            try:
                scheduler(
                    emit_config_changed=metadata_changed,
                    changed_domains={"mobile_app"},
                    operation=(
                        "mobile_device_metadata_refreshed"
                        if metadata_changed
                        else "mobile_device_seen"
                    ),
                    delay_seconds=0.25,
                )
            except Exception:
                # A diagnostic version/last-seen write can be retried on the
                # next session. It must never make a valid device unavailable.
                _LOGGER.exception(
                    "RUBISE mobile session metadata scheduling failed"
                )
            return
        # Lightweight/legacy storage implementations have no coalescer.
        await self.storage.save(
            emit_config_changed=metadata_changed,
            changed_domains={"mobile_app"},
            change_source="mobile_device_manager",
            operation="mobile_device_session_refresh",
        )

    async def _registration_recovery_transaction(self, operation):
        try:
            async with storage_config_transaction(self.storage, fallback_lock=self._role_request_lock):
                task = create_config_transaction_task(operation())
                try:
                    return await asyncio.shield(task)
                except asyncio.CancelledError:
                    await finish_config_transaction_task(task)
                    raise
        finally:
            # A cancelled caller can still have completed the durable commit.
            self._ensure_departure_reconciliation_runner()

    async def async_recover_registration(self, profile_id, ha_user_id, **metadata):
        return await self._registration_recovery_transaction(
            lambda: self._async_recover_registration(profile_id, ha_user_id, **metadata)
        )

    async def async_rebind_registration(self, profile_id, ha_user_id, **metadata):
        return await self._registration_recovery_transaction(
            lambda: self._async_rebind_registration(profile_id, ha_user_id, **metadata)
        )

    async def _async_recover_registration(
        self,
        profile_id: str,
        ha_user_id: str,
        *,
        installation_id: str,
        platform: str,
        app_version: str,
        device_name: str,
        ha_registration_id: str | None,
    ) -> dict:
        """Rebind legacy-lost transport metadata after identity-key proof."""
        public = self.require_for_connection(profile_id, ha_user_id)
        installation_id = _required_id(installation_id, "invalid_installation_id")
        platform = str(platform or "").strip().lower()
        if platform not in PLATFORMS:
            raise MobileDeviceError("unsupported_platform")
        for candidate in self.data["devices"].values():
            if (
                isinstance(candidate, dict)
                and candidate.get("device_id") != public["device_id"]
                and candidate.get("installation_id") == installation_id
                and candidate.get("status") != "revoked"
            ):
                raise MobileDeviceError("installation_already_registered")
        record = self.data["devices"][public["device_id"]]
        if not isinstance(record.get("identity_key"), dict):
            raise MobileDeviceError("registration_recovery_unavailable")
        changed = record.get("installation_id") != installation_id
        next_registration_id = _bounded_text(ha_registration_id, 160)
        if changed and not next_registration_id:
            raise MobileDeviceError("invalid_ha_registration_id")
        rollback = self._capture_registration_rollback(notifications=True)
        try:
            now = _utc_iso()
            old_target_id = str(record.get("native_target_id") or "").strip()
            targets = self.storage.data.get("notifications", {}).get("devices", {})
            old_target = targets.get(old_target_id) if isinstance(targets, dict) else None
            if changed and isinstance(old_target, dict):
                old_target["enabled"] = False
                old_target["rubise_mobile_status"] = "replaced"
                old_target["availability_reason"] = "rubise_mobile_transport_replaced"
                for field in (
                    "rubise_mobile_device_id", "rubise_profile_id",
                    "rubise_installation_id", "mobile_app_webhook_id",
                    "push_registration_linked",
                ):
                    old_target.pop(field, None)
            record.update(
                {
                    "installation_id": installation_id,
                    "platform": platform,
                    "app_version": _bounded_text(app_version, 64),
                    "device_name": _bounded_text(device_name, 80),
                    "ha_registration_id": next_registration_id
                    or record.get("ha_registration_id")
                    or None,
                    "last_seen_at": now,
                    "last_trusted_activity_at": now,
                    "updated_at": now,
                }
            )
            if changed:
                record["security_epoch"] = int(record.get("security_epoch", 0)) + 1
                record["status"] = _restored_device_status(record)
                record["native_target_id"] = None
                record["native_target_enabled"] = False
                record["replacement_audit"] = {
                    "replaced_at": now,
                    "previous_installation_id": public.get("installation_id"),
                    "previous_target_id": old_target_id or None,
                    "migration": "legacy_identity_to_device_anchor",
                }
                for field in (
                    "action_key", "recovery_key", "trusted_action_key", "widget_action_key",
                    "widget_confirmed_action_key", "widget_handle_hash",
                    "notification_action_key", "notification_handle_hash",
                    "push_status", "widget_status", "resume_target_enabled",
                ):
                    record.pop(field, None)
            self._mark_departure_reconciliation_pending()
            await self._persist(
                "mobile_device_registration_recovered",
                changed_domains={"mobile_app", "notifications", "credentials"},
                reconcile_targets=False,
            )
        except BaseException:
            rollback()
            raise
        return self.public_record(record)

    async def _async_rebind_registration(
        self,
        profile_id: str,
        ha_user_id: str,
        *,
        installation_id: str,
        platform: str,
        app_version: str,
        device_name: str,
        ha_registration_id: str | None,
    ) -> dict:
        """Replace transport credentials after same-user device-anchor proof."""
        public = self.require_for_connection(profile_id, ha_user_id)
        installation_id = _required_id(installation_id, "invalid_installation_id")
        ha_registration_id = _required_bounded_text(
            ha_registration_id, 160, "invalid_ha_registration_id"
        )
        platform = str(platform or "").strip().lower()
        if platform not in PLATFORMS:
            raise MobileDeviceError("unsupported_platform")
        record = self.data["devices"].get(public["device_id"])
        if not isinstance(record, dict) or not isinstance(record.get("device_anchor_key"), dict):
            raise MobileDeviceError("device_anchor_rebind_unavailable")
        if record.get("status") not in {"pending", "active", "signed_out"}:
            raise MobileDeviceError("device_anchor_rebind_unavailable")
        for candidate in self.data["devices"].values():
            if (
                isinstance(candidate, dict)
                and candidate.get("device_id") != public["device_id"]
                and candidate.get("installation_id") == installation_id
                and candidate.get("status") != "revoked"
            ):
                raise MobileDeviceError("installation_already_registered")
        rollback = self._capture_registration_rollback(notifications=True)
        try:
            now = _utc_iso()
            old_installation_id = record.get("installation_id")
            old_target_id = str(record.get("native_target_id") or "").strip()
            targets = self.storage.data.get("notifications", {}).get("devices", {})
            old_target = targets.get(old_target_id) if isinstance(targets, dict) else None
            if isinstance(old_target, dict):
                old_target["enabled"] = False
                old_target["rubise_mobile_status"] = "replaced"
                old_target["availability_reason"] = "rubise_mobile_transport_replaced"
                for field in (
                    "rubise_mobile_device_id", "rubise_profile_id",
                    "rubise_installation_id", "mobile_app_webhook_id",
                    "push_registration_linked",
                ):
                    old_target.pop(field, None)
            record.update({
                "installation_id": installation_id,
                "platform": platform,
                "app_version": _bounded_text(app_version, 64),
                "device_name": _bounded_text(device_name, 80),
                "ha_registration_id": ha_registration_id,
                "status": _restored_device_status(record),
                "native_target_id": None,
                "native_target_enabled": False,
                "last_seen_at": now,
                "last_trusted_activity_at": now,
                "updated_at": now,
                "replacement_audit": {
                    "replaced_at": now,
                    "previous_installation_id": old_installation_id,
                    "previous_target_id": old_target_id or None,
                },
            })
            record.pop("signed_out_at", None)
            record["security_epoch"] = int(record.get("security_epoch", 0)) + 1
            for field in (
                "identity_key", "action_key", "recovery_key", "trusted_action_key",
                "widget_action_key",
                "widget_confirmed_action_key", "widget_handle_hash",
                "notification_action_key", "notification_handle_hash",
                "push_status", "widget_status", "resume_target_enabled",
            ):
                record.pop(field, None)
            record["trusted_unlocked_actions_enabled"] = False
            self._mark_departure_reconciliation_pending()
            await self._persist(
                "mobile_device_transport_rebound",
                changed_domains={"mobile_app", "notifications", "credentials"},
                reconcile_targets=False,
            )
        except BaseException:
            rollback()
            raise
        return self.public_record(record)

    async def async_record_takeover_request(
        self,
        profile_id: str,
        requesting_ha_user_id: str,
        *,
        candidate: dict,
    ) -> dict:
        """Record a verified anchor-holder request without transferring authority."""
        record_copy = self.get_by_profile(profile_id)
        if not isinstance(record_copy, dict):
            raise MobileDeviceError("device_not_registered")
        record = self.data["devices"].get(record_copy.get("device_id"))
        if (
            not isinstance(record, dict)
            or record.get("status") not in {"pending", "active", "signed_out"}
            or not isinstance(record.get("device_anchor_key"), dict)
        ):
            raise MobileDeviceError("device_anchor_rebind_unavailable")
        requesting_ha_user_id = _required_id(
            requesting_ha_user_id, "invalid_ha_user"
        )
        if requesting_ha_user_id == record.get("ha_user_id"):
            raise MobileDeviceError("device_takeover_not_required")
        rollback = capture_containers(
            self.storage.data, ("mobile_app", "audit_log", "_history_projection_outbox"))
        now = _utc_iso()
        request = {
            "status": "pending_admin_review",
            "requested_at": now,
            "requesting_ha_user_id": requesting_ha_user_id,
            "device_name": _bounded_text(candidate.get("device_name"), 80),
            "platform": _bounded_text(candidate.get("platform"), 16),
            "app_version": _bounded_text(candidate.get("app_version"), 64),
            "installation_id": _required_id(
                candidate.get("installation_id"), "invalid_installation_id"
            ),
            "ha_registration_id": _required_bounded_text(
                candidate.get("ha_registration_id"), 160,
                "invalid_ha_registration_id"
            ),
        }
        record["takeover_request"] = request
        record["updated_at"] = now
        if hasattr(self.storage, "append_config_audit"):
            self.storage.append_config_audit(
                category="mobile_app_registration",
                action="takeover_requested",
                target_type="mobile_app_registration",
                target_id=str(record.get("device_id") or ""),
                target_name=str(
                    record.get("admin_alias")
                    or record.get("device_name")
                    or "RUBISE mobile device"
                ),
                before=None,
                after={
                    "status": "pending_admin_review",
                    "requested_at": now,
                    "requesting_ha_user_id": requesting_ha_user_id,
                },
                actor={"source": "verified_device_anchor"},
                metadata={},
                force=True,
            )
        try:
            await self._persist(
                "mobile_device_takeover_requested",
                changed_domains={"mobile_app"},
                reconcile_targets=False,
                before_save=rollback.keep_changed,
            )
        except Exception:
            invalidate = getattr(self.storage, "_touch_mobile_activity", None)
            if callable(invalidate):
                invalidate()
            rollback()
            raise
        return copy.deepcopy(request)
    def role_state(self, profile_id: str, ha_user_id: str) -> dict:
        record = self.require_for_connection(profile_id, ha_user_id)
        request = record.get("role_request")
        request = request if isinstance(request, dict) else {}
        return {
            "schema_version": 1,
            "effective_role": record.get("usage_profile"),
            "device_status": record.get("status"),
            "security_epoch": int(record.get("security_epoch", 0)),
            "requested_role": request.get("requested_role"),
            "request_id": request.get("request_id"),
            "request_status": request.get("status", "none"),
            "controls_paused": role_controls_paused(record),
            "assigned_user_id": record.get("assigned_user_id"),
        }

    async def async_request_role(self, profile_id: str, ha_user_id: str, *,
                                 request_id: str, requested_role: str,
                                 base_security_epoch: int, cancel: bool = False,
                                 authenticated_owner: str | None = None) -> dict:
        request_id = _required_id(request_id, "invalid_role_request_id")
        if requested_role not in USAGE_PROFILES:
            raise MobileDeviceError("invalid_usage_profile")
        async with storage_config_transaction(
            self.storage, fallback_lock=self._role_request_lock
        ):
            public = self.require_for_connection(profile_id, ha_user_id)
            if public.get("status") not in {"pending", "active"}:
                raise MobileDeviceError("device_not_active")
            record = self.data["devices"][public["device_id"]]
            previous = record.get("role_request")
            previous = previous if isinstance(previous, dict) else {}
            if previous.get("request_id") == request_id:
                if previous.get("requested_role") != requested_role:
                    raise MobileDeviceError("role_request_conflict")
                if not cancel or previous.get("status") == "cancelled":
                    return self.role_state(profile_id, ha_user_id)
            elif cancel:
                raise MobileDeviceError("role_request_not_found")
            elif role_controls_paused(record):
                raise MobileDeviceError("role_request_pending")
            if type(base_security_epoch) is not int or base_security_epoch < 0 or base_security_epoch != int(record.get("security_epoch", 0)):
                raise MobileDeviceError("stale_device_policy")
            crosses_shared_boundary = (
                (record.get("usage_profile") == "shared_alarm_interface")
                != (requested_role == "shared_alarm_interface")
            )
            setup_locked = bool(record.get("mobile_setup_completed_at")) or record.get("mobile_setup_required") is not True
            if (not cancel and record.get("status") == "active" and crosses_shared_boundary
                    and setup_locked and record.get("role_boundary_signed_out") is not True):
                raise MobileDeviceError("role_change_sign_out_required")
            if cancel and previous.get("status") != "pending_approval":
                raise MobileDeviceError("role_request_resolved")
            original = copy.deepcopy(record)
            original_notifications = copy.deepcopy(self.storage.data.get("notifications"))
            revision = self.revision
            now = _utc_iso()
            record["role_request"] = {
                "request_id": request_id, "requested_role": requested_role,
                "status": "cancelled" if cancel else (
                    "approved" if record.get("status") == "active" and record.get("usage_profile") == requested_role
                    else "pending_approval"
                ),
                "requested_at": previous.get("requested_at", now) if cancel else now,
                "updated_at": now,
            }
            if not cancel and crosses_shared_boundary:
                record.pop("role_boundary_signed_out", None)
            if cancel or record["role_request"]["status"] == "pending_approval":
                record["security_epoch"] = int(record.get("security_epoch", 0)) + 1
                for key in ("widget_action_key", "widget_confirmed_action_key", "widget_handle_hash",
                            "notification_action_key", "notification_handle_hash"):
                    record.pop(key, None)
            if not cancel and authenticated_owner:
                user = next((item for item in self.storage.data.get("users", [])
                             if item.get("id") == authenticated_owner), None)
                if (record.get("assigned_user_id") != authenticated_owner or not user
                        or user.get("enabled", True) is False
                        or (callable(getattr(self.storage, "evaluate_user_access_window", None))
                            and self.storage.evaluate_user_access_window(user).get("allowed") is not True)
                        or user.get("allow_personal_device_registration", True) is not True):
                    record.clear()
                    record.update(original)
                    raise MobileDeviceError("profile_registration_required")
                record["enrollment_user_id"] = authenticated_owner
                if record.get("usage_profile") != requested_role:
                    record.pop("sos_button", None)
                record["usage_profile"] = requested_role
                record["approved_usage_profile"] = requested_role
                record["status"] = "active"
                record["assigned_user_id"] = (
                    None if requested_role == "shared_alarm_interface" else authenticated_owner
                )
                record["role_request"]["status"] = "approved"
                record["role_request"]["actor_user_id"] = authenticated_owner
            record["updated_at"] = now
            persisted = False
            try:
                task = create_config_transaction_task(self._persist(
                    "mobile_device_role_requested", reconcile_targets=bool(authenticated_owner)))
                try:
                    await asyncio.shield(task)
                except asyncio.CancelledError:
                    await finish_config_transaction_task(task)
                    persisted = True
                    raise
                persisted = True
            except BaseException:
                if persisted:
                    raise
                record.clear()
                record.update(original)
                self.data["revision"] = revision
                if original_notifications is not None:
                    self.storage.data["notifications"] = original_notifications
                raise
            return self.role_state(profile_id, ha_user_id)

    def assign_in_memory(
        self,
        device_id: str,
        *,
        assigned_user_id: str | None,
        usage_profile: str,
    ) -> dict:
        device_id = _required_id(device_id, "invalid_device_id")
        usage_profile = str(usage_profile or "").strip()
        if usage_profile not in USAGE_PROFILES:
            raise MobileDeviceError("invalid_usage_profile")
        assigned_user_id = (
            _required_id(assigned_user_id, "invalid_user_id")
            if assigned_user_id or usage_profile == "personal" else None
        )
        users = self.storage.data.get("users", [])
        if isinstance(users, dict):
            users = users.values()
        user = next(
            (
                item
                for item in users
                if isinstance(item, dict) and str(item.get("id") or "") == assigned_user_id
            ),
            None,
        )
        if assigned_user_id is not None and user is None:
            raise MobileDeviceError("user_not_found")
        if usage_profile == "personal" and user.get("enabled", True) is False:
            raise MobileDeviceError("user_unavailable")
        record = self.data["devices"].get(device_id)
        if not isinstance(record, dict) or record.get("status") == "revoked":
            raise MobileDeviceError("device_not_found")
        security_changed = (
            role_controls_paused(record)
            or
            record.get("assigned_user_id") != assigned_user_id
            or record.get("usage_profile") != usage_profile
            or record.get("status") != "active"
        )
        if security_changed:
            record["security_epoch"] = int(record.get("security_epoch", 0)) + 1
            record["trusted_unlocked_actions_enabled"] = False
            record.pop("trusted_action_key", None)
            record.pop("widget_action_key", None)
            record.pop("widget_confirmed_action_key", None)
            record.pop("widget_handle_hash", None)
        if (
            record.get("assigned_user_id") != assigned_user_id
            or record.get("usage_profile") != usage_profile
        ):
            record.pop("sos_button", None)
        record.update(
            {
                "assigned_user_id": assigned_user_id,
                "usage_profile": usage_profile,
                "status": "active",
                "approved_usage_profile": usage_profile,
                "updated_at": _utc_iso(),
            }
        )
        record.pop("role_transition_requested", None)
        if role_controls_paused(record):
            request = record["role_request"]
            request["status"] = "approved" if request.get("requested_role") == usage_profile else "denied"
            request["updated_at"] = record["updated_at"]
        return self.public_record(record)

    async def async_assign(
        self,
        device_id: str,
        *,
        assigned_user_id: str | None,
        usage_profile: str,
    ) -> dict:
        async with storage_config_transaction(
            self.storage, fallback_lock=self._role_request_lock
        ):
            original = copy.deepcopy(self.data)
            notifications = copy.deepcopy(self.storage.data.get("notifications"))
            try:
                self.assign_in_memory(
                    device_id, assigned_user_id=assigned_user_id,
                    usage_profile=usage_profile,
                )
                task = create_config_transaction_task(
                    self._persist("mobile_device_assigned")
                )
                try:
                    await asyncio.shield(task)
                except asyncio.CancelledError:
                    await finish_config_transaction_task(task)
                    raise
            except Exception:
                self.data.clear()
                self.data.update(original)
                if notifications is None:
                    self.storage.data.pop("notifications", None)
                else:
                    self.storage.data["notifications"] = notifications
                raise
            return self.public_record(self.data["devices"][device_id])

    async def async_enroll_panel(self, device_id: str, *, admin: dict | None) -> dict:
        """Turn a device into an approved Alarm Panel, whatever it was before.

        The caller has proven the device and an administrator's credential.
        """
        async with storage_config_transaction(
            self.storage, fallback_lock=self._role_request_lock
        ):
            record = self.data["devices"].get(_required_id(device_id, "invalid_device_id"))
            if not isinstance(record, dict) or record.get("status") not in {
                "pending", "active", "signed_out"
            }:
                raise MobileDeviceError("device_not_active")
            rollback = capture_containers(self.storage.data, (
                "mobile_app", "notifications", "audit_log", "_history_projection_outbox"))
            before = self.audit_record(record)
            try:
                self.assign_in_memory(
                    device_id, assigned_user_id=None, usage_profile="shared_alarm_interface")
                for key in (
                    "role_boundary_signed_out", "signed_out_at", "enrollment_user_id",
                    "notification_action_key", "notification_handle_hash",
                ):
                    record.pop(key, None)
                self._audit_panel_enrolled(record, admin, before=before)
                task = create_config_transaction_task(self._persist(
                    "mobile_panel_enrolled",
                    changed_domains={"mobile_app", "notifications", "credentials"}))
                try:
                    await asyncio.shield(task)
                except asyncio.CancelledError:
                    await finish_config_transaction_task(task)
                    raise
            except Exception:
                rollback()
                raise
            return self.public_record(self.data["devices"][device_id])

    def _audit_panel_enrolled(self, record: dict, admin: dict | None, *, before: dict | None) -> None:
        audit = getattr(self.storage, "append_config_audit", None)
        if not callable(audit):
            return
        audit(
            category="mobile_app_registration",
            action="panel_enrolled",
            target_type="mobile_app_registration",
            target_id=str(record.get("device_id") or ""),
            target_name=str(record.get("admin_alias") or record.get("device_name") or "RUBISE mobile device"),
            before=before,
            after=self.audit_record(record),
            actor={
                "source": "alarm_panel_setup",
                **({"user_id": str(admin.get("id") or ""), "user_name": str(admin.get("name") or "")}
                   if isinstance(admin, dict) else {}),
            },
            metadata={},
            force=True,
        )

    async def async_set_status(self, device_id: str, status: str) -> dict:
        async with storage_config_transaction(self.storage, fallback_lock=self._role_request_lock):
            task = create_config_transaction_task(self._commit_status(device_id, status))
            try:
                record = await asyncio.shield(task)
            except asyncio.CancelledError:
                await finish_config_transaction_task(task)
                raise
        if status == "revoked":
            await self._async_remove_ha_registrations([record])
        return self.public_record(record)

    async def _commit_status(self, device_id, status):
        rollback = self._capture_registration_rollback(notifications=True)
        try:
            record = self._set_status_in_memory(device_id, status)
            await self._persist("mobile_device_status_changed")
        except BaseException:
            rollback()
            raise
        return record

    def _set_status_in_memory(self, device_id: str, status: str) -> dict:
        device_id = _required_id(device_id, "invalid_device_id")
        if status not in DEVICE_STATUSES - {"pending"}:
            raise MobileDeviceError("invalid_device_status")
        record = self.data["devices"].get(device_id)
        if not isinstance(record, dict):
            raise MobileDeviceError("device_not_found")
        if status == "revoked":
            from .mobile_restoration import capture_restoration_capsule
            capture_restoration_capsule(self.storage.data, record, self.server_generation)
        if record.get("status") != status:
            _remember_approved_role(record)
            record["security_epoch"] = int(record.get("security_epoch", 0)) + 1
            if status in {"disabled", "revoked"}:
                record["trusted_unlocked_actions_enabled"] = False
                record.pop("trusted_action_key", None)
                record.pop("widget_action_key", None)
                record.pop("widget_confirmed_action_key", None)
                record.pop("widget_handle_hash", None)
                record.pop("notification_action_key", None)
                record.pop("notification_handle_hash", None)
        record["status"] = status
        record["updated_at"] = _utc_iso()
        if status == "revoked":
            record.pop("approved_usage_profile", None)
            record.pop("sos_button", None)
            record["assigned_user_id"] = None
            record["identity_key"] = None
            record["action_key"] = None
            record["recovery_key"] = None
            record["trusted_action_key"] = None
            record["trusted_unlocked_actions_enabled"] = False
            record["device_anchor_key"] = None
            record["revoked_at"] = record["updated_at"]
            record["revocation_reason"] = record.get("revocation_reason") or "manual"
            record["widget_action_key"] = None
            record["widget_confirmed_action_key"] = None
            record.pop("widget_handle_hash", None)
            record.pop("notification_action_key", None)
            record.pop("notification_handle_hash", None)
            record["native_target_enabled"] = False
            record.pop("push_status", None)
            record.pop("widget_status", None)
            self.data["tombstones"][device_id] = {
                "revoked_at": record["updated_at"],
                "profile_id": record["profile_id"],
            }
        return record

    async def async_admin_manage(
        self,
        *,
        action: str,
        device_ids: list[str],
        alias: object = None,
        confirmed: bool = False,
        actor: dict | None = None,
        role_request_id: object = None,
        base_security_epoch: object = None,
    ) -> dict:
        """Atomically manage safe administrator-controlled registration state."""
        action = str(action or "").strip()
        if action not in {
            "set_alias", "disable", "enable", "revoke", "forget",
            "approve_takeover", "reject_takeover",
            "deny_role_request", "sos_button_on", "sos_button_off",
        }:
            raise MobileDeviceError("invalid_mobile_device_action")
        if not isinstance(device_ids, list) or not 1 <= len(device_ids) <= 50:
            raise MobileDeviceError("invalid_mobile_device_ids")
        clean_ids = list(
            dict.fromkeys(
                _required_id(value, "invalid_device_id") for value in device_ids
            )
        )
        if action in {"set_alias", "approve_takeover", "reject_takeover"} and len(clean_ids) != 1:
            raise MobileDeviceError("mobile_device_alias_requires_one_device")
        clean_alias = _admin_alias(alias) if action == "set_alias" else ""
        if action == "deny_role_request":
            if len(clean_ids) != 1:
                raise MobileDeviceError("role_review_requires_one_device")
            role_request_id = _required_id(role_request_id, "invalid_role_request_id")
            if type(base_security_epoch) is not int or base_security_epoch < 0:
                raise MobileDeviceError("invalid_security_epoch")
            if confirmed is not True:
                raise MobileDeviceError("explicit_confirmation_required")
        if action in {"revoke", "forget", "approve_takeover", "reject_takeover", "sos_button_on"} and confirmed is not True:
            raise MobileDeviceError("explicit_confirmation_required")
        if action in {"sos_button_on", "sos_button_off"} and len(clean_ids) != 1:
            raise MobileDeviceError("sos_button_requires_one_device")

        root = self.data
        records: list[tuple[str, dict]] = []
        for device_id in clean_ids:
            record = root["devices"].get(device_id)
            if not isinstance(record, dict):
                raise MobileDeviceError("device_not_found")
            if record.get("status") == "revoked" and action != "forget":
                raise MobileDeviceError("device_revoked")
            if action == "forget" and record.get("status") != "revoked":
                raise MobileDeviceError("mobile_device_not_revoked")
            reenrollment = getattr(self, "_reenrollment", None)
            if action == "forget" and reenrollment is not None and device_id in reenrollment.pinned_device_ids():
                raise MobileDeviceError("reenrollment_source_pinned")
            if action == "enable" and record.get("status") != "disabled":
                raise MobileDeviceError("mobile_device_not_disabled")
            if action in {"approve_takeover", "reject_takeover"} and not isinstance(
                record.get("takeover_request"), dict
            ):
                raise MobileDeviceError("device_takeover_not_pending")
            if action == "sos_button_on" and (
                record.get("usage_profile") != "personal"
                or record.get("status") != "active"
                or not record.get("assigned_user_id")
            ):
                raise MobileDeviceError("sos_button_personal_only")
            records.append((device_id, record))
            if action == "deny_role_request":
                if not role_controls_paused(record):
                    raise MobileDeviceError("role_request_not_pending")
                if record["role_request"].get("request_id") != role_request_id:
                    raise MobileDeviceError("role_request_conflict")
                if record.get("security_epoch") != base_security_epoch:
                    raise MobileDeviceError("stale_security_epoch")

        # A failed save undoes this change only, never another writer's.
        rollback = capture_containers(self.storage.data, (
            "mobile_app", "notifications", "sensor_alerts", "sensor_manager", "security",
            "escalation", "audit_log", "_history_projection_outbox"))
        notification_devices = self.storage.data.get("notifications", {}).get(
            "devices", {}
        )
        changed_target_ids: set[str] = set()
        now = _utc_iso()
        try:
            for device_id, record in records:
                before = self.audit_record(record)
                target_id = str(record.get("native_target_id") or "").strip()
                target = (
                    notification_devices.get(target_id)
                    if isinstance(notification_devices, dict) and target_id
                    else None
                )
                previous_status = str(record.get("status") or "pending")

                if action == "set_alias":
                    record["admin_alias"] = clean_alias or None
                    record["updated_at"] = now
                elif action == "sos_button_on":
                    record["sos_button"] = {
                        "enabled": True,
                        "assigned_user_id": record.get("assigned_user_id"),
                        "ha_user_id": record.get("ha_user_id"),
                        "installation_id": record.get("installation_id"),
                        "granted_at": now,
                    }
                    self._advance_device_policy_revision(record)
                    record["updated_at"] = now
                elif action == "sos_button_off":
                    if record.pop("sos_button", None) is not None:
                        self._advance_device_policy_revision(record)
                        record["updated_at"] = now
                elif action == "disable":
                    if previous_status != "disabled":
                        _remember_approved_role(record)
                        record["security_epoch"] = int(
                            record.get("security_epoch", 0)
                        ) + 1
                        record["status"] = "disabled"
                        record["updated_at"] = now
                        record["trusted_unlocked_actions_enabled"] = False
                        record.pop("trusted_action_key", None)
                        record.pop("widget_action_key", None)
                        record.pop("widget_confirmed_action_key", None)
                        record.pop("widget_handle_hash", None)
                        record.pop("notification_action_key", None)
                        record.pop("notification_handle_hash", None)
                        if isinstance(target, dict):
                            record["resume_target_enabled"] = (
                                target.get("enabled") is True
                            )
                            target["enabled"] = False
                            target["rubise_mobile_status"] = "disabled"
                            target["availability_reason"] = (
                                "rubise_mobile_device_disabled"
                            )
                            changed_target_ids.add(target_id)
                elif action == "enable":
                    record["security_epoch"] = int(
                        record.get("security_epoch", 0)
                    ) + 1
                    next_status = _restored_device_status(record)
                    record["status"] = next_status
                    record["updated_at"] = now
                    if isinstance(target, dict):
                        target["rubise_mobile_status"] = next_status
                        target["enabled"] = bool(
                            next_status == "active"
                            and record.pop("resume_target_enabled", False)
                        )
                        if next_status == "active":
                            target.pop("availability_reason", None)
                        else:
                            target["availability_reason"] = (
                                "rubise_mobile_device_pending"
                            )
                        changed_target_ids.add(target_id)
                    else:
                        record.pop("resume_target_enabled", None)
                elif action == "deny_role_request":
                    record["role_request"].update({"status": "denied", "updated_at": now})
                    record["security_epoch"] = int(record.get("security_epoch", 0)) + 1
                    record["updated_at"] = now
                    for field in ("trusted_action_key", "widget_action_key", "widget_confirmed_action_key",
                                  "widget_handle_hash", "notification_action_key",
                                  "notification_handle_hash"):
                        record.pop(field, None)
                    record["trusted_unlocked_actions_enabled"] = False
                    if target_id:
                        changed_target_ids.add(target_id)
                elif action == "reject_takeover":
                    record.pop("takeover_request", None)
                    record["updated_at"] = now
                elif action == "approve_takeover":
                    record.pop("approved_usage_profile", None)
                    record.pop("sos_button", None)
                    takeover = record.get("takeover_request")
                    if not isinstance(takeover, dict):
                        raise MobileDeviceError("device_takeover_not_pending")
                    record["security_epoch"] = int(
                        record.get("security_epoch", 0)
                    ) + 1
                    record.update({
                        "ha_user_id": _required_id(
                            takeover.get("requesting_ha_user_id"),
                            "invalid_ha_user",
                        ),
                        "assigned_user_id": None,
                        "usage_profile": "personal",
                        "status": "pending",
                        "native_target_id": None,
                        "native_target_enabled": False,
                        "updated_at": now,
                    })
                    for field in (
                        "identity_key", "action_key", "recovery_key",
                        "trusted_action_key",
                        "widget_action_key", "widget_confirmed_action_key",
                        "widget_handle_hash", "notification_action_key",
                        "notification_handle_hash", "push_status",
                        "widget_status", "resume_target_enabled",
                        "signed_out_at",
                    ):
                        record.pop(field, None)
                    record["trusted_unlocked_actions_enabled"] = False
                    record.pop("takeover_request", None)
                    if isinstance(target, dict):
                        target["enabled"] = False
                        target["rubise_mobile_status"] = "takeover_approved"
                        target["availability_reason"] = (
                            "rubise_mobile_takeover_requires_setup"
                        )
                        for field in (
                            "rubise_mobile_device_id", "rubise_profile_id",
                            "rubise_installation_id", "rubise_assigned_user_id",
                            "rubise_usage_profile", "mobile_app_device_id",
                            "mobile_app_webhook_id", "push_registration_linked",
                        ):
                            target.pop(field, None)
                        changed_target_ids.add(target_id)
                elif action == "revoke":
                    from .mobile_restoration import capture_restoration_capsule
                    capture_restoration_capsule(self.storage.data, record, self.server_generation)
                    replaced_target_id = (
                        str(target.get("migrated_from_target_id") or "").strip()
                        if isinstance(target, dict) else ""
                    )
                    if replaced_target_id:
                        # The device this phone took notifications over from;
                        # Registration History offers to bring it back.
                        record["replaced_target_id"] = replaced_target_id
                    record.pop("approved_usage_profile", None)
                    record.pop("sos_button", None)
                    record["security_epoch"] = int(
                        record.get("security_epoch", 0)
                    ) + 1
                    record.update(
                        {
                            "status": "revoked",
                            "assigned_user_id": None,
                            "identity_key": None,
                            "action_key": None,
                            "recovery_key": None,
                            "trusted_action_key": None,
                            "trusted_unlocked_actions_enabled": False,
                            "device_anchor_key": None,
                            "revoked_at": now,
                            "revocation_reason": record.get("revocation_reason") or "manual",
                            "native_target_id": None,
                            "native_target_enabled": False,
                            "updated_at": now,
                        }
                    )
                    record.pop("push_status", None)
                    record.pop("widget_status", None)
                    record.pop("resume_target_enabled", None)
                    record.pop("widget_action_key", None)
                    record.pop("widget_confirmed_action_key", None)
                    record.pop("widget_handle_hash", None)
                    record.pop("notification_action_key", None)
                    record.pop("notification_handle_hash", None)
                    root["tombstones"][device_id] = {
                        "revoked_at": now,
                        "profile_id": record.get("profile_id"),
                        "admin_alias": record.get("admin_alias"),
                        "device_name": record.get("device_name"),
                        "platform": record.get("platform"),
                        "installation_id": record.get("installation_id"),
                    }
                    if isinstance(target, dict):
                        from .notifications import companion_device_security

                        security = companion_device_security(target_id, target)
                        security.update(
                            {
                                "assigned_user_id": "",
                                "usage_profile": "notification_only",
                                "secure_action_enabled": False,
                                "default_policy": "inherit",
                                "pin_fallback": False,
                                "action_overrides": {},
                                "assigned_at": None,
                                "updated_at": now,
                            }
                        )
                        companion_device_security(target_id, target)
                        target["enabled"] = False
                        target["rubise_mobile_status"] = "revoked"
                        target["availability_reason"] = (
                            "rubise_mobile_device_revoked"
                        )
                        rubise_owned = (
                            str(target.get("target_type") or "") == "rubise_native_app"
                            or str(target.get("source") or "") == "rubise_registration"
                            or str(target_id).startswith("rubise_app_")
                            or target.get("auto_discovered") is True
                        )
                        for field in (
                            "rubise_mobile_device_id",
                            "rubise_profile_id",
                            "rubise_installation_id",
                            "rubise_assigned_user_id",
                            "rubise_usage_profile",
                            "mobile_app_device_id",
                            "mobile_app_webhook_id",
                            "push_registration_linked",
                        ):
                            target.pop(field, None)
                        if rubise_owned:
                            try:
                                from .notification_device_lifecycle import (
                                    exclude_notification_target,
                                )
                            except ImportError:
                                from notification_device_lifecycle import (
                                    exclude_notification_target,
                                )
                            exclude_notification_target(
                                self.storage.data,
                                target_id,
                                excluded_at=now,
                            )
                        changed_target_ids.add(target_id)
                elif action == "forget":
                    safe_device_id = re.sub(r"[^a-zA-Z0-9_-]", "_", str(device_id))[:128]
                    installation_id = str(record.get("installation_id") or "").strip()
                    leftover_ids = []
                    if target_id:
                        leftover_ids.append(target_id)
                    if safe_device_id:
                        leftover_ids.append(f"rubise_app_{safe_device_id}")
                    for candidate_id, candidate in (
                        notification_devices.items()
                        if isinstance(notification_devices, dict)
                        else []
                    ):
                        if not isinstance(candidate, dict):
                            continue
                        if (
                            str(candidate.get("rubise_mobile_device_id") or "") == device_id
                            or (
                                str(candidate_id).startswith("rubise_app_")
                                and installation_id
                                and str(candidate.get("mobile_app_device_id") or "")
                                == installation_id
                            )
                        ):
                            leftover_ids.append(str(candidate_id))
                    try:
                        from .notification_device_lifecycle import (
                            exclude_notification_target,
                            purge_notification_target,
                        )
                    except ImportError:
                        from notification_device_lifecycle import (
                            exclude_notification_target,
                            purge_notification_target,
                        )
                    for leftover_id in list(dict.fromkeys(leftover_ids)):
                        leftover = notification_devices.get(leftover_id)
                        if not isinstance(leftover, dict):
                            continue
                        if str(leftover.get("lifecycle_state") or "active") != "excluded":
                            exclude_notification_target(
                                self.storage.data,
                                leftover_id,
                                excluded_at=now,
                            )
                        purge_notification_target(
                            self.storage.data,
                            leftover_id,
                            purged_at=now,
                        )
                        changed_target_ids.add(leftover_id)
                    record["status"] = "revoked"
                    record["native_target_id"] = None
                    record["updated_at"] = now
                    root["devices"].pop(device_id, None)
                    root["tombstones"].pop(device_id, None)

                if hasattr(self.storage, "append_config_audit"):
                    self.storage.append_config_audit(
                        category="mobile_app_registration",
                        action=action,
                        target_type="mobile_app_registration",
                        target_id=device_id,
                        target_name=str(
                            record.get("admin_alias")
                            or record.get("device_name")
                            or device_id
                        ),
                        before=before,
                        after=self.audit_record(record),
                        actor=actor or {},
                        metadata={
                            "linked_notification_target": target_id or None,
                        },
                        force=True,
                    )

            await self._persist(
                "mobile_app_registrations_managed",
                changed_domains={"mobile_app", "notifications", "credentials"},
                reconcile_targets=action != "deny_role_request",
                before_save=rollback.keep_changed,
            )
        except Exception:
            invalidate = getattr(self.storage, "_touch_mobile_activity", None)
            if callable(invalidate):
                invalidate()
            rollback()
            raise

        if action == "revoke":
            await self._async_remove_ha_registrations([record for _, record in records])
        return {
            "action": action,
            "affected": len(records),
            "device_ids": clean_ids,
            "target_ids": sorted(changed_target_ids),
        }
    async def async_revoke_for_removed_ha_user(self, ha_user_id: str) -> dict:
        """Revoke every live registration owned by a Home Assistant user that was deleted.

        The deleted user can no longer sign in, but without this the
        registration stays active and its notification target keeps receiving
        alarm alerts.
        """
        ha_user_id = str(ha_user_id or "").strip()
        revoked: list[str] = []
        target_ids: list[str] = []
        if not ha_user_id:
            return {"device_ids": revoked, "target_ids": target_ids}
        live = [
            device_id
            for device_id, record in self.data["devices"].items()
            if isinstance(record, dict)
            and record.get("ha_user_id") == ha_user_id
            and record.get("status") != "revoked"
        ]
        for start in range(0, len(live), 50):
            result = await self.async_admin_manage(
                action="revoke",
                device_ids=live[start:start + 50],
                confirmed=True,
                actor={"type": "system", "method": "system", "reason": "ha_user_removed"},
            )
            revoked.extend(result.get("device_ids", []))
            target_ids.extend(result.get("target_ids", []))
        return {"device_ids": revoked, "target_ids": target_ids}

    async def async_update_push_status(
        self,
        profile_id: str,
        ha_user_id: str,
        *,
        local_channel: bool,
        cloud_registration: bool,
        notification_permission: str,
        provider_token_generation: int,
        last_successful_receive: object = None,
        action_authorization: str = "always_authenticate",
        device_secure: bool | None = None,
        presentation_mode: str | None = None,
        presentation_settings_seq: int | None = None,
    ) -> dict:
        public = self.require_for_connection(profile_id, ha_user_id)
        permission = str(notification_permission or "").strip()
        if permission not in NOTIFICATION_PERMISSIONS:
            raise MobileDeviceError("invalid_notification_permission")
        generation = int(provider_token_generation)
        if not 0 <= generation <= 2_147_483_647:
            raise MobileDeviceError("invalid_provider_token_generation")
        action_authorization = str(action_authorization or "").strip()
        if action_authorization not in {
            "unlocked_device_fast", "always_authenticate", "status_only"
        }:
            raise MobileDeviceError("invalid_notification_action_authorization")
        status = {
            "local_channel": bool(local_channel),
            "cloud_registration": bool(cloud_registration),
            "notification_permission": permission,
            "provider_token_generation": generation,
            "action_authorization": action_authorization,
            "last_successful_receive": _optional_utc_iso(
                last_successful_receive, "invalid_last_successful_receive"
            ),
            "reported_at": _utc_iso(),
        }
        if isinstance(device_secure, bool):
            status["device_secure"] = device_secure
        if presentation_mode == "phone_settings_v1":
            status["presentation_mode"] = presentation_mode
            if type(presentation_settings_seq) is int and 0 <= presentation_settings_seq <= 2_147_483_647:
                status["presentation_settings_seq"] = presentation_settings_seq
        record = self.data["devices"][public["device_id"]]
        record["push_status"] = status
        target_id = str(record.get("native_target_id") or "").strip()
        notifications = self.storage.data.get("notifications", {})
        targets = notifications.get("devices", {}) if isinstance(notifications, dict) else {}
        target = targets.get(target_id) if isinstance(targets, dict) else None
        if isinstance(target, dict):
            target["notification_action_authorization"] = action_authorization
            if isinstance(device_secure, bool):
                target["rubise_device_secure"] = device_secure
            else:
                target.pop("rubise_device_secure", None)
            # Shown in the panel: "Applies its own settings (up to date)".
            if "presentation_mode" in status:
                target["rubise_presentation"] = {
                    "mode": status["presentation_mode"],
                    "settings_seq": status.get("presentation_settings_seq"),
                }
            else:
                target.pop("rubise_presentation", None)
        record["last_seen_at"] = status["reported_at"]
        record["last_trusted_activity_at"] = status["reported_at"]
        record["updated_at"] = status["reported_at"]
        # Readiness, receipts, and trusted-activity timestamps are runtime
        # observations. They must not invalidate an administrator workflow that
        # is editing durable registration settings.
        await self._persist("mobile_push_status_updated", emit_config_changed=False)
        return {
            "schema_version": 1,
            "device_id": record["device_id"],
            "push_status": copy.deepcopy(status),
            "mobile_revision": self.revision,
        }

    async def async_update_widget_status(
        self,
        profile_id: str,
        ha_user_id: str,
        *,
        platform: str,
        supported_families: list[str],
        configured_count: int | None,
        snapshot_revision: int,
        last_refresh: object = None,
    ) -> dict:
        public = self.require_for_connection(profile_id, ha_user_id)
        platform = str(platform or "").strip().lower()
        if platform not in PLATFORMS:
            raise MobileDeviceError("unsupported_platform")
        families = list(dict.fromkeys(str(value) for value in supported_families))
        if len(families) > 12 or any(value not in WIDGET_FAMILIES for value in families):
            raise MobileDeviceError("invalid_widget_families")
        if configured_count is not None and not 0 <= int(configured_count) <= 64:
            raise MobileDeviceError("invalid_widget_configured_count")
        revision = int(snapshot_revision)
        if not 0 <= revision <= 2_147_483_647:
            raise MobileDeviceError("invalid_widget_snapshot_revision")
        status = {
            "platform": platform,
            "supported_families": families,
            "configured_count": None
            if configured_count is None
            else int(configured_count),
            "snapshot_revision": revision,
            "last_refresh": _optional_utc_iso(
                last_refresh, "invalid_widget_last_refresh"
            ),
            "reported_at": _utc_iso(),
        }
        record = self.data["devices"][public["device_id"]]
        record["widget_status"] = status
        record["last_seen_at"] = status["reported_at"]
        record["last_trusted_activity_at"] = status["reported_at"]
        record["updated_at"] = status["reported_at"]
        await self._persist("mobile_widget_status_updated", emit_config_changed=False)
        return {
            "schema_version": 1,
            "device_id": record["device_id"],
            "widget_status": copy.deepcopy(status),
            "mobile_revision": self.revision,
        }

    def registration_settings(self) -> dict:
        settings = self.data["registration_settings"]
        return {
            "inactive_days": int(settings["inactive_days"]),
            "revoked_retention_days": int(settings["revoked_retention_days"]),
            "last_maintenance_at": settings.get("last_maintenance_at"),
        }

    def preview_registration_settings(self, *, inactive_days: int) -> dict:
        if not MIN_INACTIVE_REGISTRATION_DAYS <= int(inactive_days) <= MAX_INACTIVE_REGISTRATION_DAYS:
            raise MobileDeviceError("invalid_registration_inactive_days")
        limit = int(inactive_days) * 86400
        affected = []
        for device_id, record in self.data["devices"].items():
            if not isinstance(record, dict) or record.get("status") not in {"pending", "active", "signed_out"}:
                continue
            if self._inactivity(record)["seconds"] >= limit:
                affected.append(str(device_id))
        return {"affected": len(affected), "device_ids": affected[:50]}

    def _inactivity(self, record: dict) -> dict:
        """How long this phone has been inactive while RUBISE was running.

        Counted on the monotonic clock between maintenance runs. Time with Home
        Assistant off, a clock jump or an old restored backup adds nothing: no
        phone could report then.
        """
        since = (record.get("last_trusted_activity_at") or record.get("last_seen_at")
                 or record.get("created_at"))
        counted = record.get("inactivity")
        if not isinstance(counted, dict) or counted.get("since") != since:
            # New activity. The time before the next run is not counted.
            return {"since": since, "seconds": 0}
        elapsed = (0 if self._inactivity_counted_at is None
                   else self._monotonic() - self._inactivity_counted_at)
        return {"since": since, "seconds": int(counted.get("seconds") or 0) + max(0, round(elapsed))}

    async def async_update_registration_settings(
        self,
        *,
        inactive_days: object,
        revoked_retention_days: object,
        confirmed: bool = False,
        actor: dict | None = None,
    ) -> dict:
        try:
            inactive = int(inactive_days)
            retention = int(revoked_retention_days)
        except (TypeError, ValueError) as error:
            raise MobileDeviceError("invalid_registration_retention") from error
        if not MIN_INACTIVE_REGISTRATION_DAYS <= inactive <= MAX_INACTIVE_REGISTRATION_DAYS:
            raise MobileDeviceError("invalid_registration_inactive_days")
        if not MIN_REVOKED_RETENTION_DAYS <= retention <= MAX_REVOKED_RETENTION_DAYS:
            raise MobileDeviceError("invalid_registration_revoked_retention_days")
        preview = self.preview_registration_settings(inactive_days=inactive)
        current = self.registration_settings()
        if inactive < int(current["inactive_days"]) and preview["affected"] and confirmed is not True:
            raise MobileDeviceError("registration_retention_confirmation_required")
        self.data["registration_settings"].update({
            "inactive_days": inactive,
            "revoked_retention_days": retention,
        })
        if hasattr(self.storage, "append_config_audit"):
            self.storage.append_config_audit(
                category="mobile_app_registration",
                action="retention_settings_updated",
                target_type="mobile_app_registration_settings",
                target_id="registration_settings",
                target_name="Mobile app registration retention",
                before=current,
                after=self.registration_settings(),
                actor=actor or {},
                metadata={"immediately_affected": preview["affected"]},
                force=True,
            )
        await self._persist("mobile_registration_settings_updated")
        maintenance = await self.async_run_maintenance()
        return {"settings": self.registration_settings(), "maintenance": maintenance}

    async def async_record_trusted_activity(
        self, profile_id: str, ha_user_id: str, *, operation: str
    ) -> None:
        public = self.require_for_connection(profile_id, ha_user_id)
        record = self.data["devices"].get(public["device_id"])
        if not isinstance(record, dict):
            return
        now = _utc_iso()
        record["last_seen_at"] = now
        record["last_trusted_activity_at"] = now
        scheduler = getattr(self.storage, "schedule_save", None)
        if callable(scheduler):
            scheduler(
                emit_config_changed=False,
                changed_domains={"mobile_app"},
                operation=f"mobile_trusted_activity_{_bounded_text(operation, 48)}",
                delay_seconds=1.0,
            )
        else:
            await self.storage.save(
                emit_config_changed=False,
                changed_domains={"mobile_app"},
                change_source="mobile_device_manager",
                operation="mobile_trusted_activity",
            )

    async def async_mark_signed_out(self, device_id: str, *,
                                    preserve_registration_keys: bool = False,
                                    transition_role: str | None = None) -> dict:
        device_id = _required_id(device_id, "invalid_device_id")
        record = self.data["devices"].get(device_id)
        if not isinstance(record, dict) or record.get("status") == "revoked":
            raise MobileDeviceError("device_not_found")
        if transition_role is not None:
            if (
                record.get("usage_profile") != "shared_alarm_interface"
                or transition_role not in {"personal", "notification_only"}
            ):
                raise MobileDeviceError("invalid_role_transition")
        original = copy.deepcopy(record)
        original_notifications = copy.deepcopy(self.storage.data.get("notifications"))
        revision = self.revision
        now = _utc_iso()
        _remember_approved_role(record)
        record["security_epoch"] = int(record.get("security_epoch", 0)) + 1
        record["status"] = "signed_out"
        record["signed_out_at"] = now
        record["role_boundary_signed_out"] = True
        if transition_role is None:
            record.pop("role_transition_requested", None)
        else:
            record["role_transition_requested"] = transition_role
        record["updated_at"] = now
        for field in (
            "identity_key", "action_key", "recovery_key", "trusted_action_key",
            "widget_action_key", "widget_confirmed_action_key",
            "widget_handle_hash", "notification_action_key",
            "notification_handle_hash", "push_status", "widget_status",
        ):
            if preserve_registration_keys and field in {
                "identity_key", "action_key", "recovery_key"
            }:
                continue
            record.pop(field, None)
        record["trusted_unlocked_actions_enabled"] = False
        target_id = str(record.get("native_target_id") or "")
        targets = self.storage.data.get("notifications", {}).get("devices", {})
        target = targets.get(target_id) if isinstance(targets, dict) else None
        if isinstance(target, dict):
            record["resume_target_enabled"] = target.get("enabled") is True
            target["enabled"] = False
            target["rubise_mobile_status"] = "signed_out"
            target["availability_reason"] = "rubise_mobile_device_signed_out"
        persisted = False
        try:
            task = asyncio.create_task(self._persist(
                "mobile_device_signed_out",
                changed_domains={"mobile_app", "notifications", "credentials"},
            ))
            try:
                await asyncio.shield(task)
            except asyncio.CancelledError:
                await task
                persisted = True
                raise
            persisted = True
        except BaseException:
            if persisted:
                raise
            record.clear()
            record.update(original)
            self.data["revision"] = revision
            if original_notifications is None:
                self.storage.data.pop("notifications", None)
            else:
                self.storage.data["notifications"] = original_notifications
            raise
        return self.public_record(record)

    async def async_run_maintenance(self, *, now: datetime | None = None) -> dict:
        async with self._maintenance_lock:
            return await self._async_run_maintenance_locked(now=now)

    async def _async_run_maintenance_locked(
        self, *, now: datetime | None = None
    ) -> dict:
        now = (now or datetime.now(timezone.utc)).astimezone(timezone.utc)
        if self.data.get("departure_reconciliation_migration", 0) < 1:
            if any(record.get("replaces_device_id") or record.get("replacement_audit")
                   for record in self._all_records()):
                self._mark_departure_reconciliation_pending()
            self.data["departure_reconciliation_migration"] = 1
        settings = self.registration_settings()
        inactive_limit = int(settings["inactive_days"]) * 86400
        retention_cutoff = now - timedelta(days=int(settings["revoked_retention_days"]))
        stale_ids = []
        purge_ids = []
        reenrollment = getattr(self, "_reenrollment", None)
        pinned = reenrollment.pinned_device_ids() if reenrollment is not None else set()
        for device_id, record in list(self.data["devices"].items()):
            if not isinstance(record, dict):
                continue
            status = str(record.get("status") or "pending")
            if status in {"pending", "active", "signed_out"}:
                record["inactivity"] = self._inactivity(record)
                if record["inactivity"]["seconds"] >= inactive_limit:
                    stale_ids.append(str(device_id))
            elif status == "revoked":
                revoked = _parse_utc(
                    record.get("revoked_at")
                    or (self.data.get("tombstones", {}).get(device_id) or {}).get("revoked_at")
                    or record.get("updated_at")
                )
                if revoked is not None and revoked <= retention_cutoff and device_id not in pinned:
                    purge_ids.append(str(device_id))
        self._inactivity_counted_at = self._monotonic()
        revoked_count = 0
        purged_count = 0
        for offset in range(0, len(stale_ids), 50):
            batch = stale_ids[offset:offset + 50]
            if batch:
                await self.async_admin_manage(
                    action="revoke", device_ids=batch, confirmed=True,
                    actor={"source": "registration_maintenance"},
                )
                revoked_count += len(batch)
                for device_id in batch:
                    record = self.data["devices"].get(device_id)
                    if isinstance(record, dict):
                        record["revocation_reason"] = "inactive"
                        record["revoked_at"] = now.isoformat(timespec="milliseconds")
        for offset in range(0, len(purge_ids), 50):
            batch = purge_ids[offset:offset + 50]
            if batch:
                await self.async_admin_manage(
                    action="forget", device_ids=batch, confirmed=True,
                    actor={"source": "registration_maintenance"},
                )
                purged_count += len(batch)
                for device_id in batch:
                    self.data.get("tombstones", {}).pop(device_id, None)
        self.data["registration_settings"]["last_maintenance_at"] = now.isoformat(timespec="milliseconds")
        await self._persist(
            "mobile_registration_maintenance_completed",
            changed_domains={"mobile_app", "notifications", "credentials"},
        )
        ha_removed = await self.async_sweep_ha_registrations(now=now)
        self._refresh_notify_name_conflict_issues()
        await self._async_reload_departure_rules()
        self._ensure_departure_reconciliation_runner()
        return {
            "revoked": revoked_count,
            "purged": purged_count,
            "ha_devices_removed": len(ha_removed),
            "settings": self.registration_settings(),
        }

    def _mark_departure_reconciliation_pending(self):
        self.data["departure_reconciliation_pending"] = uuid4().hex

    def _ensure_departure_reconciliation_runner(self):
        if (not self._started or not self.data.get("departure_reconciliation_pending")
                or self._departure_reconciliation_task is not None):
            return
        coroutine = self._departure_reconciliation_runner()
        background = getattr(self.hass, "async_create_background_task", None)
        self._departure_reconciliation_task = (
            background(coroutine, "RUBISE registration departure reconciliation")
            if callable(background) else asyncio.create_task(coroutine)
        )

    async def _departure_reconciliation_runner(self):
        delay = DEPARTURE_RECONCILIATION_INITIAL_SECONDS
        try:
            while self._started and self.data.get("departure_reconciliation_pending"):
                await asyncio.sleep(delay)
                if not self._started:
                    return
                try:
                    if await self._async_reload_departure_rules():
                        return
                except Exception:
                    _LOGGER.warning("RUBISE departure reconciliation remains pending", exc_info=True)
                delay = min(300, delay * 2)
        finally:
            if self._departure_reconciliation_task is asyncio.current_task():
                self._departure_reconciliation_task = None
                self._ensure_departure_reconciliation_runner()

    async def _async_reload_departure_rules(self) -> bool:
        from .const import DOMAIN

        async with self._departure_reconciliation_lock:
            token = self.data.get("departure_reconciliation_pending")
            if not token:
                return True
            data = getattr(self.hass, "data", None)
            manager = data.get(DOMAIN, {}).get("smart_arm_triggers") if isinstance(data, dict) else None
            if manager is None:
                return False
            reenrolled = [record for record in self._all_records()
                          if record.get("status") == "active"
                          and (record.get("reenrollment") or {}).get("runtime_pending")]
            changed_rules = {rule_id for record in reenrolled
                             for rule_id in record["reenrollment"].get("rule_ids", [])}
            if reenrolled:
                from .mobile_reenrollment import departure_root
                async with storage_config_transaction(self.storage, fallback_lock=self._role_request_lock):
                    rollback = capture_containers(self.storage.data, ("mobile_app", "notifications", "sensor_manager"))
                    try:
                        from .notifications import reconcile_rubise_native_notification_targets
                        reconcile_rubise_native_notification_targets(self.hass, self.storage)
                        protocol = data.get(DOMAIN, {}).get("mobile_protocol_manager")
                        ready = True
                        for record in reenrolled:
                            target = self.storage.data.get("notifications", {}).get("devices", {}).get(record.get("native_target_id"), {})
                            ready = ready and target.get("rubise_link_verified") is True
                            if record["reenrollment"].get("rule_ids"):
                                tracker = protocol._dedicated_mobile_tracker(record, data[DOMAIN]) if protocol is not None else None
                                ready = ready and bool(tracker)
                                if tracker:
                                    for rule in departure_root(self.storage.data).get("profiles", []):
                                        if rule.get("owner_device_id") == record["device_id"]:
                                            previous = rule.get("primary_entity")
                                            rule["primary_entity"] = tracker
                                            rule["entities"] = [tracker if entity == previous else entity for entity in rule.get("entities", [])] or [tracker]
                        await self._persist("mobile_reenrollment_runtime_prepared", reconcile_targets=False,
                                            changed_domains={"mobile_app", "notifications", "sensor_manager"})
                    except BaseException:
                        rollback()
                        raise
                if not ready:
                    return False
            try:
                if changed_rules:
                    await manager.async_reload_after_profile_change(changed_rules)
                else:
                    await manager.async_reload(preserve_location_episodes=True)
            except Exception:
                _LOGGER.warning("Could not reconcile Phone Departure after registration recovery", exc_info=True)
                return False
            # Never hold the config lock across Smart Arm's lifecycle lock.
            async with storage_config_transaction(self.storage, fallback_lock=self._role_request_lock):
                if self.data.get("departure_reconciliation_pending") != token:
                    return False
                self.data.pop("departure_reconciliation_pending", None)
                for record in reenrolled:
                    record["reenrollment"]["runtime_pending"] = False
                try:
                    await self._persist(
                        "mobile_departure_reconciliation_completed",
                        reconcile_targets=False,
                        emit_config_changed=False,
                    )
                except BaseException as error:
                    self.data["departure_reconciliation_pending"] = token
                    for record in reenrolled:
                        record["reenrollment"]["runtime_pending"] = True
                    if isinstance(error, asyncio.CancelledError):
                        raise
                    _LOGGER.warning("Could not persist RUBISE departure reconciliation", exc_info=True)
                    return False
            return True

    def _all_records(self, *, cleanup_pins=False) -> list[dict]:
        records = [record for record in self.data["devices"].values() if isinstance(record, dict)]
        reenrollment = getattr(self, "_reenrollment", None)
        if cleanup_pins and reenrollment is not None:
            records += reenrollment.cleanup_pins()
        return records

    async def _async_remove_ha_registrations(self, revoked: list[dict]) -> None:
        """Best effort: a failure is retried by the maintenance sweep."""
        try:
            from .mobile_ha_registrations import async_remove_for_revoked

            await async_remove_for_revoked(self.hass, revoked, self._all_records(cleanup_pins=True))
        except Exception:  # noqa: BLE001 - never undo a committed revocation
            _LOGGER.warning("Could not remove revoked RUBISE app registrations from Home Assistant", exc_info=True)
        self._refresh_notify_name_conflict_issues()

    def preview_ha_registration_cleanup(self, *, now: datetime | None = None) -> list[dict]:
        from .mobile_ha_registrations import stale_entries

        return stale_entries(self.hass, self._all_records(cleanup_pins=True), now=now)

    async def async_sweep_ha_registrations(self, *, now: datetime | None = None) -> list[dict]:
        try:
            from .mobile_ha_registrations import async_sweep_stale

            return await async_sweep_stale(self.hass, self._all_records(cleanup_pins=True), now=now)
        except Exception:  # noqa: BLE001 - the next maintenance run retries
            _LOGGER.warning("Could not sweep stale RUBISE app registrations from Home Assistant", exc_info=True)
            return []
    async def async_unregister(
        self,
        profile_id: str,
        ha_user_id: str,
        *,
        installation_id: str,
        confirmed: bool,
        revoke_registration: bool = True,
        transition_role: str | None = None,
    ) -> dict:
        if confirmed is not True:
            raise MobileDeviceError("explicit_confirmation_required")
        public = self.require_for_connection(profile_id, ha_user_id)
        if public.get("installation_id") != _required_id(
            installation_id, "invalid_installation_id"
        ):
            raise MobileDeviceError("installation_mismatch")
        device_id = public["device_id"]
        if revoke_registration:
            if transition_role is not None:
                raise MobileDeviceError("invalid_role_transition")
            await self.async_set_status(device_id, "revoked")
            result_status = "revoked"
        else:
            await self.async_mark_signed_out(
                device_id,
                transition_role=transition_role,
            )
            result_status = "signed_out"
        return {
            "schema_version": 1,
            "device_id": device_id,
            "status": result_status,
            "security_epoch": int(
                self.data["devices"][device_id].get("security_epoch", 0)
            ),
            "mobile_revision": self.revision,
        }

    async def async_store_key(
        self,
        profile_id: str,
        ha_user_id: str,
        *,
        purpose: str,
        algorithm: str,
        public_key: str,
        hardware_backed: bool,
        authentication_required: bool,
        allow_replacement: bool = False,
    ) -> dict:
        async with storage_config_transaction(self.storage, fallback_lock=self._role_request_lock):
            task = create_config_transaction_task(self._async_store_key(
                profile_id, ha_user_id, purpose=purpose, algorithm=algorithm,
                public_key=public_key, hardware_backed=hardware_backed,
                authentication_required=authentication_required, allow_replacement=allow_replacement,
            ))
            try:
                return await asyncio.shield(task)
            except asyncio.CancelledError:
                await finish_config_transaction_task(task)
                raise

    async def _async_store_key(
        self, profile_id: str, ha_user_id: str, *, purpose: str, algorithm: str,
        public_key: str, hardware_backed: bool, authentication_required: bool,
        allow_replacement: bool = False,
    ) -> dict:
        if purpose not in {"device_anchor", "identity", "action", "recovery", "trusted_action"}:
            raise MobileDeviceError("invalid_key_purpose")
        if algorithm not in {"ES256_DER", "ES256_X963"}:
            raise MobileDeviceError("unsupported_key_algorithm")
        if not isinstance(public_key, str) or not 40 <= len(public_key) <= 4096:
            raise MobileDeviceError("invalid_public_key")
        public = self.require_for_connection(profile_id, ha_user_id)
        record = self.data["devices"][public["device_id"]]
        if purpose in {"action", "recovery"} and not authentication_required:
            raise MobileDeviceError("action_key_requires_authentication")
        if purpose == "trusted_action" and authentication_required:
            raise MobileDeviceError("invalid_key_properties")
        if purpose in {"identity", "device_anchor"} and authentication_required:
            raise MobileDeviceError("invalid_key_properties")
        key_field = f"{purpose}_key"
        existing = record.get(key_field)
        candidate = {
            "algorithm": algorithm,
            "public_key": public_key,
            "hardware_backed": bool(hardware_backed),
            "authentication_required": bool(authentication_required),
        }
        if isinstance(existing, dict) and all(
            existing.get(key) == value for key, value in candidate.items()
        ):
            # App/process restarts may re-submit the same non-exportable public
            # key. Treat that as an idempotent health check without advancing
            # the security epoch or invalidating live challenges.
            return self.public_record(record)
        if purpose in {"recovery", "device_anchor"} and isinstance(existing, dict):
            raise MobileDeviceError(
                "device_anchor_replacement_not_supported"
                if purpose == "device_anchor"
                else "recovery_key_replacement_not_supported"
            )
        if isinstance(existing, dict) and not allow_replacement:
            raise MobileDeviceError("key_rotation_authorization_required")
        rollback = self._capture_registration_rollback(notifications=True)
        # Initial key setup follows profile login. It adds no
        # replacement authority and must not revoke that initiating session.
        if isinstance(existing, dict) and purpose != "trusted_action":
            record["security_epoch"] = int(record.get("security_epoch", 0)) + 1
        elif not isinstance(existing, dict) and purpose != "trusted_action":
            self._advance_device_policy_revision(record)
        record[key_field] = candidate | {"registered_at": _utc_iso()}
        if purpose == "trusted_action":
            record["trusted_unlocked_actions_enabled"] = True
            record["trusted_action_revision"] = int(
                record.get("trusted_action_revision", 0)
            ) + 1
            self._advance_device_policy_revision(record)
        record["updated_at"] = _utc_iso()
        try:
            await self._persist(
                "mobile_device_key_rotated"
                if isinstance(existing, dict)
                else "mobile_device_key_registered",
                # Keys do not change target ownership or routing. During a
                # rotation the initiating session continuation is not yet saved.
                reconcile_targets=False,
            )
        except BaseException:
            rollback()
            raise
        return self.public_record(record)

    async def async_store_widget_key(
        self,
        profile_id: str,
        ha_user_id: str,
        *,
        algorithm: str,
        public_key: str,
        hardware_backed: bool,
        protection_class: str,
        allowed_actions: list[str],
        handle_hash: str,
        key_class: str = "widget_action",
        authentication_required: bool = False,
    ) -> dict:
        """Persist one legacy scoped widget key without removing its peer."""
        return await self.async_store_widget_keys(
            profile_id, ha_user_id,
            keys=[{
                "algorithm": algorithm, "public_key": public_key,
                "hardware_backed": hardware_backed,
                "protection_class": protection_class,
                "allowed_actions": allowed_actions, "key_class": key_class,
                "authentication_required": authentication_required,
            }],
            handle_hash=handle_hash, replace_missing=False,
        )

    async def async_store_widget_keys(
        self, profile_id: str, ha_user_id: str, *, keys: list[dict],
        handle_hash: str, replace_missing: bool = True,
    ) -> dict:
        async with storage_config_transaction(self.storage, fallback_lock=self._role_request_lock):
            return await self._async_store_widget_keys_locked(
                profile_id, ha_user_id, keys=keys, handle_hash=handle_hash,
                replace_missing=replace_missing,
            )

    async def _async_store_widget_keys_locked(
        self, profile_id: str, ha_user_id: str, *, keys: list[dict],
        handle_hash: str, replace_missing: bool = True,
    ) -> dict:
        """Atomically replace a widget authority bundle under one handle."""
        if not isinstance(keys, list) or not 1 <= len(keys) <= 2:
            raise MobileDeviceError("invalid_widget_key_bundle")
        if (
            not isinstance(handle_hash, str) or len(handle_hash) != 64
            or any(char not in "0123456789abcdef" for char in handle_hash)
        ):
            raise MobileDeviceError("invalid_widget_handle")
        public = self.require_for_connection(profile_id, ha_user_id)
        record = self.data["devices"][public["device_id"]]
        if record.get("status") != "active" or record.get("usage_profile") != "personal" or role_controls_paused(record):
            raise MobileDeviceError("widget_actions_not_available")
        permitted = {
            "arm_home", "arm_away", "arm_night", "arm_vacation",
            "arm_custom_bypass", "disarm",
        }
        prepared = {}
        for value in keys:
            algorithm = value.get("algorithm")
            public_key = value.get("public_key")
            key_class = value.get("key_class", "widget_action")
            protection_class = value.get("protection_class")
            authentication_required = value.get("authentication_required", False)
            expected = {
                "widget_action": ("device_unlocked", False, "widget_action_key"),
                "widget_confirmed_action": ("user_presence", True, "widget_confirmed_action_key"),
            }.get(key_class)
            if algorithm not in {"ES256_DER", "ES256_X963"}:
                raise MobileDeviceError("unsupported_key_algorithm")
            if not isinstance(public_key, str) or not 40 <= len(public_key) <= 4096:
                raise MobileDeviceError("invalid_public_key")
            if expected is None or expected[:2] != (protection_class, bool(authentication_required)):
                raise MobileDeviceError("invalid_widget_key_protection")
            allowed = tuple(dict.fromkeys(value.get("allowed_actions") or ()))
            if not allowed or any(action not in permitted for action in allowed):
                raise MobileDeviceError("invalid_widget_action_scope")
            slot = expected[2]
            if slot in prepared:
                raise MobileDeviceError("invalid_widget_key_bundle")
            prepared[slot] = {
                "algorithm": algorithm, "public_key": public_key,
                "hardware_backed": bool(value.get("hardware_backed")),
                "authentication_required": bool(authentication_required),
                "key_class": key_class, "protection_class": protection_class,
                "allowed_actions": list(allowed), "registered_at": _utc_iso(),
            }
        original = copy.deepcopy(record)
        revision = self.revision
        try:
            existing_slots = {
                slot: copy.deepcopy(record.get(slot))
                for slot in ("widget_action_key", "widget_confirmed_action_key")
                if isinstance(record.get(slot), dict)
            }
            existing_handle = str(record.get("widget_handle_hash") or "")
            comparable_fields = (
                "algorithm", "public_key", "hardware_backed",
                "authentication_required", "key_class",
                "protection_class", "allowed_actions",
            )
            same_bundle = (
                existing_handle == handle_hash
                and all(
                    isinstance(record.get(slot), dict)
                    and all(
                        record[slot].get(field) == candidate.get(field)
                        for field in comparable_fields
                    )
                    for slot, candidate in prepared.items()
                )
                and (
                    not replace_missing
                    or all(slot in prepared for slot in existing_slots)
                )
            )
            if same_bundle:
                return self.public_record(record)
            if replace_missing:
                for slot in ("widget_action_key", "widget_confirmed_action_key"):
                    if slot not in prepared:
                        record.pop(slot, None)
            record.update(prepared)
            record["widget_handle_hash"] = handle_hash
            record["updated_at"] = _utc_iso()
            rotated = bool(existing_slots) and (
                (bool(existing_handle) and existing_handle != handle_hash)
                or any(
                    slot not in record
                    or any(
                        existing.get(key) != record[slot].get(key)
                        for key in (
                            "algorithm", "public_key", "hardware_backed",
                            "authentication_required", "key_class",
                            "protection_class", "allowed_actions",
                        )
                    )
                    for slot, existing in existing_slots.items()
                )
            )
            if rotated:
                record["widget_security_epoch"] = int(
                    record.get(
                        "widget_security_epoch", record.get("security_epoch", 0)
                    )
                ) + 1
            else:
                record.setdefault(
                    "widget_security_epoch", int(record.get("security_epoch", 0))
                )
            self._advance_device_policy_revision(record)
            await self._persist(
                "mobile_widget_key_rotated" if rotated else "mobile_widget_key_registered"
            )
        except BaseException:
            record.clear()
            record.update(original)
            self.data["revision"] = revision
            raise
        return self.public_record(record)

    async def async_disable_trusted_actions(
        self, profile_id: str, ha_user_id: str
    ) -> dict:
        public = self.require_for_connection(profile_id, ha_user_id)
        record = self.data["devices"][public["device_id"]]
        changed = bool(
            record.get("trusted_unlocked_actions_enabled")
            or record.get("trusted_action_key")
        )
        record["trusted_unlocked_actions_enabled"] = False
        record.pop("trusted_action_key", None)
        if changed:
            record["trusted_action_revision"] = int(
                record.get("trusted_action_revision", 0)
            ) + 1
            self._advance_device_policy_revision(record)
            record["updated_at"] = _utc_iso()
            await self._persist("mobile_trusted_actions_disabled")
        return self.public_record(record)

    async def async_revoke_widget_key(
        self, profile_id: str, ha_user_id: str
    ) -> dict:
        async with storage_config_transaction(self.storage, fallback_lock=self._role_request_lock):
            return await self._async_revoke_widget_key_locked(profile_id, ha_user_id)

    async def _async_revoke_widget_key_locked(
        self, profile_id: str, ha_user_id: str
    ) -> dict:
        """Revoke background widget authority without changing app action keys."""
        public = self.require_for_connection(profile_id, ha_user_id)
        record = self.data["devices"][public["device_id"]]
        from .mobile_secure_actions import widget_registration_authority_for

        widget_registration_authority_for(self).invalidate_device(record["device_id"])
        changed = (
            isinstance(record.get("widget_action_key"), dict)
            or isinstance(record.get("widget_confirmed_action_key"), dict)
            or bool(
            record.get("widget_handle_hash")
            )
        )
        if changed:
            record.pop("widget_action_key", None)
            record.pop("widget_confirmed_action_key", None)
            record.pop("widget_handle_hash", None)
            record["widget_security_epoch"] = int(
                record.get("widget_security_epoch", record.get("security_epoch", 0))
            ) + 1
            self._advance_device_policy_revision(record)
            record["updated_at"] = _utc_iso()
            await self._persist("mobile_widget_key_revoked")
        return self.public_record(record)

    async def async_touch(self, device_id: str) -> None:
        record = self.data["devices"].get(device_id)
        if not isinstance(record, dict):
            return
        record["last_seen_at"] = _utc_iso()
        await self._persist("mobile_device_seen", emit_config_changed=False)

    async def _persist(
        self,
        operation: str,
        *,
        changed_domains: set[str] | None = None,
        reconcile_targets: bool = True,
        emit_config_changed: bool = True,
        before_save=None,
    ) -> None:
        root = self.data
        for record in root.get("devices", {}).values():
            if not isinstance(record, dict):
                continue
            security_epoch = int(record.get("security_epoch", 0))
            observed = record.get("device_policy_security_epoch")
            if observed is None:
                record["device_policy_security_epoch"] = security_epoch
                record.setdefault("device_policy_revision", security_epoch)
            elif int(observed) != security_epoch:
                record["device_policy_security_epoch"] = security_epoch
                record["device_policy_revision"] = max(
                    int(record.get("device_policy_revision", 0)) + 1,
                    security_epoch,
                )
        root["revision"] = int(root.get("revision", 0)) + 1
        reconciled = 0
        if reconcile_targets:
            try:
                from .notifications import reconcile_rubise_native_notification_targets
            except (ImportError, ModuleNotFoundError):
                # Standalone contract tests intentionally load this manager without
                # the Home Assistant notification runtime.
                pass
            else:
                reconciled = reconcile_rubise_native_notification_targets(
                    self.hass,
                    self.storage,
                )
        if before_save is not None:
            before_save()
        await self.storage.save(
            emit_config_changed=emit_config_changed,
            changed_domains=(changed_domains or {"mobile_app"})
            | ({"notifications"} if reconciled else set()),
            change_source="mobile_device_manager",
            operation=operation,
            **({"include_history": False} if operation in {
                "mobile_push_status_updated", "mobile_widget_status_updated",
                "mobile_device_seen",
            } else {}),
        )

    @staticmethod
    def _advance_device_policy_revision(record: dict) -> None:
        record["device_policy_revision"] = max(
            int(record.get("device_policy_revision", 0)),
            int(record.get("security_epoch", 0)),
        ) + 1

    def _rebind_live_record(self, device_id: str, record: dict) -> tuple[dict, bool]:
        """Re-attach a registration if a concurrent config-lock rollback dropped it.

        Websocket registration does not hold the panel config-lock. A Devices-tab
        discover deepcopy/rollback can delete the new key and then persist the
        empty tree. Put the local record back before acknowledging the phone.
        """
        devices = self.data["devices"]
        live = devices.get(device_id)
        if live is record:
            return record, False
        if isinstance(live, dict):
            return live, False
        devices[device_id] = record
        return record, True

    def panel_catalog(self) -> list[dict]:
        """Safe App Registrations rows. Pending devices are never skipped."""
        try:
            from .notification_targets import RUBISE_NATIVE_APP_IDS
        except ImportError:
            RUBISE_NATIVE_APP_IDS = frozenset({
                "eu.rubise.homealarm",
                "com.rubisehomealarm.mobile",
                "io.rubisehomealarm.app",
                "com.spikehomealarm.mobile",
                "io.spikehomealarm.app",
            })
        root = self.data
        devices = root.get("devices") if isinstance(root.get("devices"), dict) else {}
        tombstones = root.get("tombstones") if isinstance(root.get("tombstones"), dict) else {}
        notifications = (
            self.storage.data.get("notifications", {})
            if isinstance(getattr(self.storage, "data", None), dict)
            else {}
        )
        notification_devices = (
            notifications.get("devices", {}) if isinstance(notifications, dict) else {}
        )
        if not isinstance(notification_devices, dict):
            notification_devices = {}
        finder = getattr(self.storage, "find_user_by_id", None)
        name_conflicts = self._notify_name_conflicts_by_installation()
        rows: list[dict] = []
        for device_id, record in list(devices.items()):
            if not isinstance(record, dict):
                continue
            name_conflict = (
                name_conflicts.get(str(record.get("installation_id") or ""), "")
                if record.get("status") != "revoked"
                else ""
            )
            try:
                rows.append(
                    self._panel_catalog_row(
                        str(device_id),
                        record,
                        notification_devices=notification_devices,
                        tombstones=tombstones,
                        finder=finder,
                        rubise_app_ids=RUBISE_NATIVE_APP_IDS,
                    )
                )
            except Exception:
                rows.append(
                    {
                        "mobile_device_id": str(device_id),
                        "short_id": str(device_id)[-8:],
                        "display_name": str(record.get("device_name") or device_id),
                        "admin_alias": str(record.get("admin_alias") or ""),
                        "reported_device_name": str(record.get("device_name") or ""),
                        "platform": str(record.get("platform") or "unknown"),
                        "app_version": str(record.get("app_version") or ""),
                        "status": str(record.get("status") or "pending"),
                        "assigned_user_id": str(record.get("assigned_user_id") or ""),
                        "assigned_user_name": "",
                        "usage_profile": str(record.get("usage_profile") or "personal"),
                        "effective_role": str(record.get("usage_profile") or "personal"),
                        "created_at": record.get("created_at"),
                        "updated_at": record.get("updated_at"),
                        "last_seen_at": record.get("last_seen_at"),
                        "last_trusted_activity_at": record.get(
                            "last_trusted_activity_at"
                        ),
                        "signed_out_at": record.get("signed_out_at"),
                        "revocation_reason": record.get("revocation_reason"),
                        "takeover_pending": isinstance(
                            record.get("takeover_request"), dict
                        ),
                        "takeover_requested_at": (
                            record.get("takeover_request") or {}
                        ).get("requested_at"),
                        "orphaned_transport": bool(
                            (record.get("replacement_audit") or {}).get(
                                "previous_target_id"
                            )
                        ),
                        "revoked_at": record.get("revoked_at"),
                        "native_target_id": str(record.get("native_target_id") or ""),
                        "notification_target_name": "",
                        "eligible_target_ids": [],
                        "link_verified": False,
                    }
                )
            rows[-1]["notify_name_conflict"] = name_conflict
            replaced = (
                str(record.get("replaced_target_id") or "")
                if record.get("status") == "revoked" else ""
            )
            rows[-1]["replaced_target_id"] = replaced if replaced in notification_devices else ""
        rows.sort(key=lambda row: str(row.get("last_seen_at") or ""), reverse=True)
        priority = {
            "pending": 0,
            "active": 1,
            "signed_out": 2,
            "disabled": 3,
            "revoked": 4,
        }
        rows.sort(key=lambda row: priority.get(str(row.get("status")), 1))
        return rows

    def _notify_name_conflicts_by_installation(self) -> dict[str, str]:
        """``installation_id -> notify service`` this phone shares with another app."""
        hass = getattr(self, "hass", None)
        if hass is None:
            return {}
        try:
            from .mobile_ha_registrations import conflicting_rubise_installations

            return conflicting_rubise_installations(hass)
        except Exception:  # noqa: BLE001 - a warning never breaks the catalog
            _LOGGER.debug("RUBISE could not check notify name conflicts", exc_info=True)
            return {}

    def _refresh_notify_name_conflict_issues(self) -> None:
        hass = getattr(self, "hass", None)
        if hass is None:
            return
        try:
            from .mobile_ha_registrations import async_update_notify_name_conflict_issues

            async_update_notify_name_conflict_issues(hass)
        except Exception:  # noqa: BLE001 - a notice never affects delivery
            _LOGGER.debug("RUBISE could not update notify name conflict notices", exc_info=True)

    def paginated_panel_catalog(
        self, *, history_cursor: object = None, history_limit: object = 12
    ) -> dict:
        """Return all live rows and one bounded page of revoked history."""
        try:
            offset = max(0, int(history_cursor or 0))
            limit = max(1, min(50, int(history_limit or 12)))
        except (TypeError, ValueError) as error:
            raise MobileDeviceError("invalid_registration_history_cursor") from error
        rows = self.panel_catalog()
        current = [row for row in rows if row.get("status") != "revoked"]
        revoked = [row for row in rows if row.get("status") == "revoked"]
        page = revoked[offset:offset + limit]
        next_offset = offset + len(page)
        return {
            "mobile_devices": current + page,
            "device_count": len(current),
            "registration_history": {
                "cursor": str(offset),
                "next_cursor": str(next_offset) if next_offset < len(revoked) else None,
                "total": len(revoked),
                "limit": limit,
            },
        }

    @staticmethod
    def _panel_catalog_row(
        device_id: str,
        record: dict,
        *,
        notification_devices: dict,
        tombstones: dict,
        finder,
        rubise_app_ids: frozenset[str],
    ) -> dict:
        assigned_user_id = str(record.get("assigned_user_id") or "")
        user = finder(assigned_user_id) if assigned_user_id and callable(finder) else None
        target_id = str(record.get("native_target_id") or "")
        target = notification_devices.get(target_id) if target_id else None
        alias = str(record.get("admin_alias") or "")
        reported_name = str(record.get("device_name") or "RUBISE mobile device")
        tombstone = tombstones.get(device_id) if isinstance(tombstones, dict) else None
        registration_webhook_id = str(record.get("ha_registration_id") or "").strip()
        target_webhook_ids = _notification_target_webhook_ids(target)
        two_way_link = bool(
            target_id
            and isinstance(target, dict)
            and str(target.get("rubise_mobile_device_id") or "") == str(device_id)
        )
        eligible_target_ids = sorted(
            {
                str(candidate_id)
                for candidate_id, candidate in notification_devices.items()
                if isinstance(candidate, dict)
                and str(candidate.get("lifecycle_state") or "active").strip().lower()
                != "excluded"
                and str(candidate.get("mobile_app_app_id") or "").strip()
                in rubise_app_ids
                and registration_webhook_id
                and registration_webhook_id in _notification_target_webhook_ids(candidate)
                and str(candidate.get("rubise_mobile_device_id") or "")
                in {"", str(device_id)}
            }
        )
        identity_matches = bool(
            target_id
            and isinstance(target, dict)
            and registration_webhook_id
            and registration_webhook_id in target_webhook_ids
            and str(target.get("mobile_app_app_id") or "").strip()
            in rubise_app_ids
        )
        if target_id and target_id not in eligible_target_ids and two_way_link and identity_matches:
            eligible_target_ids.append(target_id)
            eligible_target_ids.sort()
        return {
            "mobile_device_id": str(device_id),
            "short_id": str(device_id)[-8:],
            "display_name": alias or reported_name,
            "admin_alias": alias,
            "reported_device_name": reported_name,
            "platform": str(record.get("platform") or "unknown"),
            "app_version": str(record.get("app_version") or ""),
            "status": str(record.get("status") or "pending"),
            "assigned_user_id": assigned_user_id,
            "assigned_user_name": str((user or {}).get("name") or ""),
            "usage_profile": str(record.get("usage_profile") or "personal"),
            "effective_role": str(record.get("usage_profile") or "personal"),
            "sos_button_enabled": sos_button_granted(record),
            "sos_button_eligible": (
                record.get("usage_profile") == "personal"
                and record.get("status") == "active"
                and bool(record.get("assigned_user_id"))
            ),
            "created_at": record.get("created_at"),
            "role_request": copy.deepcopy(record.get("role_request")),
            "security_epoch": int(record.get("security_epoch", 0)),
            "controls_paused": role_controls_paused(record),
            "updated_at": record.get("updated_at"),
            "last_seen_at": record.get("last_seen_at"),
            "last_trusted_activity_at": record.get("last_trusted_activity_at"),
            "signed_out_at": record.get("signed_out_at"),
            "revocation_reason": record.get("revocation_reason"),
            "takeover_pending": isinstance(record.get("takeover_request"), dict),
            "takeover_requested_at": (record.get("takeover_request") or {}).get("requested_at"),
            "orphaned_transport": bool(
                (record.get("replacement_audit") or {}).get("previous_target_id")
            ),
            "revoked_at": record.get("revoked_at")
            or (
                (tombstone or {}).get("revoked_at")
                if isinstance(tombstone, dict)
                else None
            ),
            "native_target_id": target_id,
            "notification_target_name": str((target or {}).get("name") or target_id),
            "eligible_target_ids": eligible_target_ids,
            "link_verified": two_way_link and identity_matches,
        }

    @staticmethod
    def audit_record(record: dict) -> dict:
        """Return lifecycle metadata without registration or key material."""
        allowed = {
            "device_id",
            "admin_alias",
            "device_name",
            "platform",
            "app_version",
            "assigned_user_id",
            "usage_profile",
            "status",
            "security_epoch",
            "role_request",
            "created_at",
            "updated_at",
            "last_seen_at",
            "last_trusted_activity_at",
            "signed_out_at",
            "revocation_reason",
            "native_target_id",
            "native_target_enabled",
        }
        audit = {
            key: copy.deepcopy(value)
            for key, value in record.items()
            if key in allowed
        }
        if sos_button_granted(record):
            audit["sos_button_enabled"] = True
        return audit
    @staticmethod
    def public_record(record: dict) -> dict:
        return {
            key: copy.deepcopy(value)
            for key, value in record.items()
            if key not in {
                "device_anchor_key",
                "identity_key",
            "action_key",
            "recovery_key",
            "trusted_action_key",
                "widget_action_key",
                "widget_confirmed_action_key",
                "widget_handle_hash",
                "notification_action_key",
                "notification_handle_hash",
                "replacement_audit",
                "takeover_request",
                "restoration_capsule",
                "reenrollment",
                "delivery_features",
                "sos_button",
            }
        } | {
            "takeover_pending": isinstance(record.get("takeover_request"), dict),
            "device_anchor_key_registered": isinstance(record.get("device_anchor_key"), dict),
            "identity_key_registered": isinstance(record.get("identity_key"), dict),
            "action_key_registered": isinstance(record.get("action_key"), dict),
            "recovery_key_registered": isinstance(record.get("recovery_key"), dict),
            "trusted_action_key_registered": isinstance(
                record.get("trusted_action_key"), dict
            ),
            "trusted_unlocked_actions_enabled": bool(
                record.get("trusted_unlocked_actions_enabled")
                and isinstance(record.get("trusted_action_key"), dict)
            ),
            "widget_action_key_registered": isinstance(
                record.get("widget_action_key"), dict
            ),
            "widget_confirmed_action_key_registered": isinstance(
                record.get("widget_confirmed_action_key"), dict
            ),
            "widget_action_scope": list(
                (record.get("widget_action_key") or {}).get("allowed_actions") or ()
            ),
            "widget_confirmed_action_scope": list(
                (record.get("widget_confirmed_action_key") or {}).get("allowed_actions") or ()
            ),
        }

    async def async_setup(self) -> None:
        """Run lifecycle maintenance now and every six hours."""
        self._started = True
        try:
            await self.async_run_maintenance()
        except Exception:
            # Lifecycle cleanup must never prevent the alarm integration from loading.
            _LOGGER.exception("Initial RUBISE registration maintenance failed")
        if self._unsubscribe_maintenance is None:
            from homeassistant.helpers.event import async_track_time_interval
            async def _maintenance(_now) -> None:
                try:
                    await self.async_run_maintenance(now=_now)
                except Exception:
                    _LOGGER.exception("RUBISE registration maintenance failed")
            self._unsubscribe_maintenance = async_track_time_interval(
                self.hass, _maintenance, timedelta(hours=6)
            )
        if self._unsubscribe_mobile_app_entries is None:
            self._unsubscribe_mobile_app_entries = self._watch_mobile_app_entries()
        self._ensure_departure_reconciliation_runner()

    def _watch_mobile_app_entries(self):
        """Re-check notify name sharing whenever a phone registers, renames or leaves.

        Home Assistant updates the ``mobile_app`` config entry on each of
        those, so a collision is reported at once instead of at the next
        six-hourly maintenance run.
        """
        try:
            from homeassistant.config_entries import SIGNAL_CONFIG_ENTRY_CHANGED
            from homeassistant.core import callback
            from homeassistant.helpers.dispatcher import async_dispatcher_connect
        except ImportError:
            return None

        @callback
        def _changed(_change, entry) -> None:
            if getattr(entry, "domain", None) != "mobile_app":
                return
            # Run after Home Assistant finishes applying the change, so a
            # removed entry is already gone from the entry list.
            self.hass.loop.call_soon(self._refresh_notify_name_conflict_issues)

        try:
            return async_dispatcher_connect(self.hass, SIGNAL_CONFIG_ENTRY_CHANGED, _changed)
        except Exception:  # noqa: BLE001 - maintenance still checks every six hours
            _LOGGER.debug("RUBISE could not watch mobile_app registrations", exc_info=True)
            return None

    async def async_teardown(self) -> None:
        self._started = False
        task = self._departure_reconciliation_task
        if task is not None:
            task.cancel()
            try:
                # Drain actual cleanup even if unload itself is cancelled again.
                await finish_config_transaction_task(task)
            except asyncio.CancelledError:
                pass
            self._departure_reconciliation_task = None
        unsubscribe = self._unsubscribe_maintenance
        self._unsubscribe_maintenance = None
        if callable(unsubscribe):
            unsubscribe()
        unsubscribe = self._unsubscribe_mobile_app_entries
        self._unsubscribe_mobile_app_entries = None
        if callable(unsubscribe):
            unsubscribe()
