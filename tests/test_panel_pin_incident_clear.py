"""A normal PIN at a physical panel ends an incident; nothing else does."""

from __future__ import annotations

import ast
import asyncio
import copy
import types
import unittest
from datetime import datetime, timedelta, timezone
from pathlib import Path
from private_files import private
from unittest.mock import AsyncMock, Mock

from cryptography.hazmat.primitives.asymmetric import ec

from tests import test_duress_notification_safety as duress
from tests import test_mobile_active_incidents as harness
from tests.test_mobile_active_incidents import (
    ADMIN_PIN,
    DURESS_PIN,
    RESIDENT_PIN,
    ActiveIncidentHarness,
)
from tests.test_mobile_protocol import protocol_module
from tests.test_sos_refinement import _load_escalation_module

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
SOS_PIN = "771204"
PANEL = "panel-hall"


class _PanelCase(ActiveIncidentHarness):
    async def asyncSetUp(self):
        await super().asyncSetUp()
        self.f.alarm._cancel_all_timers = AsyncMock()
        self.f.storage.get_sos_config().update(
            sos_pin_enabled=True,
            sos_pin_hash=harness.storage_module.hash_pin(SOS_PIN),
        )
        # The real listener, so a clear reaches it the way the bus delivers it.
        self.escalation = _load_escalation_module().EscalationManager(self.f.hass, self.f.storage)
        self.escalation.cancel_sos_escalation = AsyncMock()
        self.f.hass.data["home_alarm"]["escalation_manager"] = self.escalation
        self.f.hass.data["home_alarm"]["notification_manager"] = self.f.manager
        self.f.alarm._log_sos_audit_best_effort = AsyncMock()

    async def _duress_incident(self, state="disarmed"):
        assert await self.f.alarm._trigger_sos(
            "pin", {"action": "disarm", "profile": "duress"}, "silent_duress",
            initiated_by="sos_pin",
        )
        self.f.alarm._state = state
        self.f.storage.data["state"] = state
        self.f.fired.clear()
        return self.f.storage.get_sos_runtime()["sos_incident_id"]

    async def _ordinary_incident(self, state="disarmed"):
        assert await self.f.alarm._trigger_sos(
            "esphome", {"profile": "sos", "source": "esphome_alarm_panel"},
            "standalone_sos", initiated_by="test",
        )
        self.f.alarm._state = state
        self.f.storage.data["state"] = state
        self.f.fired.clear()
        return self.f.storage.get_sos_runtime()["sos_incident_id"]

    def _live(self):
        return self.f.storage.get_sos_runtime().get("sos_active") is True

    async def _keypad(self, pin, *, panel=PANEL, **context):
        return await self.f.alarm.async_execute_card_command(
            "disarm", code=pin, source="esphome_alarm_panel", request_id="1:1",
            source_context={
                "source": "keypad", "managed_device_id": PANEL,
                "credential_interactive": True, **context,
            },
            physical_panel_id=panel,
        )

    def _audit_actions(self):
        return [
            (call.args[0], call.kwargs.get("extra") or {})
            for call in self.f.alarm._log_sos_audit_best_effort.await_args_list
        ]


