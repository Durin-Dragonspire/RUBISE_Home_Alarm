from __future__ import annotations

import ast
import asyncio
import copy
import json
import sys
import types
import unittest
from unittest.mock import patch
from contextlib import asynccontextmanager
from datetime import datetime, timezone
from pathlib import Path

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
SOURCE = (ROOT / "api.py").read_text(encoding="utf-8")
PACKAGE = "_companion_setup_atomic_test"


def _deep_update(target, patch):
    for key, value in patch.items():
        if isinstance(value, dict) and isinstance(target.get(key), dict):
            _deep_update(target[key], value)
        else:
            target[key] = copy.deepcopy(value)


def _restore(target, source):
    target.clear()
    target.update(copy.deepcopy(source))


@asynccontextmanager
async def _config_lock_transaction(request, storage):
    marker = "home_alarm_config_lock_transaction_held"
    if request.get(marker):
        yield
        return
    async with storage._config_transaction_lock:
        request[marker] = True
        try:
            yield
        finally:
            request.pop(marker, None)


def _security(_target_id, device):
    value = device.setdefault("companion_security", {})
    value.setdefault("assigned_user_id", "")
    value.setdefault("usage_profile", "notification_only")
    value.setdefault("secure_action_enabled", False)
    value.setdefault("default_policy", "inherit")
    value.setdefault("pin_fallback", False)
    value.setdefault("action_overrides", {})
    return value


class _Manager:
    def __init__(self, _hass, storage):
        self.storage = storage

    def assign_in_memory(self, device_id, *, assigned_user_id, usage_profile):
        record = self.storage.data["mobile_app"]["devices"][device_id]
        record.update({
            "assigned_user_id": assigned_user_id,
            "usage_profile": usage_profile,
            "status": "active",
            "security_epoch": int(record.get("security_epoch", 0)) + 1,
        })
        request = record.get("role_request")
        if isinstance(request, dict) and request.get("status") == "pending_approval":
            request["status"] = (
                "approved"
                if request.get("requested_role") == usage_profile
                else "denied"
            )
        return copy.deepcopy(record)


mobile_module = types.ModuleType(f"{PACKAGE}.mobile_device_manager")
mobile_module.MobileDeviceManager = _Manager
sys.modules[mobile_module.__name__] = mobile_module
notifications_module = types.ModuleType(f"{PACKAGE}.notifications")
notifications_module.ensure_notification_device_record = lambda _id, _device: None
notifications_module.refresh_notification_device_platform = lambda *_args: None


def _reconcile(_hass, storage):
    for device_id, record in storage.data["mobile_app"]["devices"].items():
        target_id = record.get("native_target_id")
        if not target_id:
            continue
        target = storage.data["notifications"]["devices"][target_id]
        target.update({
            "rubise_mobile_device_id": device_id,
            "rubise_mobile_status": record.get("status"),
            "rubise_assigned_user_id": record.get("assigned_user_id"),
        })
    return 1


notifications_module.reconcile_rubise_native_notification_targets = _reconcile
sys.modules[notifications_module.__name__] = notifications_module


