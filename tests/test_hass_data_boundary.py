"""RUBISE keeps out of what other integrations store in ``hass.data``.

Every integration shares that dictionary, but each entry belongs to the one that
made it and can change in any Home Assistant release. The HACS review of 1.0.1
turned the integration down over this. The rules, and what to use instead, are in
``docs/developer/home-assistant-boundaries.md``. The public repository doesn't have
that page: ask in an issue there.

The test reads the syntax tree of every shipped Python file. It has to see that a
key is RUBISE's own: a key it can't work out fails, and so does handing the whole
dictionary to something else.
"""

from __future__ import annotations

import ast
import re
import unittest
from functools import lru_cache
from pathlib import Path

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
# The page above has to say why before anything is added here.
ACCEPTED = {("api.py", "lovelace")}
KEYED = {"get", "pop", "setdefault", "__getitem__", "__contains__"}


def shipped() -> list[Path]:
    """The integration's own package. Tools and tests around it aren't part of it."""
    files, folders = [], [ROOT]
    for folder in folders:
        files += folder.glob("*.py")
        folders += [path.parent for path in folder.glob("*/__init__.py") if path.parent.name != "tests"]
    return sorted(files)


@lru_cache(maxsize=None)
def constants(path: Path) -> dict[str, str]:
    return texts(ast.parse(path.read_text(encoding="utf-8")).body, path, {}) if path.is_file() else {}


def text_of(node: ast.AST | None, known: dict[str, str]) -> str | None:
    """The text an expression starts with, or None when that can't be known."""
    if isinstance(node, ast.Constant):
        return node.value if isinstance(node.value, str) else None
    if isinstance(node, ast.Name):
        return known.get(node.id)
    if isinstance(node, ast.Attribute) and getattr(node.value, "id", "") in {"self", "cls"}:
        return known.get(node.attr)
    if isinstance(node, ast.JoinedStr) and node.values:
        first = node.values[0]
        return text_of(first.value if isinstance(first, ast.FormattedValue) else first, known)
    if isinstance(node, ast.BinOp) and isinstance(node.op, ast.Add):
        return text_of(node.left, known)
    return None


def texts(nodes, path: Path, known: dict[str, str]) -> dict[str, str]:
    """The names these statements give a text, on top of the known ones.

    A name that is set more than once only counts when it is RUBISE's every time.
    """
    known, found, plain = dict(known), {}, set()

    def give(name: str, text: str | None) -> None:
        found.setdefault(name, []).append(text)
        known.pop(name, None)
        if text is not None:
            known[name] = text

    for node in nodes:
        if isinstance(node, (ast.Import, ast.ImportFrom)):
            theirs = {}
            if getattr(node, "level", 0):
                source = path.parents[node.level - 1].joinpath(*(node.module or "").split("."))
                theirs = constants(source.with_suffix(".py"))
            for alias in node.names:
                give(alias.asname or alias.name, theirs.get(alias.name))
        elif isinstance(node, (ast.Assign, ast.AnnAssign)):
            for target in node.targets if isinstance(node, ast.Assign) else [node.target]:
                if isinstance(target, ast.Name):
                    plain.add(target)
                    give(target.id, text_of(node.value, known))
        elif isinstance(node, ast.arg):
            give(node.arg, None)
        elif isinstance(node, ast.Name) and isinstance(node.ctx, ast.Store) and node not in plain:
            give(node.id, None)
    for name, all_texts in found.items():
        if len(all_texts) > 1 and not all(map(is_ours, all_texts)):
            known.pop(name, None)
    return known


def is_ours(text: str | None) -> bool:
    return bool(text) and re.match(r"_?(home_alarm|rubise)(?![a-z0-9])", text) is not None


def is_hass(node: ast.AST | None) -> bool:
    return str(getattr(node, "attr", getattr(node, "id", ""))).endswith("hass")


def is_hass_data(node: ast.AST) -> bool:
    owner = None
    if isinstance(node, ast.Attribute) and node.attr == "data":
        owner = node.value
    elif isinstance(node, ast.Call) and getattr(node.func, "id", "") == "getattr" and len(node.args) > 1:
        if getattr(node.args[1], "value", None) == "data":
            owner = node.args[0]
    return is_hass(owner)


