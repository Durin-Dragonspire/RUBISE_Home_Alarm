"""Durable direct delivery for app-originated alarm commands."""

from __future__ import annotations

import asyncio
import base64
import binascii
import copy
import hashlib
import json
import logging
import secrets
from collections import OrderedDict
from datetime import datetime, timedelta, timezone

from cryptography.exceptions import InvalidSignature
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import ec

from .const import STATE_DISARMED, user_can
from .mobile_device_manager import MobileDeviceError, role_controls_paused
from .mobile_protocol import WIDGET_ACTIONS, WIDGET_ARM_ACTIONS, MobileProtocolError
from .secure_notification_actions import secure_action_registry

DIRECT_COMMAND_SCHEMA = "rubise_direct_command_v2"
LEGACY_DIRECT_COMMAND_SCHEMA = "rubise_direct_command_v1"
DIRECT_COMMAND_TTL_SECONDS = 30
DIRECT_COMMAND_CLOCK_SKEW_SECONDS = 5
# Finished commands remembered in memory, in case their receipt file is lost.
DIRECT_COMMAND_RECENT_LIMIT = 512
DIRECT_COMMAND_RETENTION_DAYS = 7
DIRECT_COMMAND_DEFAULT_TARGET_RECORDS = 8192
DIRECT_COMMAND_MIN_TARGET_RECORDS = 1024
DIRECT_COMMAND_MAX_TARGET_RECORDS = 65536
DIRECT_COMMAND_HARD_LIMIT_MULTIPLIER = 2
# Routine commands stop at this share of the hard limit so disarm and
# incident actions always keep the remaining headroom.
DIRECT_COMMAND_ROUTINE_SHARE = 0.9
DIRECT_COMMAND_PRIORITY_ACTIONS = frozenset({"disarm", "silence_siren", "false_alarm"})
# One phone cannot fill the shared journal for everyone else.
DIRECT_COMMAND_DEVICE_WINDOW_SECONDS = 3600
DIRECT_COMMAND_DEVICE_WINDOW_LIMIT = 120
DIRECT_COMMAND_RECEIPT_SHARDS = 16
DIRECT_COMMAND_SHARD_CACHE_SIZE = 8
DIRECT_COMMAND_EXECUTOR_CONTRACT = "bounded_transition_serializer_v6"
DIRECT_COMMAND_LOCK_WAIT_DIAGNOSTIC_SECONDS = 5.0
DIRECT_COMMAND_STORE_VERSION = 1
DIRECT_COMMAND_STORE_KEY = "home_alarm.mobile_reliable_commands"
DIRECT_COMMAND_V2_MANIFEST_KEY = "home_alarm.mobile_reliable_commands_v2"
DIRECT_COMMAND_V2_ACTIVE_KEY = "home_alarm.mobile_reliable_commands_v2.active"
DIRECT_COMMAND_V2_SHARD_PREFIX = "home_alarm.mobile_reliable_commands_v2.receipts"
DIRECT_COMMAND_V2_VERSION = 2
DIRECT_COMMAND_TERMINAL_STATUSES = frozenset({
    "completed", "already_in_state", "rejected", "expired", "outcome_unknown",
})
_LOGGER = logging.getLogger(__name__)


class _CommandExpiredBeforeExecution(Exception):
    """The signed command expired before it entered the mutation boundary."""


def _utcnow() -> datetime:
    return datetime.now(timezone.utc)


def _iso(value: datetime | None = None) -> str:
    return (value or _utcnow()).isoformat(timespec="milliseconds")


def _text(value: object, code: str, maximum: int = 160) -> str:
    if not isinstance(value, str) or not value.strip() or len(value) > maximum:
        raise MobileProtocolError(code)
    return value.strip()


def _instant(value: object, code: str) -> datetime:
    try:
        parsed = datetime.fromisoformat(str(value).replace("Z", "+00:00"))
    except (TypeError, ValueError) as error:
        raise MobileProtocolError(code) from error
    if parsed.tzinfo is None:
        raise MobileProtocolError(code)
    return parsed.astimezone(timezone.utc)


def canonical_direct_command(message: dict) -> bytes:
    """Return the exact public intent authenticated by signature or PIN AEAD."""
    fields = {
        "action": _text(message.get("action"), "invalid_action", 80),
        "command_id": _text(message.get("command_id"), "invalid_command_id", 128),
        "created_at": _text(message.get("created_at"), "invalid_created_at", 48),
        "delivery_schema": _text(message.get("delivery_schema"), "invalid_delivery_schema", 48),
        "expires_at": _text(message.get("expires_at"), "invalid_expires_at", 48),
        "installation_id": _text(message.get("installation_id"), "invalid_installation_id", 160),
        "profile_id": _text(message.get("profile_id"), "invalid_profile_id", 128),
        "receipt_token": _text(message.get("receipt_token"), "invalid_receipt_token", 160),
        "schema_version": message.get("schema_version"),
        "security_epoch": message.get("security_epoch"),
        "server_generation": _text(message.get("server_generation"), "invalid_server_generation", 128),
    }
    if fields["schema_version"] != 1:
        raise MobileProtocolError("unsupported_schema")
    if fields["delivery_schema"] not in {
        DIRECT_COMMAND_SCHEMA,
        LEGACY_DIRECT_COMMAND_SCHEMA,
    }:
        raise MobileProtocolError("unsupported_delivery_schema")
    epoch = fields["security_epoch"]
    if isinstance(epoch, bool) or not isinstance(epoch, int) or epoch < 0:
        raise MobileProtocolError("invalid_security_epoch")
    incident_action = fields["action"] in {"silence_siren", "false_alarm"}
    if fields["action"] not in WIDGET_ACTIONS and not (
        incident_action and fields["delivery_schema"] == DIRECT_COMMAND_SCHEMA
        and message.get("origin") == "notification"
    ):
        raise MobileProtocolError("unsupported_action")
    if fields["delivery_schema"] == DIRECT_COMMAND_SCHEMA:
        origin = _text(message.get("origin"), "invalid_command_origin", 32)
        if origin not in {"app", "notification"}:
            raise MobileProtocolError("invalid_command_origin")
        authority_mode = _text(
            message.get("authority_mode"), "invalid_authority_mode", 32
        )
        if authority_mode not in {"standard", "trusted_unlocked", "shared_pin", "owner_credential", "alarm_pin"}:
            raise MobileProtocolError("invalid_authority_mode")
        policy_version = message.get("key_policy_version")
        if (
            isinstance(policy_version, bool)
            or not isinstance(policy_version, int)
            or policy_version < 1
        ):
            raise MobileProtocolError("invalid_key_policy_version")
        fields.update(
            {
                "authority_mode": authority_mode,
                "key_policy_version": policy_version,
                "origin": origin,
            }
        )
        if authority_mode in {"owner_credential", "alarm_pin"}:
            revision = message.get("alarm_revision")
            if isinstance(revision, bool) or not isinstance(revision, int) or revision < 0:
                raise MobileProtocolError("invalid_alarm_revision")
            fields["alarm_revision"] = revision
        if origin == "notification":
            fields.update(
                {
                    "notification_action_id": _text(
                        message.get("notification_action_id"),
                        "invalid_notification_action",
                        80,
                    ),
                    "notification_delivery_id": _text(
                        message.get("notification_delivery_id"),
                        "invalid_notification_delivery",
                        160,
                    ),
                    "notification_semantic_kind": _text(
                        message.get("notification_semantic_kind"),
                        "invalid_notification_action",
                        40,
                    ),
                }
            )
    if any(isinstance(value, str) and message.get(key) != value for key, value in fields.items()):
        raise MobileProtocolError("noncanonical_command")
    return json.dumps(fields, ensure_ascii=True, separators=(",", ":"), sort_keys=True).encode("utf-8")


def owner_command_proof(canonical: bytes, authorization: dict) -> bytes:
    """Bind identity proof to the exact sealed credential, not just its intent."""
    sealed = {key: _text(authorization.get(key), "invalid_owner_credential", maximum)
              for key, maximum in (
                  ("encryption", 40), ("ephemeral_public_key", 128),
                  ("nonce", 64), ("ciphertext", 2048),
              )}
    payload = json.dumps(sealed, ensure_ascii=True, separators=(",", ":"), sort_keys=True).encode("ascii")
    return b"rubise-owner-command-v1\n" + canonical + b"\n" + payload


