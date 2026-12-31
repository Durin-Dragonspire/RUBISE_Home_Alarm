"""Absent household members from the RUBISE app: everyone sees their own
absence, only admin access proven with an admin PIN lists or changes anyone's."""

from __future__ import annotations

import importlib.util
import sys
import types
import unittest
from datetime import datetime, timedelta, timezone
from pathlib import Path
from types import SimpleNamespace

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
PACKAGE = "_home_alarm_mobile_absence_under_test"
NOW = datetime(2026, 12, 10, 12, 0, tzinfo=timezone.utc)

_package = types.ModuleType(PACKAGE)
_package.__path__ = [str(ROOT)]
sys.modules[PACKAGE] = _package
_config_lock = types.ModuleType(f"{PACKAGE}.config_lock")
_config_lock.config_lock_methods = lambda storage: []
_config_lock.config_lock_policy_digest = lambda storage: "policy"
sys.modules[_config_lock.__name__] = _config_lock
for _name in ("const", "user_absence", "mobile_admin_access", "mobile_absence"):
    _spec = importlib.util.spec_from_file_location(f"{PACKAGE}.{_name}", ROOT / f"{_name}.py")
    _module = importlib.util.module_from_spec(_spec)
    sys.modules[_spec.name] = _module
    _spec.loader.exec_module(_module)
user_absence = sys.modules[f"{PACKAGE}.user_absence"]
admin_access = sys.modules[f"{PACKAGE}.mobile_admin_access"]
mobile = sys.modules[f"{PACKAGE}.mobile_absence"]


class Storage:
    def __init__(self):
        self.data = {"users": [
            {"id": "admin", "name": "Ana", "role": "admin", "pin_hash": "h"},
            {"id": "maria", "name": "Maria", "role": "user",
             "absence": {"since": "2026-12-09T08:00:00+00:00", "until": "2026-12-12T08:00:00+00:00",
                         "set_by": "admin"}},
            {"id": "joao", "name": "Joao", "role": "user"},
        ]}
        self.failed = 0

    def find_user_by_id(self, user_id):
        return next((user for user in self.data["users"] if user["id"] == user_id), None)

    def find_authorized_admin_by_pin(self, pin):
        return self.find_user_by_id("admin") if pin == "9876" else None

    def get_lockout_state(self):
        return {"locked": False}

    async def record_failed_attempt(self):
        self.failed += 1
        return (False, 0)

    async def record_successful_auth(self, user):
        return None

    def evaluate_user_access_window(self, user):
        return {"allowed": True}


class Auth:
    def require_connection(self, connection, *, profile_id):
        return SimpleNamespace(user_id="maria")

    async def async_reconfirm_credential(self, **kwargs):
        return None

    async def async_charge_step_up(self, *, user_id, ha_user_id):
        return None

    async def async_step_up_succeeded(self, user_id):
        return None

    def admin_credential_version(self, user_id):
        return "v1"

    async def async_find_admin_by_password(self, password, *, prefer_user_id=""):
        return {"id": "admin", "role": "admin", "pin_hash": "h"} if password == "admin password" else None


class Devices:
    def __init__(self, *, usage_profile="personal", assigned_user_id="maria"):
        self.data = {"devices": {"device-1": {
            "device_id": "device-1", "profile_id": "p1", "status": "active",
            "usage_profile": usage_profile, "assigned_user_id": assigned_user_id, "security_epoch": 0,
        }}}

    def require_for_connection(self, profile_id, ha_user_id):
        return self.data["devices"]["device-1"]


class FakeManager:
    """Stands in for user_absence.AbsenceManager."""

    def __init__(self, storage):
        self.storage = storage
        self.calls = []
        self.sources = []
        self.error = None

    def _user(self, user_id):
        user = self.storage.find_user_by_id(user_id)
        if user is None:
            raise user_absence.AbsenceError("user_not_found")
        return user

    async def async_start(self, user_id, until, *, set_by=None, source=None):
        self.sources.append(source)
        self.calls.append(("start", user_id, until, set_by))
        if self.error:
            raise user_absence.AbsenceError(self.error)
        record = {"since": NOW.isoformat(), "until": until, "set_by": set_by}
        self._user(user_id)["absence"] = record
        return record

    async def async_end(self, user_id, *, reason="ended", ended_by=None, source=None):
        self.sources.append(source)
        self.calls.append(("end", user_id))
        return self._user(user_id).pop("absence", None) is not None


