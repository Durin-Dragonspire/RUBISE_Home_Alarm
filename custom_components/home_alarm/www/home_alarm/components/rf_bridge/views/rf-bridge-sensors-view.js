import { rfSelectStyles } from "../utils/select-styles.js?v=4";
import { LitElement, css, html } from "../lit-shim.js?v=6";
import { translatedLabel } from "../utils/formatters.js?v=10";
import { getSensorWarnings, hasWarning } from "../utils/warnings.js?v=7";
import "../components/rf-bridge-empty-state.js?v=8";
import "../components/rf-bridge-sensor-row.js?v=13";
import "./rf-bridge-sensor-detail.js?v=19";
class RfBridgeSensorsView extends LitElement {
    constructor() {
        super();
        this.layoutMode = "desktop";
        this.sensors = [];
        this.excludedSensors = [];
        this.suppressionTombstones = [];
        this.activity = {};
        this.liveActivityEnabled = false;
        this.selectedSensor = null;
        this.selectedSensorId = null;
        this.searchQuery = "";
        this.typeFilter = "all";
        this.warningFilter = "all";
        this.sortMode = "name";
        this.now = 0;
        this.narrow = false;
        this.loading = false;
        this.contentWidth = 0;
    }
    connectedCallback() {
        super.connectedCallback();
        this.resizeObserver = new ResizeObserver((entries) => {
            const width = entries[0]?.contentRect.width || this.clientWidth;
            const rounded = Math.round(width);
            if (rounded !== this.contentWidth) {
                this.contentWidth = rounded;
            }
        });
        this.resizeObserver.observe(this);
    }
    disconnectedCallback() {
        super.disconnectedCallback();
        this.resizeObserver?.disconnect();
    }
    render() {
        const t = this.t || ((key) => key);
        const filtered = this.filteredSensors();
        const activeFilters = this.getActiveFilters(t);
        const splitMode = this.getSplitMode();
        const isMobile = this.layoutMode === "mobile";
        if (isMobile && this.selectedSensor) {
            return html `
        <div class="narrow-detail">
          <button class="back" @click=${this.backToList}>${t("rfBridge.sensors.backToSensors")}</button>
          <ha-rf-bridge-sensor-detail
            .layoutMode=${this.layoutMode}
            .sensor=${this.selectedSensor}
            .loading=${this.loading}
            .t=${t}
            .language=${this.language}
            .clockFormat=${this.clockFormat}
          ></ha-rf-bridge-sensor-detail>
        </div>
      `;
        }
        return html `
      <div class=${`layout ${this.layoutMode} ${splitMode}`}>
        <section class="section">
          <div class="section-header">
            <div>
              <h2>${t("rfBridge.views.sensors")}</h2>
              <p class="section-copy">${t("rfBridge.sensors.description")}</p>
            </div>
          </div>
          <div class=${`toolbar ${this.layoutMode}`}>
            <label class="field search-field">
              <span>${t("common.search")}</span>
              <input
                class="search"
                placeholder=${t("rfBridge.sensors.searchPlaceholder")}
                .value=${this.searchQuery}
                @input=${this.onSearchInput}
              />
            </label>
            <label class="field type-field">
              <span>${t("rfBridge.sensors.type")}</span>
              <select class="ha-select" .value=${this.typeFilter} @change=${this.onTypeFilterChange}>
                ${["all", "door", "pir", "remote", "unknown"].map((type) => html `<option value=${type} ?selected=${String(type) === String(this.typeFilter)}>${type === "all" ? t("common.all") : t(`sensorTypes.${type}`)}</option>`)}
              </select>
            </label>
            <label class="field warning-field">
              <span>${t("rfBridge.sensors.warning")}</span>
              <select class="ha-select" .value=${this.warningFilter} @change=${this.onWarningFilterChange}>
                ${[
            "all",
            "override",
            "mapping_pending",
            "suppressed",
            "mode_blocked",
            "needs_review",
            "no_trigger_anchor",
            "anomaly",
            "slice_empty",
            "code_evidence",
        ].map((key) => html `<option value=${key} ?selected=${String(key) === String(this.warningFilter)}>${key === "all" ? t("common.all") : translatedLabel(t, `rfBridge.warningFilters.${key}`)}</option>`)}
              </select>
            </label>
            <label class="field sort-field">
              <span>${t("rfBridge.sensors.sort")}</span>
              <select class="ha-select" .value=${this.sortMode} @change=${this.onSortModeChange}>
                ${["name", "activity", "type", "created"].map((mode) => html `<option value=${mode} ?selected=${String(mode) === String(this.sortMode)}>${t(`rfBridge.sort.${mode}`)}</option>`)}
              </select>
            </label>
            <div class="toolbar-actions">
              <button
                class=${this.liveActivityEnabled ? "secondary active-toggle" : "secondary"}
                @click=${this.toggleLiveActivity}
              >
                ${this.liveActivityEnabled ? t("rfBridge.sensors.liveViewOpen") : t("rfBridge.actions.openLiveView")}
              </button>
              <button class="secondary" @click=${this.clearFilters}>${t("rfBridge.sensors.resetFilters")}</button>
            </div>
          </div>
          ${activeFilters.length
            ? html `
                <div class="filters-bar">
                  <div class="filters-copy">${t("rfBridge.sensors.filtersActive")}</div>
                  <div class="filter-chips">
                    ${activeFilters.map((filter) => html `<span class="filter-chip">${filter}</span>`)}
                  </div>
                  <button class="link-button" @click=${this.clearFilters}>${t("rfBridge.sensors.clearFilters")}</button>
                </div>
              `
            : null}
          <div class="list-body">
            ${filtered.length
            ? html `
                  <div class="list">
                    ${filtered.map((sensor) => html `
                        <ha-rf-bridge-sensor-row
                          .layoutMode=${this.layoutMode}
                          .sensor=${sensor}
                          .warnings=${this.getVisibleWarnings(sensor)}
                          .active=${this.liveActivityEnabled && this.isActive(sensor.sensor_id)}
                          .selected=${sensor.sensor_id === this.selectedSensorId}
                          .t=${t}
                        ></ha-rf-bridge-sensor-row>
                      `)}
                  </div>
                `
            : html `
                  <ha-rf-bridge-empty-state
                    title=${activeFilters.length ? t("rfBridge.sensors.noMatch") : t("rfBridge.sensors.empty.title")}
                    description=${activeFilters.length ? t("rfBridge.sensors.noMatchDescription") : t("rfBridge.sensors.empty.description")}
                  >
                    ${activeFilters.length
                ? html `<button class="secondary" @click=${this.clearFilters}>
                          ${t("rfBridge.sensors.clearFilters")}
                        </button>`
                : html `<button class="secondary" @click=${this.startPairing}>
                          ${t("rfBridge.actions.startPairing")}
                        </button>`
                }
                  </ha-rf-bridge-empty-state>
                `}
          </div>
          ${this.excludedSensors.length ? html`
            <div class="lifecycle-block">
              <h2>${t("rfBridge.sensors.lifecycleRemovedTitle")}</h2>
              <p class="section-copy">${t("rfBridge.sensors.lifecycleRemovedBody")}</p>
              ${this.excludedSensors.map(sensor => html`
                <div class="lifecycle-row">
                  <div><strong>${sensor.name || sensor.sensor_id}</strong><div class="section-copy">${sensor.sensor_id}</div></div>
                  <div class="lifecycle-actions">
                    <button @click=${() => this.requestLifecycle(sensor, "restore")}>${t("devices.lifecycle.actions.restore")}</button>
                    <button class="danger" @click=${() => this.requestLifecycle(sensor, "purge")}>${t("devices.lifecycle.actions.purge")}</button>
                  </div>
                </div>`)}
            </div>` : null}
          ${this.suppressionTombstones.length ? html`
            <div class="lifecycle-block">
              <h2>${t("rfBridge.sensors.lifecycleSuppressedTitle")}</h2>
              <p class="section-copy">${t("rfBridge.sensors.lifecycleSuppressedBody")}</p>
              ${this.suppressionTombstones.map(sensor => html`
                <div class="lifecycle-row">
                  <div><strong>${sensor.name || sensor.sensor_id}</strong><div class="section-copy">${sensor.sensor_id}</div></div>
                  <button @click=${() => this.requestLifecycle(sensor, "forget")}>${t("devices.lifecycle.actions.forget")}</button>
                </div>`)}
            </div>` : null}
        </section>

        ${isMobile
            ? null
            : html `
              <section class="detail-pane">
                <ha-rf-bridge-sensor-detail
                  .layoutMode=${splitMode === "stacked" ? "tablet" : this.layoutMode}
                  .sensor=${this.selectedSensor}
                  .loading=${this.loading}
                  .t=${t}
                  .language=${this.language}
                  .clockFormat=${this.clockFormat}
                ></ha-rf-bridge-sensor-detail>
              </section>
            `}
      </div>
    `;
    }
    getSplitMode() {
        if (this.layoutMode === "mobile") {
            return "stacked";
        }
        const available = this.contentWidth || this.clientWidth || 0;
        if (!available) {
            return this.layoutMode === "desktop" ? "desktop-split" : "stacked";
        }
        if (this.layoutMode === "desktop") {
            const gap = 24;
            const left = Math.min(420, Math.max(360, Math.round((available - gap) * 0.38)));
            const right = available - gap - left;
            return left >= 360 && right >= 520 ? "desktop-split" : "stacked";
        }
        const gap = 18;
        const left = Math.min(360, Math.max(320, Math.round((available - gap) * 0.36)));
        const right = available - gap - left;
        return left >= 340 && right >= 500 ? "tablet-split" : "stacked";
    }
    filteredSensors() {
        const query = this.searchQuery.trim().toLowerCase();
        const sensors = this.sensors
            .filter((sensor) => {
            if (this.typeFilter !== "all" && sensor.effective_type !== this.typeFilter) {
                return false;
            }
            if (this.warningFilter !== "all" && !hasWarning(sensor, this.warningFilter)) {
                return false;
            }
            if (!query) {
                return true;
            }
            const haystack = [
                sensor.name,
                sensor.sensor_id,
                ...(sensor.signature || []),
                ...(sensor.trigger_capable_codes || []),
                ...(sensor.associated_only_codes || []),
            ]
                .join(" ")
                .toLowerCase();
            return haystack.includes(query);
        })
            .slice();
        sensors.sort((left, right) => {
            if (this.sortMode === "activity") {
                return (this.activity[right.sensor_id] || 0) - (this.activity[left.sensor_id] || 0);
            }
            if (this.sortMode === "type") {
                return (left.effective_type || "").localeCompare(right.effective_type || "");
            }
            if (this.sortMode === "created") {
                return (right.created || "").localeCompare(left.created || "");
            }
            return left.name.localeCompare(right.name);
        });
        return sensors;
    }
    getVisibleWarnings(sensor) {
        return getSensorWarnings(sensor);
    }
    getActiveFilters(t = null) {
        const tt = t || ((key) => key);
        const active = [];
        if (this.searchQuery.trim()) {
            active.push(tt("rfBridge.sensors.activeSearch", { value: this.searchQuery.trim() }));
        }
        if (this.typeFilter !== "all") {
            active.push(tt("rfBridge.sensors.activeType", { value: tt(`sensorTypes.${this.typeFilter}`) }));
        }
        if (this.warningFilter !== "all") {
            active.push(tt("rfBridge.sensors.activeWarning", { value: translatedLabel(tt, `rfBridge.warningFilters.${this.warningFilter}`) }));
        }
        return active;
    }
    isActive(sensorId) {
        return Boolean(this.activity[sensorId] && this.now - this.activity[sensorId] < 4);
    }
    backToList() {
        this.dispatchEvent(new CustomEvent("select-sensor", {
            detail: null,
            bubbles: true,
            composed: true,
        }));
    }
    onSearchInput(event) {
        this.dispatchEvent(new CustomEvent("search-query-changed", {
            detail: event.currentTarget.value,
            bubbles: true,
            composed: true,
        }));
    }
    onTypeFilterChange(event) {
        this.dispatchEvent(new CustomEvent("type-filter-changed", {
            detail: event.currentTarget.value,
            bubbles: true,
            composed: true,
        }));
    }
    onWarningFilterChange(event) {
        this.dispatchEvent(new CustomEvent("warning-filter-changed", {
            detail: event.currentTarget.value,
            bubbles: true,
            composed: true,
        }));
    }
    onSortModeChange(event) {
        this.dispatchEvent(new CustomEvent("sort-mode-changed", {
            detail: event.currentTarget.value,
            bubbles: true,
            composed: true,
        }));
    }
    clearFilters() {
        this.dispatchEvent(new CustomEvent("clear-filters", { bubbles: true, composed: true }));
    }
    toggleLiveActivity() {
        this.dispatchEvent(new CustomEvent("toggle-live-activity", {
            detail: !this.liveActivityEnabled,
            bubbles: true,
            composed: true,
        }));
    }
    startPairing() {
        this.dispatchEvent(new CustomEvent("start-pairing", { bubbles: true, composed: true }));
    }
    requestLifecycle(sensor, action) {
        this.dispatchEvent(new CustomEvent("request-sensor-lifecycle", {
            detail: { sensor, action }, bubbles: true, composed: true,
        }));
    }
};
RfBridgeSensorsView.styles = [rfSelectStyles, css`
    .layout {
      display: grid;
      gap: var(--rf-section-gap);
      align-items: start;
    }
    .layout.desktop-split {
      grid-template-columns: minmax(360px, 420px) minmax(520px, 1fr);
    }
    .layout.tablet-split {
      grid-template-columns: minmax(320px, 360px) minmax(420px, 1fr);
    }
    .layout.stacked {
      grid-template-columns: 1fr;
    }
    .section,
    .detail-pane,
    .narrow-detail {
      display: grid;
      gap: 12px;
    }
    .section {
      border: 1px solid var(--rf-border);
      border-radius: var(--rf-radius-lg, 8px);
      background: var(--rf-surface);
      overflow: hidden;
    }
    .section-header {
      padding: var(--rf-section-pad);
      border-bottom: 1px solid var(--rf-border);
    }
    h2 {
      margin: 0;
      font-size: 16px;
      line-height: 1.2;
      font-weight: 600;
    }
    .section-copy {
      margin: 4px 0 0;
      color: var(--rf-muted);
      font-size: 13px;
    }
    .lifecycle-block { padding: var(--rf-section-pad); border-top: 1px solid var(--rf-border); }
    .lifecycle-row { display: flex; gap: 12px; align-items: center; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid var(--rf-border); min-width: 0; }
    .lifecycle-actions { display: flex; gap: 8px; flex-wrap: wrap; justify-content: flex-end; }
    .danger { color: var(--rf-danger); }
    .toolbar {
      display: grid;
      gap: 10px;
      padding: var(--rf-section-pad);
      border-bottom: 1px solid var(--rf-border);
      background: var(--rf-surface-soft);
      align-items: end;
      grid-template-areas:
        "search"
        "type"
        "warning"
        "sort"
        "actions";
    }
    .toolbar.desktop {
      grid-template-columns: minmax(220px, 1.2fr) repeat(3, minmax(130px, 0.7fr)) auto;
      grid-template-areas:
        "search type warning sort actions";
    }
    .toolbar.tablet {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      grid-template-areas:
        "search search"
        "type warning"
        "sort sort"
        "actions actions";
    }
    .field {
      display: grid;
      gap: 6px;
      min-width: 0;
    }
    .search-field {
      grid-area: search;
    }
    .type-field {
      grid-area: type;
    }
    .warning-field {
      grid-area: warning;
    }
    .sort-field {
      grid-area: sort;
    }
    .field span {
      color: var(--rf-muted);
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }
    .toolbar-actions {
      grid-area: actions;
      display: flex;
      align-items: end;
      justify-content: flex-start;
      gap: 8px;
      flex-wrap: wrap;
      min-width: 0;
    }
    .filters-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 10px;
      padding: calc(var(--rf-section-pad) * 0.75) var(--rf-section-pad);
      border-bottom: 1px solid var(--rf-border);
      background: var(--rf-surface-soft);
    }
    .filters-copy {
      color: var(--rf-muted);
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.06em;
    }
    .filter-chips {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      flex: 1;
      min-width: 0;
    }
    .filter-chip {
      display: inline-flex;
      align-items: center;
      padding: 4px 10px;
      border-radius: 999px;
      border: 1px solid var(--rf-border);
      background: var(--rf-field-bg);
      color: var(--rf-text);
      font-size: 12px;
      white-space: nowrap;
    }
    .list-body {
      display: grid;
      gap: 10px;
      padding: calc(var(--rf-section-pad) * 0.65);
    }
    .list {
      display: grid;
      gap: 8px;
    }
    input,
    select,
    .back,
    .secondary,
    .link-button {
      border: 1px solid var(--rf-border);
      border-radius: var(--rf-radius, 8px);
      padding: 8px 10px;
      font: inherit;
      background: var(--rf-field-bg);
      color: var(--rf-text);
      box-sizing: border-box;
    }
    input::placeholder {
      color: var(--rf-muted);
    }
    select option {
      background: var(--rf-surface);
      color: var(--rf-text);
    }
    .back {
      width: fit-content;
      cursor: pointer;
      background: var(--rf-accent-soft);
      border-color: color-mix(in srgb, var(--rf-accent) 26%, var(--rf-border) 74%);
      color: var(--rf-accent);
    }
    .secondary,
    .link-button {
      cursor: pointer;
    }
    .secondary:hover,
    .link-button:hover {
      border-color: var(--rf-border-strong);
      background: var(--rf-surface);
    }
    .active-toggle {
      background: var(--rf-accent-soft);
      border-color: color-mix(in srgb, var(--rf-accent) 26%, var(--rf-border) 74%);
      color: var(--rf-accent);
    }
    .link-button {
      padding: 7px 10px;
      background: transparent;
    }
    .layout.stacked .detail-pane {
      min-width: 0;
    }
    .toolbar.mobile .toolbar-actions,
    .toolbar.tablet .toolbar-actions {
      justify-content: flex-start;
    }
    .toolbar.desktop .type-field,
    .toolbar.desktop .warning-field,
    .toolbar.desktop .sort-field,
    .toolbar.tablet .type-field,
    .toolbar.tablet .warning-field,
    .toolbar.tablet .sort-field {
      min-width: 0;
    }
    .toolbar.desktop .toolbar-actions,
    .toolbar.tablet .toolbar-actions {
      padding-top: 2px;
    }
    .toolbar.mobile .toolbar-actions {
      display: grid;
      grid-template-columns: 1fr;
    }
    .toolbar.mobile .toolbar-actions button {
      width: 100%;
    }
    .layout.mobile .list-body {
      padding: var(--rf-section-pad);
    }
    .layout.mobile .filters-bar {
      align-items: flex-start;
    }
    @media (max-width: 560px) {
      .toolbar.tablet {
        grid-template-columns: 1fr;
        grid-template-areas:
          "search"
          "type"
          "warning"
          "sort"
          "actions";
      }
      .toolbar-actions {
        justify-content: flex-start;
      }
      .filters-bar {
        flex-direction: column;
      }
    }
  `];
RfBridgeSensorsView.properties = {
  layoutMode: {},
  sensors: { attribute: false },
  activity: { attribute: false },
  liveActivityEnabled: { type: Boolean },
  selectedSensor: { attribute: false },
  selectedSensorId: {},
  searchQuery: {},
  typeFilter: {},
  warningFilter: {},
  sortMode: {},
  now: { type: Number },
  narrow: { type: Boolean },
  loading: { type: Boolean },
  contentWidth: { state: true },
  t: { attribute: false },
  language: { attribute: false },
  clockFormat: { attribute: false }
};

customElements.define("ha-rf-bridge-sensors-view", RfBridgeSensorsView);

export { RfBridgeSensorsView };

