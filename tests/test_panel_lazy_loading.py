"""Regression coverage for bounded config-panel startup loading."""

from pathlib import Path
import re
import unittest

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
PANEL = (ROOT / "www" / "home_alarm" / "panel.js").read_text(encoding="utf-8")
INIT = (ROOT / "__init__.py").read_text(encoding="utf-8")
I18N = (ROOT / "www" / "home_alarm" / "i18n" / "index.js").read_text(encoding="utf-8")
REGISTRY = (ROOT / "www" / "home_alarm" / "i18n" / "registry.js").read_text(encoding="utf-8")


class PanelLazyLoadingTests(unittest.TestCase):
    def test_panel_does_not_eagerly_import_every_tab(self):
        self.assertNotIn("for (const item of COMPONENT_IMPORTS)", PANEL)
        self.assertIn("const COMPONENT_IMPORT_PROMISES = new Map()", PANEL)
        self.assertIn("loadForegroundComponentImports(id, retry)", PANEL)
        self.assertIn('void this._loadTabComponents("overview")', PANEL)
        self.assertIn("return this._loadTabComponents(nextTab).then", PANEL)

    def test_active_tab_has_loading_boundary_before_custom_element_render(self):
        self.assertIn("!customElements.get(tabDefinition.tag)", PANEL)
        self.assertIn("this._loadingTabIds.has(this._tab)", PANEL)
        self.assertIn("ha-circular-progress active", PANEL)

    def test_only_english_catalog_is_a_static_catalog_import(self):
        static_catalog_imports = re.findall(r'^import .* from "\./([^\"]+\.js)\?v=', I18N, re.MULTILINE)
        self.assertEqual(static_catalog_imports, ["en.js", "registry.js"])
        self.assertIn("const CATALOGS = { en }", I18N)
        self.assertIn("const CATALOG_PROMISES = new Map()", I18N)

    def test_every_non_english_registry_catalog_has_a_lazy_loader(self):
        language_ids = re.findall(r'^    "id": "([^"]+)"', REGISTRY, re.MULTILINE)
        self.assertIn("en", language_ids)
        for language_id in language_ids:
            if language_id != "en":
                self.assertIn(f'  "{language_id}": () => import(', I18N)

    def test_initial_snapshot_renders_before_noncritical_catalog_and_subscriptions(self):
        fetch = 'const snapshot = await this.hass.callApi("GET", "home_alarm/config");'
        apply = "this._applyConfigSnapshot(snapshot);"
        background = "void Promise.allSettled(["
        self.assertLess(PANEL.index(fetch), PANEL.index(apply, PANEL.index(fetch)))
        self.assertLess(PANEL.index(apply, PANEL.index(fetch)), PANEL.index(background))
        load_start = PANEL.index("async _loadConfigNow(")
        critical_block = PANEL[load_start:PANEL.index("_reloadConfigSafely", load_start)]
        self.assertNotIn("await loadCatalog(", critical_block)
        self.assertNotIn("await this._stateCoordinator.subscribe", critical_block)
        self.assertNotIn("await this._subscribeTransitionRecovery", critical_block)

    def test_overview_bootstraps_from_parallel_compact_status_request(self):
        self.assertIn('this._overviewStatusPromise = this.hass', PANEL)
        self.assertIn('.callApi("GET", "home_alarm/card/status")', PANEL)
        self.assertNotIn("include_health=0", PANEL)
        self.assertIn("void overviewStatus.then(status => {", PANEL)
        self.assertIn("this._adoptOverviewStatus(status)", PANEL)
        self.assertIn("if (status) this._schedulePostPaintWarmup()", PANEL)
        self.assertIn("const renderConfig = this._config || this._bootstrapConfig", PANEL)
        self.assertIn(".initialStatusPromise=${this._overviewStatusPromise}", PANEL)
        self.assertIn(".initialStatus=${this._overviewStatusSnapshot}", PANEL)
        self.assertIn('this.hass.states?.[findAlarmEntityId(this.hass)]?.state', PANEL)
        bootstrap = PANEL[PANEL.index('this._applyOverviewBootstrap({'):PANEL.index('void this._loadConfig()', PANEL.index('this._applyOverviewBootstrap({'))]
        self.assertIn('this._schedulePostPaintWarmup()', bootstrap)
        will_update = PANEL[PANEL.index("willUpdate("):PANEL.index("_language()", PANEL.index("willUpdate("))]
        self.assertIn("this._initializeHass()", will_update)
        self.assertNotIn("this._hassReady = true", will_update)

    def test_optional_form_controls_do_not_block_panel_definition(self):
        self.assertIn('void import("./components/form_controls.js?v=12").catch', PANEL)
        self.assertNotIn('await import("./components/form_controls.js?v=12")', PANEL)

    def test_tabs_load_progressively_after_first_paint_and_on_user_intent(self):
        self.assertIn('link.rel = "modulepreload"', PANEL)
        self.assertIn("scheduleComponentWarmup", PANEL)
        self.assertIn("requestIdleCallback", PANEL)
        self.assertIn("@pointerenter=${() => this._warmTab(tab.id)}", PANEL)
        self.assertIn("@focus=${() => this._warmTab(tab.id)}", PANEL)
        self.assertIn("@touchstart=${() => this._warmTab(tab.id)}", PANEL)
        overview = (ROOT / "www" / "home_alarm" / "components" / "overview.js").read_text(encoding="utf-8")
        self.assertIn('if (this.config?.__overview_bootstrap === true) return ""', overview)
        warmup = PANEL[PANEL.index("_schedulePostPaintWarmup()"):PANEL.index("_setTab(tabId)", PANEL.index("_schedulePostPaintWarmup()"))]
        self.assertIn("modulePreload(orderedIds.slice(0, 1))", warmup)
        self.assertIn("scheduleComponentWarmup(orderedIds)", warmup)
        self.assertIn('"system", "notifications", "devices", "sensors"', PANEL)
        self.assertNotIn("scheduleComponentWarmup([...tabIds, \"setup_wizard\"])", warmup)

    def test_background_loader_is_serial_and_foreground_clicks_are_promoted(self):
        self.assertIn('LAST_TAB_CACHE_KEY = "rubise_home_alarm_panel_last_tab_v1"', PANEL)
        self.assertIn("this._lastTabId = readLastTabId()", PANEL)
        self.assertIn("writeLastTabId(nextTab)", PANEL)
        self.assertIn("const BACKGROUND_IMPORT_QUEUE = []", PANEL)
        self.assertIn("if (foregroundImportCount > 0)", PANEL)
        self.assertGreaterEqual(PANEL.count("if (!BACKGROUND_IMPORT_QUEUE.length)"), 2)
        self.assertIn("const tabId = BACKGROUND_IMPORT_QUEUE.shift()", PANEL)
        self.assertIn("await loadForegroundComponentImports(id, retry)", PANEL)
        self.assertIn("removeBackgroundImport(tabId)", PANEL)
        self.assertNotIn("modulePrefetch", PANEL)

    def test_static_cache_remains_disabled_while_imports_are_versioned(self):
        self.assertIn("cache_headers=False", INIT)
        runtime_imports = re.findall(
            r'(?:from\s+|import\()["\'](\.{1,2}/[^"\']+\.js(?:\?[^"\']*)?)["\']',
            PANEL,
        )
        self.assertTrue(runtime_imports)
        for specifier in runtime_imports:
            self.assertIn("?v=", specifier, specifier)

    def test_uncached_tab_switches_immediately_and_uses_loading_boundary(self):
        setter = PANEL[PANEL.index("_setTab(tabId)"):PANEL.index("_handleNavigateTab", PANEL.index("_setTab(tabId)"))]
        self.assertIn("this._pendingTab = definition && !customElements.get(definition.tag) ? nextTab : null", setter)
        self.assertIn("return this._loadTabComponents(nextTab).then", setter)
        self.assertLess(setter.index("this._tab = nextTab"), setter.index("return this._loadTabComponents(nextTab).then"))
        self.assertIn("this._pendingTab = null", setter)

    def test_navigation_uses_cache_then_bounded_all_tabs_fallback(self):
        self.assertIn('TAB_REGISTRY_CACHE_KEY = "rubise_home_alarm_panel_tab_registry_v1"', PANEL)
        self.assertIn("readCachedTabRegistry()", PANEL)
        self.assertIn("writeCachedTabRegistry(this._navigationVisibleTabIds, revision)", PANEL)
        self.assertIn("TAB_PREFERENCES_DEADLINE_MS = 300", PANEL)
        self.assertIn('this.hass.callApi("GET", "home_alarm/panel/preferences")', PANEL)
        self.assertIn("if (this._navigationFallbackVisible) return TABS", PANEL)
        self.assertIn("this._applyNavigationPreferences(snapshot)", PANEL)

    def test_non_overview_tab_shows_progress_while_config_loads(self):
        render = PANEL[PANEL.index("_renderTabContent()"):PANEL.index("render()", PANEL.index("_renderTabContent()"))]
        self.assertNotIn('if (!this._config && this._tab !== "overview") return html``', render)
        self.assertIn('if (!this._config && this._tab !== "overview")', render)
        self.assertIn('role="status"', render)

    def test_panel_preferences_api_is_compact_and_registered(self):
        api = (ROOT / "api.py").read_text(encoding="utf-8")
        block = api.split("class AlarmPanelPreferencesView", 1)[1].split("class AlarmConfigView", 1)[0]
        self.assertIn('url = "/api/home_alarm/panel/preferences"', block)
        self.assertIn("_require_admin_session(request)", block)
        self.assertIn('"hidden_tabs": hidden_tabs or []', block)
        self.assertNotIn("system_health", block)
        self.assertIn("register(AlarmPanelPreferencesView)", api)

    def test_unresolved_edits_warn_on_navigation_and_unlock_is_memory_only(self):
        self.assertIn('window.addEventListener("beforeunload", this._handleBeforeUnload)', PANEL)
        self.assertIn('this._saveCoordinator?.hasPendingWork', PANEL)
        self.assertIn('this._editingGrant = result', PANEL)
        self.assertNotIn('localStorage.setItem("config', PANEL)

    def test_language_changes_trigger_catalog_load(self):
        self.assertIn('section === "ui" && data?.language', PANEL)
        self.assertIn("loadCatalog(normalizePanelLanguage(data.language))", PANEL)


if __name__ == "__main__":
    unittest.main()
