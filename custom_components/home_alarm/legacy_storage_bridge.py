"""One-time bridge for supported legacy RUBISE live storage.

This module is deliberately separate from portable backup importers and
runtime compatibility adapters.  It only handles the unversioned live store
used before the application-level schema marker was introduced.
"""

from __future__ import annotations

import copy
from datetime import datetime, timezone
from typing import Any

from homeassistant.helpers.storage import Store

try:
    from .storage_schema import (
        CURRENT_STORAGE_SCHEMA_VERSION,
        MIN_SUPPORTED_LEGACY_STORAGE_VERSION,
        StorageValidationReport,
        classify_storage_schema,
        detect_storage_schema_version,
        stamp_canonical_schema,
        validate_canonical_storage,
    )
except ImportError:  # Standalone audit and unit-test execution.
    from storage_schema import (
        CURRENT_STORAGE_SCHEMA_VERSION,
        MIN_SUPPORTED_LEGACY_STORAGE_VERSION,
        StorageValidationReport,
        classify_storage_schema,
        detect_storage_schema_version,
        stamp_canonical_schema,
        validate_canonical_storage,
    )


LEGACY_RECOVERY_STORE_KEY = "home_alarm_legacy_storage_recovery"
LEGACY_RECOVERY_STORE_VERSION = 1
LEGACY_RECOVERY_LIMIT = 3


class LegacyStorageBridge:
    """Coordinate exact recovery and a verified one-time canonical commit."""

    def __init__(self, hass, live_store) -> None:
        self._live_store = live_store
        self._recovery_store = Store(
            hass,
            LEGACY_RECOVERY_STORE_VERSION,
            LEGACY_RECOVERY_STORE_KEY,
            private=True,
        )
        self.last_report: dict[str, Any] | None = None

    @staticmethod
    def supports(data: Any) -> bool:
        return (
            detect_storage_schema_version(data)
            == MIN_SUPPORTED_LEGACY_STORAGE_VERSION
            and classify_storage_schema(data) == "legacy"
        )

    async def create_exact_recovery_snapshot(self, source: dict[str, Any]) -> str:
        archive = await self._recovery_store.async_load()
        if not isinstance(archive, dict):
            archive = {"snapshots": []}
        snapshots = archive.get("snapshots")
        if not isinstance(snapshots, list):
            snapshots = []
        created_at = datetime.now(timezone.utc).isoformat(timespec="seconds")
        snapshot_id = f"legacy-{created_at.replace(':', '').replace('+', '-')}"
        snapshots.append(
            {
                "id": snapshot_id,
                "created_at": created_at,
                "source_schema_version": detect_storage_schema_version(source),
                "data": copy.deepcopy(source),
            }
        )
        archive["snapshots"] = snapshots[-LEGACY_RECOVERY_LIMIT:]
        await self._recovery_store.async_save(archive)
        return snapshot_id

    def finalize_candidate(
        self, normalized: dict[str, Any]
    ) -> tuple[dict[str, Any], StorageValidationReport]:
        candidate = copy.deepcopy(normalized)
        stamp_canonical_schema(candidate)
        report = validate_canonical_storage(
            candidate, require_current_version=True, strict_references=True
        )
        return candidate, report

    async def commit(
        self,
        *,
        source: dict[str, Any],
        normalized: dict[str, Any],
    ) -> tuple[dict[str, Any], dict[str, Any]]:
        snapshot_id = await self.create_exact_recovery_snapshot(source)
        candidate, report = self.finalize_candidate(normalized)
        if not report.valid:
            self.last_report = {
                "ok": False,
                "source_schema_version": detect_storage_schema_version(source),
                "target_schema_version": CURRENT_STORAGE_SCHEMA_VERSION,
                "recovery_snapshot_id": snapshot_id,
                "validation": report.as_dict(),
                "committed": False,
            }
            raise RuntimeError("Legacy storage migration failed canonical validation.")

        try:
            await self._live_store.async_save(candidate)
            persisted = await self._live_store.async_load()
            persisted_report = validate_canonical_storage(
                persisted, require_current_version=True, strict_references=True
            )
            if not persisted_report.valid:
                raise RuntimeError("Canonical storage verification failed after commit.")
        except Exception:
            await self._live_store.async_save(copy.deepcopy(source))
            raise

        self.last_report = {
            "ok": True,
            "source_schema_version": detect_storage_schema_version(source),
            "target_schema_version": CURRENT_STORAGE_SCHEMA_VERSION,
            "recovery_snapshot_id": snapshot_id,
            "validation": report.as_dict(),
            "committed": True,
        }
        return candidate, copy.deepcopy(self.last_report)
