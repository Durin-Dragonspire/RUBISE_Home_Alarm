"""Send to phones through the household's own Firebase project, with no gateway.

HA signs its own short-lived Google access token with the service-account key
the admin gave it, then calls FCM HTTP v1 directly. Only PyJWT, cryptography and
aiohttp are used, which Home Assistant already ships.
"""
from __future__ import annotations

import asyncio
from email.utils import parsedate_to_datetime
from datetime import datetime, timezone
import json
import re
import time

SCOPE = "https://www.googleapis.com/auth/firebase.messaging"
TOKEN_LIFETIME = 3600
# No phone has this token. FCM refuses it only after it accepted the key.
CHECK_TOKEN = "rubise-settings-check"
TOKEN_MARGIN = 300
# aiohttp's errors for a connection that failed, matched by name so this
# module needs no aiohttp import; subclasses such as a DNS or certificate
# failure count too.
_UNREACHABLE = frozenset({"ClientConnectorError", "ClientConnectionError", "ServerDisconnectedError"})


def unreachable(error):
    """Whether ``error`` is aiohttp failing to reach the push server."""
    return any(kind.__name__ in _UNREACHABLE for kind in type(error).__mro__)


def outcome(status, *, retry_after=None):
    result = {"status": status, "device_receipt": False}
    if retry_after is not None:
        result["retry_after_seconds"] = retry_after
    return result


def _retry_after(value):
    delay = 60
    try:
        delay = max(60, int(value or "60"))
    except ValueError:
        try:
            delay = max(60, int((parsedate_to_datetime(value) - datetime.now(timezone.utc)).total_seconds()))
        except (TypeError, ValueError, OverflowError):
            pass
    return min(delay, 86400)


def classify(status, body, retry_after, project_id):
    """FCM's answer in the delivery vocabulary HA already records."""
    if status == 200:
        name = body.get("name") if isinstance(body, dict) else None
        if isinstance(name, str) and re.fullmatch(
                r"projects/" + re.escape(project_id) + r"/messages/[A-Za-z0-9%_:.-]{1,256}", name):
            return outcome("accepted_by_fcm")
        return outcome("provider_outcome_unknown")
    error = body.get("error", {}) if isinstance(body, dict) else {}
    details = error.get("details", []) if isinstance(error, dict) else []
    code = next((item.get("errorCode") for item in details if isinstance(item, dict)
                 and item.get("@type") == "type.googleapis.com/google.firebase.fcm.v1.FcmError"),
                None) if isinstance(details, list) else None
    if code == "UNREGISTERED" or status == 404:
        return outcome("invalid_destination")
    if code == "SENDER_ID_MISMATCH":
        return outcome("sender_project_mismatch")
    if status in (401, 403):
        return outcome("provider_auth_error")
    if status == 400:
        return outcome("payload_invalid")
    if status == 429 or status >= 500:
        return outcome("provider_temporarily_unavailable", retry_after=_retry_after(retry_after))
    return outcome("provider_rejected")


class FirebaseCheckError(ValueError):
    """Why the household's Firebase settings can't be used: ``str()`` is a
    machine code the panel explains."""


async def check_settings(session, home):
    """Ask Google whether ``home`` may send, before it replaces a working key.

    Signs in with the key and has FCM validate, but not send, a message.
    Raises ``FirebaseCheckError``: ``home_firebase_refused`` or, when Google
    gave no verdict, ``home_firebase_unreachable``."""
    sender = HomeFirebaseSender(session, lambda: home)
    try:
        token = await sender.access_token(home)
    except PermissionError as error:
        raise FirebaseCheckError(
            "home_firebase_refused" if error.args[1:] and error.args[1] in (400, 401, 403)
            else "home_firebase_unreachable") from None
    except Exception:
        raise FirebaseCheckError("home_firebase_unreachable") from None
    try:
        async with asyncio.timeout(15):
            async with session().post(
                    f"https://fcm.googleapis.com/v1/projects/{home['project_id']}/messages:send",
                    json={"validate_only": True, "message": {"token": CHECK_TOKEN, "data": {"check": "1"}}},
                    allow_redirects=False,
                    headers={"Authorization": f"Bearer {token}", "Accept": "application/json"}) as response:
                status = response.status
    except Exception:
        raise FirebaseCheckError("home_firebase_unreachable") from None
    if status in (401, 403):
        raise FirebaseCheckError("home_firebase_refused")
    # 400 and 404 are about the made-up token, so the key itself works.
    if status not in (200, 400, 404):
        raise FirebaseCheckError("home_firebase_unreachable")


