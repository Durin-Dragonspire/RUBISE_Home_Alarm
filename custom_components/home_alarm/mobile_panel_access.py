"""The Configuration and Alarm history panels opened inside the RUBISE app.

Both panels are Home Assistant web panels. The app shows them in a web view,
signed in with its own Home Assistant token, so the same token also reaches
every RUBISE panel API. This module decides who may do that and enforces it:

* RUBISE **admin** profiles on active **personal** phones can see both panels;
  separate opt-ins allow **user** profiles to open each panel, never guests.
  The Home Assistant account is never trusted for this, because one
  account may be shared by several phones and the entrance alarm panel;
* ``ui_panels.app_access`` chooses ``all`` (eligible profiles open directly),
  ``elevation`` (default: confirm with the phone's own unlock, or the
  admin PIN when the phone has no screen lock) or ``disabled``;
* opening a panel creates a short server-side grant bound to the refresh
  token the app signed in with, the socket, the RUBISE principal and the device;
* every RUBISE panel API request made with the app's token needs that grant
  (``check_app_panel_request``); browser and Companion app sessions are
  never affected.
"""

from __future__ import annotations

import json
import time

from .const import DOMAIN

RUBISE_APP_CLIENT_ID = "https://rubise-home.web.app/"
APP_ACCESS_MODES = ("all", "elevation", "disabled")
DEFAULT_APP_ACCESS = "elevation"
ELEVATED_GRANT_SECONDS = 10 * 60
OPEN_GRANT_SECONDS = 30 * 60
PANELS = {"config": "/home-alarm", "history": "/alarm-history"}
PANEL_CHALLENGE_ACTION = "panel_access"
# Panel challenges never carry an alarm revision; the action keeps them apart
# from alarm actions signed with the same device key.
PANEL_CHALLENGE_REVISION = 0


class PanelAccessError(ValueError):
    def __init__(self, code: str):
        super().__init__(code)
        self.code = code


def app_access_mode(storage) -> str:
    panels = getattr(storage, "data", {}).get("ui_panels") if storage is not None else None
    mode = panels.get("app_access") if isinstance(panels, dict) else None
    return mode if mode in APP_ACCESS_MODES else DEFAULT_APP_ACCESS


def users_config_access_allowed(storage) -> bool:
    panels = getattr(storage, "data", {}).get("ui_panels") if storage is not None else None
    return isinstance(panels, dict) and panels.get("app_allow_users_config") is True


def users_history_access_allowed(storage) -> bool:
    panels = getattr(storage, "data", {}).get("ui_panels") if storage is not None else None
    return isinstance(panels, dict) and panels.get("app_allow_users_history") is True


def _user_version(user: dict) -> str:
    return json.dumps({key: user.get(key) for key in (
        "id", "enabled", "role", "pin_hash", "temporary_access",
    )}, sort_keys=True, default=str)


