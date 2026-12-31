"""In-app Configuration/History panel access: visibility, elevation, grants, gate."""
from __future__ import annotations

import asyncio
import ast
import base64
import importlib.util
import sys
import types
import unittest
from pathlib import Path

from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import ec

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
PACKAGE = "_home_alarm_panel_access_test"


def _load(name: str):
    if PACKAGE not in sys.modules:
        package = types.ModuleType(PACKAGE)
        package.__path__ = [str(ROOT)]
        sys.modules[PACKAGE] = package
        manager = types.ModuleType(f"{PACKAGE}.mobile_device_manager")
        manager.role_controls_paused = lambda record: (record.get("role_request") or {}).get("status") == "pending_approval"
        sys.modules[f"{PACKAGE}.mobile_device_manager"] = manager
    full = f"{PACKAGE}.{name}"
    if full in sys.modules:
        return sys.modules[full]
    spec = importlib.util.spec_from_file_location(full, ROOT / f"{name}.py")
    module = importlib.util.module_from_spec(spec)
    sys.modules[full] = module
    spec.loader.exec_module(module)
    return module


panel_access = _load("mobile_panel_access")
secure_actions = _load("mobile_secure_actions")


class Clock:
    def __init__(self):
        self.now = 1000.0

    def __call__(self):
        return self.now


class FakeStorage:
    def __init__(self):
        self.data = {
            "ui_panels": {"history_panel_enabled": True, "app_access": "elevation"},
            "users": [
                {"id": "admin", "name": "Owner", "role": "admin", "enabled": True},
                {"id": "kid", "name": "Kid", "role": "user", "enabled": True},
            ],
        }
        self.failed = 0

    def find_user_by_id(self, user_id):
        return next((u for u in self.data["users"] if u["id"] == user_id), None)

    def evaluate_user_access_window(self, _user):
        return {"allowed": True}

    def get_lockout_state(self):
        return {"locked": False}

    def find_authorized_admin_by_pin(self, pin):
        return self.find_user_by_id("admin") if pin == "1234" else None

    async def record_failed_attempt(self):
        self.failed += 1
        return (False, 0)

    async def record_successful_auth(self, _user):
        return None


class FakeDevices:
    server_generation = "gen-1"

    def __init__(self, public_key_b64=None):
        record = {"device_id": "dev", "profile_id": "p1", "status": "active",
                  "usage_profile": "personal", "security_epoch": 3}
        if public_key_b64:
            record["action_key"] = {"algorithm": "ES256_DER", "public_key": public_key_b64,
                                    "authentication_required": True}
        self.data = {"devices": {"dev": record}}

    def require_for_connection(self, profile_id, _ha_user_id):
        record = self.data["devices"]["dev"]
        if record["profile_id"] != profile_id:
            raise ValueError("unknown_profile")
        return dict(record)


class FakeAuthority:
    def __init__(self, user_id="admin"):
        self.user_id = user_id

    def require_connection(self, _connection, *, profile_id):
        return types.SimpleNamespace(user_id=self.user_id, profile_id=profile_id)

    async def async_charge_step_up(self, **_):
        return None

    async def async_step_up_succeeded(self, _user_id):
        return None

    def admin_credential_version(self, _user_id):
        return "v1"

    async def async_find_admin_by_password(self, password, *, prefer_user_id=""):
        return {"id": "admin", "role": "admin", "enabled": True} if password == "admin password " + "x" * 40 else None


class FakeRefreshTokens:
    def __init__(self):
        self.tokens = {
            "rt-app": types.SimpleNamespace(client_id=panel_access.RUBISE_APP_CLIENT_ID),
            "rt-browser": types.SimpleNamespace(client_id=None),
        }

    def async_get_refresh_token(self, token_id):
        return self.tokens.get(token_id)


def build(*, user_id="admin", with_key=True, ha_admin=True):
    private_key = ec.generate_private_key(ec.SECP256R1())
    public_der = private_key.public_key().public_bytes(
        serialization.Encoding.DER, serialization.PublicFormat.SubjectPublicKeyInfo)
    storage = FakeStorage()
    devices = FakeDevices(base64.b64encode(public_der).decode() if with_key else None)
    hass = types.SimpleNamespace(data={}, auth=FakeRefreshTokens(), bus=types.SimpleNamespace(async_fire=lambda *a, **k: None))
    protocol = types.SimpleNamespace(hass=hass, storage=storage, devices=devices)
    hass.data["home_alarm"] = {
        "profile_auth": FakeAuthority(user_id),
        "storage": storage,
        "mobile_protocol_manager": protocol,
        "config_entry": types.SimpleNamespace(options={}),
    }
    clock = Clock()
    service = panel_access.MobilePanelAccess(protocol, clock=clock)
    protocol._rubise_panel_access = service
    connection = types.SimpleNamespace(user=types.SimpleNamespace(is_admin=ha_admin),
                                       refresh_token_id="rt-app", subscriptions={})
    return types.SimpleNamespace(service=service, storage=storage, devices=devices, hass=hass,
                                 connection=connection, clock=clock, key=private_key)


