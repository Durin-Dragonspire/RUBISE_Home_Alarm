"""Runtime-only secure Companion notification action grants.

The raw opaque token exists only in the notification payload.  RUBISE retains
its digest and the minimum authorization binding required to validate a
returned action.  Grants intentionally disappear whenever the integration is
reloaded or Home Assistant restarts.
"""

from __future__ import annotations

import asyncio
import hashlib
import secrets
import time
from collections import OrderedDict, deque
from collections.abc import Callable, Iterable
from dataclasses import dataclass
from typing import Any


SECURE_ACTION_PREFIX = "RUBISE_SEC_"
MAX_MOBILE_ACTION_ID_LENGTH = 32
DEFAULT_GRANT_TTL_SECONDS: int | None = None
# A grant with no incident or entry delay to bind to cannot rely on the
# incident check, so it expires instead of living until HA restarts.
UNBOUND_GRANT_TTL_SECONDS = 3600
MAX_GRANT_TTL_SECONDS = 604800
MAX_ACTIVE_GRANTS = 512
MAX_INVALID_SOURCES = 1000
MAX_INVALID_ATTEMPTS = 20
INVALID_ATTEMPT_WINDOW_SECONDS = 60


def _token_digest(token: str) -> str:
    return hashlib.sha256(str(token).encode("utf-8")).hexdigest()


def _safe_text(value: Any, limit: int = 160) -> str:
    return str(value or "").strip()[:limit]


@dataclass(slots=True)
class SecureNotificationGrant:
    digest: str
    target_id: str
    user_id: str
    action: str
    kind: str
    event_type: str
    incident_id: str
    entry_delay_id: str
    history_id: str
    callback_correlation_digest: str
    assignment_revision: str
    source_aliases: frozenset[str]
    metadata: dict[str, str]
    created_monotonic: float
    expires_monotonic: float | None
    consumed_monotonic: float | None = None
    # The phone notification carrying this button, so its result can replace it.
    native_delivery_id: str = ""

    def safe_summary(self) -> dict:
        """Return diagnostic-safe grant metadata without its token/digest."""
        return {
            "target_id": self.target_id,
            "user_id": self.user_id,
            "action": self.action,
            "kind": self.kind,
            "event_type": self.event_type,
            "incident_id": self.incident_id,
            "created_age_seconds": max(0, int(time.monotonic() - self.created_monotonic)),
            "expires_in_seconds": (
                max(0, int(self.expires_monotonic - time.monotonic()))
                if self.expires_monotonic is not None
                else None
            ),
            "consumed": self.consumed_monotonic is not None,
        }