class ReliableCommandService:
    """Verify, reserve, execute, and reconcile direct mobile commands."""

    def __init__(self, protocol) -> None:
        self.protocol = protocol
        self.devices = protocol.devices
        self.storage = protocol.storage
        # Persist this marker with reservations so a receipt lookup can tell an
        # actively executing command from one stranded by a process restart.
        self._execution_instance = secrets.token_urlsafe(18)
        self._started_at = _utcnow()
        self._execution_tasks: set[asyncio.Task] = set()
        self._execution_by_command: dict[str, asyncio.Task] = {}
        self._journal_load_lock = asyncio.Lock()
        self._journal_save_lock = asyncio.Lock()
        self._archive_lock = asyncio.Lock()
        self._journal_loaded = False
        self._legacy_mode = False
        self._legacy_store = getattr(protocol, "_reliable_command_store", None)
        stores = getattr(protocol, "_reliable_command_stores", None)
        if not isinstance(stores, dict):
            stores = {}
            protocol._reliable_command_stores = stores
        self._stores: dict[str, object] = stores
        if self._legacy_store is not None:
            self._stores.setdefault(DIRECT_COMMAND_STORE_KEY, self._legacy_store)
        self._active: dict[str, dict] = {}
        self._manifest: dict = {}
        self._shard_cache: OrderedDict[str, dict[str, dict]] = OrderedDict()
        self._recent: OrderedDict[str, dict] = OrderedDict()
        self._last_maintenance_at: datetime | None = None
        self._daily_maintenance_handle = None
        self._maintenance_task: asyncio.Task | None = None
        self._legacy_fallback: dict[str, dict] | None = None
        self._admissions_by_device: dict[str, list[datetime]] = {}

    def _device_admissions(self, device_id: str, now: datetime) -> list[datetime]:
        """Return this device's admissions inside the rolling window."""
        cutoff = now - timedelta(seconds=DIRECT_COMMAND_DEVICE_WINDOW_SECONDS)
        for key in [k for k, v in self._admissions_by_device.items()
                    if not v or v[-1] <= cutoff]:
            self._admissions_by_device.pop(key, None)
        recent = [at for at in self._admissions_by_device.get(device_id, ())
                  if at > cutoff]
        self._admissions_by_device[device_id] = recent
        return recent

    def _store_for(self, key: str):
        store = self._stores.get(key)
        if store is not None:
            return store
        factory = getattr(self.protocol, "_reliable_command_store_factory", None)
        if callable(factory):
            store = factory(key)
        elif self._legacy_store is not None:
            try:
                store = self._legacy_store.__class__()
            except TypeError:
                store = None
        else:
            store = None
        if store is None:
            from homeassistant.helpers.storage import Store

            store = Store(
                self.protocol.hass,
                DIRECT_COMMAND_STORE_VERSION,
                key,
                private=True,
            )
        self._stores[key] = store
        return store

    @staticmethod
    def _rows_digest(rows: dict[str, dict]) -> str:
        return hashlib.sha256(json.dumps(
            rows, ensure_ascii=True, separators=(",", ":"), sort_keys=True
        ).encode("utf-8")).hexdigest()

    def _target_records(self) -> int:
        domain = self.protocol.hass.data.get("home_alarm", {})
        entry = domain.get("config_entry") if isinstance(domain, dict) else None
        options = getattr(entry, "options", {})
        raw = (
            options.get("direct_command_receipt_target_records")
            if isinstance(options, dict)
            else None
        )
        try:
            value = int(raw)
        except (TypeError, ValueError):
            value = DIRECT_COMMAND_DEFAULT_TARGET_RECORDS
        return max(
            DIRECT_COMMAND_MIN_TARGET_RECORDS,
            min(DIRECT_COMMAND_MAX_TARGET_RECORDS, value),
        )

    @staticmethod
    def _bucket_for(row: dict) -> str:
        for field in ("created_at", "received_at", "updated_at"):
            try:
                return _instant(row.get(field), f"invalid_{field}").strftime("%Y%m%d")
            except MobileProtocolError:
                continue
        return _utcnow().strftime("%Y%m%d")

    @staticmethod
    def _shard_number(command_id: str) -> int:
        digest = hashlib.sha256(command_id.encode("utf-8")).digest()
        return int.from_bytes(digest[:2], "big") % DIRECT_COMMAND_RECEIPT_SHARDS

    @classmethod
    def _partition(cls, row: dict) -> str:
        command_id = str(row.get("command_id") or "")
        return f"{cls._bucket_for(row)}:{cls._shard_number(command_id):02d}"

    def _shard_store_key(self, partition: str) -> str:
        bucket, shard = partition.split(":", 1)
        key = f"{DIRECT_COMMAND_V2_SHARD_PREFIX}.{bucket}.{shard}"
        # A quarantined file is left as it was; its partition moves to a new one.
        quarantined = self._quarantined().get(partition)
        return f"{key}.{len(quarantined)}" if quarantined else key

    def _quarantined(self) -> dict[str, list[str]]:
        """Partition to the store keys of its set-aside receipt files."""
        return self._manifest.setdefault("quarantined", {})

    def _empty_manifest(self) -> dict:
        now = _iso()
        return {
            "version": DIRECT_COMMAND_V2_VERSION,
            "committed": True,
            "created_at": now,
            "updated_at": now,
            "legacy_fallback_until": _iso(
                _utcnow() + timedelta(days=DIRECT_COMMAND_RETENTION_DAYS)
            ),
            "shards": {},
        }

    async def _load_payload(self, key: str) -> dict | None:
        try:
            loaded = await self._store_for(key).async_load()
        except Exception as error:
            raise MobileProtocolError("command_persistence_unavailable") from error
        return loaded if isinstance(loaded, dict) else None

    async def _save_payload(self, key: str, payload: dict, operation: str) -> None:
        try:
            await self._store_for(key).async_save(copy.deepcopy(payload))
        except Exception as error:
            _LOGGER.error("RUBISE command journal save failed during %s", operation)
            raise MobileProtocolError("command_persistence_unavailable") from error

    async def _remove_payload(self, key: str, operation: str) -> bool:
        store = self._store_for(key)
        remove = getattr(store, "async_remove", None)
        if not callable(remove):
            return False
        try:
            await remove()
        except Exception:
            _LOGGER.warning("RUBISE command journal remove failed during %s", operation)
            return False
        self._stores.pop(key, None)
        return True

    async def _migrate_v1(self, commands: dict) -> None:
        cutoff = _utcnow() - timedelta(days=DIRECT_COMMAND_RETENTION_DAYS)
        active: dict[str, dict] = {}
        partitions: dict[str, dict[str, dict]] = {}
        for command_id, candidate in commands.items():
            if not isinstance(candidate, dict):
                raise MobileProtocolError("command_persistence_unavailable")
            row = copy.deepcopy(candidate)
            if row.get("command_id") not in {None, str(command_id)}:
                raise MobileProtocolError("command_persistence_unavailable")
            row.setdefault("command_id", str(command_id))
            row.setdefault("created_at", row.get("received_at"))
            try:
                changed = _instant(
                    row.get("created_at") or row.get("updated_at"),
                    "invalid_created_at",
                )
            except MobileProtocolError:
                raise MobileProtocolError("command_persistence_unavailable")
            if changed < cutoff:
                continue
            status = row.get("status")
            if status in DIRECT_COMMAND_TERMINAL_STATUSES:
                partition = self._partition(row)
                partitions.setdefault(partition, {})[str(command_id)] = row
            elif status == "received":
                active[str(command_id)] = row
            else:
                raise MobileProtocolError("command_persistence_unavailable")

        manifest = self._empty_manifest()
        manifest["committed"] = False
        await self._save_payload(
            DIRECT_COMMAND_V2_ACTIVE_KEY,
            {"version": DIRECT_COMMAND_V2_VERSION, "commands": active},
            "mobile_direct_command_v2_migration_active",
        )
        for partition, rows in partitions.items():
            await self._save_payload(
                self._shard_store_key(partition),
                {
                    "version": DIRECT_COMMAND_V2_VERSION,
                    "partition": partition,
                    "commands": rows,
                },
                "mobile_direct_command_v2_migration_shard",
            )
            created_values = [
                _instant(
                    row.get("created_at") or row.get("received_at"),
                    "invalid_created_at",
                )
                for row in rows.values()
            ]
            manifest["shards"][partition] = {
                "count": len(rows),
                "digest": self._rows_digest(rows),
                "oldest_created_at": _iso(min(created_values)),
                "newest_created_at": _iso(max(created_values)),
            }

        # Read back every migration write before making v2 authoritative.
        active_check = await self._load_payload(DIRECT_COMMAND_V2_ACTIVE_KEY)
        if not isinstance(active_check, dict) or active_check.get("commands") != active:
            raise MobileProtocolError("command_persistence_unavailable")
        for partition, rows in partitions.items():
            loaded = await self._load_payload(self._shard_store_key(partition))
            if (
                not isinstance(loaded, dict)
                or loaded.get("commands") != rows
                or self._rows_digest(loaded["commands"])
                != manifest["shards"][partition]["digest"]
            ):
                raise MobileProtocolError("command_persistence_unavailable")
        manifest["committed"] = True
        manifest["updated_at"] = _iso()
        await self._save_payload(
            DIRECT_COMMAND_V2_MANIFEST_KEY,
            manifest,
            "mobile_direct_command_v2_migration_commit",
        )
        self._active = active
        self._manifest = manifest
        for partition, rows in partitions.items():
            self._cache_shard(partition, rows)

    async def async_initialize(self) -> None:
        """Load or transactionally migrate the partitioned command journal."""
        if self._journal_loaded:
            return
        async with self._journal_load_lock:
            if self._journal_loaded:
                return
            manifest = await self._load_payload(DIRECT_COMMAND_V2_MANIFEST_KEY)
            if (
                isinstance(manifest, dict)
                and manifest.get("version") == DIRECT_COMMAND_V2_VERSION
                and manifest.get("committed") is True
                and isinstance(manifest.get("shards"), dict)
            ):
                active_payload = await self._load_payload(DIRECT_COMMAND_V2_ACTIVE_KEY)
                if (
                    not isinstance(active_payload, dict)
                    or active_payload.get("version") != DIRECT_COMMAND_V2_VERSION
                    or not isinstance(active_payload.get("commands"), dict)
                ):
                    raise MobileProtocolError("command_persistence_unavailable")
                self._manifest = copy.deepcopy(manifest)
                self._active = copy.deepcopy(active_payload["commands"])
            else:
                legacy_payload = await self._load_payload(DIRECT_COMMAND_STORE_KEY)
                legacy_projection = self.devices.data.get("command_journal")
                if legacy_payload is None:
                    commands = (
                        copy.deepcopy(legacy_projection)
                        if isinstance(legacy_projection, dict)
                        else {}
                    )
                elif (
                    legacy_payload.get("version") == DIRECT_COMMAND_STORE_VERSION
                    and isinstance(legacy_payload.get("commands"), dict)
                ):
                    commands = copy.deepcopy(legacy_payload["commands"])
                else:
                    raise MobileProtocolError("command_persistence_unavailable")
                try:
                    await self._migrate_v1(commands)
                except Exception:
                    # The v2 manifest is the commit record. Without it, legacy
                    # remains authoritative and can be retried on the next load.
                    _LOGGER.exception(
                        "RUBISE partitioned command-journal migration deferred"
                    )
                    if legacy_payload is None:
                        raise
                    self._legacy_mode = True
                    self._active = commands
                    self._manifest = self._empty_manifest()
            # Compatibility projection contains active ownership only. Terminal
            # history is lazy and must never become an execution blocker again.
            self.devices.data["command_journal"] = self._active
            self._journal_loaded = True
            if not self._legacy_mode:
                await self._recover_abandoned_active()
                await self.async_maintenance(force=True)
                self._schedule_daily_maintenance()

    async def _recover_abandoned_active(self) -> None:
        """Terminalize old ownership from a previous executor without replay."""
        for row in list(self._active.values()):
            if not isinstance(row, dict):
                continue
            before = (row.get("status"), row.get("updated_at"))
            self._receipt_projection(row)
            after = (row.get("status"), row.get("updated_at"))
            if after != before:
                await self._save("mobile_direct_command_startup_reconciliation")
            if row.get("status") in DIRECT_COMMAND_TERMINAL_STATUSES:
                await self._archive_terminal(row)

    def _schedule_daily_maintenance(self) -> None:
        if self._legacy_mode or self._daily_maintenance_handle is not None:
            return
        loop = asyncio.get_running_loop()
        now = _utcnow()
        tomorrow = (now + timedelta(days=1)).date()
        boundary = datetime.combine(tomorrow, datetime.min.time(), timezone.utc)
        delay = max(1.0, (boundary - now).total_seconds())
        self._daily_maintenance_handle = loop.call_later(
            delay, self._start_daily_maintenance
        )

    def _start_daily_maintenance(self) -> None:
        self._daily_maintenance_handle = None
        task = self._create_background_task(
            self._run_daily_maintenance(), "home_alarm_command_receipt_rotation"
        )
        self._maintenance_task = task
        task.add_done_callback(self._maintenance_finished)

    async def _run_daily_maintenance(self) -> None:
        try:
            await self.async_maintenance(force=True)
        finally:
            self._schedule_daily_maintenance()

    def _create_background_task(self, coroutine, name: str) -> asyncio.Task:
        create = getattr(self.protocol.hass, "async_create_background_task", None)
        if callable(create):
            try:
                return create(coroutine, name, eager_start=True)
            except TypeError:
                return create(coroutine, name)
        return asyncio.create_task(coroutine, name=name)

    def _maintenance_finished(self, task: asyncio.Task) -> None:
        if self._maintenance_task is task:
            self._maintenance_task = None
        if task.cancelled():
            return
        error = task.exception()
        if error is not None:
            _LOGGER.error(
                "RUBISE command journal background maintenance failed",
                exc_info=(type(error), error, error.__traceback__),
            )

    async def async_shutdown(self) -> None:
        handle = self._daily_maintenance_handle
        self._daily_maintenance_handle = None
        if handle is not None:
            handle.cancel()
        task = self._maintenance_task
        self._maintenance_task = None
        if task is not None and not task.done():
            task.cancel()
            try:
                await task
            except asyncio.CancelledError:
                pass

    def capabilities(self) -> dict:
        authority = self.protocol.hass.data.get("home_alarm", {}).get("profile_auth")
        public_key = getattr(authority, "command_encryption_public_key", None)
        alarm = self.protocol.alarm
        executor_contract = getattr(alarm, "mobile_executor_contract", None)
        transition_lock_timeout = getattr(
            alarm, "mobile_transition_lock_timeout_seconds", None
        )
        return {
            "schema": DIRECT_COMMAND_SCHEMA,
            "supported_schemas": [
                DIRECT_COMMAND_SCHEMA,
                LEGACY_DIRECT_COMMAND_SCHEMA,
            ],
            "deadline_seconds": DIRECT_COMMAND_TTL_SECONDS,
            "receipt_retention_days": DIRECT_COMMAND_RETENTION_DAYS,
            # Lets qualification clients fail closed when Home Assistant is
            # still serving an older executor after an integration update.
            "executor_contract": (
                executor_contract
                if executor_contract == DIRECT_COMMAND_EXECUTOR_CONTRACT
                else None
            ),
            "transition_lock_timeout_seconds": (
                transition_lock_timeout
                if executor_contract == DIRECT_COMMAND_EXECUTOR_CONTRACT
                and isinstance(transition_lock_timeout, (int, float))
                else None
            ),
            "receipt_target_records": self._target_records(),
            "receipt_hard_limit_records": (
                self._target_records() * DIRECT_COMMAND_HARD_LIMIT_MULTIPLIER
            ),
            "receipt_partition_hint": "created_at_optional",
            "capabilities": [
                "durable_admission_receipt_v1",
                "partitioned_receipt_journal_v1",
                "direct_command_progress_events_v1",
                # A notification command may ask for one visible result.
                "notification_action_result_v1",
            ],
            "lock_wait_policy": "signed_deadline",
            "panel_encryption": "x25519_aesgcm_v1" if public_key else None,
            "panel_public_key": public_key,
            "owner_credential_v1": bool(public_key and callable(
                getattr(authority, "async_verify_command_owner", None)
            )),
            "owner_credential_websocket_v1": bool(public_key and callable(
                getattr(authority, "async_verify_command_owner", None)
            )),
            "alarm_pin_v1": bool(public_key and callable(
                getattr(authority, "async_verify_command_alarm_pin", None)
            ) and callable(getattr(self.protocol.alarm, "_authenticate_code", None))),
            "alarm_pin_websocket_v1": bool(public_key and callable(
                getattr(authority, "async_verify_command_alarm_pin", None)
            ) and callable(getattr(self.protocol.alarm, "_authenticate_code", None))),
        }

    def _record(self, message: dict) -> dict:
        profile_id = _text(message.get("profile_id"), "invalid_profile_id", 128)
        installation_id = _text(message.get("installation_id"), "invalid_installation_id", 160)
        record = self.devices.get_by_profile(profile_id)
        if not isinstance(record, dict):
            raise MobileDeviceError("device_not_registered")
        if not secrets.compare_digest(str(record.get("installation_id") or ""), installation_id):
            raise MobileDeviceError("installation_mismatch")
        if record.get("status") != "active":
            raise MobileDeviceError("device_not_active")
        if role_controls_paused(record):
            raise MobileDeviceError("role_change_pending")
        if str(message.get("server_generation") or "") != self.devices.server_generation:
            raise MobileDeviceError("server_generation_mismatch")
        epoch = message.get("security_epoch")
        if isinstance(epoch, bool) or not isinstance(epoch, int) or epoch != int(record.get("security_epoch", 0)):
            raise MobileDeviceError("security_epoch_mismatch")
        return record

    def _journal(self) -> dict:
        return self._active

    async def _authenticate(self, message: dict, record: dict, canonical: bytes):
        """Authenticate an envelope before it is admitted to the replay journal."""
        auth = message.get("authorization")
        if not isinstance(auth, dict):
            raise MobileProtocolError("authorization_required")
        if (
            record.get("usage_profile") == "personal"
            and auth.get("method") == "signature"
        ):
            authority = self.protocol.hass.data.get("home_alarm", {}).get(
                "profile_auth"
            )
            if authority is None or not authority.has_device_authority(
                record["device_id"]
            ):
                raise MobileProtocolError("profile_login_required")
            reason = self._verify_signature(record, canonical, auth)
            if reason is not None:
                raise MobileProtocolError(reason)
            user = self.protocol._assigned_user(record)
            if user is None:
                raise MobileProtocolError("user_unavailable")
            return user, "mobile_direct_signed", lambda: None
        if record.get("usage_profile") == "personal" and auth.get("method") in {"owner_credential", "alarm_pin"}:
            alarm_pin = auth.get("method") == "alarm_pin"
            if (message.get("delivery_schema") != DIRECT_COMMAND_SCHEMA
                    or message.get("authority_mode") != ("alarm_pin" if alarm_pin else "owner_credential")
                    or auth.get("key_purpose") != "identity"):
                raise MobileProtocolError("authorization_method_not_allowed")
            authority = self.protocol.hass.data.get("home_alarm", {}).get("profile_auth")
            if not callable(getattr(authority, "async_verify_command_owner", None)):
                raise MobileProtocolError("owner_credential_unavailable")
            reason = self._verify_signature(record, canonical, auth)
            if reason:
                raise MobileProtocolError(reason)
            try:
                credential = authority.decrypt_command_owner_credential(auth, canonical)
                verifier = authority.async_verify_command_alarm_pin if alarm_pin else authority.async_verify_command_owner
                kwargs = {"alarm": self.protocol.alarm, "action": message["action"]} if alarm_pin else {}
                user, guard = await verifier(
                    record, credential,
                    request_digest=hashlib.sha256(owner_command_proof(canonical, auth)).hexdigest(),
                    deadline=_instant(message.get("expires_at"), "invalid_expires_at").timestamp(), **kwargs,
                )
            except Exception as error:
                from .profile_auth import ProfileAuthError
                if isinstance(error, ProfileAuthError):
                    raise MobileProtocolError(str(error)) from None
                raise
            return user, "mobile_direct_alarm_pin" if alarm_pin else "mobile_direct_owner_credential", guard
        if (
            record.get("usage_profile") == "shared_alarm_interface"
            and auth.get("method") == "encrypted_pin"
        ):
            authority = self.protocol.hass.data.get("home_alarm", {}).get(
                "profile_auth"
            )
            try:
                pin = authority.decrypt_command_pin(auth, canonical) if authority else None
            except Exception:
                pin = None
            if not pin:
                raise MobileProtocolError("invalid_encrypted_pin")
            user, auth_method, reason = (
                await self.protocol.alarm._resolve_service_action_auth(
                    message["action"],
                    pin,
                    source_context={
                        "source": "rubise_mobile_direct",
                        "managed_device_id": record["device_id"],
                    },
                )
            )
            if reason is not None or user is None:
                raise MobileProtocolError(reason or "authorization_required")
            return user, auth_method, lambda: None
        raise MobileProtocolError("authorization_method_not_allowed")

    def _notification_validator(self, message: dict, record: dict, grant):
        if grant.action != message.get("action"):
            return "notification_action_mismatch"
        if message.get("notification_semantic_kind") != grant.action:
            return "notification_action_mismatch"
        target_id = self.protocol._mobile_notification_target(record)
        if not target_id or grant.target_id != target_id:
            return "notification_action_device_mismatch"
        if grant.user_id != str(record.get("assigned_user_id") or ""):
            return "notification_action_user_mismatch"
        registry = secure_action_registry(self.protocol.hass)
        if not registry.callback_correlation_matches(
            grant, message.get("notification_delivery_id")
        ):
            return "notification_action_delivery_mismatch"
        manager = self.protocol.hass.data.get("home_alarm", {}).get("notification_manager")
        if manager is None:
            return "notification_runtime_unavailable"
        validation = {
            "rubise_action_correlation_id": message.get("notification_delivery_id"),
            "rubise_action_target_id": grant.target_id,
        }
        kwargs = ({"owner_credential": True} if message.get("authority_mode") in {"owner_credential", "alarm_pin"} else {})
        return manager.secure_notification_action_validator(
            validation, str(record.get("ha_user_id") or ""), **kwargs,
        )(grant)

    async def _save(self, operation: str) -> None:
        await self.async_initialize()
        async with self._journal_save_lock:
            key = (
                DIRECT_COMMAND_STORE_KEY
                if self._legacy_mode
                else DIRECT_COMMAND_V2_ACTIVE_KEY
            )
            version = (
                DIRECT_COMMAND_STORE_VERSION
                if self._legacy_mode
                else DIRECT_COMMAND_V2_VERSION
            )
            await self._save_payload(
                key,
                {"version": version, "commands": self._active},
                operation,
            )

    def _cache_shard(self, partition: str, rows: dict[str, dict]) -> None:
        self._shard_cache[partition] = rows
        self._shard_cache.move_to_end(partition)
        while len(self._shard_cache) > DIRECT_COMMAND_SHARD_CACHE_SIZE:
            self._shard_cache.popitem(last=False)

    async def _load_shard(self, partition: str) -> dict[str, dict]:
        cached = self._shard_cache.get(partition)
        if cached is not None:
            self._shard_cache.move_to_end(partition)
            return cached
        key = self._shard_store_key(partition)
        try:
            payload = await self._load_payload(key)
        except MobileProtocolError:
            payload = {}
        # Another reader may have loaded or set aside this shard meanwhile.
        if partition in self._shard_cache or self._shard_store_key(partition) != key:
            return await self._load_shard(partition)
        rows = {} if payload is None else self._valid_shard_rows(partition, payload)
        if rows is None:
            # One bad file must not refuse new commands or stop the app
            # connection at startup. _receipt_lost keeps replays out.
            _LOGGER.error("RUBISE command receipts set aside as unreadable: %s", key)
            self._quarantined().setdefault(partition, []).append(key)
            self._manifest.get("shards", {}).pop(partition, None)
            try:
                await self._save_manifest("mobile_direct_command_shard_quarantined")
            except MobileProtocolError:
                pass  # Found again after a restart.
            return await self._load_shard(partition)
        self._cache_shard(partition, rows)
        return rows

    def _valid_shard_rows(self, partition: str, payload: dict) -> dict[str, dict] | None:
        """Return the shard's rows, or None when the file cannot be trusted."""
        rows = payload.get("commands")
        if (
            payload.get("version") != DIRECT_COMMAND_V2_VERSION
            or payload.get("partition") != partition
            or not isinstance(rows, dict)
            or not all(
                isinstance(row, dict)
                and row.get("command_id") == command_id
                and self._partition(row) == partition
                for command_id, row in rows.items()
            )
        ):
            return None
        rows = copy.deepcopy(rows)
        metadata = self._manifest.get("shards", {}).get(partition)
        expected = metadata.get("digest") if isinstance(metadata, dict) else None
        if not expected:
            return rows
        # The shard is written before the manifest. After an interruption its
        # newest rows are still owned by the active journal.
        indexed = dict(rows)
        while not secrets.compare_digest(str(expected), self._rows_digest(indexed)):
            command_id, row = indexed.popitem() if indexed else ("", {})
            active = self._active.get(command_id)
            if (
                not isinstance(active, dict)
                or active.get("payload_digest") != row.get("payload_digest")
                or active.get("status") != row.get("status")
            ):
                return None
        if len(indexed) != len(rows):
            self._set_manifest_shard(partition, rows)
        return rows

    def _receipt_lost(self, command_id: str, created: datetime) -> bool:
        """Whether an unknown command may have run before its receipt was lost.

        Commands of this process are remembered in memory. An older one can
        only still be inside its signed window right after a restart.
        """
        partition = f"{created.strftime('%Y%m%d')}:{self._shard_number(command_id):02d}"
        return partition in self._quarantined() and created <= self._started_at + timedelta(
            seconds=DIRECT_COMMAND_CLOCK_SKEW_SECONDS
        )

    @staticmethod
    def _manifest_shard_count(value: object) -> int:
        if isinstance(value, dict):
            value = value.get("count", 0)
        if isinstance(value, bool):
            return 0
        try:
            return max(0, int(value))
        except (TypeError, ValueError):
            return 0

    def _set_manifest_shard(self, partition: str, rows: dict[str, dict]) -> None:
        created_values = []
        for row in rows.values():
            try:
                created_values.append(_instant(
                    row.get("created_at") or row.get("received_at"),
                    "invalid_created_at",
                ))
            except (AttributeError, MobileProtocolError):
                continue
        self._manifest.setdefault("shards", {})[partition] = {
            "count": len(rows),
            "digest": self._rows_digest(rows),
            "oldest_created_at": _iso(min(created_values)) if created_values else None,
            "newest_created_at": _iso(max(created_values)) if created_values else None,
        }

    async def _save_manifest(self, operation: str) -> None:
        self._manifest["updated_at"] = _iso()
        await self._save_payload(
            DIRECT_COMMAND_V2_MANIFEST_KEY,
            self._manifest,
            operation,
        )

    async def _find_row(
        self, command_id: str, *, created_at: object = None
    ) -> dict | None:
        active = self._active.get(command_id)
        if (
            isinstance(active, dict)
            and active.get("status") not in DIRECT_COMMAND_TERMINAL_STATUSES
        ):
            return active
        if self._legacy_mode:
            return active if isinstance(active, dict) else None
        partitions: list[str] = []
        if created_at is not None:
            try:
                bucket = _instant(created_at, "invalid_created_at").strftime("%Y%m%d")
                partitions.append(
                    f"{bucket}:{self._shard_number(command_id):02d}"
                )
            except MobileProtocolError:
                pass
        suffix = f":{self._shard_number(command_id):02d}"
        partitions.extend(
            partition
            for partition in sorted(
                self._manifest.get("shards", {}), reverse=True
            )
            if partition.endswith(suffix) and partition not in partitions
        )
        for partition in partitions:
            row = (await self._load_shard(partition)).get(command_id)
            if isinstance(row, dict):
                return row
        if isinstance(active, dict):
            return active
        if command_id in self._recent:
            return self._recent[command_id]
        return await self._find_legacy_fallback(command_id)

    async def _find_legacy_fallback(self, command_id: str) -> dict | None:
        """Read the retired v1 journal during its bounded fallback window."""
        try:
            fallback_until = _instant(
                self._manifest.get("legacy_fallback_until"),
                "invalid_legacy_fallback_until",
            )
        except MobileProtocolError:
            return None
        if _utcnow() >= fallback_until:
            return None
        if self._legacy_fallback is None:
            payload = await self._load_payload(DIRECT_COMMAND_STORE_KEY)
            self._legacy_fallback = (
                copy.deepcopy(payload.get("commands", {}))
                if isinstance(payload, dict)
                and payload.get("version") == DIRECT_COMMAND_STORE_VERSION
                and isinstance(payload.get("commands"), dict)
                else {}
            )
        row = self._legacy_fallback.get(command_id)
        if not isinstance(row, dict):
            return None
        try:
            created = _instant(
                row.get("created_at") or row.get("received_at"),
                "invalid_created_at",
            )
        except MobileProtocolError:
            return None
        if created < _utcnow() - timedelta(days=DIRECT_COMMAND_RETENTION_DAYS):
            return None
        return copy.deepcopy(row)

    async def _archive_terminal(self, row: dict) -> None:
        if self._legacy_mode or row.get("status") not in DIRECT_COMMAND_TERMINAL_STATUSES:
            return
        command_id = str(row.get("command_id") or "")
        if not command_id or self._active.get(command_id) is not row:
            return
        async with self._archive_lock:
            if self._active.get(command_id) is not row:
                return
            partition = self._partition(row)
            rows = await self._load_shard(partition)
            rows[command_id] = copy.deepcopy(row)
            # Write and verify the receipt before indexing it or releasing the
            # active owner. The active copy remains authoritative on failure.
            await self._save_payload(
                self._shard_store_key(partition),
                {
                    "version": DIRECT_COMMAND_V2_VERSION,
                    "partition": partition,
                    "commands": rows,
                },
                "mobile_direct_command_archived",
            )
            check = await self._load_payload(self._shard_store_key(partition))
            if not isinstance(check, dict) or check.get("commands") != rows:
                raise MobileProtocolError("command_persistence_unavailable")
            self._set_manifest_shard(partition, rows)
            await self._save_manifest("mobile_direct_command_archive_indexed")
            self._active.pop(command_id, None)
            self._recent[command_id] = row
            while len(self._recent) > DIRECT_COMMAND_RECENT_LIMIT:
                self._recent.popitem(last=False)
            await self._save("mobile_direct_command_active_released")
        try:
            await self.async_maintenance(force=True)
        except MobileProtocolError:
            # The terminal result is already present in its verified archive
            # shard and no longer owns execution. Retention trouble belongs to
            # storage health; it must not regress a completed command response.
            _LOGGER.exception(
                "RUBISE receipt maintenance failed after terminal archival"
            )

    def _archive_count(self) -> int:
        return sum(
            self._manifest_shard_count(value)
            for value in self._manifest.get("shards", {}).values()
        )

    def safe_status(self) -> dict:
        target = self._target_records()
        archive = self._archive_count()
        active = len(self._active)
        total = archive + active
        hard = target * DIRECT_COMMAND_HARD_LIMIT_MULTIPLIER
        shard_oldest = []
        for metadata in self._manifest.get("shards", {}).values():
            if not isinstance(metadata, dict):
                continue
            try:
                shard_oldest.append(_instant(
                    metadata.get("oldest_created_at"), "invalid_created_at"
                ))
            except MobileProtocolError:
                continue
        oldest = min(shard_oldest) if shard_oldest else None
        return {
            "schema": "rubise_direct_command_journal_health_v1",
            "storage_version": (
                DIRECT_COMMAND_STORE_VERSION
                if self._legacy_mode
                else DIRECT_COMMAND_V2_VERSION
            ),
            "partitioned": not self._legacy_mode,
            "active_records": active,
            "terminal_records": archive,
            "total_records": total,
            "target_records": target,
            "hard_limit_records": hard,
            "usage_percent": round((total / target) * 100, 1) if target else 0,
            "shard_count": len(self._manifest.get("shards", {})),
            "cached_shards": len(self._shard_cache),
            "oldest_receipt_at": _iso(oldest) if oldest is not None else None,
            "expiring_next_24_hours": int(
                self._manifest.get("expiring_next_24_hours", 0) or 0
            ),
        }

    async def async_maintenance(self, *, force: bool = False) -> dict:
        async with self._archive_lock:
            return await self._async_maintenance_locked(force=force)

    async def _async_maintenance_locked(self, *, force: bool = False) -> dict:
        if self._legacy_mode:
            return self.safe_status()
        now = _utcnow()
        if (
            not force
            and self._last_maintenance_at is not None
            and now - self._last_maintenance_at < timedelta(hours=1)
        ):
            return self.safe_status()
        self._last_maintenance_at = now
        cutoff = now - timedelta(days=DIRECT_COMMAND_RETENTION_DAYS)
        shards = self._manifest.setdefault("shards", {})
        changed_manifest = False
        oldest: datetime | None = None
        expiring_next_day = 0
        empty_partitions: list[str] = []
        for partition in list(shards):
            bucket = partition.split(":", 1)[0]
            try:
                bucket_day = datetime.strptime(bucket, "%Y%m%d").replace(
                    tzinfo=timezone.utc
                )
            except ValueError:
                bucket_day = datetime.min.replace(tzinfo=timezone.utc)
            # Newer daily buckets cannot contain an exactly expired receipt.
            if bucket_day.date() > (cutoff + timedelta(days=1)).date():
                continue
            rows = await self._load_shard(partition)
            retained: dict[str, dict] = {}
            for command_id, row in rows.items():
                if not isinstance(row, dict):
                    continue
                try:
                    terminal_at = _instant(
                        row.get("created_at") or row.get("received_at"),
                        "invalid_created_at",
                    )
                except MobileProtocolError:
                    continue
                if terminal_at >= cutoff:
                    retained[command_id] = row
                    oldest = terminal_at if oldest is None else min(oldest, terminal_at)
                    if terminal_at < cutoff + timedelta(days=1):
                        expiring_next_day += 1
            if retained == rows:
                continue
            await self._save_payload(
                self._shard_store_key(partition),
                {
                    "version": DIRECT_COMMAND_V2_VERSION,
                    "partition": partition,
                    "commands": retained,
                },
                "mobile_direct_command_retention",
            )
            self._cache_shard(partition, retained)
            if retained:
                self._set_manifest_shard(partition, retained)
            else:
                shards.pop(partition, None)
                empty_partitions.append(partition)
            changed_manifest = True
        if self._manifest.get("expiring_next_24_hours") != expiring_next_day:
            self._manifest["expiring_next_24_hours"] = expiring_next_day
            changed_manifest = True
        if changed_manifest:
            await self._save_manifest("mobile_direct_command_retention_index")
        for partition in empty_partitions:
            await self._remove_payload(
                self._shard_store_key(partition),
                "mobile_direct_command_retention_remove",
            )
            self._shard_cache.pop(partition, None)
        for partition, keys in list(self._quarantined().items()):
            if partition not in shards and partition[:8] < cutoff.strftime("%Y%m%d"):
                for key in keys:
                    await self._remove_payload(key, "mobile_direct_command_retention_remove")
                self._quarantined().pop(partition)
                await self._save_manifest("mobile_direct_command_retention_index")
        try:
            fallback_until = _instant(
                self._manifest.get("legacy_fallback_until"),
                "invalid_legacy_fallback_until",
            )
        except MobileProtocolError:
            fallback_until = None
        if fallback_until is not None and now >= fallback_until:
            if await self._remove_payload(
                DIRECT_COMMAND_STORE_KEY, "mobile_direct_command_legacy_retirement"
            ):
                self._legacy_fallback = {}
                self._manifest["legacy_fallback_until"] = None
                await self._save_manifest(
                    "mobile_direct_command_legacy_retirement_index"
                )
        await self._sync_capacity_warning()
        return self.safe_status()

    async def async_trim_to_target(self, *, actor: dict | None = None) -> dict:
        """Remove oldest terminal receipts only; active ownership is immutable."""
        await self.async_initialize()
        async with self._archive_lock:
            return await self._async_trim_to_target_locked(actor=actor)

    async def _async_trim_to_target_locked(
        self, *, actor: dict | None = None
    ) -> dict:
        target = self._target_records()
        remove = max(0, self._archive_count() + len(self._active) - target)
        if remove <= 0:
            return {"removed": 0, **self.safe_status()}
        candidates: list[tuple[datetime, str, str]] = []
        for partition in list(self._manifest.get("shards", {})):
            for command_id, row in (await self._load_shard(partition)).items():
                try:
                    terminal_at = _instant(
                        row.get("created_at") or row.get("received_at"),
                        "invalid_created_at",
                    )
                except MobileProtocolError:
                    terminal_at = datetime.min.replace(tzinfo=timezone.utc)
                candidates.append((terminal_at, partition, command_id))
        selected = candidates[:0] if remove <= 0 else sorted(candidates)[:remove]
        by_partition: dict[str, set[str]] = {}
        for _instant_value, partition, command_id in selected:
            by_partition.setdefault(partition, set()).add(command_id)
        for partition, command_ids in by_partition.items():
            rows = await self._load_shard(partition)
            for command_id in command_ids:
                rows.pop(command_id, None)
            await self._save_payload(
                self._shard_store_key(partition),
                {
                    "version": DIRECT_COMMAND_V2_VERSION,
                    "partition": partition,
                    "commands": rows,
                },
                "mobile_direct_command_manual_trim",
            )
            self._set_manifest_shard(partition, rows)
            if not rows:
                self._manifest["shards"].pop(partition, None)
        await self._save_manifest("mobile_direct_command_manual_trim_index")
        await self._record_cleanup_audit(
            len(selected), "manual_trim_to_target", actor=actor
        )
        await self._sync_capacity_warning()
        return {"removed": len(selected), **self.safe_status()}

    async def _record_cleanup_audit(
        self, removed: int, reason: str, *, actor: dict | None = None
    ) -> None:
        logger = getattr(self.storage, "log_user_activity", None)
        if not callable(logger):
            return
        audit_actor = (
            actor
            if isinstance(actor, dict) and actor.get("id") and actor.get("name")
            else None
        )
        await logger(
            audit_actor,
            "direct_command_receipt_cleanup",
            "success",
            details="Reliable-command terminal receipt maintenance",
            extra={
                "removed_count": max(0, int(removed)),
                "cleanup_reason": str(reason)[:80],
                "cleanup_actor": str((actor or {}).get("source") or "system")[:40],
            },
        )

    async def async_target_changed(self) -> dict:
        """Re-evaluate capacity state immediately after an option change."""
        await self.async_initialize()
        self._manifest.pop("warning_level", None)
        await self._sync_capacity_warning()
        return self.safe_status()

    @staticmethod
    def _warning_level(total: int, target: int, hard: int) -> str | None:
        if total >= hard:
            return "hard"
        percent = (total / target) * 100 if target else 0
        for threshold in (175, 150, 125, 100):
            if percent >= threshold:
                return str(threshold)
        return None

    async def _sync_capacity_warning(self, *, force_level: str | None = None) -> None:
        if self._legacy_mode:
            return
        status = self.safe_status()
        level = force_level or self._warning_level(
            status["total_records"],
            status["target_records"],
            status["hard_limit_records"],
        )
        previous = self._manifest.get("warning_level")
        if previous == level:
            return
        self._manifest["warning_level"] = level
        await self._save_manifest("mobile_direct_command_warning_state")
        hass = self.protocol.hass
        issue_id = "direct_command_receipt_archive_capacity"
        notification_id = "home_alarm_direct_command_receipt_archive_capacity"
        try:
            from homeassistant.helpers import issue_registry as ir

            if level is None:
                ir.async_delete_issue(hass, "home_alarm", issue_id)
            else:
                ir.async_create_issue(
                    hass,
                    "home_alarm",
                    issue_id,
                    is_fixable=True,
                    severity=(
                        ir.IssueSeverity.ERROR
                        if level == "hard"
                        else ir.IssueSeverity.WARNING
                    ),
                    translation_key="direct_command_receipt_archive_capacity",
                    translation_placeholders={
                        "total": str(status["total_records"]),
                        "active": str(status["active_records"]),
                        "terminal": str(status["terminal_records"]),
                        "target": str(status["target_records"]),
                        "hard_limit": str(status["hard_limit_records"]),
                        "percent": str(status["usage_percent"]),
                        "oldest": str(status.get("oldest_receipt_at") or "none"),
                        "expiring": str(status.get("expiring_next_24_hours") or 0),
                    },
                    data={"warning_level": level},
                )
        except (ImportError, AttributeError, TypeError):
            _LOGGER.debug("Home Assistant repair registry is unavailable")
        try:
            from homeassistant.components import persistent_notification

            if level is None:
                persistent_notification.async_dismiss(hass, notification_id)
            else:
                persistent_notification.async_create(
                    hass,
                    (
                        "RUBISE retained {total} reliable-command records: "
                        "{terminal} terminal receipts and {active} active "
                        "commands ({percent}% of the configured target). "
                        "The oldest receipt is {oldest}. The hard "
                        "admission ceiling is {hard}. Open Repairs to inspect "
                        "or trim terminal receipt history. {expiring} receipts "
                        "are expected to expire in the next 24 hours."
                    ).format(
                        total=status["total_records"],
                        terminal=status["terminal_records"],
                        active=status["active_records"],
                        percent=status["usage_percent"],
                        oldest=status.get("oldest_receipt_at") or "none",
                        hard=status["hard_limit_records"],
                        expiring=status.get("expiring_next_24_hours", 0),
                    ),
                    title="RUBISE reliable-command receipt archive",
                    notification_id=notification_id,
                )
        except (ImportError, AttributeError, TypeError):
            _LOGGER.debug("Persistent notifications are unavailable")

    def _recover_from_execution_evidence(self, row: dict) -> None:
        """Resolve an interrupted reservation only from durable alarm audit evidence."""
        if row.get("status") not in {"received", "outcome_unknown"}:
            return
        activity = self.storage.data.get("user_activity_log", {})
        if not isinstance(activity, dict):
            return
        command_id = str(row.get("command_id") or "")
        device_id = str(row.get("device_id") or "")
        action = str(row.get("action") or "")
        evidence = None
        for entries in reversed(list(activity.values())):
            if not isinstance(entries, list):
                continue
            evidence = next(
                (
                    item
                    for item in reversed(entries)
                    if isinstance(item, dict)
                    and str(item.get("correlation_id") or "") == command_id
                    and str(item.get("source_device_id") or "") == device_id
                    and str(item.get("action") or "") == action
                    and item.get("result") in {"success", "failure"}
                ),
                None,
            )
            if evidence is not None:
                break
        if evidence is None:
            return
        succeeded = evidence.get("result") == "success"
        row.update({
            "status": "completed" if succeeded else "rejected",
            "reason": None if succeeded else "action_rejected",
            "outcome_at": evidence.get("ts") or _iso(),
            "updated_at": _iso(),
            "alarm_revision": self.protocol._revision,
            # The activity record proves the correlated outcome, but a current
            # snapshot cannot be used as historical state evidence.
            "resulting_state": evidence.get("resulting_state"),
            "recovered_from": "user_activity_log",
        })

    def _mark_stale_execution_unknown(self, row: dict, reason: str) -> None:
        """Persist a nonterminal reservation as uncertain without replaying it."""
        row.update({
            "status": "outcome_unknown",
            "reason": reason,
            "outcome_at": _iso(),
            "updated_at": _iso(),
            "alarm_revision": self.protocol._revision,
            "resulting_state": self._minimal_alarm_state(),
        })

    def _receipt_projection(self, row: dict) -> dict:
        self._recover_from_execution_evidence(row)
        status = row["status"]
        reason = row.get("reason")
        if status == "received":
            if row.get("execution_instance") != self._execution_instance:
                # A reservation owned by a previous process was interrupted.
                # It is never safe to replay it automatically.
                self._mark_stale_execution_unknown(row, "execution_interrupted")
                status = row["status"]
                reason = row["reason"]
            else:
                # A same-process execution may still be waiting on an internal
                # boundary. Do not advertise it as actively executing forever.
                # This is a receipt projection only: correlated audit evidence
                # or the owning task may still establish a later terminal result.
                try:
                    deadline = _instant(
                        row.get("expires_at")
                        or (
                            _instant(row.get("received_at"), "invalid_received_at")
                            + timedelta(seconds=DIRECT_COMMAND_TTL_SECONDS)
                        ).isoformat(),
                        "invalid_expires_at",
                    )
                except MobileProtocolError:
                    deadline = None
                command_id = str(row.get("command_id") or "")
                active = self._execution_by_command.get(command_id)
                if (
                    deadline is not None
                    and _utcnow() >= deadline
                    and (active is None or active.done())
                ):
                    if row.get("execution_started_at") is None:
                        row.update({
                            "status": "expired",
                            "reason": "command_expired",
                            "outcome_at": _iso(),
                            "updated_at": _iso(),
                            "execution_stage": "expired_before_execution",
                        })
                    else:
                        self._mark_stale_execution_unknown(
                            row, "result_not_confirmed"
                        )
                    status = row["status"]
                    reason = row["reason"]
        return {
            "schema_version": 1,
            "executor_contract": DIRECT_COMMAND_EXECUTOR_CONTRACT,
            "execution_stage": row.get("execution_stage"),
            "command_id": row["command_id"],
            "correlation_id": row["correlation_id"],
            "status": status,
            "reason": reason,
            "received_at": row["received_at"],
            "backend_received": True,
            "outcome_at": row.get("outcome_at"),
            "execution_started_at": row.get("execution_started_at"),
            "alarm_revision": row.get("alarm_revision"),
            "resulting_state": row.get("resulting_state"),
            "command_revision": row.get("command_revision", 0),
            # Home Assistant will send the visible result, so the phone adds no warning.
            **({"result_notice": True} if row.get("result_notice") is True else {}),
        }

    def _publish_progress(self, row: dict, *, status: str | None = None) -> None:
        """Push persisted command progress over the existing mobile subscription."""
        progress = {
            "schema_version": 1,
            "command_id": row.get("command_id"),
            "correlation_id": row.get("correlation_id"),
            "profile_id": row.get("profile_id"),
            "server_generation": self.devices.server_generation,
            "command_revision": int(row.get("command_revision") or 0),
            "status": status or row.get("status"),
            "executor_contract": DIRECT_COMMAND_EXECUTOR_CONTRACT,
            "execution_stage": row.get("execution_stage"),
            "execution_started_at": row.get("execution_started_at"),
            "outcome_at": row.get("outcome_at"),
            "resulting_state": row.get("resulting_state"),
            "alarm_revision": row.get("alarm_revision"),
            "reason": row.get("reason"),
        }
        for connection, subscriptions in tuple(
            getattr(self.protocol, "_subscriptions", {}).items()
        ):
            for subscription_id, subscription in tuple(subscriptions.items()):
                if (
                    subscription.get("profile_id") != row.get("profile_id")
                    or subscription.get("device_id") != row.get("device_id")
                ):
                    continue
                try:
                    connection.send_event(subscription_id, {
                        "schema_version": 1,
                        "event_type": "direct_command_progress",
                        "progress": copy.deepcopy(progress),
                    })
                except Exception:
                    _LOGGER.debug(
                        "Unable to push direct-command progress command_id=%s",
                        row.get("command_id"),
                        exc_info=True,
                    )

    async def _receipt(self, row: dict) -> dict:
        before = (row.get("status"), row.get("updated_at"))
        result = self._receipt_projection(row)
        if before != (row.get("status"), row.get("updated_at")):
            await self._persist_existing_row(
                row, "mobile_direct_command_reconciled"
            )
        return result

    async def _persist_existing_row(self, row: dict, operation: str) -> None:
        command_id = str(row.get("command_id") or "")
        if self._active.get(command_id) is row:
            await self._save(operation)
            if row.get("status") in DIRECT_COMMAND_TERMINAL_STATUSES:
                await self._archive_terminal(row)
            return
        if self._legacy_mode:
            return
        async with self._archive_lock:
            partition = self._partition(row)
            rows = await self._load_shard(partition)
            if command_id not in rows:
                return
            rows[command_id] = copy.deepcopy(row)
            await self._save_payload(
                self._shard_store_key(partition),
                {
                    "version": DIRECT_COMMAND_V2_VERSION,
                    "partition": partition,
                    "commands": rows,
                },
                operation,
            )
            self._set_manifest_shard(partition, rows)
            await self._save_manifest(f"{operation}_index")

    def _verify_signature(self, record: dict, canonical: bytes, auth: dict) -> str | None:
        purpose = str(auth.get("key_purpose") or "")
        action = json.loads(canonical)["action"]
        expected = "identity" if action in WIDGET_ARM_ACTIONS else "action"
        envelope = json.loads(canonical)
        owner_credential = (
            auth.get("method") in {"owner_credential", "alarm_pin"}
            and envelope.get("delivery_schema") == DIRECT_COMMAND_SCHEMA
            and envelope.get("authority_mode") == auth.get("method")
            and record.get("usage_profile") == "personal"
        )
        if owner_credential:
            expected = "identity"
        trusted = (
            purpose == "trusted_action"
            and action in WIDGET_ACTIONS
            and record.get("usage_profile") == "personal"
            and record.get("status") == "active"
            and record.get("trusted_unlocked_actions_enabled") is True
            # A notification disarm always needs the user-presence key.
            and not (envelope.get("origin") == "notification" and action == "disarm")
        )
        if envelope.get("delivery_schema") == DIRECT_COMMAND_SCHEMA:
            expected_mode = auth["method"] if owner_credential else "trusted_unlocked" if trusted else "standard"
            if envelope.get("authority_mode") != expected_mode:
                return "authorization_method_not_allowed"
        if purpose != expected and not trusted:
            return "authorization_method_not_allowed"
        private = self.devices.data.get("devices", {}).get(record.get("device_id"), {})
        key = private.get(f"{purpose}_key") if isinstance(private, dict) else None
        if not isinstance(key, dict):
            return f"{purpose}_key_unavailable"
        try:
            encoded = _text(auth.get("signature"), "invalid_action_signature", 2048)
            public_bytes = base64.b64decode(key.get("public_key", ""), validate=True)
            signature = base64.b64decode(encoded, validate=True)
            if key.get("algorithm") == "ES256_DER":
                public_key = serialization.load_der_public_key(public_bytes)
            elif key.get("algorithm") == "ES256_X963":
                public_key = ec.EllipticCurvePublicKey.from_encoded_point(ec.SECP256R1(), public_bytes)
            else:
                return "unsupported_key_algorithm"
            if not isinstance(public_key, ec.EllipticCurvePublicKey) or not isinstance(
                public_key.curve, ec.SECP256R1
            ):
                return "invalid_action_key"
            signed = owner_command_proof(canonical, auth) if owner_credential else canonical
            public_key.verify(signature, signed, ec.ECDSA(hashes.SHA256()))
        except (ValueError, TypeError, binascii.Error, InvalidSignature):
            return "invalid_action_signature"
        return None

    def _signing_key_guard(self, record: dict, auth: dict):
        """Bind delayed execution to the exact key that admitted the command."""
        purpose = str(auth.get("key_purpose") or "")
        if auth.get("method") not in {"signature", "owner_credential", "alarm_pin"} or purpose not in {
            "identity", "action", "trusted_action"
        }:
            return lambda: None
        private = self.devices.data.get("devices", {}).get(record.get("device_id"), {})
        key = private.get(f"{purpose}_key") if isinstance(private, dict) else None
        if not isinstance(key, dict):
            return lambda: f"{purpose}_key_unavailable"
        fingerprint = hashlib.sha256(json.dumps(
            key, ensure_ascii=True, separators=(",", ":"), sort_keys=True
        ).encode("utf-8")).hexdigest()
        device_id = str(record.get("device_id") or "")

        def guard():
            current = self.devices.data.get("devices", {}).get(device_id, {})
            if not isinstance(current, dict):
                return "device_not_active"
            if purpose == "trusted_action" and (
                current.get("trusted_unlocked_actions_enabled") is not True
            ):
                return "trusted_actions_not_available"
            candidate = current.get(f"{purpose}_key")
            if not isinstance(candidate, dict):
                return f"{purpose}_key_unavailable"
            current_fingerprint = hashlib.sha256(json.dumps(
                candidate, ensure_ascii=True, separators=(",", ":"), sort_keys=True
            ).encode("utf-8")).hexdigest()
            if not secrets.compare_digest(fingerprint, current_fingerprint):
                return "action_key_changed"
            return None

        return guard

    async def submit(self, message: dict, *, wait_for_outcome: bool = True) -> dict:
        await self.async_initialize()
        await self.async_maintenance()
        canonical = canonical_direct_command(message)
        digest = hashlib.sha256(canonical).hexdigest()
        now = _utcnow()
        created = _instant(message.get("created_at"), "invalid_created_at")
        expires = _instant(message.get("expires_at"), "invalid_expires_at")
        if expires <= created or expires - created > timedelta(seconds=DIRECT_COMMAND_TTL_SECONDS):
            raise MobileProtocolError("invalid_command_deadline")
        if created > now + timedelta(seconds=DIRECT_COMMAND_CLOCK_SKEW_SECONDS) or expires > now + timedelta(seconds=35):
            raise MobileProtocolError("invalid_command_clock")
        record = self._record(message)
        command_id = str(message["command_id"])
        token_hash = hashlib.sha256(str(message["receipt_token"]).encode()).hexdigest()

        task = None
        row = None
        async with self.protocol._command_lock:
            now = _utcnow()
            # Authentication may have awaited device/operator verification.
            # Re-read revocation, role, generation, and epoch under the
            # execution lock before reserving anything.
            record = self._record(message)
            previous = await self._find_row(
                command_id, created_at=message.get("created_at")
            )
            if isinstance(previous, dict):
                if (
                    previous.get("payload_digest") == digest
                    and previous.get("device_id") == record.get("device_id")
                    and secrets.compare_digest(
                        str(previous.get("receipt_token_hash") or ""), token_hash
                    )
                ):
                    return await self._receipt(previous)
            elif self._receipt_lost(command_id, created):
                # Never "command_receipt_unavailable": the app reads that as
                # proof that the command did not run.
                raise MobileProtocolError("command_persistence_unavailable")
            if message.get("authority_mode") in {"owner_credential", "alarm_pin"} and _utcnow() >= expires:
                raise MobileProtocolError("command_expired")
            # Checked before authentication so a capped phone causes no PIN
            # or lockout side effects.
            device_admissions = self._device_admissions(str(record.get("device_id") or ""), now)
            if len(device_admissions) >= DIRECT_COMMAND_DEVICE_WINDOW_LIMIT:
                raise MobileProtocolError("command_rate_limited")
            # Authenticate only once while admission is serialized. This keeps
            # concurrent retries from repeating PIN/lockout side effects.
            signing_key_guard = self._signing_key_guard(
                record, message.get("authorization") or {}
            )
            user, auth_method, credential_guard = await self._authenticate(message, record, canonical)
            authority_guard = self.protocol._action_execution_guard(
                record, user=user, action=str(message["action"]), deadline=expires,
                revision=(message["alarm_revision"] if message.get("authority_mode") in {"owner_credential", "alarm_pin"}
                          and message["action"] in WIDGET_ARM_ACTIONS and user.get("_sos") is not True else None),
            )
            # Authentication can yield to revocation, key replacement or logout.
            for guard in (signing_key_guard, credential_guard, authority_guard):
                if reason := guard():
                    raise MobileProtocolError(reason)
            key_guard = signing_key_guard
            signing_key_guard = lambda: key_guard() or credential_guard()
            if isinstance(previous, dict):
                raise MobileProtocolError("command_id_conflict")
            health = self.safe_status()
            limit = health["hard_limit_records"]
            if message["action"] not in DIRECT_COMMAND_PRIORITY_ACTIONS:
                limit = int(limit * DIRECT_COMMAND_ROUTINE_SHARE)
            if health["total_records"] >= limit:
                await self._sync_capacity_warning(force_level="hard")
                raise MobileProtocolError("command_journal_capacity")
            device_admissions.append(now)
            status = "expired" if now >= expires else "received"
            reason = "command_expired" if status == "expired" else None
            row = {
                "command_id": command_id,
                "correlation_id": secrets.token_urlsafe(18),
                "device_id": record["device_id"],
                "profile_id": record["profile_id"],
                "payload_digest": digest,
                "receipt_token_hash": token_hash,
                "action": message["action"],
                "status": status,
                "reason": reason,
                "created_at": _iso(created),
                "received_at": _iso(now),
                "expires_at": _iso(expires),
                "outcome_at": _iso(now) if status == "expired" else None,
                "updated_at": _iso(now),
                "alarm_revision": self.protocol._revision,
                "resulting_state": None,
                "execution_instance": self._execution_instance,
                "execution_stage": "reserved",
                "command_revision": 1,
            }
            self._journal()[command_id] = row
            arguments = {
                "message": message,
                "record": record,
                "row": row,
                "user": user,
                "auth_method": auth_method,
                "authority_guard": authority_guard,
                "signing_key_guard": signing_key_guard,
            }
            reservation_ready = asyncio.Event()
            reservation_errors: list[BaseException] = []
            coroutine = self._persist_and_execute_reserved(
                arguments, reservation_ready, reservation_errors
            )
            try:
                task = self._create_execution_task(coroutine, command_id)
            except BaseException:
                coroutine.close()
                if self._journal().get(command_id) is row:
                    self._journal().pop(command_id, None)
                raise

            # Persistence and execution belong to the integration, not to the
            # HTTP requester. A client timeout after the durable reservation
            # must not strand a received command at the reserved stage.
            try:
                await asyncio.shield(reservation_ready.wait())
            except asyncio.CancelledError:
                # Do not expose an in-memory reservation before its durable
                # save has completed or rolled back.
                await asyncio.shield(reservation_ready.wait())
                raise
            if reservation_errors:
                return await asyncio.shield(task)
        if not wait_for_outcome:
            return await self._receipt(row)
        return await asyncio.shield(task)

    def _create_execution_task(
        self, coroutine, command_id: str
    ) -> asyncio.Task:
        background_task = getattr(
            self.protocol.hass, "async_create_background_task", None
        )
        create_task = getattr(self.protocol.hass, "async_create_task", None)
        task_name = f"home_alarm_mobile_command_{command_id}"
        if callable(background_task):
            try:
                task = background_task(coroutine, task_name, eager_start=True)
            except TypeError:
                task = background_task(coroutine, task_name)
        elif callable(create_task):
            try:
                task = create_task(coroutine, task_name)
            except TypeError:
                task = create_task(coroutine)
        else:
            task = asyncio.create_task(coroutine, name=task_name)
        self._execution_tasks.add(task)
        self._execution_by_command[command_id] = task
        task.add_done_callback(
            lambda completed, identifier=command_id: self._execution_finished(
                identifier, completed
            )
        )
        return task

    async def _persist_and_execute_reserved(
        self,
        arguments: dict,
        reservation_ready: asyncio.Event,
        reservation_errors: list[BaseException],
    ) -> dict:
        """Own reservation persistence and execution beyond request lifetime."""
        row = arguments["row"]
        try:
            await self._save("mobile_direct_command_reserved")
        except BaseException as error:
            if self._journal().get(str(row.get("command_id") or "")) is row:
                self._journal().pop(str(row.get("command_id") or ""), None)
            reservation_errors.append(error)
            reservation_ready.set()
            raise
        reservation_ready.set()
        self._publish_progress(row)
        if row.get("status") == "expired":
            await self._archive_terminal(row)
            return await self._receipt(row)
        return await self._execute_reserved_detached(arguments)

    async def _mark_execution_interrupted(self, row: dict) -> None:
        if row.get("status") != "received":
            return
        row.update({
            "status": "outcome_unknown",
            "reason": "execution_interrupted",
            "outcome_at": _iso(),
            "updated_at": _iso(),
            "alarm_revision": self.protocol._revision,
            "resulting_state": self._minimal_alarm_state(),
            "command_revision": int(row.get("command_revision") or 1) + 1,
        })
        try:
            await self._save("mobile_direct_command_interrupted")
            self._publish_progress(row)
            await self._archive_terminal(row)
        except BaseException:
            _LOGGER.exception("Unable to persist interrupted direct command")

    async def _execute_reserved_detached(
        self, arguments: dict
    ) -> dict:
        """Never strand an admitted command if detached execution aborts."""
        row = arguments["row"]
        try:
            return await self._execute_reserved(**arguments)
        except BaseException:
            await self._mark_execution_interrupted(row)
            raise

    def _execution_finished(self, command_id: str, task: asyncio.Task) -> None:
        self._execution_tasks.discard(task)
        if self._execution_by_command.get(command_id) is task:
            self._execution_by_command.pop(command_id, None)
        if task.cancelled():
            return
        error = task.exception()
        if error is not None:
            _LOGGER.error(
                "RUBISE detached direct-command completion failed",
                exc_info=(type(error), error, error.__traceback__),
            )

    def _minimal_alarm_state(self) -> str | None:
        value = getattr(self.protocol.alarm, "alarm_state", None)
        return str(value) if isinstance(value, str) and value else None

    async def _execute_reserved(
        self, *, message: dict, record: dict, row: dict, user: dict,
        auth_method: str, authority_guard, signing_key_guard,
    ) -> dict:
        """Complete one authenticated reservation independently of its HTTP request."""
        command_id = str(message["command_id"])
        row["execution_stage"] = "validating_authority"
        claimed = None
        if message.get("origin") == "notification":
            registry = secure_action_registry(self.protocol.hass)
            action_id = str(message.get("notification_action_id") or "")
            grant = registry.inspect(action_id)
            if grant is None:
                result_reason = "notification_action_unavailable"
            else:
                result_reason, claimed = await registry.claim(
                    action_id,
                    source_dimension=str(record.get("device_id") or ""),
                    validator=lambda candidate: self._notification_validator(
                        message, record, candidate
                    ),
                )
                if result_reason == "accepted" and claimed is not None:
                    result_reason = None
                else:
                    result_reason = result_reason or "notification_action_rejected"
        else:
            result_reason = None

        def execution_guard():
            if reason := authority_guard():
                return reason
            if reason := signing_key_guard():
                return reason
            if message.get("origin") == "notification":
                if claimed is None or not registry.is_current(claimed):
                    return "notification_action_unavailable"
                if self.protocol.hass.data.get("home_alarm", {}).get("secure_notification_actions") is not registry:
                    return "notification_action_unavailable"
                return self._notification_validator(message, record, claimed)
            return None

        action = str(message["action"])
        permission = "disarm" if action in {"disarm", "silence_siren", "false_alarm"} else "arm"
        # The alarm executor is the authority for state validity. Building a
        # full mobile snapshot here is both redundant and unsafe during an
        # arming transition: optional projection code must never prevent an
        # authenticated Disarm from reaching the serialized state machine.
        current = self._minimal_alarm_state()
        desired = (STATE_DISARMED if action == "disarm" else
                   action.replace("arm_", "armed_", 1) if action in WIDGET_ARM_ACTIONS else None)
        if result_reason is None:
            result_reason = execution_guard()
        if result_reason is None and (not user or not user_can(user, permission)):
            result_reason = "permission_denied"
        cancelled = False
        wall_pin = (
            action == "disarm"
            and (message.get("authorization") or {}).get("method") == "encrypted_pin"
            and message.get("origin") != "notification"
            and self.protocol.is_approved_wall_panel(record)
        )
        panel_marker = self.protocol.alarm.panel_incident_marker() if wall_pin else None
        if result_reason is not None:
            outcome = "rejected"
        elif current == desired and user.get("_sos") is not True:
            outcome = "already_in_state"
        else:
            try:
                row["execution_stage"] = "waiting_for_alarm_serializer"
                wait_started = asyncio.get_running_loop().time()

                async def execution_started():
                    if _utcnow() >= _instant(
                        row.get("expires_at"), "invalid_expires_at"
                    ):
                        raise _CommandExpiredBeforeExecution
                    if reason := execution_guard():
                        raise MobileProtocolError(reason)
                    row.update({
                        "execution_stage": "alarm_mutation_started",
                        "execution_started_at": _iso(),
                        "updated_at": _iso(),
                        "command_revision": int(row.get("command_revision") or 1) + 1,
                    })
                    await self._save("mobile_direct_command_execution_started")
                    self._publish_progress(row, status="executing")

                remaining = max(
                    0.0,
                    (
                        _instant(row.get("expires_at"), "invalid_expires_at")
                        - _utcnow()
                    ).total_seconds(),
                )
                accepted = await self.protocol.alarm.async_execute_authenticated_action(
                    action, user, auth_method,
                    source_context={
                        "source": (
                            "rubise_mobile_notification_direct"
                            if message.get("origin") == "notification"
                            else "rubise_mobile_direct"
                        ),
                        "managed_device_id": record["device_id"],
                        "control_surface_id": record["profile_id"],
                        "request_id": command_id,
                        "notification_action_id": message.get(
                            "notification_action_id"
                        ),
                        "notification_delivery_id": message.get(
                            "notification_delivery_id"
                        ),
                    },
                    execution_guard=execution_guard,
                    transition_lock_timeout=remaining,
                    execution_started_callback=execution_started,
                )
                waited = asyncio.get_running_loop().time() - wait_started
                if waited >= DIRECT_COMMAND_LOCK_WAIT_DIAGNOSTIC_SECONDS:
                    _LOGGER.warning(
                        "RUBISE direct command waited %.3fs for alarm serializer command_id=%s",
                        waited,
                        command_id,
                    )
                row["execution_stage"] = "alarm_call_returned"
                result_reason = None if accepted else execution_guard() or "action_rejected"
                outcome = (
                    "completed"
                    if accepted
                    else "expired"
                    if result_reason == "command_expired"
                    else "rejected"
                )
            except _CommandExpiredBeforeExecution:
                outcome = "expired"
                result_reason = "command_expired"
                row["execution_stage"] = "expired_before_execution"
            except asyncio.TimeoutError:
                outcome = "expired"
                result_reason = "command_expired"
                row["execution_stage"] = "expired_waiting_for_alarm_serializer"
            except MobileProtocolError as error:
                outcome = "rejected"
                result_reason = str(error)
                row["execution_stage"] = "authority_rejected_at_execution"
            except asyncio.CancelledError:
                cancelled = True
                outcome = "outcome_unknown"
                result_reason = "execution_interrupted"
                row["execution_stage"] = "alarm_call_cancelled"
            except Exception:
                outcome = "outcome_unknown"
                result_reason = "execution_interrupted"
                row["execution_stage"] = "alarm_call_failed"

        if wall_pin and outcome in {"completed", "already_in_state"}:
            await self.protocol.alarm.async_end_incident_from_panel_pin(
                panel_kind="shared_wall_panel",
                panel_device_id=record["device_id"],
                user=user,
                auth_method=auth_method,
                marker=panel_marker,
                execution_guard=execution_guard,
            )
        try:
            resulting_state = self.protocol._snapshot(record).get("state")
        except Exception:
            resulting_state = self._minimal_alarm_state()
        result_notice = self._notification_result_notice(
            message, record, claimed, outcome, result_reason, user,
        )
        if result_notice is not None:
            row["result_notice"] = True
        row.update({
            "status": outcome,
            "reason": result_reason,
            "outcome_at": _iso(),
            "updated_at": _iso(),
            "alarm_revision": self.protocol._revision,
            "resulting_state": resulting_state,
            "execution_stage": "outcome_persisting",
            "command_revision": int(row.get("command_revision") or 1) + 1,
        })
        # Persist the externally visible terminal stage with the outcome so a
        # restart cannot regress a completed receipt to an internal save step.
        row["execution_stage"] = "terminal"
        await self._save("mobile_direct_command_outcome")
        self._publish_progress(row)
        await self._archive_terminal(row)
        if (
            claimed is not None
            and message.get("origin") == "notification"
            and outcome == "rejected"
        ):
            try:
                registry.release(claimed)
            except Exception:
                _LOGGER.debug("home_alarm: failed to release secure notification grant", exc_info=True)
        if result_notice is not None:
            try:
                self.protocol.hass.data["home_alarm"]["notification_manager"].send_direct_action_result(
                    claimed, result_notice,
                )
            except Exception:
                _LOGGER.debug("home_alarm: direct action result notice failed", exc_info=True)
        if cancelled:
            raise asyncio.CancelledError
        return await self._receipt(row)

    def _notification_result_notice(self, message, record, grant, outcome, reason, user) -> dict | None:
        """The visible result to send, for an app that can fold it into the alert.

        Older apps do not ask, so they keep only their own quiet update.
        """
        if (
            message.get("origin") != "notification"
            or message.get("action_result_notice") is not True
            or grant is None
            or grant.target_id != self.protocol._mobile_notification_target(record)
        ):
            return None
        manager = self.protocol.hass.data.get("home_alarm", {}).get("notification_manager")
        prepare = getattr(manager, "direct_action_result_notice", None)
        if prepare is None:
            return None
        person = user if isinstance(user, dict) else {}
        try:
            return prepare(
                grant,
                outcome=outcome,
                reason=reason,
                delivery_id=message.get("notification_delivery_id"),
                actor=str(person.get("name") or person.get("id") or "") or None,
                # An SOS or duress credential must stay quiet and generic.
                duress=person.get("_sos") is True,
            )
        except Exception:
            _LOGGER.debug("home_alarm: direct action result check failed", exc_info=True)
            return None

    async def receipt(self, message: dict) -> dict:
        await self.async_initialize()
        record = self._record(message)
        command_id = _text(message.get("command_id"), "invalid_command_id", 128)
        token = _text(message.get("receipt_token"), "invalid_receipt_token", 160)
        created_at = message.get("created_at")
        if created_at is not None:
            _instant(created_at, "invalid_created_at")
        row = await self._find_row(command_id, created_at=created_at)
        digest = hashlib.sha256(token.encode()).hexdigest()
        if row is None and any(
            partition.endswith(f":{self._shard_number(command_id):02d}")
            for partition in self._quarantined()
        ):
            raise MobileProtocolError("command_persistence_unavailable")
        if not isinstance(row, dict) or row.get("device_id") != record.get("device_id") or not secrets.compare_digest(str(row.get("receipt_token_hash") or ""), digest):
            raise MobileProtocolError("command_receipt_unavailable")
        return await self._receipt(row)


def service_for(protocol) -> ReliableCommandService:
    service = getattr(protocol, "_reliable_command_service", None)
    if service is None:
        service = protocol._reliable_command_service = ReliableCommandService(protocol)
    return service
