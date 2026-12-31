from __future__ import annotations

import asyncio
import copy
import importlib.util
import sys
import types
import json
import unittest
from pathlib import Path
from types import SimpleNamespace

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
_SPEC = importlib.util.spec_from_file_location(
    "_smart_arm_trigger_tests_for_mobile", Path(__file__).with_name("test_smart_arm_triggers.py")
)
_TESTS = importlib.util.module_from_spec(_SPEC)
assert _SPEC.loader is not None
_SPEC.loader.exec_module(_TESTS)
smart_arm = _TESTS.smart_arm
PACKAGE = smart_arm.__name__.rsplit(".", 1)[0]


class _Authority:
    def __init__(self, devices, *, operation):
        self.operation = operation

    def issue(self, **kwargs):
        return {"challenge_id": "challenge", "operation": self.operation}

    def verify(self, *, authorization, **kwargs):
        return None if authorization.get("signature") == "valid" else "registration_recovery_challenge_mismatch"


secure_actions = types.ModuleType(f"{PACKAGE}.mobile_secure_actions")
secure_actions.MobileRegistrationRecoveryAuthority = _Authority
sys.modules[secure_actions.__name__] = secure_actions
device_manager = types.ModuleType(f"{PACKAGE}.mobile_device_manager")
device_manager.role_controls_paused = lambda record: bool(record.get("paused"))
sys.modules[device_manager.__name__] = device_manager


class _ConfigLock:
    """Stands in for config_lock: which secrets the lock takes, and its checks."""

    def __init__(self):
        self.methods = []
        self.policy = "policy-1"
        self.checked = []
        self.locked_out = False

    async def authorize(self, storage, secret, requested_method, action_id, *, find_admin_by_password=None):
        self.checked.append((requested_method, action_id))
        if self.locked_out:
            return {"ok": False, "error": "config_lock_locked_out", "retry_after": 60}
        if requested_method == "password" and secret == "lock-password":
            return {"ok": True, "admin_user": None, "method": "password"}
        if requested_method == "admin_pin" and secret == "9876":
            return {"ok": True, "admin_user": storage.find_user_by_id("admin"), "method": "admin_pin"}
        return {"ok": False, "error": "config_lock_invalid_secret", "retry_after": 0}


LOCK = _ConfigLock()
config_lock = types.ModuleType(f"{PACKAGE}.config_lock")
config_lock.config_lock_methods = lambda storage: list(LOCK.methods)
config_lock.config_lock_policy_digest = lambda storage: LOCK.policy
config_lock.async_authorize_config_lock_secret = LOCK.authorize
sys.modules[config_lock.__name__] = config_lock
for name in ("storage_transaction", "mobile_admin_access", "phone_departure_mobile"):
    spec = importlib.util.spec_from_file_location(f"{PACKAGE}.{name}", ROOT / f"{name}.py")
    module = importlib.util.module_from_spec(spec)
    sys.modules[spec.name] = module
    spec.loader.exec_module(module)
mobile = sys.modules[f"{PACKAGE}.phone_departure_mobile"]
DOMAIN = "home_alarm"
VALID = {"challenge_id": "challenge", "signature": "valid"}


class Storage:
    def __init__(self):
        self.data = {
            "sensor_manager": {"recipes": {"smart_arm_triggers": {"enabled": True, "rules": [], "location_aware_arming": {
                "enabled": True,
                "profiles": [
                    {"id": "panel_rule", "name": "Joao", "enabled": False, "entities": ["person.joao"],
                     "primary_entity": "person.joao", "revision": 2},
                    {"id": "other_phone", "name": "Ana", "enabled": False, "entities": ["device_tracker.ana"],
                     "primary_entity": "device_tracker.ana", "owner_device_id": "device-2", "revision": 1},
                ],
            }}}},
            "users": [{"id": "admin", "role": "admin", "pin_hash": "h-9876"},
                      {"id": "maria", "role": "user", "pin_hash": "h-1234"}],
        }
        self._config_transaction_lock = asyncio.Lock()
        self.fail = False
        self.saves = []
        self.failed_attempts = 0
        self.audits = []
        self.keypad_locked = False

    async def save(self, **kwargs):
        if self.fail:
            raise OSError("disk unavailable")
        self.saves.append(kwargs)

    def append_config_audit(self, **kwargs):
        self.audits.append(kwargs)

    def find_user_by_id(self, user_id):
        return next((user for user in self.data["users"] if user["id"] == user_id), None)

    def find_authorized_admin_by_pin(self, pin):
        admin = self.find_user_by_id("admin")
        if pin != "9876" or admin.get("role") != "admin" or not self.evaluate_user_access_window(admin)["allowed"]:
            return None
        return admin

    def get_lockout_state(self):
        return {"locked": self.keypad_locked}

    async def record_failed_attempt(self):
        self.failed_attempts += 1
        return (False, 0)

    def evaluate_user_access_window(self, user):
        return {"allowed": user.get("enabled", True)}

    async def record_successful_auth(self, user):
        return None


class Manager:
    def __init__(self, storage):
        self.storage = storage
        self.reloaded = []
        self.wifi = []

    def location_payload(self):
        profiles = self.storage.data["sensor_manager"]["recipes"]["smart_arm_triggers"]["location_aware_arming"]["profiles"]
        return {"enabled": True, "profiles": copy.deepcopy(profiles), "household_guard": {"enabled": True},
                "household": {"members": []}, "presence_entities": [{"entity_id": "person.joao"}]}

    async def async_reload_after_profile_change(self, changed):
        self.reloaded.append(set(changed))

    async def async_handle_wifi_evidence(self, profile_id, evidence, *, authorization_check=None):
        if authorization_check is not None:
            assert authorization_check()
        self.wifi.append((profile_id, evidence))
        return {"ok": True, "reason": "pending", "pending": True}

    def _reschedule_location_reliability_checks(self):
        return None

    def _presence_identity(self, entity_id, persons=None):
        return frozenset({entity_id})


