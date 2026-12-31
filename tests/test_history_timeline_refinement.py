"""Frontend regression coverage for the Alarm History second-pass layout."""

from pathlib import Path
import unittest


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


class HistoryTimelineRefinementTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.timeline = (ROOT / "www/history/components/tab-timeline.js").read_text(
            encoding="utf-8"
        )
        cls.panel = (ROOT / "www/history/view.js").read_text(encoding="utf-8")
        cls.panel_registration = (ROOT / "panel_history.py").read_text(encoding="utf-8")

    def test_timeline_owns_its_search_and_filter_toolbar(self):
        self.assertIn('class="timeline-search"', self.timeline)
        self.assertIn('new CustomEvent("search-change"', self.timeline)
        self.assertIn("aria-pressed=${active}", self.timeline)
        self.assertIn('this._tab !== "maintenance" && this._tab !== "timeline"', self.panel)
        self.assertIn('@search-change=${event =>', self.panel)

    def test_large_days_render_incrementally(self):
        self.assertIn("const INITIAL_DAY_BATCH = 100;", self.timeline)
        self.assertIn("items.slice(0, visibleLimit)", self.timeline)
        self.assertIn("this._showMore(dayStr, items.length)", self.timeline)

    def test_controls_are_theme_neutral_and_actions_are_explicit(self):
        self.assertIn("background: var(--bg-surface);", self.timeline)
        self.assertIn('class="details-btn"', self.timeline)
        self.assertIn('class="replay-btn"', self.timeline)
        self.assertNotIn('t("history.timeline.session")', self.timeline)

    def test_standalone_panel_background_fills_the_viewport(self):
        # Home Assistant's custom panel wrapper has no definite height, so
        # height: 100% alone ends the background where short content ends.
        host = self.panel.split(":host {", 1)[1].split("}", 1)[0]
        self.assertIn("min-height: 100dvh;", host)
        self.assertIn(":host([embedded]) { min-height: 0; }", self.panel)
        shell = self.panel.split("\n      .shell {", 1)[1].split("}", 1)[0]
        self.assertIn("min-height: inherit;", shell)
        self.assertIn('view.js?v=32', (ROOT / "www/history/panel.js").read_text(encoding="utf-8"))
        self.assertIn('history/view.js?v=32', (ROOT / "www/home_alarm/panel.js").read_text(encoding="utf-8"))

    def test_tab_widths_and_cache_versions_are_scoped(self):
        self.assertIn(".content-inner.heatmap { max-width: 1560px; }", self.panel)
        self.assertIn(".content-inner.maintenance { max-width: 1240px; }", self.panel)
        self.assertIn('tab-timeline.js?v=34', self.panel)
        self.assertIn('panel.js?v=133', self.panel_registration)


if __name__ == "__main__":
    unittest.main()