class HomeFirebaseSender:
    def __init__(self, session, settings, clock=time.time):
        """``session`` is a callable returning an aiohttp session; ``settings``
        returns the household's own Firebase settings or None."""
        self.session, self.settings, self.clock = session, settings, clock
        self.token, self.token_expires, self.token_owner = None, 0, None
        self.lock = asyncio.Lock()

    async def _read(self, response, maximum=16384):
        data = bytearray()
        async for chunk in response.content.iter_chunked(4096):
            data.extend(chunk)
            if len(data) > maximum:
                return {}
        try:
            value = json.loads(data)
        except (ValueError, UnicodeError):
            return {}
        return value if isinstance(value, dict) else {}

    async def access_token(self, home):
        import jwt
        owner = (home["project_id"], home["client_email"], home["private_key_id"])
        async with self.lock:
            now = int(self.clock())
            if self.token and self.token_owner == owner and self.token_expires - TOKEN_MARGIN > now:
                return self.token
            assertion = jwt.encode(
                {"iss": home["client_email"], "scope": SCOPE, "aud": home["token_uri"],
                 "iat": now, "exp": now + TOKEN_LIFETIME},
                home["private_key"], algorithm="RS256", headers={"kid": home["private_key_id"]})
            async with asyncio.timeout(10):
                async with self.session().post(
                        home["token_uri"], allow_redirects=False,
                        data={"grant_type": "urn:ietf:params:oauth:grant-type:jwt-bearer", "assertion": assertion},
                        headers={"Accept": "application/json"}) as response:
                    body = await self._read(response)
            token, lifetime = body.get("access_token"), body.get("expires_in")
            if (response.status != 200 or not isinstance(token, str) or not 16 <= len(token) <= 4096
                    or type(lifetime) is not int or lifetime <= TOKEN_MARGIN):
                raise PermissionError("home_firebase_token_unavailable", response.status)
            self.token, self.token_expires, self.token_owner = token, now + min(lifetime, TOKEN_LIFETIME), owner
            return token

    async def send(self, destination, data, *, priority, ttl, collapse=None):
        home = self.settings()
        if not home:
            return outcome("forwarding_paused")
        try:
            token = await self.access_token(home)
        except Exception:
            # No message left HA; nothing reached Firebase.
            return outcome("provider_auth_error", retry_after=60)
        android = {"priority": "high" if priority == "high" else "normal", "ttl": f"{max(1, int(ttl))}s"}
        if collapse:
            android["collapse_key"] = collapse
        message = {"message": {"token": destination, "data": data, "android": android}}
        try:
            async with asyncio.timeout(15):
                async with self.session().post(
                        f"https://fcm.googleapis.com/v1/projects/{home['project_id']}/messages:send",
                        json=message, allow_redirects=False,
                        headers={"Authorization": f"Bearer {token}", "Accept": "application/json"}) as response:
                    body = await self._read(response)
                    if response.status in (401, 403):
                        # A revoked or rotated key: sign again next time.
                        self.token = None
                    return classify(response.status, body, response.headers.get("retry-after"), home["project_id"])
        except TimeoutError:
            return outcome("provider_outcome_unknown")
        except Exception as error:
            if unreachable(error):
                return outcome("provider_temporarily_unavailable", retry_after=60)
            return outcome("provider_outcome_unknown")
