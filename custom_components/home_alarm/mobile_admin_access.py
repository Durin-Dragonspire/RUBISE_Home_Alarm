"""Admin access for the RUBISE app, shared by every app tool.

A phone may get ten minutes of administrator access to edit things only an
administrator may change (other people's Phone Departure rules, recipes). It
is proven with, in order of what the server allows:

* Config Lock on: exactly what the panel would accept (an admin PIN and/or the
  Config Lock password), through the lock's own lockout;
* Config Lock off: an administrator's alarm PIN.

Wherever ``admin_pin`` is accepted, any administrator's app password is too
(``admin_password_accepted``). The method keeps its name because released apps
don't know another one. ``own_credential``, the signed-in administrator's own
password, remains for them.

The grant lives only on the server, bound to the socket and the signed-in
RUBISE user, and is re-checked on every use. It never creates, renews or
replaces a session and never touches the device registration.

An Alarm Panel may also get a grant, only with an admin credential or Config Lock,
for registering credentials at the panel. Such a grant is marked
``shared_terminal`` and is invisible to every other tool unless it asks for it
with ``include_shared``, so one typed on a panel never opens household
history, absences, recipes or Phone Departure there.
"""

from __future__ import annotations

import json
import time
from datetime import datetime, timezone

from .const import DOMAIN, is_password_shaped
from .pin_checks import async_prime_pin

ELEVATION_TTL_SECONDS = 10 * 60


class AdminAccessError(ValueError):
    def __init__(self, code: str):
        super().__init__(code)
        self.code = code


def is_pin_shaped(credential: str) -> bool:
    """A new app password is never only digits, so 12 or fewer digits are a PIN."""
    return credential.isascii() and credential.isdigit() and len(credential) <= 12


def _utc_now() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="seconds")


