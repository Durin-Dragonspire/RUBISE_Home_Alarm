from __future__ import annotations

import asyncio
import base64
import copy
import hashlib
import io
import json
import logging
import re
import uuid
import zipfile
from contextlib import asynccontextmanager
from datetime import datetime, timedelta, timezone
from typing import Any

from .durable_store import DurableStore as Store
from .recovery_catalog import RecoveryCatalogStore

from .backup_restore import (
    BACKUP_FORMAT,
    BACKUP_VERSION,
    SECTION_IDS,
    apply_restore,
    checksum_backup,
    compare_backup,
    export_section,
    is_record_id,
    validate_backup,
    _rf_numbering_error,
)
from .const import DOMAIN
from .legacy_brand import migrate_legacy_brand
from .storage_compat import restore_mapping_in_place
from .storage_transaction import storage_config_transaction, create_config_transaction_task
from .storage_layout import configuration_snapshot, merge_history_runtime_delta
from .rf_storage import configuration_rf, operator_policy


_LOGGER = logging.getLogger(__name__)

PORTABLE_FORMAT = "rubise_system_backup"
# Archives made before the RUBISE rebrand (.spikebackup) still restore.
LEGACY_PORTABLE_FORMAT = "spike_system_backup"
PORTABLE_VERSION = 1
PORTABLE_EXTENSION = ".rubisebackup"
MAX_ARCHIVE_BYTES = 10 * 1024 * 1024
MAX_UNCOMPRESSED_BYTES = 40 * 1024 * 1024
MAX_ARCHIVE_ENTRIES = len(SECTION_IDS) + 1
MAX_ENTRY_BYTES = 8 * 1024 * 1024
MAX_COMPRESSION_RATIO = 200
PLAN_TTL = timedelta(minutes=15)
MAX_PENDING_PLANS = 32
MAX_PENDING_HISTORY_CLEANUP = 2048
MAX_STORED_SNAPSHOT_RECORDS = 128
RECOVERY_JOURNAL_STATUSES = frozenset({
    "preparing",
    "applying",
    "verifying",
    "completed",
    "recovery_required",
    "rolled_back_on_startup",
    "rolled_back",
    "rollback_failed",
})
UNRESOLVED_RECOVERY_STATUSES = frozenset({
    "preparing", "applying", "verifying", "recovery_required", "rollback_failed",
})
SNAPSHOT_STORE_VERSION = 1
SNAPSHOT_STORE_KEY = "home_alarm.system_recovery"
MAX_SNAPSHOTS = 5
PORTABLE_SECTION_IDS = tuple(SECTION_IDS)
# Restoring these can change who may disarm or whether SOS reaches anyone, so it
# needs the alarm admin PIN, as changing the same settings in the panel does:
# users and roles, SOS / Duress, the voice-assistant disarm policy (system),
# alert rules and recipients, recipe approvals, and the RF Bridge switches.
ADMIN_PIN_SECTIONS = frozenset({
    "users", "sos_duress", "system", "notifications", "escalation", "recipes", "rf_bridge",
})
DEFAULT_PORTABLE_SECTION_IDS = tuple(
    section for section in SECTION_IDS if section != "audit_log"
)
from .backup_coverage import coverage_payload
MAX_BACKUP_NAME_LENGTH = 120
MAX_BACKUP_NOTE_LENGTH = 500

_PROTECTED_KEYS = {
    "pin", "pin_hash", "password", "password_hash", "token", "access_token",
    "refresh_token", "secret", "api_key", "private_key", "encryption_key",
    "webhook_id", "webhook_url", "uid", "uid_hash", "finger_id",
    "fingerprint_id", "fingerprint_template", "credential_hash", "hmac",
    "composite_hash", "ha_tag_uuid_hash", "ndef_fingerprint",
    "action_signature", "request_signature", "signed_action", "enrollment_token",
    "raw_credential", "raw_pin",
}
_PROTECTED_FRAGMENT = re.compile(
    r"(?:password|secret|token|api[_-]?key|private[_-]?key|encryption[_-]?key|"
    r"webhook|pin[_-]?hash|credential[_-]?(?:hash|value)|uid[_-]?hash|fingerprint[_-]?template)",
    re.IGNORECASE,
)


class BackupArchiveError(ValueError):
    """Safe machine-readable portable backup failure."""

    def __init__(self, code: str, message: str):
        super().__init__(message)
        self.code = code
        self.message = message


def _permanent_admins(data: dict) -> list[dict]:
    """Enabled administrators without a temporary access window."""
    return [
        user for user in data.get("users", [])
        if isinstance(user, dict)
        and user.get("enabled", True)
        and str(user.get("role")) == "admin"
        and not (isinstance(user.get("temporary_access"), dict)
                 and user["temporary_access"].get("enabled"))
    ]


def _now() -> datetime:
    return datetime.now(timezone.utc)


def _now_iso() -> str:
    return _now().isoformat(timespec="seconds")


def keep_live_mobile_revocations(target: dict, live: dict) -> None:
    """Keep phone revocations made after a recovery snapshot was taken.

    Rolling configuration back must not hand authority back to a phone an
    administrator has since revoked or removed. A revoked phone keeps its live
    revoked record; a phone that no longer exists returns only as revoked.
    """
    snap_root = target.get("mobile_app")
    live_root = live.get("mobile_app")
    if not isinstance(snap_root, dict) or not isinstance(snap_root.get("devices"), dict):
        return
    live_root = live_root if isinstance(live_root, dict) else {}
    live_devices = live_root.get("devices") if isinstance(live_root.get("devices"), dict) else {}
    live_tombstones = (
        live_root.get("tombstones") if isinstance(live_root.get("tombstones"), dict) else {}
    )
    tombstones = snap_root.get("tombstones")
    if not isinstance(tombstones, dict):
        tombstones = snap_root["tombstones"] = {}
    now = _now_iso()
    for device_id, record in list(snap_root["devices"].items()):
        if not isinstance(record, dict):
            continue
        current = live_devices.get(device_id)
        if isinstance(current, dict):
            if current.get("status") == "revoked" or device_id in live_tombstones:
                snap_root["devices"][device_id] = copy.deepcopy(current)
                snap_root["devices"][device_id]["status"] = "revoked"
                tombstones[device_id] = copy.deepcopy(
                    live_tombstones.get(device_id)
                    or {"revoked_at": now, "profile_id": current.get("profile_id")}
                )
            continue
        if record.get("status") == "revoked":
            continue
        # Removed since the snapshot: return it revoked, without its keys.
        revoked = {
            key: value for key, value in record.items()
            if not key.endswith("_key") and not key.endswith("_hash")
        }
        revoked.update(status="revoked", updated_at=now,
                       security_epoch=int(record.get("security_epoch", 0) or 0) + 1)
        snap_root["devices"][device_id] = revoked
        tombstones[device_id] = {"revoked_at": now, "profile_id": record.get("profile_id")}


def _keep_live_alarm_runtime(target: dict, live: dict) -> None:
    """Restore configuration without replaying an alarm or SOS from a snapshot."""
    for key in ("state", "last_armed", "alarm_transition", "entry_transition",
                "trigger_runtime", "security_runtime"):
        if key in live:
            target[key] = copy.deepcopy(live[key])
        else:
            target.pop(key, None)

    for path in (("security", "sos", "active_incident_id"),
                 ("security", "sos", "runtime"), ("escalation", "runtime"),
                 ("notifications", "runtime", "device_escalations")):
        target_parent, live_parent = target, live
        for key in path[:-1]:
            live_parent = live_parent.get(key, {}) if isinstance(live_parent, dict) else {}
            target_child = target_parent.get(key)
            if not isinstance(target_child, dict) and not live_parent:
                break
            target_parent[key] = child = dict(target_child) if isinstance(target_child, dict) else {}
            target_parent = child
        else:
            key = path[-1]
            if isinstance(live_parent, dict) and key in live_parent:
                target_parent[key] = copy.deepcopy(live_parent[key])
            else:
                target_parent.pop(key, None)


def _canonical(value: Any) -> bytes:
    return json.dumps(
        value, sort_keys=True, separators=(",", ":"), ensure_ascii=False, default=str
    ).encode("utf-8")


def _clean_manifest_text(value: Any, limit: int) -> str:
    text = re.sub(r"[\x00-\x1f\x7f]+", " ", str(value or ""))
    return re.sub(r"\s+", " ", text).strip()[:limit]


def _sha256(value: bytes) -> str:
    return hashlib.sha256(value).hexdigest()


def configuration_revision(data: dict) -> str:
    # Preview protects configuration/security decisions, not observation age.
    # Apply builds from current memory, preserving observations in unselected
    # sections. Keep manual RF policy even though its compatibility view lives
    # beside the learned model in older layouts.
    rf = data.get("rf_bridge", {})
    configuration = configuration_snapshot({**data, "rf_bridge": configuration_rf(rf)})
    lock = configuration.get("config_lock")
    if isinstance(lock, dict):
        # Authorizing this very restore updates these durable counters/stamps.
        # They remain in the live/restore data; only policy belongs in the plan.
        for key in ("failed_attempts", "lockout_until", "last_authorized_at", "last_authorized_action"):
            lock.pop(key, None)
    # The panel write wrapper stages its receipt, sync stamp, and audit entry
    # for this very restore before the handler runs; they are bookkeeping, not
    # configuration, and must not invalidate the plan.
    for key in ("_panel_write_receipts", "_panel_sync", "_history_projection_outbox"):
        configuration.pop(key, None)
    audit = configuration.get("audit_log")
    if isinstance(audit, dict):
        audit.pop("entries", None)
    policies = {sensor_id: operator_policy(sensor)
                for sensor_id, sensor in rf.get("paired_sensors", {}).items()}
    return _sha256(_canonical({"configuration": configuration, "rf_operator_policy": policies}))


