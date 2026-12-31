"""Compatible MQTT command mode (opt-in) for standard MQTT alarm panels.

Every test uses a mocked alarm entity; nothing reaches a real alarm.
"""
from __future__ import annotations

import asyncio
import json
import types
import unittest
from unittest.mock import AsyncMock

from mqtt_runtime import MQTTRuntime, validate_payload_names, COMPAT_COMMAND_PAYLOAD_KEYS
from test_mqtt_reliability import Broker, MemoryStore, manager_class


class CompatibleCommandTests(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.broker = Broker()
        cls, self.cfg = manager_class(self.broker)
        self.cfg["enabled"] = True
        self.cfg["commands"].update(enabled=True, protocol="compatible")
        self.executed = []
        self.no_code = []

        async def execute(action, **kwargs):
            reason = kwargs["execution_guard"]()
            if reason:
                return {"accepted": False, "reason": reason}
            if kwargs.get("code") != "1234":
                return {"accepted": False, "reason": "invalid_code"}
            self.executed.append(action)
            return {"accepted": True}

        async def execute_without_code(action, user, method, **kwargs):
            self.no_code.append(action)
            return True

        self.hass = types.SimpleNamespace(
            data={"home_alarm": {}}, loop=asyncio.get_running_loop(), async_create_task=asyncio.create_task,
            config_entries=types.SimpleNamespace(async_loaded_entries=lambda domain: [object()]),
            bus=types.SimpleNamespace(async_listen=lambda name, callback: (lambda: None)),
        )
        self.storage = types.SimpleNamespace(
            data={"sensor_manager": {"sensors": {}}, "modes": {"armed_away": {"enabled": True}}},
            get_mqtt=lambda: self.cfg, get_lockout_state=lambda: {}, get_sos_runtime=lambda: {},
            get_credential_identity_registry=lambda: {"readers": []},
        )
        self.alarm = types.SimpleNamespace(
            alarm_state="disarmed", async_execute_card_command=execute,
            async_execute_authenticated_action=execute_without_code,
            _process_normalized_sensor_event=AsyncMock(),
        )
        self.manager = cls(self.hass, self.storage, self.alarm)
        self.manager._runtime = MQTTRuntime(MemoryStore())
        await self.manager.async_setup()

    async def asyncTearDown(self):
        await self.manager.async_unload()

    async def send(self, payload, *, retain=False):
        msg = types.SimpleNamespace(topic=self.manager._topics()["command"], payload=payload, retain=retain, qos=1)
        await self.manager._handle_command_message(msg)

    def results(self):
        return [json.loads(payload) for topic, payload, _retain in self.broker.messages if topic.endswith("command_result")]

    async def test_json_command_action_and_state_keys_are_accepted(self):
        await self.send(json.dumps({"command": "ARM_AWAY", "code": "1234"}))
        await self.send(json.dumps({"action": "disarm", "code": "1234"}))
        self.manager._compat_recent.clear()
        await self.send(json.dumps({"state": "arm_away", "code": 1234}))
        self.assertEqual(self.executed, ["arm_away", "disarm", "arm_away"])

    async def test_disarm_never_works_without_a_code(self):
        self.cfg["commands"].update(require_code=False, allow_disarm_without_code=True, allow_arm_without_code=True)
        await self.send("DISARM")
        self.assertEqual(self.no_code, [])
        self.assertEqual(self.executed, [])
        self.assertFalse(self.results()[-1]["accepted"])

    async def test_arming_without_code_only_when_enabled(self):
        await self.send("ARM_AWAY")
        self.assertEqual(self.no_code, [])
        self.assertFalse(self.results()[-1]["accepted"])
        self.cfg["commands"].update(require_code=False, allow_arm_without_code=True)
        await asyncio.sleep(0)
        self.manager._compat_recent.clear()
        await self.send("arm_away")
        self.assertEqual(self.no_code, ["arm_away"])

    async def test_wrong_code_is_refused_through_the_alarm_check(self):
        await self.send(json.dumps({"command": "DISARM", "code": "0000"}))
        self.assertEqual(self.executed, [])
        self.assertEqual(self.results()[-1]["reason"], "invalid_code")

    async def test_identical_command_inside_window_runs_once(self):
        payload = json.dumps({"command": "ARM_AWAY", "code": "1234"})
        await self.send(payload)
        await self.send(payload)
        self.assertEqual(self.executed, ["arm_away"])
        self.assertTrue(all(result["accepted"] for result in self.results()))
        # A different code is a different request.
        await self.send(json.dumps({"command": "ARM_AWAY", "code": "9999"}))
        self.assertEqual(self.executed, ["arm_away"])
        self.assertEqual(self.results()[-1]["reason"], "invalid_code")

    async def test_arm_disarm_arm_runs_all_three(self):
        for command in ("ARM_AWAY", "DISARM", "ARM_AWAY", "ARM_AWAY"):
            await self.send(json.dumps({"command": command, "code": "1234"}))
        self.assertEqual(self.executed, ["arm_away", "disarm", "arm_away"])
        self.assertTrue(all(result["accepted"] for result in self.results()))

    async def test_retry_with_its_own_request_id_gets_the_first_result(self):
        payload = json.dumps({"command": "DISARM", "code": "1234", "request_id": "pad-1"})
        await self.send(payload)
        await asyncio.sleep(0.01)
        await self.send(payload)
        self.assertEqual(self.executed, ["disarm"])
        self.assertEqual([result["accepted"] for result in self.results()], [True, True])
        await self.send(json.dumps({"command": "ARM_AWAY", "code": "1234", "request_id": "pad-1"}))
        self.assertEqual(self.results()[-1]["reason"], "request_id_conflict")
        self.assertEqual(self.executed, ["disarm"])

    async def test_window_expiry_allows_a_new_request(self):
        payload = json.dumps({"command": "ARM_AWAY", "code": "1234"})
        await self.send(payload)
        for key, (request_id, expires_at, _window_end) in list(self.manager._compat_recent.items()):
            self.manager._compat_recent[key] = (request_id, expires_at, 0.0)
        await self.send(payload)
        self.assertEqual(self.executed, ["arm_away", "arm_away"])

    async def test_retained_commands_are_ignored(self):
        await self.send(json.dumps({"command": "DISARM", "code": "1234"}), retain=True)
        self.assertEqual(self.executed, [])
        self.assertEqual(self.results()[-1]["reason"], "retained_message_ignored")

    async def test_configured_payload_names_and_canonical_names(self):
        self.cfg["commands"]["payloads"] = {"arm_away": "away", "disarm": "off"}
        await self.send(json.dumps({"command": "AWAY", "code": "1234"}))
        await self.send(json.dumps({"command": "off", "code": "1234"}))
        await self.send(json.dumps({"command": "DISARM", "code": "1234", "request_id": "ha-1"}))
        self.assertEqual(self.executed, ["arm_away", "disarm", "disarm"])

    async def test_unknown_command_is_refused(self):
        await self.send(json.dumps({"command": "OPEN_GARAGE", "code": "1234"}))
        self.assertEqual(self.results()[-1]["reason"], "unknown_command")

    async def test_allowed_sources_still_apply(self):
        self.cfg["commands"]["allowed_sources"] = ["wall_panel"]
        await self.send(json.dumps({"command": "ARM_AWAY", "code": "1234"}))
        self.assertEqual(self.results()[-1]["reason"], "source_not_allowed")
        await self.send(json.dumps({"command": "ARM_AWAY", "code": "1234", "source": "wall_panel"}))
        self.assertEqual(self.executed, ["arm_away"])

    async def test_strict_mode_is_unchanged(self):
        self.cfg["commands"]["protocol"] = "strict"
        await self.send(json.dumps({"command": "ARM_AWAY", "code": "1234"}))
        await self.send("ARM_AWAY")
        self.assertEqual(self.executed, [])
        self.assertEqual(self.results()[-1]["reason"], "invalid_request_id")

    async def test_state_payload_names_and_discovery_template(self):
        self.cfg["state_payloads"] = {"armed_away": "ARMED_AWAY", "disarmed": "DISARMED"}
        await self.manager.async_publish_state()
        state_messages = [payload for topic, payload, _retain in self.broker.messages if topic == "home_alarm/state"]
        self.assertEqual(state_messages[-1], "DISARMED")
        template = self.manager._discovery_state_template(self.cfg)
        self.assertIn('"DISARMED": "disarmed"', template)
        self.assertIsNone(self.manager._discovery_state_template({"state_payloads": {}}))

    async def test_arming_states_publish_their_own_names(self):
        self.alarm.alarm_state = "arming"  # The entity reports both arming states as this.

        async def published(exact):
            self.alarm._state = exact
            await self.manager.async_publish_state()
            return [payload for topic, payload, _retain in self.broker.messages if topic == "home_alarm/state"][-1]

        self.assertEqual(await published("arming_away"), "arming")
        self.cfg["state_payloads"] = {"arming_away": "LEAVING", "arming_home": ""}
        self.assertEqual(await published("arming_away"), "LEAVING")
        self.assertEqual(await published("arming_home"), "arming")
        self.assertIn('"LEAVING": "arming"', self.manager._discovery_state_template(self.cfg))


class PayloadNameValidationTests(unittest.TestCase):
    def test_payload_names_must_be_known_unique_and_trimmed(self):
        keys = COMPAT_COMMAND_PAYLOAD_KEYS
        self.assertTrue(validate_payload_names({}, keys))
        self.assertTrue(validate_payload_names({"arm_away": "away", "disarm": "off"}, keys))
        self.assertFalse(validate_payload_names({"arm_away": "x", "disarm": "X"}, keys))
        self.assertFalse(validate_payload_names({"open_garage": "x"}, keys))
        self.assertFalse(validate_payload_names({"disarm": " off"}, keys))
        # A blank name puts that command back on its standard name.
        self.assertTrue(validate_payload_names({"disarm": "", "arm_away": ""}, keys))
        self.assertFalse(validate_payload_names({"disarm": "  "}, keys))
        self.assertFalse(validate_payload_names([], keys))


if __name__ == "__main__":
    unittest.main()