class Protocol:
    def __init__(self, devices=None):
        self.storage = Storage()
        self.devices = devices or Devices()
        bus = SimpleNamespace(events=[])
        bus.async_fire = lambda *args: bus.events.append(args)
        self.manager = FakeManager(self.storage)
        self.hass = SimpleNamespace(
            data={"home_alarm": {"profile_auth": Auth(), "absence_manager": self.manager}}, bus=bus,
        )


class MobileAbsenceTests(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        self.protocol = Protocol()
        self.service = mobile.MobileAbsenceService(self.protocol, clock=lambda: NOW)
        self.connection = SimpleNamespace(subscriptions={})

    async def elevate(self, method="admin_pin", credential="9876"):
        access = admin_access.admin_access_for(self.protocol)
        record = self.protocol.devices.data["devices"]["device-1"]
        return await access.elevate("p1", "ha", self.connection, record, method=method, credential=credential)

    def status(self):
        return self.service.status("p1", "ha", self.connection)

    async def test_without_admin_access_only_the_own_absence_is_shown(self):
        result = self.status()
        self.assertEqual(result["own"], {
            "absent": True, "since": "2026-12-09T08:00:00+00:00", "until": "2026-12-12T08:00:00+00:00",
            "on_hold": False,
        })
        self.assertIs(result["admin"], False)
        self.assertNotIn("users", result)
        self.assertNotIn("security_alerts_uncovered", result)

    async def test_an_ended_absence_is_not_shown_as_absent(self):
        self.protocol.storage.data["users"][1]["absence"]["until"] = (NOW - timedelta(minutes=1)).isoformat()
        self.assertEqual(self.status()["own"], {"absent": False, "since": None, "until": None, "on_hold": False})

    async def test_shared_phones_have_no_own_absence(self):
        self.protocol.devices = Devices(usage_profile="shared_alarm_interface", assigned_user_id=None)
        self.assertIsNone(self.status()["own"])

    async def test_admin_pin_access_lists_everyone(self):
        await self.elevate()
        result = self.status()
        self.assertIs(result["admin"], True)
        self.assertEqual([(row["user_id"], row["absent"]) for row in result["users"]],
                         [("admin", False), ("maria", True), ("joao", False)])
        self.assertEqual(result["users"][1]["until"], "2026-12-12T08:00:00+00:00")
        self.assertIs(result["security_alerts_uncovered"], False)

    async def test_every_admin_absent_is_flagged(self):
        await self.elevate()
        result = await self.service.set("p1", "ha", self.connection, user_id="admin", until=None)
        self.assertIs(result["security_alerts_uncovered"], True)

    async def test_set_is_refused_without_admin_access(self):
        with self.assertRaises(mobile.MobileAbsenceError) as caught:
            await self.service.set("p1", "ha", self.connection, user_id="joao", until=None)
        self.assertEqual(caught.exception.code, "absence_admin_pin_required")
        self.assertEqual(self.protocol.manager.calls, [])

    async def test_an_administrators_app_password_is_enough(self):
        await self.elevate(credential="admin password")
        self.assertIs(self.status()["admin"], True)
        self.assertIs(self.status()["admin_password_accepted"], True)
        await self.service.set("p1", "ha", self.connection, user_id="joao", end=True)
        self.assertEqual(self.protocol.manager.calls[-1], ("end", "joao"))
        # Released apps send the signed-in administrator's own one like this.
        access = admin_access.admin_access_for(self.protocol)
        access._grants[("p1", "device-1")]["method"] = "own_credential"
        self.assertIs(self.status()["admin"], True)

    async def test_the_shared_config_lock_password_is_not_enough(self):
        access = admin_access.admin_access_for(self.protocol)
        record = self.protocol.devices.data["devices"]["device-1"]
        await self.elevate()
        access._grants[("p1", record["device_id"])]["method"] = "config_lock_password"
        self.assertIs(self.status()["admin"], False)
        with self.assertRaises(mobile.MobileAbsenceError) as caught:
            await self.service.set("p1", "ha", self.connection, user_id="joao", end=True)
        self.assertEqual(caught.exception.code, "absence_admin_pin_required")

    async def test_another_socket_has_no_admin_access(self):
        await self.elevate()
        other = SimpleNamespace(subscriptions={})
        self.assertIs(self.service.status("p1", "ha", other)["admin"], False)
        with self.assertRaises(mobile.MobileAbsenceError):
            await self.service.set("p1", "ha", other, user_id="joao", end=True)

    async def test_start_and_end_with_admin_access_call_the_manager(self):
        await self.elevate()
        until = "2026-12-17T12:00:00+00:00"
        result = await self.service.set("p1", "ha", self.connection, user_id="joao", until=until)
        self.assertEqual(self.protocol.manager.calls[-1], ("start", "joao", until, "admin"))
        self.assertEqual(next(row for row in result["users"] if row["user_id"] == "joao")["until"], until)

        result = await self.service.set("p1", "ha", self.connection, user_id="maria", end=True)
        self.assertEqual(self.protocol.manager.calls[-1], ("end", "maria"))
        self.assertEqual(result["own"], {"absent": False, "since": None, "until": None, "on_hold": False})

    async def test_until_turned_off_starts_without_an_end(self):
        await self.elevate()
        await self.service.set("p1", "ha", self.connection, user_id="joao", until=None)
        self.assertEqual(self.protocol.manager.calls[-1], ("start", "joao", None, "admin"))

    async def test_manager_errors_are_mapped(self):
        await self.elevate()
        for raised, code in (
            ("absence_until_past", "absence_until_past"),
            ("absence_until_invalid", "absence_until_invalid"),
            ("something_new", "absence_request_failed"),
        ):
            self.protocol.manager.error = raised
            with self.assertRaises(mobile.MobileAbsenceError) as caught:
                await self.service.set("p1", "ha", self.connection, user_id="joao", until="2026-12-01T00:00:00Z")
            self.assertEqual(caught.exception.code, code)
        self.protocol.manager.error = None
        with self.assertRaises(mobile.MobileAbsenceError) as caught:
            await self.service.set("p1", "ha", self.connection, user_id="nobody", end=True)
        self.assertEqual(caught.exception.code, "absence_user_not_found")

    async def test_malformed_requests_are_refused_before_anything_changes(self):
        await self.elevate()
        for kwargs in (
            {"user_id": ""},
            {"user_id": "joao", "end": False},
            {"user_id": "joao", "end": True, "until": "2026-12-17T12:00:00Z"},
        ):
            with self.assertRaises(mobile.MobileAbsenceError) as caught:
                await self.service.set("p1", "ha", self.connection, **kwargs)
            self.assertEqual(caught.exception.code, "invalid_absence_request")
        with self.assertRaises(mobile.MobileAbsenceError) as caught:
            await self.service.set("p1", "ha", self.connection, user_id="joao", until="x" * 65)
        self.assertEqual(caught.exception.code, "absence_until_invalid")
        self.assertEqual(self.protocol.manager.calls, [])

    async def test_missing_manager_is_reported(self):
        await self.elevate()
        del self.protocol.hass.data["home_alarm"]["absence_manager"]
        with self.assertRaises(mobile.MobileAbsenceError) as caught:
            await self.service.set("p1", "ha", self.connection, user_id="joao", end=True)
        self.assertEqual(caught.exception.code, "absence_unavailable")

    async def test_inactive_phones_are_refused(self):
        self.protocol.devices.data["devices"]["device-1"]["status"] = "pending"
        with self.assertRaises(mobile.MobileAbsenceError) as caught:
            self.status()
        self.assertEqual(caught.exception.code, "absence_approval_required")

    def test_both_commands_are_registered(self):
        source = (ROOT / "mobile_api.py").read_text(encoding="utf-8")
        for name, command in (
            ("websocket_absence_status", "home_alarm/mobile/absence/status"),
            ("websocket_absence_set", "home_alarm/mobile/absence/set"),
        ):
            self.assertIn(f'"{command}"', source)
            self.assertIn(f"        {name},\n", source.replace("\r\n", "\n"))


if __name__ == "__main__":
    unittest.main()
