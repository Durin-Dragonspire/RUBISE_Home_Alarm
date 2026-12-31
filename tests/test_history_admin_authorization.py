from __future__ import annotations

import ast
from pathlib import Path
import unittest


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


class HistoryAdminAuthorizationTests(unittest.TestCase):
    def test_every_history_mutation_requires_ha_admin_before_body_or_pin(self):
        source = (ROOT / "api.py").read_text(encoding="utf-8")
        tree = ast.parse(source)
        protected = {
            "AlarmHistorySettingsView",
            "AlarmHistoryPurgeRunView",
            "AlarmHistoryCleanupPreviewView",
            "AlarmHistoryCleanupRunView",
            "AlarmHistoryRecoveryRestoreView",
        }
        classes = {
            node.name: node
            for node in tree.body
            if isinstance(node, ast.ClassDef) and node.name in protected
        }
        self.assertEqual(set(classes), protected)
        for class_name, node in classes.items():
            post = next(
                item for item in node.body
                if isinstance(item, ast.AsyncFunctionDef) and item.name == "post"
            )
            method = ast.get_source_segment(source, post) or ""
            with self.subTest(view=class_name):
                self.assertIn("_require_admin_session(request)", method)
                self.assertLess(
                    method.index("_require_admin_session(request)"),
                    method.index('request.app["hass"]'),
                )

    def test_config_update_cancellation_reconciles_runtime_after_rollback(self):
        source = (ROOT / "api.py").read_text(encoding="utf-8")
        tree = ast.parse(source)
        view = next(
            node for node in tree.body
            if isinstance(node, ast.ClassDef) and node.name == "AlarmConfigUpdateView"
        )
        method = next(
            item for item in view.body
            if isinstance(item, ast.AsyncFunctionDef) and item.name == "_post_serialized"
        )
        text = ast.get_source_segment(source, method) or ""
        cancellation = text.split("except asyncio.CancelledError:", 1)[1].split(
            "except Exception:", 1
        )[0]
        self.assertIn("await rollback_if_uncommitted()", cancellation)
        self.assertIn("raise", cancellation)


if __name__ == "__main__":
    unittest.main()