def run(coro):
    return asyncio.run(coro)


def signed_proof(ctx):
    challenge = ctx.service.challenge("p1", "ha-user", ctx.connection)
    signature = ctx.key.sign(base64.b64decode(challenge["challenge"]), ec.ECDSA(hashes.SHA256()))
    return {"method": "device_unlock", "challenge_id": challenge["challenge_id"],
            "signature": base64.b64encode(signature).decode()}


class VisibilityTests(unittest.TestCase):
    def test_policy_matrix_is_independent_of_ha_role_except_availability(self):
        for role in ("admin", "user", "guest"):
            for profile in ("personal", "shared_alarm_interface", "notification_only"):
                for mode in ("all", "elevation", "disabled"):
                    for ha_admin in (True, False):
                        ctx = build(ha_admin=ha_admin)
                        ctx.storage.find_user_by_id("admin")["role"] = role
                        ctx.devices.data["devices"]["dev"]["usage_profile"] = profile
                        ctx.storage.data["ui_panels"]["app_access"] = mode
                        state = ctx.service.status("p1", "ha-user", ctx.connection)
                        expected = role == "admin" and profile == "personal" and mode != "disabled"
                        self.assertEqual(state["visible"], expected, (role, profile, mode, ha_admin))
                        if expected:
                            self.assertEqual(state["panels"]["config"]["state"],
                                             "available" if ha_admin else "ha_account_not_admin")

    def test_user_opt_in_matrix_keeps_guests_and_shared_devices_out(self):
        for role in ("admin", "user", "guest"):
            for allowed in (False, True, "true", 1):
                for mode in ("all", "elevation", "disabled"):
                    for profile in ("personal", "shared_alarm_interface", "notification_only"):
                        for ha_admin in (True, False):
                            ctx = build(ha_admin=ha_admin)
                            ctx.storage.find_user_by_id("admin")["role"] = role
                            ctx.storage.data["ui_panels"].update(
                                app_allow_users_config=allowed, app_access=mode)
                            ctx.devices.data["devices"]["dev"]["usage_profile"] = profile
                            status = ctx.service.status("p1", "ha-user", ctx.connection)
                            expected = (role == "admin" or (role == "user" and allowed is True))
                            expected = expected and profile == "personal" and mode != "disabled"
                            self.assertEqual(status["visible"], expected,
                                             (role, allowed, mode, profile, ha_admin))
                            if expected:
                                self.assertEqual(status["panels"]["history"]["state"],
                                                 "available" if role == "admin" else "admin_required")
                                self.assertEqual(status["panels"]["config"]["state"],
                                                 "available" if ha_admin else "ha_account_not_admin")

    def test_hidden_panel_and_unprotected_key_are_explained(self):
        ctx = build()
        ctx.hass.data["home_alarm"]["config_entry"].options = {"show_config_panel": False}
        ctx.devices.data["devices"]["dev"]["action_key"]["authentication_required"] = False
        state = ctx.service.status("p1", "ha-user", ctx.connection)
        self.assertEqual(state["panels"]["config"]["state"], "panel_hidden")
        self.assertEqual(state["elevation_methods"], ["admin_pin"])
    def test_admin_on_personal_phone_sees_both_panels(self):
        ctx = build()
        status = ctx.service.status("p1", "ha-user", ctx.connection)
        self.assertTrue(status["visible"])
        self.assertEqual(status["elevation_methods"], ["device_unlock", "admin_pin"])
        self.assertEqual(status["panels"], {"config": {"state": "available"}, "history": {"state": "available"}})

    def test_user_profile_never_sees_them(self):
        status = build(user_id="kid").service.status("p1", "ha-user", build().connection)
        self.assertEqual(status, {"visible": False, "mode": "elevation"})

    def test_alarm_panel_device_never_sees_them(self):
        ctx = build()
        ctx.devices.data["devices"]["dev"]["usage_profile"] = "shared_alarm_interface"
        self.assertFalse(ctx.service.status("p1", "ha-user", ctx.connection)["visible"])

    def test_disabled_hides_and_reasons_are_reported(self):
        ctx = build(ha_admin=False, with_key=False)
        ctx.storage.data["ui_panels"]["history_panel_enabled"] = False
        status = ctx.service.status("p1", "ha-user", ctx.connection)
        self.assertEqual(status["panels"]["config"]["state"], "ha_account_not_admin")
        self.assertEqual(status["panels"]["history"]["state"], "not_enabled")
        self.assertEqual(status["elevation_methods"], ["admin_pin"])  # no screen lock key
        ctx.storage.data["ui_panels"]["app_access"] = "disabled"
        self.assertFalse(ctx.service.status("p1", "ha-user", ctx.connection)["visible"])


