"""Short live test that shows who a scan belongs to without acting on it."""
from __future__ import annotations

import time
from typing import Any
from uuid import uuid4

from homeassistant.util.dt import utcnow

TEST_SECONDS = 120
# The open dialog asks for status every second. A closed browser stops asking.
STATUS_LOST_SECONDS = 10
# A finger that stays on the module reports several times.
REPEAT_SECONDS = 2
MAX_RESULTS = 10


class CredentialScanTest:
    """One in-memory test for one reader. A restart always ends it."""

    def __init__(self, *, clock=time.monotonic) -> None:
        self._clock = clock
        self._session: dict[str, Any] | None = None

    def start(self, reader_id: str) -> dict[str, Any]:
        now = self._clock()
        self._session = {
            "test_id": uuid4().hex,
            "reader_id": reader_id,
            "active": True,
            "end_reason": None,
            "expires": now + TEST_SECONDS,
            "seen": now,
            "results": [],
            "sequence": 0,
        }
        return self.public_state(self._session["test_id"])

    @property
    def active(self) -> bool:
        session = self._session
        if not session or not session["active"]:
            return False
        now = self._clock()
        if now >= session["expires"]:
            self.end("expired")
        elif now - session["seen"] >= STATUS_LOST_SECONDS:
            self.end("dialog_closed")
        return session["active"]

    def covers(self, reader_id: Any) -> bool:
        return self.active and str(reader_id or "") == self._session["reader_id"]

    def end(self, reason: str) -> bool:
        session = self._session
        if not session or not session["active"]:
            return False
        session["active"] = False
        session["end_reason"] = reason
        return True

    def matches(self, test_id: str) -> bool:
        return bool(self._session and self._session["test_id"] == test_id)

    def touch(self, test_id: str) -> None:
        """Keep the test alive while its own dialog is open."""
        if self.active and self.matches(test_id):
            self._session["seen"] = self._clock()

    def record(self, result: dict[str, Any]) -> None:
        session = self._session
        if not session or not session["active"]:
            return
        now = self._clock()
        previous = session["results"][0] if session["results"] else None
        if (
            previous
            and now - session.get("last_result", 0) < REPEAT_SECONDS
            and all(previous.get(key) == value for key, value in result.items())
        ):
            return
        session["last_result"] = now
        session["sequence"] += 1
        session["results"].insert(0, {
            "sequence": session["sequence"],
            "ts": utcnow().isoformat(timespec="seconds"),
            **result,
        })
        del session["results"][MAX_RESULTS:]

    def public_state(self, test_id: str) -> dict[str, Any]:
        """Return one dialog's own test, never another administrator's."""
        active = self.active
        if not self.matches(test_id):
            return {
                "test_id": None, "active": False, "end_reason": "not_found",
                "reader_id": None, "remaining_seconds": 0, "results": [],
            }
        session = self._session
        return {
            "test_id": session["test_id"],
            "active": active,
            "end_reason": session["end_reason"],
            "reader_id": session["reader_id"],
            "remaining_seconds": max(0, round(session["expires"] - self._clock())) if active else 0,
            "results": [dict(result) for result in session["results"]],
        }