class ProfileAuth:
    def __init__(self, user_id="maria"):
        self.user_id = user_id
        self.reconfirmed = []
        self.charged = []
        self.cleared = []

    def require_connection(self, connection, *, profile_id):
        return SimpleNamespace(user_id=self.user_id)

    async def async_charge_step_up(self, *, user_id, ha_user_id):
        self.charged.append(user_id)

    async def async_step_up_succeeded(self, user_id):
        self.cleared.append(user_id)

    account_version = "v1"
    password_admin = None

    def admin_credential_version(self, user_id):
        return self.account_version

    async def async_find_admin_by_password(self, password, *, prefer_user_id=""):
        self.preferred = prefer_user_id
        return self.password_admin if password == "admin password" else None

    async def async_reconfirm_credential(self, *, user_id, ha_user_id, credential):
        if credential != "own-secret":
            raise mobile.PhoneDepartureError("profile_authentication_failed")
        self.reconfirmed.append(user_id)
        return "password"


class Devices:
    server_generation = "gen"

    def __init__(self):
        self.data = {"devices": {
            "device-1": {"device_id": "device-1", "profile_id": "p1", "status": "active",
                         "usage_profile": "personal", "device_name": "Maria's Pixel"},
            "device-2": {"device_id": "device-2", "profile_id": "p2", "status": "active",
                         "usage_profile": "personal", "device_name": "Ana's phone"},
        }}

    def require_for_connection(self, profile_id, ha_user_id):
        return next(item for item in self.data["devices"].values() if item["profile_id"] == profile_id)


class Protocol:
    def __init__(self):
        self.storage = Storage()
        self.devices = Devices()
        self.manager = Manager(self.storage)
        self.auth = ProfileAuth()
        # Home Assistant's Home zone; a test removes it to check the refusal.
        self.zones = {"zone.home": SimpleNamespace(
            state="1", attributes={"latitude": 38.7, "longitude": -9.1, "radius": 100})}
        self.hass = SimpleNamespace(
            data={DOMAIN: {"smart_arm_triggers": self.manager, "profile_auth": self.auth}},
            bus=SimpleNamespace(events=[], async_fire=lambda *args: self.hass.bus.events.append(args)),
            states=SimpleNamespace(get=self.zones.get),
        )

    def _dedicated_mobile_tracker(self, record, domain_data):
        return {"device-1": "device_tracker.maria_pixel", "device-2": "device_tracker.ana"}[record["device_id"]]

    def _mobile_notification_target(self, record):
        return f"rubise_{record['device_id']}"


def _rule(**extra):
    return {"name": "Maria leaves", "enabled": True, "safety_acknowledged": True,
            "target_action": "arm_away", "grace_minutes": 5, **extra}