class GrantTests(unittest.TestCase):
    def test_opted_in_user_opens_config_with_the_same_elevation_policy(self):
        for mode, with_key in (("all", True), ("elevation", True), ("elevation", False)):
            ctx = build(user_id="kid", with_key=with_key)
            ctx.storage.data["ui_panels"].update(app_allow_users_config=True, app_access=mode)
            proof = None if mode == "all" else (
                signed_proof(ctx) if with_key else {"method": "admin_pin", "pin": "1234"})
            grant = run(ctx.service.open("p1", "ha-user", ctx.connection, panel="config", proof=proof))
            self.assertTrue(grant["active"])
            self.assertEqual(grant["method"], "user_profile" if mode == "all" else (
                "device_unlock" if with_key else "admin_pin"))
            request = {"hass_refresh_token_id": "rt-app"}
            self.assertIsNone(panel_access.check_app_panel_request(ctx.hass, request))
            with self.assertRaises(panel_access.PanelAccessError) as caught:
                run(ctx.service.open("p1", "ha-user", ctx.connection, panel="history", proof=proof))
            self.assertEqual(caught.exception.code, "panel_unavailable")

    def test_user_opt_in_revocation_and_guest_demotion_end_grants(self):
        for mutation in ("disable", "guest", "disabled_user", "window"):
            ctx = build(user_id="kid")
            ctx.storage.data["ui_panels"]["app_allow_users_config"] = True
            run(ctx.service.open("p1", "ha-user", ctx.connection, panel="config", proof=signed_proof(ctx)))
            if mutation == "disable":
                ctx.storage.data["ui_panels"]["app_allow_users_config"] = False
            elif mutation == "guest":
                ctx.storage.find_user_by_id("kid")["role"] = "guest"
            elif mutation == "disabled_user":
                ctx.storage.find_user_by_id("kid")["enabled"] = False
            else:
                ctx.storage.evaluate_user_access_window = lambda _user: {"allowed": False}
            self.assertIsNone(ctx.service.grant("rt-app"))
            with self.assertRaises(panel_access.PanelAccessError):
                run(ctx.service.open("p1", "ha-user", ctx.connection, panel="config",
                                     proof={"method": "admin_pin", "pin": "1234"}))

    def test_guest_cannot_bypass_the_policy_with_an_admin_pin(self):
        ctx = build(user_id="kid")
        ctx.storage.data["ui_panels"]["app_allow_users_config"] = True
        ctx.storage.find_user_by_id("kid")["role"] = "guest"
        for mode in ("all", "elevation"):
            ctx.storage.data["ui_panels"]["app_access"] = mode
            self.assertFalse(ctx.service.status("p1", "ha-user", ctx.connection)["visible"])
            with self.assertRaises(panel_access.PanelAccessError):
                ctx.service.challenge("p1", "ha-user", ctx.connection)
            with self.assertRaises(panel_access.PanelAccessError):
                run(ctx.service.open("p1", "ha-user", ctx.connection, panel="config",
                                     proof={"method": "admin_pin", "pin": "1234"}))

    def test_actual_api_user_opt_in_change_revokes_grants_before_mutation(self):
        tree = ast.parse((ROOT / "api.py").read_text(encoding="utf-8"))
        branch = next(node for node in ast.walk(tree) if isinstance(node, ast.If)
                      and any(isinstance(child, ast.ImportFrom) and child.module == "mobile_panel_access"
                              for statement in node.body for child in ast.walk(statement)))
        code = compile(ast.Module(body=branch.body, type_ignores=[]), "api.py", "exec")
        ctx = build(user_id="kid")
        ctx.storage.data["ui_panels"]["app_allow_users_config"] = True
        run(ctx.service.open("p1", "ha-user", ctx.connection, panel="config", proof=signed_proof(ctx)))
        namespace = {"__package__": PACKAGE, "storage": ctx.storage, "hass": ctx.hass,
                     "_deep_update": lambda target, data: target.update(data)}
        namespace["data"] = {"app_allow_users_config": True}
        exec(code, namespace)
        self.assertIsNotNone(ctx.service.grant("rt-app"))
        for value in (False, True):
            namespace["data"] = {"app_allow_users_config": value}
            exec(code, namespace)
        self.assertIsNone(ctx.service.grant("rt-app"))

    def test_user_opt_in_reversal_during_pin_verification_rejects_grant(self):
        ctx = build(user_id="kid", with_key=False)
        ctx.storage.data["ui_panels"]["app_allow_users_config"] = True
        async def change_policy(_user):
            for value in (False, True):
                ctx.storage.data["ui_panels"]["app_allow_users_config"] = value
                panel_access.revoke_panel_access_policy(ctx.hass)
        ctx.storage.record_successful_auth = change_policy
        with self.assertRaises(panel_access.PanelAccessError) as caught:
            run(ctx.service.open("p1", "ha-user", ctx.connection, panel="config",
                                 proof={"method": "admin_pin", "pin": "1234"}))
        self.assertEqual(caught.exception.code, "panel_access_session_changed")

    def test_mutable_device_epoch_changed_during_pin_verification_rejects_grant(self):
        ctx = build(with_key=False)
        ctx.devices.require_for_connection = lambda *_: ctx.devices.data["devices"]["dev"]

        async def change_epoch(_user):
            ctx.devices.data["devices"]["dev"]["security_epoch"] += 1

        ctx.storage.record_successful_auth = change_epoch
        with self.assertRaises(panel_access.PanelAccessError) as caught:
            run(ctx.service.open("p1", "ha-user", ctx.connection, panel="config",
                                 proof={"method": "admin_pin", "pin": "1234"}))
        self.assertEqual(caught.exception.code, "panel_access_session_changed")
        self.assertIsNone(ctx.service.grant("rt-app"))

    def test_another_socket_cannot_borrow_or_close_an_elevated_grant(self):
        ctx = build()
        run(ctx.service.open("p1", "ha-user", ctx.connection, panel="config", proof=signed_proof(ctx)))
        other = types.SimpleNamespace(user=ctx.connection.user, refresh_token_id="rt-app", subscriptions={})
        self.assertFalse(ctx.service.status("p1", "ha-user", other)["grant"]["active"])
        with self.assertRaises(panel_access.PanelAccessError):
            run(ctx.service.open("p1", "ha-user", other, panel="config"))
        ctx.service.close("p1", "ha-user", other)
        self.assertIsNotNone(ctx.service.grant("rt-app"))

    def test_challenge_is_bound_to_issuing_socket(self):
        ctx = build()
        proof = signed_proof(ctx)
        other = types.SimpleNamespace(user=ctx.connection.user, refresh_token_id="rt-app", subscriptions={})
        with self.assertRaises(panel_access.PanelAccessError) as caught:
            run(ctx.service.open("p1", "ha-user", other, panel="config", proof=proof))
        self.assertEqual(caught.exception.code, "action_challenge_mismatch")

    def test_pin_lockout_and_bad_signature_do_not_mint_grants(self):
        ctx = build()
        ctx.storage.get_lockout_state = lambda: {"locked": True}
        with self.assertRaises(panel_access.PanelAccessError) as caught:
            run(ctx.service.open("p1", "ha-user", ctx.connection, panel="config",
                                 proof={"method": "admin_pin", "pin": "1234"}))
        self.assertEqual(caught.exception.code, "pin_locked")
        proof = signed_proof(ctx)
        proof["signature"] = base64.b64encode(b"invalid signature").decode()
        with self.assertRaises(panel_access.PanelAccessError) as caught:
            run(ctx.service.open("p1", "ha-user", ctx.connection, panel="config", proof=proof))
        self.assertEqual(caught.exception.code, "invalid_action_signature")
        self.assertIsNone(ctx.service.grant("rt-app"))

    def test_renew_requires_a_fresh_proof_in_elevation_but_all_is_silent(self):
        ctx = build()
        run(ctx.service.open("p1", "ha-user", ctx.connection, panel="config", proof=signed_proof(ctx)))
        ctx.clock.now += 60
        with self.assertRaises(panel_access.PanelAccessError):
            run(ctx.service.renew("p1", "ha-user", ctx.connection, panel="config"))
        self.assertEqual(run(ctx.service.renew("p1", "ha-user", ctx.connection, panel="config",
                                             proof=signed_proof(ctx)))["expires_in"], 600)
        ctx.storage.data["ui_panels"]["app_access"] = "all"
        self.assertEqual(run(ctx.service.renew("p1", "ha-user", ctx.connection, panel="config"))["expires_in"], 1800)

    def test_policy_profile_rebind_and_pending_role_revoke_grants(self):
        for mutation in (
            lambda ctx: setattr(ctx.hass.data["home_alarm"]["profile_auth"], "user_id", "kid"),
            lambda ctx: ctx.storage.data["users"].append({"id": "other", "role": "admin"}),
            lambda ctx: ctx.devices.data["devices"]["dev"].update(role_request={"status": "pending_approval"}),
        ):
            ctx = build()
            run(ctx.service.open("p1", "ha-user", ctx.connection, panel="config", proof=signed_proof(ctx)))
            mutation(ctx)
            self.assertIsNone(ctx.service.grant("rt-app"))

    def test_device_unlock_signature_opens_for_ten_minutes(self):
        ctx = build()
        result = run(ctx.service.open("p1", "ha-user", ctx.connection, panel="config", proof=signed_proof(ctx)))
        self.assertEqual(result["url_path"], "/home-alarm")
        self.assertEqual((result["active"], result["method"], result["expires_in"]), (True, "device_unlock", 600))

    def test_challenge_cannot_be_reused_and_bad_signature_fails(self):
        ctx = build()
        proof = signed_proof(ctx)
        run(ctx.service.open("p1", "ha-user", ctx.connection, panel="config", proof=proof))
        with self.assertRaises(panel_access.PanelAccessError) as caught:
            run(ctx.service.open("p1", "ha-user", ctx.connection, panel="config", proof=proof))
        self.assertEqual(caught.exception.code, "action_challenge_expired")

    def test_admin_pin_fallback_and_wrong_pin(self):
        ctx = build(with_key=False)
        with self.assertRaises(panel_access.PanelAccessError):
            ctx.service.challenge("p1", "ha-user", ctx.connection)
        with self.assertRaises(panel_access.PanelAccessError) as caught:
            run(ctx.service.open("p1", "ha-user", ctx.connection, panel="history",
                                 proof={"method": "admin_pin", "pin": "0000"}))
        self.assertEqual(caught.exception.code, "invalid_credential")
        self.assertEqual(ctx.storage.failed, 1)
        result = run(ctx.service.open("p1", "ha-user", ctx.connection, panel="history",
                                      proof={"method": "admin_pin", "pin": "1234"}))
        self.assertEqual(result["url_path"], "/alarm-history")

    def test_an_administrators_app_password_opens_a_panel(self):
        ctx = build(with_key=False)
        self.assertIs(ctx.service.status("p1", "ha-user", ctx.connection)["admin_password_accepted"], True)
        with self.assertRaises(panel_access.PanelAccessError) as caught:
            run(ctx.service.open("p1", "ha-user", ctx.connection, panel="history",
                                 proof={"method": "admin_pin", "pin": "wrong password"}))
        self.assertEqual(caught.exception.code, "invalid_credential")
        self.assertEqual(ctx.storage.failed, 0)
        result = run(ctx.service.open("p1", "ha-user", ctx.connection, panel="history",
                                      proof={"method": "admin_pin", "pin": "admin password " + "x" * 40}))
        self.assertEqual(result["url_path"], "/alarm-history")

    def test_elevation_requires_proof_and_all_mode_does_not(self):
        ctx = build()
        with self.assertRaises(panel_access.PanelAccessError) as caught:
            run(ctx.service.open("p1", "ha-user", ctx.connection, panel="config"))
        self.assertEqual(caught.exception.code, "panel_access_proof_required")
        ctx.storage.data["ui_panels"]["app_access"] = "all"
        result = run(ctx.service.open("p1", "ha-user", ctx.connection, panel="config"))
        self.assertEqual((result["method"], result["expires_in"]), ("admin_profile", 1800))

    def test_user_profile_cannot_open(self):
        ctx = build(user_id="kid")
        with self.assertRaises(panel_access.PanelAccessError) as caught:
            run(ctx.service.open("p1", "ha-user", ctx.connection, panel="config",
                                 proof={"method": "admin_pin", "pin": "1234"}))
        self.assertEqual(caught.exception.code, "panel_access_admin_required")

    def test_switching_panels_keeps_time_and_new_proof_restarts_it(self):
        ctx = build()
        run(ctx.service.open("p1", "ha-user", ctx.connection, panel="config", proof=signed_proof(ctx)))
        ctx.clock.now += 300
        switched = run(ctx.service.open("p1", "ha-user", ctx.connection, panel="history"))
        self.assertEqual(switched["expires_in"], 300)
        renewed = run(ctx.service.open("p1", "ha-user", ctx.connection, panel="history", proof=signed_proof(ctx)))
        self.assertEqual(renewed["expires_in"], 600)

    def test_grant_ends_on_expiry_socket_close_logout_and_tightening(self):
        ctx = build()
        run(ctx.service.open("p1", "ha-user", ctx.connection, panel="config", proof=signed_proof(ctx)))
        ctx.clock.now += 601
        self.assertIsNone(ctx.service.grant("rt-app"))

        run(ctx.service.open("p1", "ha-user", ctx.connection, panel="config", proof=signed_proof(ctx)))
        next(iter(ctx.connection.subscriptions.values()))()  # socket closed
        self.assertIsNone(ctx.service.grant("rt-app"))

        run(ctx.service.open("p1", "ha-user", ctx.connection, panel="config", proof=signed_proof(ctx)))
        panel_access.revoke_profile_panel_access(ctx.hass, "p1")
        self.assertIsNone(ctx.service.grant("rt-app"))

        ctx.storage.data["ui_panels"]["app_access"] = "all"
        run(ctx.service.open("p1", "ha-user", ctx.connection, panel="config"))
        ctx.storage.data["ui_panels"]["app_access"] = "elevation"
        self.assertIsNone(ctx.service.grant("rt-app"))  # an "all" grant needs proof now

    def test_demoted_admin_or_revoked_device_ends_grant(self):
        ctx = build()
        run(ctx.service.open("p1", "ha-user", ctx.connection, panel="config", proof=signed_proof(ctx)))
        ctx.storage.find_user_by_id("admin")["role"] = "user"
        self.assertIsNone(ctx.service.grant("rt-app"))
        ctx.storage.find_user_by_id("admin")["role"] = "admin"
        run(ctx.service.open("p1", "ha-user", ctx.connection, panel="config", proof=signed_proof(ctx)))
        ctx.devices.data["devices"]["dev"]["security_epoch"] = 4
        self.assertIsNone(ctx.service.grant("rt-app"))

    def test_policy_reversal_does_not_restore_grant(self):
        ctx = build()
        run(ctx.service.open("p1", "ha-user", ctx.connection, panel="config", proof=signed_proof(ctx)))
        ctx.storage.data["ui_panels"]["app_access"] = "disabled"
        panel_access.revoke_panel_access_policy(ctx.hass)
        ctx.storage.data["ui_panels"]["app_access"] = "elevation"
        panel_access.revoke_panel_access_policy(ctx.hass)
        self.assertIsNone(ctx.service.grant("rt-app"))

    def test_actual_api_branch_revokes_changed_policy_but_not_unchanged_setting(self):
        tree = ast.parse((ROOT / "api.py").read_text(encoding="utf-8"))
        branch = next(node for node in ast.walk(tree) if isinstance(node, ast.If)
                      and any(isinstance(child, ast.ImportFrom) and child.module == "mobile_panel_access"
                              for statement in node.body for child in ast.walk(statement)))
        code = compile(ast.Module(body=branch.body, type_ignores=[]), "api.py", "exec")
        ctx = build()
        run(ctx.service.open("p1", "ha-user", ctx.connection, panel="config", proof=signed_proof(ctx)))
        namespace = {"__package__": PACKAGE, "storage": ctx.storage, "hass": ctx.hass,
                     "_deep_update": lambda target, data: target.update(data)}
        namespace["data"] = {"app_access": "elevation"}
        exec(code, namespace)
        self.assertIsNotNone(ctx.service.grant("rt-app"))
        namespace["data"] = {"app_access": "disabled"}
        exec(code, namespace)
        namespace["data"] = {"app_access": "elevation"}
        exec(code, namespace)
        self.assertIsNone(ctx.service.grant("rt-app"))

    def test_policy_reversal_during_pin_verification_invalidates_proof(self):
        ctx = build(with_key=False)

        async def change_policy(_user):
            ctx.service.policy_changed()
            ctx.service.policy_changed()

        ctx.storage.record_successful_auth = change_policy
        with self.assertRaises(panel_access.PanelAccessError) as caught:
            run(ctx.service.open("p1", "ha-user", ctx.connection, panel="config",
                                 proof={"method": "admin_pin", "pin": "1234"}))
        self.assertEqual(caught.exception.code, "panel_access_session_changed")