class SecureNotificationActionRegistry:
    """Bounded, runtime-only, atomic one-time grant registry."""

    def __init__(self) -> None:
        self._grants: OrderedDict[str, SecureNotificationGrant] = OrderedDict()
        self._lock = asyncio.Lock()
        self._invalid_attempts: OrderedDict[str, deque[float]] = OrderedDict()

    def clear(self) -> None:
        self._grants.clear()
        self._invalid_attempts.clear()

    def _prune(self, now: float | None = None) -> None:
        current = time.monotonic() if now is None else now
        for digest, grant in list(self._grants.items()):
            if (
                grant.expires_monotonic is not None
                and grant.expires_monotonic <= current
            ) or (
                grant.consumed_monotonic is not None
                and current - grant.consumed_monotonic > 300
            ):
                self._grants.pop(digest, None)

    def create(
        self,
        *,
        target_id: str,
        user_id: str,
        action: str,
        kind: str,
        event_type: str,
        incident_id: str = "",
        entry_delay_id: str = "",
        history_id: str = "",
        assignment_revision: str = "",
        source_aliases: Iterable[str] = (),
        metadata: dict[str, Any] | None = None,
        ttl_seconds: int | None = DEFAULT_GRANT_TTL_SECONDS,
    ) -> tuple[str, SecureNotificationGrant]:
        now = time.monotonic()
        self._prune(now)
        while len(self._grants) >= MAX_ACTIVE_GRANTS:
            # Make room from used grants first; a live button is evicted
            # only when every slot holds an unused grant.
            used = next(
                (digest for digest, grant in self._grants.items()
                 if grant.consumed_monotonic is not None),
                None,
            )
            if used is not None:
                self._grants.pop(used, None)
            else:
                self._grants.popitem(last=False)
        ttl = None
        try:
            requested_ttl = int(ttl_seconds) if ttl_seconds is not None else 0
        except (TypeError, ValueError):
            requested_ttl = 0
        if requested_ttl > 0:
            ttl = max(60, min(MAX_GRANT_TTL_SECONDS, requested_ttl))
        elif not str(incident_id or "").strip() and not str(entry_delay_id or "").strip():
            ttl = UNBOUND_GRANT_TTL_SECONDS
        # Companion action identifiers share the same compact transport
        # contract as RUBISE's legacy PIN actions. A 14-byte URL-safe token
        # retains 112 bits of entropy while keeping the complete identifier at
        # or below 32 characters; longer identifiers can cause the mobile push
        # provider to reject the entire actionable notification.
        token = secrets.token_urlsafe(14)
        action_id = f"{SECURE_ACTION_PREFIX}{token}"
        if len(action_id) > MAX_MOBILE_ACTION_ID_LENGTH:  # defensive invariant
            raise RuntimeError("secure_action_id_too_long")
        digest = _token_digest(token)
        aliases = frozenset(
            _safe_text(value, 240).lower()
            for value in source_aliases
            if _safe_text(value, 240)
        )
        grant = SecureNotificationGrant(
            digest=digest,
            target_id=_safe_text(target_id, 240),
            user_id=_safe_text(user_id, 120),
            action=_safe_text(action, 80),
            kind=_safe_text(kind, 120),
            event_type=_safe_text(event_type, 120),
            incident_id=_safe_text(incident_id, 160),
            entry_delay_id=_safe_text(entry_delay_id, 160),
            history_id=_safe_text(history_id, 160),
            callback_correlation_digest="",
            assignment_revision=_safe_text(assignment_revision, 160),
            source_aliases=aliases,
            metadata={
                _safe_text(key, 80): _safe_text(value, 240)
                for key, value in (metadata or {}).items()
                if _safe_text(key, 80) and value is not None
            },
            created_monotonic=now,
            expires_monotonic=now + ttl if ttl is not None else None,
        )
        self._grants[digest] = grant
        return action_id, grant

    def set_history_id(self, action_id: str, history_id: str | None) -> None:
        self.set_delivery_context(action_id, history_id=history_id)

    def set_delivery_context(
        self,
        action_id: str,
        *,
        history_id: str | None = None,
        callback_correlation_id: str | None = None,
        native_delivery_id: str | None = None,
    ) -> None:
        """Bind a grant to its persisted history and delivered notification.

        Only a digest of the opaque callback correlation value is retained.
        When Companion echoes this optional value in an action event, RUBISE
        checks it against the delivered grant. Its absence is not evidence of
        a different phone; the opaque grant remains the authority.
        """
        token = str(action_id or "")
        if not token.startswith(SECURE_ACTION_PREFIX):
            return
        grant = self._grants.get(_token_digest(token[len(SECURE_ACTION_PREFIX):]))
        if grant:
            if history_id is not None:
                grant.history_id = _safe_text(history_id, 160)
            correlation = _safe_text(callback_correlation_id, 240)
            if correlation:
                grant.callback_correlation_digest = _token_digest(correlation)
            if native_delivery_id is not None:
                grant.native_delivery_id = _safe_text(native_delivery_id, 160)

    @staticmethod
    def callback_correlation_matches(
        grant: SecureNotificationGrant,
        callback_correlation_id: str | None,
    ) -> bool:
        candidate = _safe_text(callback_correlation_id, 240)
        return bool(
            grant.callback_correlation_digest
            and candidate
            and secrets.compare_digest(
                grant.callback_correlation_digest,
                _token_digest(candidate),
            )
        )

    def inspect(self, action_id: str) -> SecureNotificationGrant | None:
        """Return an active, unconsumed grant without exposing its token digest."""
        token = str(action_id or "")
        if not token.startswith(SECURE_ACTION_PREFIX):
            return None
        self._prune()
        grant = self._grants.get(_token_digest(token[len(SECURE_ACTION_PREFIX):]))
        if (
            grant is None
            or grant.consumed_monotonic is not None
            or (
                grant.expires_monotonic is not None
                and grant.expires_monotonic <= time.monotonic()
            )
        ):
            return None
        return grant

    def invalidate_target(self, target_id: str) -> int:
        target = _safe_text(target_id, 240)
        removed = [key for key, grant in self._grants.items() if grant.target_id == target]
        for key in removed:
            self._grants.pop(key, None)
        return len(removed)

    def is_current(self, grant: SecureNotificationGrant) -> bool:
        """Recheck a claimed grant at the alarm's action commit boundary."""
        return self._grants.get(grant.digest) is grant and (
            grant.expires_monotonic is None
            or grant.expires_monotonic > time.monotonic()
        )

    def invalidate_action(self, action_id: str) -> bool:
        """Revoke one opaque action grant without affecting sibling sends."""
        token = str(action_id or "")
        if not token.startswith(SECURE_ACTION_PREFIX):
            return False
        digest = _token_digest(token[len(SECURE_ACTION_PREFIX):])
        return self._grants.pop(digest, None) is not None

    def invalidate_user(self, user_id: str) -> int:
        user = _safe_text(user_id, 120)
        removed = [key for key, grant in self._grants.items() if grant.user_id == user]
        for key in removed:
            self._grants.pop(key, None)
        return len(removed)

    def _rate_limited(self, dimension: str, now: float) -> bool:
        key = _token_digest(_safe_text(dimension, 240) or "unknown")[:24]
        # Records are ordered by last attempt so expiry and capacity eviction
        # stay bounded even when every invalid callback names a new source.
        while self._invalid_attempts:
            oldest_key, oldest = next(iter(self._invalid_attempts.items()))
            if oldest and now - oldest[-1] <= INVALID_ATTEMPT_WINDOW_SECONDS:
                break
            self._invalid_attempts.pop(oldest_key)
        attempts = self._invalid_attempts.pop(key, deque(maxlen=MAX_INVALID_ATTEMPTS))
        while attempts and now - attempts[0] > INVALID_ATTEMPT_WINDOW_SECONDS:
            attempts.popleft()
        limited = len(attempts) >= MAX_INVALID_ATTEMPTS
        attempts.append(now)
        self._invalid_attempts[key] = attempts
        while len(self._invalid_attempts) > MAX_INVALID_SOURCES:
            self._invalid_attempts.popitem(last=False)
        return limited

    async def claim(
        self,
        action_id: str,
        *,
        source_dimension: str,
        validator: Callable[[SecureNotificationGrant], str | None],
    ) -> tuple[str, SecureNotificationGrant | None]:
        """Atomically validate and consume a grant.

        ``validator`` must be synchronous and side-effect free. It executes
        while the registry lock is held so assignment/profile changes cannot
        pass validation and then race a duplicate tap before consumption.
        """
        token = str(action_id or "")
        if not token.startswith(SECURE_ACTION_PREFIX):
            return "secure_action_unknown", None
        digest = _token_digest(token[len(SECURE_ACTION_PREFIX):])
        now = time.monotonic()
        async with self._lock:
            grant = self._grants.get(digest)
            if grant is None:
                self._prune(now)
                return (
                    "secure_action_rate_limited"
                    if self._rate_limited(source_dimension, now)
                    else "secure_action_unknown"
                ), None
            if grant.consumed_monotonic is not None:
                return "secure_action_already_used", grant
            if grant.expires_monotonic is not None and grant.expires_monotonic <= now:
                self._grants.pop(digest, None)
                return "secure_action_expired", grant
            self._prune(now)
            reason = validator(grant)
            if reason:
                return str(reason), grant
            grant.consumed_monotonic = now
            return "accepted", grant

    def release(self, grant: SecureNotificationGrant) -> bool:
        """Return a consumed grant to reusable state after a pre-commit failure.

        Call only when the alarm action did not commit. Successful consumes and
        ambiguous pipeline failures must stay spent.
        """
        digest = None
        for key, current in self._grants.items():
            if current is grant:
                digest = key
                break
        if digest is None:
            return False
        if grant.consumed_monotonic is None:
            return False
        grant.consumed_monotonic = None
        return True

    def safe_status(self) -> dict:
        self._prune()
        return {
            "active_grants": sum(
                1 for grant in self._grants.values() if grant.consumed_monotonic is None
            ),
            "capacity": MAX_ACTIVE_GRANTS,
        }


def secure_action_registry(hass) -> SecureNotificationActionRegistry:
    domain_data = hass.data.setdefault("home_alarm", {})
    registry = domain_data.get("secure_notification_actions")
    if not isinstance(registry, SecureNotificationActionRegistry):
        registry = SecureNotificationActionRegistry()
        domain_data["secure_notification_actions"] = registry
    return registry
