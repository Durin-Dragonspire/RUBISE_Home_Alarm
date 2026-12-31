"""The guided alarm test records fingerprints like tags and never acts on them."""
from __future__ import annotations

import copy
from types import SimpleNamespace
from unittest.mock import patch

# Loaded first: it installs its own Home Assistant stand-ins.
from tests import test_guided_alarm_test as guided_tests
from tests.test_credential_identity_completion import credential_manager_module as module
from tests.test_credential_reader_policy import PANEL, ReaderPolicyTests as _Policy

DIRECT = {"behavior": "direct_action", "trust_level": "trusted_direct_action"}


class GuidedFingerprintTests(_Policy):
    # Only the shared setup is wanted here, not the inherited test cases.
    for _name in [name for name in dir(_Policy) if name.startswith("test_")]:
        locals()[_name] = None
    del _name

    async def start(self, *, scope=None, **kwargs):
        self.build(**{"state": "disarmed", **copy.deepcopy(kwargs)})
        self.alarm._alarm_incident_id = self.alarm._deadline = None
        self.guided = guided_tests.guided.GuidedTestManager(self.hass, guided_tests.FakeStorage())
        await self.guided.create_session({
            "sensor_ids": ["motion_1"], "phases": ["walk_test", "credentials"],
            "acknowledged": True, **(scope or {}),
        })
        await self.guided.command("start", {})
        self.hass.data["home_alarm"]["guided_test_manager"] = self.guided

    def seen(self):
        return self.guided.active_session["credential_observations"]

    async def message(self, intent):
        await self.manager._handle_keypad_intent(SimpleNamespace(context=None, data={
            "managed_id": PANEL, "esphome_node_name": "panel",
            "payload": {"intent": intent, "event_id": "scan_2"},
        }))

    def identity(self):
        return next(row for row in self.identities() if row["credential_type"] == "fingerprint")

    async def test_known_fingerprints_are_shown_and_do_nothing(self):
        for options in ({}, {"policy": DIRECT, "security_capability": "direct_action", "direct_action": "arm_away"}):
            for action in (None, "arm_away"):
                with self.subTest(options=options, action=action):
                    await self.start(**options)
                    before = copy.deepcopy(self.identities())
                    await self.scan("fingerprint", action=action)
                    self.assertEqual(
                        [("recognized", "known", "Ana", "Hall", "fingerprint", self.identity()["credential_id"])],
                        [(row["status"], row["classification"], row["user_name"], row["reader_name"],
                          row["credential_type"], row["credential_id"]) for row in self.seen()],
                    )
                    self.assertEqual("disarmed", self.alarm._state)
                    self.assertIsNone(self.manager._credential_auth_session)
                    self.assertEqual(before, self.identities())
                    self.assertEqual(
                        [("rejected", "guided_test_active")] if action else [], self.keypad_results()
                    )

    async def test_unknown_and_switched_off_fingerprints_are_denied(self):
        async def result():
            self.assertEqual(1, len(self.seen()))
            return self.seen()[0]["status"], self.seen()[0]["user_name"]

        await self.start()
        await self.message("fingerprint_unmatched")
        self.assertEqual(("denied", ""), await result())
        await self.start()
        self.identity()["enabled"] = False
        await self.scan("fingerprint")
        self.assertEqual(("denied", ""), await result())
        await self.start()
        self.storage.find_user_by_id("ana")["enabled"] = False
        await self.scan("fingerprint")
        self.assertEqual(("denied", ""), await result())

    async def test_a_module_failure_is_shown_once_and_still_handled(self):
        await self.start()
        real_reader = self.manager.async_ensure_esphome_reader

        async def suspected_reader(*args, **kwargs):
            return {**await real_reader(*args, **kwargs), "fingerprint_module_protection": {
                "enabled": True, "security_method": "enhanced_protected", "state": "replacement_suspected",
            }}

        self.manager.async_ensure_esphome_reader = suspected_reader
        with patch.object(module, "uses_enhanced_fingerprint_component", lambda _method: True):
            await self.scan("fingerprint", action="disarm")
        self.assertEqual(["denied"], [row["status"] for row in self.seen()])
        self.assertEqual([("rejected", "replacement_suspected")], self.keypad_results())

    async def test_paused_and_out_of_scope_scans_add_no_result(self):
        await self.start()
        await self.guided.command("pause", {})
        await self.scan("fingerprint")
        self.assertEqual([], self.seen())
        self.assertIsNone(self.manager._credential_auth_session)
        await self.start(scope={"credential_ids": ["credential_1"]})
        await self.scan("fingerprint")
        self.assertEqual([], self.seen())
        self.assertEqual("out_of_scope_credential_observed", self.guided.active_session["events"][-1]["type"])

    async def test_fingerprints_work_normally_without_a_session(self):
        await self.start()
        await self.guided.command("finish", {})
        await self.scan("fingerprint")
        self.assertIsNotNone(self.manager._credential_auth_session)


del _Policy