class ConnectionRevocationTests(unittest.TestCase):
    def test_closed_socket_ends_only_its_own_grant(self):
        service = panel_access.MobilePanelAccess.__new__(panel_access.MobilePanelAccess)
        old, current = object(), object()
        service._grants = {"a": {"connection": old, "profile_id": "phone"},
                           "b": {"connection": current, "profile_id": "phone"}}
        service.revoke_connection(old)
        self.assertEqual(["b"], list(service._grants))


class HistoryAccessTests(unittest.TestCase):
    def test_history_opt_in_is_independent_and_guests_never_qualify(self):
        for role in ("admin", "user", "guest"):
            for config_allowed in (False, True):
                for history_allowed in (False, True):
                    for enabled in (False, True):
                        ctx = build(user_id="kid")
                        ctx.storage.find_user_by_id("kid")["role"] = role
                        ctx.storage.data["ui_panels"].update(
                            app_allow_users_config=config_allowed,
                            app_allow_users_history=history_allowed,
                            history_panel_enabled=enabled)
                        state = ctx.service.status("p1", "ha-user", ctx.connection)
                        visible = role == "admin" or role == "user" and (config_allowed or history_allowed)
                        self.assertEqual(state["visible"], visible)
                        if not visible:
                            with self.assertRaises(panel_access.PanelAccessError):
                                run(ctx.service.open("p1", "ha-user", ctx.connection,
                                                     panel="history", proof={"method": "admin_pin", "pin": "1234"}))
                            continue
                        self.assertEqual(state["panels"]["config"]["state"],
                                         "available" if role == "admin" or config_allowed else "admin_required")
                        self.assertEqual(state["panels"]["history"]["state"],
                                         "admin_required" if role != "admin" and not history_allowed
                                         else "available" if enabled else "not_enabled")

    def test_history_grant_does_not_unlock_configuration_apis(self):
        ctx = build(user_id="kid")
        ctx.storage.data["ui_panels"].update(app_allow_users_history=True, app_access="all")
        run(ctx.service.open("p1", "ha-user", ctx.connection, panel="history"))
        request = {"hass_refresh_token_id": "rt-app"}
        self.assertIsNone(panel_access.check_app_panel_request(ctx.hass, request, panel="history"))
        self.assertEqual(panel_access.check_app_panel_request(ctx.hass, request),
                         "rubise_app_panel_access_required")
        with self.assertRaises(panel_access.PanelAccessError) as caught:
            run(ctx.service.open("p1", "ha-user", ctx.connection, panel="config"))
        self.assertEqual(caught.exception.code, "panel_unavailable")

        class Request(dict):
            app = {"hass": ctx.hass}
        for url, allowed in (
            ("/api/home_alarm/timeline", True),
            ("/api/home_alarm/history/appearance", True),
            ("/api/home_alarm/config", False),
            ("/api/home_alarm/history_other", False),
            ("/api/home_alarm/config/update", False),
        ):
            class View:
                async def get(self, request):
                    return "allowed"
                async def post(self, request):
                    return "allowed"
            View.url = url
            panel_access.wrap_app_panel_access_view_class(View)
            for method in ("get", "post"):
                result = run(getattr(View(), method)(Request(request)))
                self.assertEqual(result == "allowed", allowed, (url, method))

    def test_disabling_history_or_permission_revokes_grants_and_pending_proofs(self):
        for setting in ("app_allow_users_history", "history_panel_enabled"):
            ctx = build(user_id="kid")
            ctx.storage.data["ui_panels"]["app_allow_users_history"] = True
            run(ctx.service.open("p1", "ha-user", ctx.connection, panel="history", proof=signed_proof(ctx)))
            ctx.storage.data["ui_panels"][setting] = False
            self.assertIsNone(ctx.service.grant("rt-app"))
            self.assertEqual(panel_access.check_app_panel_request(ctx.hass,
                             {"hass_refresh_token_id": "rt-app"}, panel="history"),
                             "rubise_app_panel_access_required")
            with self.assertRaises(panel_access.PanelAccessError):
                run(ctx.service.open("p1", "ha-user", ctx.connection, panel="history"))

            ctx = build(user_id="kid")
            ctx.storage.data["ui_panels"]["app_allow_users_history"] = True
            original = ctx.service._verify_proof
            async def verify(*args):
                method = await original(*args)
                ctx.storage.data["ui_panels"][setting] = False
                return method
            ctx.service._verify_proof = verify
            with self.assertRaises(panel_access.PanelAccessError):
                run(ctx.service.open("p1", "ha-user", ctx.connection, panel="history", proof=signed_proof(ctx)))
            self.assertIsNone(ctx.service.grant("rt-app"))