class KeypadPinTests(_PanelCase):
    async def test_normal_pin_disarms_and_ends_a_duress_incident(self):
        await self._duress_incident("armed_home")
        result = await self._keypad(RESIDENT_PIN)
        self.assertTrue(result["accepted"])
        self.assertEqual("disarmed", self.f.alarm._state)
        self.assertFalse(self._live())
        await self._deliver_clears()
        self.escalation.cancel_sos_escalation.assert_awaited_once_with("cleared")

    async def test_it_works_while_already_disarmed(self):
        await self._duress_incident("disarmed")
        result = await self._keypad(RESIDENT_PIN)
        self.assertTrue(result["accepted"])
        self.assertFalse(self._live())

    async def test_the_answer_is_identical_with_and_without_an_incident(self):
        self.f.alarm._state = "disarmed"
        self.f.storage.data["state"] = "disarmed"
        quiet = await self._keypad(RESIDENT_PIN)
        await self._duress_incident("disarmed")
        live = await self._keypad(RESIDENT_PIN)
        for row in (quiet, live):
            row.pop("timestamp", None)
        self.assertEqual(quiet, live)

    async def test_the_same_save_happens_with_and_without_an_incident(self):
        self.f.alarm._state = "disarmed"
        self.f.storage.data["state"] = "disarmed"
        self.f.storage.save.reset_mock()
        await self._keypad(RESIDENT_PIN)
        quiet = [c for c in self.f.storage.save.await_args_list
                 if c.kwargs.get("operation") == "active_incident_clear"]
        await self._duress_incident("disarmed")
        self.f.storage.save.reset_mock()
        await self._keypad(RESIDENT_PIN)
        live = [c for c in self.f.storage.save.await_args_list
                if c.kwargs.get("operation") == "active_incident_clear"]
        self.assertEqual(1, len(quiet))
        self.assertEqual(1, len(live))

    async def test_a_failed_save_is_retried_and_the_answer_does_not_change(self):
        await self._duress_incident("disarmed")
        original = self.f.storage.save

        async def save(*args, **kwargs):
            if kwargs.get("operation") == "active_incident_clear":
                return False
            return await original(*args, **kwargs)

        self.f.storage.save = save
        self.f.storage.schedule_save.reset_mock()
        result = await self._keypad(RESIDENT_PIN)
        self.assertTrue(result["accepted"])
        self.assertFalse(self._live())
        self.assertTrue(any(
            call.kwargs.get("operation") == "active_incident_clear"
            for call in self.f.storage.schedule_save.call_args_list
        ))

    async def test_it_overrides_the_admin_only_clear_setting(self):
        self.f.storage.get_sos_config()["require_admin_to_clear"] = True
        self.f.storage.get_sos_config().setdefault(
            "incident_policy", {})["require_admin_pin_to_clear"] = True
        await self._duress_incident("disarmed")
        await self._keypad(RESIDENT_PIN)
        self.assertFalse(self._live())

    async def test_an_ordinary_sos_ends_and_still_tells_listeners(self):
        incident = await self._ordinary_incident("disarmed")
        await self._keypad(ADMIN_PIN)
        self.assertFalse(self._live())
        names = [name for name, _ in self.f.fired]
        self.assertIn("home_alarm_sos_cleared", names)
        cleared = next(data for name, data in self.f.fired if name == "home_alarm_sos_cleared")
        self.assertEqual(incident, cleared["incident_id"])

    async def test_a_triggered_alarm_is_disarmed_and_the_incident_ends(self):
        await self._duress_incident("triggered")
        await self._keypad(RESIDENT_PIN)
        self.assertEqual("disarmed", self.f.alarm._state)
        self.assertFalse(self._live())

    async def test_duress_pin_never_ends_it(self):
        incident = await self._duress_incident("disarmed")
        result = await self._keypad(DURESS_PIN)
        self.assertTrue(result["accepted"])
        self.assertTrue(self._live())
        self.assertEqual(incident, self.f.storage.get_sos_runtime()["sos_incident_id"])

    async def test_sos_pin_never_ends_it(self):
        await self._duress_incident("disarmed")
        await self._keypad(SOS_PIN)
        self.assertTrue(self._live())

    async def test_wrong_pin_clears_nothing_and_counts_as_a_failure(self):
        await self._duress_incident("disarmed")
        before = self.f.storage.data.get("security", {}).get("failed_attempts", 0)
        result = await self._keypad("000000")
        self.assertFalse(result["accepted"])
        self.assertEqual("invalid_code", result["reason"])
        self.assertTrue(self._live())
        self.assertGreater(self.f.storage.data["security"].get("failed_attempts", 0), before)

    async def test_disabled_user_clears_nothing(self):
        await self._duress_incident("disarmed")
        next(u for u in self.f.storage.data["users"] if u["id"] == "rui")["enabled"] = False
        result = await self._keypad(RESIDENT_PIN)
        self.assertFalse(result["accepted"])
        self.assertTrue(self._live())

    async def test_expired_pin_clears_nothing(self):
        await self._duress_incident("disarmed")
        self.f.storage.evaluate_user_access_window = lambda _user: {
            "allowed": False, "reason": "temporary_access_expired",
        }
        self.f.storage.log_temporary_access_denied = AsyncMock()
        result = await self._keypad(RESIDENT_PIN)
        self.assertFalse(result["accepted"])
        self.assertTrue(self._live())

    async def test_a_user_who_may_not_disarm_clears_nothing(self):
        await self._duress_incident("disarmed")
        next(u for u in self.f.storage.data["users"] if u["id"] == "rui")["role"] = "guest"
        result = await self._keypad(RESIDENT_PIN)
        self.assertFalse(result["accepted"])
        self.assertTrue(self._live())

    async def test_lockout_blocks_a_normal_pin(self):
        await self._duress_incident("disarmed")
        real = self.f.storage.get_lockout_state
        self.f.storage.get_lockout_state = lambda: {**real(), "locked": True, "retry_after": 30}
        self.f.storage.log_user_activity = AsyncMock()
        result = await self._keypad(RESIDENT_PIN)
        self.assertFalse(result["accepted"])
        self.assertTrue(self._live())

    async def test_a_credential_login_is_not_a_pin(self):
        await self._duress_incident("disarmed")
        user = next(u for u in self.f.storage.data["users"] if u["id"] == "ana")
        self.f.hass.data["home_alarm"]["credential_manager"] = types.SimpleNamespace(
            claim_credential_auth_session=AsyncMock(return_value={
                "status": "accepted", "user": user, "session_id": "s", "reader_id": "r",
            }),
        )
        result = await self._keypad(ADMIN_PIN)
        self.assertTrue(result["accepted"])
        self.assertEqual("credential_session", result["auth_method"])
        self.assertTrue(self._live())

    async def test_a_new_incident_during_the_disarm_is_left_alone(self):
        await self._duress_incident("armed_home")
        real = self.f.alarm._execute_action_with_context

        async def racing(*args, **kwargs):
            result = await real(*args, **kwargs)
            self.f.storage.get_sos_runtime().update(
                sos_incident_id="sos_newer", sos_triggered_at="2026-11-23T12:00:00+00:00",
            )
            return result

        self.f.alarm._execute_action_with_context = racing
        await self._keypad(RESIDENT_PIN)
        self.assertTrue(self._live())

    async def test_a_guard_that_fails_after_the_disarm_clears_nothing(self):
        await self._duress_incident("armed_home")
        calls = {"open": True}
        real = self.f.alarm._execute_action_with_context

        async def closing(*args, **kwargs):
            result = await real(*args, **kwargs)
            calls["open"] = False
            return result

        self.f.alarm._execute_action_with_context = closing
        await self.f.alarm.async_execute_card_command(
            "disarm", code=RESIDENT_PIN, source="esphome_alarm_panel", request_id="1:2",
            source_context={"managed_device_id": PANEL},
            physical_panel_id=PANEL,
            execution_guard=lambda: None if calls["open"] else "device_identity_changed",
        )
        self.assertTrue(self._live())


