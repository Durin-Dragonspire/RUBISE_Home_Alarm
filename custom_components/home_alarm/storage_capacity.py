"""Read-only, privacy-safe disk accounting outside persistence capacity."""
from __future__ import annotations

import os
from pathlib import Path
import shutil
import time

from .history_journal import MIN_RESERVE_BYTES


def measure_capacity(directory, journals, *, now=None):
    """Forecast journal ingress without assuming future merges or retention."""
    now = time.monotonic() if now is None else now
    root = Path(directory)
    total = recovery = files = 0

    def visit(folder, nested=False):
        nonlocal total, recovery, files
        with os.scandir(folder) as entries:
            for entry in entries:
                if entry.is_symlink():
                    continue
                if entry.is_dir(follow_symlinks=False):
                    if nested or entry.name.startswith("home_alarm"):
                        visit(entry.path, True)
                elif entry.is_file(follow_symlinks=False) and (nested or entry.name.startswith("home_alarm")):
                    try:
                        size = entry.stat(follow_symlinks=False).st_size
                    except FileNotFoundError:
                        continue
                    total += size
                    files += 1
                    if "recovery" in entry.name:
                        recovery += size

    try:
        visit(root)
        disk = shutil.disk_usage(root)
    except OSError as err:
        return {"available": False, "error": type(err).__name__, "sampled_at": time.time()}
    recent_bytes = 0
    rate = 0.0
    for started, growth in journals:
        recent = sum(size for when, size in growth if now - when < 900)
        recent_bytes += recent
        # Avoid extrapolating an initial burst as a sustained disk-growth rate.
        rate += recent / max(60, min(900, now - started))
    reserve = max(MIN_RESERVE_BYTES, recent_bytes * 2)
    runway = max(0, disk.free - reserve) / (rate * 86400) if rate else None
    return {"available": True, "sampled_at": time.time(), "storage_bytes": total,
            "recovery_archive_bytes": recovery, "file_count": files,
            "disk_free_bytes": disk.free, "journal_reserve_bytes": reserve,
            "journal_bytes_per_day_no_reclamation": round(rate * 86400),
            "days_until_reserve_no_reclamation": round(runway, 2) if runway is not None else None,
            "forecast_assumption": "recent_journal_ingress_without_reclamation",
            "warning": disk.free < reserve or runway is not None and runway < 7}
