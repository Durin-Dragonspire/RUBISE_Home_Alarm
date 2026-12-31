"""Companion alarm and SOS alerts are tagged and cleared when the incident ends."""

from __future__ import annotations

import asyncio
import unittest

from test_notification_subscriptions import notifications

import notification_device_lifecycle as lifecycle


class _Services:
    def __init__(self, fail=()):
        self.calls = []
        self.fail = set(fail)

    async def async_call(self, domain, service, data, blocking=False):
        self.calls.append((service, data["data"]["tag"], blocking))
        if data["data"]["tag"] in self.fail:
            raise RuntimeError("notify failed")


class _Hass:
    def __init__(self, fail=()):
        self.services = _Services(fail)
        self.data = {}


class _Storage:
    def __init__(self, mode="compatibility"):
        self.data = {"notifications": {"actionable": {
            "enabled": True, "display_mode": mode,
            "runtime": {"actions": {}, "incident_tags": {}},
        }}}
        self.saves = 0

    async def save(self, **_kwargs):
        self.saves += 1


def _tag(storage, event_type, context, payload=None, device="mobile_app_phone"):
    payload = payload if payload is not None else {"message": "x", "data": {}}
    applied = notifications._apply_companion_incident_tag(
        storage, device_id=device, service_id=device,
        event_type=event_type, context=context, payload=payload,
    )
    return applied, payload["data"].get("tag")


def _records(storage):
    return storage.data["notifications"]["actionable"]["runtime"]["incident_tags"]


class CompanionIncidentTagTests(unittest.TestCase):
    def test_compatibility_alerts_get_their_own_tags_and_all_are_recorded(self):
        storage = _Storage()
        first = _tag(storage, "alarm_triggered", {"incident_id": "a1"})
        second = _tag(storage, "alarm_still_triggered_reminder", {"incident_id": "a1"})
        escalation = _tag(storage, "alarm_escalation", {"incident_id": "a1"})
        self.assertTrue(first[0] and second[0] and escalation[0])
        # Nothing is replaced that was not replaced before.
        self.assertEqual(len({first[1], second[1], escalation[1]}), 3)
        record = _records(storage)["alarm:a1:mobile_app_phone"]
        self.assertEqual(set(record["tags"]), {first[1], second[1], escalation[1]})

    def test_compatibility_actionable_alerts_keep_their_event_tag(self):
        storage = _Storage()
        payload = {"message": "x", "data": {"actions": [{"action": "X"}]}}
        applied, tag = _tag(storage, "sos_triggered", {"incident_id": "s1"}, payload)
        self.assertTrue(applied)
        self.assertEqual(tag, notifications._notification_action_tag("sos_triggered", {"incident_id": "s1"}))

    def test_replacement_modes_leave_actionable_alerts_to_the_display_mode(self):
        storage = _Storage("replace_per_incident")
        payload = {"message": "x", "data": {"actions": [{"action": "X"}]}}
        self.assertFalse(_tag(storage, "alarm_triggered", {"incident_id": "a1"}, payload)[0])
        # Plain alerts in a replacement mode are still tagged for clearing.
        self.assertTrue(_tag(storage, "alarm_still_triggered_reminder", {"incident_id": "a1"})[0])

    def test_other_events_and_missing_incidents_are_untouched(self):
        storage = _Storage()
        self.assertFalse(_tag(storage, "alarm_armed", {"incident_id": "a1"})[0])
        self.assertFalse(_tag(storage, "alarm_triggered", {})[0])