class NonPanelPathTests(_PanelCase):
    async def test_card_browser_api_and_mqtt_sources_never_clear(self):
        for source in ("lovelace_card", "rubise_control_api", "mqtt_command", "esphome_alarm_panel"):
            await self._duress_incident("armed_home")
            result = await self.f.alarm.async_execute_card_command(
                "disarm", code=RESIDENT_PIN, source=source, request_id=source,
                source_context={"managed_device_id": PANEL},
            )
            self.assertTrue(result["accepted"], source)
            self.assertTrue(self._live(), source)

    async def test_home_assistant_service_call_never_clears(self):
        await self._duress_incident("armed_home")
        await self.f.alarm.async_alarm_disarm(RESIDENT_PIN)
        self.assertEqual("disarmed", self.f.alarm._state)
        self.assertTrue(self._live())

    async def test_authenticated_automation_schedule_and_departure_never_clear(self):
        user = next(u for u in self.f.storage.data["users"] if u["id"] == "ana")
        for source, method in (
            ("automation", "automation"), ("recipe_schedule", "recipe_schedule"),
            ("phone_departure_arming", "phone_departure"), ("mqtt", "mqtt_no_pin"),
            ("esphome_alarm_panel", "esphome_panel_pin"),
        ):
            await self._duress_incident("armed_home")
            accepted = await self.f.alarm.async_execute_authenticated_action(
                "disarm", user, method, source_context={"source": source},
            )
            self.assertTrue(accepted, source)
            self.assertTrue(self._live(), source)

    async def test_the_end_call_refuses_an_unknown_panel_or_auth_method(self):
        user = next(u for u in self.f.storage.data["users"] if u["id"] == "ana")
        await self._duress_incident("disarmed")
        marker = self.f.alarm.panel_incident_marker()
        for kind, method in (
            ("esphome_keypad", "lovelace_card_pin"),
            ("esphome_keypad", "credential_session"),
            ("shared_wall_panel", "mobile_direct_alarm_pin"),
            ("mqtt_keypad", "esphome_panel_pin"),
        ):
            await self.f.alarm.async_end_incident_from_panel_pin(
                panel_kind=kind, panel_device_id=PANEL, user=user,
                auth_method=method, marker=marker,
            )
            self.assertTrue(self._live(), (kind, method))

    async def test_the_end_call_refuses_an_emergency_identity(self):
        await self._duress_incident("disarmed")
        await self.f.alarm.async_end_incident_from_panel_pin(
            panel_kind="esphome_keypad", panel_device_id=PANEL,
            user=self.f.alarm._sos_auth_user("duress"),
            auth_method="esphome_panel_pin",
            marker=self.f.alarm.panel_incident_marker(),
        )
        self.assertTrue(self._live())


