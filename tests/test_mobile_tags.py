"""Tags scanned with the app: what they are, who may run them, and nothing more."""
from __future__ import annotations

import asyncio
import base64
import hashlib
import importlib
import json
import sys
import types
import unittest
from types import SimpleNamespace
from unittest.mock import AsyncMock, patch

from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import ec

from tests import test_recipe_engine_schedules as recipes  # first: it sets up Home Assistant
from tests import test_mobile_protocol as fixture
from tests.test_credential_identity_completion import credential_manager_module
from tests.test_nfc_credential_login import _session_manager
from tests.tag_registry import tag_registry

_PACKAGE = fixture.protocol_module.__name__.rsplit(".", 1)[0]
sys.modules[f"{_PACKAGE}.recipe_engine"] = recipes.recipe_engine
tags = importlib.import_module(f"{_PACKAGE}.mobile_tags")
memory = importlib.import_module(f"{_PACKAGE}.tag_memory")
readers = importlib.import_module(tags.__package__ + ".mobile_credential_readers")

LIGHTS = "0b6d0a52-6a9c-4d0e-9d0c-0123456789ab"
ALICE_TOKEN = "RUBISE-CREDENTIAL:v1:" + "A" * 43
BOB_TOKEN = "RUBISE-CREDENTIAL:v1:" + "B" * 43
OLD_TOKEN = "RUBISE-CREDENTIAL:v1:" + "C" * 43


class _Context:
    count = 0

    def __init__(self, user_id=None):
        _Context.count += 1
        self.id = f"context-{_Context.count}"
        self.user_id = user_id


class TagServiceTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        await fixture.MobileProtocolTests.asyncSetUp(self)
        self.record = next(iter(self.devices.data["devices"].values()))
        bob = {"id": "bob", "name": "Bob", "role": "user", "enabled": True}
        self.storage.data["users"].append(bob)
        self.owners = {
            ALICE_TOKEN: ("alice", True), BOB_TOKEN: ("bob", True), OLD_TOKEN: ("alice", False),
        }
        self.duress_pins, self.auth_calls, self.activity, self.scans = {}, [], [], []
        self.locked = False

        def owner(value, active):
            found = self.owners.get(value)
            if not found or found[1] is not active:
                return None
            return next(user for user in self.storage.data["users"] if user["id"] == found[0])

        def find(_kind, _format, value, _normalization):
            user = owner(value, True)
            return (user, {"credential_id": "c"}, {"alias_id": "a"}) if user else (None, None, None)

        def find_inactive(_kind, _format, value, _normalization):
            user = owner(value, False)
            return (user, {"credential_id": "c"}, "credential_disabled") if user else None

        async def authenticate(pin, action):
            self.auth_calls.append((pin, action))
            return {"123456": self.storage.data["users"][0]}.get(pin)

        async def log_user_activity(user, action, result, details=None, extra=None, **_):
            self.activity.append(((user or {}).get("id"), action, result, details, extra))

        async def scan_tag(_hass, tag_id, device_id, context=None):
            self.scans.append((tag_id, device_id, context))

        self.storage.find_credential_identity_by_alias = find
        self.storage.find_inactive_credential_by_alias = find_inactive
        self.storage.find_other_tag_uid_owner = lambda uid, user_id=None: (
            {"user_id": "bob", "enabled": True} if uid == "04AABBCCDD" else None
        )
        self.storage.credential_value_hash = lambda *parts: hashlib.sha256(
            repr(parts).encode()
        ).hexdigest()
        self.storage.match_emergency_pin = lambda pin: self.duress_pins.get(pin)
        self.storage.log_user_activity = log_user_activity
        self.audit = []

        async def log_credential_audit(action, result="success", *, extra=None, **_):
            self.audit.append({"action": action, "result": result, **(extra or {})})

        self.storage.log_credential_audit = log_credential_audit
        self.storage.get_lockout_state = lambda: {
            "locked": self.locked, "retry_after": 30 if self.locked else 0,
        }
        self.alarm._authenticate_code = authenticate
        self.alarm._sos_auth_user = lambda profile="duress": {
            "id": "sos_duress", "role": "admin", "enabled": True, "_sos": True,
            "_sos_profile": profile,
        }
        self.storage.sos_config = {"enabled": True, "allow_lockout_bypass": True}
        self.ha_tags = {LIGHTS: "Living room lights", "04-A1-B2-C3": None, "Kitchen": None}
        entities = tag_registry(self.ha_tags)
        helpers = types.ModuleType("homeassistant.helpers")
        helpers.__path__ = []
        helpers.entity_registry = entities
        components = types.ModuleType("homeassistant.components")
        components.__path__ = []
        tag_module = types.ModuleType("homeassistant.components.tag")
        tag_module.async_scan_tag = scan_tag
        core = sys.modules["homeassistant.core"]
        modules = patch.dict(sys.modules, {
            "homeassistant.helpers": helpers,
            "homeassistant.helpers.entity_registry": entities,
            "homeassistant.components": components,
            "homeassistant.components.tag": tag_module,
        })
        modules.start()
        self.addCleanup(modules.stop)
        context = patch.object(core, "Context", _Context, create=True)
        context.start()
        self.addCleanup(context.stop)
        self.service = tags.service_for(self.protocol)

    def _as_panel(self):
        self.record.update(
            usage_profile="shared_alarm_interface",
            approved_usage_profile="shared_alarm_interface",
            assigned_user_id=None,
        )

    def _resolve(self, value, fmt="ha_tag_v1"):
        return self.service.resolve("profile-1", "ha-user-1", credential_format=fmt, value=value)

    async def _run(self, value=LIGHTS, run_id="run-00000001", fmt="ha_tag_v1", **authorization):
        return await self.service.run(
            "profile-1", "ha-user-1", run_id=run_id, credential_format=fmt, value=value,
            authorization=authorization or None,
        )

    # ── What a tag is ──

    async def test_a_known_home_assistant_tag_is_found_in_every_form(self):
        for value, fmt in (
            (LIGHTS, "ha_tag_v1"),
            (LIGHTS.upper(), "ha_tag_v1"),
            (f"https://www.home-assistant.io/tag/{LIGHTS}", "ha_tag_v1"),
            (f"https://www.home-assistant.io/tag/{LIGHTS}", "scanned_code_v1"),
        ):
            with self.subTest(value=value, fmt=fmt):
                self.assertEqual({
                    "schema_version": 1, "kind": "home_assistant",
                    "name": "Living room lights", "requires": "none",
                }, self._resolve(value, fmt))
        self.assertEqual("home_assistant", self._resolve("04A1B2C3", "nfc_uid_v1")["kind"])
        self.assertIsNone(self._resolve("Kitchen", "scanned_code_v1")["name"])

    async def test_other_codes_are_unknown_and_never_reach_home_assistant(self):
        for value, fmt in (
            ("1b6d0a52-6a9c-4d0e-9d0c-0123456789ab", "ha_tag_v1"),
            (f"https://example.com/tag/{LIGHTS}", "scanned_code_v1"),
            (f"https://user@www.home-assistant.io/tag/{LIGHTS}", "scanned_code_v1"),
            ("https://[broken", "scanned_code_v1"),
            ("05A1B2C3", "nfc_uid_v1"),
        ):
            with self.subTest(value=value):
                self.assertEqual({
                    "schema_version": 1, "kind": "unknown", "can_set_up": False,
                }, self._resolve(value, fmt))
        result = await self._run("1b6d0a52-6a9c-4d0e-9d0c-0123456789ab")
        self.assertEqual(("rejected", "tag_not_set_up"), (result["status"], result["reason"]))
        self.assertEqual([], self.scans)

    async def test_setting_up_an_unknown_tag_is_offered_to_admins_and_on_panels(self):
        user = self.storage.data["users"][0]
        for role, offered in (("admin", True), ("user", False), ("guest", False)):
            with self.subTest(role=role), patch.dict(user, role=role):
                self.assertIs(offered, self._resolve("Kitchen shelf", "scanned_code_v1")["can_set_up"])
        # A panel doesn't know who scanned; its Tags page asks for admin access.
        self._as_panel()
        self.assertIs(True, self._resolve("Kitchen shelf", "scanned_code_v1")["can_set_up"])

    async def test_a_phone_learns_only_whether_a_personal_tag_is_its_own(self):
        base = {"schema_version": 1, "kind": "personal"}
        self.assertEqual(
            {**base, "mine": True, "active": True}, self._resolve(ALICE_TOKEN, "rubise_opaque_v1"))
        self.assertEqual(
            {**base, "mine": True, "active": False}, self._resolve(OLD_TOKEN, "rubise_opaque_v1"))
        # Neither whose it is, nor that it no longer works.
        self.assertEqual({**base, "mine": False}, self._resolve(BOB_TOKEN, "rubise_opaque_v1"))
        self.assertEqual({**base, "mine": False}, self._resolve("04AABBCCDD", "nfc_uid_v1"))
        self._as_panel()
        self.assertEqual(base, self._resolve(BOB_TOKEN, "rubise_opaque_v1"))

    async def test_a_personal_tag_never_runs_as_a_home_assistant_tag(self):
        self.owners[LIGHTS] = ("bob", False)
        self.assertEqual("personal", self._resolve(LIGHTS)["kind"])
        self.assertEqual("tag_not_set_up", (await self._run())["reason"])
        self.assertEqual([], self.scans)

    async def test_a_personal_tag_with_its_own_id_in_home_assistant_stays_personal(self):
        # Home Assistant accepts any text as a tag's ID, not only a UUID.
        self.ha_tags["aabb01"] = "Bob's keys"
        for active in (True, False):
            bob = self.storage.data["users"][1]
            known = ("home_assistant_tag", "ha_tag_id", "aabb01", "raw")
            self.storage.find_credential_identity_by_alias = lambda *lookup: (
                (bob, {"credential_id": "c"}, {}) if active and lookup == known else (None, None, None))
            self.storage.find_inactive_credential_by_alias = lambda *lookup: (
                (bob, {"credential_id": "c"}, "credential_disabled") if not active and lookup == known else None)
            for value, fmt in (
                ("aabb01", "ha_tag_v1"), ("AABB01", "scanned_code_v1"),
                ("https://www.home-assistant.io/tag/aabb01", "scanned_code_v1"),
            ):
                with self.subTest(active=active, value=value, fmt=fmt):
                    self.assertEqual("personal", self._resolve(value, fmt)["kind"])
                    self.assertEqual({"user_id": "bob", "active": active}, tags.personal_tag(self.storage, fmt, value))
            links = sys.modules[f"{tags.__package__}.action_tag_links"]
            with self.assertRaisesRegex(ValueError, "tag_is_personal"):
                links.resolve_link(
                    self.storage, {"type": "home_assistant", "tag_id": "aabb01"}, record_id="new", hass=self.hass)
            options = sys.modules[f"{tags.__package__}.action_tags"].editor_options(self.hass, self.storage)
            self.assertIn(
                {"tag_id": "aabb01", "name": "Bob's keys", "used_as": "personal"}, options["home_assistant_tags"])
        self.assertEqual("tag_not_set_up", (await self._run("aabb01", fmt="scanned_code_v1"))["reason"])
        self.assertEqual([], self.scans)

    async def test_only_working_phones_and_approved_panels_may_ask(self):
        for change, code in (
            ({"status": "pending"}, "device_not_active"),
            ({"usage_profile": "notification_only"}, "action_not_available"),
            ({"usage_profile": "shared_alarm_interface",
              "approved_usage_profile": "personal"}, "alarm_panel_required"),
            ({"role_request": {"status": "pending_approval"}}, "role_change_pending"),
        ):
            with self.subTest(code=code), patch.dict(self.record, change):
                for call in (lambda: self._resolve(LIGHTS), None):
                    with self.assertRaises(tags.MobileTagError) as raised:
                        self._resolve(LIGHTS) if call else await self._run()
                    self.assertEqual(code, raised.exception.code)
        self.assertEqual([], self.scans)

    async def test_trying_codes_is_limited(self):
        for _ in range(tags.RESOLVE_LIMIT):
            self._resolve(LIGHTS)
        with self.assertRaises(tags.MobileTagError) as raised:
            self._resolve(LIGHTS)
        self.assertEqual("tag_scan_limit", raised.exception.code)

    # ── Running it ──

    async def test_a_phone_runs_the_tag_as_its_own_person(self):
        result = await self._run()
        self.assertEqual("completed", result["status"])
        self.assertEqual("Living room lights", result["name"])
        [(tag_id, _device, context)] = self.scans
        self.assertEqual((LIGHTS, "ha-user-1"), (tag_id, context.user_id))
        self.assertEqual(
            ("alice", "tag_run", "success", "Living room lights"), self.activity[0][:4])
        self.assertEqual([], self.alarm.executions)
        self.assertNotIn(LIGHTS, json.dumps(self.activity))
        self.assertNotIn(LIGHTS, json.dumps(self.devices.data["idempotency"]))

    async def test_the_same_run_is_answered_again_but_runs_once(self):
        first = await self._run()
        self.assertEqual(first, await self._run())
        self.assertEqual(1, len(self.scans))
        with self.assertRaises(fixture.protocol_module.MobileProtocolError) as raised:
            await self._run("Kitchen", fmt="scanned_code_v1")
        self.assertEqual("idempotency_conflict", raised.exception.code)
        await self._run(run_id="run-00000002")
        self.assertEqual(2, len(self.scans))

    async def test_an_interrupted_run_is_not_repeated(self):
        with patch.object(self.service, "_run", side_effect=asyncio.CancelledError):
            with self.assertRaises(asyncio.CancelledError):
                await self._run()
        self.assertEqual("outcome_unknown", (await self._run())["status"])
        self.assertEqual([], self.scans)

    async def test_a_phone_without_its_person_runs_nothing(self):
        self.storage.data["users"][0]["enabled"] = False
        self.assertEqual("user_unavailable", (await self._run())["reason"])
        self.storage.data["users"][0]["enabled"] = True
        self.hass.data["home_alarm"]["profile_auth"].has_device_authority = lambda _id: False
        self.assertEqual("profile_login_required", (await self._run(run_id="run-00000002"))["reason"])
        self.assertEqual([], self.scans)

    async def test_a_panel_always_asks_who_it_is(self):
        self._as_panel()
        self.assertEqual("identity", self._resolve(LIGHTS)["requires"])
        for number, authorization in enumerate(({}, {"method": "session"}, {"method": "pin"},
                                                {"method": "pin", "pin": "12"})):
            result = await self._run(run_id=f"run-1000000{number}", **authorization)
            self.assertEqual("rejected", result["status"], authorization)
        self.assertEqual([], self.auth_calls)
        self.assertEqual([], self.scans)

    async def test_a_panel_runs_the_tag_for_the_person_whose_pin_was_typed(self):
        self._as_panel()
        result = await self._run(method="pin", pin="123456")
        self.assertEqual("completed", result["status"])
        self.assertEqual([("123456", "tag_run")], self.auth_calls)
        self.assertEqual("alice", self.activity[0][0])
        self.assertNotIn("123456", repr(self.devices.data["idempotency"]))

    async def test_a_wrong_pin_counts_once_and_reports_the_lockout(self):
        self._as_panel()
        for _ in range(2):
            result = await self._run(method="pin", pin="000000")
            self.assertEqual("invalid_pin", result["reason"])
        self.assertEqual(1, len(self.auth_calls))
        self.locked = True
        result = await self._run(run_id="run-00000002", method="pin", pin="000000")
        self.assertEqual(("lockout_active", 30), (result["reason"], result["retry_after"]))
        self.assertEqual([], self.scans)

    async def test_a_duress_pin_calls_for_help_and_looks_like_any_other(self):
        self._as_panel()
        normal = await self._run(method="pin", pin="123456")
        self.duress_pins["246810"] = {"profile": "duress"}
        duress = await self._run(run_id="run-00000002", method="pin", pin="246810")
        self.assertEqual({**normal, "run_id": "run-00000002"}, duress)
        self.assertEqual("sos_duress", self.alarm.executions[0][1])
        self.assertEqual(2, len(self.scans))
        self.assertIsNone(self.activity[1][0])

    async def test_a_change_while_the_pin_is_checked_stops_the_run(self):
        self._as_panel()
        original = self.alarm._authenticate_code
        changes = {
            "device_authority_changed": lambda: self.record.update(security_epoch=99),
            "tag_not_set_up": lambda: self.ha_tags.pop(LIGHTS),
        }
        for number, (reason, change) in enumerate(changes.items()):
            async def authenticate(pin, action, change=change):
                user = await original(pin, action)
                change()
                return user

            self.alarm._authenticate_code = authenticate
            result = await self._run(run_id=f"run-2000000{number}", method="pin", pin="123456")
            self.assertEqual(reason, result["reason"])
        self.assertEqual([], self.scans)

    async def test_a_failed_report_says_so(self):
        with patch.object(tags.action_tag_runner, "report_scan", side_effect=RuntimeError), \
                self.assertLogs(tags.__name__, "ERROR"):
            result = await self._run()
        self.assertEqual(("failed", "tag_run_failed"), (result["status"], result["reason"]))

    async def test_rubise_ignores_the_scan_it_reported_itself(self):
        await self._run()
        context = self.scans[0][2]
        self.assertTrue(memory.is_reported_tag_scan(self.hass, context))
        self.assertFalse(memory.is_reported_tag_scan(self.hass, _Context("ha-user-1")))
        self.assertFalse(memory.is_reported_tag_scan(self.hass, None))