class CompanionIncidentClearTests(unittest.TestCase):
    def test_every_display_mode_clears_every_tag_of_the_incident(self):
        for mode in ("compatibility", "replace_per_incident", "clear_then_replace"):
            with self.subTest(mode=mode):
                storage, hass = _Storage(mode), _Hass()
                tags = {_tag(storage, "alarm_triggered", {"incident_id": "a1"})[1],
                        _tag(storage, "alarm_escalation", {"incident_id": "a1"})[1]}
                _tag(storage, "alarm_triggered", {"incident_id": "a2"})
                cleared = asyncio.run(notifications.async_clear_actionable_incident_notifications(
                    hass, storage, kind="alarm", incident_id="a1"))
                self.assertEqual(cleared, 1)
                self.assertEqual({call[1] for call in hass.services.calls}, tags)
                self.assertTrue(all(call[2] for call in hass.services.calls))  # awaited
                self.assertEqual(list(_records(storage)), ["alarm:a2:mobile_app_phone"])

    def test_a_failed_clear_is_kept_and_retried_by_the_next_clear(self):
        storage = _Storage()
        _, tag = _tag(storage, "sos_triggered", {"incident_id": "s1"})
        hass = _Hass(fail={tag})
        asyncio.run(notifications.async_clear_actionable_incident_notifications(
            hass, storage, kind="sos", incident_id="s1"))
        record = _records(storage)["sos:s1:mobile_app_phone"]
        self.assertEqual(record["clear_attempts"], 1)
        # A later incident's clear retries it.
        hass.services.fail.clear()
        asyncio.run(notifications.async_clear_actionable_incident_notifications(
            hass, storage, kind="alarm", incident_id="other"))
        self.assertEqual(_records(storage), {})
        self.assertEqual([call[1] for call in hass.services.calls], [tag, tag])

    def test_a_clear_that_keeps_failing_is_dropped_after_a_bound(self):
        storage = _Storage()
        _, tag = _tag(storage, "sos_triggered", {"incident_id": "s1"})
        hass = _Hass(fail={tag})
        for _ in range(notifications._MAX_CLEAR_ATTEMPTS):
            asyncio.run(notifications.async_clear_actionable_incident_notifications(
                hass, storage, kind="sos", incident_id="s1"))
        self.assertEqual(_records(storage), {})
        self.assertEqual(len(hass.services.calls), notifications._MAX_CLEAR_ATTEMPTS)

    def test_excluding_a_device_keeps_its_clears_until_they_are_sent(self):
        storage = _Storage()
        _, tag = _tag(storage, "alarm_triggered", {"incident_id": "a1"})
        storage.data["notifications"].update({
            "devices": {"mobile_app_phone": {"enabled": True, "target_type": "mobile_app",
                                             "service": "mobile_app_phone"}},
            "groups": {"all": []},
        })
        lifecycle.exclude_notification_target(storage.data, "mobile_app_phone", excluded_at="now")
        runtime = storage.data["notifications"]["actionable"]["runtime"]
        self.assertEqual(runtime["incident_tags"], {})
        self.assertEqual(len(runtime["pending_clears"]), 1)
        hass = _Hass()
        self.assertEqual(asyncio.run(notifications.async_flush_pending_incident_clears(hass, storage)), 1)
        self.assertEqual(hass.services.calls, [("mobile_app_phone", tag, True)])
        self.assertEqual(runtime["pending_clears"], [])


