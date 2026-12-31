"""Registering QR codes, barcodes and NFC tags from the RUBISE app.

Only with admin access (an admin PIN on a panel, or an administrator's phone),
signed with the device key, idempotent, refusing duplicates, and saved as the
same alias a live scan looks up. Requests started from the Users panel reach
only the chosen panel and expire.
"""

from __future__ import annotations

import asyncio
import copy
import importlib.util
import json
import sys
import types
import unittest
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import AsyncMock

from tests.test_setup_wizard_storage import storage_module

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
PACKAGE = "_home_alarm_credential_registration_test"


class _Authority:
    """Stands in for the device-key challenge: "valid" signs anything."""

    def __init__(self, devices, *, operation):
        self.operation = operation
        self.issued = []

    def issue(self, **kwargs):
        self.issued.append(kwargs["candidate"])
        return {"challenge_id": "challenge", "operation": self.operation}

    def verify(self, *, authorization, **kwargs):
        return None if authorization.get("signature") == "valid" else "registration_recovery_challenge_mismatch"


def _load():
    package = types.ModuleType(PACKAGE)
    package.__path__ = [str(ROOT)]
    sys.modules[PACKAGE] = package

    def stub(name, **attrs):
        module = types.ModuleType(f"{PACKAGE}.{name}")
        for key, value in attrs.items():
            setattr(module, key, value)
        sys.modules[module.__name__] = module

    stub("const", DOMAIN="home_alarm", is_password_shaped=lambda value: len(value) >= 8)
    stub(
        "mobile_secure_actions",
        MobileRegistrationRecoveryAuthority=_Authority,
        _verify_es256=lambda key, canonical, signature: None if signature == "valid" else "invalid_widget_signature",
    )
    stub("mobile_device_manager", role_controls_paused=lambda record: bool(record.get("paused")))
    stub("config_lock", config_lock_methods=lambda storage: [], config_lock_policy_digest=lambda storage: "policy")

    def restore(data, snapshot, roots):
        for root in roots:
            if snapshot.get(root) is None:
                data.pop(root, None)
            else:
                data[root] = copy.deepcopy(snapshot[root])

    stub(
        "storage_compat",
        snapshot_mapping_roots=lambda data, roots: {root: copy.deepcopy(data.get(root)) for root in roots},
        restore_mapping_roots_in_place=restore,
    )
    for name in ("mobile_admin_access", "mobile_credential_readers", "mobile_credential_registration"):
        spec = importlib.util.spec_from_file_location(f"{PACKAGE}.{name}", ROOT / f"{name}.py")
        module = importlib.util.module_from_spec(spec)
        sys.modules[spec.name] = module
        assert spec.loader is not None
        spec.loader.exec_module(module)
    return (
        sys.modules[f"{PACKAGE}.mobile_credential_registration"],
        sys.modules[f"{PACKAGE}.mobile_admin_access"],
    )


registration, admin_access = _load()
Error = registration.CredentialRegistrationError
VALID = {"challenge_id": "challenge", "signature": "valid"}
PANEL_PROFILE = "panel-profile"
PHONE_PROFILE = "phone-profile"


class _Clock:
    def __init__(self):
        self.now = 1000.0

    def __call__(self):
        return self.now


class _Auth:
    """profile_auth: a panel has no person; a phone has its signed-in user."""

    def __init__(self):
        self.charged = []
        self.phone_user = "maria"

    def require_connection(self, connection, *, profile_id):
        if profile_id == PANEL_PROFILE:
            return SimpleNamespace(user_id="", scope="shared_terminal", device_id="panel-1")
        return SimpleNamespace(user_id=self.phone_user, scope="personal", device_id="phone-1")

    async def async_charge_step_up(self, *, user_id, ha_user_id):
        self.charged.append(user_id)

    async def async_step_up_succeeded(self, user_id):
        return None

    def admin_credential_version(self, user_id):
        return "v1"


