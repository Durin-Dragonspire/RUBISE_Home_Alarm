"""RUBISE must not touch what belongs to another integration.

The rules and the reasons are in ``docs/developer/home-assistant-boundaries.md``.
This test reads the syntax tree of every shipped Python file. When it fails, use
the alternative that page gives. Only add an exception here after adding it to
the page's "Accepted Exceptions". In the public repository, which doesn't have that
page, ask in an issue first.

A name or key the test can't work out fails too: write it so that it can.
"""

from __future__ import annotations

import ast
import re
import unittest
from functools import lru_cache
from pathlib import Path

from private_files import private

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")

# Accepted exceptions. Each of these files is on the rules page.
FOREIGN_INTERNALS = {
    ("mobile_camera.py", "homeassistant.components.camera.const"),
    ("mobile_camera_media.py", "homeassistant.components.camera.const"),
    ("mobile_camera_media.py", "homeassistant.components.camera.webrtc"),
    ("mobile_camera_media.py", "homeassistant.components.stream.hls"),
    ("notifications.py", "homeassistant.components.mobile_app.util"),
    ("notification_targets.py", "homeassistant.components.mobile_app.util"),
    ("esphome_manager.py", "homeassistant.components.esphome.const"),
}
FOREIGN_DATA = {("api.py", "lovelace")}
# These find RUBISE's own files in .storage, or measure how large the folder is.
STORAGE_FOLDER = {
    "camera_stills.py": 1, "config_flow.py": 1, "rf_storage.py": 1,
    "storage.py": 1, "storage_layout.py": 1,
}


def _shipped() -> list[Path]:
    """The package itself. A working folder also holds the app, tools and old build output."""
    files, folders = [*ROOT.glob("esphome_components/**/*.py")], [ROOT]
    for folder in folders:
        files += folder.glob("*.py")
        folders += [path.parent for path in folder.glob("*/__init__.py") if path.parent.name != "tests"]
    return sorted(files)


@lru_cache(maxsize=None)
def _constants(path: Path) -> dict[str, str | None]:
    """Module-level names of a file, and the text each one stands for."""
    if not path.is_file():
        return {}
    return _names(ast.parse(path.read_text(encoding="utf-8")), path)


def _imported(node: ast.ImportFrom, path: Path) -> dict[str, str | None]:
    base = path.parent
    for _ in range(node.level - 1):
        base = base.parent
    source = _constants(base.joinpath(*(node.module or "").split(".")).with_suffix(".py"))
    return {alias.asname or alias.name: source.get(alias.name) for alias in node.names}


def _names(tree: ast.Module, path: Path) -> dict[str, str | None]:
    names: dict[str, str | None] = {}
    for node in tree.body:
        if isinstance(node, ast.ImportFrom) and node.level:
            names.update(_imported(node, path))
        elif isinstance(node, ast.Assign):
            for target in node.targets:
                if isinstance(target, ast.Name):
                    names[target.id] = _text(node.value, names)
        elif isinstance(node, ast.AnnAssign) and isinstance(node.target, ast.Name) and node.value:
            names[node.target.id] = _text(node.value, names)
    return names


def _text(node: ast.AST | None, names: dict[str, str | None]) -> str | None:
    """The text an expression starts with, or None when that can't be known."""
    if isinstance(node, ast.Constant) and isinstance(node.value, str):
        return node.value
    if isinstance(node, ast.Name):
        return names.get(node.id)
    if isinstance(node, ast.Attribute) and isinstance(node.value, ast.Name):
        return names.get(node.attr) if node.value.id in {"cls", "self"} else None
    if isinstance(node, ast.JoinedStr) and node.values:
        first = node.values[0]
        return _text(first.value if isinstance(first, ast.FormattedValue) else first, names)
    if isinstance(node, ast.BinOp) and isinstance(node.op, ast.Add):
        return _text(node.left, names)
    return None


def _is_ours(text: str | None) -> bool:
    return bool(text) and re.match(r"_?(home_alarm|rubise)(?![a-z0-9])", text) is not None


def _is_hass(node: ast.AST) -> bool:
    name = node.attr if isinstance(node, ast.Attribute) else getattr(node, "id", "")
    return name in {"hass", "_hass"}


