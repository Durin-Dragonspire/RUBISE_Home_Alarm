from __future__ import annotations

import ast
import unittest
from pathlib import Path


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
SOURCE = ROOT / "options_flow.py"


class OptionsFlowConfigLockTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.source = SOURCE.read_text(encoding="utf-8")
        cls.tree = ast.parse(cls.source)

    def test_every_direct_storage_save_is_confined_to_revision_helper(self):
        offenders = []
        for node in ast.walk(self.tree):
            if not isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef)):
                continue
            for child in ast.walk(node):
                if not isinstance(child, ast.Call):
                    continue
                func = child.func
                if (
                    isinstance(func, ast.Attribute)
                    and func.attr == "save"
                    and isinstance(func.value, ast.Name)
                    and func.value.id == "storage"
                    and node.name != "_save_config"
                ):
                    offenders.append((node.name, child.lineno))
        self.assertEqual(offenders, [])

    def test_revision_helper_uses_shared_lock_and_canonical_event_contract(self):
        block = self.source.split("async def _save_config", 1)[1].split(
            "# ─────────────────────────────────────────────", 1
        )[0]
        self.assertIn("storage_config_transaction(storage)", block)
        self.assertIn('"emit_config_changed": True', block)
        self.assertIn('"changed_domains"', block)
        self.assertIn('"change_source": "options_flow"', block)

    def test_all_submitted_steps_are_serialized_and_direct_lock_bypasses_abort(self):
        wrapper = self.source.split("def _serialize_options_step", 1)[1]
        self.assertIn("async with storage_config_transaction(storage)", wrapper)
        self.assertIn('return self.async_abort(reason="config_locked")', wrapper)
        self.assertIn('method.__name__ == "async_step_system"', wrapper)
        self.assertIn('user_input.get("reset_config_lock")', wrapper)
        self.assertIn("vars(HomeAlarmOptionsFlow).items()", wrapper)

    def test_failed_step_restores_pre_mutation_snapshot(self):
        wrapper = self.source.split("def _serialize_options_step", 1)[1]
        self.assertIn("original = copy.deepcopy(storage.data)", wrapper)
        self.assertIn("except BaseException:", wrapper)
        self.assertIn("restore_configuration_snapshot(storage.data, original)", wrapper)
        self.assertNotIn("restore_mapping_in_place(storage.data, original)", wrapper)

    def test_a_submitted_step_is_finished_after_the_browser_left(self):
        wrapper = self.source.split("def _serialize_options_step", 1)[1]
        self.assertIn("return await finish_once_started(run_step)", wrapper)

    def test_live_manager_reloads_follow_persistence(self):
        lines = self.source.splitlines()
        reload_lines = [
            index for index, line in enumerate(lines)
            if "await self._reload_runtime_best_effort(" in line
        ]
        self.assertGreater(len(reload_lines), 0)
        for index in reload_lines:
            nearby = "\n".join(lines[max(0, index - 5):index])
            self.assertIn("await self._save_config(storage)", nearby, index)

    def test_recovery_requires_exact_phrase_and_emits_system_revision(self):
        block = self.source.split("async def async_step_system", 1)[1].split(
            "# ─────────────────────────────────────────────", 1
        )[0]
        self.assertIn('confirmation != "RESET CONFIG LOCK"', block)
        self.assertIn('"confirmation_required"', block)
        self.assertIn('await self._save_config(storage, domains={"system"})', block)
        self.assertIn('"config_lock_reset_from_options_flow"', block)

    def test_sos_test_menu_item_requires_confirmation_before_notifying(self):
        block = self.source.split("async def async_step_users_sos_test", 1)[1].split(
            "async def async_step_", 1
        )[0]
        confirm_check = block.index('user_input.get("confirm") is not True')
        self.assertLess(confirm_check, block.index("_trigger_sos("))
        self.assertIn('step_id="users_sos_test"', block)
        self.assertIn('"sos_test_confirmation_required"', block)

    def test_locked_menu_exposes_only_recovery(self):
        init = self.source.split("async def async_step_init", 1)[1].split(
            "async def async_step_users", 1
        )[0]
        locked_branch = init.split("return self.async_show_menu", 1)[1].split(
            "return self.async_show_menu", 1
        )[0]
        self.assertIn('menu_options=["system_recovery"]', locked_branch)
        self.assertNotIn('"users"', locked_branch)


if __name__ == "__main__":
    unittest.main()