class PrivacyTests(_PanelCase):
    async def test_a_duress_clear_fires_the_ordinary_neutral_clear(self):
        incident = await self._duress_incident("disarmed")
        await self._keypad(RESIDENT_PIN)
        self.assertEqual(
            ["home_alarm_sos_cleared", "rubise_home_alarm_sos_incident_cleared"],
            [name for name, _ in self.f.fired if "sos" in name],
        )
        cleared = self.f.fired[0][1]
        self.assertEqual(incident, cleared["incident_id"])
        self.assertEqual(("sos", "standalone_sos", "pin"),
                         (cleared["profile"], cleared["behavior"], cleared["source_type"]))
        self.assertNotIn("Rui", repr(self.f.fired))
        self.assertNotIn("duress", repr(self.f.fired).lower())

    async def test_a_duress_clear_still_stops_every_phone(self):
        await duress._trigger(self.f, duress.PHONE)
        self.f.alarm._state = "disarmed"
        self.f.hass.services.calls.clear()
        self.f.fired.clear()
        await self._keypad(RESIDENT_PIN)
        self.assertFalse(self._live())
        await self._deliver_clears()
        await duress.settle_clears(self.f)
        self.assertTrue([
            call for call in self.f.hass.services.calls
            if call["service"] == duress.COMPANION
            and call["payload"].get("message") == "clear_notification"
        ])
        self.escalation.cancel_sos_escalation.assert_awaited_once_with("cleared")

    async def test_the_clear_is_in_the_admin_audit_with_its_source(self):
        incident = await self._duress_incident("disarmed")
        await self._keypad(RESIDENT_PIN)
        row = next(extra for action, extra in self._audit_actions() if action == "sos_cleared")
        self.assertEqual(incident, row["incident_id"])
        self.assertEqual("physical_panel_pin", row["cleared_via"])
        self.assertEqual("esphome_keypad", row["panel_kind"])
        self.assertEqual(PANEL, row["panel_device_id"])
        self.assertEqual("rui", row["actor_user_id"])

    async def test_no_pin_reaches_the_audit(self):
        await self._duress_incident("disarmed")
        await self._keypad(RESIDENT_PIN)
        self.assertNotIn(RESIDENT_PIN, repr(self._audit_actions()))

    async def test_the_admin_can_still_use_active_incidents_afterwards(self):
        await self._duress_incident("disarmed")
        await self._keypad(RESIDENT_PIN)
        self.assertEqual([], (await self._review(self.responder))["incidents"])


