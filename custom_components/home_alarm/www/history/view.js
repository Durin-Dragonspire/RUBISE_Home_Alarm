// Shared by the sidebar panel and the explicitly opened configuration tab.
if (!customElements.get("home-alarm-history")) {

  // ── Acquire Lit ─────────────────────────────────────────────────────────────
  let LitElement = window.LitElement;
  let html       = window.html;
  let css        = window.css;

  if (!LitElement) {
    await customElements.whenDefined("ha-card");
    LitElement = Object.getPrototypeOf(customElements.get("ha-card"));
  }

  if (!html || !css) {
    html = (strings, ...values) => ({ _$litType$: 1, strings, values });

    css = (strings, ...values) => {
      let t = strings[0];
      for (let i = 0; i < values.length; i++) {
        const v = values[i];
        t += (v != null && v.cssText !== undefined ? v.cssText : String(v ?? "")) + strings[i + 1];
      }
      let _sheet;
      return {
        cssText: t,
        _$cssResult$: true,
        get styleSheet() {
          if (!_sheet) { _sheet = new CSSStyleSheet(); _sheet.replaceSync(t); }
          return _sheet;
        },
      };
    };
  }

  // Back-fill so imported components can call getLit()
  window.LitElement = LitElement;
  window.html       = html;
  window.css        = css;

  // Keep successful dependencies shared with the sidebar. A failed ES module
  // URL may stay in the browser module map until the document is reloaded.
  const retry = new URL(import.meta.url).searchParams.get("retry");
  async function loadModule(url) {
    try {
      return await import(url);
    } catch (error) {
      if (!retry) throw error;
      const fresh = new URL(url, import.meta.url);
      fresh.searchParams.set("retry", retry);
      return import(fresh.href);
    }
  }

  // ── Load components ──────────────────────────────────────────────────────────
  await Promise.all([
    loadModule("./components/tab-timeline.js?v=34"),
    loadModule("./components/tab-alarms.js?v=16"),
    loadModule("./components/tab-sensors.js?v=16"),
    loadModule("./components/tab-users.js?v=15"),
    loadModule("./components/tab-heatmap.js?v=30"),
    loadModule("./components/tab-maintenance.js?v=15"),
    loadModule("./components/dialog-replay.js?v=8"),
    loadModule("./components/dialog-calendar.js?v=10"),
    loadModule("./components/dialog-heatmap-detail.js?v=10"),
  ]);

  // ── Imports ───────────────────────────────────────────────────────────────────
  const {
    createTranslator,
    loadCatalog,
    normalizePanelLanguage,
  } = await loadModule("../home_alarm/i18n/index.js?v=265");

  const {
    normalizeClockFormat,
  } = await loadModule("../home_alarm/utils.js?v=34");

  const { heartguard } = await loadModule("../home_alarm/components/rubise_brand.js?v=1");

  const {
    exportTimelineCSV,
    exportAlarmsCSV,
    exportSensorsCSV,
    exportUsersCSV,
    formatDateTime,
    formatDate,
    formatDateLabel,
    formatContextLabel,
    formatModeLabel,
    humanizeToken,
  } = await loadModule("./utils.js?v=13");

  const {
    getSavedPreference,
    setThemePreference,
    resolveTheme,
    getHistoryThemeClass,
    getHistoryUiElementsClass,
    normalizeHistoryTheme,
    normalizeHistoryUiElements,
    getSavedHistoryTheme,
    getSavedHistoryUiElements,
    setHistoryTheme,
    setHistoryUiElements,
    SUPPORTED_HISTORY_THEMES,
    SUPPORTED_HISTORY_UI_ELEMENTS,
  } = await loadModule("./theme.js?v=6");

  const themeStylesheet = new URL("./theme.css?v=8", import.meta.url).href;

  // ── Tab definitions ──────────────────────────────────────────────────────────
  const TABS = [
    { id: "timeline", labelKey: "history.tabs.timeline", shortKey: "history.tabs.timelineShort" },
    { id: "alarms",   labelKey: "history.tabs.alarms",   shortKey: "history.tabs.alarmsShort" },
    { id: "sensors",  labelKey: "history.tabs.sensors",  shortKey: "history.tabs.sensorsShort" },
    { id: "users",    labelKey: "history.tabs.users",    shortKey: "history.tabs.usersShort" },
    { id: "heatmap",  labelKey: "history.tabs.heatmap",  shortKey: "history.tabs.heatmapShort" },
    { id: "maintenance", labelKey: "history.tabs.maintenance", shortKey: "history.tabs.maintenanceShort" },
  ];

  // ── Root panel component ─────────────────────────────────────────────────────
  class HomeAlarmHistory extends LitElement {
    static properties = {
      hass:               { attribute: false },
      narrow:             { type: Boolean },
      _tab:               { state: true },
      _loading:           { state: true },
      _error:             { state: true },
      _newActivity:       { state: true },
      _timelineData:      { state: true },
      _alarmsData:        { state: true },
      _sensorsData:       { state: true },
      _usersData:         { state: true },
      _heatmapActivity:   { state: true },
      _heatmapStats:      { state: true },
      _heatmapSettings:   { state: true },
      _replayData:        { state: true },
      _showCalendar:      { state: true },
      _heatmapDetailSensor: { state: true },
      _themePreference:     { state: true },
      _historyTheme:        { state: true },
      _historyUiElements:   { state: true },
      _printDialog:         { state: true },
      _language:            { state: true },
      _clockFormat:         { state: true },
      _appearanceOpen:      { state: true },
      _appearanceSaving:    { state: true },
      _appearanceError:     { state: true },
      _appearanceAuthorizationRequired: { state: true },
      _appearanceSecret:    { state: true },
      _search:              { state: true },
    };

    static styles = css`
      :host {
        display: block;
        height: 100%;
        /* Home Assistant's custom panel wrapper has no definite height, so
           height: 100% alone stops the background where short content ends. */
        min-height: 100vh;
        min-height: 100dvh;
        width: 100%;
        min-width: 0;
        background: var(--bg-page-grad);
        color: var(--text-primary);
        font-family: var(--paper-font-body1_-_font-family, 'Inter', system-ui, sans-serif);
        box-sizing: border-box;
        overflow: hidden;
      }

      :host([embedded]), :host([embedded]) .shell { height: auto; }
      :host([embedded]) { min-height: 0; }

      /* ── Shell ── */
      .shell {
        display: flex;
        flex-direction: column;
        height: 100%;
        /* Carry the host's viewport minimum so .content fills it too. */
        min-height: inherit;
        min-width: 0;
        box-sizing: border-box;
      }

      /* ── Header ── */
      .header {
        flex-shrink: 0;
        background: var(--bg-header);
        backdrop-filter: var(--blur-header);
        -webkit-backdrop-filter: var(--blur-header);
        border-bottom: 1px solid var(--border-header);
        box-shadow: var(--shadow-header);
      }
      .header-inner {
        max-width: 1760px;
        width: 100%;
        margin: 0 auto;
        padding: 0 28px;
        min-height: 72px;
        display: grid;
        grid-template-columns: minmax(170px, auto) minmax(0, 1fr) auto;
        align-items: center;
        gap: 16px;
        box-sizing: border-box;
      }
      @media (max-width: 900px) {
        .header-inner {
          padding: 0 18px;
          gap: 12px;
        }
        .header-nav {
          justify-content: stretch;
          gap: 4px;
        }
        .nav-tab {
          flex: 1 1 0;
          min-width: 0;
          padding: 7px 8px;
          text-align: center;
          font-size: 12.5px;
        }
        .content {
          padding: 24px 18px 42px;
        }
        .content-inner {
          max-width: 760px;
        }
      }

      @media (max-width: 700px) {
        :host {
          height: auto;
          min-height: 100%;
          overflow: visible;
        }
        .shell {
          height: auto;
          min-height: 100dvh;
        }
        .header-inner {
          display: flex;
          flex-wrap: wrap;
          gap: 10px 12px;
          padding: 10px 12px 8px;
          min-height: unset;
        }
        .header-title {
          min-width: 0;
          flex: 1 1 190px;
        }
        .title-text {
          min-width: 0;
        }
        .title-text h1,
        .title-text .subtitle {
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .header-actions {
          margin-left: auto;
          max-width: 100%;
          gap: 6px;
          flex-wrap: wrap;
          justify-content: flex-end;
        }
        .header-nav {
          order: 3;
          flex: 1 0 100%;
          justify-content: stretch;
          padding: 2px 0 0;
          min-width: 0;
        }
        .nav-tab {
          flex: 1 1 0;
          padding: 7px 6px;
          border-radius: 9px;
          font-size: 12px;
        }
        .action-btn {
          height: 34px;
          padding: 0 10px;
          border-radius: 10px;
          font-size: 11.5px;
        }
        .theme-seg {
          padding: 2px;
        }
        .theme-btn {
          width: 28px;
          height: 26px;
        }
      }

      @media (max-width: 430px) {
        .header-inner {
          gap: 8px 10px;
          padding: 10px 10px 7px;
        }
        .title-text h1 {
          font-size: 18px;
        }
        .title-text .subtitle {
          font-size: 12px;
        }
        .header-actions {
          flex: 1 1 100%;
          order: 2;
          margin-left: 0;
          justify-content: flex-start;
          overflow-x: auto;
          flex-wrap: nowrap;
          scrollbar-width: none;
        }
        .header-actions::-webkit-scrollbar {
          display: none;
        }
        .header-nav {
          order: 3;
          margin: 0 -10px;
          padding: 4px 10px 0;
          display: grid;
          grid-template-columns: repeat(6, minmax(0, 1fr));
          gap: 3px;
          overflow: visible;
        }
        .nav-tab {
          min-width: 0;
          padding: 7px 3px;
          font-size: 11.5px;
          border-radius: 8px;
        }
        .action-btn {
          height: 32px;
          padding: 0 10px;
        }
      }

      /* Title block */
      .header-title {
        flex: 0 0 auto;
        display: flex;
        align-items: center;
        gap: 12px;
        min-width: 0;
      }
      /* The RUBISE Heartguard emblem, one ink in the text colour of the
         selected History theme. Inside the configuration panel the panel's
         own header already shows it. */
      .title-icon {
        width: 40px;
        height: 40px;
        color: var(--text-primary);
        flex-shrink: 0;
      }
      .title-icon svg { width: 100%; height: 100%; display: block; }
      :host([embedded]) .title-icon { display: none; }
      .title-text h1 {
        margin: 0;
        font-size: 20px;
        font-weight: 600;
        color: var(--text-primary);
        letter-spacing: -0.02em;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .title-text .subtitle {
        font-size: 13px;
        color: var(--text-muted);
        margin-top: 2px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        letter-spacing: 0.01em;
      }

      /* Center nav */
      .header-nav {
        display: flex;
        justify-content: safe center;
        align-items: center;
        gap: 4px;
        overflow-x: auto;
        scrollbar-width: none;
        padding: 14px 0;
        min-width: 0;
      }
      .header-nav::-webkit-scrollbar { display: none; }
      .nav-tab {
        flex: 0 0 auto;
        padding: 7px clamp(6px, 0.6vw, 14px);
        border: 1px solid transparent;
        border-radius: 10px;
        background: transparent;
        color: var(--nav-inactive);
        font-size: 13.5px;
        font-weight: 500;
        cursor: pointer;
        white-space: nowrap;
        transition: color var(--transition-fast), background var(--transition-fast), border-color var(--transition-fast);
        letter-spacing: 0.01em;
      }
      .nav-tab:hover:not(.active) {
        color: var(--nav-hover);
        background: var(--nav-hover-bg);
      }
      .nav-tab.active {
        color: var(--accent-text);
        background: var(--nav-active-bg);
        border-color: var(--nav-active-border);
        font-weight: 600;
      }
      .nav-short {
        display: none;
      }

      /* Action buttons */
      .header-actions {
        flex: 0 0 auto;
        display: flex;
        gap: 8px;
        align-items: center;
        min-width: 0;
      }
      .action-btn {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        height: 38px;
        padding: 0 14px;
        border: 1px solid var(--btn-border);
        border-radius: 12px;
        background: var(--btn-bg);
        color: var(--btn-text);
        font-size: 12px;
        font-weight: 500;
        cursor: pointer;
        white-space: nowrap;
        transition: background var(--transition-fast), border-color var(--transition-fast), color var(--transition-fast);
      }
      .action-btn:hover {
        background: var(--btn-bg-hover);
        border-color: var(--btn-border-hover);
        color: var(--btn-text-hover);
      }
      .action-btn:disabled { opacity: 0.35; cursor: default; }

      /* Theme segmented control */
      .theme-seg {
        display: flex;
        align-items: center;
        gap: 2px;
        background: var(--btn-bg);
        border: 1px solid var(--btn-border);
        border-radius: 10px;
        padding: 3px;
      }
      .theme-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 30px;
        height: 28px;
        border-radius: 7px;
        border: 1px solid transparent;
        background: transparent;
        color: var(--text-muted);
        font-size: 13px;
        cursor: pointer;
        transition: background var(--transition-fast), color var(--transition-fast);
        line-height: 1;
      }
      .theme-btn:hover { color: var(--text-primary); background: var(--nav-hover-bg); }
      .theme-btn.active {
        background: var(--accent-soft);
        border-color: var(--accent-border);
        color: var(--accent-text);
      }

      /* ── Activity banner ── */
      .new-activity-banner {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 10px 28px;
        background: var(--banner-bg);
        border-bottom: 1px solid var(--banner-border);
        font-size: 13px;
        color: var(--banner-text);
        flex-shrink: 0;
      }
      .new-activity-banner .banner-refresh {
        padding: 4px 12px;
        border: 1px solid var(--banner-btn-border);
        border-radius: 8px;
        background: transparent;
        color: var(--banner-text);
        cursor: pointer;
        font-size: 12px;
        transition: background var(--transition-fast);
      }
      .new-activity-banner .banner-refresh:hover { background: var(--accent-soft); }
      .banner-dismiss {
        margin-left: auto;
        background: transparent;
        border: none;
        color: var(--banner-text);
        cursor: pointer;
        font-size: 16px;
        padding: 0 4px;
        line-height: 1;
        opacity: 0.55;
      }
      .banner-dismiss:hover { opacity: 1; }

      /* ── Content ── */
      .content {
        flex: 1;
        overflow-y: auto;
        min-height: 0;
        padding: 32px 28px 52px;
        box-sizing: border-box;
        background: var(--bg-content);
      }
      .content-inner {
        max-width: 1320px;
        width: 100%;
        min-width: 0;
        margin: 0 auto;
        box-sizing: border-box;
      }
      .content-inner.timeline,
      .content-inner.alarms,
      .content-inner.sensors,
      .content-inner.users { max-width: 1320px; }
      .content-inner.heatmap { max-width: 1560px; }
      .content-inner.maintenance { max-width: 1240px; }
      .history-tools {
        max-width: 1320px;
        margin: 0 auto 14px;
        display: flex;
        gap: 10px;
        align-items: center;
      }
      .history-search {
        width: min(420px, 100%);
        min-height: 40px;
        padding: 0 13px;
        border: 1px solid var(--border-soft);
        border-radius: 10px;
        background: var(--bg-surface);
        color: var(--text-primary);
        font: inherit;
        box-sizing: border-box;
      }
      .mobile-tab-select { display: none; }
      .appearance-dialog { max-width: 720px; }
      .appearance-preview {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 8px;
        padding: 12px;
        border: 1px solid var(--history-section-border, var(--border-soft));
        border-radius: 12px;
        background: var(--history-section-bg, var(--bg-surface));
      }
      .appearance-preview-item {
        min-width: 0;
        padding: 10px;
        border: 1px solid var(--history-card-border, var(--border-soft));
        border-radius: 10px;
        background: var(--history-card-bg, var(--bg-card));
        color: var(--text-primary);
        font-size: 12px;
        font-weight: 700;
        overflow-wrap: anywhere;
      }
      .appearance-preview-item.alarm { border-left: 3px solid var(--chip-alarm-c); }
      .appearance-preview-item.sensor { border-left: 3px solid var(--chip-sensor-c); }
      .appearance-preview-item.user { border-left: 3px solid var(--chip-user-c); }
      .appearance-section { margin-top: 18px; }
      .appearance-section h3 { margin: 0 0 10px; font-size: 14px; }
      .appearance-help { margin: -3px 0 10px; color: var(--text-muted); font-size: 12px; line-height: 1.45; }
      .choice-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
      .choice-btn {
        min-height: 44px;
        border: 1px solid var(--border-soft);
        border-radius: 10px;
        background: var(--bg-surface);
        color: var(--text-primary);
        cursor: pointer;
        font: inherit;
      }
      .choice-btn.active { border-color: var(--accent-border); background: var(--accent-soft); color: var(--accent-text); }
      .choice-btn:disabled { cursor: wait; opacity: 0.65; }
      .appearance-error {
        padding: 10px 12px;
        border: 1px solid var(--chip-alarm-c);
        border-radius: 10px;
        color: var(--text-primary);
        background: color-mix(in srgb, var(--chip-alarm-c) 14%, transparent);
        font-size: 12.5px;
        line-height: 1.45;
      }
      .appearance-authorization {
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto;
        gap: 8px;
        align-items: center;
      }
      .appearance-authorization input {
        min-width: 0;
        min-height: 42px;
        box-sizing: border-box;
        border: 1px solid var(--border-soft);
        border-radius: 10px;
        background: var(--bg-surface);
        color: var(--text-primary);
        padding: 0 12px;
        font: inherit;
      }

      /* ── Loading / error ── */
      @media (max-width: 700px) {
        .content {
          flex: none;
          overflow: visible;
          min-height: 0;
          padding: 16px 10px 28px;
        }
        .new-activity-banner {
          padding: 9px 12px;
          flex-wrap: wrap;
        }
      }

      @media (max-width: 430px) {
        .content {
          padding: 12px 10px 24px;
        }
      }

      /* Header nav gets its own row before translated labels start crowding it. */
      @media (max-width: 1320px) {
        .header-inner {
          display: grid;
          grid-template-columns: minmax(0, 1fr) auto;
          gap: 10px 14px;
          padding-top: 10px;
          padding-bottom: 8px;
          min-height: unset;
        }
        .header-title {
          min-width: 0;
        }
        .header-nav {
          grid-column: 1 / -1;
          display: grid;
          grid-template-columns: repeat(6, minmax(0, 1fr));
          gap: 4px;
          overflow: visible;
          padding: 2px 0 0;
          min-width: 0;
        }
        .nav-tab {
          min-width: 0;
          width: 100%;
          padding: 7px 6px;
          text-align: center;
          font-size: 12.5px;
          line-height: 1.1;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
      }

      /* Header nav needs to fit without horizontal scrolling on tablet/mobile. */
      @media (max-width: 900px) {
        .header-inner {
          display: grid;
          grid-template-columns: minmax(0, 1fr) auto;
          gap: 10px 12px;
          padding: 10px 18px 9px;
          min-height: unset;
        }
        .header-title {
          min-width: 0;
        }
        .header-actions {
          margin-left: 0;
          justify-content: flex-end;
        }
        .header-nav {
          grid-column: 1 / -1;
          display: grid;
          grid-template-columns: repeat(6, minmax(0, 1fr));
          gap: 4px;
          overflow: visible;
          padding: 2px 0 0;
          min-width: 0;
        }
        .nav-tab {
          min-width: 0;
          width: 100%;
          padding: 7px 6px;
          text-align: center;
          font-size: 12.5px;
          line-height: 1.1;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
      }

      @media (max-width: 700px) {
        .header-inner {
          display: flex;
          flex-wrap: wrap;
          padding: 10px 12px 8px;
        }
        .header-title {
          flex: 1 1 190px;
        }
        .title-text {
          min-width: 0;
        }
        .title-text h1,
        .title-text .subtitle {
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .header-actions {
          margin-left: auto;
          max-width: 100%;
          gap: 6px;
          flex-wrap: wrap;
          justify-content: flex-end;
        }
        .header-nav {
          display: none;
        }
        .mobile-tab-select {
          display: block;
          flex: 1 0 100%;
          order: 3;
          min-height: 40px;
          border: 1px solid var(--border-soft);
          border-radius: 10px;
          background: var(--bg-surface);
          color: var(--text-primary);
          padding: 0 10px;
        }
        .action-btn {
          height: 34px;
          padding: 0 10px;
          border-radius: 10px;
          font-size: 11.5px;
        }
        .theme-seg {
          padding: 2px;
        }
        .theme-btn {
          width: 28px;
          height: 26px;
        }
      }

      @media (max-width: 430px) {
        .header-inner {
          gap: 8px 10px;
          padding: 10px 10px 7px;
        }
        .header-actions {
          flex: 1 1 100%;
          order: 2;
          margin-left: 0;
          justify-content: flex-start;
          overflow-x: auto;
          flex-wrap: nowrap;
          scrollbar-width: none;
        }
        .header-actions::-webkit-scrollbar {
          display: none;
        }
        .header-nav {
          order: 3;
          margin: 0 -10px;
          padding: 4px 10px 0;
          gap: 3px;
        }
        .nav-tab {
          padding: 7px 3px;
          border-radius: 8px;
          font-size: 11.5px;
        }
        .action-btn {
          height: 32px;
          padding: 0 10px;
        }
      }
      @media (max-width: 600px) {
        .choice-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        .history-tools { margin-bottom: 10px; }
      }

      @media (max-width: 360px) {
        .nav-full {
          display: none;
        }
        .nav-short {
          display: inline;
        }
      }

      .center-msg {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 80px 16px;
        color: var(--text-muted);
        text-align: center;
        gap: 12px;
      }
      .center-msg .icon { font-size: 40px; }
      .center-msg .msg  { font-size: 16px; color: var(--text-primary); }
      .center-msg .detail { font-size: 13px; }
      .retry-btn {
        margin-top: 8px;
        padding: 8px 22px;
        border: 1px solid var(--accent-border);
        border-radius: 10px;
        background: transparent;
        color: var(--accent-text);
        cursor: pointer;
        font-size: 14px;
        transition: background var(--transition-fast);
      }
      .retry-btn:hover { background: var(--accent-soft); }

      /* ── Dialog backdrop ── */
      .dialog-backdrop {
        position: fixed;
        inset: 0;
        background: rgba(0,0,0,0.72);
        backdrop-filter: blur(5px);
        -webkit-backdrop-filter: blur(5px);
        z-index: 1000;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      :host([narrow]) .dialog-backdrop { align-items: flex-end; }
      .dialog-backdrop > :focus { outline: none; }
      .print-dialog-backdrop {
        z-index: 1200;
        align-items: center !important;
      }

      .print-dialog {
        width: min(920px, calc(100vw - 24px));
        max-height: min(88vh, 880px);
        overflow: hidden;
        border-radius: 18px;
        border: 1px solid var(--border-header);
        background: var(--bg-content);
        color: var(--text-primary);
        box-shadow: 0 28px 64px rgba(0, 0, 0, 0.38);
        display: flex;
        flex-direction: column;
      }
      .print-dialog-head {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 16px;
        padding: 22px 22px 16px;
        border-bottom: 1px solid var(--border-header);
        background: var(--bg-header);
      }
      .print-dialog-title {
        font-size: 20px;
        font-weight: 700;
        line-height: 1.2;
      }
      .print-dialog-subtitle {
        margin-top: 4px;
        color: var(--text-muted);
        font-size: 13px;
        line-height: 1.45;
      }
      .print-dialog-close {
        border: 1px solid var(--btn-border);
        border-radius: 10px;
        background: var(--btn-bg);
        color: var(--btn-text);
        min-width: 36px;
        height: 36px;
        cursor: pointer;
        font-size: 18px;
      }
      .print-dialog-body {
        padding: 18px 22px 20px;
        overflow: auto;
        display: flex;
        flex-direction: column;
        gap: 16px;
      }
      .print-dialog-note {
        padding: 10px 12px;
        border: 1px solid var(--accent-border);
        border-radius: 12px;
        background: var(--accent-soft);
        color: var(--accent-text);
        font-size: 12.5px;
      }
      .print-quick-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .print-chip {
        border: 1px solid var(--btn-border);
        border-radius: 999px;
        background: var(--btn-bg);
        color: var(--btn-text);
        padding: 7px 12px;
        cursor: pointer;
        font: inherit;
        font-size: 12px;
        line-height: 1.2;
      }
      .print-chip:hover {
        background: var(--btn-bg-hover);
        border-color: var(--btn-border-hover);
      }
      .print-sections {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 16px;
      }
      .print-section {
        min-width: 0;
        border: 1px solid var(--btn-border);
        border-radius: 14px;
        background: var(--bg-header);
        display: flex;
        flex-direction: column;
        min-height: 220px;
      }
      .print-section.full {
        grid-column: 1 / -1;
      }
      .print-section-head {
        padding: 14px 16px 10px;
        border-bottom: 1px solid var(--border-header);
      }
      .print-section-title {
        font-weight: 700;
        font-size: 14px;
      }
      .print-section-help {
        margin-top: 4px;
        color: var(--text-muted);
        font-size: 12px;
        line-height: 1.4;
      }
      .print-section-tools {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        padding: 10px 16px 0;
      }
      .print-list {
        padding: 10px 16px 16px;
        overflow: auto;
        display: grid;
        gap: 8px;
      }
      .print-item {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr) auto;
        align-items: center;
        gap: 10px;
        padding: 9px 10px;
        border: 1px solid var(--btn-border);
        border-radius: 12px;
        background: rgba(255, 255, 255, 0.02);
      }
      .print-item input {
        width: 16px;
        height: 16px;
        margin: 0;
      }
      .print-item-main {
        min-width: 0;
      }
      .print-item-label {
        font-size: 13px;
        font-weight: 600;
        color: var(--text-primary);
        overflow-wrap: anywhere;
      }
      .print-item-sub {
        margin-top: 2px;
        color: var(--text-muted);
        font-size: 11.5px;
      }
      .print-count {
        min-width: 28px;
        text-align: center;
        border-radius: 999px;
        padding: 3px 8px;
        background: var(--nav-hover-bg);
        color: var(--text-muted);
        font-size: 11px;
        font-weight: 700;
      }
      .print-empty {
        padding: 18px 16px;
        color: var(--text-muted);
        font-size: 13px;
      }
      .print-dialog-foot {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 12px;
        padding: 16px 22px 20px;
        border-top: 1px solid var(--border-header);
        background: var(--bg-header);
      }
      .print-dialog-summary {
        color: var(--text-muted);
        font-size: 12.5px;
      }
      .print-dialog-actions {
        display: flex;
        flex-wrap: wrap;
        justify-content: flex-end;
        gap: 8px;
      }
      .action-btn.primary {
        background: var(--accent-soft);
        border-color: var(--accent-border);
        color: var(--accent-text);
      }
      .action-btn.primary:hover {
        background: var(--nav-active-bg);
      }

      :host-context([data-history-theme="barebones"]) .header,
      :host-context([data-history-theme="barebones"]) .dialog-backdrop {
        backdrop-filter: none !important;
        -webkit-backdrop-filter: none !important;
      }
      :host-context([data-history-theme="barebones"]) .header,
      :host-context([data-history-theme="barebones"]) .print-dialog,
      :host-context([data-history-theme="barebones"]) .nav-tab,
      :host-context([data-history-theme="barebones"]) .action-btn,
      :host-context([data-history-theme="barebones"]) .theme-btn,
      :host-context([data-history-theme="barebones"]) .theme-seg,
      :host-context([data-history-theme="barebones"]) .print-chip {
        box-shadow: none !important;
        transition: none !important;
      }

      @media (max-width: 800px) {
        .print-dialog {
          width: min(100vw - 16px, 720px);
          max-height: 92vh;
        }
        .print-sections {
          grid-template-columns: 1fr;
        }
        .print-section.full {
          grid-column: auto;
        }
        .print-dialog-foot {
          flex-direction: column;
          align-items: stretch;
        }
        .print-dialog-actions {
          justify-content: stretch;
        }
        .print-dialog-actions .action-btn {
          flex: 1 1 0;
          justify-content: center;
        }
      }

      /* ── Print ── */
      @media print {
        .header, .new-activity-banner, .dialog-backdrop { display: none !important; }
        .content { overflow: visible; padding: 0; background: none; }
      }
    `;

    constructor() {
      super();
      this._tab              = "timeline";
      this._loading          = false;
      this._error            = null;
      this._newActivity      = false;
      this._timelineData     = [];
      this._alarmsData       = [];
      this._sensorsData      = {};
      this._usersData        = {};
      this._heatmapActivity  = {};
      this._heatmapStats     = {};
      this._heatmapSettings  = {};
      this._replayData       = null;
      this._showCalendar     = false;
      this._heatmapDetailSensor = null;
      this._themePreference  = getSavedPreference();
      this._historyTheme     = getSavedHistoryTheme() || "blue";
      this._historyUiElements = getSavedHistoryUiElements() || "semantic";
      this._appearanceOpen   = false;
      this._appearanceSaving = false;
      this._appearanceError = "";
      this._appearanceAuthorizationRequired = false;
      this._appearanceSecret = "";
      this._appearancePendingPatch = null;
      this._historyAppearanceRevision = 0;
      this._configChangeUnsub = null;
      this._configChangeConnection = null;
      this._search           = "";
      this._printDialog      = null;
      this._language         = normalizePanelLanguage("en");
      this._t                = createTranslator(this._language);
      this._clockFormat      = "auto";
      this._languageLoaded   = false;
      this._tabLoaded        = { timeline: false, alarms: false, sensors: false, users: false, heatmap: false, maintenance: false };
      // Polling: baseline is fetched once from the triggers API.
      // Never derived from tab data (avoids timestamp-format mismatches).
      this._pollBaseline     = null;   // null = not yet initialised
      this._pollReady        = false;  // true after baseline fetch completes
      this._systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
      this._onSystemThemeChange = () => {
        if (this._themePreference === "system") {
          this.setAttribute("data-theme", resolveTheme("system"));
          this.requestUpdate();
        }
      };
      this._pollTimer        = null;
      this._requestGeneration = 0;
      this._languageRequestGeneration = 0;
      this._tabLoadTokens = {};
      this._tabLoading = {};
      this._baselineInFlight = false;
      this._pollInFlight = false;
    }

    willUpdate(changed) {
      if (changed.has("_themePreference")) this.setAttribute("data-theme", resolveTheme(this._themePreference));
      if (changed.has("_historyTheme")) this.setAttribute("data-history-theme", this._historyTheme);
      if (changed.has("_historyUiElements")) this.setAttribute("data-history-ui-elements", this._historyUiElements);
    }

    connectedCallback() {
      super.connectedCallback();
      this._systemTheme.addEventListener("change", this._onSystemThemeChange);
      this._requestGeneration += 1;
      clearInterval(this._pollTimer);
      this._pollTimer = setInterval(() => this._pollForUpdates(), 30_000);
      this._onSystemThemeChange();
      this._initializeHistory();
    }

    disconnectedCallback() {
      super.disconnectedCallback();
      this._systemTheme.removeEventListener("change", this._onSystemThemeChange);
      this._requestGeneration += 1;
      this._languageRequestGeneration += 1;
      clearInterval(this._pollTimer);
      this._pollTimer = null;
      this._tabLoading = {};
      this._languageLoaded = false;
      this._pollReady = false;
      this._pollBaseline = null;
      this._baselineInFlight = false;
      this._pollInFlight = false;
      if (this._configChangeUnsub) {
        this._configChangeUnsub();
        this._configChangeUnsub = null;
      }
      this._configChangeConnection = null;
    }

    updated(changedProps) {
      if (changedProps.has("hass")) this._initializeHistory();
      this._followDialog();
    }

    /** Focus moves into a dialog that opens, and back to where it was afterwards. */
    _followDialog() {
      const backdrop = this.renderRoot.querySelector(".dialog-backdrop");
      if (Boolean(backdrop) === Boolean(this._dialogOpen)) return;
      this._dialogOpen = Boolean(backdrop);
      if (backdrop) {
        let opener = document.activeElement;
        while (opener?.shadowRoot?.activeElement) opener = opener.shadowRoot.activeElement;
        this._dialogOpener = opener;
        const dialog = backdrop.firstElementChild;
        dialog.setAttribute("role", "dialog");
        dialog.setAttribute("aria-modal", "true");
        dialog.tabIndex = -1;
        dialog.focus({ preventScroll: true });
      } else {
        this._dialogOpener?.focus?.({ preventScroll: true });
        this._dialogOpener = null;
      }
    }

    _dialogKeydown(event, close) {
      if (event.key === "Escape") {
        event.stopPropagation();
        close.call(this);
        return;
      }
      if (event.key !== "Tab") return;
      const dialog = event.currentTarget.firstElementChild;
      const root = dialog.shadowRoot ?? dialog;
      const stops = [...root.querySelectorAll("button, input, select, textarea, a[href], [tabindex='0']")]
        .filter(node => !node.disabled && node.getClientRects().length);
      const first = stops[0];
      const last = stops.at(-1);
      if (!first) return;
      const current = event.composedPath()[0];
      if (event.shiftKey ? (current === first || current === dialog) : current === last) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      }
    }

    _initializeHistory() {
      if (!this.isConnected || !this.hass) return;
      void this._loadPanelLanguage();
      void this._subscribeConfigChanges();
      void this._loadTab(this._tab);
      if (!this._pollReady) void this._initPollBaseline();
    }

    async _loadPanelLanguage(force = false) {
      if (!this.isConnected || !this.hass || (this._languageLoaded && !force)) return;
      // Coalesce initial HA state ticks while the appearance read is pending.
      this._languageLoaded = true;
      const hass = this.hass;
      const generation = this._requestGeneration;
      const request = ++this._languageRequestGeneration;
      const [appearanceResult] = await Promise.allSettled([
        hass.callApi("GET", "home_alarm/history/appearance"),
      ]);
      if (
        generation !== this._requestGeneration
        || request !== this._languageRequestGeneration
        || !this.isConnected
      ) return;
      if (appearanceResult.status === "fulfilled") {
        const config = appearanceResult.value;
        const nextLanguage = normalizePanelLanguage(config?.ui?.language);
        await loadCatalog(nextLanguage);
        if (generation !== this._requestGeneration || request !== this._languageRequestGeneration || !this.isConnected) return;
        this._language = nextLanguage;
        this._t = createTranslator(nextLanguage);
        this._clockFormat = normalizeClockFormat(config?.ui?.clock_format);
        this._adoptHistoryAppearance(appearanceResult.value);
      } else {
        // Browser values are only a first-paint/offline cache. A successful
        // canonical response always replaces them.
        this._historyTheme = getSavedHistoryTheme() || this._historyTheme;
        this._historyUiElements = getSavedHistoryUiElements() || this._historyUiElements;
      }
    }

    _adoptHistoryAppearance(payload) {
      const revision = Number(payload?.sync?.revision ?? payload?._sync?.revision ?? 0);
      if (revision < this._historyAppearanceRevision) return;
      const appearance = payload?.appearance || payload?.ui?.history || {};
      this._historyTheme = setHistoryTheme(appearance.theme);
      this._historyUiElements = setHistoryUiElements(appearance.theme_ui_elements);
      this._historyAppearanceRevision = revision;
    }

    async _subscribeConfigChanges() {
      const connection = this.hass?.connection;
      if (!connection?.subscribeEvents) return;
      if (
        this._configChangeUnsub
        && this._configChangeConnection
        && this._configChangeConnection !== connection
      ) {
        try { this._configChangeUnsub(); } catch (_) { /* old connection closed */ }
        this._configChangeUnsub = null;
      }
      if (this._configChangeUnsub) return;
      this._configChangeConnection = connection;
      const pending = () => {};
      this._configChangeUnsub = pending;
      try {
        const unsub = await connection.subscribeEvents((event) => {
          if (!this.isConnected || this._configChangeConnection !== connection) return;
          const domains = Array.isArray(event?.data?.domains) ? event.data.domains : [];
          if (!domains.length || domains.includes("all") || domains.includes("system")) {
            void this._loadPanelLanguage(true);
          }
        }, "home_alarm_config_changed");
        if (this._configChangeUnsub !== pending) {
          unsub?.();
          return;
        }
        this._configChangeUnsub = unsub;
      } catch (_) {
        if (this._configChangeUnsub === pending) {
          this._configChangeUnsub = null;
          this._configChangeConnection = null;
        }
      }
    }
    // Fetch the poll baseline directly from the triggers API so the
    // comparison uses exactly the same timestamp format as subsequent polls.
    async _initPollBaseline() {
      if (this._baselineInFlight) return;
      const hass = this.hass;
      if (!hass || !this.isConnected) return;
      const generation = this._requestGeneration;
      this._baselineInFlight = true;
      this._pollReady = true; // prevent double-init
      try {
        const triggers = await hass.callApi("GET", "home_alarm/triggers");
        if (generation !== this._requestGeneration || !this.isConnected) return;
        // Use the most-recent trigger's start as baseline.
        // If there are no triggers yet, store a sentinel so we can detect future ones.
        this._pollBaseline = this._newestTriggerStart(triggers) ?? "__none__";
      } catch (_) {
        if (generation === this._requestGeneration) {
          this._pollReady = false; // allow retry on next hass update
        }
      } finally {
        if (generation === this._requestGeneration) this._baselineInFlight = false;
      }
    }

    // ── Data loading ────────────────────────────────────────────────────────────

    async _loadTab(tabId) {
      if (!this.isConnected || !this.hass) return;
      if (this._tabLoaded[tabId]) return;
      if (this._tabLoading[tabId]) return;
      const hass = this.hass;
      const generation = this._requestGeneration;
      const token = Number(this._tabLoadTokens[tabId] || 0) + 1;
      this._tabLoadTokens = { ...this._tabLoadTokens, [tabId]: token };
      this._tabLoading = { ...this._tabLoading, [tabId]: true };
      this._loading = this._tabLoading[this._tab] === true;
      if (this._tab === tabId) this._error = null;
      try {
        let result;
        if (tabId === "timeline") {
          result = await hass.callApi("GET", "home_alarm/timeline");
        } else if (tabId === "alarms") {
          result = await hass.callApi("GET", "home_alarm/triggers");
        } else if (tabId === "sensors") {
          result = await hass.callApi("GET", "home_alarm/activity");
        } else if (tabId === "users") {
          result = await hass.callApi("GET", "home_alarm/user_activity");
        } else if (tabId === "heatmap") {
          result = await Promise.all([
            hass.callApi("GET", "home_alarm/activity"),
            hass.callApi("GET", "home_alarm/sensor_stats"),
            // Only administrators may read the settings; others get the defaults.
            hass.user?.is_admin ? hass.callApi("GET", "home_alarm/history/settings") : {},
          ]);
        } else if (tabId === "maintenance") {
          // The Maintenance tab owns its own lightweight settings/recovery calls.
        }
        if (
          generation !== this._requestGeneration
          || token !== this._tabLoadTokens[tabId]
          || !this.isConnected
        ) return;
        if (tabId === "timeline") this._timelineData = result;
        else if (tabId === "alarms") this._alarmsData = result;
        else if (tabId === "sensors") this._sensorsData = result;
        else if (tabId === "users") this._usersData = result;
        else if (tabId === "heatmap") {
          const [activity, stats, historySettings] = result;
          this._heatmapActivity = activity;
          this._heatmapStats = stats;
          this._heatmapSettings = historySettings?.settings || {};
        }
        this._tabLoaded = { ...this._tabLoaded, [tabId]: true };
      } catch (err) {
        if (
          generation === this._requestGeneration
          && token === this._tabLoadTokens[tabId]
          && this._tab === tabId
        ) {
          const t = this._t || ((key) => key);
          this._error = err?.message ?? t("history.failedToLoadData");
        }
      } finally {
        if (
          generation === this._requestGeneration
          && token === this._tabLoadTokens[tabId]
        ) {
          this._tabLoading = { ...this._tabLoading, [tabId]: false };
          this._loading = this._tabLoading[this._tab] === true;
        }
      }
    }

    async _refreshAll() {
      this._requestGeneration += 1;
      this._tabLoading = {};
      this._tabLoadTokens = {};
      this._tabLoaded    = { timeline: false, alarms: false, sensors: false, users: false, heatmap: false, maintenance: false };
      this._newActivity  = false;
      this._error        = null;
      this._pollReady    = false;  // re-fetch baseline after refresh
      this._pollBaseline = null;
      this._baselineInFlight = false;
      this._pollInFlight = false;
      await this._loadPanelLanguage(true);
      await this._loadTab(this._tab);
      this._initPollBaseline();
    }

    _newestTriggerStart(triggers) {
      // The server sends the oldest alarm first.
      return (triggers || []).reduce(
        (newest, { start }) => (!newest || Date.parse(start) > Date.parse(newest) ? start : newest), undefined,
      );
    }

    async _pollForUpdates() {
      // Only poll once the baseline is established
      if (!this.isConnected || !this.hass || !this._pollBaseline || this._pollInFlight) return;
      const hass = this.hass;
      const generation = this._requestGeneration;
      this._pollInFlight = true;
      try {
        const triggers = await hass.callApi("GET", "home_alarm/triggers");
        if (generation !== this._requestGeneration || !this.isConnected) return;
        const latest   = this._newestTriggerStart(triggers) ?? "__none__";
        if (latest !== this._pollBaseline) {
          // A cleanup that removed the newest alarm is not new activity.
          if (latest !== "__none__" && !(Date.parse(latest) < Date.parse(this._pollBaseline))) {
            this._newActivity = true;
          }
          this._pollBaseline = latest; // advance baseline so we don't re-alert
        }
      } catch (_) { /* non-fatal */ }
      finally {
        if (generation === this._requestGeneration) this._pollInFlight = false;
      }
    }

    // ── Theme ───────────────────────────────────────────────────────────────────

    _applyThemePref(pref) {
      setThemePreference(pref);
      this._themePreference = pref;
    }

    _applyHistoryFamily(value) {
      void this._saveHistoryAppearance({ theme: normalizeHistoryTheme(value) });
    }

    _applyHistoryElements(value) {
      void this._saveHistoryAppearance({
        theme_ui_elements: normalizeHistoryUiElements(value),
      });
    }

    _isConfigLockError(error) {
      let body = error?.body;
      if (typeof body === "string") {
        try { body = JSON.parse(body); } catch (_) { body = {}; }
      }
      const code = body?.error || body?.code || error?.error || "";
      const status = Number(error?.status_code || error?.status || 0);
      return status === 423 || [
        "config_locked",
        "config_lock_invalid_secret",
        "config_lock_locked_out",
      ].includes(code);
    }

    async _saveHistoryAppearance(patch, authorization = "") {
      if (!this.hass || this._appearanceSaving) return;
      const generation = this._requestGeneration;
      this._appearanceSaving = true;
      this._appearanceError = "";
      this._appearancePendingPatch = { ...patch };
      try {
        if (!this._historyAppearanceRevision) {
          const current = await this.hass.callApi("GET", "home_alarm/history/appearance");
          if (!this.isConnected || generation !== this._requestGeneration) return;
          this._adoptHistoryAppearance(current);
        }
        const body = {
          appearance: patch,
          base_revision: this._historyAppearanceRevision || 0,
          operation_id: `history-appearance-${Date.now()}`,
        };
        if (authorization) {
          body.config_lock_authorization = { secret: authorization, method: "auto" };
        }
        const response = await this.hass.callApi(
          "POST",
          "home_alarm/history/appearance",
          body,
        );
        if (!this.isConnected || generation !== this._requestGeneration) return;
        this._adoptHistoryAppearance(response);
        this._appearancePendingPatch = null;
        this._appearanceAuthorizationRequired = false;
        this._appearanceSecret = "";
      } catch (error) {
        if (!this.isConnected || generation !== this._requestGeneration) return;
        if (error?.body?.code === "stale_config_revision") {
          this._adoptHistoryAppearance(error.body);
          this._appearanceError = this._t("common.conflict");
        } else if (this._isConfigLockError(error)) {
          this._appearanceAuthorizationRequired = true;
          const code = error?.body?.error || error?.body?.code;
          this._appearanceError = code === "config_lock_invalid_secret"
            ? this._t("configLock.dialog.invalidSecret")
            : code === "config_lock_locked_out"
              ? this._t("configLock.dialog.lockedOut", { seconds: error?.body?.retry_after || 60 })
              : this._t("configLock.dialog.description");
        } else {
          this._appearanceError = error?.body?.error || error?.message || this._t("errors.saveFailed");
        }
      } finally {
        this._appearanceSaving = false;
      }
    }

    _authorizeHistoryAppearance() {
      const secret = String(this._appearanceSecret || "");
      if (!secret || !this._appearancePendingPatch) return;
      void this._saveHistoryAppearance(this._appearancePendingPatch, secret);
    }

    _closeAppearance() {
      this._appearanceOpen = false;
      this._appearanceError = "";
      this._appearanceAuthorizationRequired = false;
      this._appearanceSecret = "";
      this._appearancePendingPatch = null;
    }
    // ── Tab navigation ──────────────────────────────────────────────────────────

    _setTab(tabId) {
      if (tabId === this._tab) return;
      this._closePrintDialog();
      this._tab = tabId;
      this._loading = this._tabLoading[tabId] === true;
      this._error = null;
      this._loadTab(tabId);
    }

    // ── Export ──────────────────────────────────────────────────────────────────

    _export() {
      const t = this._t || ((key) => key);
      if (this._tab === "timeline") exportTimelineCSV(this._timelineData, t);
      else if (this._tab === "alarms") exportAlarmsCSV(this._alarmsData, t);
      else if (this._tab === "sensors") exportSensorsCSV(this._sensorsData, t);
      else if (this._tab === "users") exportUsersCSV(this._usersData, t);
    }

    _canExport() {
      return ["timeline", "alarms", "sensors", "users"].includes(this._tab);
    }

    // Print a scoped document instead of asking the browser to print Home Assistant.
    _escapeHtml(value) {
      return String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
    }

    _printTable(headers, rows) {
      const t = this._t || ((key) => key);
      if (!rows.length) return `<div class="empty-print">${this._escapeHtml(t("history.printDialog.noDataForView"))}</div>`;
      return `
        <table>
          <thead><tr>${headers.map(h => `<th>${this._escapeHtml(h)}</th>`).join("")}</tr></thead>
          <tbody>
            ${rows.map(row => `<tr>${row.map(cell => `<td>${this._escapeHtml(cell ?? "—")}</td>`).join("")}</tr>`).join("")}
          </tbody>
        </table>
      `;
    }

    _tabLabel(tabId = this._tab, short = false) {
      const t = this._t || ((key) => key);
      const tab = TABS.find(item => item.id === tabId);
      if (!tab) return tabId;
      return t(short ? tab.shortKey : tab.labelKey);
    }

    _localDateString(date) {
      const y = date.getFullYear();
      const m = String(date.getMonth() + 1).padStart(2, "0");
      const d = String(date.getDate()).padStart(2, "0");
      return `${y}-${m}-${d}`;
    }

    _heatmapDayList(days) {
      const list = [];
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      for (let i = days - 1; i >= 0; i--) {
        const d = new Date(today);
        d.setDate(today.getDate() - i);
        list.push(this._localDateString(d));
      }
      return list;
    }

    _hasDataForCurrentTab() {
      if (this._tab === "timeline") return this._timelineData.length > 0;
      if (this._tab === "alarms") return this._alarmsData.length > 0;
      if (this._tab === "sensors") return Object.keys(this._sensorsData).length > 0;
      if (this._tab === "users") return Object.keys(this._usersData).length > 0;
      if (this._tab === "heatmap") return Object.keys(this._heatmapStats).length > 0;
      return false;
    }

    _humanizeToken(value) {
      return humanizeToken(value, this._t);
    }

    _sortDayIds(days) {
      return [...days].sort((a, b) => String(b).localeCompare(String(a)));
    }

    async _ensureCurrentTabLoaded() {
      if (!this._tabLoaded[this._tab]) {
        await this._loadTab(this._tab);
      }
      await this.updateComplete;
    }

    _printDatasetForCurrentTab() {
      const t = this._t || ((key) => key);
      if (this._tab === "timeline") {
        return {
          title: t("history.printDatasets.timeline"),
          headers: [t("history.csv.time"), t("history.csv.type"), t("history.csv.title")],
          dayLabel: t("history.printDatasets.days"),
          typeLabel: t("history.printDatasets.timelineItemTypes"),
          rows: (this._timelineData || []).map(i => ({
            cells: [i.ts || "", i.type || "", i.title || ""],
            day: formatDate(i.ts, { timeZone: this.hass?.config?.time_zone }),
            type: String(i.type || "other"),
            typeLabel: this._humanizeToken(i.type || "other"),
          })),
        };
      }

      if (this._tab === "alarms") {
        const rows = [];
        for (const trigger of this._alarmsData || []) {
          const mode = formatModeLabel(trigger.mode, t);
          const events = trigger.events || [];
          if (!events.length) {
            rows.push({
              cells: [trigger.start || "", mode, trigger.initial_sensor || "", "", "", "", ""],
              day: formatDate(trigger.start, { timeZone: this.hass?.config?.time_zone }),
              type: "trigger_summary",
              typeLabel: t("history.printDatasets.triggerSummary"),
            });
          } else {
            for (const ev of events) {
              const context = ev.context || "event";
              rows.push({
                cells: [trigger.start || "", mode, trigger.initial_sensor || "", ev.ts || "", ev.sensor || "", ev.zone || "", formatContextLabel(context, t)],
                day: formatDate(ev.ts || trigger.start, { timeZone: this.hass?.config?.time_zone }),
                type: String(context),
                typeLabel: formatContextLabel(context, t) || this._humanizeToken(context),
              });
            }
          }
        }
        return {
          title: t("history.printDatasets.alarms"),
          headers: [
            t("history.csv.start"),
            t("history.csv.mode"),
            t("history.csv.initialSensor"),
            t("history.csv.eventTs"),
            t("history.csv.eventSensor"),
            t("history.csv.zone"),
            t("history.csv.context"),
          ],
          dayLabel: t("history.printDatasets.days"),
          typeLabel: t("history.printDatasets.alarmItemTypes"),
          rows,
        };
      }

      if (this._tab === "sensors") {
        const rows = [];
        for (const [day, entries] of Object.entries(this._sensorsData || {})) {
          for (const e of entries || []) {
            const type = e.event || e.sensor_type || "activity";
            rows.push({
              cells: [
                e.ts || day,
                e.sensor_name || e.sensor_id || "",
                e.sensor_id || "",
                e.sensor_type || "",
                e.event || "",
                e.state || "",
                e.mode ? formatModeLabel(e.mode, t) : "",
              ],
              day: formatDate(e.ts || day, { timeZone: this.hass?.config?.time_zone }),
              type: String(type),
              typeLabel: this._humanizeToken(type),
            });
          }
        }
        rows.sort((a, b) => String(b.cells[0]).localeCompare(String(a.cells[0])));
        return {
          title: t("history.printDatasets.sensors"),
          headers: [
            t("history.csv.time"),
            t("history.csv.sensor"),
            t("history.csv.id"),
            t("history.csv.type"),
            t("history.csv.event"),
            t("history.csv.state"),
            t("history.csv.mode"),
          ],
          dayLabel: t("history.printDatasets.days"),
          typeLabel: t("history.printDatasets.sensorEventTypes"),
          rows,
        };
      }

      if (this._tab === "users") {
        const rows = [];
        for (const entries of Object.values(this._usersData || {})) {
          for (const e of entries || []) {
            const type = e.action || "activity";
            rows.push({
              cells: [e.ts || "", e.user_name || e.user_id || t("history.common.unknown"), e.action || "", e.result || "", e.details || ""],
              day: formatDate(e.ts, { timeZone: this.hass?.config?.time_zone }),
              type: String(type),
              typeLabel: this._humanizeToken(type),
            });
          }
        }
        rows.sort((a, b) => String(b.cells[0]).localeCompare(String(a.cells[0])));
        return {
          title: t("history.printDatasets.users"),
          headers: [
            t("history.csv.time"),
            t("history.csv.userName"),
            t("history.csv.action"),
            t("history.csv.result"),
            t("history.csv.details"),
          ],
          dayLabel: t("history.printDatasets.days"),
          typeLabel: t("history.printDatasets.userActionTypes"),
          rows,
        };
      }

      if (this._tab === "heatmap") {
        const heatmapEl = this.renderRoot.querySelector("ha-history-heatmap");
        const days = Number(heatmapEl && heatmapEl._days ? heatmapEl._days : 14);
        const dayList = this._heatmapDayList(days);
        const daySet = new Set(dayList);
        const stats = this._heatmapStats || {};
        const counts = {};

        for (const entries of Object.values(this._heatmapActivity || {})) {
          if (!Array.isArray(entries)) continue;
          for (const entry of entries) {
            const sid = String(entry && entry.sensor_id ? entry.sensor_id : "");
            if (!sid || (stats[sid] && stats[sid].heatmap_excluded === true)) continue;
            const day = formatDate(entry.ts, { timeZone: this.hass?.config?.time_zone });
            if (!daySet.has(day)) continue;
            if (!counts[sid]) counts[sid] = {};
            counts[sid][day] = (counts[sid][day] || 0) + 1;
          }
        }

        const ids = new Set([
          ...Object.keys(counts),
          ...Object.keys(stats).filter(id => !(stats[id] && stats[id].heatmap_excluded === true)),
        ]);
        const rows = [...ids]
          .sort((a, b) => {
            const aAnom = !!(stats[a] && stats[a].last_alert_ts);
            const bAnom = !!(stats[b] && stats[b].last_alert_ts);
            if (aAnom !== bAnom) return aAnom ? -1 : 1;
            return ((stats[a] && stats[a].sensor_name) || a).localeCompare(((stats[b] && stats[b].sensor_name) || b));
          })
          .map(sid => {
            const total = dayList.reduce((sum, day) => sum + (((counts[sid] || {})[day]) || 0), 0);
            const hasAnomaly = !!(stats[sid] && stats[sid].last_alert_ts);
            const status = hasAnomaly ? "anomaly" : (total > 0 ? "active" : "idle");
            return {
              cellsBase: [
                ((stats[sid] && stats[sid].sensor_name) || sid),
                sid,
                total,
                ((stats[sid] && stats[sid].last_seen) || ""),
                hasAnomaly ? t("history.printDatasets.statusAnomaly") : (total > 0 ? t("history.printDatasets.statusActive") : t("history.printDatasets.statusIdle")),
              ],
              dayMap: counts[sid] || {},
              type: status,
              typeLabel: status === "anomaly" ? t("history.printDatasets.anomalySensors") : (status === "active" ? t("history.printDatasets.activeSensors") : t("history.printDatasets.idleSensors")),
            };
          });

        return {
          title: t("history.printDatasets.heatmap", { days }),
          headersBase: [
            t("history.csv.sensor"),
            t("history.csv.id"),
            t("history.csv.total"),
            t("history.csv.lastSeen"),
            t("history.csv.status"),
          ],
          columnDays: dayList,
          dayHeaders: dayList.map(day => formatDateLabel(day + "T00:00:00", t, {
            language: this._language,
            clockFormat: this._clockFormat,
          timeZone: this.hass?.config?.time_zone,
          })),
          dayLabel: t("history.printDatasets.daysColumns"),
          typeLabel: t("history.printDatasets.sensorStatus"),
          rows,
          landscape: true,
        };
      }

      return {
        title: this._tabLabel(),
        headers: [],
        rows: [],
        dayLabel: t("history.printDatasets.days"),
        typeLabel: t("history.printDatasets.itemTypes"),
      };
    }

    _buildPrintDialogState() {
      const dataset = this._printDatasetForCurrentTab();
      const dayCounts = new Map();
      const typeCounts = new Map();
      const typeLabels = new Map();

      if (dataset.columnDays) {
        for (const day of dataset.columnDays) {
          let total = 0;
          for (const row of dataset.rows || []) {
            total += Number((row.dayMap && row.dayMap[day]) || 0);
          }
          dayCounts.set(day, total);
        }
      } else {
        for (const row of dataset.rows || []) {
          if (row.day) {
            dayCounts.set(row.day, (dayCounts.get(row.day) || 0) + 1);
          }
        }
      }

      for (const row of dataset.rows || []) {
        const typeId = String(row.type || "other");
        typeCounts.set(typeId, (typeCounts.get(typeId) || 0) + 1);
        if (!typeLabels.has(typeId)) {
          typeLabels.set(typeId, row.typeLabel || this._humanizeToken(typeId));
        }
      }

      const days = this._sortDayIds([...dayCounts.keys()]).map(day => ({
        id: day,
        label: formatDateLabel(day + "T00:00:00", this._t, {
          language: this._language,
          clockFormat: this._clockFormat,
          timeZone: this.hass?.config?.time_zone,
        }),
        count: dayCounts.get(day) || 0,
      }));
      const types = [...typeCounts.keys()]
        .sort((a, b) => String(typeLabels.get(a) || a).localeCompare(String(typeLabels.get(b) || b)))
        .map(typeId => ({
          id: typeId,
          label: typeLabels.get(typeId) || this._humanizeToken(typeId),
          count: typeCounts.get(typeId) || 0,
        }));

      const selectRecent = days.length > 14;
      return {
        title: dataset.title,
        dayLabel: dataset.dayLabel || (this._t || ((key) => key))("history.printDatasets.days"),
        typeLabel: dataset.typeLabel || (this._t || ((key) => key))("history.printDatasets.itemTypes"),
        days,
        types,
        selectedDays: selectRecent ? days.slice(0, 7).map(item => item.id) : days.map(item => item.id),
        selectedTypes: types.map(item => item.id),
        note: selectRecent
          ? (this._t || ((key) => key))("history.printDialog.defaultRecentNote")
          : "",
      };
    }

    _selectionSummary(dialog) {
      const t = this._t || ((key) => key);
      if (!dialog) return "";
      const daySummary = dialog.days.length
        ? `${dialog.selectedDays.length}/${dialog.days.length} ${dialog.dayLabel.toLowerCase()}`
        : t("history.printDialog.allDaysSummary");
      const typeSummary = dialog.types.length
        ? `${dialog.selectedTypes.length}/${dialog.types.length} ${dialog.typeLabel.toLowerCase()}`
        : t("history.printDialog.allTypesSummary");
      return `${daySummary} · ${typeSummary}`;
    }

    _setPrintDays(mode) {
      if (!this._printDialog) return;
      const next = Object.assign({}, this._printDialog);
      if (mode === "all") next.selectedDays = next.days.map(item => item.id);
      else if (mode === "none") next.selectedDays = [];
      else if (mode === "recent7") next.selectedDays = next.days.slice(0, 7).map(item => item.id);
      else if (mode === "recent30") next.selectedDays = next.days.slice(0, 30).map(item => item.id);
      this._printDialog = next;
    }

    _setPrintTypes(mode) {
      if (!this._printDialog) return;
      const next = Object.assign({}, this._printDialog);
      next.selectedTypes = mode === "all" ? next.types.map(item => item.id) : [];
      this._printDialog = next;
    }

    _togglePrintSelection(bucket, id, checked) {
      if (!this._printDialog) return;
      const next = Object.assign({}, this._printDialog);
      const current = new Set(next[bucket] || []);
      if (checked) current.add(id);
      else current.delete(id);
      next[bucket] = Array.from(current);
      this._printDialog = next;
    }

    _canPrintSelection() {
      if (!this._printDialog) return false;
      const daysOk = !this._printDialog.days.length || this._printDialog.selectedDays.length > 0;
      const typesOk = !this._printDialog.types.length || this._printDialog.selectedTypes.length > 0;
      return daysOk && typesOk;
    }

    async _openPrintDialog() {
      this._error = null;
      try {
        await this._ensureCurrentTabLoaded();
        this._printDialog = this._buildPrintDialogState();
      } catch (err) {
        const t = this._t || ((key) => key);
        this._error = err && err.message ? err.message : t("history.printDialog.unableToPrepare");
      }
    }

    _closePrintDialog() {
      this._printDialog = null;
    }

    _applyPrintSelection(dataset, selection) {
      const selectedDays = selection && Array.isArray(selection.selectedDays) ? new Set(selection.selectedDays) : null;
      const selectedTypes = selection && Array.isArray(selection.selectedTypes) ? new Set(selection.selectedTypes) : null;

      if (dataset.columnDays) {
        const days = (dataset.columnDays || []).filter(day => !selectedDays || !selectedDays.size || selectedDays.has(day));
        const rows = (dataset.rows || [])
          .filter(row => !selectedTypes || !selectedTypes.size || selectedTypes.has(row.type))
          .map(row => [
            ...(row.cellsBase || []),
            ...days.map(day => ((row.dayMap || {})[day]) || ""),
          ]);
        return {
          title: dataset.title,
          headers: [...(dataset.headersBase || []), ...days.map(day => formatDateLabel(day + "T00:00:00", this._t, {
            language: this._language,
            clockFormat: this._clockFormat,
          timeZone: this.hass?.config?.time_zone,
          }))],
          rows,
          landscape: dataset.landscape === true,
        };
      }

      const rows = (dataset.rows || [])
        .filter(row => {
          const dayOk = !selectedDays || !selectedDays.size || selectedDays.has(row.day);
          const typeOk = !selectedTypes || !selectedTypes.size || selectedTypes.has(row.type);
          return dayOk && typeOk;
        })
        .map(row => row.cells || []);

      return {
        title: dataset.title,
        headers: dataset.headers || [],
        rows,
        landscape: dataset.landscape === true,
      };
    }

    _buildPrintDocument(selection) {
      const t = this._t || ((key) => key);
      const dataset = this._printDatasetForCurrentTab();
      const data = this._applyPrintSelection(dataset, selection);
      const printedAt = formatDateTime(new Date(), {
        language: this._language,
        clockFormat: this._clockFormat,
          timeZone: this.hass?.config?.time_zone,
      });
      const title = t("history.printDialog.documentTitle", { title: data.title });
      const summary = selection ? this._selectionSummary(selection) : t("history.printDialog.allRowsSummary");
      return `<!doctype html>
        <html>
          <head>
            <meta charset="utf-8">
            <title>${this._escapeHtml(title)}</title>
            <style>
              @page { size: ${data.landscape ? "landscape" : "auto"}; margin: 12mm; }
              * { box-sizing: border-box; }
              body {
                margin: 0;
                color: #111827;
                background: #ffffff;
                font: 12px/1.45 -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
              }
              header {
                display: flex;
                justify-content: space-between;
                align-items: flex-end;
                gap: 16px;
                border-bottom: 2px solid #d1d5db;
                padding-bottom: 10px;
                margin-bottom: 14px;
              }
              h1 { margin: 0; font-size: 22px; line-height: 1.15; }
              .meta { color: #4b5563; font-size: 11px; text-align: right; white-space: nowrap; }
              table { width: 100%; border-collapse: collapse; table-layout: fixed; page-break-inside: auto; }
              thead { display: table-header-group; }
              tr { page-break-inside: avoid; page-break-after: auto; }
              th, td {
                border: 1px solid #d1d5db;
                padding: 5px 6px;
                vertical-align: top;
                text-align: left;
                overflow-wrap: anywhere;
              }
              th { background: #f3f4f6; color: #111827; font-weight: 700; }
              tbody tr:nth-child(even) td { background: #fafafa; }
              .empty-print {
                padding: 24px;
                color: #6b7280;
                border: 1px dashed #d1d5db;
                border-radius: 8px;
              }
              footer { margin-top: 14px; color: #6b7280; font-size: 10px; }
            </style>
          </head>
          <body>
            <header>
              <div>
                <h1>${this._escapeHtml(title)}</h1>
                <div>${this._escapeHtml(t("history.printDialog.eventLog"))}</div>
              </div>
              <div class="meta">
                ${this._escapeHtml(t("history.printDialog.printed", { time: printedAt }))}<br>
                ${this._escapeHtml(t("history.printDialog.rows", { count: data.rows.length }))}<br>
                ${this._escapeHtml(summary)}
              </div>
            </header>
            ${this._printTable(data.headers, data.rows)}
            <footer>${this._escapeHtml(t("history.printDialog.footer"))}</footer>
          </body>
        </html>`;
    }

    async _printCurrentTab(selection) {
      this._error = null;
      const generation = this._requestGeneration;
      try {
        await this._ensureCurrentTabLoaded();
        if (!this.isConnected || generation !== this._requestGeneration) return;

        const frame = document.createElement("iframe");
        frame.setAttribute("aria-hidden", "true");
        frame.style.position = "fixed";
        frame.style.right = "0";
        frame.style.bottom = "0";
        frame.style.width = "1px";
        frame.style.height = "1px";
        frame.style.border = "0";
        frame.style.opacity = "0";
        document.body.appendChild(frame);

        const printWindow = frame.contentWindow;
        const printDocument = frame.contentDocument || printWindow.document;
        printDocument.open();
        printDocument.write(this._buildPrintDocument(selection));
        printDocument.close();

        let cleaned = false;
        const cleanup = () => {
          if (cleaned) return;
          cleaned = true;
          setTimeout(() => frame.remove(), 250);
        };
        printWindow.onafterprint = cleanup;

        setTimeout(() => {
          if (!this.isConnected || generation !== this._requestGeneration) {
            cleanup();
            return;
          }
          printWindow.focus();
          printWindow.print();
          setTimeout(cleanup, 15_000);
        }, 100);
      } catch (err) {
        const t = this._t || ((key) => key);
        this._error = (err && err.message) ? err.message : t("history.printDialog.printFailed");
      }
    }

    // ── Replay event ────────────────────────────────────────────────────────────

    _onStartReplay(e) {
      this._replayData = e.detail;
    }

    _closeReplay() {
      this._replayData = null;
    }

    // ── Calendar ────────────────────────────────────────────────────────────────

    _onCalendarOpen() {
      this._showCalendar = true;
    }

    _onCalendarClose() {
      this._showCalendar = false;
    }

    // ── Heatmap detail (mobile) ──────────────────────────────────────────────────

    _onHeatmapDetail(e) {
      this._heatmapDetailSensor = e.detail;
    }

    _onHeatmapDisplayUpdated(e) {
      const display = e?.detail?.display;
      if (!display) return;
      this._heatmapSettings = {
        ...(this._heatmapSettings || {}),
        heatmap_display: display,
      };
    }

    _closeHeatmapDetail() {
      this._heatmapDetailSensor = null;
    }

    // ── Render ──────────────────────────────────────────────────────────────────

    _renderTabContent() {
      const t = this._t || ((key) => key);
      if (this._loading && !this._tabLoaded[this._tab]) {
        return html`<div class="center-msg"><div class="icon">⏳</div><div class="msg">${t("history.loading")}</div></div>`;
      }
      if (this._error) {
        return html`
          <div class="center-msg">
            <div class="icon">⚠️</div>
            <div class="msg">${t("history.failedToLoad")}</div>
            <div class="detail">${this._error}</div>
            <button class="retry-btn" @click=${() => { this._tabLoaded = { ...this._tabLoaded, [this._tab]: false }; this._loadTab(this._tab); }}>
              ${t("history.retry")}
            </button>
          </div>
        `;
      }

      const tab = this._tab;

      if (tab === "timeline") return html`
        <ha-history-timeline
          .hass=${this.hass}
          .data=${this._timelineData}
          .narrow=${this.narrow}
          .t=${t}
          .language=${this._language}
          .clockFormat=${this._clockFormat}
          .search=${this._search}
          @search-change=${event => { this._search = event.detail?.value ?? ""; }}
          @start-replay=${this._onStartReplay}
          @open-calendar=${this._onCalendarOpen}
        ></ha-history-timeline>
      `;

      if (tab === "alarms") return html`
        <ha-history-alarms
          .hass=${this.hass}
          .data=${this._alarmsData}
          .narrow=${this.narrow}
          .t=${t}
          .language=${this._language}
          .clockFormat=${this._clockFormat}
          .search=${this._search}
          @start-replay=${this._onStartReplay}
        ></ha-history-alarms>
      `;

      if (tab === "sensors") return html`
        <ha-history-sensors
          .hass=${this.hass}
          .data=${this._sensorsData}
          .narrow=${this.narrow}
          .t=${t}
          .language=${this._language}
          .clockFormat=${this._clockFormat}
          .search=${this._search}
        ></ha-history-sensors>
      `;

      if (tab === "users") return html`
        <ha-history-users
          .hass=${this.hass}
          .data=${this._usersData}
          .narrow=${this.narrow}
          .t=${t}
          .language=${this._language}
          .clockFormat=${this._clockFormat}
          .search=${this._search}
        ></ha-history-users>
      `;

      if (tab === "heatmap") return html`
        <ha-history-heatmap
          .hass=${this.hass}
          .activity=${this._heatmapActivity}
          .stats=${this._heatmapStats}
          .settings=${this._heatmapSettings}
          .narrow=${this.narrow}
          .t=${t}
          .language=${this._language}
          .clockFormat=${this._clockFormat}
          .search=${this._search}
          @show-heatmap-detail=${this._onHeatmapDetail}
          @heatmap-display-updated=${this._onHeatmapDisplayUpdated}
        ></ha-history-heatmap>
      `;

      if (tab === "maintenance") return html`
        <ha-history-maintenance
          .hass=${this.hass}
          .narrow=${this.narrow}
          .t=${t}
          .language=${this._language}
          .clockFormat=${this._clockFormat}
          @history-refresh=${this._refreshAll}
        ></ha-history-maintenance>
      `;

      return html``;
    }

    render() {
      const t = this._t || ((key) => key);
      const noData = (
        (this._tab === "timeline" && this._timelineData.length === 0) ||
        (this._tab === "alarms" && this._alarmsData.length === 0) ||
        (this._tab === "sensors" && Object.keys(this._sensorsData).length === 0) ||
        (this._tab === "users"   && Object.keys(this._usersData).length === 0) ||
        (this._tab === "heatmap" && Object.keys(this._heatmapStats).length === 0)
      );

      return html`
        <link rel="stylesheet" href=${themeStylesheet}>
        <div class=${`shell ${getHistoryThemeClass(this._historyTheme)} history-mode-${resolveTheme(this._themePreference)} ${getHistoryUiElementsClass(this._historyUiElements)}`}>
          <!-- Header: title | centered nav | actions -->
          <div class="header">
            <div class="header-inner">
              <div class="header-title">
                <div class="title-icon" aria-hidden="true">${heartguard(html)}</div>
                <div class="title-text">
                  <h1>${t("history.title")}</h1>
                  <span class="subtitle">${t("history.subtitle")}</span>
                </div>
              </div>
              <nav class="header-nav" role="tablist" aria-label=${t("history.navigation")}>
                ${TABS.map(tab => html`
                  <button
                    class="nav-tab ${this._tab === tab.id ? "active" : ""}"
                    aria-label=${this._tabLabel(tab.id)}
                    role="tab"
                    aria-selected=${this._tab === tab.id}
                    @click=${() => this._setTab(tab.id)}
                  >
                    <span class="nav-full">${this._tabLabel(tab.id)}</span>
                    <span class="nav-short">${this._tabLabel(tab.id, true)}</span>
                  </button>
                `)}
              </nav>
              <select class="mobile-tab-select" .value=${this._tab} @change=${e => this._setTab(e.target.value)} aria-label=${t("history.navigation")}>
                ${TABS.map(tab => html`<option value=${tab.id} ?selected=${String(tab.id) === String(this._tab)}>${this._tabLabel(tab.id)}</option>`)}
              </select>
              <div class="header-actions">
                <button class="action-btn" @click=${() => this._refreshAll()} title=${t("history.refresh")}>↻ ${t("history.refresh")}</button>
                <button class="action-btn"
                  ?disabled=${!this._canExport() || noData}
                  @click=${this._export}
                  title=${t("history.exportCsv")}
                >⬇ ${t("history.csvLabel")}</button>
                <button class="action-btn"
                  ?disabled=${noData}
                  @click=${this._openPrintDialog}
                  title=${t("history.choosePrint")}
                >🖨 ${t("history.print")}</button>
                <button class="action-btn" @click=${() => { this._appearanceOpen = true; }} title=${t("history.appearance")}>⚙ ${t("history.appearance")}</button>
              </div>
            </div>
          </div>

          <!-- New activity banner -->
          ${this._newActivity ? html`
            <div class="new-activity-banner">
              🔔 ${t("history.newActivity")}
              <button class="banner-refresh" @click=${() => this._refreshAll()}>${t("history.refresh")}</button>
              <button class="banner-dismiss" @click=${() => { this._newActivity = false; }} title=${t("history.dismiss")}>✕</button>
            </div>
          ` : ""}

          <!-- Content -->
          <div class="content">
            ${this._tab !== "maintenance" && this._tab !== "timeline" ? html`<div class="history-tools">
              <input class="history-search" type="search" .value=${this._search} @input=${e => { this._search = e.target.value; }} placeholder=${t("history.searchPlaceholder")} aria-label=${t("history.search")}>
            </div>` : ""}
            <div class=${`content-inner ${this._tab}`}>
              ${this._tabLoaded[this._tab] && noData && !this._loading ? html`
                <div class="center-msg">
                  <div class="icon">📭</div>
                  <div class="msg">${t("history.noDataTitle")}</div>
                  <div class="detail">${t("history.noDataDetail")}</div>
                </div>
              ` : this._renderTabContent()}
            </div>
          </div>
        </div>

        ${this._appearanceOpen ? html`
          <div class="dialog-backdrop" @click=${e => { if (e.target === e.currentTarget) this._closeAppearance(); }} @keydown=${e => this._dialogKeydown(e, this._closeAppearance)}>
            <div class="print-dialog appearance-dialog" role="dialog" aria-modal="true" aria-label=${t("history.appearance")}>
              <div class="print-dialog-head">
                <div class="print-dialog-title">${t("history.appearance")}</div>
                <button class="print-dialog-close" @click=${this._closeAppearance} title=${t("common.close")}>✕</button>
              </div>
              <div class="print-dialog-body">
                <div class="appearance-preview" aria-label=${t("history.appearancePreview.title")}>
                  <div class="appearance-preview-item alarm">${t("history.appearancePreview.alarm")}</div>
                  <div class="appearance-preview-item sensor">${t("history.appearancePreview.sensor")}</div>
                  <div class="appearance-preview-item user">${t("history.appearancePreview.user")}</div>
                </div>
                <div class="appearance-section"><h3>${t("history.colorMode")}</h3><div class="choice-grid">
                  ${["light", "dark", "system"].map(value => html`<button class="choice-btn ${this._themePreference === value ? "active" : ""}" @click=${() => this._applyThemePref(value)}>${t(`history.themes.${value}`)}</button>`)}
                </div></div>
                <div class="appearance-section"><h3>${t("history.themeFamily")}</h3><p class="appearance-help">${t("history.appearanceDescriptions.family")}</p><div class="choice-grid">
                  ${SUPPORTED_HISTORY_THEMES.map(value => html`<button class="choice-btn ${this._historyTheme === value ? "active" : ""}" ?disabled=${this._appearanceSaving} @click=${() => this._applyHistoryFamily(value)}>${t(`history.themeFamilies.${value}`)}</button>`)}
                </div></div>
                <div class="appearance-section"><h3>${t("history.eventColors")}</h3><p class="appearance-help">${t(`history.appearanceDescriptions.${this._historyUiElements}`)}</p><div class="choice-grid">
                  ${SUPPORTED_HISTORY_UI_ELEMENTS.map(value => html`<button class="choice-btn ${this._historyUiElements === value ? "active" : ""}" ?disabled=${this._appearanceSaving} @click=${() => this._applyHistoryElements(value)}>${t(`history.eventColorModes.${value}`)}</button>`)}
                </div></div>
                ${this._appearanceError ? html`<div class="appearance-error">${this._appearanceError}</div>` : ""}
                ${this._appearanceAuthorizationRequired ? html`
                  <div class="appearance-authorization">
                    <input
                      type="password"
                      autocomplete="current-password"
                      .value=${this._appearanceSecret}
                      @input=${event => { this._appearanceSecret = event.target.value; }}
                      @keydown=${event => { if (event.key === "Enter") this._authorizeHistoryAppearance(); }}
                      placeholder=${t("configLock.dialog.placeholder")}
                      aria-label=${t("configLock.dialog.placeholder")}
                    >
                    <button class="choice-btn" ?disabled=${this._appearanceSaving || !this._appearanceSecret} @click=${this._authorizeHistoryAppearance}>
                      ${t("configLock.dialog.authorize")}
                    </button>
                  </div>
                ` : ""}
              </div>
            </div>
          </div>
        ` : ""}

        <!-- Print filter dialog -->
        ${this._printDialog ? html`
          <div class="dialog-backdrop print-dialog-backdrop" @click=${e => { if (e.target === e.currentTarget) this._closePrintDialog(); }} @keydown=${e => this._dialogKeydown(e, this._closePrintDialog)}>
            <div class="print-dialog" aria-label=${t("history.printDialog.title", { title: this._printDialog.title })} @click=${e => e.stopPropagation()}>
              <div class="print-dialog-head">
                <div>
                  <div class="print-dialog-title">${t("history.printDialog.title", { title: this._printDialog.title })}</div>
                  <div class="print-dialog-subtitle">
                    ${t("history.printDialog.description")}
                  </div>
                </div>
                <button class="print-dialog-close" @click=${this._closePrintDialog} title=${t("common.close")}>✕</button>
              </div>
              <div class="print-dialog-body">
                ${this._printDialog.note ? html`
                  <div class="print-dialog-note">${this._printDialog.note}</div>
                ` : ""}
                ${this._printDialog.days.length ? html`
                  <div class="print-quick-actions">
                    <button class="print-chip" @click=${() => this._setPrintDays("all")}>${t("history.printDialog.allDays")}</button>
                    <button class="print-chip" @click=${() => this._setPrintDays("recent7")}>${t("history.printDialog.latest7")}</button>
                    <button class="print-chip" @click=${() => this._setPrintDays("recent30")}>${t("history.printDialog.latest30")}</button>
                    <button class="print-chip" @click=${() => this._setPrintDays("none")}>${t("history.printDialog.clearDays")}</button>
                  </div>
                ` : ""}
                ${this._printDialog.types.length ? html`
                  <div class="print-quick-actions">
                    <button class="print-chip" @click=${() => this._setPrintTypes("all")}>${t("history.printDialog.allTypes", { type: this._printDialog.typeLabel.toLowerCase() })}</button>
                    <button class="print-chip" @click=${() => this._setPrintTypes("none")}>${t("history.printDialog.clearTypes", { type: this._printDialog.typeLabel.toLowerCase() })}</button>
                  </div>
                ` : ""}
                <div class="print-sections">
                  ${this._printDialog.days.length ? html`
                    <div class="print-section ${this._printDialog.types.length ? "" : "full"}">
                      <div class="print-section-head">
                        <div class="print-section-title">${this._printDialog.dayLabel}</div>
                        <div class="print-section-help">${t("history.printDialog.daysHelp")}</div>
                      </div>
                      <div class="print-list">
                        ${this._printDialog.days.map(item => html`
                          <label class="print-item">
                            <input
                              type="checkbox"
                              .checked=${this._printDialog.selectedDays.includes(item.id)}
                              @change=${e => this._togglePrintSelection("selectedDays", item.id, e.target.checked)}
                            >
                            <div class="print-item-main">
                              <div class="print-item-label">${item.label}</div>
                              <div class="print-item-sub">${t(item.count === 1 ? "history.common.itemForDaySingular" : "history.common.itemForDayPlural", { count: item.count })}</div>
                            </div>
                            <div class="print-count">${item.count}</div>
                          </label>
                        `)}
                      </div>
                    </div>
                  ` : ""}
                  ${this._printDialog.types.length ? html`
                    <div class="print-section ${this._printDialog.days.length ? "" : "full"}">
                      <div class="print-section-head">
                        <div class="print-section-title">${this._printDialog.typeLabel}</div>
                        <div class="print-section-help">${t("history.printDialog.typesHelp")}</div>
                      </div>
                      <div class="print-list">
                        ${this._printDialog.types.map(item => html`
                          <label class="print-item">
                            <input
                              type="checkbox"
                              .checked=${this._printDialog.selectedTypes.includes(item.id)}
                              @change=${e => this._togglePrintSelection("selectedTypes", item.id, e.target.checked)}
                            >
                            <div class="print-item-main">
                              <div class="print-item-label">${item.label}</div>
                              <div class="print-item-sub">${t(item.count === 1 ? "history.common.itemSingular" : "history.common.itemPlural", { count: item.count })}</div>
                            </div>
                            <div class="print-count">${item.count}</div>
                          </label>
                        `)}
                      </div>
                    </div>
                  ` : ""}
                  ${!this._printDialog.days.length && !this._printDialog.types.length ? html`
                    <div class="print-section full">
                      <div class="print-empty">${t("history.printDialog.noFilters")}</div>
                    </div>
                  ` : ""}
                </div>
              </div>
              <div class="print-dialog-foot">
                <div class="print-dialog-summary">${this._selectionSummary(this._printDialog)}</div>
                <div class="print-dialog-actions">
                  <button class="action-btn" @click=${this._closePrintDialog}>${t("history.printDialog.cancel")}</button>
                  <button
                    class="action-btn primary"
                    ?disabled=${!this._canPrintSelection()}
                    @click=${() => { const selection = this._printDialog; this._closePrintDialog(); this._printCurrentTab(selection); }}
                  >${t("history.printDialog.print")}</button>
                </div>
              </div>
            </div>
          </div>
        ` : ""}

        <!-- Replay dialog -->
        ${this._replayData ? html`
          <div class="dialog-backdrop" @click=${e => { if (e.target === e.currentTarget) this._closeReplay(); }} @keydown=${e => this._dialogKeydown(e, this._closeReplay)}>
            <ha-history-replay-dialog
              aria-label=${t("history.replay.title")}
              .open=${true}
              .events=${this._replayData.events}
              .mode=${this._replayData.mode ?? ""}
              .initialSensor=${this._replayData.initialSensor ?? ""}
              .startDate=${this._replayData.startDate ?? ""}
              .narrow=${this.narrow}
              .t=${t}
              .language=${this._language}
              .clockFormat=${this._clockFormat}
              @close-replay=${this._closeReplay}
            ></ha-history-replay-dialog>
          </div>
        ` : ""}

        <!-- Calendar dialog -->
        ${this._showCalendar ? html`
          <div class="dialog-backdrop" @click=${e => { if (e.target === e.currentTarget) this._onCalendarClose(); }} @keydown=${e => this._dialogKeydown(e, this._onCalendarClose)}>
            <ha-history-calendar-dialog
              aria-label=${t("history.timeline.calendar")}
              .open=${true}
              .activeDays=${new Set((this._timelineData ?? []).map(i => formatDate(i.ts, {
                timeZone: this.hass?.config?.time_zone,
              })).filter(Boolean))}
              .narrow=${this.narrow}
              .t=${t}
              .language=${this._language}
              .clockFormat=${this._clockFormat}
              .timeZone=${this.hass?.config?.time_zone}
              @day-selected=${e => {
                this._onCalendarClose();
                this.renderRoot.querySelector("ha-history-timeline")
                  ?._jumpToDay(e.detail.date);
              }}
              @close-calendar=${this._onCalendarClose}
            ></ha-history-calendar-dialog>
          </div>
        ` : ""}

        <!-- Heatmap detail dialog (mobile) -->
        ${this._heatmapDetailSensor ? html`
          <div class="dialog-backdrop" @click=${e => { if (e.target === e.currentTarget) this._closeHeatmapDetail(); }} @keydown=${e => this._dialogKeydown(e, this._closeHeatmapDetail)}>
            <ha-history-heatmap-detail-dialog
              aria-label=${this._heatmapDetailSensor.sensorName ?? this._heatmapDetailSensor.sensorId}
              .open=${true}
              .sensorId=${this._heatmapDetailSensor.sensorId}
              .sensorName=${this._heatmapDetailSensor.sensorName}
              .stats=${this._heatmapDetailSensor.stats}
              .rangeData=${this._heatmapDetailSensor.rangeData}
              .narrow=${this.narrow}
              .t=${t}
              .language=${this._language}
              .clockFormat=${this._clockFormat}
              .hass=${this.hass}
              @close-detail=${this._closeHeatmapDetail}
            ></ha-history-heatmap-detail-dialog>
          </div>
        ` : ""}
      `;
    }
  }

  if (!customElements.get("home-alarm-history")) {
    customElements.define("home-alarm-history", HomeAlarmHistory);
  }
}
