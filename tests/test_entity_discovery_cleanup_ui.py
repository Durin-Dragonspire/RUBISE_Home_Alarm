from pathlib import Path
import unittest


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


class EntityDiscoveryCleanupUITests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.source = (ROOT / "www/home_alarm/components/devices.js").read_text(
            encoding="utf-8"
        )

    def test_all_three_discovery_surfaces_use_the_shared_lifecycle(self):
        for category in ("action_target", "alarm_sensor", "event_source"):
            with self.subTest(category=category):
                self.assertIn(
                    f'_cleanupDiscoveredEntity("{category}"',
                    self.source,
                )
                self.assertIn(
                    f'_renderExcludedEntities("{category}")',
                    self.source,
                )
        self.assertIn(
            '"home_alarm/device_capabilities/discovery_lifecycle"',
            self.source,
        )

    def test_structured_api_errors_never_render_as_objects(self):
        unregister = self.source.split("async _unregisterTarget", 1)[1].split(
            "_entityCleanupKey", 1
        )[0]
        self.assertIn("this._apiErrorMessage", unregister)
        self.assertNotIn("err?.message ||", unregister)
        self.assertIn("formatLocalizedApiError", self.source)
        self.assertNotIn("JSON.stringify(value ?? error)", self.source)

    def test_cleanup_is_reversible_until_explicit_permanent_purge(self):
        cleanup = self.source.split("async _cleanupDiscoveredEntity", 1)[1].split(
            "_excludedEntities", 1
        )[0]
        removed = self.source.split("_renderExcludedEntities(category)", 1)[1].split(
            "// ── Custom target dialog", 1
        )[0]
        self.assertIn('const operation = action || "exclude"', cleanup)
        self.assertIn('operation === "exclude" || operation === "purge"', cleanup)
        self.assertIn('"purge"', removed)
        self.assertNotIn('this._entityIsUnavailable(e) ? t("common.delete")', self.source)
        self.assertIn("config_lock", (ROOT / "www/home_alarm/panel.js").read_text(encoding="utf-8"))

    def test_cleanup_reconciles_in_background_without_global_page_reload(self):
        cleanup = self.source.split("async _cleanupDiscoveredEntity", 1)[1].split(
            "_excludedEntities", 1
        )[0]
        self.assertIn("_applyEntityLifecycleResult", cleanup)
        self.assertIn("_queueEntityLifecycleRefresh", cleanup)
        self.assertNotIn("await this._discover()", cleanup)
        self.assertNotIn("await this._loadCapabilities()", cleanup)
        self.assertNotIn("this._emitReloadConfig()", cleanup)
        self.assertIn("Promise.all", cleanup)

    def test_removed_entities_never_leak_across_discovery_categories(self):
        excluded = self.source.split("_excludedEntities(category)", 1)[1].split(
            "_renderExcludedEntities", 1
        )[0]
        self.assertIn('category === "action_target"', excluded)
        self.assertIn("discovery === undefined ? storedCategory : {}", excluded)
        self.assertNotIn(
            "this._registryPayload()?.excluded_entities\n      || this.config",
            excluded,
        )


if __name__ == "__main__":
    unittest.main()
