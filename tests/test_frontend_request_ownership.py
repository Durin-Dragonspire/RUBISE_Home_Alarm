from pathlib import Path
import unittest


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


class FrontendRequestOwnershipTests(unittest.TestCase):
    def test_overview_migrates_connections_and_queues_refresh_during_load(self):
        source = (ROOT / "www/home_alarm/components/overview.js").read_text(
            encoding="utf-8"
        )
        self.assertIn("this._statusConnection !== this.hass.connection", source)
        connection_change = source.split(
            "this._statusConnection !== this.hass.connection", 1
        )[1].split("if (!this._cardStatusLoaded", 1)[0]
        self.assertIn("this._scheduleStatusRefresh()", connection_change)
        self.assertIn("this._statusConnection !== connection", source)
        self.assertIn("this._statusRefreshQueued = true", source)
        self.assertIn("generation !== this._statusRequestGeneration", source)

    def test_guided_dialog_deduplicates_polling_and_rejects_late_results(self):
        source = (
            ROOT / "www/home_alarm/components/guided_test_dialog.js"
        ).read_text(encoding="utf-8")
        load = source.split("async _load(quiet = false)", 1)[1].split(
            "async _command", 1
        )[0]
        self.assertIn("if (this._loadInFlight)", load)
        self.assertIn("generation !== this._requestGeneration", load)
        self.assertIn("!this._open", load)
        self.assertIn("!this._busy && this._load(true)", source)

    def test_system_health_coalesces_one_follow_up_and_rejects_old_connection(self):
        source = (ROOT / "www/home_alarm/components/system.js").read_text(
            encoding="utf-8"
        )
        queue = source.split("_queueSystemHealth(force = false)", 1)[1].split(
            "_scheduleSystemHealthRefresh", 1
        )[0]
        self.assertIn("this._systemHealthRefreshQueued = true", queue)
        self.assertIn("this.hass?.connection !== connection", queue)
        self.assertIn("this._queueSystemHealth(true)", queue)


if __name__ == "__main__":
    unittest.main()