class HttpGateTests(unittest.TestCase):
    def test_all_http_methods_and_subclass_overrides_are_gated(self):
        ctx = build()
        class View:
            pass
        async def handler(_self, _request):
            return "allowed"
        for method in ("get", "post", "put", "patch", "delete", "head", "options"):
            setattr(View, method, handler)
        panel_access.wrap_app_panel_access_view_class(View)
        class Child(View):
            async def get(self, request):
                return "child"
        panel_access.wrap_app_panel_access_view_class(Child)
        class Request(dict):
            app = {"hass": ctx.hass}
        request = Request(hass_refresh_token_id="rt-app")
        for method in ("get", "post", "put", "patch", "delete", "head", "options"):
            self.assertEqual(run(getattr(View(), method)(request)).status, 403)
        self.assertEqual(run(Child().get(request)).status, 403)

    def request(self, ctx, token_id):
        return {"hass_refresh_token_id": token_id}

    def test_gate_only_applies_to_the_app_token(self):
        ctx = build()
        check = panel_access.check_app_panel_request
        self.assertIsNone(check(ctx.hass, self.request(ctx, "rt-browser")))
        self.assertIsNone(check(ctx.hass, {}))
        self.assertEqual(check(ctx.hass, self.request(ctx, "rt-app")), "rubise_app_panel_access_required")
        run(ctx.service.open("p1", "ha-user", ctx.connection, panel="config", proof=signed_proof(ctx)))
        self.assertIsNone(check(ctx.hass, self.request(ctx, "rt-app")))
        ctx.storage.data["ui_panels"]["app_access"] = "disabled"
        self.assertEqual(check(ctx.hass, self.request(ctx, "rt-app")), "rubise_app_panel_access_disabled")
        self.assertIsNone(check(ctx.hass, self.request(ctx, "rt-browser")))

    def test_wrapped_views_refuse_and_native_views_are_untouched(self):
        ctx = build()

        class PanelView:
            async def get(self, request):
                return "panel data"

        class NativeView:
            rubise_app_native = True

            async def get(self, request):
                return "native data"

        panel_access.wrap_app_panel_access_view_class(PanelView)
        panel_access.wrap_app_panel_access_view_class(PanelView)  # idempotent
        panel_access.wrap_app_panel_access_view_class(NativeView)

        class Request(dict):
            app = {"hass": ctx.hass}

        app_request = Request(hass_refresh_token_id="rt-app")
        refused = run(PanelView().get(app_request))
        self.assertEqual(refused.status, 403)
        self.assertEqual(run(PanelView().get(Request(hass_refresh_token_id="rt-browser"))), "panel data")
        self.assertEqual(run(NativeView().get(app_request)), "native data")


class WiringTests(unittest.TestCase):
    def test_server_wiring(self):
        config_lock = (ROOT / "config_lock.py").read_text(encoding="utf-8")
        self.assertIn("wrap_app_panel_access_view_class(view_cls)", config_lock)
        mobile_api = (ROOT / "mobile_api.py").read_text(encoding="utf-8")
        for command in ("status", "challenge", "open", "renew", "close"):
            self.assertIn(f'"home_alarm/mobile/panel_access/{command}"', mobile_api)
            self.assertIn(f"websocket_panel_access_{command},", mobile_api)
        self.assertIn('"panel_access_v1": True', (ROOT / "mobile_protocol.py").read_text(encoding="utf-8"))
        self.assertIn("revoke_profile_panel_access", (ROOT / "profile_auth.py").read_text(encoding="utf-8"))
        schema = (ROOT / "storage_schema.py").read_text(encoding="utf-8")
        self.assertIn('(("ui_panels", "app_access"), "elevation")', schema)
        self.assertIn('"invalid_app_access"', (ROOT / "api.py").read_text(encoding="utf-8"))


if __name__ == "__main__":
    unittest.main()
