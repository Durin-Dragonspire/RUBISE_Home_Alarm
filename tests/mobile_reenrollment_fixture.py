"""Loopback-only HA transport fixture using the real re-enrollment authority.

No alarm commands or live credentials are accepted. Used by the isolated
Android harness, including its separate-process resume check.
"""
from __future__ import annotations

import asyncio
import copy
import json
import sys
from pathlib import Path
from types import SimpleNamespace

sys.path.insert(0, str((Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")))
from aiohttp import web
from tests.test_mobile_reenrollment import Configuration, auth, mobile, Store


class Fixture:
    async def setup(self, *, active_source=False):
        self.storage = await asyncio.to_thread(Configuration)
        self.devices = mobile.MobileDeviceManager(SimpleNamespace(data={}), self.storage)
        self.private = Store()
        self.auth = auth.ProfileAuthAuthority(self.storage, self.devices, self.private)
        await self.auth.async_load()
        old = await self.devices.async_register_pending(profile_id="fixture-old", ha_user_id="ha",
            installation_id="fixture-installation", platform="android", app_version="1",
            device_name="Same phone", ha_registration_id="fixture-webhook")
        self.old_id = old["device_id"]
        self.old = self.devices.data["devices"][self.old_id]
        self.old.update(assigned_user_id="alice", status="active", native_target_id="fixture-old-target")
        self.storage.data["notifications"] = {"devices": {"fixture-old-target": {
            "enabled": True, "settings": {"language": "de"}, "lifecycle_state": "excluded"}}}
        if active_source:
            self.storage.data["notifications"]["devices"]["fixture-old-target"]["lifecycle_state"] = "active"
        else:
            self.devices._set_status_in_memory(self.old_id, "revoked")
        await self.storage.save()
        self.lost_reply = False
        self.logins = 0
        self.sessions = 0
        self.sockets = set()

    async def config(self, request):
        if request.headers.get("Authorization") != "Bearer fixture-access":
            raise web.HTTPForbidden()
        return web.json_response({"location_name": "Isolated fixture", "version": "2026.10.0",
                                  "components": ["mobile_app", "home_alarm"], "time_zone": "Europe/Lisbon"})

    async def status(self, request):
        return web.json_response({"lost_reply": self.lost_reply, "logins": self.logins,
            "sessions": self.sessions, "old_revoked": self.old["status"] == "revoked",
            "active_devices": sum(row.get("status") == "active" for row in self.devices._all_records()),
            "requests": len(self.auth.reenrollment._requests())})

    async def websocket(self, request):
        ws = web.WebSocketResponse()
        await ws.prepare(request)
        self.sockets.add(ws)
        connection = SimpleNamespace(user=SimpleNamespace(id="ha"), subscriptions={})
        await ws.send_json({"type": "auth_required", "ha_version": "fixture"})
        authenticated = False
        try:
            async for raw in ws:
                if raw.type != web.WSMsgType.TEXT:
                    continue
                message = json.loads(raw.data)
                if message.get("type") == "auth":
                    authenticated = message.get("access_token") == "fixture-access"
                    await ws.send_json({"type": "auth_ok" if authenticated else "auth_invalid"})
                    continue
                if not authenticated:
                    break
                try:
                    result = await self.command(connection, message)
                    if message.get("type") == "home_alarm/mobile/reenrollment" and message.get("operation") == "commit" and not self.lost_reply:
                        self.lost_reply = True
                        await ws.close()
                        break
                    await ws.send_json({"id": message["id"], "type": "result", "success": True, "result": result})
                except mobile.MobileDeviceError as error:
                    await ws.send_json({"id": message["id"], "type": "result", "success": False,
                                        "error": {"code": error.code, "message": "Fixture request rejected"}})
        finally:
            self.auth.unbind_connection(connection)
            self.sockets.discard(ws)
        return ws

    async def command(self, connection, message):
        kind = message["type"]
        context = {"profile_id": message.get("profile_id"), "ha_user_id": "ha", "installation_id": message.get("installation_id")}
        if kind == "home_alarm/mobile/register_pending_device":
            return await self.devices.async_discover_registration(**context,
                platform=message["platform"], app_version=message["app_version"],
                device_name=message["device_name"], ha_registration_id=message["ha_registration_id"])
        if kind == "home_alarm/mobile/reenrollment":
            service = self.auth.reenrollment
            base = {"ha_user_id": "ha", "request_id": message["request_id"]}
            operation, payload = message["operation"], message.get("payload", {})
            if operation == "begin":
                return await service.begin(**base, **payload)
            if operation == "challenge":
                return await service.challenge(**base, **payload)
            if operation == "authenticate":
                self.logins += 1
            result = await service.execute(**base, operation=operation, payload=payload,
                                           authorization=message.get("authorization"))
            if result.get("session"):
                record = self.devices.get_by_profile(result["profile_id"])
                self.auth.bind_connection(connection, result["session"]["access_token"], profile_id=record["profile_id"],
                                           ha_user_id="ha", installation_id=record["installation_id"])
            return result
        if kind == "home_alarm/mobile/register_key":
            return await self.devices.async_store_key(message["profile_id"], "ha", purpose=message["purpose"],
                algorithm=message["algorithm"], public_key=message["public_key"],
                hardware_backed=message["hardware_backed"], authentication_required=message["authentication_required"])
        if kind == "home_alarm/mobile/profile_discovery":
            self.devices.require_for_connection(message["profile_id"], "ha")
            return {"schema_version": 1, "mode": "personal", "linked_user_id": None, "profiles": self.auth.discovery()}
        if kind == "home_alarm/mobile/profile_challenge":
            return self.auth.challenge(**context, operation=message["operation"], user_id=message["user_id"])
        if kind in {"home_alarm/mobile/profile_login", "home_alarm/mobile/profile_renew"}:
            proof = {**context, "user_id": message["user_id"], "authorization": message["authorization"]}
            if kind.endswith("profile_login"):
                self.logins += 1
                result = await self.auth.async_login(**proof, credential=message["credential"])
            else:
                result = await self.auth.async_renew(message["refresh_token"], **proof)
            self.auth.bind_connection(connection, result["access_token"], **context)
            return result
        if kind == "home_alarm/mobile/session_start":
            self.auth.require_connection(connection, profile_id=message["profile_id"])
            record = self.devices.require_for_connection(message["profile_id"], "ha")
            self.sessions += 1
            return {"registration": {"device_id": record["device_id"], "short_id": record["device_id"][-8:]},
                "negotiation": {"schema_version": 1, "outcome": "compatible", "selected_protocol_version": 1,
                    "backend_protocol_versions": [1], "features": {"alarm_snapshot_v1": True, "full_snapshot_events_v1": True},
                    "minimum_app_version": "0.0.0", "minimum_backend_version": "0.0.0"},
                "snapshot": {"schema_version": 1, "profile_id": record["profile_id"],
                    "server_generation": self.devices.server_generation, "alarm_revision": self.sessions,
                    "state": "disarmed", "supported_actions": [], "setup_complete": True,
                    "device_policy": {"profile": "personal", "assigned_user_id": "alice", "can_operate": False,
                        "requires_pin": False, "requires_signed_action": True, "pin_fallback_allowed": False}}}
        if kind == "mobile_app/push_notification_channel":
            return {}
        raise mobile.MobileDeviceError("fixture_command_forbidden")

    async def close(self, app):
        for ws in list(self.sockets):
            await ws.close()


async def app_factory():
    fixture = Fixture()
    await fixture.setup(active_source="--active-source" in sys.argv)
    app = web.Application()
    app.router.add_get("/api/config", fixture.config)
    app.router.add_get("/api/websocket", fixture.websocket)
    app.router.add_get("/fixture/status", fixture.status)
    app.on_cleanup.append(fixture.close)
    return app


if __name__ == "__main__":
    web.run_app(app_factory(), host="127.0.0.1", port=18765, print=None)
