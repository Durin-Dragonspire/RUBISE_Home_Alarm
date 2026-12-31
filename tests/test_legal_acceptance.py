"""Acceptance of the safety notice and disclaimer."""

from datetime import datetime, timezone
import importlib.util
from pathlib import Path
import re
import sys
from types import ModuleType, SimpleNamespace
import unittest
from unittest.mock import Mock, patch

from private_files import private

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
PACKAGE = "_legal_acceptance_test"


class Issues:
    """Records what the issue registry is asked to do."""

    IssueSeverity = SimpleNamespace(WARNING="warning")

    def __init__(self):
        self.open = {}

    def async_create_issue(self, hass, domain, issue_id, **kwargs):
        self.open[(domain, issue_id)] = kwargs

    def async_delete_issue(self, hass, domain, issue_id):
        self.open.pop((domain, issue_id), None)


def _load(issues):
    package = ModuleType(PACKAGE)
    package.__path__ = [str(ROOT)]
    helpers = ModuleType("homeassistant.helpers")
    helpers.issue_registry = issues
    modules = {
        PACKAGE: package,
        "homeassistant": ModuleType("homeassistant"),
        "homeassistant.helpers": helpers,
        "homeassistant.helpers.issue_registry": issues,
        "homeassistant.components.repairs": SimpleNamespace(
            ConfirmRepairFlow=object, RepairsFlow=object, RepairsFlowResult=dict),
        "homeassistant.core": SimpleNamespace(HomeAssistant=object),
        f"{PACKAGE}.const": SimpleNamespace(DOMAIN="home_alarm"),
        f"{PACKAGE}.mobile_reliable_commands": SimpleNamespace(
            DIRECT_COMMAND_DEFAULT_TARGET_RECORDS=100, DIRECT_COMMAND_MAX_TARGET_RECORDS=1000,
            DIRECT_COMMAND_MIN_TARGET_RECORDS=10, service_for=Mock()),
    }
    loaded = {}
    with patch.dict(sys.modules, modules):
        for name in ("legal_acceptance", "repairs"):
            spec = importlib.util.spec_from_file_location(f"{PACKAGE}.{name}", ROOT / f"{name}.py")
            module = importlib.util.module_from_spec(spec)
            sys.modules[spec.name] = module
            spec.loader.exec_module(module)
            loaded[name] = module
    return loaded["legal_acceptance"], loaded["repairs"]


class Entries:
    def __init__(self):
        self.updates = []

    def async_update_entry(self, entry, *, data):
        entry.data = data
        self.updates.append(data)


def _hass(entry):
    return SimpleNamespace(data={"home_alarm": {"config_entry": entry}}, config_entries=Entries())