class Checker:
    def __init__(self, source: str, name: str) -> None:
        self.name, self.path = name, ROOT / name
        self.tree = ast.parse(source)
        self.parent = {
            child: node for node in ast.walk(self.tree) for child in ast.iter_child_nodes(node)
        }
        self.problems: list[str] = []
        self.accepted: set[tuple[str, str]] = set()

    def run(self) -> list[str]:
        self.scope(self.tree, {}, frozenset())
        return self.problems

    def scope(self, owner: ast.AST, known: dict[str, str], aliases: frozenset[str]) -> None:
        inside, nested, waiting = [], [], [*ast.iter_child_nodes(owner)][::-1]
        while waiting:
            node = waiting.pop()
            if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef, ast.ClassDef, ast.Lambda)):
                nested.append(node)
                continue
            inside.append(node)
            waiting += [*ast.iter_child_nodes(node)][::-1]
        known = texts(inside, self.path, known)
        found = set(aliases)
        for node in inside:
            if isinstance(node, ast.For) and isinstance(node.target, (ast.Name, ast.Tuple)):
                self.loop(node, known)
            if isinstance(node, ast.Assign) and is_hass(node.value) and any(
                isinstance(target, ast.Name) and not is_hass(target) for target in node.targets
            ):
                self.report(node, "hass under another name")
        for node in inside:
            if is_hass_data(node) or isinstance(node, ast.Name) and node.id in found and isinstance(
                node.ctx, ast.Load
            ):
                self.use(node, known, found)
        for node in nested:
            self.scope(node, known, frozenset(found))

    def loop(self, node: ast.For, known: dict[str, str]) -> None:
        """for url, key in (("a", "home_alarm_a"), ("b", "home_alarm_b")): all must be ours."""
        rows = getattr(node.iter, "elts", [])
        for index, name in enumerate(getattr(node.target, "elts", [node.target])):
            column = [
                text_of(row.elts[index] if isinstance(node.target, ast.Tuple) else row, known)
                for row in rows if isinstance(node.target, ast.Name)
                or isinstance(row, ast.Tuple) and len(row.elts) == len(node.target.elts)
            ]
            known.pop(getattr(name, "id", ""), None)
            if column and len(column) == len(rows) and isinstance(name, ast.Name):
                foreign = [text for text in column if not is_ours(text)]
                if not foreign:
                    known[name.id] = column[0]

    def use(self, node: ast.AST, known: dict[str, str], aliases: set[str]) -> None:
        whole, parent = node, self.parent[node]
        # (hass.data or {}), and hass.data if ... else {}
        # _dict() only gives back a dictionary, or an empty one for anything else.
        while (
            isinstance(parent, ast.BoolOp)
            or isinstance(parent, ast.IfExp) and whole is not parent.test
            or isinstance(parent, ast.Call) and getattr(parent.func, "id", "") == "_dict"
        ):
            whole, parent = parent, self.parent[parent]
        if isinstance(parent, ast.Subscript) and whole is parent.value:
            return self.key(parent, parent.slice, known)
        if isinstance(parent, ast.Attribute) and parent.attr in KEYED:
            call = self.parent[parent]
            if isinstance(call, ast.Call) and call.func is parent and call.args:
                return self.key(call, call.args[0], known)
        if isinstance(parent, ast.Compare) and isinstance(parent.ops[0], (ast.In, ast.NotIn)) and (
            whole is parent.comparators[0]
        ):
            return self.key(parent, parent.left, known)
        if isinstance(parent, ast.Assign) and all(isinstance(item, ast.Name) for item in parent.targets):
            aliases.update(item.id for item in parent.targets)
            return None
        if isinstance(parent, ast.Call) and getattr(parent.func, "id", "") in {"isinstance", "hasattr"}:
            return None
        return self.report(parent, "all of hass.data")

    def key(self, node: ast.AST, key: ast.AST, known: dict[str, str]) -> None:
        text = text_of(key, known)
        if is_ours(text):
            return
        if (self.name, text) in ACCEPTED:
            self.accepted.add((self.name, text))
            return
        self.report(node, "another integration's hass.data")

    def report(self, node: ast.AST, what: str) -> None:
        self.problems.append(f"{self.name}:{node.lineno}: {what}: {ast.unparse(node)[:120]}")


