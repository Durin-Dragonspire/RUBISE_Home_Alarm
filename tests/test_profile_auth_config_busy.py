"""A contended private authority must never look like a committed panel edit."""

import ast
import asyncio
from pathlib import Path
import types
import unittest


class ProfileAuthConfigBusyTests(unittest.IsolatedAsyncioTestCase):
    async def test_busy_profile_edit_is_retryable_and_not_reported_committed(self):
        source = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm") / "api.py"
        module = ast.parse(source.read_text(encoding="utf-8"))
        view = next(node for node in module.body
                    if isinstance(node, ast.ClassDef) and node.name == "AlarmConfigUpdateView")
        method = next(node for node in view.body
                      if isinstance(node, ast.AsyncFunctionDef) and node.name == "_post_serialized")
        namespace = {
            "asyncio": asyncio,
            "web": types.SimpleNamespace(json_response=lambda data, status=200: (status, data)),
        }
        exec(compile(ast.Module(body=[method], type_ignores=[]), str(source), "exec"), namespace)

        class BusyError(Exception):
            code = "profile_auth_busy"

        class View:
            async def _post_impl(self, request):
                raise BusyError()

        status, payload = await namespace["_post_serialized"](View(), {}, None, object())
        self.assertEqual(503, status)
        self.assertEqual("profile_auth_busy", payload["code"])
        self.assertIs(True, payload["retryable"])
        self.assertNotIn("committed", payload)
        self.assertNotIn("result", payload)