def _load_view():
    tree = ast.parse(SOURCE)
    helpers = [
        item for item in tree.body
        if isinstance(item, ast.FunctionDef)
        and item.name in {"_three_way_rebase", "_three_way_conflicting_fields"}
    ]
    node = next(
        item for item in tree.body
        if isinstance(item, ast.ClassDef) and item.name == "AlarmCompanionDeviceSetupView"
    )

    async def save_specialized(storage, original, *_domains, roots=None):
        if storage.fail_save:
            if roots:
                restore_roots(storage.data, original, roots)
            else:
                for key, value in (original or {}).items():
                    storage.data[key] = copy.deepcopy(value)
            raise RuntimeError("save_failed")
        storage.saves += 1
        storage.sync["revision"] += 1
        return copy.deepcopy(storage.sync)

    def snapshot_roots(data, roots):
        return {key: copy.deepcopy(data[key]) for key in roots if key in data}

    def restore_roots(target, snapshot, roots):
        for key in roots:
            if key in snapshot:
                target[key] = copy.deepcopy(snapshot[key])
            else:
                target.pop(key, None)

    namespace = {
        "__package__": PACKAGE,
        "HomeAssistantView": object,
        "HomeAssistant": object,
        "copy": copy,
        "utcnow": lambda: datetime(2026, 8, 25, tzinfo=timezone.utc),
        "COMPANION_USAGE_PROFILES": {"personal", "shared_alarm_interface", "notification_only"},
        "COMPANION_CONFIGURABLE_SECURE_ACTION_POLICIES": {"inherit", "secure_device", "secure_device_with_pin_fallback", "rubise_pin"},
        "COMPANION_PROTECTED_ACTIONS": {"arm_home", "disarm"},
        "RUBISE_NATIVE_ACTIVE_APP_IDS": {"io.rubisehomealarm.app"},
        "_require_admin_session": lambda _request: None,
        "_get_storage": lambda hass: hass.storage,
        "_request_json_object": lambda request: request.json(),
        "_error": lambda message, status=400: {"status": status, "error": message},
        "_no_cache_json": lambda payload, status=200: {"status": status, **payload},
        "notification_target_is_active": lambda device: device.get("lifecycle_state", "active") != "excluded",
        "_is_companion_notification_target": lambda target_id, device: (
            str(device.get("service") or target_id).startswith("mobile_app_")
            or (
                device.get("target_type") == "rubise_native_app"
                and device.get("service") == "mobile_app"
                and device.get("mobile_app_app_id") == "io.rubisehomealarm.app"
                and bool(device.get("mobile_app_config_entry_id"))
                and bool(device.get("mobile_app_webhook_id"))
            )
        ),
        "_notification_target_webhook_ids": lambda device: {
            str(value) for value in (
                device.get("webhook_id"), device.get("mobile_app_webhook_id")
            ) if value
        },
        "_normalize_notifications_patch": lambda value: copy.deepcopy(value),
        "companion_device_security": _security,
        "_deep_update": _deep_update,
        "restore_mapping_in_place": _restore,
        "snapshot_mapping_roots": snapshot_roots,
        "restore_mapping_roots_in_place": restore_roots,
        "restore_configuration_roots_snapshot": lambda target, original, roots: restore_roots(target, original, roots),
        "_audit_actor_from_request": lambda *_args, **_kwargs: {"id": "admin"},
        "_save_specialized_mutation": save_specialized,
        "config_lock_transaction": _config_lock_transaction,
        "current_specialized_operation": lambda: None,
        "defer_post_commit": lambda request, callback, **kwargs: request.setdefault("post_commit", []).append((callback, kwargs)),
        "secure_action_registry": lambda _hass: types.SimpleNamespace(invalidate_target=lambda _id: None),
        "DOMAIN": "home_alarm",
        "companion_device_readiness": lambda _storage, _id, _device, live=False: {"ready": True},
        "stamp_companion_secure_setup": lambda _storage, _id, _device, *, enabled: {"ready": True},
        "_companion_device_catalog": lambda storage: [{
            "target_id": next(iter(storage.data["notifications"]["devices"])),
            "rubise_mobile_device_id": next(iter(storage.data["notifications"]["devices"].values())).get("rubise_mobile_device_id", ""),
            "assigned_user_id": _security(next(iter(storage.data["notifications"]["devices"])), next(iter(storage.data["notifications"]["devices"].values()))).get("assigned_user_id", ""),
        }],
        "_mobile_app_device_catalog": lambda storage, **_kwargs: [{
            "mobile_device_id": key,
            "status": value.get("status"),
            "assigned_user_id": value.get("assigned_user_id"),
            "native_target_id": value.get("native_target_id"),
        } for key, value in storage.data["mobile_app"]["devices"].items()],
        "_LOGGER": types.SimpleNamespace(exception=lambda *_args: None),
    }
    exec(
        compile(
            ast.Module(body=[*helpers, node], type_ignores=[]),
            str(ROOT / "api.py"),
            "exec",
        ),
        namespace,
    )
    return namespace["AlarmCompanionDeviceSetupView"]