class CompanionLockScreenPrivacyTests(unittest.TestCase):
    def _privacy(self, companion_setting, rubise_setting=None, *, event="alarm_triggered", context=None):
        devices = {"companion": {"target_type": "mobile_app", "service": "mobile_app_companion"}}
        if rubise_setting is not None:
            devices["rubise"] = {"target_type": "rubise_native_app", "migrated_from_target_id": "companion",
                                "settings": {"lock_screen_privacy": rubise_setting}}
        prepared = {"settings": {"lock_screen_privacy": companion_setting, "language": "en"},
                    "delivery_context": {"severity": "critical"}, "template": {}}
        return notifications._target_lock_screen_presentation(
            devices, "companion", devices["companion"], "mobile_app", event, context or {}, prepared)

    def test_a_companion_target_follows_its_own_setting(self):
        self.assertEqual(self._privacy("full")["effective_mode"], "full")
        self.assertEqual(self._privacy("generic")["effective_mode"], "generic")
        self.assertEqual(self._privacy("hide_sensitive")["effective_mode"], "generic")

    def test_the_companion_copy_of_a_rubise_phone_follows_the_stricter_setting(self):
        self.assertEqual(self._privacy("full", "generic")["effective_mode"], "generic")
        self.assertEqual(self._privacy("full", "full")["effective_mode"], "full")

    def test_duress_is_not_hidden_from_a_companion_helper_unless_chosen(self):
        duress = {"profile": "duress", "behavior": "silent_duress"}
        self.assertEqual(self._privacy("full", event="sos_triggered", context=duress)["effective_mode"], "full")
        self.assertEqual(self._privacy("hide_sensitive", event="sos_triggered", context=duress)["effective_mode"],
                         "generic")

    def test_generic_text_goes_in_title_and_message_without_media(self):
        payload = {"title": "Alarm: Front door", "message": "Ana's door opened",
                   "data": {"image": "/api/camera", "subtitle": "Kitchen", "tag": "t"}}
        privacy = self._privacy("generic")
        self.assertTrue(notifications._apply_companion_lock_screen_privacy(payload, privacy))
        self.assertEqual(payload["title"], "RUBISE Home Alarm")
        self.assertNotIn("Ana", payload["message"])
        self.assertEqual(payload["data"], {"tag": "t"})
        unchanged = {"title": "A", "message": "B", "data": {}}
        self.assertFalse(notifications._apply_companion_lock_screen_privacy(unchanged, self._privacy("full")))
        self.assertEqual(unchanged["title"], "A")


class PanelSourceTests(unittest.TestCase):
    def test_the_panel_offers_lock_screen_privacy_for_companion_targets(self):
        from pathlib import Path
        root = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm") / "www" / "home_alarm"
        source = (root / "components" / "notifications.js").read_text(encoding="utf-8")
        self.assertIn('targetType === "rubise_native_app" || targetType === "mobile_app"', source)
        self.assertIn("lockScreenPrivacy.companionNote", source)

    def test_reset_defaults_follow_the_usual_mode(self):
        from pathlib import Path
        root = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm") / "www" / "home_alarm" / "components"
        for name in ("notifications.js", "devices.js"):
            source = (root / name).read_text(encoding="utf-8")
            body = source[source.index("function defaultSeverityModes"):]
            body = body[:body.index("\n}\n")]
            self.assertNotIn('"sound"', body, name)


class NativeResolveRecipientTests(unittest.TestCase):
    def test_resolve_reaches_every_rubise_phone_that_got_the_incident(self):
        submitted = []

        class Bridge:
            def handles(self, target):
                return True

            def submit(self, target, payload):
                submitted.append(target["rubise_profile_id"])
                return {"accepted": True}

        def native(profile, enabled):
            return {"enabled": enabled, "target_type": "rubise_native_app", "rubise_profile_id": profile}

        storage = _Storage()
        storage.data["notifications"].update({
            "devices": {"got_it": native("p1", False), "never": native("p2", False),
                        "live": native("p3", True)},
            "history": {"records": [
                {"id": "r1", "incident_id": "i1", "resolved_device_id": "got_it", "status": "accepted"},
                {"id": "r2", "incident_id": "i1", "resolved_device_id": "never", "status": "skipped"},
            ]},
        })
        hass = _Hass()
        hass.data = {"home_alarm": {"mobile_protocol_manager": type(
            "Manager", (), {"_native_delivery_bridge": Bridge()})()}}
        sent = asyncio.run(notifications.async_resolve_native_incident(
            hass, storage, kind="alarm", incident_id="i1"))
        # The switched-off phone that got the incident, and every enabled phone.
        self.assertEqual(sorted(submitted), ["p1", "p3"])
        self.assertEqual(sent, 2)


if __name__ == "__main__":
    unittest.main()