class ReportedScanListenerTests(unittest.IsolatedAsyncioTestCase):
    async def test_a_reported_scan_is_no_reader_and_no_refusal(self):
        manager = _session_manager()
        manager._audit_identity_scan = AsyncMock()
        before = json.dumps(manager.storage.data["credential_identity"], sort_keys=True, default=str)
        context = _Context("ha-user-1")
        manager.hass.data[credential_manager_module.DOMAIN]["reported_tag_scans"] = [context.id]
        event = SimpleNamespace(data={"tag_id": LIGHTS, "device_id": "phone"}, context=context)
        with self.assertNoLogs(credential_manager_module.__name__, "WARNING"):
            await manager._handle_tag_scanned(event)
        self.assertEqual(before, json.dumps(
            manager.storage.data["credential_identity"], sort_keys=True, default=str))
        manager._audit_identity_scan.assert_not_awaited()
        # Any other event with a user is still refused.
        event.context = _Context("ha-user-1")
        with self.assertLogs(credential_manager_module.__name__, "WARNING"):
            await manager._handle_tag_scanned(event)


class PersonalTagOnPanelTests(unittest.IsolatedAsyncioTestCase):
    """A personal tag answers "who is it" with the real rules, and does nothing else."""

    async def asyncSetUp(self):
        self.manager = _session_manager()
        self.manager._credential_auth_session = None
        # The storage stand-in has a fixed clock; the panel session follows it.
        clock = patch.object(readers, "_now", credential_manager_module.utcnow)
        clock.start()
        self.addCleanup(clock.stop)
        self.storage = self.manager.storage
        self.storage.save = AsyncMock(return_value=True)
        self.identity = self.storage.add_credential_identity(
            "user_1", allowed_actions=["arm_home", "disarm"])
        self.storage.add_credential_alias(
            self.identity["credential_id"], kind="external_uid", value_format="external_uid",
            value=ALICE_TOKEN, normalization="raw", source="test", verified=True)
        self.key = ec.generate_private_key(ec.SECP256R1())
        self.record = {
            "device_id": "device-1", "profile_id": "profile-1", "ha_user_id": "ha-user-1",
            "device_name": "Hall", "status": "active", "security_epoch": 1,
            "usage_profile": "shared_alarm_interface",
            "identity_key": {
                "algorithm": "ES256_DER", "key_id": "k",
                "public_key": base64.b64encode(self.key.public_key().public_bytes(
                    serialization.Encoding.DER,
                    serialization.PublicFormat.SubjectPublicKeyInfo)).decode(),
            },
        }
        self.manager.hass.data[credential_manager_module.DOMAIN]["credential_manager"] = self.manager
        self.service = readers.MobileCredentialReaderService(SimpleNamespace(
            devices=SimpleNamespace(
                data={"devices": {"device-1": self.record}},
                require_for_connection=lambda *_args: self.record,
            ),
            storage=self.storage,
            hass=SimpleNamespace(data={"home_alarm": {"credential_manager": self.manager}}),
        ))
        self.reader_id = self.service._reader_id(self.record, "qr")
        self.service._reader(self.record, "qr", create=True)
        self._configure()
        self.acted = AsyncMock(return_value=True)
        self.manager._handle_authenticated_credential = self.acted
        self.scan = 0

    def _configure(self, behavior="authorize_next_action", **changes):
        trust = "trusted_direct_action" if behavior == "direct_action" else "trusted_authentication"
        reader = dict(self.storage.find_credential_reader(self.reader_id))
        reader.update({
            "enabled": True, "lifecycle_state": "active", "trust_level": "trusted",
            "scan_cooldown_seconds": 0,
            "authorization_policy": {
                "behavior": behavior, "trust_level": trust, "direct_action": "disarm",
                "additional_verification": changes.pop("verification", "credential_only"),
            },
            **changes,
        })
        self.storage.upsert_credential_reader(reader)

    async def _identify(self, value=ALICE_TOKEN, *, purpose="tag_run", run_id="run-00000001",
                        signed_run_id=None):
        self.scan += 1
        self.service._sessions.clear()
        session = self.service.open_session(
            "profile-1", "ha-user-1", reader_id=self.reader_id, purpose=purpose)
        common = {
            "session_id": session["reader_session_id"], "presentation_id": f"scan-{self.scan}",
            "credential_format": "rubise_opaque_v1",
        }
        challenge = self.service.presentation_challenge(
            "profile-1", "ha-user-1", **common,
            evidence_digest=hashlib.sha256(value.encode()).hexdigest(),
            pending_action_id=signed_run_id or run_id)
        signature = self.key.sign(
            base64.b64decode(challenge["challenge"]), ec.ECDSA(hashes.SHA256()))
        self.signed = {
            **common, "credential_value": value, "challenge_id": challenge["challenge_id"],
            "signature": base64.b64encode(signature).decode(),
        }
        return await self.service.identify("profile-1", "ha-user-1", run_id=run_id, **self.signed)

    def _assert_nothing_happened(self):
        self.acted.assert_not_awaited()
        self.assertIsNone(self.manager._credential_auth_session)

    async def test_it_names_the_person_and_operates_nothing(self):
        # Also at a panel where this tag would disarm straight away.
        for behavior in ("authorize_next_action", "direct_action"):
            with self.subTest(behavior=behavior):
                self._configure(behavior)
                user, reason = await self._identify()
                self.assertEqual(("user_1", None), (user and user["id"], reason))
                self._assert_nothing_happened()

    async def test_the_rules_for_personal_tags_still_apply(self):
        cases = (
            ({"allowed_user_roles": ["guest"]}, "role_not_allowed_for_reader"),
            ({"verification": "credential_then_pin"}, "pin_required"),
            ({"behavior": "identify_only"}, "reader_identify_only"),
        )
        for changes, expected in cases:
            with self.subTest(expected=expected):
                self._configure(**{"allowed_user_roles": ["admin", "user"], **changes})
                self.assertEqual((None, expected), await self._identify())
        self._configure(allowed_user_roles=["admin", "user"])
        self.assertEqual((None, "unknown_credential"), await self._identify(BOB_TOKEN))
        self.storage.update_credential_identity(self.identity["credential_id"], enabled=False)
        self.assertEqual((None, "unknown_credential"), await self._identify())
        self._assert_nothing_happened()

    async def test_the_signature_holds_for_one_run_and_one_use(self):
        with self.assertRaises(readers.MobileCredentialReaderError) as raised:
            await self._identify(signed_run_id="run-00000009")
        self.assertEqual("presentation_challenge_mismatch", raised.exception.code)
        await self._identify()
        with self.assertRaises(readers.MobileCredentialReaderError) as raised:
            await self.service.identify(
                "profile-1", "ha-user-1", run_id="run-00000001", **self.signed)
        self.assertEqual("presentation_challenge_expired", raised.exception.code)

    async def test_a_personal_code_still_disarms_at_the_panel(self):
        # Codes are no hardware numbers; they were once refused as such.
        self.service.identify = lambda profile_id, ha_user_id, *, run_id, **signed: (
            self.service.present(
                profile_id, ha_user_id, requested_action="disarm", pending_action_id=run_id, **signed))
        challenge = self.service.presentation_challenge
        self.service.presentation_challenge = lambda *args, **fields: challenge(
            *args, requested_action="disarm", **fields)
        self.manager._send_reader_feedback = AsyncMock()
        await self._identify(purpose="runtime")
        self.acted.assert_awaited_once()
        self.assertEqual("disarm", self.acted.await_args.kwargs["requested_action"])
        self.assertEqual("user_1", self.acted.await_args.kwargs["user"]["id"])

    async def test_a_tag_session_and_an_alarm_session_are_not_interchangeable(self):
        with self.assertRaises(readers.MobileCredentialReaderError) as raised:
            await self._identify(purpose="runtime")
        self.assertEqual("reader_session_purpose_invalid", raised.exception.code)
        original = self.service.identify

        async def present(profile_id, ha_user_id, *, run_id, **signed):
            return await self.service.present(
                profile_id, ha_user_id, pending_action_id=run_id, **signed)

        self.service.identify = present
        with self.assertRaises(readers.MobileCredentialReaderError) as raised:
            await self._identify()
        self.assertEqual("reader_session_purpose_invalid", raised.exception.code)
        self.service.identify = original
        self._assert_nothing_happened()


if __name__ == "__main__":
    unittest.main()