class MobilePanelAccess:
    """Visibility, elevation and grants for one app protocol."""

    def __init__(self, protocol, *, clock=time.monotonic):
        self.protocol = protocol
        self.hass = protocol.hass
        self.storage = protocol.storage
        self.devices = protocol.devices
        self._clock = clock
        self._grants: dict[str, dict] = {}
        self._policy_revision = 0

    # --- who may see the panels --------------------------------------------

    def _authority(self):
        authority = self.hass.data.get(DOMAIN, {}).get("profile_auth")
        if authority is None:
            raise PanelAccessError("profile_auth_unavailable")
        return authority

    def _device(self, profile_id: str, ha_user_id: str) -> dict:
        from .mobile_device_manager import role_controls_paused

        record = self.devices.require_for_connection(profile_id, ha_user_id)
        if (
            record.get("status") != "active"
            or record.get("usage_profile") != "personal"
            or role_controls_paused(record)
        ):
            raise PanelAccessError("panel_access_unavailable")
        return record

    def _eligible_user(self, user_id: str) -> dict | None:
        user = self.storage.find_user_by_id(user_id) if user_id else None
        if (
            not isinstance(user, dict)
            or user.get("role") not in (
                {"admin", "user"} if (users_config_access_allowed(self.storage)
                                      or users_history_access_allowed(self.storage)) else {"admin"}
            )
            or user.get("enabled", True) is False
            or not self.storage.evaluate_user_access_window(user).get("allowed")
        ):
            return None
        return user

    def _signed_in_user(self, connection, profile_id: str):
        try:
            principal = self._authority().require_connection(connection, profile_id=profile_id)
        except Exception:  # noqa: BLE001 - an unbound socket has no principal
            return None, None
        return principal, self._eligible_user(getattr(principal, "user_id", ""))

    def _has_device_unlock(self, record: dict) -> bool:
        stored = self.devices.data.get("devices", {}).get(record.get("device_id"), {})
        key = stored.get("action_key") if isinstance(stored, dict) else None
        return isinstance(key, dict) and key.get("authentication_required") is True

    def _policy_digest(self) -> str:
        users = self.storage.data.get("users", [])
        if isinstance(users, dict):
            users = list(users.values())
        return json.dumps({"revision": self._policy_revision,
                           "mode": app_access_mode(self.storage),
                           "allow_users_config": users_config_access_allowed(self.storage),
                           "allow_users_history": users_history_access_allowed(self.storage),
                           "history_enabled": self.storage.data.get("ui_panels", {}).get("history_panel_enabled") is True,
                           "users": sorted(
            _user_version(user) for user in users
            if isinstance(user, dict) and user.get("role") in {"admin", "user"}
        )}, sort_keys=True)

    def _user_panel_allowed(self, user: dict, panel: str) -> bool:
        return user.get("role") == "admin" or (
            user.get("role") == "user" and (
                users_config_access_allowed(self.storage) if panel == "config"
                else users_history_access_allowed(self.storage)
            )
        )

    def _panel_state(self, panel: str, connection) -> str:
        if panel == "config":
            user = getattr(connection, "user", None)
            if not getattr(user, "is_admin", False):
                # Home Assistant itself only serves the panel to its admins.
                return "ha_account_not_admin"
            entry = self.hass.data.get(DOMAIN, {}).get("config_entry")
            options = getattr(entry, "options", {}) or {}
            if options.get("show_config_panel", True) is False:
                return "panel_hidden"
            return "available"
        panels = self.storage.data.get("ui_panels")
        enabled = isinstance(panels, dict) and panels.get("history_panel_enabled") is True
        return "available" if enabled else "not_enabled"

    def status(self, profile_id: str, ha_user_id: str, connection) -> dict:
        mode = app_access_mode(self.storage)
        try:
            record = self._device(profile_id, ha_user_id)
        except PanelAccessError:
            return {"visible": False, "mode": mode}
        _principal, user = self._signed_in_user(connection, profile_id)
        if mode == "disabled" or user is None:
            # Never describe the panels to a profile that cannot open them.
            return {"visible": False, "mode": mode}
        methods = []
        if mode == "elevation":
            methods = (["device_unlock"] if self._has_device_unlock(record) else []) + ["admin_pin"]
        return {
            "visible": True,
            "mode": mode,
            "panels": {panel: {"state": (
                "admin_required" if not self._user_panel_allowed(user, panel)
                else self._panel_state(panel, connection)
            )} for panel in PANELS},
            "elevation_methods": methods,
            "admin_password_accepted": "admin_pin" in methods,
            "grant": self._grant_view(getattr(connection, "refresh_token_id", None), connection),
        }

    # --- elevation -----------------------------------------------------------

    def _open_context(self, profile_id: str, ha_user_id: str, connection):
        mode = app_access_mode(self.storage)
        if mode == "disabled":
            raise PanelAccessError("panel_access_disabled")
        record = self._device(profile_id, ha_user_id)
        principal, user = self._signed_in_user(connection, profile_id)
        if user is None:
            raise PanelAccessError("panel_access_admin_required")
        return mode, record, principal, user

    def challenge(self, profile_id: str, ha_user_id: str, connection) -> dict:
        from .mobile_secure_actions import authority_for

        mode, record, _principal, _user = self._open_context(profile_id, ha_user_id, connection)
        if mode != "elevation" or not self._has_device_unlock(record):
            raise PanelAccessError("device_unlock_unavailable")
        return authority_for(self.devices).issue(
            record=record,
            ha_user_id=ha_user_id,
            server_generation=self.devices.server_generation,
            alarm_revision=PANEL_CHALLENGE_REVISION,
            action=f"{PANEL_CHALLENGE_ACTION}:{id(connection)}",
        )

    async def _verify_proof(self, record: dict, principal, ha_user_id: str, proof: dict, connection) -> str:
        method = proof.get("method") if isinstance(proof, dict) else None
        if method == "device_unlock":
            if not self._has_device_unlock(record):
                raise PanelAccessError("device_unlock_unavailable")
            from .mobile_secure_actions import authority_for

            reason = authority_for(self.devices).verify(
                record=record,
                ha_user_id=ha_user_id,
                server_generation=self.devices.server_generation,
                alarm_revision=PANEL_CHALLENGE_REVISION,
                action=f"{PANEL_CHALLENGE_ACTION}:{id(connection)}",
                authorization={
                    "challenge_id": proof.get("challenge_id"),
                    "signature": proof.get("signature"),
                },
            )
            if reason is not None:
                raise PanelAccessError(reason)
            return method
        if method == "admin_pin":
            from .mobile_admin_access import AdminAccessError, admin_access_for

            pin = proof.get("pin")
            if not isinstance(pin, str) or not 1 <= len(pin) <= 128:
                raise PanelAccessError("invalid_credential")
            access = admin_access_for(self.protocol)
            try:
                await access.verify_admin_secret(
                    self._authority(), principal, ha_user_id, pin,
                    attempted_action="app_panel_access",
                )
            except AdminAccessError as error:
                raise PanelAccessError(error.code) from error
            return method
        raise PanelAccessError("panel_access_proof_required")

    async def open(self, profile_id: str, ha_user_id: str, connection, *, panel: str,
                   proof: dict | None = None) -> dict:
        if panel not in PANELS:
            raise PanelAccessError("unknown_panel")
        mode, record, principal, user = self._open_context(profile_id, ha_user_id, connection)
        policy = self._policy_digest()
        security_epoch = int(record.get("security_epoch", 0) or 0)
        if not self._user_panel_allowed(user, panel) or self._panel_state(panel, connection) != "available":
            raise PanelAccessError("panel_unavailable")
        refresh_token_id = str(getattr(connection, "refresh_token_id", "") or "")
        if not refresh_token_id:
            raise PanelAccessError("panel_access_unavailable")
        current = self.grant(refresh_token_id, connection)
        if current and current["profile_id"] != profile_id:
            current = None
        if mode == "elevation" and (proof or current is None):
            # A fresh proof always restarts the ten minutes ("Stay signed in").
            method = await self._verify_proof(record, principal, ha_user_id, proof or {}, connection)
            expires_at = self._clock() + ELEVATED_GRANT_SECONDS
        elif mode == "elevation":
            # Switching between the two panels keeps the running grant's time.
            method, expires_at = current["method"], current["expires_at"]
        else:
            # Eligible profiles open directly; reopening renews silently.
            method = "admin_profile" if user.get("role") == "admin" else "user_profile"
            expires_at = self._clock() + OPEN_GRANT_SECONDS
        # PIN verification awaits storage: recheck authority before minting a grant.
        mode_now, record_now, principal_now, user_now = self._open_context(
            profile_id, ha_user_id, connection)
        if (mode_now != mode or self._policy_digest() != policy or principal_now.user_id != principal.user_id
                or int(record_now.get("security_epoch", 0) or 0) != security_epoch
                or self._panel_state(panel, connection) != "available"):
            raise PanelAccessError("panel_access_session_changed")
        user = user_now
        connection_id = id(connection)
        self._grants[refresh_token_id] = {
            "panel": panel,
            "expires_at": expires_at,
            "mode": mode,
            "method": method,
            "profile_id": profile_id,
            "device_id": record["device_id"],
            "security_epoch": security_epoch,
            "principal_user_id": str(user.get("id") or ""),
            "principal_version": _user_version(user),
            "connection_id": connection_id,
            "connection": connection,
            "policy": self._policy_digest(),
        }
        subscriptions = getattr(connection, "subscriptions", None)
        if isinstance(subscriptions, dict):
            # Closing the socket ends the panel session with it.
            def _end() -> None:
                if self._grants.get(refresh_token_id, {}).get("connection_id") == connection_id:
                    self._grants.pop(refresh_token_id, None)

            subscriptions[f"panel_access:{profile_id}"] = _end
        return {"url_path": PANELS[panel], **self._grant_view(refresh_token_id)}

    def close(self, profile_id: str, ha_user_id: str, connection) -> dict:
        self.devices.require_for_connection(profile_id, ha_user_id)
        refresh_token_id = str(getattr(connection, "refresh_token_id", "") or "")
        grant = self._grants.get(refresh_token_id)
        if grant and grant["profile_id"] == profile_id and grant["connection_id"] == id(connection):
            self._grants.pop(refresh_token_id, None)
        return {"active": False}

    def revoke_profile(self, profile_id: str) -> None:
        for token_id, grant in tuple(self._grants.items()):
            if grant["profile_id"] == profile_id:
                self._grants.pop(token_id, None)

    def revoke_connection(self, connection) -> None:
        for token_id, grant in tuple(self._grants.items()):
            if grant["connection"] is connection:
                self._grants.pop(token_id, None)

    def revoke_all(self) -> None:
        self._grants.clear()

    def policy_changed(self) -> None:
        # A policy change followed by a reversal must not restore an old grant,
        # or authorize an elevation that was still awaiting PIN verification.
        self._policy_revision += 1
        self.revoke_all()

    async def renew(self, profile_id: str, ha_user_id: str, connection, *, panel: str,
                    proof: dict | None = None) -> dict:
        if app_access_mode(self.storage) == "elevation" and not proof:
            raise PanelAccessError("panel_access_proof_required")
        return await self.open(profile_id, ha_user_id, connection, panel=panel, proof=proof)

    # --- grants --------------------------------------------------------------

    def _grant_valid(self, grant: dict) -> bool:
        if grant["expires_at"] <= self._clock():
            return False
        if grant["policy"] != self._policy_digest():
            return False
        principal, _user = self._signed_in_user(grant["connection"], grant["profile_id"])
        if principal is None or principal.user_id != grant["principal_user_id"]:
            return False
        mode = app_access_mode(self.storage)
        if mode == "disabled" or (mode == "elevation" and grant["mode"] != "elevation"):
            return False
        record = self.devices.data.get("devices", {}).get(grant["device_id"])
        if (
            not isinstance(record, dict)
            or record.get("status") != "active"
            or record.get("usage_profile") != "personal"
            or record.get("profile_id") != grant["profile_id"]
            or (record.get("role_request") or {}).get("status") == "pending_approval"
            or int(record.get("security_epoch", 0) or 0) != grant["security_epoch"]
        ):
            return False
        user = self._eligible_user(grant["principal_user_id"])
        return (user is not None and _user_version(user) == grant["principal_version"]
                and self._user_panel_allowed(user, grant["panel"])
                and self._panel_state(grant["panel"], grant["connection"]) == "available")

    def grant(self, refresh_token_id, connection=None) -> dict | None:
        grant = self._grants.get(str(refresh_token_id or ""))
        if grant is None:
            return None
        if connection is not None and grant["connection_id"] != id(connection):
            return None
        if not self._grant_valid(grant):
            self._grants.pop(str(refresh_token_id), None)
            return None
        return grant

    def _grant_view(self, refresh_token_id, connection=None) -> dict:
        grant = self.grant(refresh_token_id, connection)
        if grant is None:
            return {"active": False}
        return {
            "active": True,
            "mode": grant["mode"],
            "method": grant["method"],
            "expires_in": max(0, int(grant["expires_at"] - self._clock())),
        }


