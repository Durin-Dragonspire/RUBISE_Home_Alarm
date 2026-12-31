from __future__ import annotations

import ast
import logging
import sys
import types
import unittest
from pathlib import Path
from unittest.mock import AsyncMock


class RoleReviewApiTests(unittest.IsolatedAsyncioTestCase):
    async def test_review_forwards_exact_request_and_epoch_after_admin_check(self):
        await self._exercise(authorized=True)

    async def test_non_admin_cannot_dispatch_review(self):
        await self._exercise(authorized=False)

    async def _exercise(self, *, authorized):
        source = ((Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm") / "api.py").read_text(encoding="utf-8")
        node = next(item for item in ast.parse(source).body
                    if isinstance(item, ast.ClassDef) and item.name == "AlarmMobileAppDevicesManageView")
        manager = types.SimpleNamespace(async_admin_manage=AsyncMock(return_value={"target_ids": ["target"]}))
        module = types.ModuleType("_role_review_test.mobile_device_manager")
        module.MobileDeviceManager = lambda *_: manager
        module.MobileDeviceError = type("MobileDeviceError", (Exception,), {})
        previous = sys.modules.get(module.__name__)
        sys.modules[module.__name__] = module
        self.addCleanup(lambda: sys.modules.pop(module.__name__, None) if previous is None
                        else sys.modules.__setitem__(module.__name__, previous))
        invalidated = []
        body = {"action": "deny_role_request", "mobile_device_ids": ["device"],
                "role_request_id": "review-1", "base_security_epoch": 7, "confirmed": True}
        namespace = {
            "__name__": "_role_review_test.api", "__package__": "_role_review_test",
            "HomeAssistantView": object,
            "DOMAIN": "home_alarm",
            "_LOGGER": logging.getLogger("role-review-test"),
            "_require_admin_session": lambda _: None if authorized else "forbidden",
            "_get_storage": lambda _: object(),
            "_request_json_object": AsyncMock(return_value=body),
            "_audit_actor_from_request": lambda *_, **__: {"id": "admin"},
            "secure_action_registry": lambda _: types.SimpleNamespace(invalidate_target=invalidated.append),
            "_no_cache_json": lambda value: value,
            "_companion_device_catalog": lambda _: [],
            "_mobile_app_device_catalog": lambda *_, **__: [],
        }
        exec(compile(ast.Module(body=[node], type_ignores=[]), "api.py", "exec"), namespace)
        request = types.SimpleNamespace(app={"hass": types.SimpleNamespace(data={"home_alarm": {}})})
        result = await namespace[node.name]()._post_locked(request)
        if not authorized:
            self.assertEqual("forbidden", result)
            manager.async_admin_manage.assert_not_awaited()
            self.assertEqual([], invalidated)
        else:
            kwargs = manager.async_admin_manage.await_args.kwargs
            self.assertEqual("review-1", kwargs["role_request_id"])
            self.assertEqual(7, kwargs["base_security_epoch"])
            self.assertEqual("deny_role_request", kwargs["action"])
            self.assertTrue(kwargs["confirmed"])
            self.assertEqual(["target"], invalidated)
            self.assertEqual("ok", result["result"])


if __name__ == "__main__":
    unittest.main()
