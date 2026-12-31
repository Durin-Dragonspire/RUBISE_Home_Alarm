from __future__ import annotations

import ast
import asyncio
from pathlib import Path
import unittest


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
MODULE_PATHS = (ROOT / "api.py", ROOT / "rf_bridge" / "views.py")


def _load_request_parser(path: Path):
    tree = ast.parse(path.read_text(encoding="utf-8"))
    helper = next(
        node
        for node in tree.body
        if isinstance(node, ast.AsyncFunctionDef)
        and node.name == "_request_json_object"
    )
    namespace: dict = {}
    exec(
        compile(
            ast.fix_missing_locations(ast.Module(body=[helper], type_ignores=[])),
            str(path),
            "exec",
        ),
        namespace,
    )
    return namespace["_request_json_object"]


class _Request:
    def __init__(self, payload=None, error: Exception | None = None):
        self.payload = payload
        self.error = error

    async def json(self):
        if self.error is not None:
            raise self.error
        return self.payload


class ApiJsonObjectContractTests(unittest.TestCase):
    def test_object_parser_accepts_only_json_objects(self):
        for path in MODULE_PATHS:
            parser = _load_request_parser(path)
            with self.subTest(module=path.name, payload="object"):
                self.assertEqual(asyncio.run(parser(_Request({"ok": True}))), {"ok": True})
            for payload in ([], "text", 1, True, None):
                with self.subTest(module=path.name, payload=payload):
                    with self.assertRaisesRegex(ValueError, "must be an object"):
                        asyncio.run(parser(_Request(payload)))

    def test_transport_parser_errors_remain_distinct_from_shape_errors(self):
        for path in MODULE_PATHS:
            parser = _load_request_parser(path)
            with self.subTest(module=path.name):
                with self.assertRaises(RuntimeError):
                    asyncio.run(parser(_Request(error=RuntimeError("decode failed"))))

    def test_every_route_reader_uses_the_guarded_parser_and_handles_failure(self):
        for path in MODULE_PATHS:
            tree = ast.parse(path.read_text(encoding="utf-8"))
            parents = {}
            for node in ast.walk(tree):
                for child in ast.iter_child_nodes(node):
                    parents[child] = node

            raw_json_awaits = []
            unguarded_helper_awaits = []
            for node in ast.walk(tree):
                if not isinstance(node, ast.Await) or not isinstance(node.value, ast.Call):
                    continue
                function = node.value.func
                if isinstance(function, ast.Attribute) and function.attr == "json":
                    raw_json_awaits.append(node.lineno)
                    continue
                if not (
                    isinstance(function, ast.Name)
                    and function.id == "_request_json_object"
                ):
                    continue
                current = node
                guarded = False
                while current in parents:
                    current = parents[current]
                    if isinstance(current, ast.Try):
                        guarded = True
                        break
                    if isinstance(current, (ast.FunctionDef, ast.AsyncFunctionDef)):
                        break
                if not guarded:
                    unguarded_helper_awaits.append(node.lineno)

            with self.subTest(module=str(path.relative_to(ROOT))):
                self.assertEqual(len(raw_json_awaits), 1, raw_json_awaits)
                self.assertEqual(unguarded_helper_awaits, [])


if __name__ == "__main__":
    unittest.main()
