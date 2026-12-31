"""Timezone-safe wall-clock conversion helpers.

The standard ``datetime.replace(tzinfo=ZoneInfo(...))`` operation does not
validate daylight-saving gaps or folds.  These helpers make that policy
explicit for security and scheduling code.
"""

from __future__ import annotations

from datetime import datetime, timedelta, timezone


def parse_utc_timestamp(value) -> datetime | None:
    """Parse a persisted ISO timestamp into an aware UTC datetime.

    Older RUBISE data may contain timezone-less ISO values. They were written
    as UTC, so retaining that interpretation avoids both local-time drift and
    aware/naive comparison failures when those records are read again.
    """
    if isinstance(value, datetime):
        parsed = value
    else:
        text = str(value or "").strip()
        if not text:
            return None
        if text.endswith("Z"):
            text = f"{text[:-1]}+00:00"
        try:
            parsed = datetime.fromisoformat(text)
        except (TypeError, ValueError):
            return None
    if parsed.tzinfo is None:
        parsed = parsed.replace(tzinfo=timezone.utc)
    return parsed.astimezone(timezone.utc)


def _valid_local_candidates(local_naive: datetime, tzinfo) -> list[datetime]:
    """Return real instants matching a naive local wall time."""
    candidates: list[datetime] = []
    seen_utc: set[datetime] = set()
    for fold in (0, 1):
        candidate = local_naive.replace(tzinfo=tzinfo, fold=fold)
        instant = candidate.astimezone(timezone.utc)
        round_trip = instant.astimezone(tzinfo)
        if round_trip.replace(tzinfo=None) != local_naive:
            continue
        if instant in seen_utc:
            continue
        seen_utc.add(instant)
        candidates.append(candidate)
    candidates.sort(key=lambda item: item.astimezone(timezone.utc))
    return candidates


def resolve_local_wall_time(
    local_naive: datetime,
    tzinfo,
    *,
    ambiguous: str = "earliest",
    nonexistent: str = "raise",
) -> datetime:
    """Resolve a local wall time using explicit DST gap/fold policies.

    ``ambiguous`` may be ``earliest`` or ``latest``. ``nonexistent`` may be
    ``raise`` or ``next_valid``; the latter advances to the first valid local
    minute after a spring-forward gap.
    """
    if local_naive.tzinfo is not None:
        raise ValueError("local_wall_time_must_be_naive")
    if ambiguous not in {"earliest", "latest"}:
        raise ValueError("invalid_ambiguous_time_policy")
    if nonexistent not in {"raise", "next_valid"}:
        raise ValueError("invalid_nonexistent_time_policy")

    candidates = _valid_local_candidates(local_naive, tzinfo)
    if candidates:
        return candidates[0] if ambiguous == "earliest" else candidates[-1]
    if nonexistent == "raise":
        raise ValueError("nonexistent_local_time")

    probe = local_naive.replace(second=0, microsecond=0)
    for _ in range(180):
        probe += timedelta(minutes=1)
        candidates = _valid_local_candidates(probe, tzinfo)
        if candidates:
            return candidates[0] if ambiguous == "earliest" else candidates[-1]
    raise ValueError("nonexistent_local_time")