def decode_archive_base64(value: Any) -> bytes:
    if not isinstance(value, str) or not value.strip():
        raise BackupArchiveError("archive_required", "A backup archive is required.")
    try:
        raw = base64.b64decode(value, validate=True)
    except Exception as err:
        raise BackupArchiveError("invalid_archive_encoding", "Backup archive encoding is invalid.") from err
    if len(raw) > MAX_ARCHIVE_BYTES:
        raise BackupArchiveError("archive_too_large", "Backup archive exceeds the 10 MB limit.")
    return raw


def _is_protected(key: str, parent: str, value: Any) -> bool:
    """Whether a field holds authentication material that backups leave out."""
    return not is_record_id(parent, value) and bool(
        key in _PROTECTED_KEYS or _PROTECTED_FRAGMENT.search(key)
    )


def _portable_credential_metadata(value: Any, key: str = "") -> Any:
    """Remove portable authentication material while retaining relink metadata."""
    if isinstance(value, list):
        if key in {"rfid_tags", "fingerprints", "credential_aliases", "aliases"}:
            return [
                {
                    "id": str(item.get("id") or item.get("label") or f"credential_{index + 1}"),
                    "label": str(item.get("label") or item.get("name") or "Credential"),
                    "credential_type": str(item.get("credential_type") or item.get("type") or key),
                    "enabled": False,
                    "requires_relink": True,
                }
                for index, item in enumerate(value)
                if isinstance(item, dict)
            ]
        return [_portable_credential_metadata(item) for item in value]
    if not isinstance(value, dict):
        return value
    result = {}
    for child_key, child in value.items():
        child_key_str = str(child_key)
        lowered = child_key_str.lower()
        if _is_protected(lowered, key, child):
            continue
        result[child_key_str] = _portable_credential_metadata(child, lowered)
    return result


_PORTABLE_RUNTIME_KEYS = {
    "runtime",
    "active_enrollment",
    "credential_enrollment",
    "pending_action",
    "pending_actions",
    "consumed_actions",
    "active_pairing",
    "pairing_runtime",
    "current_incident",
    "active_incident_id",
    "recent_incidents",
    "recent_alerts",
    "notification_history",
    "delivery_history",
    "receipt_diagnostics",
    "pending_receipts",
    "activity_history",
    "location_history",
    "tracker_history",
}


def _strip_portable_runtime(value: Any) -> Any:
    """Remove transient state that must never move between installations."""
    if isinstance(value, list):
        return [_strip_portable_runtime(item) for item in value]
    if not isinstance(value, dict):
        return value
    return {
        str(key): _strip_portable_runtime(child)
        for key, child in value.items()
        if str(key).lower() not in _PORTABLE_RUNTIME_KEYS
    }


def portable_section(
    data: dict,
    section: str,
    options: dict | None = None,
) -> Any:
    requested = options if isinstance(options, dict) else {}
    safe_options = {
        "include_hashed_credentials": False,
        "include_history": requested.get("include_history", False),
        "include_sos_incidents": requested.get("include_sos_incidents", False),
        "include_rf_evidence": requested.get("include_rf_evidence", False),
        "include_audit_log": False,
    }
    exported = export_section(data, section, safe_options)
    scrubbed = _portable_credential_metadata(exported, section)
    incidents = scrubbed.pop("recent_incidents", None) if section == "sos_duress" else None
    portable = _strip_portable_runtime(scrubbed)
    if incidents is not None and safe_options["include_sos_incidents"]:
        portable["recent_incidents"] = _strip_portable_runtime(incidents)
    return portable


def _select_sections(sections, available) -> list[str]:
    if sections is None:
        return list(available)
    if not isinstance(sections, (list, tuple)):
        raise BackupArchiveError("backup_sections_must_be_list", "Backup sections must be a list.")
    if not sections:
        raise BackupArchiveError("sections_required", "Select at least one backup section.")
    if any(not isinstance(section, str) or section not in available for section in sections):
        raise BackupArchiveError("invalid_backup_sections", "Selected sections are not available in this backup.")
    return list(dict.fromkeys(sections))


def build_portable_archive(
    data: dict,
    sections: list[str] | tuple[str, ...] | None = None,
    metadata: dict | None = None,
    options: dict | None = None,
) -> tuple[bytes, dict]:
    metadata = metadata if isinstance(metadata, dict) else {}
    chosen = _select_sections(sections, PORTABLE_SECTION_IDS if sections is not None else DEFAULT_PORTABLE_SECTION_IDS)
    manifest_sections = []
    payloads: dict[str, bytes] = {}
    for section in chosen:
        payload = _canonical(portable_section(data, section, options))
        if len(payload) > MAX_ENTRY_BYTES:
            raise BackupArchiveError("archive_entry_too_large", "A backup section exceeds its size limit.")
        path = f"sections/{section}.json"
        payloads[path] = payload
        manifest_sections.append({
            "id": section,
            "path": path,
            "schema_version": 1,
            "size": len(payload),
            "sha256": _sha256(payload),
        })
    manifest = {
        "format": PORTABLE_FORMAT,
        "version": PORTABLE_VERSION,
        "backup_id": uuid.uuid4().hex,
        "created_at": _now_iso(),
        "created_by": "RUBISE Home Alarm",
        "home_assistant_version": metadata.get("home_assistant_version"),
        "integration_version": metadata.get("integration_version"),
        "name": _clean_manifest_text(
            metadata.get("name") or "RUBISE Home Alarm configuration",
            MAX_BACKUP_NAME_LENGTH,
        ),
        "note": _clean_manifest_text(metadata.get("note"), MAX_BACKUP_NOTE_LENGTH),
        "portable_credentials": "metadata_only_relink_required",
        "content_options": {
            "history": bool((options or {}).get("include_history", False)),
            "sos_incidents": bool((options or {}).get("include_sos_incidents", False)),
            "rf_evidence": bool((options or {}).get("include_rf_evidence", False)),
            "audit_log": "audit_log" in chosen,
        },
        "sections": manifest_sections,
    }
    payloads = {"manifest.json": _canonical(manifest), **payloads}
    if sum(len(payload) for payload in payloads.values()) > MAX_UNCOMPRESSED_BYTES:
        raise BackupArchiveError("archive_uncompressed_too_large", "Expanded backup exceeds its size limit.")

    def pack(stored_paths=()):
        output = io.BytesIO()
        with zipfile.ZipFile(output, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=6) as archive:
            for path, payload in payloads.items():
                archive.writestr(path, payload, compress_type=(
                    zipfile.ZIP_STORED if path in stored_paths else zipfile.ZIP_DEFLATED))
            too_compressed = {
                info.filename for info in archive.infolist()
                if info.compress_size and info.file_size / info.compress_size > MAX_COMPRESSION_RATIO
            }
        return output.getvalue(), too_compressed

    raw, too_compressed = pack()
    if too_compressed:
        # Repetitive legitimate history must not produce a backup rejected by
        # our ZIP-bomb guard. Keep that guard and store only these entries raw.
        raw, _ = pack(too_compressed)
    if len(raw) > MAX_ARCHIVE_BYTES:
        raise BackupArchiveError("archive_too_large", "Backup archive exceeds the 10 MB limit.")
    return raw, manifest


def _safe_archive_name(name: str) -> bool:
    if not name or "\\" in name or name.startswith(("/", "\\")):
        return False
    parts = name.split("/")
    return all(part not in {"", ".", ".."} for part in parts)


