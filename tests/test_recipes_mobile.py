"""Recipes from the RUBISE app: view for everyone, change only with admin access,
same validation, revisions, audit and reload as the config panel."""

from __future__ import annotations

import asyncio
import copy
import importlib.util
import sys
import types
import unittest
from datetime import timedelta
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import AsyncMock

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
_SPEC = importlib.util.spec_from_file_location(
    "_recipe_features_for_mobile", Path(__file__).with_name("test_recipe_features.py")
)
_FEATURES = importlib.util.module_from_spec(_SPEC)
assert _SPEC.loader is not None
_SPEC.loader.exec_module(_FEATURES)
recipe_engine = _FEATURES.recipe_engine
PACKAGE = _FEATURES.PACKAGE
TODAY = _FEATURES.TODAY
LIGHT = _FEATURES.LIGHT

# Smart Arm is covered by its own tests; here only the calls are checked.
smart_arm = sys.modules[f"{PACKAGE}.smart_arm_triggers"]
smart_arm.SMART_ARM_ACTIONS = ("arm_home", "arm_away", "disarm")
smart_arm.SMART_ARM_PIN_POLICIES = ("use_alarm_settings",)
smart_arm.SMART_ARM_TRIGGER_TYPES = ("becomes_active",)
smart_arm.inspect_smart_arm_rule = lambda rule: rule
smart_arm.normalize_smart_arm_config = lambda raw: raw or {"enabled": True, "rules": []}
smart_arm.smart_arm_templates = lambda: []
SMART_ARM_CALLS = []


def _smart_arm_mutation(existing, data):
    SMART_ARM_CALLS.append(copy.deepcopy(data))
    rules = [rule for rule in (existing or {}).get("rules", []) if rule["id"] != data["id"]]
    if data["action"] != "delete":
        rules.append({**(data.get("record") or {}), "id": data["id"], "revision": 1})
    return {**(existing or {}), "rules": rules}, {"record": rules[-1] if rules else None}


smart_arm.apply_smart_arm_rule_mutation = _smart_arm_mutation


class _Authority:
    def __init__(self, devices, *, operation):
        self.operation = operation

    def issue(self, **kwargs):
        return {"challenge_id": "challenge", "operation": self.operation}

    def verify(self, *, authorization, **kwargs):
        return None if authorization.get("signature") == "valid" else "registration_recovery_challenge_mismatch"


def _stub(name, **attrs):
    module = types.ModuleType(f"{PACKAGE}.{name}")
    for key, value in attrs.items():
        setattr(module, key, value)
    sys.modules[module.__name__] = module


_stub("mobile_secure_actions", MobileRegistrationRecoveryAuthority=_Authority)
_stub("mobile_device_manager", role_controls_paused=lambda record: False)
_stub("notification_device_lifecycle", excluded_notification_target_references=lambda data: [])
_stub("config_lock", config_lock_methods=lambda storage: [], config_lock_policy_digest=lambda storage: "policy")
for name in ("const", "storage_transaction", "config_audit", "mobile_admin_access", "recipes_mobile"):
    spec = importlib.util.spec_from_file_location(f"{PACKAGE}.{name}", ROOT / f"{name}.py")
    module = importlib.util.module_from_spec(spec)
    sys.modules[spec.name] = module
    spec.loader.exec_module(module)
mobile = sys.modules[f"{PACKAGE}.recipes_mobile"]
VALID = {"challenge_id": "challenge", "signature": "valid"}


class Storage(_FEATURES.Storage):
    def __init__(self, recipes=None):
        super().__init__(recipes)
        self.data["users"] = [{"id": "admin", "role": "admin", "pin_hash": "h"}, {"id": "maria", "role": "user"}]
        self._config_transaction_lock = asyncio.Lock()
        self.audits = []
        self.failed = 0
        self.fail_save = False

    async def save(self, **kwargs):
        if self.fail_save:
            raise OSError("disk unavailable")
        self.saves.append(kwargs)

    def append_config_audit(self, **kwargs):
        self.audits.append(kwargs)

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

    async def async_charge_step_up(self, *, user_id, ha_user_id):
        return None

    async def async_step_up_succeeded(self, user_id):
        return None

    def admin_credential_version(self, user_id):
        return "v1"

    async def async_find_admin_by_password(self, password, *, prefer_user_id=""):
        return {"id": "admin", "role": "admin", "pin_hash": "h"} if password == "admin password" else None