class PhoneDepartureMobileTests(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        LOCK.__init__()
        self.protocol = Protocol()
        self.clock = [1000.0]
        self.service = mobile.PhoneDepartureService(self.protocol, clock=lambda: self.clock[0])
        self.connection = SimpleNamespace(subscriptions={})

    def profiles(self):
        return self.protocol.storage.data["sensor_manager"]["recipes"]["smart_arm_triggers"]["location_aware_arming"]["profiles"]

    async def run_request(self, request, connection=None, authorization=VALID):
        return await self.service.execute("p1", "ha-user", request, authorization, connection or self.connection)

    async def create(self, **extra):
        return await self.run_request({"operation": "create", "request_id": "create-0001", "rule": _rule(**extra)})

    async def test_own_rule_is_forced_to_watch_only_this_phone(self):
        result = (await self.create())["result"]["rule"]
        self.assertEqual(result["owner_device_id"], "device-1")
        self.assertEqual(result["entities"], ["device_tracker.maria_pixel"])
        self.assertEqual(result["primary_entity"], "device_tracker.maria_pixel")
        self.assertEqual(result["notification_target"]["devices"], ["rubise_device-1"])
        self.assertEqual(result["revision"], 1)
        self.assertEqual(self.protocol.manager.reloaded, [{result["id"]}])

    async def test_create_retry_returns_one_rule_without_repeating_save_audit_or_reload(self):
        first = await self.create()
        saves = len(self.protocol.storage.saves)
        audits = len(self.protocol.storage.audits)
        second = await self.create()
        self.assertEqual(first, second)
        self.assertEqual(saves, len(self.protocol.storage.saves))
        self.assertEqual(audits, len(self.protocol.storage.audits))
        self.assertEqual(1, len(self.protocol.manager.reloaded))
        self.assertEqual(1, sum(row.get('owner_device_id') == 'device-1' for row in self.profiles()))

    async def test_create_id_cannot_be_reused_for_different_content(self):
        first = await self.create()
        with self.assertRaisesRegex(mobile.PhoneDepartureError, 'request_conflict'):
            await self.create(name='Different rule')
        self.assertIn(first['result']['rule'], self.profiles())

    async def test_capacity_never_evicts_unexpired_create_receipts(self):
        await self.create()
        before = copy.deepcopy(self.protocol.storage.data)
        limit = mobile.MAX_MUTATION_RECEIPTS
        mobile.MAX_MUTATION_RECEIPTS = 1
        try:
            with self.assertRaisesRegex(mobile.PhoneDepartureError, 'receipt_capacity'):
                await self.run_request({'operation': 'create', 'request_id': 'second-request',
                    'rule': {'name': 'Second', 'enabled': False}})
            self.assertEqual(before, self.protocol.storage.data)
            await self.create()
        finally:
            mobile.MAX_MUTATION_RECEIPTS = limit

    async def test_duplicate_create_survives_service_restart(self):
        first = await self.create()
        self.service = mobile.PhoneDepartureService(self.protocol)
        self.assertEqual(first, await self.create())
        self.assertEqual(1, sum(row.get('owner_device_id') == 'device-1' for row in self.profiles()))

    async def test_global_changes_reconcile_every_affected_rule(self):
        await self.service.elevate('p1', 'ha-user', self.connection, method='admin_pin', credential='9876')
        ids = {row['id'] for row in self.profiles()}
        await self.run_request({'operation': 'feature', 'request_id': 'global-change', 'enabled': False})
        self.assertEqual(ids, self.protocol.manager.reloaded[-1])
        await self.run_request({'operation': 'household_guard', 'request_id': 'guard-change', 'household_guard': {'enabled': True}})
        self.assertEqual(ids, self.protocol.manager.reloaded[-1])

    async def test_create_disk_failure_restores_receipt_audit_and_existing_rows(self):
        before = copy.deepcopy(self.protocol.storage.data)
        profiles = self.profiles()
        row = profiles[0]
        self.protocol.storage.fail = True
        with self.assertRaises(OSError):
            await self.create()
        self.assertEqual(before, self.protocol.storage.data)
        self.assertIs(profiles, self.profiles())
        self.assertIs(row, self.profiles()[0])

    async def test_committed_create_with_failed_runtime_reconciles_without_another_rule(self):
        original = self.protocol.manager.async_reload_after_profile_change
        async def failed(_): raise RuntimeError('runtime unavailable')
        self.protocol.manager.async_reload_after_profile_change = failed
        with self.assertRaises(RuntimeError):
            await self.create()
        receipts = self.protocol.storage.data['mobile_app']['phone_departure_receipts']
        self.assertTrue(next(iter(receipts.values()))['runtime_pending'])
        self.protocol.manager.async_reload_after_profile_change = original
        await self.create()
        self.assertFalse(next(iter(receipts.values()))['runtime_pending'])
        self.assertEqual(1, sum(row.get('owner_device_id') == 'device-1' for row in self.profiles()))

    async def test_create_cancellation_drains_commit_and_retry_is_idempotent(self):
        original = self.protocol.storage.save
        entered, release = asyncio.Event(), asyncio.Event()
        async def blocked(**kwargs):
            entered.set()
            await release.wait()
            await original(**kwargs)
        self.protocol.storage.save = blocked
        task = asyncio.create_task(self.create())
        await entered.wait()
        task.cancel()
        await asyncio.sleep(0)
        self.assertFalse(task.done())
        release.set()
        with self.assertRaises(asyncio.CancelledError): await task
        await self.create()
        self.assertEqual(1, sum(row.get('owner_device_id') == 'device-1' for row in self.profiles()))

    async def test_create_replay_rechecks_current_device_role(self):
        await self.create()
        self.protocol.devices.data['devices']['device-1']['paused'] = True
        with self.assertRaisesRegex(mobile.PhoneDepartureError, 'role_unavailable'):
            await self.create()

    async def test_create_write_then_raise_preserves_durable_rule_and_receipt(self):
        storage = self.protocol.storage
        storage.data['sensor_manager']['rf_runtime_only'] = {'observation': 1}
        original = storage.save
        disk = {}
        async def uncertain(**kwargs):
            await original(**kwargs)
            disk.clear()
            disk.update(copy.deepcopy(storage.data))
            disk['sensor_manager'].pop('rf_runtime_only')
            raise OSError('response lost')
        async def load(): return copy.deepcopy(disk)
        storage._store = SimpleNamespace(async_load=load)
        storage.save = uncertain
        with self.assertRaises(OSError): await self.create()
        storage.save = original
        await self.create()
        self.assertEqual(1, sum(row.get('owner_device_id') == 'device-1' for row in self.profiles()))

    async def test_unreadable_uncertain_create_requires_a_durable_retry_without_a_second_rule(self):
        storage = self.protocol.storage
        original = storage.save
        async def failed_save(**kwargs): raise OSError('unknown publication outcome')
        async def failed_read(): raise OSError('readback unavailable')
        storage.save = failed_save
        storage._store = SimpleNamespace(async_load=failed_read)
        with self.assertRaises(OSError): await self.create()
        first = next(row for row in self.profiles() if row.get('owner_device_id') == 'device-1')
        with self.assertRaises(OSError): await self.create()
        self.assertEqual([], self.protocol.manager.reloaded)
        self.assertEqual(1, sum(row.get('owner_device_id') == 'device-1' for row in self.profiles()))
        storage.save = original
        result = await self.create()
        self.assertEqual(first['id'], result['result']['rule']['id'])
        self.assertEqual('phone_departure_create_recovered', storage.saves[0]['operation'])
        self.assertFalse(storage.saves[0]['include_history'])
        self.assertEqual(1, len(self.protocol.manager.reloaded))

    async def test_without_elevation_a_phone_cannot_choose_other_entities(self):
        with self.assertRaisesRegex(mobile.PhoneDepartureError, "field_not_allowed"):
            await self.create(entities=["person.joao"])

    async def test_other_rules_are_read_only_without_elevation(self):
        for rule_id, revision in (("panel_rule", 2), ("other_phone", 1)):
            with self.subTest(rule=rule_id), self.assertRaisesRegex(mobile.PhoneDepartureError, "not_owner"):
                await self.run_request({"operation": "update", "request_id": f"edit-{rule_id}",
                                        "rule_id": rule_id, "expected_revision": revision, "rule": {"enabled": True}})
        overview = self.service.overview("p1", "ha-user", self.connection)
        editable = {item["id"]: item["editable"] for item in overview["rules"]}
        self.assertEqual(editable, {"panel_rule": False, "other_phone": False})
        self.assertEqual(overview["presence_entities"], [])
        self.assertEqual(
            {item["id"]: item["owner_device_name"] for item in overview["rules"]}["other_phone"], "Ana's phone")

    async def test_overview_tells_a_re_enrolled_phone_to_confirm_location_activation(self):
        device = self.protocol.devices.data["devices"]["device-1"]
        self.assertFalse(self.service.overview("p1", "ha-user", self.connection)["device"]["location_activation_pending"])
        device["departure_evidence_after"] = "2026-10-27T05:24:30+00:00"
        self.assertTrue(self.service.overview("p1", "ha-user", self.connection)["device"]["location_activation_pending"])
        device["departure_location_activated_at"] = "2026-10-27T05:41:19+00:00"
        self.assertFalse(self.service.overview("p1", "ha-user", self.connection)["device"]["location_activation_pending"])

    async def test_stale_revision_is_rejected(self):
        created = (await self.create())["result"]["rule"]
        with self.assertRaisesRegex(mobile.PhoneDepartureError, "revision_conflict"):
            await self.run_request({"operation": "update", "request_id": "edit-0001",
                                    "rule_id": created["id"], "expected_revision": 0, "rule": {"grace_minutes": 9}})

    async def test_update_bumps_revision_only_when_content_changes(self):
        created = (await self.create())["result"]["rule"]
        same = (await self.run_request({"operation": "update", "request_id": "edit-0001", "rule_id": created["id"],
                                        "expected_revision": 1, "rule": {"grace_minutes": 5}}))["result"]["rule"]
        self.assertEqual(same["revision"], 1)
        changed = (await self.run_request({"operation": "update", "request_id": "edit-0002", "rule_id": created["id"],
                                           "expected_revision": 1, "rule": {"grace_minutes": 9}}))["result"]["rule"]
        self.assertEqual(changed["revision"], 2)

    async def test_bad_signature_is_rejected(self):
        with self.assertRaisesRegex(mobile.PhoneDepartureError, "challenge_mismatch"):
            await self.run_request({"operation": "create", "request_id": "create-0001", "rule": _rule()},
                                   authorization={"challenge_id": "challenge", "signature": "forged"})

    async def test_request_shape_is_exact(self):
        with self.assertRaisesRegex(mobile.PhoneDepartureError, "invalid_phone_departure_request"):
            await self.run_request({"operation": "create", "request_id": "create-0001", "rule": _rule(), "x": 1})

    async def test_shared_or_paused_devices_cannot_use_it(self):
        for change in ({"usage_profile": "shared_alarm_interface"}, {"paused": True}):
            with self.subTest(change=change):
                self.protocol.devices.data["devices"]["device-1"].update(change)
                with self.assertRaisesRegex(mobile.PhoneDepartureError, "role_unavailable"):
                    self.service.overview("p1", "ha-user")
                self.protocol.devices.data["devices"]["device-1"].update(
                    {"usage_profile": "personal", "paused": False})

    async def test_global_switch_and_household_guard_need_elevation(self):
        for request in (
            {"operation": "feature", "request_id": "feature-01", "enabled": False},
            {"operation": "household_guard", "request_id": "guard-0001", "household_guard": {"enabled": False}},
        ):
            with self.subTest(op=request["operation"]), self.assertRaisesRegex(mobile.PhoneDepartureError, "admin_required"):
                await self.run_request(request)

    async def test_without_a_home_zone_departure_arming_cannot_be_turned_on(self):
        root = self.protocol.storage.data["sensor_manager"]["recipes"]["smart_arm_triggers"]["location_aware_arming"]
        created = (await self.create())["result"]["rule"]
        root["enabled"] = False
        before = json.dumps(root, sort_keys=True)
        self.protocol.zones.pop("zone.home")
        await self.service.elevate("p1", "ha-user", self.connection, method="admin_pin", credential="9876")
        refused = (
            {"operation": "feature", "request_id": "feature-01", "enabled": True},
            {"operation": "create", "request_id": "create-0002", "rule": _rule(name="Second")},
        )
        for request in refused:
            with self.subTest(op=request["operation"]),                     self.assertRaisesRegex(mobile.PhoneDepartureError, "home_zone_required"):
                await self.run_request(request)
            # Nothing was stored.
            self.assertEqual(json.dumps(root, sort_keys=True), before)
        # Turning things off and editing still work, so nobody is stuck.
        off = (await self.run_request({"operation": "update", "request_id": "edit-0001", "rule_id": created["id"],
                                       "expected_revision": 1, "rule": {"enabled": False}}))["result"]["rule"]
        self.assertFalse(off["enabled"])
        with self.assertRaisesRegex(mobile.PhoneDepartureError, "home_zone_required"):
            await self.run_request({"operation": "update", "request_id": "edit-0002", "rule_id": created["id"],
                                    "expected_revision": off["revision"], "rule": {"enabled": True}})
        await self.run_request({"operation": "create", "request_id": "create-0003",
                                "rule": _rule(name="Kept off", enabled=False)})
        await self.run_request({"operation": "delete", "request_id": "delete-01", "rule_id": created["id"],
                                "expected_revision": off["revision"]})

    async def test_a_zone_without_a_centre_or_radius_is_not_a_home_zone(self):
        for attributes in ({"latitude": 38.7, "longitude": -9.1, "radius": 0},
                           {"radius": 100}, {"latitude": "x", "longitude": -9.1, "radius": 100}):
            with self.subTest(attributes=attributes):
                self.protocol.zones["zone.home"] = SimpleNamespace(state="0", attributes=attributes)
                with self.assertRaisesRegex(mobile.PhoneDepartureError, "home_zone_required"):
                    await self.create()

    async def test_creating_a_rule_never_flips_the_admin_switch(self):
        root = self.protocol.storage.data["sensor_manager"]["recipes"]["smart_arm_triggers"]["location_aware_arming"]
        root["enabled"] = False
        result = (await self.create())["result"]
        self.assertFalse(result["feature_enabled"])
        self.assertFalse(root["enabled"])

    async def test_admin_pin_elevation_unlocks_panel_equivalent_editing(self):
        with self.assertRaisesRegex(mobile.PhoneDepartureError, "invalid_credential"):
            await self.service.elevate("p1", "ha-user", self.connection, method="admin_pin", credential="1111")
        self.assertEqual(self.protocol.storage.failed_attempts, 1)
        grant = await self.service.elevate("p1", "ha-user", self.connection, method="admin_pin", credential="9876")
        self.assertTrue(grant["active"])
        await self.run_request({"operation": "update", "request_id": "edit-panel", "rule_id": "panel_rule",
                                "expected_revision": 2, "rule": {"entities": ["person.joao", "person.ana"],
                                                                 "trigger_policy": "everyone_selected"}})
        panel_rule = next(item for item in self.profiles() if item["id"] == "panel_rule")
        self.assertEqual(panel_rule["entities"], ["person.joao", "person.ana"])
        self.assertEqual(panel_rule["owner_device_id"], "")
        await self.run_request({"operation": "household_guard", "request_id": "guard-0001",
                                "household_guard": {"unknown_policy": "treat_as_home"}})

    async def test_elevation_is_bound_to_the_connection_and_expires(self):
        await self.service.elevate("p1", "ha-user", self.connection, method="admin_pin", credential="9876")
        other = SimpleNamespace(subscriptions={})
        self.assertFalse(self.service.overview("p1", "ha-user", other)["elevation"]["active"])
        self.assertTrue(self.service.overview("p1", "ha-user", self.connection)["elevation"]["active"])
        self.clock[0] += mobile.ELEVATION_TTL_SECONDS + 1
        self.assertFalse(self.service.overview("p1", "ha-user", self.connection)["elevation"]["active"])

    async def test_closing_the_socket_ends_elevation(self):
        await self.service.elevate("p1", "ha-user", self.connection, method="admin_pin", credential="9876")
        for unsubscribe in self.connection.subscriptions.values():
            unsubscribe()
        self.assertFalse(self.service.overview("p1", "ha-user", self.connection)["elevation"]["active"])

    async def test_own_credential_elevation_is_for_admins_only(self):
        with self.assertRaisesRegex(mobile.PhoneDepartureError, "admin_required"):
            await self.service.elevate("p1", "ha-user", self.connection, method="own_credential", credential="own-secret")
        self.protocol.auth.user_id = "admin"
        with self.assertRaisesRegex(mobile.PhoneDepartureError, "authentication_failed"):
            await self.service.elevate("p1", "ha-user", self.connection, method="own_credential", credential="wrong")
        grant = await self.service.elevate("p1", "ha-user", self.connection, method="own_credential", credential="own-secret")
        self.assertEqual(grant["method"], "own_credential")
        self.assertEqual(self.protocol.auth.reconfirmed, ["admin"])

    async def test_a_locked_keypad_is_never_bypassed_remotely_even_with_the_right_pin(self):
        self.protocol.storage.keypad_locked = True
        with self.assertRaisesRegex(mobile.PhoneDepartureError, "pin_locked"):
            await self.service.elevate("p1", "ha-user", self.connection, method="admin_pin", credential="9876")
        self.assertEqual(self.protocol.auth.charged, [])

    async def test_every_admin_pin_guess_is_charged_to_the_phone_user(self):
        with self.assertRaisesRegex(mobile.PhoneDepartureError, "invalid_credential"):
            await self.service.elevate("p1", "ha-user", self.connection, method="admin_pin", credential="1111")
        await self.service.elevate("p1", "ha-user", self.connection, method="admin_pin", credential="9876")
        self.assertEqual(self.protocol.auth.charged, ["maria", "maria"])
        self.assertEqual(self.protocol.auth.cleared, ["maria"])

    async def test_any_admins_app_password_works_on_someone_elses_phone(self):
        auth, storage = self.protocol.auth, self.protocol.storage
        auth.password_admin = storage.find_user_by_id("admin")
        self.assertIs(self.service.overview("p1", "ha-user", self.connection)["admin_password_accepted"], True)
        with self.assertRaisesRegex(mobile.PhoneDepartureError, "^invalid_credential$"):
            await self.service.elevate("p1", "ha-user", self.connection, method="admin_pin", credential="wrong password")
        # A password never counts towards, or waits for, the keypad lockout.
        self.assertEqual(storage.failed_attempts, 0)
        storage.keypad_locked = True
        grant = await self.service.elevate("p1", "ha-user", self.connection,
                                           method="admin_pin", credential="admin password")
        self.assertEqual((grant["active"], grant["method"]), (True, "admin_pin"))
        self.assertEqual((auth.charged, auth.cleared, auth.preferred), (["admin_password:maria"] * 2, ["admin_password:maria"], "maria"))
        await self.run_request({"operation": "household_guard", "request_id": "guard-0001",
                                "household_guard": {"enabled": True}})
        actor = storage.audits[-1]["actor"]
        self.assertEqual((actor["elevated_by"], actor["elevation_method"]), ("admin", "admin_password"))
        self.assertNotIn("admin password", repr(storage.audits))
        # Changing the password ends the access it opened.
        auth.account_version = "v2"
        self.assertFalse(self.service.overview("p1", "ha-user", self.connection)["elevation"]["active"])

    async def test_a_password_that_cannot_exist_is_refused_without_a_charge(self):
        for credential in ("short", "x" * 129):
            with self.assertRaisesRegex(mobile.PhoneDepartureError, "^invalid_credential$"):
                await self.service.elevate("p1", "ha-user", self.connection, method="admin_pin", credential=credential)
        self.assertEqual(self.protocol.auth.charged, [])

    async def test_a_disabled_admins_pin_is_just_wrong(self):
        self.protocol.storage.find_user_by_id("admin")["enabled"] = False
        with self.assertRaisesRegex(mobile.PhoneDepartureError, "^invalid_credential$"):
            await self.service.elevate("p1", "ha-user", self.connection, method="admin_pin", credential="9876")
        self.assertEqual(self.protocol.storage.failed_attempts, 1)

    async def test_grant_ends_when_the_authorizing_admin_changes(self):
        admin = self.protocol.storage.find_user_by_id("admin")
        for change in ({"enabled": False}, {"role": "user"}, {"pin_hash": "h-new"}):
            with self.subTest(change=change):
                admin.update({"enabled": True, "role": "admin", "pin_hash": "h-9876"})
                await self.service.elevate("p1", "ha-user", self.connection, method="admin_pin", credential="9876")
                admin.update(change)
                self.assertFalse(self.service.overview("p1", "ha-user", self.connection)["elevation"]["active"])
        admin.update({"enabled": True, "role": "admin", "pin_hash": "h-9876"})

    async def test_grant_ends_when_the_phone_user_device_or_lock_policy_changes(self):
        cases = (
            lambda: setattr(self.protocol.auth, "user_id", "admin"),
            lambda: self.protocol.devices.data["devices"]["device-1"].update(security_epoch=5),
            lambda: setattr(LOCK, "policy", "policy-2"),
        )
        for change in cases:
            self.protocol.auth.user_id = "maria"
            self.protocol.devices.data["devices"]["device-1"]["security_epoch"] = 0
            LOCK.policy = "policy-1"
            await self.service.elevate("p1", "ha-user", self.connection, method="admin_pin", credential="9876")
            change()
            self.assertFalse(self.service.overview("p1", "ha-user", self.connection)["elevation"]["active"])

    async def test_an_old_socket_closing_keeps_the_newer_grant(self):
        old = SimpleNamespace(subscriptions={})
        await self.service.elevate("p1", "ha-user", old, method="admin_pin", credential="9876")
        await self.service.elevate("p1", "ha-user", self.connection, method="admin_pin", credential="9876")
        for unsubscribe in old.subscriptions.values():
            unsubscribe()
        self.assertTrue(self.service.overview("p1", "ha-user", self.connection)["elevation"]["active"])

    async def test_audit_names_the_admin_who_authorized_an_edit(self):
        await self.service.elevate("p1", "ha-user", self.connection, method="admin_pin", credential="9876")
        await self.run_request({"operation": "household_guard", "request_id": "guard-0001",
                                "household_guard": {"enabled": True}})
        actor = self.protocol.storage.audits[-1]["actor"]
        self.assertEqual((actor["elevated_by"], actor["elevation_method"]), ("admin", "admin_pin"))

    async def test_config_lock_decides_how_a_phone_gets_admin_access(self):
        self.assertEqual(self.service.overview("p1", "ha-user", self.connection)["elevation_methods"], ["admin_pin"])
        LOCK.methods = ["password"]
        overview = self.service.overview("p1", "ha-user", self.connection)
        self.assertEqual(overview["elevation_methods"], ["config_lock_password"])
        with self.assertRaisesRegex(mobile.PhoneDepartureError, "config_lock_password_required"):
            await self.service.elevate("p1", "ha-user", self.connection, method="admin_pin", credential="9876")
        with self.assertRaisesRegex(mobile.PhoneDepartureError, "invalid_credential"):
            await self.service.elevate("p1", "ha-user", self.connection, method="config_lock_password", credential="nope")
        grant = await self.service.elevate("p1", "ha-user", self.connection,
                                           method="config_lock_password", credential="lock-password")
        self.assertTrue(grant["active"])
        self.assertEqual([item[0] for item in LOCK.checked], ["password", "password"])
        LOCK.locked_out = True
        with self.assertRaisesRegex(mobile.PhoneDepartureError, "config_lock_locked_out"):
            await self.service.elevate("p1", "ha-user", self.connection,
                                       method="config_lock_password", credential="lock-password")

    async def test_config_lock_with_admin_pin_goes_through_the_lock_not_the_keypad(self):
        LOCK.methods = ["admin_pin"]
        await self.service.elevate("p1", "ha-user", self.connection, method="admin_pin", credential="9876")
        self.assertEqual(LOCK.checked, [("admin_pin", "mobile_phone_departure_admin_access")])
        self.assertEqual(self.protocol.storage.failed_attempts, 0)

    async def test_admins_are_offered_their_own_password_only_without_config_lock(self):
        self.protocol.auth.user_id = "admin"
        methods = self.service.overview("p1", "ha-user", self.connection)["elevation_methods"]
        self.assertEqual(methods, ["admin_pin", "own_credential"])
        LOCK.methods = ["admin_pin", "password"]
        methods = self.service.overview("p1", "ha-user", self.connection)["elevation_methods"]
        self.assertEqual(methods, ["admin_pin", "config_lock_password"])

    async def test_location_reporting_is_validated_and_has_no_network_limit(self):
        networks = [{"ssid": f"Home {index}"} for index in range(40)] + [{"ssid": "Mesh", "bssid": "AA:BB:CC:DD:EE:FF"}]
        result = await self.run_request({"operation": "location_reporting", "request_id": "report-001",
                                         "location_reporting": {"mode": "interval", "interval_minutes": 5,
                                                                "home_wifi_networks": networks}})
        stored = self.protocol.devices.data["devices"]["device-1"]["location_reporting"]
        self.assertEqual(result["result"]["location_reporting"], stored)
        self.assertEqual(len(stored["home_wifi_networks"]), 41)
        self.assertEqual(stored["home_wifi_networks"][-1]["bssid"], "aa:bb:cc:dd:ee:ff")
        self.assertEqual(stored["wifi_burst"], {"enabled": True, "duration_minutes": 10, "interval_minutes": 1})
        for bad in ({"interval_minutes": 0}, {"interval_minutes": 61}, {"mode": "always"},
                    {"home_wifi_networks": [{"ssid": ""}]},
                    {"home_wifi_networks": [{"ssid": "x", "bssid": "nope"}]}):
            with self.subTest(bad=bad), self.assertRaises(mobile.PhoneDepartureError):
                await self.run_request({"operation": "location_reporting", "request_id": "report-002",
                                        "location_reporting": {"mode": "interval", **bad}})

    async def test_departure_grace_is_stored_per_phone_and_validated(self):
        record = self.protocol.devices.data["devices"]["device-1"]
        self.assertNotIn("departure_grace_meters", record)
        overview = self.service.overview("p1", "ha-user", self.connection)
        self.assertTrue(overview["departure_grace_v1"])
        self.assertEqual(0, overview["device"]["departure_grace_meters"])
        self.assertNotIn("departure_grace_meters", record)
        result = await self.run_request({"operation": "departure_grace", "request_id": "grace-001",
                                         "departure_grace_meters": 500})
        self.assertEqual({"departure_grace_meters": 500}, result["result"])
        self.assertEqual(500, record["departure_grace_meters"])
        self.assertEqual(500, self.service.overview("p1", "ha-user", self.connection)["device"]["departure_grace_meters"])
        for bad in (-1, 2001, "500", 500.0, True, None):
            with self.subTest(bad=bad), self.assertRaises(mobile.PhoneDepartureError):
                await self.run_request({"operation": "departure_grace", "request_id": "grace-002",
                                        "departure_grace_meters": bad})
        self.assertEqual(500, record["departure_grace_meters"])
        await self.run_request({"operation": "departure_grace", "request_id": "grace-003",
                                "departure_grace_meters": 2000})
        self.assertEqual(2000, record["departure_grace_meters"])
        await self.run_request({"operation": "departure_grace", "request_id": "grace-004",
                                "departure_grace_meters": 0})
        self.assertNotIn("departure_grace_meters", record)

    async def test_saving_location_reporting_keeps_the_grace(self):
        record = self.protocol.devices.data["devices"]["device-1"]
        record["departure_grace_meters"] = 250
        await self.run_request({"operation": "location_reporting", "request_id": "report-grace",
                                "location_reporting": {"mode": "interval", "interval_minutes": 5}})
        self.assertEqual(250, record["departure_grace_meters"])
        self.assertNotIn("departure_grace_meters", record["location_reporting"])

    async def test_system_managed_defaults_and_invalid_intervals(self):
        self.assertEqual(mobile.normalize_location_reporting({})["background_execution"], "continuous")
        self.assertEqual(mobile.normalize_location_reporting({"mode": "interval", "background_execution": "system_managed"})["interval_minutes"], 15)
        for invalid in (True, 5, 14, 61, 15.0):
            with self.subTest(invalid=invalid), self.assertRaises(mobile.PhoneDepartureError):
                mobile.normalize_location_reporting({"mode": "interval", "background_execution": "system_managed", "interval_minutes": invalid}, strict=True)
        with self.assertRaises(mobile.PhoneDepartureError):
            mobile.normalize_location_reporting({"background_execution": "other"}, strict=True)

    async def test_omitted_strategy_preserves_existing_value_and_revision_protection(self):
        await self.run_request({"operation": "location_reporting", "request_id": "system-first",
            "expected_reporting_revision": 0, "location_reporting": {
                "mode": "interval", "interval_minutes": 15, "background_execution": "system_managed"}})
        result = await self.run_request({"operation": "location_reporting", "request_id": "legacy-cadence",
            "expected_reporting_revision": 1, "location_reporting": {"mode": "interval", "interval_minutes": 30}})
        self.assertEqual(result["result"]["location_reporting"]["background_execution"], "system_managed")
        with self.assertRaisesRegex(mobile.PhoneDepartureError, "revision_conflict"):
            await self.run_request({"operation": "location_reporting", "request_id": "stale-strategy",
                "expected_reporting_revision": 1, "location_reporting": {"mode": "interval", "background_execution": "continuous"}})
        self.assertEqual(self.service.device_reporting("device-1")["background_execution"], "system_managed")

    async def test_home_wifi_guard_defaults_on_and_an_older_app_cannot_reset_it(self):
        self.assertTrue(mobile.normalize_location_reporting({})["block_arm_on_home_wifi"])
        with self.assertRaises(mobile.PhoneDepartureError):
            mobile.normalize_location_reporting({"block_arm_on_home_wifi": "no"}, strict=True)
        await self.run_request({"operation": "location_reporting", "request_id": "guard-off",
            "expected_reporting_revision": 0, "location_reporting": {
                "mode": "interval", "interval_minutes": 5, "block_arm_on_home_wifi": False}})
        result = await self.run_request({"operation": "location_reporting", "request_id": "old-app-save",
            "expected_reporting_revision": 1, "location_reporting": {"mode": "interval", "interval_minutes": 10}})
        self.assertIs(result["result"]["location_reporting"]["block_arm_on_home_wifi"], False)
        self.assertTrue(self.service.overview("p1", "ha-user")["home_wifi_guard_v1"])

    async def test_reporting_resolver_ignores_inactive_devices(self):
        self.protocol.devices.data["devices"]["device-1"]["location_reporting"] = {"mode": "interval", "interval_minutes": 3}
        self.assertEqual(self.service.reporting_for_owner("device-1")["interval_minutes"], 3)
        self.protocol.devices.data["devices"]["device-1"]["status"] = "revoked"
        self.assertIsNone(self.service.reporting_for_owner("device-1"))

    async def test_required_location_cannot_be_disabled(self):
        await self.create()
        device = self.service.overview("p1", "ha-user")["device"]
        self.assertTrue(device["location_required"])
        self.assertEqual(len(device["location_required_rule_ids"]), 1)
        with self.assertRaisesRegex(mobile.PhoneDepartureError, "location_required_for_departure"):
            await self.run_request({"operation": "location_reporting", "request_id": "report-off",
                                    "location_reporting": {"mode": "off"}})
        self.profiles()[-1]["enabled"] = False
        self.assertFalse(self.service.overview("p1", "ha-user")["device"]["location_required"])
        await self.run_request({"operation": "location_reporting", "request_id": "report-off-2",
                                "location_reporting": {"mode": "off"}})

    async def test_reporting_revision_conflict_and_failed_save_rollback(self):
        request = {"operation": "location_reporting", "request_id": "report-rev",
                   "expected_reporting_revision": 0, "location_reporting": {"mode": "interval"}}
        result = await self.run_request(request)
        self.assertEqual(result["result"]["location_reporting_revision"], 1)
        for invalid in (0, True, 1.0, -1):
            with self.assertRaisesRegex(mobile.PhoneDepartureError, "location_reporting_revision_conflict"):
                await self.run_request({**request, "request_id": f"report-{invalid}",
                                        "expected_reporting_revision": invalid})
        before = copy.deepcopy(self.protocol.devices.data)
        self.protocol.storage.fail = True
        with self.assertRaises(OSError):
            await self.run_request({**request, "expected_reporting_revision": 1,
                                    "location_reporting": {"mode": "off"}})
        self.assertEqual(self.protocol.devices.data, before)

    async def test_required_location_uses_effective_tracker_not_rule_ownership(self):
        self.profiles().extend([
            {"id": "shared", "enabled": True, "owner_device_id": "device-2",
             "trigger_policy": "everyone_selected", "entities": ["device_tracker.maria_pixel", "device_tracker.ana"]},
            {"id": "other", "enabled": True, "entities": ["device_tracker.maria_pixel", "person.else"],
             "primary_entity": "person.else", "trigger_policy": "specific_person"},
        ])
        record = self.protocol.devices.data["devices"]["device-1"]
        self.assertEqual(self.service.location_required_rule_ids(record), ["shared"])
        self.assertEqual(self.service.location_precision_rule_ids(record), ["shared"])
        root = self.protocol.storage.data["sensor_manager"]["recipes"]["smart_arm_triggers"]
        root["location_aware_arming"]["enabled"] = False
        self.assertEqual(self.service.location_required_rule_ids(record), [])

    async def test_precise_location_is_needed_only_by_rules_that_use_this_phone(self):
        record = self.protocol.devices.data["devices"]["device-1"]
        tracker = "device_tracker.maria_pixel"
        self.assertEqual([], self.service.location_precision_rule_ids(record))
        self.assertIs(False, self.service.overview("p1", "ha-user")["device"]["location_precision_required"])
        self.profiles().extend([
            {"id": "gps", "enabled": True, "entities": [tracker], "primary_entity": tracker},
            {"id": "off", "enabled": False, "entities": [tracker], "primary_entity": tracker},
            {"id": "wifi", "enabled": True, "entities": [tracker], "primary_entity": tracker,
             "wifi_arming": {"enabled": True, "mode": "wifi_only"}},
            {"id": "other", "enabled": True, "entities": ["device_tracker.ana"],
             "primary_entity": "device_tracker.ana"},
        ])
        self.assertEqual(["gps"], self.service.location_precision_rule_ids(record))
        self.assertIs(True, self.service.overview("p1", "ha-user")["device"]["location_precision_required"])

    async def test_a_person_rule_depends_on_that_persons_phone(self):
        record = self.protocol.devices.data["devices"]["device-1"]
        self.profiles().append({"id": "person", "enabled": True, "entities": ["person.maria"],
                                "primary_entity": "person.maria"})
        manager = self.protocol.hass.data[DOMAIN]["smart_arm_triggers"]
        original = manager._presence_identity
        manager._presence_identity = lambda entity_id, persons=None: (
            frozenset({"person.maria", "device_tracker.maria_pixel"}) if entity_id == "person.maria"
            else original(entity_id, persons)
        )
        self.addCleanup(setattr, manager, "_presence_identity", original)
        self.assertEqual(["person"], self.service.location_precision_rule_ids(record))

    async def test_wifi_evidence_is_forwarded_only_for_owned_rules(self):
        created = (await self.create())["result"]["rule"]
        evidence = {"operation": "wifi", "request_id": "wifi-00001", "kind": "departed",
                    "left_at": "2026-06-01T11:48:00+00:00", "grace_seconds": 600}
        result = await self.run_request({**evidence, "rule_id": created["id"]})
        self.assertEqual(result["result"], {"ok": True, "reason": "pending", "pending": True})
        profile_id, forwarded = self.protocol.manager.wifi[0]
        self.assertEqual(profile_id, created["id"])
        self.assertEqual(forwarded["request_id"], "device-1:wifi-00001")
        await self.run_request({**evidence, "request_id": "wifi-00003", "rule_id": created["id"],
                                "kind": "home_confirmed", "grace_seconds": 0})
        self.assertEqual(self.protocol.manager.wifi[-1][1]["kind"], "home_confirmed")
        with self.assertRaisesRegex(mobile.PhoneDepartureError, "not_owner"):
            await self.run_request({**evidence, "request_id": "wifi-00002", "rule_id": "other_phone"})

    async def test_repair_points_only_broken_owned_rules_at_the_current_target(self):
        created = (await self.create())["result"]["rule"]
        rules = self.profiles()
        mine = next(item for item in rules if item["id"] == created["id"])
        mine["notification_target"] = {"devices": ["old_target"], "groups": []}
        rules.append({"id": "working", "owner_device_id": "device-1", "entities": ["device_tracker.maria_pixel"],
                      "notification_target": {"devices": ["good_target"], "groups": []}, "revision": 1})
        rules.append({"id": "others", "owner_device_id": "device-2",
                      "notification_target": {"devices": ["old_target"], "groups": []}, "revision": 1})
        routes = {"good_target": True}

        def resolve(profile, target=None):
            devices = (target or profile.get("notification_target") or {}).get("devices") or []
            ok = any(routes.get(item) for item in devices)
            return {"ok": ok, "device_ids": devices if ok else []}

        self.protocol.manager._resolve_location_notification_target = resolve
        self.protocol.manager._resolve_location_quick_arm_target = lambda profile: {"ok": True}
        self.protocol.manager.reloaded.clear()
        changed = await self.service.async_repair_owned_rules("p1", "ha-user")
        self.assertEqual(changed, {created["id"]})
        repaired = next(item for item in self.profiles() if item["id"] == created["id"])
        self.assertEqual(repaired["notification_target"]["devices"], ["rubise_device-1"])
        self.assertEqual(repaired["quick_arm_device_id"], "rubise_device-1")
        self.assertEqual(next(item for item in self.profiles() if item["id"] == "working")["notification_target"]["devices"], ["good_target"])
        self.assertEqual(next(item for item in self.profiles() if item["id"] == "others")["notification_target"]["devices"], ["old_target"])
        self.assertEqual(self.protocol.manager.reloaded, [{created["id"]}])
        routes["rubise_device-1"] = True
        saves = len(self.protocol.storage.saves)
        self.assertEqual(await self.service.async_repair_owned_rules("p1", "ha-user"), set())
        self.assertEqual(len(self.protocol.storage.saves), saves)

    async def test_orphaned_rules_watching_this_phone_are_adopted_but_no_others(self):
        self.protocol.manager._resolve_location_notification_target = lambda profile, target=None: {"ok": True}
        self.protocol.manager._resolve_location_quick_arm_target = lambda profile: {"ok": True}
        rules = self.profiles()
        rules.append({"id": "restored", "owner_device_id": "gone-device", "entities": ["device_tracker.maria_pixel"],
                      "primary_entity": "device_tracker.maria_pixel", "revision": 3})
        rules.append({"id": "someone", "owner_device_id": "gone-device", "entities": ["person.joao"],
                      "primary_entity": "person.joao", "revision": 1})
        rules.append({"id": "live_owner", "owner_device_id": "device-2", "entities": ["device_tracker.maria_pixel"],
                      "primary_entity": "device_tracker.maria_pixel", "revision": 1})
        changed = await self.service.async_repair_owned_rules("p1", "ha-user")
        owners = {item["id"]: item.get("owner_device_id", "") for item in self.profiles()}
        self.assertEqual(changed, {"restored"})
        self.assertEqual(owners["restored"], "device-1")
        self.assertEqual(owners["someone"], "gone-device")
        self.assertEqual(owners["live_owner"], "device-2")
        self.assertEqual(next(item for item in self.profiles() if item["id"] == "restored")["revision"], 4)

    async def test_failed_save_rolls_back_the_rule(self):
        before = copy.deepcopy(self.profiles())
        self.protocol.storage.fail = True
        with self.assertRaises(OSError):
            await self.create()
        self.assertEqual(self.profiles(), before)
        self.assertEqual(self.protocol.manager.reloaded, [])


if __name__ == "__main__":
    unittest.main()