def inspect_portable_archive(raw: bytes) -> dict:
    if not isinstance(raw, bytes) or len(raw) > MAX_ARCHIVE_BYTES:
        raise BackupArchiveError("archive_too_large", "Backup archive exceeds the 10 MB limit.")
    try:
        archive = zipfile.ZipFile(io.BytesIO(raw), "r")
    except (zipfile.BadZipFile, OSError) as err:
        raise BackupArchiveError("invalid_archive", "Backup is not a valid .rubisebackup archive.") from err
    with archive:
        infos = archive.infolist()
        names = [info.filename for info in infos]
        if len(infos) > MAX_ARCHIVE_ENTRIES or len(names) != len(set(names)):
            raise BackupArchiveError("unsafe_archive_entries", "Backup archive has invalid or duplicate entries.")
        total = 0
        for info in infos:
            if not _safe_archive_name(info.filename) or info.flag_bits & 0x1:
                raise BackupArchiveError("unsafe_archive_entry", "Backup archive contains an unsafe entry.")
            mode = (info.external_attr >> 16) & 0o170000
            if mode == 0o120000:
                raise BackupArchiveError("unsafe_archive_entry", "Backup archive contains a symbolic link.")
            if mode not in {0, 0o100000}:
                raise BackupArchiveError("unsafe_archive_entry", "Backup archive contains an unsupported file type.")
            if info.filename.lower().endswith((".exe", ".dll", ".bat", ".cmd", ".ps1", ".sh")):
                raise BackupArchiveError("unsafe_archive_entry", "Backup archive contains an executable file.")
            if info.file_size > MAX_ENTRY_BYTES:
                raise BackupArchiveError("archive_entry_too_large", "A backup section exceeds its size limit.")
            total += info.file_size
            if info.file_size and info.compress_size and info.file_size / info.compress_size > MAX_COMPRESSION_RATIO:
                raise BackupArchiveError("unsafe_compression_ratio", "Backup archive compression ratio is unsafe.")
        if total > MAX_UNCOMPRESSED_BYTES:
            raise BackupArchiveError("archive_uncompressed_too_large", "Expanded backup exceeds its size limit.")
        if "manifest.json" not in names:
            raise BackupArchiveError("manifest_missing", "Backup manifest is missing.")
        try:
            manifest = json.loads(archive.read("manifest.json"))
        except Exception as err:
            raise BackupArchiveError("manifest_invalid", "Backup manifest is invalid.") from err
        if not isinstance(manifest, dict):
            raise BackupArchiveError("manifest_invalid", "Backup manifest is invalid.")
        if (manifest.get("format") not in {PORTABLE_FORMAT, LEGACY_PORTABLE_FORMAT}
                or type(manifest.get("version")) is not int or manifest["version"] != PORTABLE_VERSION):
            raise BackupArchiveError("unsupported_backup", "This backup format or version is not supported.")
        if manifest.get("portable_credentials") != "metadata_only_relink_required":
            raise BackupArchiveError(
                "unsafe_credential_format",
                "Backup credential policy is missing or unsupported.",
            )
        backup_id = str(manifest.get("backup_id") or "")
        if not re.fullmatch(r"[a-f0-9]{32}", backup_id):
            raise BackupArchiveError("manifest_invalid", "Backup identifier is invalid.")
        try:
            created_at = datetime.fromisoformat(str(manifest.get("created_at") or ""))
        except (TypeError, ValueError) as err:
            raise BackupArchiveError("manifest_invalid", "Backup creation time is invalid.") from err
        if created_at.tzinfo is None:
            raise BackupArchiveError("manifest_invalid", "Backup creation time must include a timezone.")
        declared = manifest.get("sections")
        if not isinstance(declared, list) or not declared:
            raise BackupArchiveError("sections_missing", "Backup section manifest is invalid.")
        expected_names = {"manifest.json"}
        sections = {}
        declared_ids = set()
        for item in declared:
            if not isinstance(item, dict):
                raise BackupArchiveError("section_manifest_invalid", "Backup section manifest is invalid.")
            section = str(item.get("id") or "")
            path = str(item.get("path") or "")
            if section not in PORTABLE_SECTION_IDS or path != f"sections/{section}.json":
                raise BackupArchiveError("unknown_section", "Backup contains an unknown section.")
            if section in declared_ids:
                raise BackupArchiveError("duplicate_section", "Backup contains duplicate sections.")
            declared_ids.add(section)
            if type(item.get("schema_version")) is not int or item["schema_version"] != 1:
                raise BackupArchiveError(
                    "unsupported_section_version",
                    f"Backup section {section} uses an unsupported schema version.",
                )
            expected_names.add(path)
            if path not in names:
                raise BackupArchiveError("section_missing", f"Backup section {section} is missing.")
            try:
                payload = archive.read(path)
            except (zipfile.BadZipFile, RuntimeError, NotImplementedError, OSError, EOFError) as err:
                raise BackupArchiveError("section_invalid", f"Backup section {section} could not be read.") from err
            if (type(item.get("size")) is not int or len(payload) != item["size"]
                    or _sha256(payload) != item.get("sha256")):
                raise BackupArchiveError("checksum_mismatch", f"Backup section {section} failed checksum verification.")
            try:
                sections[section] = json.loads(payload)
            except Exception as err:
                raise BackupArchiveError("section_invalid", f"Backup section {section} is invalid.") from err
        if set(names) != expected_names:
            raise BackupArchiveError("unexpected_archive_entry", "Backup contains unexpected files.")
    legacy = {
        "format": BACKUP_FORMAT,
        "version": BACKUP_VERSION,
        "created_at": manifest.get("created_at"),
        "created_by": manifest.get("created_by"),
        "integration_version": manifest.get("integration_version"),
        "home_assistant_version": manifest.get("home_assistant_version"),
        "backup_id": manifest.get("backup_id"),
        "sections": (
            migrate_legacy_brand(sections)[0]
            if manifest.get("format") == LEGACY_PORTABLE_FORMAT
            else sections
        ),
    }
    legacy["checksum"] = checksum_backup(legacy)
    try:
        validation = validate_backup(legacy)
    except (TypeError, ValueError, AttributeError) as err:
        raise BackupArchiveError("section_invalid", "Backup section structure is invalid.") from err
    if not validation["ok"]:
        error = validation["errors"][0]
        raise BackupArchiveError(error["code"], error["message"])
    return {"manifest": manifest, "backup": legacy, "archive_checksum": _sha256(raw)}


_STABLE_ID_KEYS = (
    "id", "user_id", "device_id", "credential_id", "reader_id", "profile_id",
    "rule_id", "service", "entity_id",
)


def _stable_object_key(value: Any) -> tuple[str, str] | None:
    if not isinstance(value, dict):
        return None
    for key in _STABLE_ID_KEYS:
        candidate = value.get(key)
        if candidate not in (None, ""):
            return key, str(candidate)
    return None


def _snapshot_payload(snapshot: dict) -> dict:
    """Return a recovery snapshot's stored data with current identifiers.

    Snapshots taken before the RUBISE rebrand hold SPIKE identifiers. Storage
    renames saved identifiers when it loads, but a restored snapshot goes to
    the running integration directly, so it is renamed here. The result shares
    no containers with the stored snapshot, whose integrity hash stays valid.
    """
    payload, _renamed = migrate_legacy_brand(snapshot["payload"])
    return payload


def _merge_sensitive(current: Any, restored: Any, parent: str = "") -> Any:
    """Keep same-install registration material that portable backups omit."""
    if isinstance(current, dict) and isinstance(restored, dict):
        merged = copy.deepcopy(restored)
        for key, value in current.items():
            lowered = str(key).lower()
            if _is_protected(lowered, parent, value):
                merged[key] = copy.deepcopy(value)
            elif key in merged:
                merged[key] = _merge_sensitive(value, merged[key], lowered)
        return merged
    if isinstance(current, list) and isinstance(restored, list):
        current_by_id = {
            stable: item
            for item in current
            if (stable := _stable_object_key(item)) is not None
        }
        merged = []
        for item in restored:
            stable = _stable_object_key(item)
            previous = current_by_id.get(stable) if stable is not None else None
            merged.append(
                _merge_sensitive(previous, item)
                if isinstance(previous, dict) and isinstance(item, dict)
                else copy.deepcopy(item)
            )
        return merged
    return restored