class HassDataBoundaryTests(unittest.TestCase):
    def test_only_our_own_entries_are_used(self):
        problems, accepted, files = [], set(), shipped()
        self.assertGreater(len(files), 100)
        for path in files:
            checker = Checker(path.read_text(encoding="utf-8"), path.relative_to(ROOT).as_posix())
            problems += checker.run()
            accepted |= checker.accepted
        self.assertEqual([], problems, "\n" + "\n".join(problems))
        self.assertEqual(ACCEPTED, accepted, "an accepted exception that is no longer needed")

    def test_other_integrations_entries_are_refused(self):
        for source in (
            # What the review and the check after it found.
            "def f(self, stream):\n    self.hass.data['stream'][ATTR_STREAMS].remove(stream)",
            "def f(hass):\n    return getattr((getattr(hass, 'data', None) or {}).get('tag'), 'data', None)",
            "async def f(hass):\n    await (getattr(hass, 'data', None) or {}).get('tag').async_create_item({})",
            # Other ways to write the same thing.
            "from homeassistant.components.tag import TAG_DATA\ndef f(hass):\n    return hass.data[TAG_DATA]",
            "from homeassistant.components.tag import DOMAIN\ndef f(hass):\n    return hass.data[DOMAIN]",
            "DOMAIN = 'home_alarm'\ndef f(hass):\n"
            "    from homeassistant.components.tag import DOMAIN\n    return hass.data[DOMAIN]",
            "def f(hass):\n    data = hass.data\n    return data.get('tag')",
            "def f(hass):\n    data = hass.data\n    def g():\n        return data['tag']\n    return g",
            "def f(self):\n    return self._hass.data.setdefault('mqtt', {})",
            "def f(hass):\n    hass.data.pop('stream', None)",
            "def f(hass):\n    del hass.data['stream']",
            "def f(hass):\n    return 'esphome' in hass.data",
            "def f(hass, key):\n    return hass.data[key]",
            "def f(hass):\n    return hass.data['home_alarmed']",
            "def f(hass):\n    return list(hass.data.values())",
            "def f(hass):\n    for key in hass.data:\n        print(key)",
            "def f(hass):\n    return helper(hass.data)",
            "f = lambda hass: hass.data['tag']",
            # A trusted name that stands for something else here.
            "DOMAIN = 'home_alarm'\ndef f(hass, DOMAIN):\n    return hass.data[DOMAIN]",
            "DOMAIN = 'home_alarm'\nf = lambda hass, DOMAIN: hass.data[DOMAIN]",
            "DOMAIN = 'home_alarm'\ndef f(hass, x):\n    DOMAIN, y = x\n    return hass.data[DOMAIN]",
            "DOMAIN = 'home_alarm'\ndef f(hass, x):\n    return [hass.data[DOMAIN] for DOMAIN in x]",
            "DOMAIN = 'home_alarm'\ndef f(hass, x):\n    with x as DOMAIN:\n        return hass.data[DOMAIN]",
            "def f(hass):\n    key = 'tag'\n    found = hass.data[key]\n    key = 'home_alarm'\n    return found",
            "def f(hass, a):\n    key = other()\n    if a:\n        key = 'home_alarm'\n    return hass.data[key]",
            "def f(self):\n    core = self.hass\n    return core.data['tag']",
            "def f(hass):\n    for key in ('home_alarm', 'tag'):\n        hass.data.pop(key)",
            "def f(hass):\n    return _dict(getattr(hass, 'data', {})).get('tag')",
        ):
            with self.subTest(source=source):
                self.assertEqual(1, len(Checker(source, "example.py").run()))

    def test_our_own_entries_are_fine(self):
        for source in (
            "from .const import DOMAIN\ndef f(hass):\n    return hass.data[DOMAIN]['tag']",
            "from .const import DOMAIN\ndef f(hass):\n    return DOMAIN in hass.data",
            "KEY = '_home_alarm_guard'\ndef f(hass):\n    hass.data.pop(KEY, None)",
            "class A:\n    KEY = 'home_alarm.x'\n    def f(self):\n        return self.hass.data.get(self.KEY)",
            "def f(hass, entry):\n    return hass.data[f'home_alarm_{entry}']",
            "def f(hass):\n    data = getattr(hass, 'data', None) or {}\n    return data.get('home_alarm')",
            "def f(hass):\n    for _, key in (('a', 'home_alarm_a'), ('b', 'home_alarm_b')):\n        hass.data.pop(key)",
            "def f(storage):\n    return storage.data['tag']",
        ):
            with self.subTest(source=source):
                self.assertEqual([], Checker(source, "example.py").run())


if __name__ == "__main__":
    unittest.main()
