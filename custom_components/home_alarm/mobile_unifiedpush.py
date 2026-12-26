"""Send to phones through UnifiedPush, so no Google service carries the alert.

The phone registers with a UnifiedPush distributor (for example ntfy) and tells
HA the address it received. HA posts the same end-to-end encrypted envelope it
would give Firebase; the push server only ever sees ciphertext.
"""
from __future__ import annotations

import asyncio

from .mobile_cloud_protocol import canonical
from .mobile_home_firebase import _retry_after, outcome, unreachable
from .mobile_push_services import unifiedpush_endpoint


class UnifiedPushSender:
    def __init__(self, session):
        """``session`` is a callable returning an aiohttp session."""
        self.session = session

    async def send(self, destination, data, *, priority, ttl, collapse=None):
        try:
            unifiedpush_endpoint(destination)
        except ValueError:
            return outcome("invalid_destination")
        headers = {"Content-Type": "application/json", "TTL": str(max(1, int(ttl))),
                   "Urgency": "high" if priority == "high" else "normal"}
        if collapse:
            headers["Topic"] = collapse
        try:
            async with asyncio.timeout(10):
                async with self.session().post(destination, data=canonical(data), headers=headers,
                                               allow_redirects=False) as response:
                    status = response.status
                    retry_after = response.headers.get("retry-after")
        except TimeoutError:
            return outcome("provider_outcome_unknown")
        except Exception as error:
            if unreachable(error):
                return outcome("provider_temporarily_unavailable", retry_after=60)
            return outcome("provider_outcome_unknown")
        if 200 <= status < 300:
            return outcome("accepted_by_push_server")
        if status in (404, 410):
            return outcome("invalid_destination")
        if status == 413:
            return outcome("payload_too_large")
        if status == 400:
            return outcome("payload_invalid")
        if status in (401, 403):
            return outcome("provider_auth_error")
        if status == 429 or status >= 500:
            return outcome("provider_temporarily_unavailable", retry_after=_retry_after(retry_after))
        return outcome("provider_rejected")