class MobileAdminAccess:
    """Server-side admin grants for app connections."""

    def __init__(self, protocol, *, clock=time.monotonic, error=AdminAccessError):
        self.protocol = protocol
        self.hass = protocol.hass
        self.storage = protocol.storage
        self._clock = clock
        self._error = error
        self._grants: dict[tuple[str, str], dict] = {}

    def _authority(self):
        authority = self.hass.data.get(DOMAIN, {}).get("profile_auth")
        if authority is None:
            raise self._error("profile_auth_unavailable")
        return authority

    def _principal(self, connection, profile_id: str):
        try:
            return self._authority().require_connection(connection, profile_id=profile_id)
        except Exception:  # noqa: BLE001 - an unbound socket simply has no principal
            return None

    def _admin_version(self, user: dict) -> str:
        return json.dumps({
            **{key: user.get(key) for key in ("id", "enabled", "role", "pin_hash", "temporary_access")},
            "app_password": self._authority().admin_credential_version(user["id"]),
        }, sort_keys=True, default=str)

    def _lock_methods(self) -> list[str]:
        from .config_lock import config_lock_methods

        return config_lock_methods(self.storage)

    def _lock_policy(self) -> str:
        from .config_lock import config_lock_policy_digest

        return config_lock_policy_digest(self.storage)

    def methods(self, principal=None) -> list[str]:
        lock = self._lock_methods()
        if lock:
            return ["config_lock_password" if item == "password" else item for item in lock]
        methods = ["admin_pin"]
        user = self.storage.find_user_by_id(principal.user_id) if principal is not None else None
        if isinstance(user, dict) and user.get("role") == "admin" and user.get("enabled", True):
            methods.append("own_credential")
        return methods

    def admin_password_accepted(self) -> bool:
        """An administrator's app password works in place of ``admin_pin``."""
        return "admin_pin" in self.methods()

    def methods_for(self, connection, profile_id: str) -> list[str]:
        return self.methods(self._principal(connection, profile_id) if connection is not None else None)

    def _grant_valid(self, grant: dict, profile_id: str, device_id: str, connection) -> bool:
        if grant["expires_at"] <= self._clock():
            return False
        if connection is not None:
            if grant["connection_id"] != id(connection):
                return False
            principal = self._principal(connection, profile_id)
            if principal is None or principal.user_id != grant["principal_user_id"]:
                return False
        record = self.protocol.devices.data.get("devices", {}).get(device_id)
        if not isinstance(record, dict) or record.get("status") != "active" or (
            int(record.get("security_epoch", 0) or 0) != grant["security_epoch"]
        ):
            return False
        if self._lock_policy() != grant["policy"]:
            return False
        if grant["admin_user_id"]:
            admin = self.storage.find_user_by_id(grant["admin_user_id"])
            try:
                version = self._admin_version(admin) if isinstance(admin, dict) else None
            except Exception:  # noqa: BLE001 - an unreadable account proves nothing
                return False
            if (
                not isinstance(admin, dict)
                or admin.get("role") != "admin"
                or version != grant["admin_version"]
                or not self.storage.evaluate_user_access_window(admin).get("allowed")
            ):
                return False
        return True

    def grant(self, profile_id: str, device_id: str, connection=None, *,
              include_shared: bool = False) -> dict | None:
        key = (profile_id, device_id)
        grant = self._grants.get(key)
        if not grant:
            return None
        if grant.get("shared_terminal") and not include_shared:
            return None
        if not self._grant_valid(grant, profile_id, device_id, connection):
            # Another socket's view never ends this one's access.
            if connection is None or grant["connection_id"] == id(connection) or grant["expires_at"] <= self._clock():
                self._grants.pop(key, None)
            return None
        return grant

    def view(self, profile_id: str, device_id: str, connection, *,
             include_shared: bool = False) -> dict:
        grant = self.grant(profile_id, device_id, connection, include_shared=include_shared)
        if not grant:
            return {"active": False}
        return {
            "active": True,
            "method": grant["method"],
            "remaining_seconds": max(0, int(grant["expires_at"] - self._clock())),
        }

    async def elevate(self, profile_id: str, ha_user_id: str, connection, record: dict, *,
                      method: str, credential: str) -> dict:
        """Grant admin access for an already validated active device.

        Personal phones get an ordinary grant. An Alarm Panel has no person
        signed in, so it may only use an admin credential or Config Lock, and its
        grant is marked for the tools that accept panels.
        """
        if not isinstance(credential, str) or not credential or len(credential) > 256:
            raise self._error("invalid_credential")
        authority = self._authority()
        principal = authority.require_connection(connection, profile_id=profile_id)
        shared = getattr(principal, "scope", "") == "shared_terminal"
        admin = await self.verify(principal, ha_user_id, method=method, credential=credential)
        key = (profile_id, record["device_id"])
        connection_id = id(connection)
        self._grants[key] = {
            "expires_at": self._clock() + ELEVATION_TTL_SECONDS,
            "method": method,
            # For the audit: what was typed, without a new method on the wire.
            "proof": ("admin_password" if method == "admin_pin" and not is_pin_shaped(credential)
                      else method),
            "admin_user_id": str(admin.get("id") or "") if isinstance(admin, dict) else "",
            "admin_version": self._admin_version(admin) if isinstance(admin, dict) else "",
            "principal_user_id": principal.user_id,
            "security_epoch": int(record.get("security_epoch", 0) or 0),
            "policy": self._lock_policy(),
            "connection_id": connection_id,
            "shared_terminal": shared,
        }
        subscriptions = getattr(connection, "subscriptions", None)
        if isinstance(subscriptions, dict):
            # Closing the socket ends admin access with it, never a newer grant.
            def _end() -> None:
                if self._grants.get(key, {}).get("connection_id") == connection_id:
                    self._grants.pop(key, None)

            subscriptions[f"phone_departure_elevation:{profile_id}"] = _end
        return self.view(profile_id, record["device_id"], connection, include_shared=shared)

    async def verify(self, principal, ha_user_id: str, *, method: str, credential: str,
                     attempted_action: str = "phone_departure_admin") -> dict | None:
        """Check an administrator credential once, without granting anything.

        Returns the administrator, or None for the shared Config Lock password.
        """
        if not isinstance(credential, str) or not credential or len(credential) > 256:
            raise self._error("invalid_credential")
        authority = self._authority()
        shared = getattr(principal, "scope", "") == "shared_terminal"
        allowed = self.methods(None if shared else principal)
        if method not in allowed:
            if "config_lock_password" in allowed and "admin_pin" not in allowed:
                raise self._error("config_lock_password_required")
            if method == "own_credential" and not self._lock_methods():
                raise self._error("phone_departure_admin_required")
            raise self._error("invalid_elevation_method")
        if self._lock_methods():
            return await self._verify_config_lock(authority, principal, ha_user_id, method, credential,
                                                  attempted_action=attempted_action)
        if method == "own_credential":
            await authority.async_reconfirm_credential(
                user_id=principal.user_id, ha_user_id=ha_user_id, credential=credential
            )
            return self.storage.find_user_by_id(principal.user_id)
        return await self.verify_admin_secret(authority, principal, ha_user_id, credential,
                                              attempted_action=attempted_action)

    @staticmethod
    def _throttle_id(principal) -> str:
        """Whose step-up throttle a guess is charged to.

        A panel has no person signed in, so its guesses go to a bucket of
        its own instead of one shared by every panel.
        """
        if getattr(principal, "scope", "") == "shared_terminal":
            return "shared_terminal:" + str(getattr(principal, "device_id", "") or "")
        return principal.user_id

    async def _verify_config_lock(self, authority, principal, ha_user_id: str, method: str, credential: str,
                                  *, attempted_action: str = "phone_departure_admin"):
        from .config_lock import async_authorize_config_lock_secret

        await authority.async_charge_step_up(user_id=self._throttle_id(principal), ha_user_id=ha_user_id)
        by_password = method == "admin_pin" and not is_pin_shaped(credential)
        found: dict = {}

        async def find_admin(secret: str) -> dict | None:
            admin = await authority.async_find_admin_by_password(secret, prefer_user_id=principal.user_id)
            if admin:
                found["version"] = self._admin_version(admin)
            return admin

        outcome = await async_authorize_config_lock_secret(
            self.storage, credential,
            "admin_pin" if method == "admin_pin" else "password",
            f"mobile_{attempted_action}_access",
            **({"find_admin_by_password": find_admin} if by_password else {}),
        )
        if not outcome.get("ok"):
            if outcome.get("error") == "config_lock_locked_out":
                raise self._error("config_lock_locked_out")
            raise self._error("invalid_credential")
        await authority.async_step_up_succeeded(self._throttle_id(principal))
        if by_password:
            # The password may have been changed while the lock was being saved.
            admin = self.storage.find_user_by_id((outcome.get("admin_user") or {}).get("id"))
            if not isinstance(admin, dict) or self._admin_version(admin) != found.get("version"):
                raise self._error("invalid_credential")
            return admin
        return outcome.get("admin_user")

    async def verify_admin_secret(self, authority, principal, ha_user_id: str, credential: str, *,
                                  attempted_action: str) -> dict:
        """An administrator's alarm PIN or app password, told apart by shape."""
        if not isinstance(credential, str) or not credential:
            raise self._error("invalid_credential")
        if is_pin_shaped(credential):
            return await self._verify_admin_pin(authority, principal, ha_user_id, credential,
                                                attempted_action=attempted_action)
        return await self._verify_admin_password(authority, principal, ha_user_id, credential,
                                                 attempted_action=attempted_action)

    async def _verify_admin_password(self, authority, principal, ha_user_id: str, password: str, *,
                                     attempted_action: str) -> dict:
        """Any administrator's app password, limited by the app sign-in throttle.

        It never touches the keypad lockout: a password isn't a PIN, so a
        mistyped one must not keep the household from disarming. The guesses
        have a bucket of their own: the person signed in here can clear theirs
        with their own PIN, which must not buy more guesses at someone else's
        password.
        """
        if not is_password_shaped(password):
            raise self._error("invalid_credential")
        throttle_id = "admin_password:" + self._throttle_id(principal)
        await authority.async_charge_step_up(user_id=throttle_id, ha_user_id=ha_user_id)
        admin = await authority.async_find_admin_by_password(password, prefer_user_id=principal.user_id)
        if not admin:
            self.hass.bus.async_fire(
                "home_alarm_security_alert",
                {"event_type": "failed_pin", "reason": "admin_password",
                 "attempted_action": attempted_action, "ts": _utc_now()},
            )
            raise self._error("invalid_credential")
        version = self._admin_version(admin)
        await authority.async_step_up_succeeded(throttle_id)
        current = self.storage.find_user_by_id(admin.get("id"))
        if not isinstance(current, dict) or self._admin_version(current) != version:
            raise self._error("invalid_credential")
        return current

    async def _verify_admin_pin(self, authority, principal, ha_user_id: str, pin: str, *,
                                attempted_action: str) -> dict:
        """An administrator's alarm PIN typed on someone's phone.

        Unlike the keypad, a locked keypad is never bypassed remotely, and
        every guess is also charged to the app sign-in throttle of the person
        signed in on this phone. A PIN of a disabled or out-of-window admin
        is simply wrong, so the answer never reveals whose PIN it was.
        """
        storage = self.storage
        if storage.get_lockout_state().get("locked"):
            raise self._error("pin_locked")
        await authority.async_charge_step_up(user_id=self._throttle_id(principal), ha_user_id=ha_user_id)
        await async_prime_pin(storage, pin, "admins")
        if storage.get_lockout_state().get("locked"):
            raise self._error("pin_locked")
        admin = storage.find_authorized_admin_by_pin(pin)
        if not admin:
            result = await storage.record_failed_attempt()
            self.hass.bus.async_fire(
                "home_alarm_security_alert",
                {"event_type": "failed_pin", "attempted_action": attempted_action, "ts": _utc_now()},
            )
            if isinstance(result, tuple) and result and result[0]:
                self.hass.bus.async_fire(
                    "home_alarm_security_alert",
                    {"event_type": "lockout_triggered", "lock_duration_seconds": result[1], "ts": _utc_now()},
                )
            raise self._error("invalid_credential")
        await storage.record_successful_auth(admin)
        await authority.async_step_up_succeeded(self._throttle_id(principal))
        return admin

    def end(self, profile_id: str, device_id: str) -> dict:
        self._grants.pop((profile_id, device_id), None)
        return {"active": False}


def admin_access_for(protocol, *, clock=None, error=None) -> MobileAdminAccess:
    """One grant store per app protocol, shared by every app tool."""
    access = getattr(protocol, "_rubise_admin_access", None)
    if access is None:
        kwargs = {}
        if clock is not None:
            kwargs["clock"] = clock
        if error is not None:
            kwargs["error"] = error
        access = MobileAdminAccess(protocol, **kwargs)
        protocol._rubise_admin_access = access
    return access