class WallPanelTests(_PanelCase):
    async def asyncSetUp(self):
        await super().asyncSetUp()
        pending = await self.devices.async_register_pending(
            profile_id="profile-wall", ha_user_id="ha-wall", installation_id="install-wall",
            platform="android", app_version="1.0.0", device_name="Hall panel",
            ha_registration_id="webhook-wall",
        )
        self.wall_id = pending["device_id"]
        await self.devices.async_assign(
            self.wall_id, assigned_user_id=None, usage_profile="shared_alarm_interface",
        )
        self.command = 0

    async def _send(self, profile, ha_user, pin):
        self.command += 1
        return await self.protocol.async_command({
            "schema_version": 1,
            "command_id": f"wall-{self.command}",
            "idempotency_key": f"idem-wall-{self.command}",
            "profile_id": profile,
            "server_generation": self.devices.server_generation,
            "alarm_revision": self.protocol._revision,
            "action": "disarm",
            "authorization": {"method": "pin", "pin": pin},
        }, ha_user)

    async def test_normal_pin_on_a_wall_ends_the_incident_when_armed(self):
        await self._duress_incident("armed_home")
        result = await self._send("profile-wall", "ha-wall", RESIDENT_PIN)
        self.assertEqual("completed", result["status"])
        self.assertFalse(self._live())

    async def test_normal_pin_on_a_wall_ends_it_while_disarmed(self):
        await self._duress_incident("disarmed")
        result = await self._send("profile-wall", "ha-wall", RESIDENT_PIN)
        self.assertEqual("completed", result["status"])
        self.assertFalse(self._live())

    async def test_same_answer_with_and_without_an_incident(self):
        self.f.alarm._state = "disarmed"
        self.f.storage.data["state"] = "disarmed"
        quiet = await self._send("profile-wall", "ha-wall", RESIDENT_PIN)
        await self._duress_incident("disarmed")
        live = await self._send("profile-wall", "ha-wall", RESIDENT_PIN)
        self.assertEqual((quiet["status"], quiet["reason"]), (live["status"], live["reason"]))
        self.assertEqual(set(quiet), set(live))

    async def test_duress_pin_on_a_wall_does_not_end_it(self):
        await self._duress_incident("disarmed")
        result = await self._send("profile-wall", "ha-wall", DURESS_PIN)
        self.assertEqual("completed", result["status"])
        self.assertTrue(self._live())

    async def test_wrong_pin_on_a_wall_does_not_end_it(self):
        await self._duress_incident("disarmed")
        result = await self._send("profile-wall", "ha-wall", "000000")
        self.assertEqual("rejected", result["status"])
        self.assertTrue(self._live())

    async def test_a_wall_without_an_approved_role_does_not_end_it(self):
        await self._duress_incident("disarmed")
        stored = self.devices.data["devices"][self.wall_id]
        stored["approved_usage_profile"] = "personal"
        await self._send("profile-wall", "ha-wall", RESIDENT_PIN)
        self.assertTrue(self._live())

    async def test_a_personal_phone_signed_disarm_does_not_end_it(self):
        await self._duress_incident("armed_home")
        marker = self.f.alarm.panel_incident_marker()
        user = next(u for u in self.f.storage.data["users"] if u["id"] == "ana")
        accepted = await self.f.alarm.async_execute_authenticated_action(
            "disarm", user, "mobile_app_signed",
            source_context={"source": "rubise_mobile_app",
                            "managed_device_id": self.origin.device_id},
        )
        self.assertTrue(accepted)
        self.assertEqual(marker, self.f.alarm.panel_incident_marker())
        self.assertTrue(self._live())

    async def test_personal_approval_of_a_wall_action_does_not_end_it(self):
        await self._duress_incident("armed_home")
        user = next(u for u in self.f.storage.data["users"] if u["id"] == "ana")
        await self.f.alarm.async_execute_authenticated_action(
            "disarm", user, "mobile_personal_approval",
            source_context={"source": "mobile_personal_approval",
                            "managed_device_id": self.wall_id},
        )
        self.assertTrue(self._live())

    def _reliable(self):
        package = protocol_module.__name__.rsplit(".", 1)[0]
        __import__(f"{package}.mobile_reliable_commands")
        import sys
        module = sys.modules[f"{package}.mobile_reliable_commands"]
        service = module.service_for(self.protocol)
        service._save = AsyncMock()
        service._archive_terminal = AsyncMock()
        service._receipt = AsyncMock(side_effect=lambda row: dict(row))
        service._publish_progress = Mock()
        return service

    async def _direct(self, *, user_id="rui", auth_method="home_assistant_service_pin",
                      method="encrypted_pin", record=None):
        service = self._reliable()
        record = record or self.devices.data["devices"][self.wall_id]
        user = next(u for u in self.f.storage.data["users"] if u["id"] == user_id)
        now = datetime.now(timezone.utc)
        row = {"command_id": "direct-1", "status": "received", "command_revision": 1,
               "expires_at": (now + timedelta(seconds=25)).isoformat()}
        return await service._execute_reserved(
            message={
                "command_id": "direct-1", "action": "disarm",
                "authorization": {"method": method},
                "expires_at": (now + timedelta(seconds=25)).isoformat(),
            },
            record=record, row=row, user=user, auth_method=auth_method,
            authority_guard=lambda: None, signing_key_guard=lambda: None,
        )

    async def test_direct_wall_pin_already_disarmed_ends_it(self):
        await self._duress_incident("disarmed")
        receipt = await self._direct()
        self.assertEqual("already_in_state", receipt["status"])
        self.assertFalse(self._live())

    async def test_direct_wall_pin_while_armed_ends_it(self):
        await self._duress_incident("armed_home")
        receipt = await self._direct()
        self.assertEqual("completed", receipt["status"])
        self.assertFalse(self._live())

    async def test_direct_receipt_is_the_same_without_an_incident(self):
        self.f.alarm._state = "disarmed"
        self.f.storage.data["state"] = "disarmed"
        quiet = await self._direct()
        await self._duress_incident("disarmed")
        live = await self._direct()
        self.assertEqual((quiet["status"], quiet["reason"]), (live["status"], live["reason"]))

    async def test_direct_credential_session_does_not_end_it(self):
        await self._duress_incident("disarmed")
        await self._direct(auth_method="credential_session", method="credential_session")
        self.assertTrue(self._live())

    async def test_direct_personal_alarm_pin_does_not_end_it(self):
        await self._duress_incident("disarmed")
        await self._direct(
            auth_method="mobile_direct_alarm_pin", method="alarm_pin",
            record=self.devices.data["devices"][self.origin.device_id],
            user_id="ana",
        )
        self.assertTrue(self._live())