View = _load_view()


class _Storage:
    def __init__(self):
        self.data = {
            "users": [{"id": "alice", "name": "Alice", "enabled": True}],
            "notifications": {"devices": {"mobile_app_phone": {
                "service": "mobile_app_phone",
                "name": "Phone",
                "enabled": False,
                "available": True,
                "lifecycle_state": "active",
                "companion_security": {},
                "webhook_id": "webhook-one",
                "mobile_app_app_id": "io.rubisehomealarm.app",
            }}},
            "mobile_app": {"devices": {"mobile_registration_one": {
                "status": "pending",
                "assigned_user_id": None,
                "native_target_id": None,
                "security_epoch": 0,
                "ha_registration_id": "webhook-one",
            }}},
        }
        self.sync = {"revision": 7}
        self.saves = 0
        self.fail_save = False
        self.fail_audit = False
        self.audits = []
        self._config_transaction_lock = asyncio.Lock()

    def get_panel_sync_state(self):
        return copy.deepcopy(self.sync)

    def find_user_by_id(self, user_id):
        return next((user for user in self.data["users"] if user["id"] == user_id), None)

    def append_config_audit(self, **kwargs):
        if self.fail_audit:
            raise RuntimeError("audit_failed")
        self.audits.append(kwargs)


class _Request(dict):
    def __init__(self, storage, body):
        super().__init__()
        self.app = {"hass": types.SimpleNamespace(storage=storage)}
        self._body = body

    async def json(self):
        return self._body


def _payload(revision=7):
    return {
        "target_id": "mobile_app_phone",
        "mobile_device_id": "mobile_registration_one",
        "base_revision": revision,
        "confirmed": True,
        "notification": {
            "enabled": True,
            "settings": {"language": "en"},
            "escalation": {"enabled": False, "interval_seconds": 30, "max_repeats": 0, "mode_override": None},
        },
        "security": {
            "assigned_user_id": "alice",
            "usage_profile": "personal",
            "secure_action_enabled": True,
            "default_policy": "secure_device_with_pin_fallback",
            "pin_fallback": True,
            "action_overrides": {},
        },
    }