class _Devices:
    server_generation = "gen"

    def __init__(self):
        self.data = {"devices": {
            "panel-1": {"device_id": "panel-1", "profile_id": PANEL_PROFILE, "ha_user_id": "ha-panel",
                        "device_name": "Hall panel", "status": "active",
                        "usage_profile": "shared_alarm_interface", "security_epoch": 0,
                        "identity_key": {"public_key": "k"}},
            "phone-1": {"device_id": "phone-1", "profile_id": PHONE_PROFILE, "ha_user_id": "ha-phone",
                        "device_name": "Maria's phone", "status": "active",
                        "usage_profile": "personal", "security_epoch": 0,
                        "identity_key": {"public_key": "k"}},
        }}

    def get_by_profile(self, profile_id):
        return next((row for row in self.data["devices"].values() if row["profile_id"] == profile_id), None)

    def require_for_connection(self, profile_id, ha_user_id):
        record = self.get_by_profile(profile_id)
        if record is None or record["ha_user_id"] != ha_user_id:
            raise ValueError("device_connection_mismatch")
        return record


class _Bus:
    def __init__(self):
        self.events = []

    def async_fire(self, event, payload):
        self.events.append((event, copy.deepcopy(payload)))


class _Protocol:
    def __init__(self, storage):
        self.devices = _Devices()
        self.storage = storage
        self.auth = _Auth()
        self.bus = _Bus()
        self.manager = SimpleNamespace(async_invalidate_credential_auth_session_for_readers=AsyncMock())
        self.hass = SimpleNamespace(
            data={"home_alarm": {"profile_auth": self.auth, "credential_manager": self.manager}},
            bus=self.bus,
        )
        self.published = []

    def publish_credential_registration(self, device_id):
        self.published.append(device_id)
        return 1


def _storage():
    storage = storage_module.AlarmStorage(None)
    storage.data = copy.deepcopy(storage_module.DEFAULT_STORAGE)
    storage.data["users"] = [
        {"id": "admin", "name": "Ana", "role": "admin", "enabled": True,
         "permissions": ["arm", "disarm"], "rfid_tags": [], "fingerprints": []},
        {"id": "maria", "name": "Maria", "role": "user", "enabled": True,
         "permissions": ["arm", "disarm"], "rfid_tags": [], "fingerprints": []},
        {"id": "joao", "name": "Joao", "role": "user", "enabled": True,
         "permissions": ["arm"], "rfid_tags": [], "fingerprints": []},
    ]
    storage.save = AsyncMock()
    storage.find_authorized_admin_by_pin = lambda pin: storage.find_user_by_id("admin") if pin == "9876" else None
    storage.get_lockout_state = lambda: {"locked": False}
    storage.record_failed_attempt = AsyncMock(return_value=(False, 0))
    storage.record_successful_auth = AsyncMock()
    storage.evaluate_user_access_window = lambda user: {"allowed": True}
    return storage


def _connection(*, is_admin=False):
    return SimpleNamespace(user=SimpleNamespace(id="ha", is_admin=is_admin), subscriptions={})


def _register(request_id="register-0001", **fields):
    request = {
        "operation": "register",
        "request_id": request_id,
        "user_id": "maria",
        "label": "Front door card",
        "credential_format": "scanned_code_v1",
        "credential_value": "4006381333931",
        "capture": "camera",
    }
    request.update(fields)
    return {key: value for key, value in request.items() if value is not None}


class CredentialRegistrationTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.storage = _storage()
        self.protocol = _Protocol(self.storage)
        self.clock = _Clock()
        self.service = registration.MobileCredentialRegistrationService(self.protocol, clock=self.clock)
        self.access = admin_access.admin_access_for(self.protocol, clock=self.clock)
        self.panel = _connection()

    async def _elevate_panel(self, connection=None):
        connection = connection or self.panel
        record = self.protocol.devices.data["devices"]["panel-1"]
        return await self.access.elevate(PANEL_PROFILE, "ha-panel", connection, record,
                                         method="admin_pin", credential="9876")

    async def _run(self, request, *, profile=PANEL_PROFILE, ha_user="ha-panel", connection=None,
                   authorization=VALID):
        connection = connection or self.panel
        self.service.challenge(profile, ha_user, connection, request)
        return await self.service.execute(profile, ha_user, connection, request, authorization)

    # --- admin access on panels -------------------------------------------

    async def test_panel_admin_pin_grant_is_seen_only_by_tools_that_accept_panels(self):
        view = await self._elevate_panel()
        self.assertTrue(view["active"])
        self.assertIsNone(self.access.grant(PANEL_PROFILE, "panel-1", self.panel))
        self.assertFalse(self.access.view(PANEL_PROFILE, "panel-1", self.panel)["active"])
        self.assertIsNotNone(self.access.grant(PANEL_PROFILE, "panel-1", self.panel, include_shared=True))
        # Guesses on a panel go to that panel's own throttle bucket.
        self.assertEqual(["shared_terminal:panel-1"], self.protocol.auth.charged)

    async def test_panel_cannot_use_own_credential_and_wrong_pin_is_charged(self):
        record = self.protocol.devices.data["devices"]["panel-1"]
        # Nobody is signed in on a panel, so "your own password" is never offered.
        self.assertEqual(["admin_pin"], self.access.methods_for(self.panel, PANEL_PROFILE)[:1])
        with self.assertRaisesRegex(admin_access.AdminAccessError, "phone_departure_admin_required"):
            await self.access.elevate(PANEL_PROFILE, "ha-panel", self.panel, record,
                                      method="own_credential", credential="password")
        with self.assertRaisesRegex(admin_access.AdminAccessError, "invalid_credential"):
            await self.access.elevate(PANEL_PROFILE, "ha-panel", self.panel, record,
                                      method="admin_pin", credential="1111")
        self.assertEqual(1, self.storage.record_failed_attempt.await_count)

    # --- who may register -------------------------------------------------

    async def test_registration_needs_admin_access(self):
        options = self.service.options(PANEL_PROFILE, "ha-panel", self.panel)
        self.assertEqual([], options["people"])
        self.assertFalse(options["admin"]["active"])
        with self.assertRaisesRegex(Error, "credential_registration_admin_required"):
            await self._run(_register())
        await self._elevate_panel()
        options = self.service.options(PANEL_PROFILE, "ha-panel", self.panel)
        self.assertEqual(["admin", "maria", "joao"], [row["user_id"] for row in options["people"]])
        self.assertIn("scanned_code_v1", options["formats"])

    async def test_grant_from_another_socket_is_not_accepted(self):
        await self._elevate_panel()
        with self.assertRaisesRegex(Error, "credential_registration_admin_required"):
            await self._run(_register(), connection=_connection())

    async def test_only_administrators_phones_and_active_panels_may_register(self):
        with self.assertRaisesRegex(Error, "credential_registration_unavailable"):
            self.service.options(PHONE_PROFILE, "ha-phone", _connection())
        self.service.options(PHONE_PROFILE, "ha-phone", _connection(is_admin=True))
        self.protocol.auth.phone_user = "admin"
        self.service.options(PHONE_PROFILE, "ha-phone", _connection())
        devices = self.protocol.devices.data["devices"]
        devices["panel-1"]["usage_profile"] = "notification_only"
        with self.assertRaisesRegex(Error, "credential_registration_unavailable"):
            self.service.options(PANEL_PROFILE, "ha-panel", self.panel)
        devices["panel-1"].update(usage_profile="shared_alarm_interface", paused=True)
        with self.assertRaisesRegex(Error, "credential_registration_unavailable"):
            self.service.options(PANEL_PROFILE, "ha-panel", self.panel)

    async def test_admin_phone_registers_with_its_own_grant(self):
        self.protocol.auth.phone_user = "admin"
        phone = _connection()
        record = self.protocol.devices.data["devices"]["phone-1"]
        await self.access.elevate(PHONE_PROFILE, "ha-phone", phone, record,
                                  method="admin_pin", credential="9876")
        result = await self._run(_register(), profile=PHONE_PROFILE, ha_user="ha-phone", connection=phone)
        self.assertEqual("registered", result["status"])

    async def test_signature_is_required(self):
        await self._elevate_panel()
        with self.assertRaisesRegex(Error, "registration_recovery_challenge_mismatch"):
            await self._run(_register(), authorization={"challenge_id": "challenge", "signature": "forged"})
        self.assertEqual([], self.storage.get_credential_identity_registry().get("identities", []))

    # --- registering --------------------------------------------------------

    async def test_registers_a_barcode_as_the_alias_a_live_scan_finds(self):
        await self._elevate_panel()
        result = await self._run(_register())
        self.assertEqual("registered", result["status"])
        self.assertTrue(result["new_credential"])
        self.assertEqual("400638••••3931", result["masked_value"])
        user, identity, alias = self.storage.find_credential_identity_by_alias(
            "external_uid", "external_uid", "4006381333931", "raw")
        self.assertEqual("maria", user["id"])
        self.assertEqual(result["credential_id"], identity["credential_id"])
        self.assertEqual("tag", identity["credential_type"])
        self.assertEqual("Front door card", identity["label"])
        self.assertEqual("mobile_registration", alias["source"])
        self.assertNotIn("4006381333931", json.dumps(self.storage.data, sort_keys=True, default=str))
        audit = self.storage.get_credential_audit_log()[-1]
        self.assertEqual("credential_enrollment_completed", audit["action"])
        self.assertEqual("Ana", audit["confirmed_by"])
        self.assertIn("home_alarm_credential_enrollment_completed", [event for event, _ in self.protocol.bus.events])

    async def test_nfc_uid_uses_the_runtime_normalization(self):
        await self._elevate_panel()
        await self._run(_register(credential_format="nfc_uid_v1", credential_value="04:a1:b2:c3", capture="nfc",
                                  label=None))
        user, identity, _alias = self.storage.find_credential_identity_by_alias(
            "hardware_uid", "nfc_uid", "04A1B2C3", "upper_hex")
        self.assertEqual("maria", user["id"])
        self.assertEqual("NFC tag", identity["label"])

    async def test_rubise_token_gives_the_same_alias_either_way(self):
        await self._elevate_panel()
        token = "RUBISE-CREDENTIAL:v1:" + "A" * 43
        await self._run(_register(credential_format="scanned_code_v1", credential_value=token))
        again = await self._run(_register("register-0002", credential_format="rubise_opaque_v1",
                                          credential_value=token))
        self.assertEqual({"status": "already_registered", "owner": "same_user"},
                         {key: again[key] for key in ("status", "owner")})

    async def test_adds_a_code_to_an_existing_credential_of_the_same_person(self):
        await self._elevate_panel()
        first = await self._run(_register())
        second = await self._run(_register("register-0002", credential_id=first["credential_id"],
                                           credential_value="QR-HALL-2"))
        self.assertEqual(first["credential_id"], second["credential_id"])
        self.assertFalse(second["new_credential"])
        identity = self.storage.get_credential_identity_by_id(first["credential_id"])
        self.assertEqual(2, len(identity["aliases"]))
        with self.assertRaisesRegex(Error, "credential_not_found"):
            await self._run(_register("register-0003", user_id="joao", credential_id=first["credential_id"],
                                      credential_value="QR-HALL-3"))

    async def test_duplicates_are_refused_without_naming_the_other_person(self):
        await self._elevate_panel()
        await self._run(_register())
        same = await self._run(_register("register-0002"))
        self.assertEqual("same_user", same["owner"])
        other = await self._run(_register("register-0003", user_id="joao"))
        self.assertEqual({"schema_version", "status", "owner", "masked_value"}, set(other))
        self.assertEqual("other_user", other["owner"])
        self.assertEqual(1, len(self.storage.get_credential_identity_registry()["identities"]))

    async def test_a_tag_that_runs_actions_never_becomes_a_person(self):
        label = "https://rubise.eu/t#" + "N" * 22
        self.storage.data.setdefault("sensor_manager", {}).setdefault("recipes", {})["action_tags"] = [
            {"id": "night", "link": {"type": "rubise", "value": "N" * 22}}]
        await self._elevate_panel()
        started = self._start()
        for request in (
            _register(credential_value=label),
            _register("register-0002", credential_value=label, user_id=None,
                      registration_request_id=started["request_id"]),
        ):
            with self.assertRaisesRegex(Error, "credential_used_by_action_tag"):
                await self._run(request)
        self.assertEqual([], self.storage.get_credential_identity_registry()["identities"])
        # The administrator can still scan the right one.
        self.assertEqual("waiting", self.service.status(started["request_id"])["status"])

    async def test_retries_are_idempotent_and_conflicts_refused(self):
        await self._elevate_panel()
        first = await self._run(_register())
        again = await self._run(_register())
        self.assertEqual(first, again)
        self.assertEqual(1, len(self.storage.get_credential_identity_registry()["identities"]))
        with self.assertRaisesRegex(Error, "credential_registration_request_conflict"):
            await self._run(_register(credential_value="something else"))

    async def test_invalid_codes_and_requests_are_refused(self):
        await self._elevate_panel()
        for request in (
            _register(credential_format="plain_text"),
            _register(credential_value="bad\x07code"),
            _register(credential_value="x" * 513),
            _register(request_id="short"),
            {**_register(), "extra": True},
        ):
            with self.subTest(request=request), self.assertRaises(Error):
                await self._run(request)

    async def test_storage_is_restored_when_the_save_fails(self):
        await self._elevate_panel()
        self.storage.save.side_effect = OSError("disk full")
        with self.assertRaises(OSError):
            await self._run(_register())
        self.assertEqual([], self.storage.get_credential_identity_registry().get("identities", []))

    # --- panel readers ------------------------------------------------------

    async def test_panel_readers_switch_trusts_both_readers(self):
        with self.assertRaisesRegex(Error, "credential_registration_admin_required"):
            await self._run({"operation": "panel_readers", "request_id": "readers-0001", "enabled": True})
        await self._elevate_panel()
        result = await self._run({"operation": "panel_readers", "request_id": "readers-0002", "enabled": True})
        self.assertEqual({"enabled": True, "trusted": True}, result["panel_readers"]["qr"])
        self.assertTrue(result["panel_readers"]["enabled"])
        self.protocol.manager.async_invalidate_credential_auth_session_for_readers.assert_awaited()
        result = await self._run({"operation": "panel_readers", "request_id": "readers-0003", "enabled": False})
        self.assertFalse(result["panel_readers"]["nfc"]["trusted"])
        self.assertFalse(result["panel_readers"]["enabled"])

    async def test_phones_have_no_panel_readers(self):
        self.protocol.auth.phone_user = "admin"
        phone = _connection()
        record = self.protocol.devices.data["devices"]["phone-1"]
        await self.access.elevate(PHONE_PROFILE, "ha-phone", phone, record, method="admin_pin", credential="9876")
        with self.assertRaisesRegex(Error, "alarm_panel_required"):
            await self._run({"operation": "panel_readers", "request_id": "readers-0001", "enabled": True},
                            profile=PHONE_PROFILE, ha_user="ha-phone", connection=phone)

    # --- requests started from the Users panel -----------------------------

    def _start(self, **fields):
        args = {"device_id": "panel-1", "user_id": "joao", "credential_id": None, "label": "Joao's keyring",
                "initiated_by": "Ana", "owner_ha_user_id": "ha-admin"}
        args.update(fields)
        return self.service.start(**args)

    async def test_panel_request_registers_without_a_pin_on_the_panel(self):
        started = self._start()
        self.assertEqual("waiting", started["status"])
        self.assertEqual(["panel-1"], self.protocol.published)
        panel_view = self.service.device_policy(self.protocol.devices.data["devices"]["panel-1"])
        self.assertEqual({"request_id", "status", "user_name", "label", "expires_at", "remaining_seconds"},
                         set(panel_view))
        self.assertIsNone(self.service.device_policy(self.protocol.devices.data["devices"]["phone-1"]))
        options = self.service.options(PANEL_PROFILE, "ha-panel", self.panel)
        self.assertEqual(started["request_id"], options["panel_request"]["request_id"])
        # The panel's own user/label fields cannot redirect the request.
        result = await self._run(_register(user_id=None, label=None,
                                           registration_request_id=started["request_id"]))
        self.assertEqual("registered", result["status"])
        user, identity, _alias = self.storage.find_credential_identity_by_alias(
            "external_uid", "external_uid", "4006381333931", "raw")
        self.assertEqual("joao", user["id"])
        self.assertEqual("Joao's keyring", identity["label"])
        status = self.service.status(started["request_id"])
        self.assertEqual(("registered", "400638••••3931"), (status["status"], status["masked_value"]))
        self.assertIsNone(self.service.device_policy(self.protocol.devices.data["devices"]["panel-1"]))
        with self.assertRaisesRegex(Error, "registration_request_closed"):
            await self._run(_register("register-0002", user_id=None, credential_value="other",
                                      registration_request_id=started["request_id"]))

    async def test_panel_request_reports_a_duplicate(self):
        await self._elevate_panel()
        await self._run(_register())
        started = self._start()
        await self._run(_register("register-0002", user_id=None, registration_request_id=started["request_id"]))
        status = self.service.status(started["request_id"])
        self.assertEqual(("already_registered", "other_user"), (status["status"], status["owner"]))

    async def test_panel_request_expires_and_can_be_cancelled(self):
        started = self._start()
        self.clock.now += registration.REQUEST_TTL_SECONDS + 1
        self.assertEqual("expired", self.service.status(started["request_id"])["status"])
        with self.assertRaisesRegex(Error, "registration_request_expired"):
            await self._run(_register(user_id=None, registration_request_id=started["request_id"]))
        second = self._start()
        self.assertEqual("cancelled", self.service.cancel(second["request_id"])["status"])
        with self.assertRaisesRegex(Error, "registration_request_closed"):
            await self._run(_register("register-0002", user_id=None, registration_request_id=second["request_id"]))

    async def test_a_new_request_replaces_the_old_one_on_the_same_panel(self):
        first = self._start()
        second = self._start(user_id="maria")
        self.assertEqual("cancelled", self.service.status(first["request_id"])["status"])
        self.assertEqual("waiting", self.service.status(second["request_id"])["status"])

    async def test_request_goes_only_to_the_chosen_panel(self):
        started = self._start()
        self.protocol.auth.phone_user = "admin"
        phone = _connection()
        record = self.protocol.devices.data["devices"]["phone-1"]
        await self.access.elevate(PHONE_PROFILE, "ha-phone", phone, record, method="admin_pin", credential="9876")
        with self.assertRaisesRegex(Error, "registration_request_not_found"):
            await self._run(_register(user_id=None, registration_request_id=started["request_id"]),
                            profile=PHONE_PROFILE, ha_user="ha-phone", connection=phone)

    async def test_start_checks_panel_person_and_credential(self):
        with self.assertRaisesRegex(Error, "alarm_panel_not_found"):
            self._start(device_id="phone-1")
        with self.assertRaisesRegex(Error, "user_not_found"):
            self._start(user_id="nobody")
        with self.assertRaisesRegex(Error, "credential_not_found"):
            self._start(credential_id="cred_missing")

    async def test_panels_lists_active_alarm_panels_only(self):
        panels = self.service.panels()
        self.assertEqual(["panel-1"], [row["device_id"] for row in panels])
        self.assertFalse(panels[0]["busy"])
        self._start()
        self.assertTrue(self.service.panels()[0]["busy"])

    # --- cancelling, revoked tags and tags known to another kind of reader ---

    async def _scan_while_cancelling(self, *, fails):
        started = self.service.start(
            device_id="panel-1", user_id="maria", credential_id=None, label=None,
            initiated_by="Ana", owner_ha_user_id="ha",
        )
        saving, finish = asyncio.Event(), asyncio.Event()

        async def save(*_args, **_kwargs):
            saving.set()
            await finish.wait()
            if fails:
                raise OSError("disk full")

        self.storage.log_credential_audit = save
        task = asyncio.create_task(self._run(_register(
            user_id=None, label=None, registration_request_id=started["request_id"],
        )))
        await saving.wait()
        answer = self.service.cancel(started["request_id"])
        finish.set()
        await asyncio.gather(task, return_exceptions=True)
        return answer["status"], self.service.status(started["request_id"])["status"]

    async def test_cancel_during_the_save_reports_what_really_happened(self):
        self.assertEqual(("waiting", "registered"), await self._scan_while_cancelling(fails=False))
        self.assertNotIn(
            "home_alarm_credential_enrollment_cancelled", [event for event, _ in self.protocol.bus.events]
        )

    async def test_cancel_during_a_failing_save_cancels(self):
        self.assertEqual(("waiting", "cancelled"), await self._scan_while_cancelling(fails=True))
        self.assertEqual([], self.storage.get_credential_identity_registry().get("identities"))

    async def test_revoked_code_linked_to_its_credential_works_again(self):
        await self._elevate_panel()
        first = await self._run(_register())
        self.storage.revoke_credential_alias(first["alias_id"])
        again = await self._run(_register("register-0002", credential_id=first["credential_id"]))
        self.assertEqual("registered", again["status"])
        self.assertEqual(first["alias_id"], again["alias_id"])
        user, _identity, _alias = self.storage.find_credential_identity_by_alias(
            "external_uid", "external_uid", "4006381333931", "raw"
        )
        self.assertEqual("maria", user["id"])

    async def test_tag_registered_on_a_wall_reader_keeps_its_owner(self):
        await self._elevate_panel()
        identity = self.storage.add_credential_identity("joao", credential_type="rfid")
        self.storage.add_credential_alias(
            identity["credential_id"], kind="hardware_uid", value_format="rfid_uid",
            value="04AABBCC", normalization="upper_hex",
        )
        nfc = {"credential_format": "nfc_uid_v1", "credential_value": "04:AA:BB:CC", "capture": "nfc"}
        result = await self._run(_register(**nfc))
        self.assertEqual(("already_registered", "other_user"), (result["status"], result["owner"]))
        result = await self._run(_register("register-0002", user_id="joao", **nfc))
        self.assertEqual("registered", result["status"])

    # --- QR codes nobody confirmed --------------------------------------------

    async def _issue(self):
        readers = sys.modules[f"{PACKAGE}.mobile_credential_readers"]
        self.storage.log_credential_audit = AsyncMock()
        service = readers.MobileCredentialReaderService(self.protocol)
        self.addAsyncCleanup(service.async_close)
        issued = await service.issue_opaque_credential(user_id="maria", label="QR", actor="Ana")
        for row in self.storage.get_credential_identity_registry()["mobile_issuances"]:
            row["expires_at"] = "2020-01-01T00:00:00+00:00"
        return service, issued["credential_id"]

    async def test_unconfirmed_qr_code_is_removed_when_it_expires(self):
        service, credential_id = await self._issue()
        self.assertIsNotNone(service._issuance_cleanup_timer)
        await service._async_cleanup_issuances()
        self.assertIsNone(self.storage.get_credential_identity_by_id(credential_id))
        self.assertIsNone(service._issuance_cleanup_timer)

    async def test_failed_cleanup_is_tried_again(self):
        service, credential_id = await self._issue()
        self.storage.save.side_effect = OSError("disk full")
        with self.assertLogs(level="WARNING"):
            await service._async_cleanup_issuances()
        self.assertIsNotNone(self.storage.get_credential_identity_by_id(credential_id))
        self.assertIsNotNone(service._issuance_cleanup_timer)

    async def test_qr_code_an_administrator_enabled_is_kept(self):
        service, credential_id = await self._issue()
        self.storage.update_credential_identity(credential_id, enabled=True)
        await service._async_cleanup_issuances()
        self.assertTrue(self.storage.get_credential_identity_by_id(credential_id)["enabled"])


if __name__ == "__main__":
    unittest.main()
