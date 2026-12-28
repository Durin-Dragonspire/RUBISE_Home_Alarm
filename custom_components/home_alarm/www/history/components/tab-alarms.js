export {};

import {
  getLit, rowKey,
  countLabel,
  formatContextLabel,
  formatDate,
  formatDateLabel,
  formatModeLabel,
  formatTime,
} from "../utils.js?v=13";

const { LitElement, html, css } = getLit();

// ─────────────────────────────────────────────────────────────────────────────
// Alarms tab — trigger history grouped by day, with replay
// ─────────────────────────────────────────────────────────────────────────────

class HistoryAlarms extends LitElement {
  static properties = {
    hass:        { attribute: false },
    data:        { attribute: false },
    narrow:      { type: Boolean },
    t:           { attribute: false },
    language:    { type: String },
    clockFormat: { type: String },
    search:      { type: String },
    _openDays:   { state: true },   // Set<dateStr> — which day sections are open
    _openTriggers: { state: true }, // Set<key>     — which trigger cards are expanded
  };

  static styles = css`
    :host {
      display: block;
    }

    /* ── Day section ── */
    .day-section { margin-bottom: 20px; }
    .day-header {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 10px;
      cursor: pointer;
      user-select: none;
      background: var(--history-day-bg, transparent);
      border: 1px solid var(--history-day-border, transparent);
      border-radius: 10px;
      margin-bottom: 8px;
      width: 100%;
      color: inherit;
      font: inherit;
      text-align: left;
    }
    .day-header:hover .day-label { color: var(--accent); }
    .day-label {
      font-size: 13px;
      font-weight: 700;
      color: var(--history-day-text, var(--text-muted));
      text-transform: uppercase;
      letter-spacing: 0.04em;
      transition: color 0.15s;
    }
    .day-badge {
      font-size: 11px;
      font-weight: 600;
      color: var(--day-badge-text);
      background: var(--day-badge-bg);
      padding: 2px 10px;
      border-radius: 999px;
      border: 1px solid var(--day-badge-border);
    }
    .chevron {
      margin-left: auto;
      font-size: 10px;
      color: var(--history-chevron, var(--text-muted));
      transition: transform 0.2s;
      opacity: 0.6;
    }
    .chevron.open { transform: rotate(90deg); color: var(--history-chevron-hover, var(--history-chevron, currentColor)); opacity: 1; }
    .day-header:hover .chevron { color: var(--history-chevron-hover, var(--history-chevron, currentColor)); }

    /* ── Trigger card ── */
    .trigger-card {
      border: 1px solid var(--history-card-border, var(--border-soft));
      border-radius: 10px;
      margin: 5px 0;
      background: var(--history-card-bg, var(--bg-surface));
      overflow: hidden;
      transition: border-color 0.15s;
    }
    .trigger-card:hover { border-color: var(--border-medium); }
    .trigger-header {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 9px 13px;
      cursor: pointer;
      min-height: 52px;
      transition: background 0.15s;
    }
    .trigger-header:hover { background: var(--nav-hover-bg); }
    .trigger-icon {
      width: 34px;
      height: 34px;
      border-radius: 50%;
      background: var(--icon-alarm-bg);
      color: var(--icon-alarm-c);
      box-shadow: 0 0 8px var(--icon-alarm-glow);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 15px;
      flex: 0 0 auto;
      border: 1px solid var(--icon-alarm-border);
    }
    .trigger-info { flex: 1; min-width: 0; }
    .trigger-time {
      font-size: 11px;
      color: var(--text-muted);
      font-variant-numeric: tabular-nums;
      letter-spacing: 0.02em;
    }
    .trigger-mode {
      font-size: 13px;
      font-weight: 600;
      color: var(--text-primary);
      margin: 2px 0 1px;
    }
    .trigger-sensor {
      font-size: 12px;
      color: var(--text-muted);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .trigger-actions { display: flex; gap: 8px; align-items: center; flex: 0 0 auto; }
    .replay-btn {
      font-size: 11px;
      padding: 5px 11px;
      border-radius: 8px;
      border: 1px solid var(--action-sm-border);
      background: var(--action-sm-bg);
      color: var(--action-sm-text);
      cursor: pointer;
      font-weight: 500;
      transition: background 0.15s, border-color 0.15s;
    }
    .replay-btn:hover {
      background: var(--action-sm-bg-hover);
      border-color: var(--action-sm-border-hover);
    }
    .replay-btn:disabled { opacity: 0.3; cursor: default; }
    .expand-chevron {
      font-size: 11px;
      color: var(--history-chevron, var(--text-muted));
      transition: transform 0.2s;
      opacity: 0.6;
    }
    .expand-chevron.open { transform: rotate(90deg); color: var(--history-chevron-hover, var(--history-chevron, currentColor)); opacity: 1; }
    .trigger-header:hover .expand-chevron { color: var(--history-chevron-hover, var(--history-chevron, currentColor)); }

    /* ── Sub-events list ── */
    .events-list {
      border-top: 1px solid var(--sublist-border);
      background: var(--sublist-bg);
    }
    .event-row {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      padding: 9px 16px;
      font-size: 12px;
      border-bottom: 1px solid var(--sublist-border);
    }
    .event-row:last-child { border-bottom: none; }
    .event-time { flex: 0 0 auto; color: var(--text-muted); min-width: 42px; font-variant-numeric: tabular-nums; }
    .event-body { flex: 1; min-width: 0; }
    .event-sensor { font-weight: 500; color: var(--text-primary); font-size: 13px; }
    .event-zone { font-size: 11px; color: var(--text-muted); margin-top: 2px; }
    .ctx-badge {
      flex: 0 0 auto;
      font-size: 10px;
      padding: 2px 9px;
      border-radius: 20px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }
    .ctx-instant   { background: var(--ctx-alarm-bg);   color: var(--ctx-alarm-text);   border: 1px solid var(--ctx-alarm-border);   }
    .ctx-triggered { background: var(--ctx-trigger-bg); color: var(--ctx-trigger-text); border: 1px solid var(--ctx-trigger-border); }
    .no-events { padding: 12px 16px; font-size: 12px; color: var(--text-muted); font-style: italic; }
    .empty { padding: 60px 0; text-align: center; color: var(--text-muted); font-size: 14px; }

    @media (max-width: 700px) {
      .day-section {
        margin-bottom: 18px;
      }
      .day-header {
        padding: 5px 2px 8px;
        gap: 8px;
      }
      .day-label,
      .day-badge {
        font-size: 11px;
      }
      .trigger-card {
        margin: 7px 0;
        border-radius: 14px;
      }
      .trigger-header {
        display: grid;
        grid-template-columns: 26px minmax(0, 1fr) auto;
        align-items: center;
        gap: 9px;
        padding: 9px 11px;
        min-height: 0;
      }
      .trigger-icon {
        width: 26px;
        height: 26px;
        font-size: 12px;
      }
      .trigger-info {
        min-width: 0;
      }
      .trigger-time {
        font-size: 10.5px;
      }
      .trigger-mode {
        font-size: 13px;
        line-height: 1.18;
        margin: 1px 0;
      }
      .trigger-sensor {
        font-size: 11.5px;
        white-space: nowrap;
        overflow-wrap: anywhere;
      }
      .trigger-actions {
        width: auto;
        justify-content: flex-end;
        gap: 4px;
      }
      .replay-btn {
        width: 26px;
        height: 26px;
        padding: 0;
        border-radius: 8px;
        font-size: 0;
      }
      .replay-btn::first-letter {
        font-size: 12px;
      }
      .event-row {
        padding: 8px 11px;
        gap: 8px;
      }
      .event-time { min-width: 40px; font-size: 10.5px; }
      .event-body {
        flex: 1 1 auto;
      }
      .event-sensor { font-size: 12.5px; }
      .event-zone { font-size: 10.5px; }
      .ctx-badge {
        margin-left: auto;
        padding: 1px 7px;
        font-size: 9.5px;
      }
    }

    @media (max-width: 430px) {
      .day-header {
        position: sticky;
        top: 0;
        z-index: 3;
        margin: 0 -10px 6px;
        padding: 8px 10px;
        background: var(--bg-content);
        border-bottom: 1px solid var(--border-soft);
      }
      .trigger-card {
        border-radius: 13px;
        margin: 6px 0;
      }
      .trigger-header {
        grid-template-columns: 22px minmax(0, 1fr) auto;
        gap: 8px;
        padding: 8px 9px;
      }
      .trigger-icon {
        width: 22px;
        height: 22px;
        font-size: 10px;
      }
      .trigger-time {
        font-size: 10px;
      }
      .trigger-mode {
        font-size: 12.5px;
      }
      .trigger-sensor {
        font-size: 11px;
      }
      .event-row {
        padding: 7px 9px;
      }
      .ctx-badge {
        max-width: 72px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    }
  `;

