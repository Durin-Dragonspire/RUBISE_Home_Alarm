"""Loopback-only guided-setup fixture; no live credentials or alarm operations."""
from __future__ import annotations

import json
import sys
from pathlib import Path
from types import SimpleNamespace

sys.path.insert(0, str((Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")))
from aiohttp import web
from tests.test_mobile_setup import Storage, Devices, module
from importlib import import_module

subscriptions = import_module(f"{module.__package__}.notification_subscriptions")


class Fixture:
    def __init__(self):
        self.storage, self.devices = Storage(), Devices()
        self.devices.record.update(device_name="Mock phone", notification_setup_defaults_eligible=True,
                                   mobile_setup_required=True, platform="android")
        self.storage.data["notifications"]["devices"]["target"]["enabled"] = False
        self.principal = SimpleNamespace(profile_id="profile", ha_user_id="ha", user_id="alice",
                                         scope="personal", device_id="phone")
        self.rules = {key: {"enabled": True, "target": {"groups": [], "devices": []}}
                      for key in subscriptions.SUBSCRIPTION_KEYS if key != "sensor_alert"}
        self.service = module.MobileSetupService(self.storage, self.devices,
            normalize=lambda value: value, readiness=lambda *a, **k: {"ready": False},
            subscriptions=lambda *a: self.rows())
        self.saves = 0
        self.activations = {}
        self.activation_calls = []
        self.forbidden_requests = 0

    def rows(self):
        return subscriptions.device_subscription_rows(self.storage.data["notifications"], "target",
            default_rules=self.rules, is_admin=lambda *a: False, security_admin_fallback=lambda: [])

    async def websocket(self, request):
        ws = web.WebSocketResponse()
        await ws.prepare(request)
        await ws.send_json({"type": "auth_required", "ha_version": "isolated"})
        authenticated = False
        async for frame in ws:
            if frame.type != web.WSMsgType.TEXT:
                continue
            msg = json.loads(frame.data)
            if msg.get("type") == "auth":
                authenticated = msg.get("access_token") == "fixture-only"
                await ws.send_json({"type": "auth_ok" if authenticated else "auth_invalid"})
                continue
            if not authenticated:
                break
            try:
                if msg.get("profile_id") != "profile":
                    raise module.MobileSetupError("permission_denied")
                if msg["type"] == "home_alarm/mobile/device_setup_read":
                    result = self.service.read(self.principal)
                elif msg["type"] == "home_alarm/mobile/device_setup_update":
                    result = await self.service.mutate(lambda: self.principal, msg["request"])
                    self.saves += 1
                elif msg["type"] in {"fixture/setup/probe", "fixture/setup/activate", "fixture/setup/deactivate"}:
                    feature = msg["feature"]
                    if feature not in {"secureKey", "fastUnlocked", "cloud", "location", "departure", "widgetControls", "widgetPlacement"}:
                        raise module.MobileSetupError("fixture_command_forbidden")
                    if msg["type"] != "fixture/setup/probe":
                        if not self.devices.record.get("mobile_setup_completed_at"):
                            raise module.MobileSetupError("fixture_activation_before_save")
                        self.activation_calls.append(feature)
                        self.activations[feature] = (
                            "off" if msg["type"].endswith("deactivate") else
                            "needsAttention" if feature == "secureKey" else "configured")
                    result = {"outcome": self.activations.get(feature, "pending")}
                else:
                    self.forbidden_requests += 1
                    raise module.MobileSetupError("fixture_command_forbidden")
                await ws.send_json({"type": "result", "id": msg["id"], "success": True, "result": result})
            except module.MobileSetupError as error:
                await ws.send_json({"type": "result", "id": msg["id"], "success": False,
                    "error": {"code": error.code, "message": "Fixture request rejected"}})
        return ws

    async def status(self, request):
        return web.json_response({"saves": self.saves, "completed": bool(self.devices.record.get("mobile_setup_completed_at")),
            "configuration": self.storage.data["notifications"]["devices"]["target"],
            "activation_calls": self.activation_calls, "activations": self.activations,
            "forbidden_requests": self.forbidden_requests,
            "effective": {row["key"]: row["on"] for row in self.rows()}})

    async def locale_sync(self, request):
        # A normal automatic locale update, not an administrator edit.
        self.storage.data["notifications"]["devices"]["target"]["settings"].update(
            language="de", language_mode="follow_app", observed_device_locale="de-DE", resolved_language="de")
        return web.json_response({"updated": True})


if __name__ == "__main__":
    fixture = Fixture()
    app = web.Application()
    app.router.add_get("/api/websocket", fixture.websocket)
    app.router.add_get("/fixture/status", fixture.status)
    app.router.add_post("/fixture/locale", fixture.locale_sync)
    web.run_app(app, host="127.0.0.1", port=18766, print=None)