class _Checker(ast.NodeVisitor):
    def __init__(self, name: str, names: dict[str, str | None]) -> None:
        self.name = name
        self.scopes = [dict(names)]
        self.data_names: list[set[str]] = [set()]
        self.problems: list[str] = []
        self.storage_folder = 0

    def report(self, node: ast.AST, rule: str) -> None:
        self.problems.append(f"{self.name}:{node.lineno}: {rule}: {ast.unparse(node)[:120]}")

    def text(self, node: ast.AST | None) -> str | None:
        return _text(node, self.scopes[-1])

    # Scopes: a name can be set inside a function or a class.
    def _scoped(self, node) -> None:
        names = dict(self.scopes[-1])
        for child in ast.walk(node):
            targets: list[tuple[ast.AST, ast.AST]] = []
            if isinstance(child, ast.ImportFrom) and child.level:
                names.update(_imported(child, ROOT / self.name))
            if isinstance(child, ast.Assign):
                targets = [(target, child.value) for target in child.targets]
            elif isinstance(child, ast.For) and isinstance(child.iter, (ast.Tuple, ast.List)):
                targets = [(child.target, item) for item in child.iter.elts]
            for target, value in targets:
                pairs = (
                    zip(target.elts, value.elts)
                    if isinstance(target, ast.Tuple) and isinstance(value, ast.Tuple)
                    else [(target, value)]
                )
                for one, its_value in pairs:
                    if isinstance(one, ast.Name) and (text := _text(its_value, names)):
                        names[one.id] = text
        self.scopes.append(names)
        self.data_names.append(set(self.data_names[-1]))
        self.generic_visit(node)
        self.scopes.pop()
        self.data_names.pop()

    visit_FunctionDef = visit_AsyncFunctionDef = visit_ClassDef = _scoped

    def is_data(self, node: ast.AST) -> bool:
        """Whether this is the hass.data dictionary itself."""
        if isinstance(node, ast.Attribute):
            return node.attr == "data" and _is_hass(node.value)
        if isinstance(node, ast.Name):
            return node.id in self.data_names[-1]
        if isinstance(node, ast.BoolOp):
            return any(self.is_data(value) for value in node.values)
        if isinstance(node, ast.IfExp):
            return self.is_data(node.body) or self.is_data(node.orelse)
        if isinstance(node, ast.Call) and isinstance(node.func, ast.Name):
            if node.func.id == "getattr":
                return (
                    len(node.args) > 1 and _is_hass(node.args[0])
                    and self.text(node.args[1]) == "data"
                )
            return bool(node.args) and node.func.id in {"_dict", "dict"} and self.is_data(node.args[0])
        return False

    def visit_Assign(self, node: ast.Assign) -> None:
        if self.is_data(node.value):
            self.data_names[-1] |= {t.id for t in node.targets if isinstance(t, ast.Name)}
        self.generic_visit(node)

    def check_key(self, node: ast.AST, key: ast.AST) -> None:
        text = self.text(key)
        if not _is_ours(text) and (self.name, text) not in FOREIGN_DATA:
            self.report(node, "another integration's hass.data")

    def visit_Subscript(self, node: ast.Subscript) -> None:
        if self.is_data(node.value):
            self.check_key(node, node.slice)
        self.generic_visit(node)

    def visit_Call(self, node: ast.Call) -> None:
        function = node.func
        if isinstance(function, ast.Attribute):
            owner = function.value
            if function.attr in {"async_register", "register", "async_remove", "remove"} and (
                getattr(owner, "attr", getattr(owner, "id", "")) == "services"
            ):
                if not node.args or self.text(node.args[0]) != "home_alarm":
                    self.report(node, "an action outside home_alarm")
            if self.is_data(owner) and node.args:
                self.check_key(node, node.args[0])
        called = getattr(function, "attr", getattr(function, "id", ""))
        if called in {"async_register_admin_service", "async_register_platform_entity_service"}:
            if len(node.args) < 2 or self.text(node.args[1]) != "home_alarm":
                self.report(node, "an action outside home_alarm")
        if called in {"Store", "DurableStore"}:
            key = node.args[2] if len(node.args) > 2 else next(
                (word.value for word in node.keywords if word.arg == "key"), None
            )
            if not _is_ours(self.text(key)):
                self.report(node, "another integration's storage file")
        self.generic_visit(node)

    def visit_Constant(self, node: ast.Constant) -> None:
        if isinstance(node.value, str) and re.search(r"(^|[/\\])\.storage($|[/\\])", node.value):
            self.storage_folder += 1
            if self.storage_folder > STORAGE_FOLDER.get(self.name, 0):
                self.report(node, "a path into .storage")

    def visit_ImportFrom(self, node: ast.ImportFrom) -> None:
        module = node.module or ""
        if not node.level and module.split(".")[0] in {"homeassistant", "custom_components"}:
            for alias in node.names:
                if alias.name.startswith("_") and not alias.name.startswith("__"):
                    self.report(node, "a private name")
            self.check_module(node, module)

    def visit_Import(self, node: ast.Import) -> None:
        for alias in node.names:
            self.check_module(node, alias.name)

    def check_module(self, node: ast.AST, module: str) -> None:
        inside = module.startswith("homeassistant.components.") and module.count(".") > 2
        if (inside or module.startswith("custom_components")) and (
            (self.name, module) not in FOREIGN_INTERNALS
        ):
            self.report(node, "another integration's internals")


