from pathlib import Path
import unittest


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
SOURCE = (
    ROOT
    / "www"
    / "home_alarm"
    / "components"
    / "rf_bridge"
    / "state"
    / "rf-bridge-controller.js"
).read_text(encoding="utf-8")
PANEL_SOURCE = (
    ROOT / "www" / "home_alarm" / "components" / "rf_bridge.js"
).read_text(encoding="utf-8")


class RFBridgeFrontendLifecycleTests(unittest.TestCase):
    def test_controller_does_not_overwrite_global_beforeunload_owner(self):
        self.assertNotIn("window.onbeforeunload", SOURCE)
        self.assertIn(
            'window.addEventListener("beforeunload", this.beforeUnloadHandler)',
            SOURCE,
        )
        self.assertIn(
            'window.removeEventListener("beforeunload", this.beforeUnloadHandler)',
            SOURCE,
        )

    def test_destroy_releases_controller_state(self):
        destroy = SOURCE.split("destroy() {", 1)[1].split("subscribe(listener)", 1)[0]
        self.assertIn("this.stopPolling()", destroy)
        self.assertIn("this.dirtyKeys.clear()", destroy)
        self.assertIn("this.hass = null", destroy)
        self.assertIn("this.initialized = false", destroy)
        self.assertIn("this.lifecycleGeneration += 1", destroy)
        self.assertIn("this.pairingPollBusy = false", destroy)
        self.assertIn("this.activityPollBusy = false", destroy)

    def test_refreshes_ignore_obsolete_and_out_of_order_responses(self):
        for key in (
            "sensors",
            "pairingStatus",
            "pairingResult",
            "activity",
            "diagnostics",
        ):
            self.assertIn(f'this.beginRequest("{key}")', SOURCE)
        self.assertIn("this.isRequestCurrent(context)", SOURCE)
        self.assertIn("this.requestIds[context.key] === context.requestId", SOURCE)

    def test_polling_is_single_flight_and_generation_scoped(self):
        self.assertIn("this.pairingPollBusy || !this.initialized", SOURCE)
        self.assertIn("this.activityPollBusy || !this.initialized", SOURCE)
        self.assertIn("this.lifecycleGeneration === generation", SOURCE)
        self.assertIn("void this.pollActivityOnce()", SOURCE)
        self.assertIn(
            "!this.isCurrent(generation, hass) || !status || status.active",
            SOURCE,
        )

    def test_panel_reconnects_controller_and_resize_observer(self):
        connected = PANEL_SOURCE.split("connectedCallback() {", 1)[1].split(
            "disconnectedCallback() {", 1
        )[0]
        self.assertIn("this.viewConnected = true", connected)
        self.assertIn("this.resizeObserver?.observe(this)", connected)
        self.assertIn("this.ensureControllerInitialized()", connected)

        disconnected = PANEL_SOURCE.split("disconnectedCallback() {", 1)[1].split(
            "firstUpdated() {", 1
        )[0]
        self.assertIn("this.viewConnected = false", disconnected)
        self.assertIn("this.controller.destroy()", disconnected)
        self.assertIn("window.clearTimeout(this.noticeTimer)", disconnected)

    def test_routine_hass_updates_do_not_reinitialize_or_cancel_valid_work(self):
        updated = PANEL_SOURCE.split("updated(changed) {", 1)[1].split(
            "async ensureControllerInitialized()", 1
        )[0]
        self.assertIn("this.controller.updateHass(this.hass)", updated)
        self.assertIn("else {", updated)
        self.assertIn("this.ensureControllerInitialized()", updated)

        current = SOURCE.split("isCurrent(generation, hass) {", 1)[1].split(
            "isRequestCurrent(context)", 1
        )[0]
        self.assertIn("this.lifecycleGeneration === generation", current)
        self.assertNotIn("this.hass === hass", current)
        self.assertIn("updateHass(hass)", SOURCE)

    def test_panel_suppresses_obsolete_async_results_and_success_notices(self):
        self.assertIn("isViewCurrent(generation, hass)", PANEL_SOURCE)
        self.assertIn("if (!saved || !this.isViewCurrent(generation, hass)) return", PANEL_SOURCE)
        self.assertIn("if (!result || !this.isViewCurrent(generation, hass)) return", PANEL_SOURCE)
        self.assertIn("if (!this.viewConnected)", PANEL_SOURCE)


if __name__ == "__main__":
    unittest.main()