def _load_control_intent():
    source = ROOT / "esphome_manager.py"
    tree = ast.parse(source.read_text(encoding="utf-8"), filename=str(source))
    manager = next(node for node in tree.body
                   if isinstance(node, ast.ClassDef) and node.name == "ESPHomeManager")
    method = copy.deepcopy(next(node for node in manager.body
                                if isinstance(node, ast.AsyncFunctionDef)
                                and node.name == "_handle_control_intent"))
    namespace = {
        "Any": object, "DOMAIN": "home_alarm", "asyncio": asyncio, "copy": copy,
        "datetime": datetime, "timezone": timezone,
        "_LOGGER": types.SimpleNamespace(exception=lambda *a, **k: None),
    }
    exec(compile(ast.Module(body=[method], type_ignores=[]), str(source), "exec"), namespace)
    return namespace["_handle_control_intent"]


class EspHomeBoundaryTests(unittest.IsolatedAsyncioTestCase):
    async def _run(self, *, role="alarm_panel", hardware_origin=True, data=None):
        calls = []

        async def execute(command, **kwargs):
            calls.append(kwargs)
            return {"accepted": True}

        alarm = types.SimpleNamespace(async_execute_card_command=execute)
        expiry = datetime.now(timezone.utc) + timedelta(seconds=30)
        manager = types.SimpleNamespace(
            hass=types.SimpleNamespace(data={"home_alarm": {"alarm_entity": alarm}}),
            _claim_control_command=AsyncMock(return_value=("1:1", "keypad", expiry, None)),
            _control_command_code=lambda data: data["pin"],
            _complete_control_command=AsyncMock(),
            _send_card_command_result=AsyncMock(),
            _send_command_result=AsyncMock(),
            _current_device_for_snapshot=lambda device, generation=None: device,
            _current_alarm_state_payload=lambda: {"alarm_state": "disarmed"},
        )
        device = {"managed_id": "node-1", "esphome_node_name": "hall", "role": role}
        await _load_control_intent()(
            manager, device, "disarm", {"pin": RESIDENT_PIN, **(data or {})},
            generation=1, hardware_origin=hardware_origin,
        )
        return calls[0]

    async def test_a_registered_keypad_is_a_physical_panel(self):
        self.assertEqual("node-1", (await self._run()).get("physical_panel_id"))

    async def test_a_person_calling_the_service_is_not(self):
        self.assertIsNone((await self._run(hardware_origin=False)).get("physical_panel_id"))

    async def test_a_credential_reader_role_is_not(self):
        self.assertIsNone((await self._run(role="credential_reader")).get("physical_panel_id"))

    async def test_a_payload_cannot_claim_to_be_one(self):
        call = await self._run(
            hardware_origin=False,
            data={"physical_panel_id": "node-1", "source": "esphome_alarm_panel"},
        )
        self.assertIsNone(call.get("physical_panel_id"))

    def test_the_incoming_handler_passes_the_real_call_context(self):
        text = (ROOT / "esphome_manager.py").read_text(encoding="utf-8")
        self.assertIn("hardware_origin=not getattr(getattr(call, \"context\", None), \"user_id\", None)", text)


