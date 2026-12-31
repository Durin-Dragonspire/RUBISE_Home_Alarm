"""Advanced > Active incidents: real clears, and nothing for a duress origin."""

from __future__ import annotations

import asyncio
import base64
import copy
import sys
import types
import unittest
from unittest.mock import AsyncMock

from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import ec

from tests import test_duress_notification_safety as duress
from tests.test_mobile_protocol import device_module, protocol_module
from tests.test_sos_refinement import _load_escalation_module, storage_module

ADMIN_PIN = "482915"
OTHER_ADMIN_PIN = "739164"
RESIDENT_PIN = "615283"
DURESS_PIN = "990017"
FEATURE = "active_incidents_v1"


def _service_module():
    package = protocol_module.__name__.rsplit(".", 1)[0]
    __import__(f"{package}.mobile_active_incidents")
    return sys.modules[f"{package}.mobile_active_incidents"]


def _public(private) -> str:
    return base64.b64encode(private.public_key().public_bytes(
        serialization.Encoding.DER,
        serialization.PublicFormat.SubjectPublicKeyInfo,
    )).decode("ascii")


class _Phone:
    def __init__(self, profile_id, ha_user_id, device_id, key):
        self.profile_id = profile_id
        self.ha_user_id = ha_user_id
        self.device_id = device_id
        self.key = key


