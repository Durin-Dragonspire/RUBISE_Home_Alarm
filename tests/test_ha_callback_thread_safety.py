"""Home Assistant runs plain ``def`` handlers in worker threads.

Every listener and timer handler in the integration must be ``async def`` or
marked ``@callback`` so it runs on the event loop. Long-lived supervisors must
be background tasks so they never hold HA's startup or shutdown barriers.
"""
from __future__ import annotations

import ast
import asyncio
import os
import unittest
from pathlib import Path

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
# The last line lists local, untracked folders that can hold old copies of the integration.
SKIP_PARTS = {
    "tests", "scripts", "Mobile_app", "esphome_components", "node_modules", "__pycache__",
    "TEMP", "tmp", "output",
}

# helper name -> index of the handler argument
HANDLER_ARG = {
    "async_track_state_change_filtered": 2,
    "async_track_state_change_event": 2,
    "async_listen": 1,
    "async_listen_once": 1,
    "async_track_time_interval": 1,
    "async_call_later": 2,
    "async_track_point_in_time": 1,
    "async_track_point_in_utc_time": 1,
    "async_track_time_change": 1,
    "async_track_utc_time_change": 1,
    "async_dispatcher_connect": 2,
    "async_subscribe": 2,
}


def runtime_modules():
    for folder, subfolders, files in os.walk(ROOT):
        # Pruned in place so the walk never enters the skipped folders.
        subfolders[:] = sorted(
            name for name in subfolders if not name.startswith(".") and name not in SKIP_PARTS
        )
        for name in sorted(files):
            if name.endswith(".py"):
                path = Path(folder) / name
                yield path.relative_to(ROOT), ast.parse(path.read_text(encoding="utf-8"))


def _runs_on_loop(fn) -> bool:
    if isinstance(fn, ast.AsyncFunctionDef):
        return True
    for decorator in fn.decorator_list:
        name = decorator.id if isinstance(decorator, ast.Name) else getattr(decorator, "attr", "")
        if name in {"callback", "ha_callback"}:
            return True
    return False


def _enclosing_definitions(tree):
    """Map each call to the functions visible by name in its enclosing scopes."""
    scopes: dict[ast.Call, dict[str, list]] = {}

    def visit(node, visible):
        local = dict(visible)
        for child in ast.iter_child_nodes(node):
            if isinstance(child, (ast.FunctionDef, ast.AsyncFunctionDef)):
                local.setdefault(child.name, []).append(child)
            elif isinstance(child, ast.ClassDef):
                for item in child.body:
                    if isinstance(item, (ast.FunctionDef, ast.AsyncFunctionDef)):
                        local.setdefault(item.name, []).append(item)
        for child in ast.iter_child_nodes(node):
            if isinstance(child, ast.Call):
                scopes[child] = local
            visit(child, local)

    visit(tree, {})
    return scopes


def thread_dispatched_handlers() -> list[str]:
    problems = []
    for relative, tree in runtime_modules():
        for call, visible in _enclosing_definitions(tree).items():
            func = call.func
            name = func.attr if isinstance(func, ast.Attribute) else getattr(func, "id", "")
            index = HANDLER_ARG.get(name)
            if index is None or len(call.args) <= index:
                continue
            handler = call.args[index]
            if isinstance(handler, ast.Lambda):
                problems.append(f"{relative}:{call.lineno} {name} lambda")
                continue
            target = handler.attr if isinstance(handler, ast.Attribute) else getattr(handler, "id", None)
            definitions = visible.get(target, [])
            # Prefer the nearest definition before the call (re-used nested names).
            before = [d for d in definitions if d.lineno < call.lineno]
            chosen = max(before, key=lambda d: d.lineno) if before else (definitions[0] if definitions else None)
            if chosen is not None and not _runs_on_loop(chosen):
                problems.append(f"{relative}:{call.lineno} {name} -> {target}")
    return problems


