from __future__ import annotations

import ast
import asyncio
import copy
import importlib.util
import json
import sys
import types
import unittest
from datetime import datetime, timezone
from pathlib import Path


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


def _install_ha_dt_stub():
    homeassistant = sys.modules.setdefault("homeassistant", types.ModuleType("homeassistant"))
    util = sys.modules.setdefault("homeassistant.util", types.ModuleType("homeassistant.util"))
    dt = types.ModuleType("homeassistant.util.dt")
    dt.utcnow = lambda: datetime(2026, 6, 3, 12, 0, tzinfo=timezone.utc)
    dt.parse_datetime = lambda value: datetime.fromisoformat(value) if value else None
    util.dt = dt
    exceptions = types.ModuleType("homeassistant.exceptions")
    exceptions.HomeAssistantError = type("HomeAssistantError", (Exception,), {})
    homeassistant.exceptions = exceptions
    sys.modules["homeassistant.exceptions"] = exceptions
    homeassistant.util = util
    sys.modules["homeassistant.util.dt"] = dt
    helpers = sys.modules.setdefault(
        "homeassistant.helpers", types.ModuleType("homeassistant.helpers")
    )
    storage = types.ModuleType("homeassistant.helpers.storage")
    storage.Store = type("Store", (), {})
    helpers.storage = storage
    homeassistant.helpers = helpers
    sys.modules["homeassistant.helpers.storage"] = storage


def _load_config_lock_module():
    _install_ha_dt_stub()
    package_name = "_home_alarm_config_lock_test"
    package = types.ModuleType(package_name)
    package.__path__ = [str(ROOT)]
    sys.modules[package_name] = package
    spec = importlib.util.spec_from_file_location(
        f"{package_name}.config_lock",
        ROOT / "config_lock.py",
    )
    module = importlib.util.module_from_spec(spec)
    sys.modules[f"{package_name}.config_lock"] = module
    assert spec.loader is not None
    spec.loader.exec_module(module)
    return module


config_lock = _load_config_lock_module()


class ConfigurationRollbackIsolationTests(unittest.TestCase):
    def test_failed_config_restore_preserves_live_security_runtime(self):
        original = {
            "state": "disarmed",
            "modes": {"armed_home": {"enabled": False}},
            "security": {"sos": {"runtime": {"sos_active": False}}},
            "credential_identity": {
                "active_enrollment": {"state": "idle"}
            },
            "activity_log": {},
        }
        live = copy.deepcopy(original)
        live["modes"]["armed_home"]["enabled"] = True
        live["state"] = "triggered"
        live["security"]["sos"]["runtime"] = {"sos_active": True}
        live["credential_identity"]["active_enrollment"] = {
            "state": "capturing"
        }
        live["activity_log"] = {"2026-09-09": [{"id": "runtime-event"}]}

        config_lock._restore_configuration_snapshot(live, original)

        self.assertFalse(live["modes"]["armed_home"]["enabled"])
        self.assertEqual(live["state"], "triggered")
        self.assertTrue(live["security"]["sos"]["runtime"]["sos_active"])
        self.assertEqual(
            live["credential_identity"]["active_enrollment"]["state"],
            "capturing",
        )
        self.assertEqual(
            live["activity_log"]["2026-09-09"][0]["id"],
            "runtime-event",
        )


class FakeStorage:
    def __init__(self):
        self.data = {
            "user_activity_log": {},
            "_panel_sync": {"revision": 0, "domain_revisions": {}},
        }
        self.saved = False
        self.last_save_kwargs = {}
        self._config_transaction_lock = asyncio.Lock()
        self.config_lock = {
            "enabled": True,
            "unlock_method": "admin_pin_or_password",
            "password_hash": "set",
            "failed_attempts": 0,
            "lockout_until": None,
        }

    def get_config_lock(self):
        return self.config_lock

    def find_admin_by_pin(self, pin):
        return {"id": "admin", "name": "Admin", "role": "admin"} if pin == "1234" else None

    def find_authorized_admin_by_pin(self, pin):
        return self.find_admin_by_pin(pin)

    def verify_config_lock_password(self, password):
        return password == "secret-password"

    def _prune_user_activity(self):
        return None

    async def save(self, **_kwargs):
        self.saved = True
        self.last_save_kwargs = dict(_kwargs)
        if _kwargs.get("emit_config_changed"):
            sync = self.data.setdefault(
                "_panel_sync", {"revision": 0, "domain_revisions": {}}
            )
            sync["revision"] += 1
            for domain in _kwargs.get("changed_domains") or {"system"}:
                sync["domain_revisions"][domain] = (
                    sync["domain_revisions"].get(domain, 0) + 1
                )

    def get_panel_sync_state(self):
        return copy.deepcopy(self.data.get(
            "_panel_sync", {"revision": 0, "domain_revisions": {}}
        ))


class FakeRequest:
    def __init__(self, body=None, method="POST", path="/api/home_alarm/config/update"):
        self.method = method
        self.path = path
        self.app = {"hass": types.SimpleNamespace(data={"home_alarm": {"storage": FakeStorage()}})}
        self._body = body if body is not None else {}
        self.hass_user = types.SimpleNamespace(id="ha-admin", name="HA Admin", is_admin=True)

    async def json(self):
        return self._body

    def __getitem__(self, key):
        if key == "hass_user":
            return self.hass_user
        raise KeyError(key)
    def __setitem__(self, key, value):
        setattr(self, key, value)

    def get(self, key, default=None):
        return getattr(self, key, default)

    def pop(self, key, default=None):
        value = getattr(self, key, default)
        if hasattr(self, key):
            delattr(self, key)
        return value