class ActiveIncidentHarness(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        f = self.f = duress._fixture()
        f.storage.data["users"] = [
            {"id": "ana", "name": "Ana", "role": "admin", "enabled": True,
             "pin_hash": storage_module.hash_pin(ADMIN_PIN)},
            {"id": "ben", "name": "Ben", "role": "admin", "enabled": True,
             "pin_hash": storage_module.hash_pin(OTHER_ADMIN_PIN)},
            {"id": "rui", "name": "Rui", "role": "user", "enabled": True,
             "pin_hash": storage_module.hash_pin(RESIDENT_PIN)},
        ]
        f.storage.data.setdefault("modes", {})
        f.storage.get_sos_config().update(
            enabled=True, duress_pin_enabled=True, require_admin_to_clear=True,
            duress_pin_hash=storage_module.hash_pin(DURESS_PIN),
        )
        f.storage.data["notifications"]["actionable"].setdefault("sos", {}).update(
            show_clear=True, clear_policy="admin_pin",
        )
        f.alarm._state = "armed_home"
        f.storage.data["state"] = "armed_home"
        self.authority = {"allowed": True}
        f.hass.data["home_alarm"]["profile_auth"] = types.SimpleNamespace(
            has_device_authority=lambda _device_id: self.authority["allowed"],
            require_connection=lambda _connection, *, profile_id: True,
        )
        self.devices = device_module.MobileDeviceManager(f.hass, f.storage)
        self.protocol = protocol_module.MobileProtocolManager(f.hass, f.storage, self.devices)
        f.hass.data["home_alarm"]["mobile_protocol_manager"] = types.SimpleNamespace(
            _native_delivery_bridge=f.bridge,
        )
        self.origin = await self._phone("origin", "ana", duress.ORIGIN)
        self.responder = await self._phone("responder", "ben", duress.RESPONDER)
        self.resident = await self._phone("resident", "rui", None)
        self.service = _service_module().service_for(self.protocol)
        self.counter = 0

    async def _phone(self, name, user_id, target_id):
        profile = f"profile-{name}"
        ha_user = f"ha-{name}"
        pending = await self.devices.async_register_pending(
            profile_id=profile, ha_user_id=ha_user, installation_id=f"install-{name}",
            platform="android", app_version="1.0.0", device_name=f"{name} phone",
            ha_registration_id=f"webhook-{name}",
        )
        device_id = pending["device_id"]
        await self.devices.async_assign(device_id, assigned_user_id=user_id, usage_profile="personal")
        key = ec.generate_private_key(ec.SECP256R1())
        await self.devices.async_store_key(
            profile, ha_user, purpose="action", algorithm="ES256_DER",
            public_key=_public(key), hardware_backed=True, authentication_required=True,
        )
        if target_id:
            target = self.f.storage.data["notifications"]["devices"][target_id]
            target["rubise_mobile_device_id"] = device_id
            target["rubise_assigned_user_id"] = user_id
        return _Phone(profile, ha_user, device_id, key)

    def _record(self, phone):
        return self.devices.get_by_profile(phone.profile_id)

    def _auth(self, phone, purpose, incident_id=None, *, key=None):
        request = {"schema_version": 1, "profile_id": phone.profile_id, "purpose": purpose}
        if incident_id is not None:
            request["incident_id"] = incident_id
        challenge = self.service.challenge(request, phone.ha_user_id)
        canonical = base64.b64decode(challenge["challenge"])
        return {
            "method": "signature",
            "challenge_id": challenge["challenge_id"],
            "signature": base64.b64encode(
                (key or phone.key).sign(canonical, ec.ECDSA(hashes.SHA256()))
            ).decode("ascii"),
        }

    async def _review(self, phone):
        return await self.service.async_review({
            "schema_version": 1, "profile_id": phone.profile_id,
            "server_generation": self.devices.server_generation,
            "authorization": self._auth(phone, "review"),
        }, phone.ha_user_id)

    async def _clear(self, phone, incident_id, *, pin=None, command_id=None):
        self.counter += 1
        identifier = command_id or f"clear-{self.counter}"
        authorization = self._auth(phone, "clear", incident_id)
        if pin is not None:
            authorization["pin"] = pin
        return await self.service.async_clear({
            "schema_version": 1, "profile_id": phone.profile_id,
            "server_generation": self.devices.server_generation,
            "command_id": identifier, "idempotency_key": f"idem-{identifier}",
            "incident_id": incident_id, "authorization": authorization,
        }, phone.ha_user_id)

    async def _raise_duress(self, phone=None):
        source = {"source": "rubise_mobile_direct", "managed_device_id": (phone or self.origin).device_id}
        await duress._trigger(self.f, source)
        return self.f.storage.get_sos_runtime()["sos_incident_id"]

    async def _raise_sos(self):
        assert await self.f.alarm._trigger_sos(
            "mobile_button", {"source": "rubise_mobile_sos_button", "profile": "sos"},
            "incident_only", initiated_by="mobile_button",
        )
        return self.f.storage.get_sos_runtime()["sos_incident_id"]

    def _active(self):
        return self.f.storage.get_sos_runtime().get("sos_active") is True

    async def _deliver_clears(self):
        """Do what Home Assistant's bus does with each public SOS clear."""
        domain = self.f.hass.data["home_alarm"]
        for name, data in list(self.f.fired):
            if name != "home_alarm_sos_cleared":
                continue
            event = types.SimpleNamespace(
                data=copy.deepcopy(data), event_type=name,
                context=types.SimpleNamespace(user_id=None),
            )
            for key in ("escalation_manager", "notification_manager"):
                handler = getattr(domain.get(key), "_on_sos_cleared", None)
                if callable(handler):
                    await handler(event)


class EntryTests(ActiveIncidentHarness):
    def _feature(self, phone):
        return self.protocol.negotiate(phone.profile_id, phone.ha_user_id, [1], "1.0.0")["features"][FEATURE]

    async def test_entry_follows_who_may_clear_never_whether_something_is_live(self):
        before = (self._feature(self.origin), self._feature(self.responder), self._feature(self.resident))
        self.assertEqual((True, True, False), before)
        await self._raise_duress()
        self.assertEqual(before, (self._feature(self.origin), self._feature(self.responder), self._feature(self.resident)))

    async def test_old_snapshot_shape_is_unchanged(self):
        policy = self.protocol._snapshot(self._record(self.responder))["device_policy"]
        self.assertFalse([key for key in policy if "incident" in key])

    async def test_the_sos_button_grant_does_not_grant_clearing(self):
        await self.devices.async_admin_manage(
            action="sos_button_on", device_ids=[self.resident.device_id], confirmed=True,
        )
        self.assertFalse(self._feature(self.resident))
        with self.assertRaisesRegex(protocol_module.MobileProtocolError, "action_not_available"):
            self._auth(self.resident, "review")

    async def test_lost_profile_authority_closes_it(self):
        self.authority["allowed"] = False
        self.assertFalse(self._feature(self.responder))

    async def test_a_disabled_clear_policy_closes_it(self):
        self.f.storage.data["notifications"]["actionable"]["sos"]["clear_policy"] = "disabled"
        self.assertFalse(self._feature(self.responder))

    async def test_review_needs_the_phones_unlock_key(self):
        intruder = ec.generate_private_key(ec.SECP256R1())
        with self.assertRaises(protocol_module.MobileProtocolError):
            await self.service.async_review({
                "schema_version": 1, "profile_id": self.responder.profile_id,
                "server_generation": self.devices.server_generation,
                "authorization": self._auth(self.responder, "review", key=intruder),
            }, self.responder.ha_user_id)


class DuressVisibilityTests(ActiveIncidentHarness):
    async def test_origin_gets_byte_identical_answer_to_nothing_live(self):
        quiet = await self._review(self.origin)
        await self._raise_duress()
        self.assertEqual(quiet, await self._review(self.origin))
        self.assertEqual([], quiet["incidents"])

    async def test_origin_clear_of_the_real_id_equals_a_made_up_id(self):
        incident = await self._raise_duress()
        real = await self._clear(self.origin, incident, command_id="same")
        self.assertTrue(self._active())
        made_up = await self._clear(self.origin, "sos_doesnotexist", command_id="other")
        for result in (real, made_up):
            result.pop("id")
            result.pop("alarm_revision")
        self.assertEqual(real, made_up)

    async def test_unknown_origin_fails_closed_for_every_phone(self):
        await duress._trigger(self.f, {"source": "browser"})
        self.assertFalse(self.f.storage.get_sos_runtime()["sos_origin_identified"])
        self.assertEqual([], (await self._review(self.responder))["incidents"])
        self.assertEqual([], (await self._review(self.origin))["incidents"])

    async def test_another_phone_of_the_same_person_may_be_the_origin(self):
        self.f.storage.data["notifications"]["devices"][duress.RESPONDER]["rubise_assigned_user_id"] = "ana"
        await self.devices.async_assign(
            self.responder.device_id, assigned_user_id="ana", usage_profile="personal",
        )
        await self._raise_duress()
        self.assertEqual([], (await self._review(self.responder))["incidents"])

    async def test_responder_sees_neutral_row_and_needs_the_admin_pin(self):
        incident = await self._raise_duress()
        result = await self._review(self.responder)
        self.assertEqual(1, len(result["incidents"]))
        row = result["incidents"][0]
        self.assertEqual("incident", row["kind"])
        self.assertEqual(incident, row["incident_id"])
        self.assertIs(True, row["can_clear"])
        self.assertIs(True, row["requires_pin"])
        text = repr(result).lower()
        self.assertNotIn("duress", text)
        self.assertNotIn("silent", text)

    async def test_trusted_no_pin_policy_never_waives_the_pin_for_this_incident(self):
        sos = self.f.storage.data["notifications"]["actionable"]["sos"]
        sos.update(clear_policy="trusted_device_no_pin", trusted_clear_devices=[duress.RESPONDER])
        self.f.storage.get_sos_config().update(require_admin_to_clear=False)
        self.f.storage.get_sos_config().setdefault("incident_policy", {})["require_admin_pin_to_clear"] = False
        incident = await self._raise_duress()
        refused = await self._clear(self.responder, incident)
        self.assertEqual(("rejected", "authorization_required"), (refused["status"], refused["reason"]))
        wrong = await self._clear(self.responder, incident, pin="000000")
        self.assertEqual("rejected", wrong["status"])
        self.assertTrue(self._active())
        done = await self._clear(self.responder, incident, pin=OTHER_ADMIN_PIN)
        self.assertEqual(("completed", "cleared"), (done["status"], done["outcome"]))

    async def test_a_wrong_pin_counts_even_where_no_pin_is_needed(self):
        sos = self.f.storage.data["notifications"]["actionable"]["sos"]
        sos.update(clear_policy="trusted_device_no_pin", trusted_clear_devices=[duress.RESPONDER])
        self.f.storage.get_sos_config().update(require_admin_to_clear=False)
        self.f.storage.get_sos_config().setdefault("incident_policy", {})["require_admin_pin_to_clear"] = False
        self.devices.data["devices"][self.responder.device_id]["native_target_id"] = duress.RESPONDER
        incident = await self._raise_sos()
        for pin, counted in ((RESIDENT_PIN, 0), ("123123", 1)):
            refused = await self._clear(self.responder, incident, pin=pin)
            self.assertEqual("authorization_method_not_allowed", refused["reason"])
            self.assertEqual(counted, self.f.storage.get_lockout_state()["failed_attempts"])

    async def test_duress_pin_never_clears_and_looks_like_success(self):
        incident = await self._raise_duress()
        fake = await self._clear(self.responder, incident, pin=DURESS_PIN)
        self.assertTrue(self._active())
        self.assertEqual(("completed", "cleared", None), (fake["status"], fake["outcome"], fake["reason"]))
        self.assertEqual([], (await self._review(self.responder))["incidents"])

    async def test_duress_pin_on_an_ordinary_sos_turns_it_silent_and_hides_it(self):
        incident = await self._raise_sos()
        fake = await self._clear(self.responder, incident, pin=DURESS_PIN)
        runtime = self.f.storage.get_sos_runtime()
        self.assertEqual("completed", fake["status"])
        self.assertTrue(runtime["sos_active"])
        self.assertEqual("duress", runtime["sos_profile"])
        self.assertEqual([], (await self._review(self.responder))["incidents"])

    async def test_a_duress_pin_answer_has_the_same_shape_as_a_real_clear(self):
        incident = await self._raise_duress()
        fake = await self._clear(self.responder, incident, pin=DURESS_PIN)
        await self.f.alarm._clear_sos("reset")
        incident = await self._raise_duress()
        real = await self._clear(self.responder, incident, pin=OTHER_ADMIN_PIN)
        self.assertEqual("cleared", real["outcome"])
        self.assertEqual(set(real), set(fake))
        for key in ("status", "reason", "outcome"):
            self.assertEqual(real[key], fake[key])

    async def test_an_incident_control_pin_cannot_end_a_protected_incident(self):
        control = "551177"
        self.f.storage.get_sos_config()["incident_control_pin"] = {"enabled": True, "mode": "clear"}
        self.f.storage.find_sos_incident_control_by_pin = (
            lambda code, action=None: {"id": "control"} if code == control else None
        )
        incident = await self._raise_duress()
        refused = await self._clear(self.responder, incident, pin=control)
        self.assertEqual("rejected", refused["status"])
        self.assertTrue(self._active())

    async def test_a_non_admin_pin_cannot_end_a_protected_incident(self):
        incident = await self._raise_duress()
        refused = await self._clear(self.responder, incident, pin=RESIDENT_PIN)
        self.assertEqual(("rejected", "permission_denied"), (refused["status"], refused["reason"]))
        self.assertTrue(self._active())

    async def test_the_web_panel_can_clear_what_no_phone_may_see(self):
        await duress._trigger(self.f, {"source": "browser"})
        self.assertEqual([], (await self._review(self.responder))["incidents"])
        self.assertTrue(await self.f.alarm._clear_sos("Admin"))
        self.assertFalse(self._active())


class ClearTests(ActiveIncidentHarness):
    async def test_wrong_pin_never_clears(self):
        incident = await self._raise_sos()
        result = await self._clear(self.responder, incident, pin="000000")
        self.assertEqual(("rejected", "invalid_code"), (result["status"], result["reason"]))
        self.assertTrue(self._active())

    async def test_missing_pin_is_refused_when_policy_needs_it(self):
        incident = await self._raise_sos()
        result = await self._clear(self.responder, incident)
        self.assertEqual(("rejected", "authorization_required"), (result["status"], result["reason"]))
        self.assertTrue(self._active())

    async def test_clear_is_idempotent_and_a_replay_does_not_clear_a_new_incident(self):
        incident = await self._raise_sos()
        first = await self._clear(self.responder, incident, pin=OTHER_ADMIN_PIN, command_id="c1")
        self.assertEqual(("completed", "cleared"), (first["status"], first["outcome"]))
        second = await self._clear(self.responder, incident, pin=OTHER_ADMIN_PIN)
        self.assertEqual(("completed", "already_clear"), (second["status"], second["outcome"]))
        fresh = await self._raise_sos()
        self.assertNotEqual(incident, fresh)
        replay = await self._clear(self.responder, incident, pin=OTHER_ADMIN_PIN, command_id="c1")
        self.assertEqual(first["outcome"], replay["outcome"])
        self.assertTrue(self._active())

    async def test_a_failed_save_is_reported_and_retry_makes_it_durable(self):
        incident = await self._raise_sos()
        real_save = self.f.storage.save

        async def failing(*args, **kwargs):
            if kwargs.get("operation") == "active_incident_clear":
                return False
            return await real_save(*args, **kwargs)

        self.f.storage.save = failing
        result = await self._clear(self.responder, incident, pin=OTHER_ADMIN_PIN)
        self.assertEqual(("outcome_unknown", "clear_not_saved"), (result["status"], result["reason"]))
        self.f.storage.save = AsyncMock(return_value=True)
        retried = await self._clear(self.responder, incident, pin=OTHER_ADMIN_PIN)
        self.assertEqual(("completed", "already_clear"), (retried["status"], retried["outcome"]))
        operations = [call.kwargs.get("operation") for call in self.f.storage.save.await_args_list]
        self.assertIn("active_incident_clear", operations)

    async def test_triggered_alarm_is_listed_but_only_disarm_ends_it(self):
        self.f.alarm._state = "triggered"
        self.f.storage.data["state"] = "triggered"
        self.f.alarm._alarm_incident_id = "alarm_1"
        result = await self._review(self.responder)
        row = next(item for item in result["incidents"] if item["kind"] == "alarm")
        self.assertIs(False, row["can_clear"])
        self.assertEqual("disarm", row["clear_path"])
        refused = await self._clear(self.responder, "alarm_1", pin=OTHER_ADMIN_PIN)
        self.assertEqual(("rejected", "use_disarm"), (refused["status"], refused["reason"]))
        self.assertEqual("triggered", self.f.alarm._state)

    async def test_clearing_an_sos_leaves_a_triggered_alarm_triggered(self):
        incident = await self._raise_sos()
        self.f.alarm._state = "triggered"
        self.f.storage.data["state"] = "triggered"
        self.f.alarm._alarm_incident_id = "alarm_1"
        await self._clear(self.responder, incident, pin=OTHER_ADMIN_PIN)
        self.assertFalse(self._active())
        self.assertEqual("triggered", self.f.alarm._state)
        rows = (await self._review(self.responder))["incidents"]
        self.assertEqual(["alarm"], [row["kind"] for row in rows])

    async def test_broken_runtime_without_an_id_can_still_be_cleared_by_a_responder(self):
        incident = await self._raise_sos()
        runtime = self.f.storage.get_sos_runtime()
        runtime["sos_incident_id"] = None
        runtime["sos_triggered_at"] = None
        self.assertIsNone(self.protocol._sos_incident(self._record(self.responder), {"id": "ben"}))
        rows = (await self._review(self.responder))["incidents"]
        self.assertEqual(1, len(rows))
        self.assertNotEqual(incident, rows[0]["incident_id"])
        done = await self._clear(self.responder, rows[0]["incident_id"], pin=OTHER_ADMIN_PIN)
        self.assertEqual("cleared", done["outcome"])
        self.assertFalse(self._active())

    async def test_row_says_what_it_is_still_doing(self):
        await self._raise_sos()
        runtime = self.f.storage.get_sos_runtime()
        runtime["sos_next_notification_at"] = "2099-01-01T00:00:00+00:00"
        self.f.storage.data.setdefault("escalation", {}).setdefault("runtime", {})[
            "active_sos_escalations"
        ] = {f"sos:{runtime['sos_incident_id']}": {"next_at": "2099-01-01T00:00:00+00:00"}}
        row = (await self._review(self.responder))["incidents"][0]
        self.assertEqual(["reminders", "escalation"], row["still_doing"])
        # Only a failed recipient is left to retry: still escalating.
        self.f.storage.data["escalation"]["runtime"]["active_sos_escalations"] = {
            f"sos:{runtime['sos_incident_id']}": {
                "next_at": None, "retry_targets": {"phone": {"attempts": 1}},
                "retry_at": "2099-01-01T00:00:00+00:00"}}
        row = (await self._review(self.responder))["incidents"][0]
        self.assertEqual(["reminders", "escalation"], row["still_doing"])


class ClearReallyStopsTests(ActiveIncidentHarness):
    """Through the real alarm, reminder tick and escalation manager."""

    async def test_reminders_and_escalation_stop_and_stay_stopped_after_restart(self):
        f = self.f
        f.alarm._fire_sos_event_best_effort = lambda name, payload: f.fired.append((name, copy.deepcopy(payload)))
        escalation = _load_escalation_module()
        f.storage.data["escalation"] = {"sos": {
            "enabled": True, "delay_seconds": 3600, "repeat_enabled": True,
            "repeat_interval_seconds": 3600, "fire_event": False,
            "targets": {"groups": [], "devices": [duress.RESPONDER]},
        }}
        f.hass.async_create_background_task = lambda coro, _name: asyncio.get_running_loop().create_task(coro)
        manager = escalation.EscalationManager(f.hass, f.storage)
        incident = await self._raise_duress()
        event = types.SimpleNamespace(
            data=next(data for name, data in f.fired if name == "home_alarm_sos_triggered"),
            context=types.SimpleNamespace(user_id=None),
        )
        await manager._on_sos_triggered(event)
        key = f"sos:{incident}"
        self.assertIn(key, manager._active_records("sos"))
        task = manager._tasks[key]

        # A duress clear fires the same neutral public clear as an ordinary
        # SOS, and the escalation manager stops on it like any other clear.
        f.hass.data["home_alarm"]["escalation_manager"] = manager
        done = await self._clear(self.responder, incident, pin=OTHER_ADMIN_PIN)
        self.assertEqual(("completed", "cleared"), (done["status"], done["outcome"]))
        cleared = [data for name, data in f.fired if name == "home_alarm_sos_cleared"]
        self.assertEqual(1, len(cleared))
        self.assertEqual("sos", cleared[0]["profile"])
        await self._deliver_clears()
        self.assertNotIn(key, manager._active_records("sos"))
        await asyncio.sleep(0)
        self.assertTrue(task.done())

        runtime = f.storage.get_sos_runtime()
        self.assertIsNone(runtime["sos_next_notification_at"])
        sends = len(f.bridge.sent)
        await f.alarm._maybe_repeat_sos_notification()
        self.assertEqual(sends, len(f.bridge.sent))

        restarted = escalation.EscalationManager(f.hass, f.storage)
        await restarted.async_restore_pending()
        self.assertEqual({}, restarted._tasks)
        self.assertEqual({}, restarted._active_records("sos"))
        await restarted.async_teardown()
        await manager.async_teardown()

    async def test_clear_saves_before_answering(self):
        incident = await self._raise_sos()
        self.f.storage.save.reset_mock()
        await self._clear(self.responder, incident, pin=OTHER_ADMIN_PIN)
        operations = [call.kwargs.get("operation") for call in self.f.storage.save.await_args_list]
        self.assertIn("active_incident_clear", operations)


if __name__ == "__main__":
    unittest.main()