class CompanionSetupAtomicTests(unittest.TestCase):
    def test_real_panel_wrapper_retains_the_verified_setup_revision(self):
        from tests.test_config_lock import config_lock, FakeRequest, FakeStorage

        class Storage(_Storage, FakeStorage):
            def __init__(self):
                FakeStorage.__init__(self)
                _Storage.__init__(self)
                self.config_lock["enabled"] = False

        class Request(FakeRequest):
            async def json(self):
                raw = getattr(self, "_read_bytes", None)
                return json.loads(raw) if raw is not None else self._body

            def setdefault(self, key, default):
                if not hasattr(self, key):
                    setattr(self, key, default)
                return getattr(self, key)

        source_view = _load_view()
        source_view._post_locked.__globals__["current_specialized_operation"] = config_lock.current_specialized_operation

        class WrappedView(source_view):
            async def post(self, request):
                result = await super().post(request)
                return config_lock._json(
                    {key: value for key, value in result.items() if key != "status"},
                    status=result.get("status", 200),
                )

        config_lock.wrap_config_lock_view_class(WrappedView)
        storage = Storage()
        request = Request({**_payload(), "panel_write_contract": 1,
                           "operation_id": "setup-operation-1"}, path=WrappedView.url)
        request.app["hass"].storage = storage
        request.app["hass"].data["home_alarm"]["storage"] = storage

        async def snapshot(_request, **_kwargs):
            return {"_sync": storage.get_panel_sync_state()}

        with patch.object(config_lock, "_public_panel_snapshot", snapshot):
            response = asyncio.run(WrappedView().post(request))
            self.assertNotIn("base_revision", asyncio.run(request.json()))
            self.assertNotIn("panel_write_contract", asyncio.run(request.json()))
            replay = Request({**_payload(), "panel_write_contract": 1,
                              "operation_id": "setup-operation-1"}, path=WrappedView.url)
            replay.app["hass"] = request.app["hass"]
            replayed = asyncio.run(WrappedView().post(replay))
            self.assertEqual(200, replayed.status)
            self.assertTrue(json.loads(replayed.body)["commit"]["replayed"])
            stale = Request({**_payload(6), "panel_write_contract": 1,
                             "operation_id": "setup-operation-stale"}, path=WrappedView.url)
            stale.app["hass"] = request.app["hass"]
            rejected = asyncio.run(WrappedView().post(stale))
            self.assertEqual(409, rejected.status)
            self.assertEqual("stale_config_revision", json.loads(rejected.body)["code"])
        self.assertEqual(200, response.status, response.body.decode())
        self.assertEqual(1, storage.saves)
        self.assertEqual("active", storage.data["mobile_app"]["devices"]["mobile_registration_one"]["status"])

    def test_pending_role_requires_the_exact_reviewed_request_before_setup(self):
        storage = _Storage()
        record = storage.data["mobile_app"]["devices"]["mobile_registration_one"]
        record["role_request"] = {"request_id": "role-current", "requested_role": "personal",
                                  "status": "pending_approval"}
        for request_id in (None, "role-stale"):
            payload = _payload()
            if request_id is not None:
                payload["role_request_id"] = request_id
            before = copy.deepcopy(storage.data)
            response = asyncio.run(View().post(_Request(storage, payload)))
            self.assertEqual(409, response["status"])
            self.assertEqual("role_request_review_required", response["error"])
            self.assertEqual(before, storage.data)
        payload = _payload()
        payload["role_request_id"] = "role-current"
        response = asyncio.run(View().post(_Request(storage, payload)))
        self.assertEqual(200, response["status"])

    def test_rubise_native_target_identity_uses_imported_app_id(self):
        self.assertIn("from .notification_targets import RUBISE_NATIVE_ACTIVE_APP_IDS", SOURCE)
        tree = ast.parse(SOURCE)
        node = next(
            item
            for item in tree.body
            if isinstance(item, ast.FunctionDef)
            and item.name == "_is_companion_notification_target"
        )
        namespace = {"RUBISE_NATIVE_ACTIVE_APP_IDS": {"io.rubisehomealarm.app"}}
        exec(compile(ast.Module(body=[node], type_ignores=[]), "api.py", "exec"), namespace)
        classify = namespace["_is_companion_notification_target"]
        self.assertTrue(
            classify(
                "rubise_app_mobile_c34622396ec246b0b87e4bee4d9aafa6",
                {
                    "target_type": "rubise_native_app",
                    "service": "mobile_app",
                    "mobile_app_app_id": "io.rubisehomealarm.app",
                    "mobile_app_config_entry_id": "entry-rubise",
                    "mobile_app_webhook_id": "webhook-one",
                },
            )
        )
        self.assertTrue(
            classify("mobile_app_pixel_9", {"service": "mobile_app_pixel_9"})
        )
        self.assertTrue(
            classify(
                "rubise_app_mobile_c34622396ec246b0b87e4bee4d9aafa6",
                {
                    "target_type": "rubise_native_app",
                    "service": "mobile_app",
                    "source": "rubise_registration",
                    "mobile_app_app_id": "io.rubisehomealarm.app",
                },
            )
        )
        self.assertFalse(
            classify(
                "rubise_app_mobile_other",
                {
                    "target_type": "rubise_native_app",
                    "service": "mobile_app",
                    "mobile_app_app_id": "io.homeassistant.companion.android",
                },
            )
        )

    def test_setup_reuses_config_lock_transaction_without_deadlocking(self):
        storage = _Storage()
        request = _Request(storage, _payload())
        marker = "home_alarm_config_lock_transaction_held"

        async def invoke_while_wrapped():
            async with storage._config_transaction_lock:
                request[marker] = True
                try:
                    return await asyncio.wait_for(
                        View().post(request),
                        timeout=0.25,
                    )
                finally:
                    request.pop(marker, None)

        response = asyncio.run(invoke_while_wrapped())
        self.assertEqual(200, response["status"])

    def test_setup_commits_assignment_link_and_notifications_once(self):
        storage = _Storage()
        response = asyncio.run(View().post(_Request(storage, _payload())))
        self.assertEqual(200, response["status"])
        self.assertEqual(1, storage.saves)
        self.assertEqual(8, response["sync"]["revision"])
        registration = storage.data["mobile_app"]["devices"]["mobile_registration_one"]
        target = storage.data["notifications"]["devices"]["mobile_app_phone"]
        self.assertEqual("active", registration["status"])
        self.assertEqual("alice", registration["assigned_user_id"])
        self.assertEqual("mobile_app_phone", registration["native_target_id"])
        self.assertEqual("mobile_registration_one", target["rubise_mobile_device_id"])
        self.assertTrue(target["enabled"])
        self.assertEqual("alice", target["companion_security"]["assigned_user_id"])
        self.assertEqual("verified", response["stage"])

    def test_nonpersonal_setup_does_not_require_a_permanent_acting_user(self):
        for role in ("shared_alarm_interface", "notification_only"):
            with self.subTest(role=role):
                storage = _Storage()
                payload = _payload()
                payload["security"].update({
                    "assigned_user_id": "", "usage_profile": role,
                    "secure_action_enabled": False,
                })
                response = asyncio.run(View().post(_Request(storage, payload)))
                self.assertEqual(200, response["status"])
                self.assertEqual(1, storage.saves)
                record = storage.data["mobile_app"]["devices"]["mobile_registration_one"]
                self.assertEqual("active", record["status"])
                self.assertEqual(role, record["usage_profile"])

    def test_alarm_panel_can_be_approved_without_notification_target(self):
        storage = _Storage()
        record = storage.data["mobile_app"]["devices"]["mobile_registration_one"]
        record["role_request"] = {
            "request_id": "panel-review",
            "requested_role": "shared_alarm_interface",
            "status": "pending_approval",
        }
        notifications_before = copy.deepcopy(storage.data["notifications"])
        payload = _payload()
        payload.pop("target_id")
        payload["role_request_id"] = "panel-review"
        payload["notification"] = {}
        payload["security"] = {
            "assigned_user_id": None,
            "usage_profile": "shared_alarm_interface",
            "secure_action_enabled": False,
            "default_policy": "rubise_pin",
            "pin_fallback": False,
            "action_overrides": {},
        }

        response = asyncio.run(View().post(_Request(storage, payload)))

        self.assertEqual(200, response["status"])
        self.assertEqual("verified", response["stage"])
        self.assertTrue(response["readiness"]["role_ready"])
        self.assertFalse(response["readiness"]["notification_ready"])
        self.assertEqual(notifications_before, storage.data["notifications"])
        self.assertEqual(1, storage.saves)
        self.assertEqual("active", record["status"])
        self.assertEqual("shared_alarm_interface", record["usage_profile"])
        self.assertIsNone(record["assigned_user_id"])
        self.assertIsNone(record["native_target_id"])
        self.assertEqual("approved", record["role_request"]["status"])
        self.assertEqual("mobile_app_registration", storage.audits[-1]["target_type"])
        self.assertFalse(storage.audits[-1]["metadata"]["native_device_linked"])

    def test_targetless_setup_rejects_other_roles_policy_and_existing_links(self):
        for mutation in (
            lambda storage, payload: payload["security"].update(
                {"usage_profile": "notification_only", "default_policy": "inherit"}
            ),
            lambda storage, payload: payload.update(
                {"notification": {"enabled": False}}
            ),
            lambda storage, payload: payload["security"].update(
                {"pin_fallback": True}
            ),
            lambda storage, payload: payload["security"].update(
                {"secure_action_enabled": 0}
            ),
            lambda storage, payload: payload["security"].update(
                {"pin_fallback": 0}
            ),
            lambda storage, payload: payload.update({"confirmed": False}),
            lambda storage, payload: storage.data["mobile_app"]["devices"]
                ["mobile_registration_one"].update({"native_target_id": "mobile_app_phone"}),
            lambda storage, payload: storage.data["notifications"]["devices"]
                ["mobile_app_phone"].update(
                    {"rubise_mobile_device_id": "mobile_registration_one"}
                ),
        ):
            with self.subTest(mutation=mutation):
                storage = _Storage()
                record = storage.data["mobile_app"]["devices"]["mobile_registration_one"]
                record["role_request"] = {
                    "request_id": "panel-review",
                    "requested_role": "shared_alarm_interface",
                    "status": "pending_approval",
                }
                payload = _payload()
                payload.pop("target_id")
                payload["role_request_id"] = "panel-review"
                payload["notification"] = {}
                payload["security"] = {
                    "assigned_user_id": None,
                    "usage_profile": "shared_alarm_interface",
                    "secure_action_enabled": False,
                    "default_policy": "rubise_pin",
                    "pin_fallback": False,
                    "action_overrides": {},
                }
                mutation(storage, payload)
                before = copy.deepcopy(storage.data)
                response = asyncio.run(View().post(_Request(storage, payload)))
                self.assertIn(response["status"], {400, 409})
                self.assertEqual(before, storage.data)
                self.assertEqual(0, storage.saves)

    def test_targetless_panel_persistence_failure_rolls_back_registration(self):
        storage = _Storage()
        storage.fail_save = True
        record = storage.data["mobile_app"]["devices"]["mobile_registration_one"]
        record["role_request"] = {
            "request_id": "panel-review",
            "requested_role": "shared_alarm_interface",
            "status": "pending_approval",
        }
        payload = _payload()
        payload.pop("target_id")
        payload["role_request_id"] = "panel-review"
        payload["notification"] = {}
        payload["security"] = {
            "assigned_user_id": None,
            "usage_profile": "shared_alarm_interface",
            "secure_action_enabled": False,
            "default_policy": "rubise_pin",
            "pin_fallback": False,
            "action_overrides": {},
        }
        before = copy.deepcopy(storage.data)
        response = asyncio.run(View().post(_Request(storage, payload)))
        self.assertEqual(500, response["status"])
        self.assertEqual(before, storage.data)

    def test_audit_failure_prevents_linked_setup_persistence(self):
        storage = _Storage()
        storage.fail_audit = True
        before = copy.deepcopy(storage.data)
        response = asyncio.run(View().post(_Request(storage, _payload())))
        self.assertEqual(500, response["status"])
        self.assertEqual(0, storage.saves)
        self.assertEqual(before, storage.data)

    def test_audit_failure_prevents_targetless_setup_persistence(self):
        storage = _Storage()
        storage.fail_audit = True
        record = storage.data["mobile_app"]["devices"]["mobile_registration_one"]
        record["role_request"] = {
            "request_id": "panel-review",
            "requested_role": "shared_alarm_interface",
            "status": "pending_approval",
        }
        payload = _payload()
        payload.pop("target_id")
        payload["role_request_id"] = "panel-review"
        payload["notification"] = {}
        payload["security"] = {
            "assigned_user_id": None,
            "usage_profile": "shared_alarm_interface",
            "secure_action_enabled": False,
            "default_policy": "rubise_pin",
            "pin_fallback": False,
            "action_overrides": {},
        }
        before = copy.deepcopy(storage.data)
        response = asyncio.run(View().post(_Request(storage, payload)))
        self.assertEqual(500, response["status"])
        self.assertEqual(0, storage.saves)
        self.assertEqual(before, storage.data)

    def test_exact_generic_mobile_target_can_complete_setup_without_notify_entity(self):
        storage = _Storage()
        target = storage.data["notifications"]["devices"].pop("mobile_app_phone")
        target.update({
            "service": "mobile_app",
            "target_type": "rubise_native_app",
            "mobile_app_config_entry_id": "entry-rubise",
            "mobile_app_webhook_id": "webhook-one",
        })
        storage.data["notifications"]["devices"]["rubise_app_registration"] = target
        payload = _payload()
        payload["target_id"] = "rubise_app_registration"

        response = asyncio.run(View().post(_Request(storage, payload)))

        self.assertEqual(200, response["status"])
        registration = storage.data["mobile_app"]["devices"]["mobile_registration_one"]
        self.assertEqual("active", registration["status"])
        self.assertEqual("rubise_app_registration", registration["native_target_id"])
    def test_mismatched_home_assistant_webhook_identity_is_rejected(self):
        storage = _Storage()
        storage.data["notifications"]["devices"]["mobile_app_phone"]["webhook_id"] = "pixel-webhook"
        before = copy.deepcopy(storage.data)
        response = asyncio.run(View().post(_Request(storage, _payload())))
        self.assertEqual(409, response["status"])
        self.assertEqual("mobile_registration_target_mismatch", response["code"])
        self.assertEqual("validation", response["stage"])
        self.assertEqual(before, storage.data)
        self.assertEqual(0, storage.saves)
    def test_missing_positive_rubise_registration_identity_is_rejected(self):
        storage = _Storage()
        storage.data["notifications"]["devices"]["mobile_app_phone"].pop("mobile_app_app_id")
        before = copy.deepcopy(storage.data)
        response = asyncio.run(View().post(_Request(storage, _payload())))
        self.assertEqual(409, response["status"])
        self.assertEqual("mobile_registration_target_mismatch", response["code"])
        self.assertEqual(before, storage.data)
        self.assertEqual(0, storage.saves)

    def test_stale_revision_mutates_nothing(self):
        storage = _Storage()
        before = copy.deepcopy(storage.data)
        response = asyncio.run(View().post(_Request(storage, _payload(revision=6))))
        self.assertEqual(409, response["status"])
        self.assertEqual("stale_config_revision", response["code"])
        self.assertEqual(7, response["sync"]["revision"])
        self.assertEqual(before, storage.data)
        self.assertEqual(0, storage.saves)

    def test_stale_revision_reports_three_way_field_conflicts(self):
        storage = _Storage()
        storage.data["notifications"]["devices"]["mobile_app_phone"]["settings"] = {
            "language": "pt"
        }
        payload = _payload(revision=6)
        payload["notification"]["settings"]["language"] = "fr"
        payload["base_state"] = {
            "notification": {
                "enabled": False,
                "settings": {"language": "en"},
                "escalation": {},
            },
            "security": {
                "assigned_user_id": "",
                "usage_profile": "personal",
                "secure_action_enabled": False,
                "default_policy": "inherit",
                "pin_fallback": False,
                "action_overrides": {},
            },
        }
        before = copy.deepcopy(storage.data)

        response = asyncio.run(View().post(_Request(storage, payload)))

        self.assertEqual(409, response["status"])
        self.assertEqual(
            ["notification.settings.language"], response["conflicting_fields"]
        )
        self.assertEqual(
            "pt",
            response["current_state"]["notification"]["settings"]["language"],
        )
        self.assertEqual(before, storage.data)
        self.assertEqual(0, storage.saves)

    def test_conflicting_draft_can_be_reviewed_and_saved_again(self):
        storage = _Storage()
        storage.data["notifications"]["devices"]["mobile_app_phone"]["settings"] = {
            "language": "pt"
        }
        payload = _payload(revision=6)
        payload["notification"]["settings"]["language"] = "fr"
        payload["base_state"] = {
            "notification": {
                "enabled": False,
                "settings": {"language": "en"},
                "escalation": {},
            },
            "security": {
                "assigned_user_id": "",
                "usage_profile": "personal",
                "secure_action_enabled": False,
                "default_policy": "inherit",
                "pin_fallback": False,
                "action_overrides": {},
            },
        }

        conflict = asyncio.run(View().post(_Request(storage, payload)))
        self.assertEqual(409, conflict["status"])

        payload["base_revision"] = conflict["sync"]["revision"]
        payload["base_state"] = conflict["current_state"]
        response = asyncio.run(View().post(_Request(storage, payload)))

        self.assertEqual(200, response["status"])
        self.assertEqual(
            "fr",
            storage.data["notifications"]["devices"]["mobile_app_phone"][
                "settings"
            ]["language"],
        )
        self.assertEqual(1, storage.saves)

    def test_stale_revision_from_unrelated_runtime_update_is_rebased(self):
        storage = _Storage()
        payload = _payload(revision=6)
        payload["base_state"] = {
            "notification": {
                "enabled": False,
                "settings": {},
                "escalation": {},
            },
            "security": {
                "assigned_user_id": "",
                "usage_profile": "personal",
                "secure_action_enabled": False,
                "default_policy": "inherit",
                "pin_fallback": False,
                "action_overrides": {},
            },
        }

        response = asyncio.run(View().post(_Request(storage, payload)))

        self.assertEqual(200, response["status"])
        self.assertTrue(response["rebased"])
        self.assertEqual(6, response["rebased_from_revision"])
        self.assertEqual(1, storage.saves)

    def test_stale_rebase_preserves_server_change_to_untouched_field(self):
        storage = _Storage()
        storage.data["notifications"]["devices"]["mobile_app_phone"]["settings"] = {
            "language": "pt"
        }
        payload = _payload(revision=6)
        payload["base_state"] = {
            "notification": {
                "enabled": False,
                "settings": {"language": "en"},
                "escalation": {},
            },
            "security": {
                "assigned_user_id": "",
                "usage_profile": "personal",
                "secure_action_enabled": False,
                "default_policy": "inherit",
                "pin_fallback": False,
                "action_overrides": {},
            },
        }
        payload["notification"]["settings"]["language"] = "en"

        response = asyncio.run(View().post(_Request(storage, payload)))

        self.assertEqual(200, response["status"])
        self.assertEqual(
            "pt",
            storage.data["notifications"]["devices"]["mobile_app_phone"][
                "settings"
            ]["language"],
        )

    def test_already_linked_rubise_target_can_complete_setup_without_matching_webhook(self):
        storage = _Storage()
        target = storage.data["notifications"]["devices"].pop("mobile_app_phone")
        target.update({
            "service": "mobile_app",
            "target_type": "rubise_native_app",
            "source": "rubise_registration",
            "rubise_mobile_device_id": "mobile_registration_one",
            "mobile_app_webhook_id": "other-webhook",
        })
        storage.data["notifications"]["devices"]["rubise_app_mobile_registration_one"] = target
        payload = _payload()
        payload["target_id"] = "rubise_app_mobile_registration_one"

        response = asyncio.run(View().post(_Request(storage, payload)))

        self.assertEqual(200, response["status"])
        self.assertEqual("active", storage.data["mobile_app"]["devices"]["mobile_registration_one"]["status"])
        self.assertEqual(
            "rubise_app_mobile_registration_one",
            storage.data["mobile_app"]["devices"]["mobile_registration_one"]["native_target_id"],
        )

    def test_persistence_failure_rolls_back_every_domain(self):
        storage = _Storage()
        storage.fail_save = True
        before = copy.deepcopy(storage.data)
        response = asyncio.run(View().post(_Request(storage, _payload())))
        self.assertEqual(500, response["status"])
        self.assertEqual("companion_setup_failed", response["code"])
        self.assertEqual(before, storage.data)
        self.assertEqual(0, storage.saves)


if __name__ == "__main__":
    unittest.main()