class SystemBackupManager:
    """Portable backup and same-install recovery transaction coordinator."""

    def __init__(self, hass, storage):
        self.hass = hass
        self.storage = storage
        self._store = Store(
            hass, SNAPSHOT_STORE_VERSION, SNAPSHOT_STORE_KEY, private=True,
            atomic_writes=True, serialize_in_event_loop=False
        )
        self._recovery_archive_enabled = callable(getattr(getattr(hass, "config", None), "path", None))
        if self._recovery_archive_enabled:
            self._store = RecoveryCatalogStore(self._store, [
                Store(hass, 1, f"home_alarm_history/system_recovery_payloads.{slot}", private=True,
                      atomic_writes=True, serialize_in_event_loop=False)
                for slot in (0, 1)
            ])
        self._state = {
            "version": SNAPSHOT_STORE_VERSION,
            "snapshots": [],
            "journal": None,
            "pending_history_cleanup": [],
        }
        self._plans: dict[str, dict] = {}
        self._state_lock = asyncio.Lock()

    def _state_write_lock(self) -> asyncio.Lock:
        lock = getattr(self, "_state_lock", None)
        if lock is None:
            lock = self._state_lock = asyncio.Lock()
        return lock

    def _persistable_state(self):
        return (RecoveryCatalogStore.capture(self._state) if getattr(self, "_recovery_archive_enabled", False)
                else copy.deepcopy(self._state))
    async def _persist_state(self) -> None:
        """Serialize an immutable recovery-state snapshot to disk."""
        async with self._state_write_lock():
            await self._store.async_save(self._persistable_state())


    async def async_setup(self) -> None:
        loaded = await self._store.async_load()
        if loaded is not None:
            if not isinstance(loaded, dict):
                raise RuntimeError("system_recovery_store_invalid")
            if loaded.get("version", SNAPSHOT_STORE_VERSION) != SNAPSHOT_STORE_VERSION:
                raise RuntimeError("unsupported_system_recovery_store_version")
            self._state.update(loaded)
        self._normalize_state()
        journal = self._state.get("journal")
        journal_status = journal.get("status") if isinstance(journal, dict) else None
        retryable_private_recovery = (
            journal_status == "recovery_required"
            and journal.get("failure") == "profile_auth_recovery_failed"
        )
        if journal_status == "recovery_required" and not retryable_private_recovery:
            raise RuntimeError("system_restore_recovery_required")
        # A rollback that failed while running is retried here from its saved
        # snapshot. Only a missing or damaged snapshot keeps startup blocked.
        if journal_status in {"preparing", "applying", "verifying", "rollback_failed"} or retryable_private_recovery:
            snapshot = self._snapshot_by_id(journal.get("snapshot_id"))
            if not snapshot or not isinstance(snapshot.get("payload"), dict):
                journal.update({
                    "status": "recovery_required",
                    "completed_at": _now_iso(),
                    "failure": "recovery_snapshot_missing",
                })
                await self._persist_state()
                raise RuntimeError("system_restore_recovery_required")
            if snapshot and isinstance(snapshot.get("payload"), dict):
                interrupted_generation = str(
                    getattr(self.storage, "_history_generation", "") or ""
                )
                try:
                    await asyncio.to_thread(self._validate_snapshot_integrity, snapshot)
                except BackupArchiveError as err:
                    journal.update({
                        "status": "recovery_required",
                        "completed_at": _now_iso(),
                        "failure": err.code,
                    })
                    await self._persist_state()
                    raise RuntimeError("system_restore_recovery_required") from err
                async with storage_config_transaction(self.storage), self._rf_restore_scope():
                    self._stage_restore_data(
                        _snapshot_payload(snapshot),
                        preserve_alarm_runtime=journal.get("preserve_alarm_runtime") is True,
                    )
                    rf_runtime = getattr(self.storage, "_rf_runtime", None)
                    if rf_runtime is not None:
                        rf_runtime.restore_requested = True
                    await self._restore_private_recovery_at_startup(
                        snapshot, journal
                    )
                    await self.storage._save_system_restore_state(
                        new_history_generation=True
                    )
                journal.update({"status": "rolled_back_on_startup", "completed_at": _now_iso()})
                await self._persist_state()
                await self._cleanup_history_generations(
                    journal.get("previous_history_generation"),
                    interrupted_generation,
                )
        await self._cleanup_history_generations()

    async def async_unload(self) -> None:
        self._plans.clear()

    async def _cleanup_history_generations(self, *generations: Any) -> None:
        remove = getattr(
            self.storage, "remove_superseded_history_generation", None
        )
        pending = self._state.setdefault("pending_history_cleanup", [])
        if not isinstance(pending, list):
            pending = self._state["pending_history_cleanup"] = []
        active = str(getattr(self.storage, "_history_generation", "") or "")
        additions = [
            generation
            for generation in dict.fromkeys(str(item or "") for item in generations)
            if generation and generation != active and generation not in pending
        ]
        if additions:
            pending.extend(additions)
            await self._persist_state()
        if not callable(remove):
            return
        changed = False
        for generation in list(pending):
            if not generation or generation == active:
                pending.remove(generation)
                changed = True
                continue
            try:
                removed = await remove(generation)
            except Exception:
                _LOGGER.warning(
                    "Unable to remove superseded history generation",
                    exc_info=True,
                )
            else:
                if removed:
                    pending.remove(generation)
                    changed = True
        if changed:
            await self._persist_state()

    async def _logical_snapshot(self) -> dict:
        await self._flush_history_best_effort()
        snapshot = getattr(self.storage, "async_consistent_snapshot", None)
        if callable(snapshot):
            return await snapshot()
        return copy.deepcopy(self.storage.data)

    async def _recovery_material(self) -> tuple[dict, dict | None, dict | None]:
        await self._flush_history_best_effort()
        capture = getattr(self.storage, "async_consistent_recovery_snapshot", None)
        if callable(capture):
            payload, related = await capture((
                self._export_fingerprint_vault,
                self._export_profile_auth,
            ))
            return payload, related[0], related[1]
        return (
            await self._logical_snapshot(),
            await self._export_fingerprint_vault(),
            await self._export_profile_auth(),
        )

    async def _flush_history_best_effort(self) -> None:
        flush_rf = getattr(self.storage, "flush_rf_runtime", None)
        if callable(flush_rf):
            try:
                if not await flush_rf("pre_backup"):
                    _LOGGER.warning("RF pre-backup commit deferred; capturing consistent memory state")
            except Exception:
                _LOGGER.warning("RF pre-backup commit failed; capturing consistent memory state", exc_info=True)
        flush = getattr(self.storage, "flush_history", None)
        if callable(flush):
            try:
                if not await flush("pre_backup"):
                    _LOGGER.warning("History pre-backup flush failed; capturing consistent memory state")
            except Exception:
                _LOGGER.warning("History pre-backup flush failed; capturing consistent memory state", exc_info=True)

    @staticmethod
    def _validate_snapshot_integrity(snapshot: dict | None) -> None:
        if not isinstance(snapshot, dict) or not isinstance(snapshot.get("payload"), dict):
            raise BackupArchiveError(
                "recovery_snapshot_invalid", "Recovery snapshot is malformed."
            )
        integrity = snapshot.get("integrity")
        format_version = snapshot.get("snapshot_format_version")
        if format_version is None and integrity is None:
            return  # Existing recovery records predate record-level checksums.
        if (
            format_version != 2
            or not isinstance(integrity, dict)
            or integrity.get("version") != 1
        ):
            raise BackupArchiveError(
                "recovery_snapshot_integrity_invalid",
                "Recovery snapshot integrity metadata is invalid.",
            )
        values = {
            "payload": snapshot.get("payload"),
            "fingerprint_module_vault": snapshot.get("fingerprint_module_vault"),
            "profile_auth": snapshot.get("profile_auth"),
        }
        for key, value in values.items():
            if integrity.get(f"{key}_sha256") != _sha256(_canonical(value)):
                raise BackupArchiveError(
                    "recovery_snapshot_checksum_mismatch",
                    "Recovery snapshot integrity verification failed.",
                )

    def _normalize_state(self) -> None:
        snapshots = self._state.get("snapshots", [])
        journal = self._state.get("journal")
        cleanup = self._state.get("pending_history_cleanup", [])
        if (
            not isinstance(snapshots, list)
            or len(snapshots) > MAX_STORED_SNAPSHOT_RECORDS
            or (journal is not None and not isinstance(journal, dict))
            or not isinstance(cleanup, list)
            or len(cleanup) > MAX_PENDING_HISTORY_CLEANUP
            or any(
                not isinstance(item, str) or not item or len(item) > 128
                for item in cleanup
            )
        ):
            raise RuntimeError("system_recovery_store_invalid")
        snapshot_ids = set()
        for snapshot in snapshots:
            if (
                not isinstance(snapshot, dict)
                or not isinstance(snapshot.get("id"), str)
                or not snapshot["id"]
                or len(snapshot["id"]) > 128
                or not isinstance(snapshot.get("payload"), dict)
                or snapshot["id"] in snapshot_ids
            ):
                raise RuntimeError("system_recovery_store_invalid")
            snapshot_ids.add(snapshot["id"])
            try:
                datetime.fromisoformat(str(snapshot.get("created_at")))
                if snapshot.get("expires_at") is not None:
                    datetime.fromisoformat(str(snapshot["expires_at"]))
            except (TypeError, ValueError):
                raise RuntimeError("system_recovery_store_invalid") from None
        if isinstance(journal, dict):
            status = journal.get("status")
            snapshot_id = journal.get("snapshot_id")
            if (
                status not in RECOVERY_JOURNAL_STATUSES
                or not isinstance(snapshot_id, str)
                or not snapshot_id
                or len(snapshot_id) > 128
            ):
                raise RuntimeError("system_recovery_store_invalid")
        self._state["snapshots"] = snapshots
        self._state["pending_history_cleanup"] = list(dict.fromkeys(cleanup))
        self._prune_snapshots()

    def _prune_snapshots(self) -> None:
        now = _now()
        journal = self._state.get("journal") or {}
        protected = ({journal.get(key) for key in ("snapshot_id", "target_snapshot_id")
                      if isinstance(journal.get(key), str)}
                     if journal.get("status") in UNRESOLVED_RECOVERY_STATUSES else set())
        protected.update(getattr(self, "_snapshot_pins", {}))
        kept = []
        for item in self._state.get("snapshots", []):
            if not isinstance(item, dict):
                continue
            try:
                created = datetime.fromisoformat(str(item.get("created_at")))
                if created.tzinfo is None:
                    created = created.replace(tzinfo=timezone.utc)
            except (TypeError, ValueError):
                continue
            expires_at = item.get("expires_at")
            try:
                expires = datetime.fromisoformat(str(expires_at)) if expires_at else None
                if expires and expires.tzinfo is None:
                    expires = expires.replace(tzinfo=timezone.utc)
            except (TypeError, ValueError):
                expires = None
            limit = timedelta(days=30 if item.get("restore_failed") else 7)
            expires = expires or (created + limit)
            if now <= expires or item.get("id") in protected:
                kept.append(item)
        kept.sort(key=lambda item: str(item.get("created_at") or ""), reverse=True)
        pinned = [item for item in kept if item.get("id") in protected]
        unpinned = [item for item in kept if item.get("id") not in protected]
        self._state["snapshots"] = sorted(
            pinned + unpinned[:max(0, MAX_SNAPSHOTS - len(pinned))],
            key=lambda item: str(item.get("created_at") or ""), reverse=True,
        )

    def _snapshot_by_id(self, snapshot_id: Any) -> dict | None:
        return next((item for item in self._state.get("snapshots", []) if item.get("id") == snapshot_id), None)

    def _credential_manager(self):
        hass = getattr(self, "hass", None)
        data = getattr(hass, "data", None)
        if not isinstance(data, dict):
            return None
        return (data.get(DOMAIN) or {}).get("credential_manager")

    async def _export_fingerprint_vault(self) -> dict | None:
        manager = self._credential_manager()
        export = getattr(manager, "async_export_fingerprint_vault_recovery", None)
        return await export() if export else None

    async def _restore_fingerprint_vault(self, snapshot: dict | None) -> None:
        if not isinstance(snapshot, dict) or "fingerprint_module_vault" not in snapshot:
            return
        manager = self._credential_manager()
        restore = getattr(manager, "async_restore_fingerprint_vault_recovery", None)
        if restore:
            await restore(snapshot.get("fingerprint_module_vault"))

    def _profile_auth(self):
        data = getattr(getattr(self, "hass", None), "data", None)
        return (data.get(DOMAIN) or {}).get("profile_auth") if isinstance(data, dict) else None

    async def _export_profile_auth(self) -> dict | None:
        authority = self._profile_auth()
        export = getattr(authority, "async_export_recovery", None)
        return await export() if export else None

    async def _restore_profile_auth(self, snapshot: dict | None) -> None:
        if not isinstance(snapshot, dict) or "profile_auth" not in snapshot:
            return
        authority = self._profile_auth()
        restore = getattr(authority, "async_restore_recovery", None)
        if restore:
            await restore(snapshot.get("profile_auth"))

    async def _restore_private_recovery(self, snapshot: dict | None) -> None:
        await self._restore_fingerprint_vault(snapshot)
        await self._restore_profile_auth(snapshot)

    async def _restore_private_recovery_at_startup(
        self, snapshot: dict, journal: dict
    ) -> None:
        """Restore private authority without misclassifying auth failures."""
        try:
            await self._restore_fingerprint_vault(snapshot)
        except Exception:
            _LOGGER.exception(
                "Fingerprint vault recovery failed during startup rollback"
            )
            manager = self._credential_manager()
            mark_required = getattr(
                manager,
                "async_mark_fingerprint_vault_recovery_required",
                None,
            )
            if mark_required:
                await mark_required("fingerprint_vault_recovery_failed")
        try:
            await self._restore_profile_auth(snapshot)
        except Exception as err:
            journal.update({
                "status": "recovery_required",
                "completed_at": _now_iso(),
                "failure": "profile_auth_recovery_failed",
            })
            await self._persist_state()
            raise RuntimeError("system_restore_recovery_required") from err

    def safe_state(self) -> dict:
        domain_data = self.hass.data.get(DOMAIN, {})
        alarm = domain_data.get("alarm_entity")
        stored_state = self.storage.data.get("state", "unknown")
        alarm_state = str(getattr(alarm, "_state", stored_state))
        sos_config = ((self.storage.data.get("security") or {}).get("sos") or {})
        sos_runtime = sos_config.get("runtime") or {}
        security_runtime = self.storage.data.get("security_runtime") or {}
        rf_manager = domain_data.get("rf_bridge_manager")
        pairing = bool(getattr(rf_manager, "_active", False) or (self.storage.data.get("rf_bridge") or {}).get("pairing"))
        credential_registry = self.storage.data.get("credential_identity") or {}
        enrollment = credential_registry.get("active_enrollment") or {}
        active_enrollment = bool(
            enrollment.get("active")
            or enrollment.get("state") not in {None, "idle", "cancelled", "expired", "completed"}
        )
        blockers = []
        if (getattr(self, "_state", {}).get("journal") or {}).get("status") in UNRESOLVED_RECOVERY_STATUSES:
            blockers.append("system_restore_recovery_required")
        if alarm_state != "disarmed" or stored_state != "disarmed":
            blockers.append("alarm_not_disarmed")
        if bool(
            security_runtime.get("sos_active")
            or sos_runtime.get("sos_active")
            or sos_runtime.get("duress_active")
            or sos_config.get("active_incident_id")
        ):
            blockers.append("sos_active")
        if pairing:
            blockers.append("pairing_active")
        if active_enrollment:
            blockers.append("credential_enrollment_active")
        return {"safe": not blockers, "alarm_state": alarm_state, "blockers": blockers}

    def _normalize_restored_data(self) -> None:
        methods = (
            "_ensure_setup_wizard_schema",
            "_ensure_config_lock_schema",
            "_ensure_audit_log_schema",
            "_ensure_device_capability_registry_schema",
            "_ensure_activity_coalescing_schema",
            "_ensure_history_schema",
            "_ensure_esphome_builder_schema",
            "_ensure_esphome_manager_schema",
            "_ensure_rf_bridge_schema",
            "_ensure_mqtt_schema",
            "_ensure_compatibility_schema",
            "_ensure_sos_schema",
            "_ensure_credential_schema",
            "_ensure_credential_identity_schema",
        )
        for method_name in methods:
            method = getattr(self.storage, method_name, None)
            if method:
                method(self.storage.data)
        self.storage.sync_alert_only_zone()
        self.storage.sync_sos_zone()
        # RF-only restores also change their Sensor Manager projection. Include
        # it in the generation commit, not as an unsaved reload side effect.
        rf_manager = self.hass.data.get(DOMAIN, {}).get("rf_bridge_manager")
        sync_rf = getattr(rf_manager, "sync_managed_sensor", None)
        rf = self.storage.data.get("rf_bridge", {})
        if callable(sync_rf) and rf.get("enabled"):
            for sensor_id, sensor in rf.get("paired_sensors", {}).items():
                sync_rf(sensor_id, sensor)

    def _mark_companion_restore_reconciliation_required(self) -> None:
        """Fail closed until restored Companion ownership is seen live in HA."""
        devices = self.storage.data.get("notifications", {}).get("devices", {})
        if not isinstance(devices, dict):
            return
        for device in devices.values():
            if not isinstance(device, dict):
                continue
            security = device.get("companion_security")
            if not isinstance(security, dict) or not security.get("assigned_user_id"):
                continue
            security["restore_reconciliation_required"] = True
            security["restore_reconciled_at"] = None

    def _verify_restored_data(self) -> None:
        data = self.storage.data
        if not isinstance(data, dict):
            raise BackupArchiveError("post_restore_invalid", "Restored configuration is invalid.")
        admins = [
            user for user in data.get("users", [])
            if isinstance(user, dict)
            and user.get("enabled", True)
            and str(user.get("role")) == "admin"
        ]
        if not admins:
            raise BackupArchiveError(
                "last_admin_required",
                "Restore would remove the last enabled administrator.",
            )
        if not any(self._user_has_usable_credential(data, user) for user in admins):
            raise BackupArchiveError(
                "usable_admin_required",
                "Restore would leave no enabled administrator with a usable credential.",
            )
        if "alarm_not_disarmed" in self.safe_state()["blockers"]:
            raise BackupArchiveError(
                "runtime_state_changed",
                "Restore attempted to change the active alarm state.",
            )

    @staticmethod
    def _user_has_usable_credential(data: dict, user: dict) -> bool:
        user_id = str(user.get("id") or "")
        if user.get("pin_hash"):
            return True
        for key in ("rfid_tags", "fingerprints"):
            for credential in user.get(key, []):
                if (
                    isinstance(credential, dict)
                    and credential.get("enabled", True)
                    and not credential.get("revoked", False)
                    and any(credential.get(field) for field in ("uid_hash", "finger_id", "binding_id"))
                ):
                    return True
        registry = data.get("credential_identity") or {}
        aliases = registry.get("aliases") or []
        identities = registry.get("identities") or []
        usable_identity_ids = {
            str(identity.get("id") or identity.get("credential_id") or "")
            for identity in identities
            if (
                isinstance(identity, dict)
                and str(identity.get("user_id") or "") == user_id
                and identity.get("enabled", True)
                and not identity.get("revoked", False)
            )
        }
        return any(
            isinstance(alias, dict)
            and str(alias.get("credential_id") or alias.get("identity_id") or "") in usable_identity_ids
            and alias.get("enabled", True)
            and not alias.get("revoked", False)
            and any(alias.get(field) for field in ("alias_hash", "uid_hash", "credential_hash"))
            for alias in aliases
        )

    async def _rollback_transaction(
        self,
        original: dict,
        journal: dict,
        snapshot_record: dict | None,
        error_code: str,
    ) -> bool:
        try:
            failed_generation = str(
                getattr(self.storage, "_history_generation", "") or ""
            )
            if snapshot_record is not None:
                self._validate_snapshot_integrity(snapshot_record)
                snapshot_record["restore_failed"] = True
                snapshot_record["result"] = "failed_restore"
                snapshot_record["expires_at"] = (_now() + timedelta(days=30)).isoformat(timespec="seconds")
            self._stage_restore_data(original, preserve_alarm_runtime=True)
            await self._restore_private_recovery(snapshot_record)
            self._normalize_restored_data()
            # A restore write that failed validation opened the storage write
            # circuit, which would refuse this write too. The rollback writes
            # the configuration that was valid before the restore, not the
            # rejected one, and the write is still validated.
            reset_write_circuit = getattr(self.storage, "_reset_write_circuit", None)
            if callable(reset_write_circuit):
                reset_write_circuit()
            await self.storage._save_system_restore_state(
                new_history_generation=True
            )
            # The previous configuration is saved again. A manager that cannot
            # reload, often the one that failed the restore, doesn't undo that.
            failed_managers = await self._reload_managers(best_effort=True)
            if failed_managers:
                journal["failed_managers"] = failed_managers
            journal.update({
                "status": "rolled_back",
                "completed_at": _now_iso(),
                "failure": error_code,
            })
            await self._persist_state()
            await self._cleanup_history_generations(
                journal.get("previous_history_generation"),
                failed_generation,
            )
            return True
        except Exception:
            _LOGGER.critical("System backup rollback failed", exc_info=True)
            journal.update({
                "status": "rollback_failed",
                "completed_at": _now_iso(),
                "failure": error_code,
            })
            try:
                await self._persist_state()
            except Exception:
                _LOGGER.critical("Unable to persist failed rollback journal", exc_info=True)
            return False

    @staticmethod
    def _rollback_message(journal: dict, rolled_back: bool, message: str) -> str:
        if not rolled_back:
            return ("Restore and automatic rollback failed. Restart Home Assistant to "
                    "recover the previous configuration.")
        if journal.get("failed_managers"):
            return f"{message} Some parts could not reload. Restart Home Assistant to start them again."
        return message

    def status_payload(self) -> dict:
        self._prune_snapshots()
        return {
            "ok": True,
            "format": PORTABLE_FORMAT,
            "version": PORTABLE_VERSION,
            "extension": PORTABLE_EXTENSION,
            "max_archive_bytes": MAX_ARCHIVE_BYTES,
            "import_limits": {"archive_bytes": MAX_ARCHIVE_BYTES, "entry_bytes": MAX_ENTRY_BYTES,
                              "uncompressed_bytes": MAX_UNCOMPRESSED_BYTES},
            "recovery_payload_bytes": sum(int(item.get("size_bytes") or 0)
                                          for item in self._state.get("snapshots", [])),
            "sections": list(PORTABLE_SECTION_IDS),
            "scopes": {
                "full": list(DEFAULT_PORTABLE_SECTION_IDS),
                "core": ["users", "credentials", "zones", "modes", "sensors"],
                "rf_bridge": ["rf_bridge"],
                "notifications": ["notifications", "notification_templates", "escalation"],
                "recipes": ["recipes", "smart_arm_triggers"],
                "sos_duress": ["sos_duress"],
                "esphome_manager": ["esphome_manager"],
                "mqtt": ["mqtt"],
                "ui": ["alarm_card", "history", "system"],
                "custom": [],
            },
            "safe_state": self.safe_state(),
            "coverage": coverage_payload(SECTION_IDS),
            "recovery_requires_admin_pin": self.recovery_requires_admin_pin(),
            "recovery_snapshots": [
                {key: item.get(key) for key in (
                    "id", "created_at", "expires_at", "reason", "restore_failed",
                    "result", "size_bytes", "configuration_revision",
                )}
                for item in self._state.get("snapshots", [])
            ],
            "restore_journal": {
                key: self._state.get("journal", {}).get(key)
                for key in ("id", "status", "started_at", "completed_at")
            } if isinstance(self._state.get("journal"), dict) else None,
        }

    async def create_archive(
        self,
        sections: list[str] | None = None,
        *,
        name: str = "",
        note: str = "",
        options: dict | None = None,
        request_limit: int | None = None,
    ) -> dict:
        snapshot = await self._logical_snapshot()
        # The snapshot is a private copy, so the packing can leave the event loop.
        raw, manifest = await asyncio.to_thread(
            build_portable_archive,
            snapshot,
            sections,
            {
                "home_assistant_version": getattr(self.hass, "config", None) and getattr(self.hass.config, "version", None),
                "name": name,
                "note": note,
            },
            options,
        )
        stamp = str(manifest["created_at"]).replace(":", "-").replace("+00:00", "Z")
        with zipfile.ZipFile(io.BytesIO(raw)) as archive:
            sizes = [entry.file_size for entry in archive.infolist()]
        limits = {"archive_bytes": MAX_ARCHIVE_BYTES, "entry_bytes": MAX_ENTRY_BYTES,
                  "uncompressed_bytes": MAX_UNCOMPRESSED_BYTES}
        measured = {"archive_bytes": len(raw), "entry_bytes": max(sizes, default=0),
                    "uncompressed_bytes": sum(sizes)}
        fits_archive = all(measured[key] <= limit for key, limit in limits.items())
        # Compare/validate POST the archive as base64 JSON. Include conservative
        # envelope space for section selection and future request metadata.
        estimated_request = 4 * ((len(raw) + 2) // 3) + 4096
        known_limit = type(request_limit) is int and request_limit > 0
        fits_request = estimated_request <= request_limit if known_limit else None
        capacity = {"fits_import_limits": fits_archive and fits_request if known_limit else None,
                    "fits_archive_import_limits": fits_archive,
                    "fits_http_import_limits": fits_request,
                    "estimated_apply_request_bytes": estimated_request,
                    "request_limit_bytes": request_limit if known_limit else None,
                    "sizes": measured, "limits": limits,
                    "near_limit_warning": any(measured[key] >= .8 * limit for key, limit in limits.items())
                        or known_limit and estimated_request >= .8 * request_limit}
        return {
            "ok": True,
            "import_compatibility": capacity,
            "filename": f"rubise_home_alarm_{stamp}{PORTABLE_EXTENSION}",
            "archive_base64": base64.b64encode(raw).decode("ascii"),
            "metadata": {"backup_id": manifest["backup_id"], "created_at": manifest["created_at"], "sections": [item["id"] for item in manifest["sections"]], "content_options": manifest["content_options"]},
        }

    async def validate_archive(self, raw: bytes) -> dict:
        try:
            inspected = await asyncio.to_thread(inspect_portable_archive, raw)
        except BackupArchiveError as err:
            return {"ok": False, "errors": [{"code": err.code, "message": err.message}], "warnings": []}
        manifest = inspected["manifest"]
        return {
            "ok": True,
            "errors": [],
            "warnings": [{"code": "credentials_require_relink", "message": "Portable credentials are metadata only and require relinking."}],
            "metadata": {
                key: manifest.get(key)
                for key in (
                    "backup_id", "created_at", "home_assistant_version",
                    "integration_version", "name", "note",
                )
            },
            "sections": [item["id"] for item in manifest["sections"]],
            "archive_checksum": inspected["archive_checksum"],
        }

    def _prune_plans(self) -> None:
        """Discard expired previews and bound administrator-driven memory use."""
        cutoff = _now() - PLAN_TTL
        self._plans = {
            plan_id: plan
            for plan_id, plan in self._plans.items()
            if isinstance(plan, dict) and plan.get("created_at") >= cutoff
        }
        if len(self._plans) > MAX_PENDING_PLANS:
            newest = sorted(
                self._plans.items(),
                key=lambda item: item[1].get("created_at"),
                reverse=True,
            )[:MAX_PENDING_PLANS]
            self._plans = dict(newest)

    def _restore_admin_error(self, backup: dict, sections: list[str], mode: str) -> dict | None:
        """Return a blocking error when a restore would leave no administrator.

        Portable backups leave out PINs, so a restored user without one is
        disabled unless the same user already has a PIN here. Restoring the
        users of another installation can therefore leave no enabled
        administrator who can sign in. Storage refuses to save that, so the
        restore would only fail after it started; this finds it at preview by
        applying the users and credentials sections to a copy of them alone.
        """
        chosen = [section for section in sections if section in {"users", "credentials"}]
        if not chosen:
            return None
        data = self.storage.data
        current = {
            "users": copy.deepcopy(data.get("users", [])),
            "credential_identity": copy.deepcopy(data.get("credential_identity", {})),
        }
        working = copy.deepcopy(current)
        if not apply_restore(working, backup, sections=chosen, mode=mode).get("ok"):
            return None  # The restore itself reports why the backup cannot apply.
        restored = _merge_sensitive(current, working)
        if any(self._user_has_usable_credential(restored, user) for user in _permanent_admins(restored)):
            return None
        return {
            "code": "usable_admin_required",
            "section": "users",
            "message": (
                "Restoring Users would leave no permanent administrator who can sign in. "
                "Backups don't include PINs, so a user from another installation is "
                "restored disabled until a PIN is set. Restore without Users, or use "
                "Merge safe to keep the current users."
            ),
        }

    def _normalize_rf_section(self, section: dict) -> None:
        normalize = getattr(self.storage, "_ensure_rf_bridge_schema", None)
        if callable(normalize):
            normalize({"rf_bridge": section})

    def _live_portable_section(self, data: dict, section: str, options: dict) -> Any:
        """The live section as this backup would have recorded it.

        Comparing like with like keeps content that no backup carries, such as
        PINs and runtime state, out of the list of changes.
        """
        live = portable_section(data, section, options)
        if section == "rf_bridge":
            self._normalize_rf_section(live)
        return live

    async def create_plan(self, raw: bytes, *, sections: list[str] | None, mode: str) -> dict:
        self._prune_plans()
        inspected = await asyncio.to_thread(inspect_portable_archive, raw)
        available = list(inspected["backup"]["sections"])
        chosen = _select_sections(sections, available)
        if mode not in {"full_replace", "selective", "merge_safe"}:
            raise BackupArchiveError("invalid_restore_mode", "Restore mode is invalid.")
        if "rf_bridge" in chosen:
            incoming_rf = inspected["backup"]["sections"]["rf_bridge"]
            if _rf_numbering_error(incoming_rf) is None:
                # Canonicalize privately before comparing ownership or merging
                # into a store whose numbering marker is already current.
                try:
                    self._normalize_rf_section(incoming_rf)
                except (TypeError, ValueError, AttributeError) as err:
                    raise BackupArchiveError("section_invalid", "RF Bridge backup structure is invalid.") from err
                inspected["backup"]["checksum"] = checksum_backup(inspected["backup"])
        content = inspected["manifest"].get("content_options")
        content = content if isinstance(content, dict) else {}
        options = {f"include_{name}": content.get(name) is True
                   for name in ("history", "sos_incidents", "rf_evidence")}
        # Compare a copy taken together with the revision that apply checks.
        # Settings-only backups don't need the history rows copied.
        revision = configuration_revision(self.storage.data)
        live = (copy.deepcopy(self.storage.data) if any(options.values())
                else configuration_snapshot(self.storage.data))
        comparison = await asyncio.to_thread(
            compare_backup,
            live,
            inspected["backup"],
            sections=chosen,
            available_entities=set(self.hass.states.async_entity_ids()),
            current_section=lambda section: self._live_portable_section(live, section, options),
        )
        admin_error = self._restore_admin_error(inspected["backup"], chosen, mode)
        if admin_error is not None:
            comparison = {
                **comparison,
                "ok": False,
                "blocking_errors": [*comparison.get("blocking_errors", []), admin_error],
            }
        plan_id = uuid.uuid4().hex
        plan_checksum = _sha256(_canonical({
            "plan_id": plan_id,
            "archive_checksum": inspected["archive_checksum"],
            "revision": revision,
            "sections": chosen,
            "mode": mode,
        }))
        if comparison.get("ok"):
            self._plans[plan_id] = {
                "created_at": _now(), "archive_checksum": inspected["archive_checksum"],
                "revision": revision, "sections": chosen, "mode": mode,
                "backup": inspected["backup"], "plan_checksum": plan_checksum,
            }
        self._prune_plans()
        return {
            "ok": bool(comparison.get("ok")), "plan_id": plan_id,
            "plan_checksum": plan_checksum, "archive_checksum": inspected["archive_checksum"],
            "configuration_revision": revision, "sections": comparison.get("sections", {}),
            "selected_sections": chosen, "warnings": comparison.get("warnings", []),
            "requires_admin_pin": self._sections_require_admin_pin(chosen),
            "blocking_errors": comparison.get("blocking_errors", []),
            "safe_state": self.safe_state(), "expires_at": (_now() + PLAN_TTL).isoformat(timespec="seconds"),
        }

    @staticmethod
    def _snapshot_record(
        reason: str,
        restore_failed: bool,
        payload: dict,
        fingerprint_vault: dict | None,
        profile_auth: dict | None,
    ) -> dict:
        created = _now()
        payload_bytes = _canonical(payload)
        retention = timedelta(days=30 if restore_failed else 7)
        snapshot = {
            "id": uuid.uuid4().hex,
            "snapshot_format_version": 2,
            "created_at": created.isoformat(timespec="seconds"),
            "expires_at": (created + retention).isoformat(timespec="seconds"),
            "reason": str(reason or "manual"),
            "restore_failed": bool(restore_failed),
            "result": "failed_restore" if restore_failed else "available",
            "size_bytes": len(payload_bytes),
            "configuration_revision": configuration_revision(payload),
            "payload": payload,
        }
        if fingerprint_vault is not None:
            snapshot["fingerprint_module_vault"] = fingerprint_vault
            snapshot["size_bytes"] += len(_canonical(fingerprint_vault))
        if profile_auth is not None:
            snapshot["profile_auth"] = profile_auth
            snapshot["size_bytes"] += len(_canonical(profile_auth))
        snapshot["integrity"] = {
            "version": 1,
            "payload_sha256": _sha256(_canonical(snapshot["payload"])),
            "fingerprint_module_vault_sha256": _sha256(
                _canonical(snapshot.get("fingerprint_module_vault"))
            ),
            "profile_auth_sha256": _sha256(
                _canonical(snapshot.get("profile_auth"))
            ),
        }
        return snapshot

    async def create_snapshot(self, reason: str, *, restore_failed: bool = False) -> dict:
        # The captured material is a private copy, so hashing a long history
        # can leave the event loop.
        snapshot = await asyncio.to_thread(
            self._snapshot_record, reason, restore_failed, *await self._recovery_material()
        )
        async with self._state_write_lock():
            # Stored snapshots are never edited while saving, so keeping the
            # list is enough; copying every payload would stall Home Assistant.
            previous_state = {**self._state, "snapshots": list(self._state.get("snapshots", []))}
            self._state.setdefault("snapshots", []).insert(0, snapshot)
            self._prune_snapshots()
            try:
                await self._store.async_save(self._persistable_state())
            except BaseException:
                # Do not expose a recovery snapshot that exists only in memory.
                # A later restore must never rely on a record that will disappear
                # on restart.
                restore_mapping_in_place(self._state, previous_state)
                raise
        return {key: snapshot[key] for key in (
            "id", "created_at", "expires_at", "reason", "restore_failed",
            "result", "size_bytes", "configuration_revision",
        )}

    def plan_requires_admin_pin(self, plan_id: str) -> bool:
        """Whether applying a pending restore needs the alarm admin PIN.

        An unknown plan returns False; apply rejects it.
        """
        plan = self._plans.get(str(plan_id))
        return isinstance(plan, dict) and self._sections_require_admin_pin(plan.get("sections") or [])

    def _sections_require_admin_pin(self, sections) -> bool:
        return not ADMIN_PIN_SECTIONS.isdisjoint(sections) and self.recovery_requires_admin_pin()

    def recovery_requires_admin_pin(self) -> bool:
        """Whether restoring a recovery snapshot needs the alarm admin PIN.

        A snapshot brings back its users and PINs, so it always does once an
        administrator exists.
        """
        return bool(_permanent_admins(self.storage.data))

    def _active_restore_blockers(self) -> list[str]:
        # The current operation owns the recovery journal once it is written.
        return [item for item in self.safe_state()["blockers"]
                if item != "system_restore_recovery_required"]

    async def _begin_restore(self, journal: dict) -> list[str]:
        async with self._state_write_lock():
            safe = self.safe_state()
            if not safe["safe"]:
                return safe["blockers"]
            previous_journal = self._state.get("journal")
            self._state["journal"] = journal
            try:
                await self._store.async_save(self._persistable_state())
            except BaseException:
                self._state["journal"] = previous_journal
                raise
            blockers = self._active_restore_blockers()
            if blockers:
                journal.update(status="rolled_back", completed_at=_now_iso(), failure="unsafe_alarm_state")
                await self._store.async_save(self._persistable_state())
                return blockers
            self.storage.begin_system_restore()
        return []

    async def _finish_restore_storage(self, outcome: dict | None, journal: dict) -> None:
        """Report cleanup trouble separately from the durable restore result."""
        try:
            if outcome and outcome.get("ok"):
                await self._cleanup_history_generations(journal.get("previous_history_generation"))
        except Exception:
            _LOGGER.warning("Restore committed but history generation cleanup failed", exc_info=True)
            outcome["post_restore_persistence"] = "degraded"
        finally:
            try:
                await self.storage.end_system_restore(flush_pending=True)
            except Exception:
                _LOGGER.warning("Could not flush all writes after system restore", exc_info=True)
                if outcome is not None:
                    outcome["post_restore_persistence"] = "degraded"

    async def apply_plan(self, plan_id: str, plan_checksum: str) -> dict:
        async with self.storage._system_restore_lock, storage_config_transaction(self.storage), self._rf_restore_scope():
            plan = self._plans.get(str(plan_id))
            if not plan or plan.get("plan_checksum") != plan_checksum:
                return {"ok": False, "errors": [{"code": "restore_plan_invalid", "message": "Restore plan is missing or invalid."}]}
            if _now() - plan["created_at"] > PLAN_TTL:
                self._plans.pop(plan_id, None)
                return {"ok": False, "errors": [{"code": "restore_plan_expired", "message": "Restore plan expired. Preview it again."}]}
            if configuration_revision(self.storage.data) != plan["revision"]:
                return {"ok": False, "errors": [{"code": "configuration_changed", "message": "Configuration changed after preview. Preview the restore again."}]}
            safe = self.safe_state()
            if not safe["safe"]:
                return {"ok": False, "errors": [{"code": "unsafe_alarm_state", "message": "Restore is blocked until the alarm and security workflows are idle.", "blockers": safe["blockers"]}]}
            flush = getattr(self.storage, "flush_history", None)
            if callable(flush) and not await flush("pre_restore"):
                raise RuntimeError("pre_restore_history_flush_failed")
            flush_rf = getattr(self.storage, "flush_rf_runtime", None)
            if callable(flush_rf) and not await flush_rf("pre_restore"):
                raise RuntimeError("pre_restore_rf_flush_failed")
            snapshot = await self.create_snapshot("pre_restore")
            snapshot_record = self._snapshot_by_id(snapshot["id"])
            original = copy.deepcopy(self.storage.data)
            journal = {
                "id": uuid.uuid4().hex,
                "status": "preparing",
                "preserve_alarm_runtime": True,
                "started_at": _now_iso(),
                "snapshot_id": snapshot["id"],
                "previous_history_generation": str(
                    getattr(self.storage, "_history_generation", "") or ""
                ),
            }
            blockers = await self._begin_restore(journal)
            if blockers:
                return {"ok": False, "errors": [{"code": "unsafe_alarm_state", "message": "Restore is blocked until the alarm and security workflows are idle.", "blockers": blockers}]}
            outcome = None
            try:
                working = copy.deepcopy(original)
                journal["status"] = "applying"
                await self._persist_state()
                if self._active_restore_blockers():
                    raise BackupArchiveError("unsafe_alarm_state", "The alarm or a security workflow became active during restore preparation.")
                result = apply_restore(working, plan["backup"], sections=plan["sections"], mode=plan["mode"])
                if not result.get("ok"):
                    raise BackupArchiveError("restore_apply_failed", "Backup sections could not be applied.")
                merge_history_runtime_delta(
                    working, original, self.storage.data
                )
                self._stage_restore_data(
                    _merge_sensitive(original, working),
                    preserve_learning="rf_bridge" not in plan["sections"],
                    preserve_alarm_runtime=True,
                )
                self._mark_companion_restore_reconciliation_required()
                self._normalize_restored_data()
                journal["status"] = "verifying"
                await self.storage._save_system_restore_state(
                    new_history_generation=True
                )
                await self._reload_managers()
                self._verify_restored_data()
                await self._invalidate_profile_sessions_after_restore()
                async with self._state_write_lock():
                    journal.update({"status": "completed", "completed_at": _now_iso()})
                    await self._store.async_save(self._persistable_state())
                self._plans.pop(plan_id, None)
                outcome = {**result, "recovery_snapshot_id": snapshot["id"], "configuration_revision": configuration_revision(self.storage.data)}
                return outcome
            except BaseException as err:
                if isinstance(err, asyncio.CancelledError):
                    _LOGGER.info("System backup restore cancelled; rolling back")
                else:
                    _LOGGER.exception("System backup restore failed; rolling back")
                error_code = getattr(err, "code", "restore_failed")
                rolled_back = await self._rollback_transaction(
                    original, journal, snapshot_record, error_code
                )
                if isinstance(err, asyncio.CancelledError):
                    raise
                outcome = {
                    "ok": False,
                    "rolled_back": rolled_back,
                    "errors": [{
                        "code": error_code if rolled_back else "rollback_failed",
                        "message": self._rollback_message(journal, rolled_back, getattr(
                            err, "message", "Restore failed and the previous configuration was recovered.")),
                    }],
                }
                return outcome
            finally:
                # Runtime managers can legitimately record sensor/history
                # changes while they are reloaded. Persist the authoritative
                # post-restore document instead of silently discarding that
                # coalesced save request.
                await self._finish_restore_storage(outcome, journal)

    async def restore_snapshot(self, snapshot_id: str) -> dict:
        snapshot = self._snapshot_by_id(snapshot_id)
        if not snapshot or not isinstance(snapshot.get("payload"), dict):
            return {"ok": False, "errors": [{"code": "snapshot_not_found", "message": "Recovery snapshot was not found."}]}
        try:
            await asyncio.to_thread(self._validate_snapshot_integrity, snapshot)
        except BackupArchiveError as err:
            return {
                "ok": False,
                "errors": [{"code": err.code, "message": err.message}],
            }
        async with self.storage._system_restore_lock, storage_config_transaction(self.storage), self._pin_snapshot(snapshot_id), self._rf_restore_scope():
            snapshot = self._snapshot_by_id(snapshot_id)
            if snapshot is None:
                return {"ok": False, "errors": [{"code": "snapshot_not_found", "message": "Recovery snapshot was not found."}]}
            safe = self.safe_state()
            if not safe["safe"]:
                return {"ok": False, "errors": [{"code": "unsafe_alarm_state", "message": "Recovery is blocked until security workflows are idle.", "blockers": safe["blockers"]}]}
            flush = getattr(self.storage, "flush_history", None)
            if callable(flush) and not await flush("pre_restore"):
                raise RuntimeError("pre_restore_history_flush_failed")
            flush_rf = getattr(self.storage, "flush_rf_runtime", None)
            if callable(flush_rf) and not await flush_rf("pre_restore"):
                raise RuntimeError("pre_restore_rf_flush_failed")
            before_snapshot = await self.create_snapshot("pre_recovery_restore")
            before = copy.deepcopy(self.storage.data)
            journal = {
                "id": uuid.uuid4().hex,
                "status": "applying",
                "preserve_alarm_runtime": True,
                "started_at": _now_iso(),
                # Startup recovery must roll back to the state captured before
                # this operation, never reapply the snapshot being restored.
                "snapshot_id": before_snapshot["id"],
                "target_snapshot_id": snapshot_id,
                "kind": "recovery",
                "previous_history_generation": str(
                    getattr(self.storage, "_history_generation", "") or ""
                ),
            }
            blockers = await self._begin_restore(journal)
            if blockers:
                return {"ok": False, "errors": [{"code": "unsafe_alarm_state", "message": "Recovery is blocked until security workflows are idle.", "blockers": blockers}]}
            outcome = None
            try:
                recovery_target = _snapshot_payload(snapshot)
                merge_history_runtime_delta(
                    recovery_target, before, self.storage.data
                )
                keep_live_mobile_revocations(recovery_target, before)
                self._stage_restore_data(recovery_target, preserve_alarm_runtime=True)
                self._mark_companion_restore_reconciliation_required()
                await self._restore_private_recovery(snapshot)
                self._normalize_restored_data()
                await self.storage._save_system_restore_state(
                    new_history_generation=True
                )
                await self._reload_managers()
                self._verify_restored_data()
                await self._invalidate_profile_sessions_after_restore()
                async with self._state_write_lock():
                    journal.update({"status": "completed", "completed_at": _now_iso()})
                    await self._store.async_save(self._persistable_state())
                outcome = {
                    "ok": True,
                    "restored_snapshot_id": snapshot_id,
                    "recovery_snapshot_id": before_snapshot["id"],
                    "configuration_revision": configuration_revision(self.storage.data),
                }
                return outcome
            except BaseException as err:
                if isinstance(err, asyncio.CancelledError):
                    _LOGGER.info("Recovery snapshot restore cancelled; rolling back")
                else:
                    _LOGGER.exception("Recovery snapshot restore failed; rolling back")
                rolled_back = await self._rollback_transaction(
                    before,
                    journal,
                    self._snapshot_by_id(before_snapshot["id"]),
                    "snapshot_restore_failed",
                )
                if isinstance(err, asyncio.CancelledError):
                    raise
                outcome = {
                    "ok": False,
                    "rolled_back": rolled_back,
                    "errors": [{
                        "code": "snapshot_restore_failed" if rolled_back else "rollback_failed",
                        "message": self._rollback_message(
                            journal, rolled_back, "Recovery failed and the previous configuration was restored."),
                    }],
                }
                return outcome
            finally:
                await self._finish_restore_storage(outcome, journal)

    async def _invalidate_profile_sessions_after_restore(self) -> None:
        grants = getattr(self.storage, "_config_editing_grants", None)
        if isinstance(grants, dict):
            grants.clear()
        authority = self.hass.data.get(DOMAIN, {}).get("profile_auth")
        if authority is not None:
            await authority.async_invalidate_all_sessions()

    @asynccontextmanager
    async def _pin_snapshot(self, snapshot_id):
        pins = getattr(self, "_snapshot_pins", None)
        if pins is None:
            pins = self._snapshot_pins = {}
        pins[snapshot_id] = pins.get(snapshot_id, 0) + 1
        try:
            yield
        finally:
            pins[snapshot_id] -= 1
            if not pins[snapshot_id]:
                pins.pop(snapshot_id)

    @asynccontextmanager
    async def _rf_restore_scope(self):
        runtime = getattr(self.storage, "_rf_runtime", None)
        if runtime is not None and runtime.enabled:
            async with runtime.restore_scope():
                yield
        else:
            yield

    def _stage_restore_data(self, snapshot, *, preserve_learning=False, preserve_alarm_runtime=False):
        if preserve_alarm_runtime:
            # Copy the root and changed branches without copying backup history.
            snapshot = dict(snapshot)
            _keep_live_alarm_runtime(snapshot, self.storage.data)
        runtime = getattr(self.storage, "_rf_runtime", None)
        if runtime is not None and runtime.enabled:
            runtime.stage_restore(snapshot, preserve_learning=preserve_learning)
        else:
            restore_mapping_in_place(self.storage.data, snapshot)

    async def _finish_manager_reload(self, awaitable) -> None:
        # Rollback cannot race a previously dispatched reload. Delegate the
        # configuration lease, but never RF candidate authority, to this task.
        task = create_config_transaction_task(awaitable)
        cancellation = None
        try:
            await asyncio.wait_for(asyncio.shield(task), timeout=15.0)
        except asyncio.TimeoutError:
            _LOGGER.warning("Restore manager reload exceeded 15 seconds; awaiting completion")
        except asyncio.CancelledError as err:
            cancellation = err
        while not task.done():
            try:
                await asyncio.shield(task)
            except asyncio.CancelledError as err:
                cancellation = err
        task.result()
        if cancellation is not None:
            raise cancellation

    async def _reload_managers(self, *, best_effort: bool = False) -> list[str]:
        """Reload every manager and return the ones that failed.

        A failure is raised at once unless ``best_effort`` is set.
        """
        failed: list[str] = []

        async def reload(key: str, reloader) -> None:
            try:
                await self._finish_manager_reload(reloader())
            except Exception:
                if not best_effort:
                    raise
                _LOGGER.exception("%s could not reload; restart Home Assistant to recover it", key)
                failed.append(key)

        domain_data = self.hass.data.get(DOMAIN, {})
        for key in (
            "recipe_engine",
            "event_adapters",
            "smart_arm_triggers",
            "rf_bridge_manager",
            "mqtt_manager",
            "esphome_manager",
            "escalation_manager",
            "camera_manager",
        ):
            manager = domain_data.get(key)
            if manager and hasattr(manager, "async_reload"):
                await reload(key, manager.async_reload)
        notifications = domain_data.get("notification_manager")
        if notifications and hasattr(notifications, "async_reload_sensor_alerts"):
            await reload("notification_manager", notifications.async_reload_sensor_alerts)
        alarm = domain_data.get("alarm_entity")
        if alarm:
            alarm.async_write_ha_state()
        return failed