class MqttBoundaryTests(unittest.TestCase):
    def test_mqtt_never_names_a_physical_panel(self):
        text = (ROOT / "mqtt_manager.py").read_text(encoding="utf-8")
        self.assertNotIn("physical_panel_id", text)


class SettingTests(unittest.TestCase):
    def test_the_stored_key_is_kept_and_nothing_at_runtime_reads_it(self):
        self.assertIn("auto_clear_on_disarm", (ROOT / "storage.py").read_text(encoding="utf-8"))
        for name in ("alarm_control_panel.py", "mobile_active_incidents.py",
                     "mobile_protocol.py", "mobile_reliable_commands.py"):
            self.assertNotIn("auto_clear_on_disarm", (ROOT / name).read_text(encoding="utf-8"), name)

    def test_the_panel_offers_no_control_for_it(self):
        text = (ROOT / "www/home_alarm/components/sos.js").read_text(encoding="utf-8")
        self.assertNotIn("auto_clear_on_disarm", text)

    def test_the_panel_explains_the_real_behavior(self):
        text = (ROOT / "www/home_alarm/components/sos.js").read_text(encoding="utf-8")
        self.assertIn("sos.fields.clearAtPanelHelp", text)
        catalog = (ROOT / "www/home_alarm/i18n/en.js").read_text(encoding="utf-8")
        self.assertIn('"clearAtPanelHelp"', catalog)

    def test_the_guide_explains_how_an_incident_ends(self):
        text = (ROOT / "www/home_alarm/components/sos.js").read_text(encoding="utf-8")
        self.assertIn("sos.guide.howItEnds", text)

    def test_the_event_docs_explain_it(self):
        text = private("docs/reference/events.md").read_text(encoding="utf-8")
        self.assertIn("normal PIN at a physical panel", text)


if __name__ == "__main__":
    unittest.main()