def service_for(protocol) -> MobilePanelAccess:
    service = getattr(protocol, "_rubise_panel_access", None)
    if service is None:
        service = MobilePanelAccess(protocol)
        protocol._rubise_panel_access = service
    return service


def revoke_connection_panel_access(hass, connection) -> None:
    protocol = getattr(hass, "data", {}).get(DOMAIN, {}).get("mobile_protocol_manager")
    service = getattr(protocol, "_rubise_panel_access", None)
    if service is not None:
        service.revoke_connection(connection)


def revoke_profile_panel_access(hass, profile_id: str) -> None:
    protocol = getattr(hass, "data", {}).get(DOMAIN, {}).get("mobile_protocol_manager")
    service = getattr(protocol, "_rubise_panel_access", None)
    if service is not None:
        service.revoke_profile(profile_id)


def revoke_panel_access_policy(hass) -> None:
    protocol = getattr(hass, "data", {}).get(DOMAIN, {}).get("mobile_protocol_manager")
    service = getattr(protocol, "_rubise_panel_access", None)
    if service is not None:
        service.policy_changed()


def is_rubise_app_request(hass, request) -> bool:
    token_id = request.get("hass_refresh_token_id") if hasattr(request, "get") else None
    if not token_id:
        return False
    getter = getattr(getattr(hass, "auth", None), "async_get_refresh_token", None)
    token = getter(token_id) if callable(getter) else None
    return getattr(token, "client_id", None) == RUBISE_APP_CLIENT_ID


