"""Static regression coverage for the Notifications workspace redesign."""

from __future__ import annotations

import unittest
from pathlib import Path


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
NOTIFICATIONS = ROOT / "www" / "home_alarm" / "components" / "notifications.js"
PANEL = ROOT / "www" / "home_alarm" / "panel.js"


class NotificationsRedesignUiTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls.source = NOTIFICATIONS.read_text(encoding="utf-8")
        cls.panel = PANEL.read_text(encoding="utf-8")

    def test_modern_shell_has_summary_and_icon_tabs(self) -> None:
        for marker in (
            'class="notifications-shell"',
            'class="notifications-header"',
            'class="notifications-summary"',
            "_notificationSummaryItems()",
        ):
            self.assertIn(marker, self.source)
        self.assertIn('<ha-icon icon=${tab.icon}></ha-icon>', self.source)
        self.assertIn('role="tablist"', self.source)
        self.assertNotIn('{ value: notifications.enabled === false', self.source)
        self.assertIn("grid-template-columns: repeat(4, minmax(0, 1fr))", self.source)

    def test_message_editor_keeps_editor_wide_and_places_preview_below(self) -> None:
        self.assertIn("grid-template-columns: minmax(0, 1fr)", self.source)
        self.assertIn('class="template-card template-preview-card"', self.source)
        self.assertIn("grid-template-columns: repeat(auto-fit, minmax(280px, 1fr))", self.source)
        self.assertNotIn("grid-row: 1 / span 5", self.source)
        self.assertIn("@media (max-width: 1100px)", self.source)
        self.assertIn("@media (max-width: 820px)", self.source)

    def test_reminder_explainer_is_attached_to_activity_gate(self) -> None:
        self.assertNotIn('<div class="actionable-note">${t("notifications.reminderPanel.activityGateDescription")}</div>', self.source)
        self.assertIn('<span class="field-desc">${t("notifications.reminderPanel.activityGateDescription")}</span>', self.source)

    def test_unsaved_draft_drives_debounced_preview(self) -> None:
        self.assertIn("_scheduleTemplatePreview()", self.source)
        self.assertIn('setTimeout(() => this._previewTemplate({ live: true, ...options }), 450)', self.source)
        self.assertIn('home_alarm/notification_templates/preview', self.source)
        self.assertIn("template: this._cleanTemplateDraft()", self.source)
        self.assertIn("_templatePreviewSequence", self.source)

    def test_placeholder_catalog_is_searchable_and_cursor_aware(self) -> None:
        self.assertIn("_renderPlaceholderDialog(visiblePlaceholderGroups)", self.source)
        self.assertIn("_placeholderSearch", self.source)
        self.assertIn("element.selectionStart", self.source)
        self.assertIn("element?.setSelectionRange?.", self.source)
        self.assertIn("navigator.clipboard?.writeText", self.source)

    def test_existing_explicit_save_and_test_contracts_are_preserved(self) -> None:
        self.assertIn('home_alarm/notification_templates", {', self.source)
        self.assertIn('home_alarm/notification_templates/test', self.source)
        self.assertIn('@click=${() => this._saveTemplate()}', self.source)
        self.assertIn("_templateUnsavedDialog", self.source)
        self.assertNotIn('@click=${() => this._previewTemplate()}', self.source)
        self.assertIn('class="template-transfer-grid"', self.source)

    def test_general_and_escalation_edits_have_no_background_save_lifecycle(self) -> None:
        for obsolete in (
            "_saveTimer",
            "_escalationSaveTimer",
            "_pendingNotificationPatch",
            "_pendingEscalationPatch",
            "flushPendingChanges()",
            "notifications-unsaved",
        ):
            self.assertNotIn(obsolete, self.source)
        self.assertIn('detail: { section: "notifications", data, reload: false }', self.source)
        self.assertIn('detail: { section: "escalation", data, reload: false }', self.source)

    def test_history_supports_custom_ranges_and_full_filtered_loading(self) -> None:
        self.assertIn('{ value: "custom", label: t("notifications.history.customRange") }', self.source)
        self.assertIn('_historyQueryParams({ cursor = "", limit = 100 } = {})', self.source)
        self.assertIn("async _loadAllNotificationHistory()", self.source)
        self.assertIn('class="history-date-range"', self.source)
        self.assertIn('limit: 200', self.source)

    def test_rubise_native_target_is_mobile_capable_and_not_generic(self) -> None:
        self.assertIn('targetType === "rubise_native_app"', self.source)
        self.assertIn('rubise_native_app: "mdi:shield-cellphone"', self.source)
        self.assertIn('dev?.target_type === "rubise_native_app"', self.source)

    def test_panel_cache_version_was_bumped(self) -> None:
        self.assertIn('./components/notifications.js?v=100', self.panel)
        self.assertIn('innerTab: "companion"', self.source)
        self.assertIn('openCredentialManagerTab?.(innerTab)', self.panel)
        self.assertIn('params.set("start_date", filters.start)', self.source)
        self.assertIn('params.set("end_date", filters.end)', self.source)
        self.assertIn("anchor.setUTCDate", self.source)
        self.assertNotIn('new Date(`${filters.start}T00:00:00`)', self.source)

    def test_all_target_selectors_use_the_canonical_linked_target_catalog(self) -> None:
        for marker in (
            "notificationTargetCatalog",
            "notificationTargetEntries",
            "_notificationTargetRows()",
            "_notificationTargetEntries()",
            "_renderNotificationTargetLabel",
            "notifications.targets.rubiseApp",
        ):
            self.assertIn(marker, self.source)
        self.assertIn("const deviceList = this._notificationTargetEntries();", self.source)
        self.assertIn("const deviceOptions = this._notificationTargetEntries();", self.source)
        self.assertIn("const devices = this._notificationTargetEntries();", self.source)
        self.assertIn("const mobileDevices = this._notificationTargetEntries()", self.source)



if __name__ == "__main__":
    unittest.main()
