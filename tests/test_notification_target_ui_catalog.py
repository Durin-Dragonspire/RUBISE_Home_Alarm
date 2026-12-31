from __future__ import annotations

import json
import subprocess
import unittest
from pathlib import Path


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
MODULE = ROOT / "www" / "home_alarm" / "notification_targets_ui.js"


class NotificationTargetUiCatalogTests(unittest.TestCase):
    def _catalog(self):
        script = f"""
          import {{ notificationTargetCatalog }} from {json.dumps(MODULE.as_uri())};
          const notifications = {{
            devices: {{
              rubise_ready: {{
                name: "Phone",
                target_type: "rubise_native_app",
                enabled: true,
                available: true,
                lifecycle_state: "active",
                rubise_mobile_device_id: "registration-ready",
                rubise_mobile_status: "active",
                rubise_assigned_user_id: "user-1",
                mobile_app_webhook_id: "webhook-ready",
              }},
              rubise_disabled: {{
                name: "Tablet",
                target_type: "rubise_native_app",
                enabled: false,
                available: true,
                lifecycle_state: "active",
                rubise_mobile_device_id: "registration-disabled",
                rubise_mobile_status: "active",
                rubise_assigned_user_id: "user-1",
                mobile_app_webhook_id: "webhook-disabled",
              }},
              rubise_pending: {{
                name: "Pending linked phone",
                target_type: "rubise_native_app",
                enabled: false,
                lifecycle_state: "active",
                rubise_mobile_device_id: "registration-pending",
                rubise_mobile_status: "pending",
              }},
              rubise_unlinked: {{
                name: "Unlinked",
                target_type: "rubise_native_app",
                enabled: true,
                lifecycle_state: "active",
                rubise_mobile_status: "active",
              }},
              rubise_revoked: {{
                name: "Revoked",
                target_type: "rubise_native_app",
                enabled: false,
                lifecycle_state: "active",
                rubise_mobile_device_id: "registration-revoked",
                rubise_mobile_status: "revoked",
              }},
              ordinary_mobile: {{
                name: "HA Companion",
                target_type: "mobile_app",
                enabled: true,
                lifecycle_state: "active",
              }},
              wall_panel: {{
                name: "Wall tablet",
                target_type: "rubise_native_app",
                enabled: true,
                lifecycle_state: "active",
                rubise_mobile_device_id: "registration-panel",
                rubise_mobile_status: "active",
                rubise_usage_profile: "shared_alarm_interface",
                mobile_app_webhook_id: "webhook-panel",
              }},
              browser: {{
                name: "Browser",
                target_type: "html5_push",
                enabled: true,
                lifecycle_state: "active",
              }},
              excluded: {{
                name: "Removed",
                target_type: "legacy_notify_service",
                enabled: false,
                lifecycle_state: "excluded",
              }},
            }},
          }};
          const rows = notificationTargetCatalog(notifications, [{{ id: "user-1", name: "Alex" }}]);
          console.log(JSON.stringify(rows.map(row => ({{
            id: row.id,
            readiness: row.readiness,
            isRubiseApp: row.isRubiseApp,
            assignedUserName: row.assignedUserName,
          }}))));
        """
        result = subprocess.run(
            ["node", "--input-type=module", "-e", script],
            check=True,
            capture_output=True,
            text=True,
            cwd=ROOT,
        )
        return json.loads(result.stdout)

    def test_catalog_includes_linked_non_revoked_targets_and_preserves_existing_types(self):
        rows = self._catalog()
        by_id = {row["id"]: row for row in rows}
        self.assertEqual(
            set(by_id),
            {"rubise_ready", "rubise_disabled", "rubise_pending", "wall_panel", "ordinary_mobile", "browser"},
        )
        self.assertEqual(by_id["rubise_ready"]["readiness"], "ready")
        self.assertEqual(by_id["rubise_ready"]["assignedUserName"], "Alex")
        self.assertEqual(by_id["rubise_disabled"]["readiness"], "disabled")
        self.assertEqual(by_id["rubise_pending"]["readiness"], "needs_attention")
        self.assertEqual(by_id["wall_panel"]["readiness"], "ready")
        self.assertFalse(by_id["ordinary_mobile"]["isRubiseApp"])
        self.assertFalse(by_id["browser"]["isRubiseApp"])

    def test_rubise_apps_sort_before_other_notification_targets(self):
        rows = self._catalog()
        self.assertEqual(
            [row["id"] for row in rows[:4]],
            ["rubise_pending", "rubise_ready", "rubise_disabled", "wall_panel"],
        )


if __name__ == "__main__":
    unittest.main()