  constructor() {
    super();
    this._openDays     = null;  // null = lazy-init with first day open
    this._openTriggers = new Set();
    this._viewCache    = null;
  }

  _timeOptions(includeSeconds = true) {
    return { language: this.language, clockFormat: this.clockFormat, timeZone: this.hass?.config?.time_zone, includeSeconds };
  }

  _dateOptions() {
    return { language: this.language, clockFormat: this.clockFormat, timeZone: this.hass?.config?.time_zone };
  }

  updated(changedProps) {
    if (changedProps.has("data")) {
      this._openDays     = null;
      this._openTriggers = new Set();
      this._viewCache    = null;
    }
  }

  _groupByDay(triggers) {
    const map = new Map();
    for (const t of triggers) {
      const key = formatDate(t.start, this._dateOptions());
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(t);
    }
    return new Map([...map.entries()].sort((a, b) => b[0].localeCompare(a[0])));
  }

  _getViewData() {
    const data = this.data ?? [];
    const query = String(this.search || "").trim().toLocaleLowerCase(this.language || undefined);
    const key = `${this.language || ""}\u0000${query}`;
    if (this._viewCache?.data === data && this._viewCache.key === key) {
      return this._viewCache.value;
    }

    const triggers = data.filter(trigger => {
      if (!query) return true;
      return [trigger.mode, trigger.initial_sensor,
        ...(trigger.events || []).flatMap(event => [event.sensor, event.zone, event.context])]
        .some(value => String(value ?? "").toLocaleLowerCase(this.language || undefined).includes(query));
    });
    const grouped = this._groupByDay(triggers);
    const value = { triggers, grouped, dayKeys: [...grouped.keys()] };
    this._viewCache = { data, key, value };
    return value;
  }

