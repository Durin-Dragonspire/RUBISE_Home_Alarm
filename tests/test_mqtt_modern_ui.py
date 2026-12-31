from __future__ import annotations

import unittest
from pathlib import Path


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
COMPONENT = (ROOT / "www" / "home_alarm" / "components" / "mqtt_manager.js").read_text(encoding="utf-8")
PANEL = (ROOT / "www" / "home_alarm" / "panel.js").read_text(encoding="utf-8")
PANEL_PY = (ROOT / "panel.py").read_text(encoding="utf-8")


class MQTTModernUITests(unittest.TestCase):
    def test_compact_feature_header_and_operational_summary(self):
        self.assertIn('class="feature-header"', COMPONENT)
        self.assertIn('class="summary-strip"', COMPONENT)
        self.assertIn("_summaryMetrics()", COMPONENT)
        self.assertIn('t("mqttManager.modern.summary")', COMPONENT)

    def test_navigation_preserves_all_tabs_and_has_mobile_fallback(self):
        for section in (
            "overview", "publishing", "commands", "sensors", "tag_readers",
            "diagnostics", "discovery", "advanced", "help",
        ):
            self.assertIn(f'id: "{section}"', COMPONENT)
        self.assertIn('role="tablist"', COMPONENT)
        self.assertIn('aria-selected=', COMPONENT)
        self.assertIn('class="mobile-section-select"', COMPONENT)
        self.assertIn('utilitySections.has(section.id)', COMPONENT)
        self.assertIn("justify-content: flex-start", COMPONENT)
        self.assertNotIn(".modern-nav .utility-tab { margin-left: auto; }", COMPONENT)

    def test_overview_and_advanced_use_structured_progressive_sections(self):
        self.assertIn('class="overview-modern"', COMPONENT)
        self.assertIn("_renderModernSection(", COMPONENT)
        self.assertIn('class="modern-section collapsible-section"', COMPONENT)
        self.assertIn("_renderHelpCode(\"advanced-command\"", COMPONENT)

    def test_reader_editors_are_collapsed_until_requested(self):
        self.assertIn("_expandedReaders", COMPONENT)
        self.assertIn("_toggleReader(readerId)", COMPONENT)
        self.assertIn('aria-expanded=${expanded ? "true" : "false"}', COMPONENT)
        self.assertIn('${expanded ? html`<div class="reader-edit-body">', COMPONENT)
        self.assertIn("_saveCredentialReader", COMPONENT)

    def test_only_active_tab_is_rendered(self):
        self.assertIn("_renderSection()", COMPONENT)
        self.assertIn("${this._renderSection()}", COMPONENT)
        self.assertNotIn("${this._renderOverview()}\n        ${this._renderPublishing()}", COMPONENT)

    def test_responsive_layout_has_no_horizontal_scroll_dependency(self):
        self.assertIn("@media (max-width: 720px)", COMPONENT)
        self.assertIn(".modern-nav { display: none; }", COMPONENT)
        self.assertIn(".mobile-section-select { display: block; }", COMPONENT)
        self.assertIn("overflow-wrap: anywhere", COMPONENT)
        self.assertNotIn("overflow-x: auto", COMPONENT)

    def test_cache_versions_changed(self):
        self.assertIn('mqtt_manager.js?v=40', PANEL)
        self.assertIn('panel.js?v=493', PANEL_PY)

    def test_protected_discovery_and_action_results_are_not_reported_falsely(self):
        self.assertIn('Boolean(discovery.publish_alarm_control_panel) && !commands.enabled', COMPONENT)
        self.assertNotIn('commands.require_code !== false\n      || !commands.allow_arm_without_code', COMPONENT)
        self.assertIn('!response?.event_published || !response?.status_published', COMPONENT)
        self.assertIn('action === "publishDiscovery"', COMPONENT)
        self.assertIn('publishedCount < 1', COMPONENT)


if __name__ == "__main__":
    unittest.main()
