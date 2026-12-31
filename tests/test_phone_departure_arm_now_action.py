"""Arm now reuses Quick Arm's authorization, and is refused once it is stale."""
from __future__ import annotations

import unittest
from unittest.mock import Mock

from tests import test_companion_action_authorization as companion
from tests.test_sos_refinement import notifications

storage_module = companion.storage_module
OFFER = "departure_offer_abc123"
EVENT = "phone_departure_arm_failed"
_Harness = companion.CompanionActionAuthorizationTests


def _context(**extra):
    return {
        "profile_id": "rule", "episode_id": OFFER, "departure_arm_offer_id": OFFER,
        "target_action": "arm_away", "mode_label": "Away", "reason": "location_fix_unconfirmed",
        "quick_arm_authentication": "pin_required", **extra,
    }


class ArmNowActionTests(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        self.harness = _Harness()

    def issue(self, f, **kwargs):
        return self.harness.issue(f, event_type=EVENT, **kwargs)

    async def tap(self, f, action, **kwargs):
        await self.harness.tap(f, action, **kwargs)

    def _ready(self, policy="secure_device", ok=True):
        f = self.harness.fixture(policy=policy)
        f.user["pin_hash"] = storage_module.hash_pin("0012")
        f.alarm._state = f.storage.data["state"] = "disarmed"
        f.storage.data["modes"] = {"armed_away": {"enabled": True, "exit_delay": 0}}
        f.storage.data["notifications"]["actionable"]["enabled"] = False
        smart_arm = Mock()
        smart_arm.location_quick_arm_status.return_value = {"ok": ok}
        smart_arm.location_departure_context.return_value = {}
        f.hass.data["home_alarm"]["smart_arm_triggers"] = smart_arm
        f.smart_arm = smart_arm
        return f

    async def test_arm_now_button_uses_the_devices_secure_policy(self):
        f = self._ready()
        action = self.issue(f, extra_context=_context())
        self.assertEqual("Arm now", action["title"])
        self.assertEqual("arm_away", action["rubise_semantic_kind"])
        self.assertEqual("always_authenticate", action["rubise_authorization"])
        grant = f.registry.inspect(action["action"])
        self.assertEqual("phone_departure_quick_arm_pin", grant.kind)
        self.assertEqual(OFFER, grant.metadata["episode_id"])

    async def test_arm_now_arms_through_the_live_check(self):
        f = self._ready()
        action = self.issue(f, extra_context=_context())
        await self.tap(f, action)
        self.assertEqual("armed_away", f.alarm._state)
        f.smart_arm.location_quick_arm_status.assert_called_with(
            "rule", OFFER, target_action="arm_away", target_device_id=f.target_id,
            authentication="pin_required",
        )
        await f.alarm.async_will_remove_from_hass()

    async def test_a_stale_arm_now_does_not_arm(self):
        f = self._ready(ok=False)
        action = self.issue(f, extra_context=_context())
        await self.tap(f, action)
        self.assertEqual("disarmed", f.alarm._state)

    async def test_a_pin_policy_phone_must_enter_the_pin(self):
        f = self._ready(policy="rubise_pin")
        action = self.issue(f, extra_context=_context())
        self.assertEqual("shared_pin", action["rubise_authorization"])
        self.assertEqual("textInput", action["behavior"])
        await self.tap(f, action, reply_text="9999")
        self.assertEqual("disarmed", f.alarm._state)
        await self.tap(f, action, reply_text="0012")
        self.assertEqual("armed_away", f.alarm._state)
        await f.alarm.async_will_remove_from_hass()

    async def test_only_quick_arms_own_phone_can_skip_the_pin(self):
        f = self._ready()
        other = self.issue(f, extra_context=_context(
            quick_arm_authentication="no_pin", quick_arm_device_id="another_phone",
        ))
        self.assertIsNotNone(f.registry.inspect(other["action"]))
        own = self.issue(f, extra_context=_context(
            quick_arm_authentication="no_pin", quick_arm_device_id=f.target_id, assigned_user_id="resident",
        ))
        record = f.storage.data["notifications"]["actionable"]["runtime"]["actions"][own["action"]]
        self.assertEqual("phone_departure_quick_arm_trusted", record["kind"])

    async def test_an_ordinary_failed_departure_has_no_button(self):
        f = self._ready()
        context = {"profile_id": "rule", "episode_id": "location_episode_1", "target_action": "arm_away"}
        prepared = notifications._prepare_notification_delivery(
            f.target_id, f.device, EVENT, context, storage_data=f.storage.data,
        )
        self.assertFalse(notifications._maybe_add_actionable_payload(
            f.storage, f.target_id, f.device, EVENT, context, prepared, hass=f.hass,
        ))
        self.assertNotIn("actions", prepared["payload"].get("data", {}))

    async def test_an_offer_id_on_another_event_has_no_button(self):
        f = self._ready()
        context = _context()
        prepared = notifications._prepare_notification_delivery(
            f.target_id, f.device, "phone_departure_arm_skipped", context, storage_data=f.storage.data,
        )
        self.assertFalse(notifications._maybe_add_actionable_payload(
            f.storage, f.target_id, f.device, "phone_departure_arm_skipped", context, prepared, hass=f.hass,
        ))

    async def test_a_stale_result_says_it_no_longer_applies(self):
        f = self._ready()
        self.assertEqual(
            "notification_action_no_longer_applies",
            f.manager._notification_action_event_type(
                "phone_departure_quick_arm_pin", "failure", "stale_departure_episode",
            ),
        )

    async def test_it_belongs_to_the_could_not_arm_notification_type(self):
        from notification_subscriptions import subscription_key_for

        self.assertEqual("phone_departure_not_armed", subscription_key_for(EVENT, _context()))

    async def test_the_new_labels_exist_in_every_language(self):
        import notification_i18n as i18n

        for language in i18n.SUPPORTED_NOTIFICATION_LANGUAGES:
            with self.subTest(language=language):
                label = i18n._NOTIFICATION_ACTION_LABELS[language].get("arm_now")
                self.assertTrue(label)
                self.assertLessEqual(len(label), 32)
                self.assertTrue(i18n._NOTIFICATION_ENUM_LABELS[language]["reasons"].get("location_fix_unconfirmed"))


if __name__ == "__main__":
    unittest.main()