  _toggleDay(dateStr, dayKeys) {
    const current = this._openDays ?? (dayKeys.length > 0 ? new Set([dayKeys[0]]) : new Set());
    const next    = new Set(current);
    if (next.has(dateStr)) next.delete(dateStr); else next.add(dateStr);
    this._openDays = next;
  }

  _toggleTrigger(key) {
    const next = new Set(this._openTriggers);
    if (next.has(key)) next.delete(key); else next.add(key);
    this._openTriggers = next;
  }

  _dispatchReplay(trigger) {
    const events = (trigger.events ?? []).map(ev => ({
      t:     Math.max((new Date(ev.ts) - new Date(trigger.start)) / 1000, 0),
      label: ev.sensor,
      zone:  ev.zone ?? null,
      ctx:   ev.context ?? "",
    }));
    this.dispatchEvent(new CustomEvent("start-replay", {
      bubbles: true, composed: true,
      detail: { events, mode: trigger.mode ?? "", initialSensor: trigger.initial_sensor ?? "", startDate: formatDate(trigger.start, this._dateOptions()) },
    }));
  }

  _renderEvent(ev) {
    const t = this.t || ((key) => key);
    const ctxClass = ev.context === "instant" ? "ctx-instant"
                   : ev.context === "triggered" ? "ctx-triggered" : "";
    return html`
      <div class="event-row">
        <span class="event-time">${formatTime(ev.ts, this._timeOptions())}</span>
        <div class="event-body">
          <div class="event-sensor">${ev.sensor}</div>
          ${ev.zone ? html`<div class="event-zone">${ev.zone}</div>` : ""}
        </div>
        ${ev.context ? html`<span class="ctx-badge ${ctxClass}">${formatContextLabel(ev.context, t)}</span>` : ""}
      </div>
    `;
  }

  _renderTrigger(trigger, dayStr, idx) {
    const t = this.t || ((key) => key);
    const key     = `${dayStr}:${idx}`;
    const open    = this._openTriggers.has(key);
    const hasEvts = (trigger.events?.length ?? 0) > 0;

    return html`
      <div class="trigger-card">
        <div class="trigger-header" role="button" tabindex="0" aria-expanded=${open}
          @click=${() => this._toggleTrigger(key)}
          @keydown=${e => rowKey(e, () => this._toggleTrigger(key))}>
          <div class="trigger-icon">🔔</div>
          <div class="trigger-info">
            <div class="trigger-time">${formatTime(trigger.start, this._timeOptions())}</div>
            <div class="trigger-mode">${formatModeLabel(trigger.mode, t)}</div>
            <div class="trigger-sensor">${trigger.initial_sensor ?? t("history.common.unknownSensor")}</div>
          </div>
          <div class="trigger-actions">
            <button
              class="replay-btn"
              ?disabled=${!hasEvts}
              @click=${e => { e.stopPropagation(); this._dispatchReplay(trigger); }}
            >▶ ${t("history.timeline.replay")}</button>
            <span class="expand-chevron ${open ? "open" : ""}">▶</span>
          </div>
        </div>
        ${open ? html`
          <div class="events-list">
            ${hasEvts ? trigger.events.map(ev => this._renderEvent(ev))
                      : html`<div class="no-events">${t("history.alarms.noSubEvents")}</div>`}
          </div>
        ` : ""}
      </div>
    `;
  }

  render() {
    const t = this.t || ((key) => key);
    const { triggers, grouped, dayKeys } = this._getViewData();
    if (triggers.length === 0) {
      return html`<div class="empty">${t("history.alarms.noTriggers")}</div>`;
    }

    const openDays = this._openDays ?? (dayKeys.length > 0 ? new Set([dayKeys[0]]) : new Set());

    return html`
      ${dayKeys.map(dayStr => {
        const items  = grouped.get(dayStr) ?? [];
        const isOpen = openDays.has(dayStr);

        return html`
          <div class="day-section">
            <button type="button" class="day-header" aria-expanded=${isOpen} @click=${() => this._toggleDay(dayStr, dayKeys)}>
              <span class="day-label">${formatDateLabel(dayStr + "T00:00:00", t, this._dateOptions())}</span>
              <span class="day-badge">${countLabel(items.length, "history.common.triggerSingular", "history.common.triggerPlural", t)}</span>
              <span class="chevron ${isOpen ? "open" : ""}">▶</span>
            </button>
            ${isOpen ? items.map((t, i) => this._renderTrigger(t, dayStr, i)) : ""}
          </div>
        `;
      })}
    `;
  }
}

customElements.define("ha-history-alarms", HistoryAlarms);
