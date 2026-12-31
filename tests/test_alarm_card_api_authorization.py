from __future__ import annotations

import ast
import asyncio
from datetime import datetime, timezone
from pathlib import Path
import types
import unittest


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
SOURCE = (ROOT / "api.py").read_text(encoding="utf-8")


def _load_card_views():
    tree = ast.parse(SOURCE)
    wanted = {"AlarmCardCommandView", "AlarmCardPinCancelledView"}
    helper = next(
        node
        for node in tree.body
        if isinstance(node, ast.AsyncFunctionDef)
        and node.name == "_request_json_object"
    )
    classes = [
        node for node in tree.body
        if isinstance(node, ast.ClassDef) and node.name in wanted
    ]
    namespace = {
        "HomeAssistantView": object,
        "HomeAssistant": object,
        "DOMAIN": "home_alarm",
        "ALARM_ENTITY_ID": "alarm_control_panel.home_alarm",
        "CARD_PIN_CANCEL_ACTIONS": {"arm_home", "disarm"},
        "CARD_PIN_CANCEL_REASONS": {"user_cancelled", "timeout"},
        "SOS_BEHAVIOR_OPTIONS": {
            "silent_disarm",
            "standalone_sos",
            "silent_duress",
            "loud_panic",
            "incident_only",
            "trigger_alarm",
        },
        "_get_storage": lambda hass: hass.data["home_alarm"].get("storage"),
        "_no_cache_json": lambda payload, status=200: {"status": status, **payload},
        "_error": lambda message, status=400: {"status": status, "error": message},
        "_card_fire_update": lambda *_args, **_kwargs: None,
        "utcnow": lambda: datetime(2026, 8, 10, tzinfo=timezone.utc),
    }
    exec(
        compile(
            ast.fix_missing_locations(
                ast.Module(body=[helper, *classes], type_ignores=[])
            ),
            str(ROOT / "api.py"),
            "exec",
        ),
        namespace,
    )
    return namespace["AlarmCardCommandView"], namespace["AlarmCardPinCancelledView"]


AlarmCardCommandView, AlarmCardPinCancelledView = _load_card_views()


class _Request(dict):
    def __init__(self, hass, body, *, is_admin=False):
        user = types.SimpleNamespace(id="ha-user", name="HA User", is_admin=is_admin)
        super().__init__(hass_user=user)
        self.app = {"hass": hass}
        self._body = body

    async def json(self):
        return self._body


class _AlarmEntity:
    def __init__(self):
        self.calls = []

    async def async_execute_card_command(self, command, **kwargs):
        self.calls.append((command, kwargs))
        return {
            "accepted": True,
            "state": "disarmed",
            "request_id": kwargs.get("request_id"),
            "reason": None,
        }


class _Storage:
    def __init__(self):
        self.data = {"state": "disarmed"}
        self.activity = []

    async def log_user_activity(self, *args):
        self.activity.append(args)


class AlarmCardApiAuthorizationTests(unittest.TestCase):
    def test_authenticated_non_admin_reaches_alarm_entity_authorization_boundary(self):
        storage = _Storage()
        entity = _AlarmEntity()
        hass = types.SimpleNamespace(
            data={"home_alarm": {"storage": storage, "alarm_entity": entity}}
        )
        request = _Request(
            hass,
            {
                "command": "arm_home",
                "code": "1234",
                "request_id": "request-1",
                "source": "lovelace_card",
            },
            is_admin=False,
        )

        response = asyncio.run(AlarmCardCommandView().post(request))

        self.assertTrue(response["accepted"])
        self.assertEqual(entity.calls[0][0], "arm_home")
        self.assertEqual(
            entity.calls[0][1]["source_context"]["home_assistant_user_id"],
            "ha-user",
        )

    def test_card_source_is_server_owned_and_cannot_be_spoofed(self):
        storage = _Storage()
        entity = _AlarmEntity()
        hass = types.SimpleNamespace(
            data={"home_alarm": {"storage": storage, "alarm_entity": entity}}
        )
        request = _Request(
            hass,
            {
                "command": "arm_home",
                "source": "home_assistant_service",
                "request_id": "request-2",
            },
        )

        response = asyncio.run(AlarmCardCommandView().post(request))

        self.assertTrue(response["accepted"])
        self.assertEqual(entity.calls[0][1]["source"], "lovelace_card")
        self.assertEqual(
            entity.calls[0][1]["source_context"]["control_surface_id"],
            "smart_alarm_card",
        )

    def test_invalid_sos_semantics_fail_before_reaching_alarm_entity(self):
        storage = _Storage()
        entity = _AlarmEntity()
        hass = types.SimpleNamespace(
            data={"home_alarm": {"storage": storage, "alarm_entity": entity}}
        )
        request = _Request(
            hass,
            {
                "command": "sos",
                "profile": "admin",
                "behavior": "disable_everything",
            },
        )

        response = asyncio.run(AlarmCardCommandView().post(request))

        self.assertEqual(response["status"], 400)
        self.assertEqual(entity.calls, [])

    def test_non_object_card_payload_is_rejected_without_exception(self):
        storage = _Storage()
        entity = _AlarmEntity()
        hass = types.SimpleNamespace(
            data={"home_alarm": {"storage": storage, "alarm_entity": entity}}
        )

        response = asyncio.run(
            AlarmCardCommandView().post(_Request(hass, ["arm_home"]))
        )

        self.assertFalse(response["accepted"])
        self.assertEqual(response["reason"], "invalid_payload")
        self.assertEqual(entity.calls, [])

    def test_authenticated_non_admin_can_record_pin_prompt_cancellation(self):
        storage = _Storage()
        hass = types.SimpleNamespace(data={"home_alarm": {"storage": storage}})
        request = _Request(
            hass,
            {"action": "disarm", "reason": "user_cancelled"},
            is_admin=False,
        )

        response = asyncio.run(AlarmCardPinCancelledView().post(request))

        self.assertTrue(response["ok"])
        self.assertEqual(storage.activity[0][1], "command_pin_cancelled")


if __name__ == "__main__":
    unittest.main()
