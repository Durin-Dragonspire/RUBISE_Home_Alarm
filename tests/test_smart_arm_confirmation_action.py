"""The Arm button of a Smart Arm question, and what the alarm tells Smart Arm."""
from __future__ import annotations

import asyncio
import unittest
from unittest.mock import AsyncMock, Mock

from tests import test_companion_action_authorization as companion
from tests.test_sos_refinement import notifications

EVENT = "smart_arm_confirmation"
CONTEXT = {
    "smart_arm_rule_id": "rule", "smart_arm_confirmation_id": "question",
    "target_action": "arm_away", "mode_label": "Away", "rule_name": "Front door",
}


class SmartArmConfirmationActionTests(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        self.harness = companion.CompanionActionAuthorizationTests()

    def _ready(self, policy="secure_device", ok=True):
        f = self.harness.fixture(policy=policy)
        f.user["pin_hash"] = companion.storage_module.hash_pin("0012")
        f.alarm._state = f.storage.data["state"] = "disarmed"
        f.storage.data["modes"] = {"armed_away": {"enabled": True, "exit_delay": 0}}
        # Off in general: the rule itself asked for this button.
        f.storage.data["notifications"]["actionable"]["enabled"] = False
        f.rules = Mock()
        f.rules.confirmation_status.return_value = {"ok": ok}
        f.rules.async_confirmation_armed = AsyncMock()
        f.rules.async_handle_sensor_event = AsyncMock()
        f.hass.data["home_alarm"]["smart_arm_triggers"] = f.rules
        return f

    async def settle(self):
        for _ in range(10):
            await asyncio.sleep(0)

    async def test_the_button_arms_and_answers_the_rule(self):
        f = self._ready()
        action = self.harness.issue(f, event_type=EVENT, extra_context=CONTEXT)
        self.assertEqual("always_authenticate", action["rubise_authorization"])
        await self.harness.tap(f, action)
        await self.settle()
        self.assertEqual("armed_away", f.alarm._state)
        f.rules.confirmation_status.assert_called_with("rule", "question", target_action="arm_away")
        f.rules.async_confirmation_armed.assert_awaited_once_with("rule", "question")
        await f.alarm.async_will_remove_from_hass()

    async def test_an_old_question_does_not_arm(self):
        for policy, data in (("secure_device", {}), ("rubise_pin", {"reply_text": "0012"})):
            with self.subTest(policy=policy):
                f = self._ready(policy=policy, ok=False)
                action = self.harness.issue(f, event_type=EVENT, extra_context=CONTEXT)
                await self.harness.tap(f, action, **data)
                await self.settle()
                self.assertEqual("disarmed", f.alarm._state)
                f.rules.async_confirmation_armed.assert_not_awaited()

    async def test_a_pin_phone_needs_the_right_pin(self):
        f = self._ready(policy="rubise_pin")
        action = self.harness.issue(f, event_type=EVENT, extra_context=CONTEXT)
        self.assertEqual("shared_pin", action["rubise_authorization"])
        await self.harness.tap(f, action, reply_text="9999")
        self.assertEqual("disarmed", f.alarm._state)
        await self.harness.tap(f, action, reply_text="0012")
        await self.settle()
        self.assertEqual("armed_away", f.alarm._state)
        f.rules.async_confirmation_armed.assert_awaited_once_with("rule", "question")
        await f.alarm.async_will_remove_from_hass()

    async def test_without_smart_arm_the_button_does_nothing(self):
        f = self._ready()
        action = self.harness.issue(f, event_type=EVENT, extra_context=CONTEXT)
        del f.hass.data["home_alarm"]["smart_arm_triggers"]
        await self.harness.tap(f, action)
        self.assertEqual("disarmed", f.alarm._state)

    def test_it_follows_the_quick_arm_prompt_choice_and_has_text_everywhere(self):
        import notification_i18n as i18n
        from notification_subscriptions import subscription_key_for

        self.assertEqual("phone_departure_quick_arm_prompt", subscription_key_for(EVENT, CONTEXT))
        f = self._ready()
        for language in i18n.SUPPORTED_NOTIFICATION_LANGUAGES:
            with self.subTest(language=language):
                f.device["settings"]["language"] = language
                prepared = notifications._prepare_notification_delivery(
                    f.target_id, f.device, EVENT, CONTEXT, storage_data=f.storage.data)
                text = f"{prepared['payload'].get('title')} {prepared['payload'].get('message')}"
                self.assertNotIn("{", text)
                self.assertNotIn("None", text)

    async def test_a_person_disarming_is_remembered(self):
        f = self._ready()
        self.assertIsNone(getattr(f.alarm, "last_person_disarm_at", None))
        f.alarm._state = f.storage.data["state"] = "armed_away"
        await f.alarm.async_execute_card_command("disarm", code="0012", source="card")
        self.assertEqual("disarmed", f.alarm._state)
        self.assertIsNotNone(f.alarm.last_person_disarm_at)

    async def test_a_clear_reaches_only_smart_arm(self):
        f = self._ready()
        f.storage.data["sensor_manager"] = {"sensors": {"hall": {"enabled": True}, "off": {"enabled": False}}}
        for sensor in ("hall", "off"):
            f.alarm.report_sensor_clear_to_smart_arm({"sensor_id": sensor, "state": "clear", "event": "clear"})
        await self.settle()
        await asyncio.sleep(0.05)
        f.rules.async_handle_sensor_event.assert_awaited_once()
        payload = f.rules.async_handle_sensor_event.await_args.args[0]
        self.assertEqual(("hall", "sensor"), (payload["sensor_id"], payload["source_kind"]))
        self.assertFalse(f.storage.data.get("activity_log"))
        await f.alarm.async_will_remove_from_hass()


if __name__ == "__main__":
    unittest.main()
