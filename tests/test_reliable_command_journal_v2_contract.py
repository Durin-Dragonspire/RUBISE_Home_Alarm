"""Integration contracts for the v2 receipt journal operator surface."""

import importlib.util
import json
import sys
import unittest
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import Mock, patch


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


class CommandReceiptRepairFlowTests(unittest.IsolatedAsyncioTestCase):
    async def test_issue_metadata_opens_form_and_action_advances_it(self):
        package = "_receipt_repair_test"
        spec = importlib.util.spec_from_file_location(
            f"{package}.repairs", ROOT / "repairs.py"
        )
        assert spec is not None and spec.loader is not None
        repairs = importlib.util.module_from_spec(spec)
        with patch.dict(sys.modules, {
            "homeassistant.components.repairs": SimpleNamespace(
                ConfirmRepairFlow=object, RepairsFlow=object, RepairsFlowResult=dict
            ),
            "homeassistant.core": SimpleNamespace(HomeAssistant=object),
            f"{package}.const": SimpleNamespace(DOMAIN="home_alarm"),
            f"{package}.legal_acceptance": SimpleNamespace(
                DISCLAIMER_URL="https://example.invalid/DISCLAIMER.md",
                ISSUE_ID="safety_disclaimer_acceptance", record_acceptance=Mock(),
            ),
            f"{package}.mobile_reliable_commands": SimpleNamespace(
                DIRECT_COMMAND_DEFAULT_TARGET_RECORDS=100,
                DIRECT_COMMAND_MAX_TARGET_RECORDS=1000,
                DIRECT_COMMAND_MIN_TARGET_RECORDS=10,
                service_for=Mock(),
            ),
        }):
            spec.loader.exec_module(repairs)

        flow = repairs.CommandReceiptCapacityRepairFlow()
        flow.hass = SimpleNamespace(data={})
        flow.async_show_form = Mock(side_effect=lambda **form: form)

        form = await flow.async_step_init({"issue_id": repairs.ISSUE_ID})
        self.assertEqual(form["step_id"], "init")
        action = form["data_schema"]({"action": "trim_to_target"})
        confirm = await flow.async_step_init(action)
        self.assertEqual(confirm["step_id"], "confirm_trim")


class ReliableCommandJournalV2ContractTests(unittest.TestCase):
    def test_repairs_offer_only_declared_cleanup_actions(self):
        source = (ROOT / "repairs.py").read_text(encoding="utf-8")
        self.assertIn('"clean_expired"', source)
        self.assertIn('"trim_to_target"', source)
        self.assertIn('"change_target"', source)
        self.assertIn("async_step_confirm_trim", source)
        self.assertNotIn("_active.pop", source)

    def test_repair_strings_describe_late_receipt_tradeoff(self):
        for path in (ROOT / "strings.json", ROOT / "translations" / "en.json"):
            payload = json.loads(path.read_text(encoding="utf-8"))
            issue = payload["issues"]["direct_command_receipt_archive_capacity"]
            flow = issue["fix_flow"]
            description = flow["step"]["confirm_trim"]["description"]
            self.assertIn("Late receipt reconciliation", description)
            self.assertIn("Active and executing commands are preserved", description)

    def test_diagnostics_are_aggregate_only(self):
        source = (ROOT / "diagnostics.py").read_text(encoding="utf-8")
        self.assertIn('"reliable_command_journal"', source)
        implementation = (ROOT / "mobile_reliable_commands.py").read_text(
            encoding="utf-8"
        )
        safe_status = implementation.split("def safe_status", 1)[1].split(
            "async def async_maintenance", 1
        )[0]
        for secret_name in (
            "command_id", "receipt_token", "installation_id", "profile_id",
            "signature", "envelope",
        ):
            self.assertNotIn(secret_name, safe_status)

    def test_progress_events_follow_durable_boundaries_and_are_targeted(self):
        source = (ROOT / "mobile_reliable_commands.py").read_text(
            encoding="utf-8"
        )
        self.assertIn('"direct_command_progress_events_v1"', source)
        self.assertIn('"event_type": "direct_command_progress"', source)
        self.assertIn(
            'subscription.get("device_id") != row.get("device_id")',
            source,
        )
        reserved = source.index(
            'await self._save("mobile_direct_command_reserved")'
        )
        reserved_push = source.index("self._publish_progress(row)", reserved)
        started = source.index(
            'await self._save("mobile_direct_command_execution_started")'
        )
        started_push = source.index(
            'self._publish_progress(row, status="executing")', started
        )
        outcome = source.index(
            'await self._save("mobile_direct_command_outcome")'
        )
        outcome_push = source.index("self._publish_progress(row)", outcome)
        self.assertLess(reserved, reserved_push)
        self.assertLess(started, started_push)
        self.assertLess(outcome, outcome_push)
        progress_block = source.split(
            "def _publish_progress", 1
        )[1].split("async def _receipt", 1)[0]
        self.assertNotIn("receipt_token", progress_block)
        self.assertNotIn("payload_digest", progress_block)


if __name__ == "__main__":
    unittest.main()
