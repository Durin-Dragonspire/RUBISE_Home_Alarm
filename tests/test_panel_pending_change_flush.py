from pathlib import Path
import unittest


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


class ImmediatePanelCommitTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.panel = (ROOT / "www/home_alarm/panel.js").read_text(encoding="utf-8")
        cls.coordinator = (
            ROOT / "www/home_alarm/components/config_mutation_coordinator.js"
        ).read_text(encoding="utf-8")
        cls.system = (ROOT / "www/home_alarm/components/system.js").read_text(encoding="utf-8")

    def test_navigation_does_not_submit_or_flush_edits(self):
        switch = self.panel.split("_setTab(tabId)", 1)[1].split(
            "_flushActiveComponentPendingChanges", 1
        )[0]
        self.assertNotIn("flushPendingChanges", switch)
        self.assertNotIn("saveCoordinator.drain", switch)
        self.assertNotIn("tab_switch", switch)

    def test_lifecycle_only_warns_about_unresolved_changes(self):
        self.assertIn('window.addEventListener("beforeunload", this._handleBeforeUnload)', self.panel)
        beforeunload = self.panel.split("this._handleBeforeUnload =", 1)[1].split(
            "this._dialogDraftTouched = false;", 1
        )[0]
        self.assertIn("this._hasWorkAtRisk()", beforeunload)
        at_risk = self.panel.split("_hasWorkAtRisk() {", 1)[1].split("}", 1)[0]
        self.assertIn("this._hasUnconfirmedConfigWork()", at_risk)
        self.assertIn("this._hasUnsavedDialogDraft()", at_risk)
        self.assertIn("event.preventDefault()", beforeunload)
        self.assertNotIn("flush", beforeunload)
        self.assertNotIn("keepalive", beforeunload)
        self.assertNotIn("_callConfigUpdateKeepalive", self.panel)

    def test_unacknowledged_dialog_writes_block_silent_unload(self):
        # Dialogs close on Save, so specialized writes that bypass the queue
        # must still count as unconfirmed until the backend answers.
        guard = self.panel.split("_hasUnconfirmedConfigWork() {", 1)[1].split("}", 1)[0]
        self.assertIn("this._saveCoordinator?.hasPendingWork", guard)
        self.assertIn("this._configWritesInFlight > 0", guard)
        lane = self.panel.split("_runConfigWrite(operation) {", 1)[1].split(
            "_hasUnconfirmedConfigWork() {", 1
        )[0]
        increment = lane.index("this._configWritesInFlight += 1")
        chained = lane.index(".then(() => operation())")
        self.assertLess(increment, chained)
        self.assertIn(".finally(", lane)
        self.assertIn("this._configWritesInFlight - 1", lane)
        render = self.panel.split("_renderSaveStatus(t)", 1)[1].split(
            "_renderTabContent", 1
        )[0]
        self.assertIn("this._configWritesInFlight > 0", render)

    def test_in_panel_navigation_is_guarded_and_saved_edits_keep_draining(self):
        self.assertIn('window.addEventListener("click", this._handleLeaveClick, true)', self.panel)
        self.assertIn('window.removeEventListener("click", this._handleLeaveClick, true)', self.panel)
        leave = self.panel.split("this._handleLeaveClick = (event) => {", 1)[1].split(
            "_isOwnPanelPath(pathname) {", 1
        )[0]
        self.assertIn("this._isOwnPanelPath(url.pathname)", leave)
        self.assertIn('node.hasAttribute("data-panel")', leave)
        self.assertNotIn('tag === "ha-md-list-item"', leave)
        self.assertIn("if (!this._hasWorkAtRisk()) return;", leave)
        self.assertIn('window.confirm(this._t()("settingsSave.leaveConfirm"))', leave)
        self.assertIn("event.preventDefault();", leave)
        self.assertIn("event.stopImmediatePropagation();", leave)
        withdraw = self.panel.split("withdraw: (operationId) => {", 1)[1].split(
            "},", 1
        )[0]
        self.assertIn("this._saveCoordinator.dropFailed(operationId)", withdraw)
        reload = self.panel.split("_reloadConfigSafely(event = null) {", 1)[1].split(
            "_handleResolveSyncConflict", 1
        )[0]
        self.assertIn("allowDirty: detail.allowDirty === true", reload)
        self.assertIn("this._saveCoordinator.reapplyPending()", reload)
        draft_types = self.panel.split("for (const type of [", 1)[1].split("]", 1)[0]
        self.assertIn('"selected-changed"', draft_types)
        self.assertNotIn('"click"', draft_types)
        detach = self.panel.split("disconnectedCallback() {", 1)[1].split(
            'window.removeEventListener("error"', 1
        )[0]
        self.assertIn("this._configWriteTail", detach)
        self.assertIn("coordinator.flush()", detach)
        self.assertIn("coordinator?.disconnect", detach)
        draft = self.panel.split("_hasUnsavedDialogDraft() {", 1)[1].split("_hasWorkAtRisk()", 1)[0]
        self.assertIn("this._hasOpenDialogInTree(this.renderRoot)", draft)
        self.assertIn("this._dialogDraftTouched = false;", draft)

    def test_direct_writes_hold_off_live_reconcile_until_settled(self):
        dirty = self.panel.split("getDirtySections: () => {", 1)[1].split("},", 1)[0]
        self.assertIn('this._configWritesInFlight > 0 ? [...sections, "config_write"]', dirty)
        lane = self.panel.split("_runConfigWrite(operation) {", 1)[1].split(
            "_hasUnconfirmedConfigWork() {", 1
        )[0]
        self.assertIn("resolveConflict", lane.split(".finally(", 1)[1])

    def test_chip_reports_writes_and_direct_failures_honestly(self):
        render = self.panel.split("_renderSaveStatus(t)", 1)[1].split(
            "_renderTabContent", 1
        )[0]
        self.assertIn('["failed", "conflict", "unlock", "discardFailed"]', render)
        self.assertIn("if (this._configWritesInFlight > 0 && !actionState)", render)
        self.assertIn('state = "directFailed"', render)
        wrapper = self.panel.split("_callComponentApi(method, path, body)", 1)[1].split(
            "_resolveConfigOperation(operationId) {", 1
        )[0]
        self.assertIn("this._directWriteError = formatLocalizedApiError(", wrapper)
        self.assertIn('this._directWriteError = "";', wrapper)
        audit = self.panel.split('response?.audit_projection === "pending"', 1)[1][:400]
        self.assertIn("...(this._saveStatus || {})", audit)

    def test_background_runtime_reload_does_not_pin_the_chip_to_saving(self):
        wrapper = self.panel.split("_callComponentApi(method, path, body)", 1)[1].split(
            "_parseApiError", 1
        )[0]
        self.assertNotIn('=== "pending"', wrapper)

    def test_completed_edits_enter_the_queue_immediately(self):
        schedule = self.panel.split("_enqueueConfigMutation(section", 1)[1].split(
            "_applyLocalConfigPatch", 1
        )[0]
        self.assertIn("this._saveCoordinator.enqueue", schedule)
        self.assertNotIn("setTimeout", schedule)
        self.assertNotIn("countdown", schedule)
        self.assertIn("onRetrySuccess", schedule)

    def test_patch_and_command_contracts_are_explicit(self):
        classifier = self.panel.split("_isImmediateConfigUpdate", 1)[1].split(
            "_hasOpenDialogInTree", 1
        )[0]
        self.assertIn("patchSections", classifier)
        self.assertIn('"recipes_smart_arm_triggers"', classifier)
        self.assertNotIn('"external_event_sources"', classifier)
        self.assertIn("return !patchSections.has(normalized)", classifier)

    def test_failed_edits_have_recovery_actions(self):
        render = self.panel.split("_renderSaveStatus(t)", 1)[1].split(
            "_renderTabContent", 1
        )[0]
        self.assertIn('this._saveCoordinator.retry()', render)
        self.assertIn('this._saveCoordinator.discard()', render)
        self.assertIn("resolveOperation(operation.operationId, false)", render)
        self.assertIn("resolveOperation(operation.operationId, true)", render)

    def test_background_save_settings_are_absent(self):
        self.assertNotIn("_updateBackgroundSaveSettings", self.system)
        self.assertNotIn("_backgroundSaveSettings", self.system)
        self.assertNotIn("saveNow", self.panel)
        self.assertNotIn("BackgroundSave", self.panel)

    def test_device_refresh_keeps_existing_page_interactive(self):
        devices = (ROOT / "www/home_alarm/components/devices.js").read_text(encoding="utf-8")
        self.assertIn("this._loading && !this._entities ?", devices)

    def test_every_panel_component_uses_the_shared_config_event(self):
        self.assertIn("@config-update=${this._handleConfigUpdate}", self.panel)
        self.assertIn("operationId", self.coordinator)
        self.assertIn("base_revision", self.panel)

    def test_specialized_component_mutations_share_the_panel_write_lane(self):
        wrapper = self.panel.split("_callComponentApi(method, path, body)", 1)[1].split(
            "_parseApiError", 1
        )[0]
        self.assertIn("panelWriteKind(method, path, body)", wrapper)
        self.assertIn("this._runConfigWrite", wrapper)
        self.assertIn("panel_write_contract: 1", wrapper)
        self.assertIn("base_revision:", wrapper)
        self.assertIn("this._callApiWithConfigLock", wrapper)
        self.assertIn("this._panelCommandTail", wrapper)
        request_intent = wrapper.index("const requestIntent =")
        write_lane = wrapper.index("return this._runConfigWrite", request_intent)
        request_body = wrapper.index("const requestBody =", write_lane)
        self.assertLess(write_lane, request_body)
        self.assertIn("immutableBody.base_revision", wrapper[request_body:request_body + 400])

    def test_lost_responses_are_resolved_by_receipt_before_saved_is_shown(self):
        wrapper = self.panel.split("_callComponentApi(method, path, body)", 1)[1].split(
            "_parseApiError", 1
        )[0]
        config_update = self.panel.split("async _updateConfigNow", 1)[1].split(
            "_handleConfigUpdate", 1
        )[0]
        self.assertIn("responseWasLost", wrapper)
        self.assertIn("_resolveConfigOperation(operationId)", wrapper)
        self.assertIn("_rehydrateSpecializedReplay", wrapper)
        self.assertIn("responseWasLost", config_update)
        self.assertIn("outcome?.status !== \"committed\"", config_update)

    def test_rf_lifecycle_preview_is_not_classified_as_a_config_commit(self):
        classifier = self.panel.split("function panelWriteKind", 1)[1].split(
            "function immutableApiPayload", 1
        )[0]
        self.assertIn('normalizedPath === "home_alarm/rf_bridge/sensors/delete"', classifier)
        self.assertIn('action === "preview"', classifier)


if __name__ == "__main__":
    unittest.main()