class CallbackThreadSafetyTests(unittest.TestCase):
    def test_every_handler_runs_on_the_event_loop(self):
        self.assertEqual(thread_dispatched_handlers(), [])

    def test_camera_state_listener_is_a_callback(self):
        tree = ast.parse((ROOT / "camera_manager.py").read_text(encoding="utf-8"))
        handler = next(node for node in ast.walk(tree)
                       if isinstance(node, ast.FunctionDef) and node.name == "_on_state_change")
        self.assertTrue(_runs_on_loop(handler))


class LongLivedTaskOwnershipTests(unittest.TestCase):
    def _body(self, file: str, start: str, end: str) -> str:
        text = (ROOT / file).read_text(encoding="utf-8")
        return text[text.index(start):text.index(end, text.index(start))]

    def test_supervisors_are_background_tasks(self):
        for file, start, end in (
            ("mqtt_manager.py", "    def _schedule_recovery(self)", "    async def _cancel_recovery("),
            ("escalation_manager.py", "    def _start_task(self", "    async def _run("),
            ("notifications.py", "    def _launch_device_escalation(", "    async def _restore_device_escalations("),
        ):
            with self.subTest(file=file):
                self.assertIn('"async_create_background_task"', self._body(file, start, end))

    def test_storage_flushes_when_home_assistant_stops(self):
        init = (ROOT / "__init__.py").read_text(encoding="utf-8")
        self.assertIn("_register_stop_flush(hass, entry, storage)", init)
        self.assertIn("EVENT_HOMEASSISTANT_STOP, _on_stop", init)
        self.assertIn("EVENT_HOMEASSISTANT_FINAL_WRITE, _on_final_write", init)


def _storage_helpers():
    """Load the stop helpers from storage.py without Home Assistant installed."""
    source = (ROOT / "storage.py").read_text(encoding="utf-8")
    tree = ast.parse(source)
    wanted = []
    for node in tree.body:
        if isinstance(node, ast.Assign) and any(
            getattr(target, "id", "") == "_STORAGE_SHUTDOWN_BACKOFF_SECONDS" for target in node.targets
        ):
            wanted.append(node)
        elif isinstance(node, ast.FunctionDef) and node.name == "_called_off_running_loop":
            wanted.append(node)
        elif isinstance(node, ast.ClassDef) and node.name == "AlarmStorage":
            method = next(item for item in node.body
                          if isinstance(item, ast.FunctionDef) and item.name == "_background_wait_seconds")
            wanted.append(ast.ClassDef(name="AlarmStorage", bases=[], keywords=[], body=[method],
                                       decorator_list=[], type_params=[]))
    module = ast.fix_missing_locations(ast.Module(body=wanted, type_ignores=[]))
    namespace = {"asyncio": asyncio}
    exec(compile(module, "storage_helpers", "exec"), namespace)
    return type("StorageHelpers", (), namespace)


class StorageStopBehaviourTests(unittest.TestCase):
    def setUp(self):
        self.storage_module = _storage_helpers()

    def test_off_loop_detection(self):
        detect = self.storage_module._called_off_running_loop
        self.assertFalse(detect(None))
        self.assertFalse(detect(object()))
        loop = asyncio.new_event_loop()
        try:
            self.assertFalse(detect(loop))  # not running
            results = []

            async def probe():
                results.append(detect(loop))  # on the loop itself
                results.append(await loop.run_in_executor(None, detect, loop))  # worker thread

            loop.run_until_complete(probe())
            self.assertEqual(results, [False, True])
        finally:
            loop.close()

    def test_stop_mode_shortens_waits(self):
        fake = type("FakeStorage", (), {})()
        fake._hass_stopping = False
        wait = self.storage_module.AlarmStorage._background_wait_seconds
        self.assertEqual(wait(fake, 600.0), 600.0)
        self.assertEqual(wait(fake, 30.0, retry=False), 30.0)
        fake._hass_stopping = True
        self.assertEqual(wait(fake, 600.0), self.storage_module._STORAGE_SHUTDOWN_BACKOFF_SECONDS)
        self.assertEqual(wait(fake, 30.0, retry=False), 0.0)


if __name__ == "__main__":
    unittest.main()
