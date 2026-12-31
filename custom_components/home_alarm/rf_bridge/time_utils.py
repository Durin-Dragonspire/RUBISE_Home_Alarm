from __future__ import annotations

from datetime import datetime
import time

from homeassistant.util import dt as dt_util


def ha_local_now() -> datetime:
    """Return the current Home Assistant local datetime."""

    return dt_util.now()


def ha_local_iso() -> str:
    """Return the current Home Assistant local datetime as ISO 8601."""

    return ha_local_now().isoformat()


def utc_timestamp() -> float:
    """Return the current UTC timestamp for logic/math paths."""

    return time.time()