class LegalAcceptanceTests(unittest.IsolatedAsyncioTestCase):
    def setUp(self):
        self.issues = Issues()
        self.legal, self.repairs = _load(self.issues)
        self.key = ("home_alarm", self.legal.ISSUE_ID)

    def test_an_installation_that_never_accepted_gets_one_fixable_issue(self):
        entry = SimpleNamespace(data={"some": "value"})
        self.legal.refresh_issue(_hass(entry), entry)
        issue = self.issues.open[self.key]
        self.assertTrue(issue["is_fixable"])
        self.assertEqual(self.legal.ISSUE_ID, issue["translation_key"])
        self.assertEqual(self.legal.DISCLAIMER_URL, issue["translation_placeholders"]["url"])

    def test_any_accepted_version_is_enough_and_a_newer_notice_never_asks_again(self):
        entry = SimpleNamespace(data={"disclaimer_version": "0.9",
                                      "disclaimer_accepted_at": "2026-12-01T10:00:00+00:00"})
        self.issues.open[self.key] = {}
        self.legal.refresh_issue(_hass(entry), entry)
        self.assertNotIn(self.key, self.issues.open)
        self.assertEqual({"current_version": self.legal.DISCLAIMER_VERSION, "url": self.legal.DISCLAIMER_URL,
                          "accepted": True, "accepted_version": "0.9",
                          "accepted_at": "2026-12-01T10:00:00+00:00"}, self.legal.status(entry))

    def test_status_without_acceptance(self):
        status = self.legal.status(SimpleNamespace(data={}))
        self.assertFalse(status["accepted"])
        self.assertIsNone(status["accepted_at"])
        self.assertFalse(self.legal.status(None)["accepted"])

    def test_acceptance_record_is_utc_to_the_second(self):
        record = self.legal.acceptance_record(datetime(2026, 12, 21, 9, 30, 15, 999, tzinfo=timezone.utc))
        self.assertEqual({"disclaimer_version": self.legal.DISCLAIMER_VERSION,
                          "disclaimer_accepted_at": "2026-12-21T09:30:15+00:00"}, record)

    async def test_the_repair_flow_needs_the_box_ticked_and_keeps_other_entry_data(self):
        entry = SimpleNamespace(data={"keep": "me"})
        hass = _hass(entry)
        self.legal.refresh_issue(hass, entry)
        flow = await self.repairs.async_create_fix_flow(hass, self.legal.ISSUE_ID, None)
        self.assertIsInstance(flow, self.repairs.SafetyDisclaimerRepairFlow)
        flow.hass = hass
        flow.async_show_form = Mock(side_effect=lambda **form: {"type": "form", **form})
        flow.async_create_entry = Mock(side_effect=lambda **result: {"type": "create_entry", **result})
        flow.async_abort = Mock(side_effect=lambda **result: {"type": "abort", **result})

        form = await flow.async_step_init({"issue_id": self.legal.ISSUE_ID})
        self.assertEqual(({}, self.legal.DISCLAIMER_URL), (form["errors"], form["description_placeholders"]["url"]))
        refused = await flow.async_step_init({"accept_disclaimer": False})
        self.assertEqual({"accept_disclaimer": "disclaimer_required"}, refused["errors"])
        self.assertIn(self.key, self.issues.open)

        done = await flow.async_step_init({"accept_disclaimer": True})
        self.assertEqual("create_entry", done["type"])
        self.assertNotIn(self.key, self.issues.open)
        self.assertEqual("me", entry.data["keep"])
        self.assertEqual(self.legal.DISCLAIMER_VERSION, entry.data["disclaimer_version"])

    async def test_the_repair_flow_aborts_when_the_integration_is_not_loaded(self):
        flow = self.repairs.SafetyDisclaimerRepairFlow()
        flow.hass = SimpleNamespace(data={})
        flow.async_abort = Mock(side_effect=lambda **result: result)
        self.assertEqual({"reason": "integration_not_loaded"}, await flow.async_step_init(None))


class DisclaimerDocumentTests(unittest.TestCase):
    def test_the_notice_carries_the_version_the_integration_records(self):
        text = (ROOT / "DISCLAIMER.md").read_text(encoding="utf-8")
        legal = (ROOT / "legal_acceptance.py").read_text(encoding="utf-8")
        version = re.search(r'DISCLAIMER_VERSION = "([0-9.]+)"', legal)[1]
        self.assertIn(f"\nVersion {version} — ", text)
        self.assertTrue(legal.count("DISCLAIMER.md"))

    def test_every_licence_surface_points_to_the_notice(self):
        for name in ("NOTICE", "esphome_components/NOTICE"):
            self.assertIn("DISCLAIMER.md", (ROOT / name).read_text(encoding="utf-8"), name)
        for name in ("README.md", "publishing/hacs/README.md", "docs/README.md", "docs/safety-and-security.md"):
            self.assertIn("DISCLAIMER.md", private(name).read_text(encoding="utf-8"), name)

    def test_the_notice_never_limits_the_alarm(self):
        source = (ROOT / "__init__.py").read_text(encoding="utf-8")
        check = source.index("legal_acceptance.refresh_issue(hass, entry)")
        self.assertIn("except Exception", source[check:check + 200])


if __name__ == "__main__":
    unittest.main()