class ConfigLockTests(unittest.TestCase):
    def test_editing_grant_transaction_does_not_reacquire_its_own_lock(self):
        class ReentrantSaveStorage(FakeStorage):
            async def save(self, **kwargs):
                if not config_lock.current_config_transaction():
                    async with self._config_transaction_lock:
                        return await self.save(**kwargs)
                return await super().save(**kwargs)

        async def scenario():
            request = FakeRequest({
                "action": "unlock",
                "panel_id": "panel-instance-one",
                "config_lock_authorization": {"secret": "1234"},
            }, path="/api/home_alarm/config/editing_grant")
            storage = ReentrantSaveStorage()
            request.app["hass"].data["home_alarm"]["storage"] = storage

            response = await asyncio.wait_for(
                config_lock.async_config_editing_grant(request),
                timeout=0.2,
            )

            self.assertEqual(200, response.status)
            self.assertTrue(storage.saved)
            self.assertFalse(storage._config_transaction_lock.locked())
            self.assertFalse(config_lock.current_config_transaction())

        asyncio.run(scenario())

    def test_url_parameters_reach_the_wrapped_view(self):
        # aiohttp passes {target_id} as a keyword argument. The wrapper once
        # had no room for it, so removing an Alarm Action failed with a 500.
        class View:
            url = "/api/home_alarm/device_capabilities/target/{target_id}"

            async def delete(self, request, target_id):
                self.seen = target_id
                return config_lock._json({"ok": True})

        config_lock.wrap_config_lock_view_class(View)

        async def scenario():
            request = FakeRequest({}, method="DELETE",
                                  path="/api/home_alarm/example_target/garden_light")
            request.app["hass"].data["home_alarm"]["storage"].config_lock["enabled"] = False
            view = View()
            response = await asyncio.wait_for(view.delete(request, target_id="garden_light"), 1)
            return view, response

        view, response = asyncio.run(scenario())
        self.assertEqual(200, response.status)
        self.assertEqual("garden_light", view.seen)

    def test_a_save_during_an_integration_reload_is_answered_not_crashed(self):
        # The storage object exists before its data is loaded.
        class View:
            url = "/api/home_alarm/config/update"

            async def post(self, request):
                self.reached = True
                return config_lock._json({"ok": True})

        config_lock.wrap_config_lock_view_class(View)

        async def scenario():
            request = FakeRequest({"section": "zones", "data": {}})
            storage = request.app["hass"].data["home_alarm"]["storage"]
            storage.data = None
            storage.get_config_lock = lambda: storage.data.setdefault("config_lock", {})
            view = View()
            view.reached = False
            return view, await view.post(request)

        view, response = asyncio.run(scenario())
        self.assertEqual(503, response.status)
        self.assertFalse(view.reached)

    def test_config_update_snapshot_is_built_after_the_lock_is_released(self):
        class View:
            url = "/api/home_alarm/config/update"

            async def post(self, request):
                storage = request.app["hass"].data["home_alarm"]["storage"]
                wrapped = bool(request.get(config_lock.CONFIG_LOCK_TRANSACTION_FLAG))
                async with config_lock.config_lock_transaction(request, storage):
                    storage.data["zones"] = {"a": {"name": "A"}}
                    await storage.save(emit_config_changed=True, changed_domains={"zones"})
                    response = config_lock._json({
                        "result": "ok",
                        "sync": storage.get_panel_sync_state(),
                    })
                self.wrapped = wrapped
                return response

        config_lock.wrap_config_lock_view_class(View)

        async def scenario():
            request = FakeRequest({"section": "zones", "data": {}})
            storage = request.app["hass"].data["home_alarm"]["storage"]
            storage.config_lock["enabled"] = False
            observed = {}
            runtime_committed = asyncio.Event()

            async def runtime_save():
                async with config_lock.storage_config_transaction(storage):
                    storage.data["state"] = "armed_home"
                runtime_committed.set()

            async def build_snapshot(_request, *, scope="full"):
                observed["scope"] = scope
                observed["locked"] = storage._config_transaction_lock.locked()
                asyncio.create_task(runtime_save())
                await asyncio.wait_for(runtime_committed.wait(), 0.5)
                return {"_sync": storage.get_panel_sync_state()}

            previous = config_lock._public_panel_snapshot
            config_lock._public_panel_snapshot = build_snapshot
            try:
                view = View()
                response = await asyncio.wait_for(view.post(request), 1)
            finally:
                config_lock._public_panel_snapshot = previous
            return view, observed, json.loads(response.body), storage

        view, observed, payload, storage = asyncio.run(scenario())
        self.assertTrue(view.wrapped, "the view ran inside the Config Lock transaction")
        self.assertEqual("commit", observed["scope"])
        self.assertFalse(observed["locked"], "snapshot projection must not hold the config lock")
        self.assertEqual("armed_home", storage.data["state"])
        self.assertEqual(payload["sync"], payload["snapshot"]["_sync"])

    def test_stale_and_replay_snapshots_are_built_after_the_lock_is_released(self):
        class View:
            url = "/api/home_alarm/esphome_builder/module"

            async def post(self, request):
                storage = request.app["hass"].data["home_alarm"]["storage"]
                storage.data["module"] = copy.deepcopy((await request.json())["module"])
                await storage.save(emit_config_changed=True, changed_domains={"esphome"})
                return config_lock._json({"result": "ok"})

        config_lock.wrap_config_lock_view_class(View)
        body = {
            "panel_write_contract": 1,
            "operation_id": "operation-789",
            "base_revision": 0,
            "action": "create",
            "module": {"label": "Panel"},
        }
        request = FakeRequest(body, path="/api/home_alarm/esphome_builder/module")
        storage = request.app["hass"].data["home_alarm"]["storage"]
        storage.config_lock["enabled"] = False
        locked_during_build = []

        async def build_snapshot(_request, *, scope="full"):
            locked_during_build.append(storage._config_transaction_lock.locked())
            return {"_sync": storage.get_panel_sync_state()}

        previous = config_lock._public_panel_snapshot
        config_lock._public_panel_snapshot = build_snapshot
        try:
            view = View()
            first = asyncio.run(view.post(request))
            replay = asyncio.run(view.post(request))
            request._body = {**body, "operation_id": "operation-790"}
            stale = asyncio.run(view.post(request))
        finally:
            config_lock._public_panel_snapshot = previous

        self.assertEqual(200, first.status)
        replay_payload = json.loads(replay.body)
        self.assertTrue(replay_payload["commit"]["replayed"])
        self.assertIn("snapshot", replay_payload)
        self.assertEqual(409, stale.status)
        stale_payload = json.loads(stale.body)
        self.assertEqual("stale_config_revision", stale_payload["code"])
        self.assertEqual(stale_payload["sync"], stale_payload["snapshot"]["_sync"])
        self.assertEqual([False, False, False], locked_during_build)

    def test_transaction_ownership_is_not_inherited_by_child_tasks(self):
        async def scenario():
            storage = FakeStorage()
            async with config_lock.storage_config_transaction(storage):
                self.assertTrue(config_lock.current_config_transaction())

                async def child():
                    return config_lock.current_config_transaction()

                self.assertFalse(await asyncio.create_task(child()))
            self.assertFalse(config_lock.current_config_transaction())

        asyncio.run(scenario())

    def test_specialized_contract_is_idempotent_and_rejects_stale_or_changed_intent(self):
        class View:
            url = "/api/home_alarm/esphome_builder/module"

            def __init__(self):
                self.calls = 0

            async def post(self, request):
                self.calls += 1
                self.operation_context = config_lock.current_specialized_operation()
                storage = request.app["hass"].data["home_alarm"]["storage"]
                storage.data["module"] = copy.deepcopy((await request.json())["module"])
                await storage.save(
                    emit_config_changed=True,
                    changed_domains={"esphome"},
                )
                return config_lock._json({"result": "ok"})

        config_lock.wrap_config_lock_view_class(View)
        body = {
            "panel_write_contract": 1,
            "operation_id": "operation-123",
            "base_revision": 0,
            "action": "create",
            "module": {"label": "Panel"},
        }
        request = FakeRequest(
            body,
            path="/api/home_alarm/esphome_builder/module",
        )
        request.app["hass"].data["home_alarm"]["storage"].config_lock["enabled"] = False
        view = View()
        first = asyncio.run(view.post(request))
        self.assertEqual(200, first.status)
        self.assertEqual(1, json.loads(first.body)["commit"]["committed_revision"])
        self.assertEqual("operation-123", view.operation_context["operation_id"])

        replay = asyncio.run(view.post(request))
        self.assertTrue(json.loads(replay.body)["commit"]["replayed"])
        self.assertEqual(1, view.calls)

        request._body = {**body, "module": {"label": "Changed"}}
        changed = asyncio.run(view.post(request))
        self.assertEqual(409, changed.status)
        self.assertEqual("operation_id_reused", json.loads(changed.body)["error"])

        request._body = {**body, "operation_id": "operation-456"}
        stale = asyncio.run(view.post(request))
        self.assertEqual(409, stale.status)
        self.assertEqual("stale_config_revision", json.loads(stale.body)["code"])

    def test_migrated_endpoints_reject_stale_panel_writes_but_allow_transient_validation(self):
        class View:
            def __init__(self, url):
                self.url = url

            async def post(self, request):
                self.called = True
                return config_lock._json({"result": "ok"})

        module_view = type(
            "ModuleView",
            (),
            {
                "url": "/api/home_alarm/esphome_builder/module",
                "post": View.post,
            },
        )
        config_lock.wrap_config_lock_view_class(module_view)
        request = FakeRequest(
            {"action": "create", "module": {"label": "Panel"}},
            path="/api/home_alarm/esphome_builder/module",
        )
        request.app["hass"].data["home_alarm"]["storage"].config_lock["enabled"] = False
        response = asyncio.run(module_view().post(request))
        self.assertEqual(409, response.status)
        self.assertEqual("panel_update_required", json.loads(response.body)["code"])

        validate_view = type(
            "ValidateView",
            (),
            {
                "url": "/api/home_alarm/esphome_builder/validate",
                "post": View.post,
            },
        )
        config_lock.wrap_config_lock_view_class(validate_view)
        transient = FakeRequest(
            {"module": {"label": "Unsaved"}},
            path="/api/home_alarm/esphome_builder/validate",
        )
        transient.app["hass"].data["home_alarm"]["storage"].config_lock["enabled"] = False
        self.assertEqual(200, asyncio.run(validate_view().post(transient)).status)

    def test_post_commit_runtime_runs_after_transaction_lock_release(self):
        class View:
            url = "/api/home_alarm/esphome_manager/device"

            async def post(self, request):
                storage = request.app["hass"].data["home_alarm"]["storage"]

                async def reconcile():
                    self.lock_seen = storage._config_transaction_lock.locked()
                    return {"response_patch": {"bridge_reloaded": True}}

                config_lock.defer_post_commit(
                    request, reconcile, name="esphome_manager"
                )
                storage.data["device"] = {"enabled": True}
                await storage.save(
                    emit_config_changed=True,
                    changed_domains={"esphome"},
                )
                return config_lock._json({"result": "ok"})

        config_lock.wrap_config_lock_view_class(View)
        request = FakeRequest({
            "panel_write_contract": 1,
            "operation_id": "operation-runtime",
            "base_revision": 0,
            "action": "create",
        }, path="/api/home_alarm/esphome_manager/device")
        request.app["hass"].data["home_alarm"]["storage"].config_lock["enabled"] = False
        view = View()
        response = asyncio.run(view.post(request))
        self.assertEqual(200, response.status)
        self.assertFalse(view.lock_seen)
        payload = json.loads(response.body)
        self.assertEqual(
            "ok",
            payload["runtime_application"]["components"]["esphome_manager"],
        )
        self.assertTrue(payload["bridge_reloaded"])

    def test_post_commit_failure_changes_success_to_partial_failure(self):
        async def reconcile():
            raise RuntimeError("reload failed")

        request = {config_lock.POST_COMMIT_CALLBACKS: [("esphome_manager", reconcile)]}
        response = asyncio.run(
            config_lock._run_post_commit_callbacks(
                request, config_lock._json({"result": "ok", "bridge_reloaded": None})
            )
        )
        payload = json.loads(response.body)
        self.assertEqual("partial_failure", payload["result"])
        self.assertEqual("failed", payload["runtime_application"]["status"])

    def test_post_commit_disabled_runtime_is_not_reported_as_success(self):
        async def reconcile():
            return {"status": "disabled"}

        request = {
            config_lock.POST_COMMIT_CALLBACKS: [("mqtt_manager", reconcile)]
        }
        response = asyncio.run(config_lock._run_post_commit_callbacks(
            request, config_lock._json({"result": "ok"})
        ))
        payload = json.loads(response.body)
        self.assertEqual("partial_failure", payload["result"])
        self.assertEqual("disabled", payload["runtime_application"]["status"])

    def test_rollback_keeps_pin_attempt_bookkeeping(self):
        original = {
            "security": {
                "failed_attempts": 0, "last_failed_ts": None, "lock_until": None,
                "lockout_count": 0, "users": {},
                "pin_lockout": {"enabled": True, "max_failures": 5},
            },
            "users": [{"id": "u1", "name": "Before"}],
        }
        live = copy.deepcopy(original)
        live["users"][0]["name"] = "Broken"
        live["security"].update({
            "failed_attempts": 3, "last_failed_ts": "2026-09-24T10:00:00",
            "lock_until": "2026-09-24T10:05:00", "lockout_count": 1,
            "users": {"u1": {"failed_attempts": 2}},
        })
        live["security"]["pin_lockout"]["max_failures"] = 99
        config_lock._restore_configuration_snapshot(live, original)
        self.assertEqual("Before", live["users"][0]["name"])
        self.assertEqual(5, live["security"]["pin_lockout"]["max_failures"])
        self.assertEqual(3, live["security"]["failed_attempts"])
        self.assertEqual("2026-09-24T10:05:00", live["security"]["lock_until"])
        self.assertEqual(1, live["security"]["lockout_count"])
        self.assertEqual({"u1": {"failed_attempts": 2}}, live["security"]["users"])

    def test_live_recipe_tests_and_onvif_changes_need_config_lock(self):
        api = (ROOT / "api.py").read_text(encoding="utf-8")
        recipe = api.split("class AlarmRecipeTestView", 1)[1].split("\nclass ", 1)[0]
        # Both live paths (schedule and ad-hoc actions) check, after the
        # preview and confirmation gates and before anything runs.
        self.assertEqual(2, recipe.count("async_require_config_change_authorized("))
        for runner in ("async_test_alarm_schedule", "execute_actions("):
            self.assertLess(recipe.rindex("async_require_config_change_authorized(", 0, recipe.index(runner)),
                            recipe.index(runner))
        self.assertLess(recipe.index('body.get("preview_only") is True'),
                        recipe.index("async_require_config_change_authorized("))
        onvif = api.split("class AlarmOnvifCameraView", 1)[1].split("\nclass ", 1)[0]
        gate = onvif.index("async_require_config_change_authorized(")
        self.assertIn('if action not in {"ptz", "snapshot", "discover"}:', onvif[:gate])
        for action in ('action == "probe"', 'action == "reauth"', "discover("):
            self.assertLess(gate, onvif.index(action))

    def test_config_update_rollback_uses_preserving_restore(self):
        api = (ROOT / "api.py").read_text(encoding="utf-8")
        block = api.split("async def rollback_if_uncommitted()", 1)[1].split(
            "try:", 1
        )[0]
        self.assertIn("restore_configuration_snapshot(storage.data, original)", block)
        self.assertNotIn("restore_mapping_in_place(storage.data, original)", block)
        self.assertIn(
            "restore_configuration_snapshot,",
            api.split("from .config_lock import (", 1)[1].split(")", 1)[0],
        )

    def test_specialized_roots_rollback_preserves_history_and_runtime(self):
        api = (ROOT / "api.py").read_text(encoding="utf-8")
        self.assertIn("restore_configuration_roots_snapshot", api)
        self.assertIn(
            "restore_configuration_roots_snapshot,",
            api.split("from .config_lock import (", 1)[1].split(")", 1)[0],
        )
        self.assertNotIn(
            "restore_mapping_roots_in_place(storage.data, original",
            api,
        )
        lock = (ROOT / "config_lock.py").read_text(encoding="utf-8")
        self.assertIn("def _restore_configuration_roots_snapshot", lock)
        specialized = lock.split("def _restore_specialized_snapshot", 1)[1].split(
            "def _runtime_path_value", 1
        )[0]
        self.assertIn("_restore_configuration_roots_snapshot(storage.data, original, roots)", specialized)

        live = {
            "sensor_manager": {
                "recipes": {"smart_arm_triggers": {"runtime": {"pending": "live"}}}
            },
            "sensor_stats": {"s1": {"count": 9}},
            "camera_registry": {"cameras": {}},
            "security": {"failed_attempts": 2},
        }
        original = {
            "sensor_manager": {
                "recipes": {"smart_arm_triggers": {"runtime": {"pending": None}}}
            },
            "sensor_stats": {"s1": {"count": 1}},
            "camera_registry": {"cameras": {"cam": {"name": "old"}}},
            "security": {"failed_attempts": 0},
        }
        config_lock.restore_configuration_roots_snapshot(
            live,
            original,
            ("camera_registry", "sensor_manager", "sensor_stats"),
        )
        self.assertEqual({"cam": {"name": "old"}}, live["camera_registry"]["cameras"])
        self.assertEqual({"s1": {"count": 9}}, live["sensor_stats"])
        self.assertEqual(
            {"pending": "live"},
            live["sensor_manager"]["recipes"]["smart_arm_triggers"]["runtime"],
        )
        self.assertEqual(2, live["security"]["failed_attempts"])

    def test_users_add_rejects_existing_client_id(self):
        api = (ROOT / "api.py").read_text(encoding="utf-8")
        block = api.split('elif section == "users_add":', 1)[1].split(
            'elif section == "users_edit":', 1
        )[0]
        self.assertIn('return _error("user_id_already_exists", 409)', block)
        self.assertNotIn("# Idempotent retry of a create that already committed.", block)

    def test_section_value_errors_map_to_client_errors(self):
        api = (ROOT / "api.py").read_text(encoding="utf-8")
        block = api.split('return _error(f"Unknown section: {section}", 400)', 1)[1].split(
            'if section in {"notification_devices", "notification_groups", "sensor_alerts"}:',
            1,
        )[0]
        self.assertIn("except ValueError as exc:", block)
        self.assertIn('message.startswith("Sensor ID already exists")', block)
        self.assertIn("return _error(message, status)", block)
        self.assertIn("except KeyError as exc:", block)

    def test_required_post_commit_is_awaited_past_the_foreground_budget(self):
        async def scenario(delay, cap):
            async def invalidate():
                await asyncio.sleep(delay)

            request = FakeRequest()
            request.app["hass"].bus = types.SimpleNamespace(async_fire=lambda *_: None)
            config_lock.defer_post_commit(
                request, invalidate, name="user_authority", required=True
            )
            previous = (
                config_lock.POST_COMMIT_TIMEOUT_SECONDS,
                config_lock.BACKGROUND_POST_COMMIT_TIMEOUT_SECONDS,
            )
            config_lock.POST_COMMIT_TIMEOUT_SECONDS = 0.01
            config_lock.BACKGROUND_POST_COMMIT_TIMEOUT_SECONDS = cap
            try:
                response = await config_lock._run_post_commit_callbacks(
                    request, config_lock._json({"result": "ok"})
                )
            finally:
                (
                    config_lock.POST_COMMIT_TIMEOUT_SECONDS,
                    config_lock.BACKGROUND_POST_COMMIT_TIMEOUT_SECONDS,
                ) = previous
            return json.loads(response.body)

        payload = asyncio.run(scenario(0.05, 1.0))
        self.assertEqual("ok", payload["result"])
        self.assertEqual("ok", payload["runtime_application"]["components"]["user_authority"])

        with self.assertLogs(config_lock._LOGGER, level="WARNING"):
            payload = asyncio.run(scenario(0.5, 0.02))
        self.assertEqual("partial_failure", payload["result"])
        self.assertEqual(
            "outcome_unknown",
            payload["runtime_application"]["components"]["user_authority"],
        )

    def test_user_security_changes_require_authority_invalidation(self):
        api = (ROOT / "api.py").read_text(encoding="utf-8")
        block = api.split("async def invalidate_user_authority():", 1)
        self.assertIn("secure_action_registry(hass).invalidate_user(changed_user_id)", block[0][-400:])
        self.assertIn('name="user_authority",\n                    required=True,', block[1][:600])

    def test_notification_device_patch_surfaces_device_id_for_grant_invalidation(self):
        api = (ROOT / "api.py").read_text(encoding="utf-8")
        patch = api.split('elif action == "patch":', 1)[1]
        # The notification_devices patch branch (not notification_groups).
        notif_patch = patch.split("elif action in {\"remove\", \"exclude\"}:", 1)[0]
        self.assertIn(
            'operation_result = {"device_id": device_id, "action": "patch"}',
            notif_patch,
        )
        post = api.split('if section == "notification_devices"', 1)[1].split(
            "response = {\"result\": \"ok\"", 1
        )[0]
        self.assertIn("secure_action_registry(hass).invalidate_target(target_id)", post)

    def test_credential_reader_runtime_invalidation_is_required(self):
        api = (ROOT / "api.py").read_text(encoding="utf-8")
        self.assertIn(
            'name="credential_reader_runtime",\n            required=True,',
            api,
        )

    def test_companion_security_invalidates_profile_auth_device(self):
        api = (ROOT / "api.py").read_text(encoding="utf-8")
        block = api.split("class AlarmCompanionDeviceSecurityView", 1)[1].split(
            "class AlarmDiscoverDevicesView", 1
        )[0]
        self.assertIn('name="profile_auth_device"', block)
        self.assertIn("required=True", block)
        self.assertIn("async_invalidate_device(native_device_id)", block)

    def test_companion_setup_invalidates_profile_auth_device(self):
        api = (ROOT / "api.py").read_text(encoding="utf-8")
        block = api.split("class AlarmCompanionDeviceSetupView", 1)[1].split(
            "class AlarmCompanionDeviceSecurityView", 1
        )[0]
        self.assertIn('name="profile_auth_device"', block)
        self.assertIn("required=True", block)
        self.assertIn("async_invalidate_device(mobile_device_id)", block)

    def _migration_recovery_view(self):
        """The real view, wrapped for Config Lock the way api.py registers it."""
        tree = ast.parse((ROOT / "api.py").read_text(encoding="utf-8"))
        name = "AlarmStorageMigrationRecoveryRemoveView"
        view = next(node for node in tree.body if isinstance(node, ast.ClassDef) and node.name == name)
        registration = next(
            node for node in ast.walk(tree)
            if isinstance(node, ast.Call) and getattr(node.func, "id", "") == "register"
            and getattr(node.args[0], "id", "") == name
        )

        async def json_object(request):
            return await request.json()

        namespace = {
            "HomeAssistantView": object,
            "_require_admin_session": lambda _request: None,
            "_request_json_object": json_object,
            "_error": lambda message, status=400: config_lock._json({"error": message}, status=status),
            "_get_storage": lambda hass: hass.data["home_alarm"]["storage"],
            "_no_cache_json": config_lock._json,
            "defer_post_commit": config_lock.defer_post_commit,
        }
        exec(compile(ast.Module([view], []), "api.py", "exec"), namespace)
        protect = {item.arg: ast.literal_eval(item.value) for item in registration.keywords}
        return config_lock.wrap_config_lock_view_class(namespace[name], **protect)()

    def test_migration_recovery_remove_deletes_and_reports_the_real_result(self):
        path = "/api/home_alarm/storage_health/migration_recovery/remove"
        body = {
            "confirmation": "REMOVE MIGRATION RECOVERY",
            "panel_write_contract": 1, "operation_id": "remove-recovery-1", "base_revision": 0,
        }
        in_use = ValueError("storage_migration_recovery_in_use")
        for outcome, status, field in (
            (True, 200, ("removed", True)),
            (False, 200, ("removed", False)),
            (in_use, 409, ("error", "storage_migration_recovery_in_use")),
        ):
            with self.subTest(outcome=outcome):
                request = FakeRequest(dict(body), path=path)
                storage = request.app["hass"].data["home_alarm"]["storage"]
                calls = []

                async def remove():
                    calls.append(outcome)
                    if isinstance(outcome, Exception):
                        raise outcome
                    return outcome

                storage.remove_storage_migration_recovery = remove
                view = self._migration_recovery_view()
                locked = asyncio.run(view.post(request))
                self.assertEqual(423, locked.status)
                self.assertEqual([], calls)
                request._body = {**body, "config_lock_authorization": {"secret": "1234", "method": "auto"}}
                response = asyncio.run(view.post(request))
                self.assertEqual(status, response.status)
                self.assertEqual([outcome], calls)
                self.assertEqual(field[1], json.loads(response.body)[field[0]])

    def test_camera_mutation_maps_validation_status_codes(self):
        api = (ROOT / "api.py").read_text(encoding="utf-8")
        self.assertIn("def _camera_mutation_http_status(code: str) -> int:", api)
        cameras = api.split("class AlarmCamerasView", 1)[1].split(
            "class AlarmGuidedTestView", 1
        )[0]
        self.assertIn(
            "return _error(str(exc), _camera_mutation_http_status(str(exc)))",
            cameras,
        )
        self.assertNotIn("return _error(str(exc), 409)", cameras)
    def test_post_commit_timeout_reports_pending_and_keeps_running(self):
        self.assertEqual(2.0, config_lock.POST_COMMIT_TIMEOUT_SECONDS)

        async def scenario():
            gate = asyncio.Event()
            finished = asyncio.Event()
            events = []

            async def reconcile():
                await gate.wait()
                finished.set()
                raise RuntimeError("late reload failure")

            request = FakeRequest()
            request.app["hass"].bus = types.SimpleNamespace(
                async_fire=lambda event, payload: events.append((event, payload))
            )
            config_lock.defer_post_commit(request, reconcile, name="sensor_alerts")
            previous = config_lock.POST_COMMIT_TIMEOUT_SECONDS
            config_lock.POST_COMMIT_TIMEOUT_SECONDS = 0.01
            try:
                response = await config_lock._run_post_commit_callbacks(
                    request, config_lock._json({"result": "ok"})
                )
            finally:
                config_lock.POST_COMMIT_TIMEOUT_SECONDS = previous
            payload = json.loads(response.body)
            self.assertEqual([], events)
            gate.set()
            await asyncio.wait_for(finished.wait(), 1)
            for _ in range(3):
                await asyncio.sleep(0)
            return payload, events

        with self.assertLogs(config_lock._LOGGER, level="ERROR"):
            payload, events = asyncio.run(scenario())
        self.assertEqual("ok", payload["result"])
        self.assertEqual("pending", payload["runtime_application"]["status"])
        self.assertEqual(
            "pending",
            payload["runtime_application"]["components"]["sensor_alerts"],
        )
        self.assertEqual(
            [("home_alarm_runtime_application", {"component": "sensor_alerts", "status": "failed"})],
            events,
        )

    def test_background_post_commit_returns_scheduled_without_waiting(self):
        async def scenario():
            request = FakeRequest()
            tasks = []
            events = []
            request.app["hass"].bus = types.SimpleNamespace(
                async_fire=lambda event, payload: events.append((event, payload))
            )
            request.app["hass"].async_create_task = (
                lambda coroutine, _name=None: tasks.append(asyncio.create_task(coroutine))
            )
            gate = asyncio.Event()

            async def reconcile():
                await gate.wait()

            config_lock.defer_post_commit(
                request,
                reconcile,
                name="rf_bridge",
                background=True,
            )
            response = await config_lock._run_post_commit_callbacks(
                request,
                config_lock._json({"result": "ok"}),
            )
            payload = json.loads(response.body)
            self.assertEqual("scheduled", payload["runtime_application"]["status"])
            self.assertEqual(
                "scheduled",
                payload["runtime_application"]["components"]["rf_bridge"],
            )
            self.assertEqual([], events)
            gate.set()
            await asyncio.gather(*tasks)
            self.assertEqual("home_alarm_runtime_application", events[0][0])
            self.assertEqual("ok", events[0][1]["status"])

        asyncio.run(scenario())

    def test_rf_rollback_preserves_concurrent_observation_evidence(self):
        class View:
            url = "/api/home_alarm/rf_bridge/sensors/update"

            async def post(self, request):
                storage = request.app["hass"].data["home_alarm"]["storage"]
                rf = storage.data["rf_bridge"]
                rf["settings"]["max_stored_bursts"] = 99
                rf["bursts"].append({"device": "relay", "payload": [{"v": "7"}]})
                rf["paired_sensors"]["door"]["model"] = {"samples": 4}
                return config_lock._json({"error": "injected"}, status=500)

        config_lock.wrap_config_lock_view_class(View)
        request = FakeRequest({
            "panel_write_contract": 1,
            "operation_id": "operation-rf-rollback",
            "base_revision": 0,
            "action": "update",
        }, path="/api/home_alarm/rf_bridge/sensors/update")
        storage = request.app["hass"].data["home_alarm"]["storage"]
        storage.config_lock["enabled"] = False
        storage.data["rf_bridge"] = {
            "settings": {"max_stored_bursts": 20},
            "bursts": [],
            "paired_sensors": {"door": {"name": "Door", "model": {"samples": 3}}},
        }
        response = asyncio.run(View().post(request))
        self.assertEqual(500, response.status)
        rf = storage.data["rf_bridge"]
        self.assertEqual(20, rf["settings"]["max_stored_bursts"])
        self.assertEqual(1, len(rf["bursts"]))
        self.assertEqual({"samples": 4}, rf["paired_sensors"]["door"]["model"])

    def test_device_target_rollback_restores_recipe_projection(self):
        storage = FakeStorage()
        storage.data.update({
            "device_capability_registry": {
                "registered_targets": {"light": {"id": "light", "enabled": True}},
            },
            "resource_lifecycle": {"exclusions": {}},
            "sensor_manager": {
                "action_targets": [{"id": "light", "enabled": True}],
                "recipes": {"alarm_reactions": [{"id": "reaction", "enabled": True}]},
            },
        })
        original = copy.deepcopy(storage.data)
        storage.data["device_capability_registry"]["registered_targets"].pop("light")
        storage.data["sensor_manager"]["action_targets"] = []
        storage.data["sensor_manager"]["recipes"]["alarm_reactions"][0]["enabled"] = False

        config_lock._restore_specialized_snapshot(storage, original, {"devices"})

        self.assertIn(
            "light",
            storage.data["device_capability_registry"]["registered_targets"],
        )
        self.assertEqual(
            [{"id": "light", "enabled": True}],
            storage.data["sensor_manager"]["action_targets"],
        )
        self.assertTrue(
            storage.data["sensor_manager"]["recipes"]["alarm_reactions"][0]["enabled"]
        )

    def test_editing_grant_is_fixed_duration_scoped_and_revocable(self):
        async def scenario():
            request = FakeRequest({
                "action": "unlock", "panel_id": "panel-instance-one",
                "config_lock_authorization": {"secret": "1234"},
            }, path="/api/home_alarm/config/editing_grant")
            response = await config_lock.async_config_editing_grant(request)
            self.assertEqual(200, response.status)
            result = json.loads(response.body)
            storage = request.app["hass"].data["home_alarm"]["storage"]
            persisted = json.dumps(storage.data)
            self.assertNotIn(result["grant"], persisted)
            grants = config_lock._editing_grants(storage)
            original_expiry = next(iter(grants.values()))["expires"]
            request.path = "/api/home_alarm/config/update"
            request._body = {"config_lock_authorization": {
                "grant": result["grant"], "panel_id": "panel-instance-one",
            }}
            self.assertIsNone(await config_lock.async_require_config_change_authorized(request))
            self.assertEqual(original_expiry, next(iter(grants.values()))["expires"])
            request._body["config_lock_authorization"]["panel_id"] = "panel-instance-two"
            self.assertEqual(423, (await config_lock.async_require_config_change_authorized(request)).status)
            request._body["config_lock_authorization"]["panel_id"] = "panel-instance-one"
            request.hass_user.id = "different-admin"
            self.assertEqual(423, (await config_lock.async_require_config_change_authorized(request)).status)
            request.hass_user.id = "ha-admin"
            request.path = "/api/home_alarm/config/editing_grant"
            request._body = {"action": "revoke", "panel_id": "panel-instance-one"}
            self.assertEqual(200, (await config_lock.async_config_editing_grant(request)).status)
            self.assertEqual({}, grants)
        asyncio.run(scenario())

    def test_editing_grant_expires_and_policy_changes_invalidate_it(self):
        async def scenario():
            request = FakeRequest({
                "action": "unlock", "panel_id": "panel-instance-one",
                "config_lock_authorization": {"secret": "1234"},
            }, path="/api/home_alarm/config/editing_grant")
            result = json.loads((await config_lock.async_config_editing_grant(request)).body)
            storage = request.app["hass"].data["home_alarm"]["storage"]
            request.path = "/api/home_alarm/config/update"
            request._body = {"config_lock_authorization": {
                "grant": result["grant"], "panel_id": "panel-instance-one",
            }}
            storage.config_lock["password_hash"] = "changed"
            self.assertEqual(423, (await config_lock.async_require_config_change_authorized(request)).status)
            storage.config_lock["password_hash"] = "set"
            next(iter(storage._config_editing_grants.values()))["expires"] = 0
            self.assertEqual(423, (await config_lock.async_require_config_change_authorized(request)).status)
        asyncio.run(scenario())

    def test_non_authorization_user_edits_do_not_invalidate_grant(self):
        async def scenario():
            request = FakeRequest({
                "action": "unlock", "panel_id": "panel-instance-one",
                "config_lock_authorization": {"secret": "1234"},
            }, path="/api/home_alarm/config/editing_grant")
            result = json.loads((await config_lock.async_config_editing_grant(request)).body)
            storage = request.app["hass"].data["home_alarm"]["storage"]
            storage.data["users"] = [{
                "id": "resident", "name": "Before", "role": "user",
                "enabled": True, "pin_hash": "resident-pin",
            }]
            request.path = "/api/home_alarm/config/update"
            request._body = {"config_lock_authorization": {
                "grant": result["grant"], "panel_id": "panel-instance-one",
            }}
            self.assertIsNone(await config_lock.async_require_config_change_authorized(request))
            storage.data["users"][0]["name"] = "After"
            storage.data["users"][0]["pin_hash"] = "changed-resident-pin"
            self.assertIsNone(await config_lock.async_require_config_change_authorized(request))
            storage.data["users"].append({
                "id": "new-admin", "role": "admin", "enabled": True,
                "pin_hash": "admin-pin",
            })
            self.assertEqual(423, (await config_lock.async_require_config_change_authorized(request)).status)
        asyncio.run(scenario())

    def test_wrapped_lifecycle_preview_and_apply_reuse_one_transaction_lock(self):
        class CountingLock:
            def __init__(self):
                self.lock = asyncio.Lock()
                self.acquisitions = 0

            async def __aenter__(self):
                self.acquisitions += 1
                await self.lock.acquire()
                return self

            async def __aexit__(self, *_args):
                self.lock.release()

        class LifecycleStorage(FakeStorage):
            def __init__(self):
                super().__init__()
                self._config_transaction_lock = CountingLock()
                self.config_lock["enabled"] = False
                self.data = {"resource_lifecycle": {"version": 1}}
                self.save_count = 0

            async def save(self, **_kwargs):
                self.save_count += 1

        class PreviewView:
            async def post(self, request):
                storage = request.app["hass"].data["home_alarm"]["storage"]
                async with config_lock.config_lock_transaction(request, storage):
                    return config_lock._json({"preview": dict(storage.data)})

        class ApplyView:
            async def post(self, request):
                storage = request.app["hass"].data["home_alarm"]["storage"]
                async with config_lock.config_lock_transaction(request, storage):
                    storage.data["applied"] = True
                    await storage.save()
                    return config_lock._json({"ok": True})

        async def exercise():
            storage = LifecycleStorage()
            preview_request = FakeRequest({})
            preview_request.app["hass"].data["home_alarm"]["storage"] = storage
            before = copy.deepcopy(storage.data)
            config_lock.wrap_config_lock_view_class(PreviewView)
            preview_response = await asyncio.wait_for(PreviewView().post(preview_request), timeout=0.2)
            self.assertEqual(preview_response.status, 200)
            self.assertEqual(before, storage.data)
            self.assertEqual(storage._config_transaction_lock.acquisitions, 1)

            apply_request = FakeRequest({})
            apply_request.app["hass"].data["home_alarm"]["storage"] = storage
            config_lock.wrap_config_lock_view_class(ApplyView)
            apply_response = await asyncio.wait_for(ApplyView().post(apply_request), timeout=0.2)
            self.assertEqual(apply_response.status, 200)
            self.assertTrue(storage.data["applied"])
            self.assertEqual(storage.save_count, 1)
            self.assertEqual(storage._config_transaction_lock.acquisitions, 2)

        asyncio.run(exercise())

    def test_http_authorization_bookkeeping_keeps_concurrent_activity(self):
        class FailingStorage(FakeStorage):
            def __init__(self):
                super().__init__()
                self.data["config_lock"] = copy.deepcopy(self.config_lock)

            def get_config_lock(self):
                return self.data["config_lock"]

            async def save(self, **_kwargs):
                day = "2099-01-01"
                self.data.setdefault("user_activity_log", {}).setdefault(day, []).append(
                    {"ts": f"{day}T00:00:00.000Z", "action": "concurrent_user_activity"}
                )
                raise OSError("storage unavailable")

        request = FakeRequest({
            "config_lock_authorization": {
                "secret": "wrong",
                "method": "password",
            },
        })
        storage = FailingStorage()
        request.app["hass"].data["home_alarm"]["storage"] = storage
        before_lock = copy.deepcopy(storage.data["config_lock"])
        with self.assertRaisesRegex(OSError, "storage unavailable"):
            asyncio.run(
                config_lock.async_require_config_change_authorized(
                    request, "test_action"
                )
            )
        self.assertEqual(before_lock, storage.data["config_lock"])
        concurrent = storage.data["user_activity_log"].get("2099-01-01") or []
        self.assertEqual(
            [{"ts": "2099-01-01T00:00:00.000Z", "action": "concurrent_user_activity"}],
            concurrent,
        )
        self.assertFalse(
            any(
                entry.get("action") == "config_lock_failed_authorization"
                for entries in storage.data["user_activity_log"].values()
                for entry in entries
            )
        )

    def test_esphome_session_invalidate_post_commit_is_required(self):
        api = (ROOT / "api.py").read_text(encoding="utf-8")
        lifecycle = api.split("async def reconcile_lifecycle_runtime():", 1)[1].split(
            "return _no_cache_json(", 1
        )[0]
        device = api.split("async def reconcile_device_runtime():", 1)[1].split(
            "return _no_cache_json(", 1
        )[0]
        self.assertIn('name="esphome_manager",\n                required=True,', lifecycle)
        self.assertIn('name="esphome_manager",\n            required=True,', device)

    def test_http_authorization_bookkeeping_rolls_back_on_failed_save(self):
        class FailingStorage(FakeStorage):
            def __init__(self):
                super().__init__()
                self.data["config_lock"] = copy.deepcopy(self.config_lock)

            def get_config_lock(self):
                return self.data["config_lock"]

            async def save(self, **_kwargs):
                raise OSError("storage unavailable")

        request = FakeRequest({
            "config_lock_authorization": {
                "secret": "wrong",
                "method": "password",
            },
        })
        storage = FailingStorage()
        request.app["hass"].data["home_alarm"]["storage"] = storage
        before = copy.deepcopy(storage.data)
        with self.assertRaisesRegex(OSError, "storage unavailable"):
            asyncio.run(
                config_lock.async_require_config_change_authorized(
                    request, "test_action"
                )
            )
        self.assertEqual(before, storage.data)

    def test_http_authorization_bookkeeping_rolls_back_on_cancellation(self):
        class CancelledStorage(FakeStorage):
            def __init__(self):
                super().__init__()
                self.data["config_lock"] = copy.deepcopy(self.config_lock)

            def get_config_lock(self):
                return self.data["config_lock"]

            async def save(self, **_kwargs):
                raise asyncio.CancelledError()

        request = FakeRequest({
            "config_lock_authorization": {
                "secret": "wrong",
                "method": "password",
            },
        })
        storage = CancelledStorage()
        request.app["hass"].data["home_alarm"]["storage"] = storage
        before = copy.deepcopy(storage.data)
        with self.assertRaises(asyncio.CancelledError):
            asyncio.run(
                config_lock.async_require_config_change_authorized(
                    request, "test_action"
                )
            )
        self.assertEqual(before, storage.data)

    def test_service_authorization_bookkeeping_rolls_back_on_failed_save(self):
        class FailingStorage(FakeStorage):
            def __init__(self):
                super().__init__()
                self.data["config_lock"] = copy.deepcopy(self.config_lock)

            def get_config_lock(self):
                return self.data["config_lock"]

            async def save(self, **_kwargs):
                raise OSError("storage unavailable")

        storage = FailingStorage()
        before = copy.deepcopy(storage.data)
        hass_user = types.SimpleNamespace(id="ha-admin", name="Admin", is_admin=True)

        class Auth:
            async def async_get_user(self, _user_id):
                return hass_user

        hass = types.SimpleNamespace(auth=Auth())
        call = types.SimpleNamespace(
            context=types.SimpleNamespace(user_id="ha-admin"),
            data={"config_lock_secret": "1234", "config_lock_method": "admin_pin"},
        )
        with self.assertRaisesRegex(OSError, "storage unavailable"):
            asyncio.run(
                config_lock.async_require_service_config_change_authorized(
                    hass, call, storage, "service:test"
                )
            )
        self.assertEqual(before, storage.data)

    def test_missing_authorization_returns_locked_response(self):
        request = FakeRequest({"section": "ui", "data": {"language": "en"}})
        response = asyncio.run(config_lock.async_require_config_change_authorized(request, "test_action"))

        self.assertEqual(response.status, 423)

    def test_admin_pin_authorizes_one_change(self):
        request = FakeRequest({
            "section": "ui",
            "data": {"language": "en"},
            "config_lock_authorization": {"secret": "1234", "method": "admin_pin"},
        })
        storage = request.app["hass"].data["home_alarm"]["storage"]
        response = asyncio.run(config_lock.async_require_config_change_authorized(request, "test_action"))

        self.assertIsNone(response)
        self.assertTrue(storage.saved)
        self.assertEqual(storage.config_lock["failed_attempts"], 0)
        self.assertEqual(storage.config_lock["last_authorized_action"], "test_action")

    def test_sos_clear_keeps_existing_incident_security_exception(self):
        request = FakeRequest({"section": "security_sos_clear", "data": {}})
        response = asyncio.run(config_lock.async_require_config_change_authorized(request, "sos_clear"))

        self.assertIsNone(response)

    def test_invalid_secret_records_failure_and_locks_out_after_limit(self):
        request = FakeRequest({
            "section": "ui",
            "data": {"language": "en"},
            "config_lock_authorization": {"secret": "wrong", "method": "password"},
        })
        storage = request.app["hass"].data["home_alarm"]["storage"]
        storage.config_lock["failed_attempts"] = config_lock.MAX_FAILED_ATTEMPTS - 1
        response = asyncio.run(config_lock.async_require_config_change_authorized(request, "test_action"))

        self.assertEqual(response.status, 403)
        self.assertTrue(storage.saved)
        self.assertIsNotNone(storage.config_lock["lockout_until"])


    def test_non_admin_is_rejected_before_secret_verification_or_lockout_mutation(self):
        request = FakeRequest({
            "config_lock_authorization": {"secret": "wrong", "method": "password"},
        })
        request.hass_user.is_admin = False
        storage = request.app["hass"].data["home_alarm"]["storage"]
        response = asyncio.run(config_lock.async_require_config_change_authorized(request, "test_action"))
        self.assertEqual(response.status, 403)
        self.assertFalse(storage.saved)
        self.assertEqual(storage.config_lock["failed_attempts"], 0)

    def test_missing_storage_fails_closed_for_admin(self):
        request = FakeRequest({})
        request.app["hass"].data["home_alarm"].pop("storage")
        response = asyncio.run(config_lock.async_require_config_change_authorized(request, "test_action"))
        self.assertEqual(response.status, 503)

    def test_naive_fractional_lockout_timestamp_is_utc_and_rounded_up(self):
        self.assertEqual(config_lock._seconds_until("2026-06-03T12:00:01.100000"), 2)

    def test_service_authorization_requires_ha_admin_before_checking_secret(self):
        storage = FakeStorage()
        hass_user = types.SimpleNamespace(id="ha-user", name="HA User", is_admin=False)

        class Auth:
            async def async_get_user(self, _user_id):
                return hass_user

        hass = types.SimpleNamespace(auth=Auth())
        call = types.SimpleNamespace(
            context=types.SimpleNamespace(user_id="ha-user"),
            data={"config_lock_secret": "wrong"},
        )
        with self.assertRaisesRegex(Exception, "administrator permission"):
            asyncio.run(config_lock.async_require_service_config_change_authorized(hass, call, storage, "service:test"))
        self.assertFalse(storage.saved)
        self.assertEqual(storage.config_lock["failed_attempts"], 0)

    def test_service_authorization_accepts_admin_pin(self):
        storage = FakeStorage()
        hass_user = types.SimpleNamespace(id="ha-admin", name="HA Admin", is_admin=True)

        class Auth:
            async def async_get_user(self, _user_id):
                return hass_user

        hass = types.SimpleNamespace(auth=Auth())
        call = types.SimpleNamespace(
            context=types.SimpleNamespace(user_id="ha-admin"),
            data={"config_lock_secret": "1234", "config_lock_method": "admin_pin"},
        )
        asyncio.run(config_lock.async_require_service_config_change_authorized(hass, call, storage, "service:test"))
        self.assertTrue(storage.saved)
        self.assertEqual(storage.config_lock["last_authorized_action"], "service:test")

    def test_trusted_service_caller_accepts_system_context(self):
        hass = types.SimpleNamespace(auth=None)
        call = types.SimpleNamespace(
            context=types.SimpleNamespace(user_id=None),
            data={},
        )
        asyncio.run(
            config_lock.async_require_trusted_service_caller(
                hass, call, "service:test"
            )
        )

    def test_trusted_service_caller_accepts_admin_and_rejects_regular_user(self):
        class Auth:
            def __init__(self):
                self.is_admin = True

            async def async_get_user(self, user_id):
                return types.SimpleNamespace(id=user_id, is_admin=self.is_admin)

        auth = Auth()
        hass = types.SimpleNamespace(auth=auth)
        call = types.SimpleNamespace(
            context=types.SimpleNamespace(user_id="ha-user"),
            data={},
        )
        asyncio.run(
            config_lock.async_require_trusted_service_caller(
                hass, call, "service:test"
            )
        )
        auth.is_admin = False
        with self.assertRaisesRegex(Exception, "administrator permission"):
            asyncio.run(
                config_lock.async_require_trusted_service_caller(
                    hass, call, "service:test"
                )
            )

    def test_protected_view_holds_shared_transaction_through_handler(self):
        class View:
            url = "/api/home_alarm/test"

            async def post(self, request):
                storage = request.app["hass"].data["home_alarm"]["storage"]
                self.lock_seen = storage._config_transaction_lock.locked()
                self.flag_seen = request.get("home_alarm_config_lock_transaction_held")
                return "ok"

        config_lock.wrap_config_lock_view_class(View)
        request = FakeRequest({
            "config_lock_secret": "1234",
            "config_lock_method": "admin_pin",
        }, path="/api/home_alarm/test")
        view = View()
        result = asyncio.run(view.post(request))
        self.assertEqual(result, "ok")
        self.assertTrue(view.lock_seen)
        self.assertTrue(view.flag_seen)
        self.assertFalse(request.get("home_alarm_config_lock_transaction_held", False))

    def test_protected_view_rolls_back_uncommitted_exception_mutation(self):
        class View:
            url = "/api/home_alarm/test-rollback"

            async def post(self, request):
                storage = request.app["hass"].data["home_alarm"]["storage"]
                storage.data["partial"] = {"enabled": True}
                raise RuntimeError("injected write failure")

        config_lock.wrap_config_lock_view_class(View)
        request = FakeRequest({}, path="/api/home_alarm/test-rollback")
        storage = request.app["hass"].data["home_alarm"]["storage"]
        storage.config_lock["enabled"] = False
        before = dict(storage.data)
        response = asyncio.run(View().post(request))
        payload = json.loads(response.text)
        self.assertEqual(response.status, 500)
        self.assertEqual(payload["code"], "configuration_update_failed")
        self.assertTrue(payload["rolled_back"])
        self.assertTrue(payload["retryable"])
        self.assertFalse(payload["committed"])
        self.assertEqual(len(payload["correlation_id"]), 12)
        self.assertNotIn("injected write failure", response.text)
        self.assertEqual(storage.data, before)

    def test_protected_view_rolls_back_uncommitted_error_response(self):
        class View:
            url = "/api/home_alarm/test-error-rollback"

            async def post(self, request):
                storage = request.app["hass"].data["home_alarm"]["storage"]
                storage.data["partial"] = True
                return config_lock._json({"ok": False}, status=400)

        config_lock.wrap_config_lock_view_class(View)
        request = FakeRequest({}, path="/api/home_alarm/test-error-rollback")
        storage = request.app["hass"].data["home_alarm"]["storage"]
        storage.config_lock["enabled"] = False
        response = asyncio.run(View().post(request))
        self.assertEqual(response.status, 400)
        self.assertNotIn("partial", storage.data)

    def test_exempt_actions_skip_config_lock_authorization(self):
        class View:
            url = "/api/home_alarm/credential_readers"
            config_lock_exempt_actions = frozenset({"discover_esphome_readers"})

            async def post(self, request):
                self.ran = True
                return "ok"

        config_lock.wrap_config_lock_view_class(View)
        request = FakeRequest({"action": "discover_esphome_readers"})
        storage = request.app["hass"].data["home_alarm"]["storage"]
        storage.config_lock["enabled"] = True
        view = View()
        result = asyncio.run(view.post(request))
        self.assertEqual(result, "ok")
        self.assertTrue(view.ran)

    def test_non_exempt_actions_still_require_config_lock(self):
        class View:
            url = "/api/home_alarm/credential_readers"
            config_lock_exempt_actions = frozenset({"discover_esphome_readers"})

            async def post(self, request):
                self.ran = True
                return "ok"

        config_lock.wrap_config_lock_view_class(View)
        request = FakeRequest({"action": "register_esphome_reader"})
        view = View()
        response = asyncio.run(view.post(request))
        self.assertEqual(response.status, 423)
        self.assertFalse(getattr(view, "ran", False))

    def test_flat_authorization_honors_explicit_method(self):
        request = FakeRequest({
            "config_lock_secret": "secret-password",
            "config_lock_method": "password",
        })
        response = asyncio.run(
            config_lock.async_require_config_change_authorized(request, "test_action")
        )
        self.assertIsNone(response)
        storage = request.app["hass"].data["home_alarm"]["storage"]
        entries = next(iter(storage.data["user_activity_log"].values()))
        self.assertEqual(entries[-1]["method"], "password")

    def test_an_app_password_works_only_when_the_app_asks_for_it(self):
        async def find(password):
            return {"id": "admin", "name": "Admin", "role": "admin"} if password == "admin password" else None

        def authorize(secret, **extra):
            return asyncio.run(config_lock.async_authorize_config_lock_secret(
                storage, secret, "admin_pin", "mobile_test", **extra))
        storage = FakeStorage()
        # A panel request never passes the finder.
        self.assertFalse(authorize("admin password")["ok"])
        result = authorize("admin password", find_admin_by_password=find)
        self.assertEqual((result["ok"], result["method"]), (True, "admin_password"))
        self.assertEqual(storage.config_lock["failed_attempts"], 0)
        # The lock's own password isn't an administrator's.
        self.assertFalse(authorize("secret-password", find_admin_by_password=find)["ok"])
        for _ in range(config_lock.MAX_FAILED_ATTEMPTS):
            result = authorize("wrong password", find_admin_by_password=find)
        self.assertEqual(result["error"], "config_lock_locked_out")
        self.assertEqual(authorize("admin password", find_admin_by_password=find)["error"],
                         "config_lock_locked_out")
        storage = FakeStorage()
        storage.config_lock["unlock_method"] = "password"
        self.assertFalse(authorize("admin password", find_admin_by_password=find)["ok"])

if __name__ == "__main__":
    unittest.main()
