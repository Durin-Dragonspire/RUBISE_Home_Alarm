from pathlib import Path
import unittest


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


class AlarmCardSubscriptionLifecycleTests(unittest.TestCase):
    def test_late_event_subscription_is_released_after_disconnect_or_reconfigure(self):
        source = (ROOT / "www/card/rubise-alarm-card.js").read_text(encoding="utf-8")
        setup = source.split("async _setupUpdates()", 1)[1].split(
            "_scheduleRefresh(", 1
        )[0]
        disconnect = source.split("disconnectedCallback()", 1)[1].split(
            "getCardSize()", 1
        )[0]
        self.assertIn("const generation = ++this._updatesGeneration", setup)
        self.assertIn("generation !== this._updatesGeneration", setup)
        self.assertIn("this._updatesConnection !== connection", setup)
        self.assertIn("unsubscribe?.()", setup)
        self.assertIn("this._updatesGeneration += 1", disconnect)

    def test_live_config_and_connection_changes_rebuild_update_transport(self):
        source = (ROOT / "www/card/rubise-alarm-card.js").read_text(encoding="utf-8")
        set_config = source.split("setConfig(config)", 1)[1].split(
            "willUpdate(", 1
        )[0]
        updated = source.split("updated(changedProps)", 1)[1].split(
            "connectedCallback()", 1
        )[0]
        self.assertIn("if (this.isConnected)", set_config)
        self.assertIn("void this._loadStatus()", set_config)
        self.assertIn("void this._setupUpdates()", set_config)
        self.assertIn('changedProps.has("hass")', updated)
        self.assertIn("const previousHass = changedProps.get", updated)
        self.assertIn("&& previousHass", updated)
        self.assertIn("void this._loadStatus()", updated)
        self.assertIn("void this._setupUpdates()", updated)

    def test_initial_status_load_is_lightweight_and_duplicate_requests_are_coalesced(self):
        source = (ROOT / "www/card/rubise-alarm-card.js").read_text(encoding="utf-8")
        status = source.split("async _loadStatus()", 1)[1].split(
            "_timerTargetState(", 1
        )[0]
        self.assertIn("home_alarm/card/status?include_health=0", status)
        self.assertIn("currentRequest.connection === connection", status)
        self.assertIn("currentRequest.entity === entity", status)
        self.assertIn("return currentRequest.promise", status)
        self.assertIn("this._statusRequest === request", status)

    def test_card_status_projects_retained_activity_only_once(self):
        source = (ROOT / "api.py").read_text(encoding="utf-8")
        status = source.split("def _card_status_payload", 1)[1].split(
            "def _smart_card_setup_state", 1
        )[0]
        self.assertEqual(status.count("_card_recent_sensor_entries("), 1)
        self.assertIn("card_activity = _card_recent_sensor_entries(storage, 200)", status)
        self.assertIn("_card_active_sensors(storage, card_activity)", status)

    def test_history_config_subscription_moves_to_replacement_ha_connection(self):
        source = (ROOT / "www/history/view.js").read_text(encoding="utf-8")
        setup = source.split("async _subscribeConfigChanges()", 1)[1].split(
            "// Fetch the poll baseline", 1
        )[0]
        self.assertIn("this._configChangeConnection !== connection", setup)
        self.assertIn("this._configChangeUnsub()", setup)
        self.assertIn("await connection.subscribeEvents", setup)
        self.assertIn("this._configChangeUnsub !== pending", setup)
        self.assertIn("unsub?.()", setup)

    def test_card_status_and_history_requests_reject_stale_results(self):
        card = (ROOT / "www/card/rubise-alarm-card.js").read_text(encoding="utf-8")
        status = card.split("async _loadStatus()", 1)[1].split(
            "_timerTargetState(", 1
        )[0]
        disconnect = card.split("disconnectedCallback()", 1)[1].split(
            "getCardSize()", 1
        )[0]
        history = (ROOT / "www/history/view.js").read_text(encoding="utf-8")
        load_tab = history.split("async _loadTab(tabId)", 1)[1].split(
            "async _refreshAll()", 1
        )[0]
        poll = history.split("async _pollForUpdates()", 1)[1].split(
            "// ── Theme", 1
        )[0]

        self.assertIn("const generation = ++this._statusRequestGeneration", status)
        self.assertIn("generation !== this._statusRequestGeneration", status)
        self.assertIn("this.hass?.connection !== connection", status)
        self.assertIn("this._statusRequestGeneration += 1", disconnect)
        self.assertIn("this._tabLoading[tabId]", load_tab)
        self.assertIn("token !== this._tabLoadTokens[tabId]", load_tab)
        self.assertIn("this._pollInFlight", poll)


if __name__ == "__main__":
    unittest.main()