def check_app_panel_request(hass, request, *, panel: str = "config") -> str | None:
    """None when allowed, otherwise the error code for a RUBISE app request."""
    if not is_rubise_app_request(hass, request):
        return None
    domain = getattr(hass, "data", {}).get(DOMAIN, {})
    if app_access_mode(domain.get("storage")) == "disabled":
        return "rubise_app_panel_access_disabled"
    protocol = domain.get("mobile_protocol_manager")
    if protocol is None:
        return "rubise_app_panel_access_required"
    grant = service_for(protocol).grant(request.get("hass_refresh_token_id"))
    if grant is None or (grant["panel"] != "config" and panel != "history"):
        return "rubise_app_panel_access_required"
    return None


def wrap_app_panel_access_view_class(view_cls: type) -> type:
    """Require a panel grant for RUBISE panel APIs called with the app's token.

    Applied last, so a refused app request never reaches Config Lock (and
    never spends a lock attempt). Views the app calls natively set
    ``rubise_app_native = True``.
    """
    import functools

    if getattr(view_cls, "rubise_app_native", False) or view_cls.__dict__.get("_rubise_app_gate", False):
        return view_cls
    url = getattr(view_cls, "url", "")
    history_view = url.startswith("/api/home_alarm/history/") or url in {
        "/api/home_alarm/timeline", "/api/home_alarm/triggers",
        "/api/home_alarm/activity", "/api/home_alarm/user_activity",
        "/api/home_alarm/sensor_stats",
    }
    for method_name in ("get", "post", "put", "patch", "delete", "head", "options"):
        original = getattr(view_cls, method_name, None)
        if original is None:
            continue

        @functools.wraps(original)
        async def gated(self, request, *args, __original=original, **kwargs):
            code = check_app_panel_request(request.app["hass"], request,
                                          panel="history" if history_view else "config")
            if code is not None:
                from aiohttp import web

                return web.json_response(
                    {"error": code, "message": "Open this panel from the RUBISE app Tools screen."},
                    status=403,
                )
            return await __original(self, request, *args, **kwargs)

        setattr(view_cls, method_name, gated)
    view_cls._rubise_app_gate = True
    return view_cls
