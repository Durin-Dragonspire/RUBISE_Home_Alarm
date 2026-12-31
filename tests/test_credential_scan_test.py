"""Live scan test: shows who scanned and never acts on it."""
from __future__ import annotations

import copy
import json
from types import SimpleNamespace
from unittest.mock import AsyncMock, patch

from tests.test_credential_identity_completion import credential_manager_module as module
from tests.test_credential_reader_policy import PANEL, UID, ReaderPolicyTests as _Policy

DIRECT = {"behavior": "direct_action", "trust_level": "trusted_direct_action"}
DIRECT_READER = {"security_capability": "direct_action", "direct_action": "arm_away"}


class CredentialScanTestTests(_Policy):
    # Only the shared setup is wanted here, not the inherited test cases.
    for _name in [name for name in dir(_Policy) if name.startswith("test_")]:
        locals()[_name] = None
    del _name

    def build(self, **kwargs):
        super().build(**{"state": "disarmed", **kwargs})
        self.now = 1000.0
        self.manager._scan_test = module.CredentialScanTest(clock=lambda: self.now)

    async def start(self, **kwargs):
        self.build(**kwargs)
        self.test_id = (await self.manager.async_start_scan_test("reader_1"))["test_id"]

    def state(self):
        return self.manager.scan_test_state(self.test_id)

    def result(self):
        return self.state()["results"][0]

    def identity(self, kind):
        wanted = "fingerprint" if kind == "fingerprint" else "tag"
        return next(row for row in self.identities() if row["credential_type"] == wanted)

    def stored(self):
        registry = self.storage.get_credential_identity_registry()
        return copy.deepcopy([
            registry.get(key) for key in ("identities", "pending_actions", "recent_scans")
        ])

    async def test_recognized_scans_are_shown_and_do_nothing(self):
        for kind in ("tag", "fingerprint"):
            for policy, extra in (({}, {}), (DIRECT, DIRECT_READER)):
                for action in (None, "arm_away"):
                    with self.subTest(kind=kind, policy=policy, action=action):
                        await self.start(policy=policy, **extra)
                        before = self.stored()
                        await self.scan(kind, action=action)
                        shown = self.result()
                        self.assertTrue(shown["recognized"] and shown["allowed"], shown)
                        self.assertEqual(("Ana", kind), (shown["user_name"], shown["credential_type"]))
                        self.assertEqual(policy.get("behavior", "authorize_next_action"), shown["behavior"])
                        self.assertEqual("disarmed", self.alarm._state)
                        self.assertIsNone(self.manager._credential_auth_session)
                        self.assertEqual(before, self.stored())
                        if action:
                            self.assertEqual(
                                [("rejected", "credential_test_active")], self.keypad_results()
                            )

    async def test_unknown_scans_show_no_raw_id(self):
        await self.start()
        with patch("tests.test_credential_reader_policy.UID", "04DEADBEEF1122"):
            await self.scan("tag")
        self.assertEqual((False, "unknown_credential"), (self.result()["recognized"], self.result()["reason"]))
        everything = json.dumps([self.state(), self.storage.get_credential_audit_log()])
        self.assertNotIn("04DEADBEEF1122", everything)
        self.assertNotIn(UID, everything)

        await self.manager._handle_keypad_intent(SimpleNamespace(context=None, data={
            "managed_id": PANEL, "esphome_node_name": "panel",
            "payload": {"intent": "fingerprint_unmatched", "event_id": "scan_2"},
        }))
        self.assertEqual(("fingerprint", False), (self.result()["credential_type"], self.result()["recognized"]))
        self.assertEqual(2, len(self.state()["results"]))

    async def test_switched_off_credentials_and_people_are_named(self):
        for kind in ("tag", "fingerprint"):
            for reason in ("credential_disabled", "user_disabled"):
                with self.subTest(kind=kind, reason=reason):
                    await self.start()
                    if reason == "user_disabled":
                        self.storage.find_user_by_id("ana")["enabled"] = False
                    else:
                        self.identity(kind)["enabled"] = False
                    await self.scan(kind)
                    shown = self.result()
                    self.assertEqual(
                        (True, False, reason), (shown["recognized"], shown["allowed"], shown["reason"])
                    )

    async def test_the_test_gives_the_same_refusal_as_a_real_scan(self):
        cases = {
            "credential_kind_not_allowed_for_reader": {"allowed_credential_kinds": ["fingerprint"]},
            "role_not_allowed_for_reader": {"allowed_user_roles": ["admin"]},
            "reader_not_trusted_for_direct_action": {"policy": DIRECT, "security_capability": "authentication"},
            "reader_disabled": {"enabled": False},
            "credential_not_allowed_on_reader": {},
            "temporary_access_expired": {},
        }
        for kind in ("tag", "fingerprint"):
            for name, setup in cases.items():
                if kind == "fingerprint" and name == "credential_kind_not_allowed_for_reader":
                    continue  # An ESPHome reader always accepts its own fingerprints.
                with self.subTest(kind=kind, name=name):
                    seen = []
                    for testing in (False, True):
                        self.build(**setup)
                        if name == "credential_not_allowed_on_reader":
                            self.identity(kind).update(reader_access_mode="selected", allowed_reader_ids=["other"])
                        if name == "temporary_access_expired":
                            self.storage.find_user_by_id("ana")["temporary_access"] = {
                                "enabled": True, "ends_at": "2020-01-01T00:00:00+00:00",
                            }
                        if testing:
                            self.test_id = (await self.manager.async_start_scan_test("reader_1"))["test_id"]
                        audit = AsyncMock()
                        with patch.object(self.manager, "_audit_identity_scan", audit):
                            await self.scan(kind)
                        if testing:
                            audit.assert_not_awaited()
                            seen.append(self.result()["reason"])
                        else:
                            seen.append(audit.await_args.kwargs["reason"])
                    self.assertEqual(seen[0], seen[1])
                    self.assertTrue(seen[1])

    async def test_a_reader_that_may_not_authorize_still_names_the_person(self):
        cases = {
            "reader_untrusted": {"policy": {"trust_level": "untrusted"}, "security_capability": "untrusted"},
        }
        for kind in ("tag", "fingerprint"):
            for reason, setup in cases.items():
                with self.subTest(kind=kind, reason=reason):
                    await self.start(**copy.deepcopy(setup))
                    await self.scan(kind)
                    shown = self.result()
                    self.assertEqual(
                        (True, False, reason, "Ana"),
                        (shown["recognized"], shown["allowed"], shown["reason"], shown["user_name"]),
                    )

    async def test_an_old_slot_never_names_the_wrong_person(self):
        async def shown(**binding):
            await self.start()
            fingerprint = self.identity("fingerprint")
            fingerprint["enabled"] = False
            fingerprint["bindings"][0].update(binding)
            await self.scan("fingerprint")
            return self.result()

        self.assertEqual("Ana", (await shown())["user_name"])
        # The slot number is the same, but it was on a reader that was replaced.
        old = await shown(owner_incarnation_id="owner_0")
        self.assertEqual((False, None), (old["recognized"], old["user_name"]))

        # Two switched-off fingerprints claim the slot: it names nobody.
        await self.start()
        fingerprint = self.identity("fingerprint")
        fingerprint["enabled"] = False
        self.identities().append({**copy.deepcopy(fingerprint), "credential_id": "other", "user_id": "bob"})
        await self.scan("fingerprint")
        self.assertEqual((False, None), (self.result()["recognized"], self.result()["user_name"]))

    async def test_action_permission_and_pin_step_are_shown(self):
        await self.start(policy=DIRECT, **DIRECT_READER)
        self.identity("tag")["allowed_actions"] = ["disarm"]
        await self.scan("tag")
        self.assertEqual("credential_action_not_allowed", self.result()["reason"])
        await self.start(policy={**DIRECT, "additional_verification": "credential_then_pin"}, **DIRECT_READER)
        await self.scan("tag")
        self.assertEqual((True, "arm_away"), (self.result()["pin_required"], self.result()["action"]))

    async def test_a_test_never_blocks_a_real_disarm(self):
        for state in ("armed_away", "pending", "triggered", "arming_away", None):
            with self.subTest(state=state):
                await self.start()
                self.alarm._state = self.storage.data["state"] = state
                await self.scan("tag")
                self.assertIsNotNone(self.manager._credential_auth_session)
                self.assertEqual(
                    (False, "alarm_not_disarmed", []),
                    (self.state()["active"], self.state()["end_reason"], self.state()["results"]),
                )
                self.manager._clear_credential_auth_session("next")

    async def test_other_readers_work_normally(self):
        await self.start()
        self.manager._scan_test._session["reader_id"] = "reader_2"
        await self.scan("tag")
        self.assertIsNotNone(self.manager._credential_auth_session)
        self.assertEqual([], self.state()["results"])

    async def test_it_ends_by_itself(self):
        await self.start()
        for _ in range(119):
            self.now += 1
            self.assertTrue(self.state()["active"])
        self.now += 1
        self.assertEqual("expired", self.state()["end_reason"])
        await self.start()
        self.now += 10
        await self.scan("tag")
        self.assertIsNotNone(self.manager._credential_auth_session)
        self.assertEqual("dialog_closed", self.state()["end_reason"])

    async def test_an_enrollment_takes_over(self):
        await self.start()
        self.storage.get_credential_runtime().update(active=True, type="fingerprint")
        self.assertFalse(self.manager._scan_test_covers(self.storage.find_credential_reader("reader_1")))
        self.assertEqual("enrollment_started", self.state()["end_reason"])

    async def test_start_refusals_and_stop(self):
        await self.start()
        with self.assertRaisesRegex(ValueError, "test_busy"):
            await self.manager.async_start_scan_test("reader_1")
        self.assertEqual("not_found", self.manager.scan_test_state("someone_else")["end_reason"])
        await self.manager.async_stop_scan_test("someone_else")
        self.assertTrue(self.state()["active"])
        self.assertEqual("stopped", (await self.manager.async_stop_scan_test(self.test_id))["end_reason"])
        self.assertEqual(
            ["credential_scan_test_started", "credential_scan_test_ended"],
            [row["action"] for row in self.storage.get_credential_audit_log()
             if row["action"].startswith("credential_scan_test")],
        )
        with self.assertRaisesRegex(ValueError, "reader_not_found"):
            await self.manager.async_start_scan_test("nope")
        self.storage.get_credential_runtime().update(active=True, type="rfid")
        with self.assertRaisesRegex(ValueError, "test_busy"):
            await self.manager.async_start_scan_test("reader_1")
        self.build(state="armed_home")
        with self.assertRaisesRegex(ValueError, "alarm_not_disarmed"):
            await self.manager.async_start_scan_test("reader_1")


del _Policy