def check(source: str, name: str = "example.py") -> list[str]:
    tree = ast.parse(source)
    checker = _Checker(name, _names(tree, ROOT / name))
    checker.visit(tree)
    return checker.problems


class IntegrationBoundaryTests(unittest.TestCase):
    def test_shipped_code_stays_inside_its_own_boundaries(self):
        files = _shipped()
        self.assertGreater(len(files), 100)
        problems = []
        for path in files:
            name = path.relative_to(ROOT).as_posix()
            problems += check(path.read_text(encoding="utf-8"), name)
        self.assertEqual([], problems, "\nRUBISE may not touch what belongs to another integration:\n" + "\n".join(problems))

    def test_every_exception_is_still_used_and_explained(self):
        rules = private("docs/developer/home-assistant-boundaries.md").read_text(encoding="utf-8").split("## Accepted Exceptions", 1)[1]
        sources = {
            name: (ROOT / name).read_text(encoding="utf-8")
            for name in {name for name, _ in FOREIGN_INTERNALS | FOREIGN_DATA}
        }
        for name, module in FOREIGN_INTERNALS:
            with self.subTest(file=name, module=module):
                self.assertIn(module, sources[name])
                self.assertIn(f"`{name}`", rules)
                self.assertIn(module.removeprefix("homeassistant.components."), rules)
        for name, key in FOREIGN_DATA:
            self.assertIn(f"`{name}`", rules)
            self.assertIn(f'hass.data["{key}"]', rules)

    def test_the_mistakes_of_1_0_1_are_caught(self):
        examples = {
            "an action outside home_alarm": [
                'ESPHOME_DOMAIN = "esphome"\n'
                "def f(self, service, handler):\n"
                "    self.hass.services.async_register(ESPHOME_DOMAIN, service, handler)\n",
                'def f(hass):\n    hass.services.async_remove("esphome", "x")\n',
                "def f(hass, domain):\n    hass.services.async_register(domain, 'x', None)\n",
            ],
            "another integration's storage file": [
                'def f(hass, entry_id):\n    return Store(hass, 1, f"esphome.{entry_id}")\n',
                'def f(hass):\n    return Store(hass, 1, "lovelace_resources")\n',
                "def f(hass, key):\n    return Store(hass, 1, key)\n",
            ],
            "another integration's hass.data": [
                "def f(self, stream):\n"
                '    self.hass.data["stream"]["streams"].remove(stream)\n',
                "def f(hass):\n    return hass.data.get('tag')\n",
                "def f(hass):\n"
                "    data = getattr(hass, 'data', {})\n"
                "    return data.get('esphome')\n",
                "from homeassistant.components.tag import DOMAIN as TAG\n"
                "def f(hass):\n    return hass.data[TAG]\n",
            ],
            "a path into .storage": [
                'def f(hass):\n    return open(hass.config.path(".storage", "core.config"))\n',
                'PATH = "/config/.storage/lovelace"\n',
            ],
            "another integration's internals": [
                "from homeassistant.components.stream.const import ATTR_STREAMS\n",
                "import homeassistant.components.esphome.entry_data\n",
                "def f():\n    from custom_components.hacs import base\n",
            ],
            "a private name": [
                "from homeassistant.helpers.storage import _StoreManager\n",
            ],
        }
        for rule, sources in examples.items():
            for source in sources:
                with self.subTest(source=source):
                    problems = check(source)
                    self.assertEqual(1, len(problems), problems)
                    self.assertIn(rule, problems[0])

    def test_allowed_code_passes(self):
        self.assertEqual([], check(
            'DOMAIN = "home_alarm"\n'
            "class A:\n"
            '    KEY = "home_alarm.things"\n'
            "    def f(self, hass, node):\n"
            '        hass.services.async_register(DOMAIN, f"{node}_x", None)\n'
            '        hass.services.async_call("esphome", f"{node}_x", {})\n'
            "        return Store(hass, 1, self.KEY), hass.data[DOMAIN], hass.data.get(DOMAIN)\n"
        ))

    def test_a_name_that_only_looks_like_ours_is_not_ours(self):
        for text in ("home_alarm2.x", "home_alarmo", "", None):
            self.assertFalse(_is_ours(text))


if __name__ == "__main__":
    unittest.main()