class Devices:
    server_generation = "gen"

    def __init__(self):
        self.data = {"devices": {"device-1": {"device_id": "device-1", "profile_id": "p1", "status": "active",
                                              "usage_profile": "personal", "security_epoch": 0}}}

    def require_for_connection(self, profile_id, ha_user_id):
        return self.data["devices"]["device-1"]


class Protocol:
    def __init__(self, recipes=None):
        self.storage = Storage(recipes)
        self.devices = Devices()
        bus = SimpleNamespace(events=[])
        bus.async_fire = lambda *args: bus.events.append(args)
        self.hass = SimpleNamespace(
            data={"home_alarm": {"profile_auth": Auth()}}, bus=bus,
            config=SimpleNamespace(time_zone="UTC"), states=None,
        )
        self.engine = recipe_engine.RecipeEngine(self.hass, self.storage, _FEATURES.Alarm())
        self.engine._active = True
        self.hass.data["home_alarm"]["recipe_engine"] = self.engine


def action_schedule(**extra):
    return {"id": "lights", "name": "Lights", "enabled": True, "days": ["mon"], "start_time": "20:00",
            "start_actions": [LIGHT], "end_actions": [], **extra}


class RecipesMobileTests(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        SMART_ARM_CALLS.clear()
        self.protocol = Protocol({"action_schedules": [action_schedule()]})
        self.service = mobile.RecipesMobileService(self.protocol)
        self.connection = SimpleNamespace(subscriptions={})

    async def elevate(self):
        return await self.service.elevate("p1", "ha", self.connection, method="admin_pin", credential="9876")

    async def run_request(self, **request):
        request = {"request_id": "request-0001", "collection": "action_schedules", "id": "lights", **request}
        return await self.service.execute("p1", "ha", request, VALID, self.connection)

    async def test_everyone_can_view_but_nothing_is_editable_without_admin_access(self):
        overview = self.service.overview("p1", "ha", self.connection)
        self.assertEqual([item["id"] for item in overview["action_schedules"]], ["lights"])
        self.assertFalse(overview["editable"])
        self.assertEqual(overview["elevation_methods"], ["admin_pin"])
        self.assertEqual(overview["catalog"]["action_targets"][0]["entity_id"], "light.hall")
        self.assertIn("triggered", overview["catalog"]["reaction_trigger_states"])
        with self.assertRaisesRegex(mobile.RecipesMobileError, "recipes_admin_required"):
            await self.run_request(operation="set_enabled", expected_revision=1, enabled=False)

    async def test_admin_access_allows_the_same_changes_as_the_panel(self):
        await self.elevate()
        self.assertTrue(self.service.overview("p1", "ha", self.connection)["editable"])
        result = await self.run_request(operation="upsert", expected_revision=1,
                                        record=action_schedule(name="Evening lights"))
        self.assertEqual(result["result"]["record"]["revision"], 2)
        stored = self.protocol.storage.data["sensor_manager"]["recipes"]["action_schedules"][0]
        self.assertEqual(stored["name"], "Evening lights")
        audit = self.protocol.storage.audits[-1]
        self.assertEqual((audit["actor"]["elevated_by"], audit["actor"]["elevation_method"]), ("admin", "admin_pin"))
        self.assertEqual(self.protocol.storage.saves[-1]["change_source"], "mobile_recipes")
        self.assertTrue(self.protocol.storage.saves[-1]["emit_config_changed"])

    async def test_a_reaction_keeps_its_sensor_alert_rules_and_the_catalog_lists_them(self):
        self.protocol.storage.data["notifications"] = {"sensor_alerts": {"enabled": True, "rules": [
            {"id": "door", "name": "Front door", "targets": {"devices": ["secret-device"]}}]}}
        catalog = self.service.overview("p1", "ha", self.connection)["catalog"]
        self.assertEqual(catalog["sensor_alert_rules"], [{"id": "door", "name": "Front door"}])
        await self.elevate()
        reaction = {"id": "porch", "label": "Porch", "enabled": True, "sensor_alert_rule_ids": ["door"],
                    "actions": [LIGHT]}
        result = await self.run_request(collection="alarm_reactions", id="porch", operation="upsert", record=reaction)
        self.assertEqual(result["result"]["record"]["sensor_alert_rule_ids"], ["door"])
        overview = self.service.overview("p1", "ha", self.connection)
        self.assertEqual(overview["alarm_reactions"][0]["sensor_alert_rule_ids"], ["door"])
        self.assertEqual(overview["alarm_reactions"][0]["validation_errors"], [])

    async def test_changing_an_existing_recipe_must_name_its_revision(self):
        await self.elevate()
        with self.assertRaisesRegex(mobile.RecipesMobileError, "expected_revision_required"):
            await self.run_request(operation="upsert", record=action_schedule(name="Blind overwrite"))
        created = await self.run_request(id="new-one", operation="upsert", record=action_schedule(id="new-one"))
        self.assertEqual(created["result"]["record"]["revision"], 1)

    async def test_a_stale_revision_is_refused(self):
        await self.elevate()
        with self.assertRaisesRegex(mobile.RecipesMobileError, "stale_recipe_revision"):
            await self.run_request(operation="set_enabled", expected_revision=7, enabled=False)

    async def test_signature_and_shape_are_checked(self):
        await self.elevate()
        request = {"operation": "set_enabled", "request_id": "request-0001", "collection": "action_schedules",
                   "id": "lights", "expected_revision": 1, "enabled": False}
        with self.assertRaisesRegex(mobile.RecipesMobileError, "challenge_mismatch"):
            await self.service.execute("p1", "ha", request, {"signature": "forged"}, self.connection)
        for bad in ({**request, "pin": "1234"}, {**request, "collection": "phone_departure"},
                    {**request, "operation": "approve"}, {k: v for k, v in request.items() if k != "expected_revision"}):
            with self.assertRaises(mobile.RecipesMobileError):
                await self.service.execute("p1", "ha", bad, VALID, self.connection)
        with self.assertRaisesRegex(mobile.RecipesMobileError, "recipe_request_too_large"):
            await self.run_request(operation="upsert", record=action_schedule(name="x" * 70000))

    async def test_a_failed_save_leaves_everything_as_it_was(self):
        await self.elevate()
        before = copy.deepcopy(self.protocol.storage.data["sensor_manager"]["recipes"])
        self.protocol.storage.fail_save = True
        with self.assertRaises(OSError):
            await self.run_request(operation="set_enabled", expected_revision=1, enabled=False)
        self.assertEqual(self.protocol.storage.data["sensor_manager"]["recipes"], before)

    async def test_skip_next_and_once_dates_use_the_running_scheduler(self):
        await self.elevate()
        result = await self.run_request(operation="skip_next", expected_revision=1)
        self.assertIn("date", result["result"]["record"]["skip_next"])
        past = (TODAY - timedelta(days=2)).isoformat()
        with self.assertRaisesRegex(mobile.RecipesMobileError, "once_date_in_past"):
            await self.run_request(operation="upsert", expected_revision=2,
                                   record=action_schedule(recurrence={"type": "once", "date": past}))

    async def test_approval_needs_an_admin_pin_like_the_panel(self):
        raw = {"id": "night", "name": "Night", "enabled": False, "action": "arm_night", "days": ["mon"],
               "time": "22:00", "cooldown_seconds": 60, "success_actions": []}
        self.protocol.storage.data["sensor_manager"]["recipes"]["alarm_schedules"] = [raw]
        with self.assertRaisesRegex(mobile.RecipesMobileError, "recipes_admin_required"):
            await self.service.approve("p1", "ha", self.connection, schedule_id="night", expected_revision=1, pin="9876")
        await self.elevate()
        with self.assertRaisesRegex(mobile.RecipesMobileError, "invalid_credential"):
            await self.service.approve("p1", "ha", self.connection, schedule_id="night", expected_revision=1, pin="1111")
        self.assertEqual(self.protocol.storage.failed, 1)
        result = await self.service.approve("p1", "ha", self.connection, schedule_id="night",
                                            expected_revision=1, pin="9876")
        authorization = result["result"]["record"]["authorization"]
        self.assertEqual((authorization["status"], authorization["approved_by"]), ("approved", "admin"))

    async def test_approval_takes_an_administrators_app_password(self):
        raw = {"id": "night", "name": "Night", "enabled": False, "action": "arm_night", "days": ["mon"],
               "time": "22:00", "cooldown_seconds": 60, "success_actions": []}
        self.protocol.storage.data["sensor_manager"]["recipes"]["alarm_schedules"] = [raw]
        await self.service.elevate("p1", "ha", self.connection, method="admin_pin", credential="admin password")
        with self.assertRaisesRegex(mobile.RecipesMobileError, "invalid_credential"):
            await self.service.approve("p1", "ha", self.connection, schedule_id="night", expected_revision=1,
                                       pin="wrong password")
        self.assertEqual(self.protocol.storage.failed, 0)
        result = await self.service.approve("p1", "ha", self.connection, schedule_id="night",
                                            expected_revision=1, pin="admin password")
        self.assertEqual(result["result"]["record"]["authorization"]["approved_by"], "admin")

    async def test_tests_preview_first_and_run_only_stored_recipes_when_confirmed(self):
        await self.elevate()
        self.protocol.engine.execute_actions = AsyncMock(return_value={"ok": True})
        preview = await self.service.test("p1", "ha", self.connection, collection="action_schedules", record_id="lights")
        self.assertFalse(preview["result"]["live"])
        self.protocol.engine.execute_actions.assert_not_awaited()
        live = await self.service.test("p1", "ha", self.connection, collection="action_schedules",
                                       record_id="lights", confirm_live=True)
        self.assertTrue(live["result"]["live"])
        self.protocol.engine.execute_actions.assert_awaited_once()
        with self.assertRaisesRegex(mobile.RecipesMobileError, "recipe_not_found"):
            await self.service.test("p1", "ha", self.connection, collection="action_schedules", record_id="nope")

    async def test_smart_arm_rules_go_through_the_shared_rule_mutation(self):
        await self.elevate()
        manager = SimpleNamespace(async_reload=AsyncMock(), payload=lambda: {"rules": []})
        self.protocol.hass.data["home_alarm"]["smart_arm_triggers"] = manager
        await self.run_request(collection="smart_arm_rules", id="front", operation="upsert",
                               record={"name": "Front door"})
        self.assertEqual(SMART_ARM_CALLS[0]["action"], "upsert")
        manager.async_reload.assert_awaited_once_with(preserve_location_episodes=True)
        with self.assertRaisesRegex(mobile.RecipesMobileError, "invalid_recipe_mutation"):
            await self.run_request(collection="smart_arm_rules", id="front", operation="skip_next", expected_revision=1)

    async def test_one_unlock_covers_phone_departure_and_recipes(self):
        await self.elevate()
        access = sys.modules[f"{PACKAGE}.mobile_admin_access"].admin_access_for(self.protocol)
        self.assertIs(access, self.service.access)
        self.assertIsNotNone(access.grant("p1", "device-1", self.connection))

    async def test_a_panel_may_hold_admin_access_but_never_edit_recipes(self):
        device = self.protocol.devices.data["devices"]["device-1"]
        device["usage_profile"] = "shared_alarm_interface"
        self.protocol.hass.data["home_alarm"]["profile_auth"].require_connection = (
            lambda connection, *, profile_id: SimpleNamespace(
                user_id="", scope="shared_terminal", device_id="device-1"))
        self.assertEqual(self.service.elevation_status("p1", "ha", self.connection)["elevation_methods"],
                         ["admin_pin"])
        self.assertTrue((await self.elevate())["active"])
        self.assertTrue(self.service.elevation_status("p1", "ha", self.connection)["elevation"]["active"])
        # The panel's grant is invisible to Recipes, Phone Departure, absences and history.
        self.assertIsNone(self.service.access.grant("p1", "device-1", self.connection))
        with self.assertRaisesRegex(mobile.RecipesMobileError, "recipes_role_unavailable"):
            await self.run_request(operation="upsert", expected_revision=1,
                                   record=action_schedule(name="Evening lights"))
        self.assertEqual(self.service.end_elevation("p1", "ha"), {"active": False})
        device["usage_profile"] = "notification_only"
        with self.assertRaisesRegex(mobile.RecipesMobileError, "recipes_role_unavailable"):
            self.service.elevation_status("p1", "ha", self.connection)


if __name__ == "__main__":
    unittest.main()
