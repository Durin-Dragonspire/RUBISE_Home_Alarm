from pathlib import Path
import unittest


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


class UnifiedResourceLifecycleUITests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.devices = (ROOT / "www/home_alarm/components/devices.js").read_text(encoding="utf-8")
        cls.api = (ROOT / "api.py").read_text(encoding="utf-8")

    def test_lifecycle_center_has_all_states_and_row_scoped_busy_state(self):
        for state in ("active", "excluded", "suppressed", "needs_attention"):
            self.assertIn(f'"{state}"', self.devices)
        self.assertIn("_lifecycleBusy = new Set()", self.devices)
        self.assertNotIn("this._busy = true", self.devices.split("async _applyLifecyclePreview", 1)[1].split("_renderLifecycleCenter", 1)[0])

    def test_lifecycle_actions_reject_overlaps_and_recover_from_stale_tokens(self):
        self.assertIn("keys.some(key => this._lifecycleBusy.has(key)) || this._lifecyclePreview", self.devices)
        self.assertIn("this._lifecycleMutationGeneration", self.devices)
        self.assertIn('"lifecycle_preview_stale", "lifecycle_preview_expired"', self.devices)
        self.assertIn("await this._loadLifecycleCatalog({ force: true })", self.devices)
        self.assertIn("stale || uncertain ? null", self.devices)
        apply = self.devices.split("async _applyLifecyclePreview", 1)[1].split("async _discoverMobileDevices", 1)[0]
        self.assertNotIn("this._emitReloadConfig()", apply)

    def test_preview_is_required_and_dialog_is_horizontally_constrained(self):
        self.assertIn('"home_alarm/lifecycle/preview"', self.devices)
        self.assertIn('"home_alarm/lifecycle/apply"', self.devices)
        self.assertIn("preview_token", self.devices)
        self.assertIn("confirmed: true", self.devices)
        self.assertIn("overflow-x: hidden", self.devices)
        self.assertIn("max-width: 100%", self.devices)

    def test_restore_explains_and_guides_the_required_enable_step(self):
        self.assertIn('_lifecycleRestoreFollowup: { state: true }', self.devices)
        self.assertIn('if (dialog.action === "restore")', self.devices)
        self.assertIn('this._lifecycleView = "active"', self.devices)
        self.assertIn('this._lifecycleRestoreFollowup = { keys: [...dialog.keys] }', self.devices)
        self.assertIn('_enableRestoredLifecycleResources()', self.devices)
        self.assertIn('this._previewLifecycle("enable", rows)', self.devices)
        self.assertIn('["restore", "purge", "forget"].includes(dialog.action)', self.devices)

        english = (ROOT / "www/home_alarm/i18n/en.js").read_text(encoding="utf-8")
        self.assertIn("remain suspended until you press Enable", english)

    def test_apply_response_is_not_blocked_by_runtime_reconciliation(self):
        self.assertIn("_callLifecycleApi", self.devices)
        self.assertIn("lifecycle_request_timeout", self.devices)
        apply_view = self.api.split("class AlarmLifecycleApplyView", 1)[1]
        self.assertIn("_schedule_lifecycle_runtime_reconciliation(hass)", apply_view)
        self.assertNotIn("await reload_method()", apply_view)
        self.assertIn("_await_started_api_operation(", self.api)
        self.assertIn("hass, reload_method(), timeout=5.0", self.api)

    def test_apply_reuses_config_lock_transaction_without_reentering_lock(self):
        apply_view = self.api.split("class AlarmLifecycleApplyView", 1)[1]
        self.assertIn("config_lock_transaction(request, storage)", apply_view)
        self.assertIn("async def apply_transaction()", apply_view)
        self.assertIn("results, transaction_error = await apply_transaction()", apply_view)

    def test_lifecycle_center_is_not_blocked_by_entity_discovery(self):
        render = self.devices.split("render() {", 1)[1]
        self.assertIn('this._section === "lifecycle"\n        ? this._renderLifecycleCenter()', render)
        self.assertNotIn('${this._loading && !this._entities ? html`<div class="loading-wrap"', render)

    def test_common_api_is_separate_from_specialized_subsystems(self):
        for route in (
            "/api/home_alarm/lifecycle/catalog",
            "/api/home_alarm/lifecycle/preview",
            "/api/home_alarm/lifecycle/apply",
        ):
            self.assertIn(route, self.api)
        lifecycle = (ROOT / "resource_lifecycle.py").read_text(encoding="utf-8")
        self.assertIn("specialized_owner", lifecycle)
        self.assertIn("lifecycle_resource_specialized_owner", lifecycle)
        self.assertNotIn('"esphome_device"', lifecycle.split("RESOURCE_TYPES", 1)[1].split("LIFECYCLE_STATES", 1)[0])
        self.assertNotIn('"rf_bridge_sensor"', lifecycle.split("RESOURCE_TYPES", 1)[1].split("LIFECYCLE_STATES", 1)[0])


if __name__ == "__main__":
    unittest.main()
