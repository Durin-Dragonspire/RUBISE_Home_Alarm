"""Loopback-only owner-auth fixture. No live HA credentials or alarm entity."""
from __future__ import annotations

import json
import argparse
import sys
from pathlib import Path
sys.path.insert(0, str((Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")))
from aiohttp import web
from tests.test_mobile_owner_commands import OwnerCommandTests


async def main(panel_pin=False):
    if panel_pin:
        from tests.test_mobile_alarm_pin_commands import AlarmPinCommandTests
        test = AlarmPinCommandTests()
    else:
        test = OwnerCommandTests()
    await test.asyncSetUp()
    await (test.setup_panel() if panel_pin else test.prepare())
    executions = test.alarm.executions
    if panel_pin:
        original = test.panel.async_execute_authenticated_action
        async def execute(action, user, method, **kwargs):
            executions.append((action, user["id"], method))
            return await original(action, user, method, **kwargs)
        test.panel.async_execute_authenticated_action = execute

    async def configure(request):
        payload = await request.json()
        executions.clear()
        record = test.devices.data["devices"][test.devices.get_by_profile("profile-1")["device_id"]]
        record["identity_key"] = {"public_key": payload["public_key"], "algorithm": payload["algorithm"]}
        return web.json_response(test.protocol.bootstrap("profile-1", "ha-user-1"))

    async def submit(request):
        message = await request.json()
        try:
            result = await test.service.submit(message)
            return web.json_response({"success": True, "result": result})
        except Exception as error:
            return web.json_response({"success": False, "code": str(error)}, status=400)

    async def status(_):
        return web.json_response({"executions": [row[:3] for row in executions]})

    app = web.Application()
    app.router.add_post("/fixture/configure", configure)
    app.router.add_post("/fixture/submit", submit)
    app.router.add_get("/fixture/status", status)
    runner = web.AppRunner(app)
    await runner.setup()
    await web.TCPSite(runner, "127.0.0.1", 18767).start()
    try:
        await __import__('asyncio').Event().wait()
    finally:
        await runner.cleanup()
        await test.asyncTearDown()


if __name__ == "__main__":
    import asyncio
    parser = argparse.ArgumentParser()
    parser.add_argument("--panel-pin", action="store_true")
    asyncio.run(main(parser.parse_args().panel_pin))
