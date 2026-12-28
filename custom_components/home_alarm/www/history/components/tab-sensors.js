export {};

import {
  getLit, rowKey,
  countLabel,
  formatDateTime,
  formatDateLabel,
  formatModeLabel,
  formatSensorTypeLabel,
  formatTime,
} from "../utils.js?v=13";

const { LitElement, html, css } = getLit();

// ─────────────────────────────────────────────────────────────────────────────
// Sensors tab — raw sensor activity grouped by day
// ─────────────────────────────────────────────────────────────────────────────

class HistorySensors extends LitElement {
  static properties = {
    hass:        { attribute: false },
    data:        { attribute: false },   // { "YYYY-MM-DD": [...] }
    narrow:      { type: Boolean },
    t:           { attribute: false },
    language:    { type: String },
    clockFormat: { type: String },
    search:      { type: String },
    _openDays:   { state: true },        // Set<dateStr>
    _openItems:  { state: true },        // Set<itemKey>
  };

  static styles = css`
    :host {
      display: block;
    }

    .day-section { margin-bottom: 20px; }
    .day-header {
      display: flex; align-items: center; gap: 10px;
      padding: 8px 10px; cursor: pointer; user-select: none;
      background: var(--history-day-bg, transparent);
      border: 1px solid var(--history-day-border, transparent);
      border-radius: 14px;
      margin-bottom: 8px;
      width: 100%; color: inherit; font: inherit; text-align: left;
    }
    .day-header:hover .day-label { color: var(--accent); }
    .day-label {
      font-size: 13px; font-weight: 700; color: var(--history-day-text, var(--text-muted));
      text-transform: uppercase; letter-spacing: 0.04em; transition: color 0.15s;
    }
    .day-badge {
      font-size: 11px; font-weight: 600; color: var(--day-badge-text);
      background: var(--day-badge-bg); padding: 2px 10px;
      border-radius: 999px; border: 1px solid var(--day-badge-border);
    }
    .chevron { margin-left: auto; font-size: 10px; color: var(--history-chevron, var(--text-muted)); transition: transform 0.2s; opacity: 0.6; }
    .chevron.open { transform: rotate(90deg); color: var(--history-chevron-hover, var(--history-chevron, currentColor)); opacity: 1; }
    .day-header:hover .chevron { color: var(--history-chevron-hover, var(--history-chevron, currentColor)); }

    .entries-list {
      border: 1px solid var(--history-section-border, var(--border-soft));
      border-radius: 10px;
      background: var(--history-panel-bg, var(--bg-surface));
      overflow: hidden;
    }
    .entry-row { border-bottom: 1px solid var(--sublist-border); }
    .entry-row:last-child { border-bottom: none; }

    .entry-main {
      display: flex; align-items: center; gap: 10px;
      padding: 11px 14px; cursor: pointer; min-height: 50px;
      transition: background 0.15s;
    }
    .entry-main:hover { background: var(--nav-hover-bg); }

    .entry-time {
      font-size: 11px; color: var(--text-muted); flex: 0 0 auto;
      min-width: 38px; font-variant-numeric: tabular-nums; letter-spacing: 0.02em;
    }
    .icon-circle {
      width: 32px; height: 32px; border-radius: 50%;
      background: var(--icon-sensor-bg); color: var(--icon-sensor-c);
      display: flex; align-items: center; justify-content: center;
      font-size: 14px; flex: 0 0 auto;
      box-shadow: 0 0 7px var(--icon-sensor-glow);
      border: 1px solid var(--icon-sensor-border);
    }
    .entry-name {
      flex: 1; font-size: 13px; font-weight: 500; color: var(--text-primary);
      min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
    }
    .state-badge {
      font-size: 10px; padding: 2px 9px; border-radius: 20px;
      background: var(--state-badge-bg); color: var(--state-badge-text);
      border: 1px solid var(--state-badge-border); font-weight: 500;
    }
    .event-label { font-size: 11px; color: var(--text-muted); }
    .expand-btn {
      font-size: 11px; color: var(--history-chevron, var(--text-muted)); transition: transform 0.2s;
      padding: 0 2px; opacity: 0.6;
    }
    .expand-btn.open { transform: rotate(90deg); color: var(--history-chevron-hover, var(--history-chevron, currentColor)); opacity: 1; }
    .entry-main:hover .expand-btn { color: var(--history-chevron-hover, var(--history-chevron, currentColor)); }

    .entry-detail {
      padding: 10px 14px 12px 68px; font-size: 12px; color: var(--text-secondary);
      border-top: 1px solid var(--sublist-border);
      background: var(--sublist-bg);
      display: grid; grid-template-columns: auto 1fr; gap: 5px 14px;
    }
    .detail-key { font-weight: 600; color: var(--text-primary); white-space: nowrap; }
    code {
      font-size: 11px; background: var(--badge-bg);
      padding: 1px 6px; border-radius: 4px; color: var(--badge-text);
      border: 1px solid var(--badge-border);
    }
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
      .entries-list {
        border-radius: 14px;
      }
      .entry-main {
        display: grid;
        grid-template-columns: 43px 26px minmax(0, 1fr) auto auto;
        align-items: center;
        gap: 0 9px;
        padding: 9px 11px;
        min-height: 0;
      }
      .entry-time {
        min-width: 0;
        font-size: 11px;
      }
      .icon-circle {
        width: 26px;
        height: 26px;
        font-size: 11px;
      }
      .entry-name {
        font-size: 13px;
        white-space: nowrap;
        overflow-wrap: anywhere;
      }
      .state-badge,
      .event-label,
      .expand-btn {
        margin-left: auto;
      }
      .state-badge {
        max-width: 72px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        padding: 1px 7px;
      }
      .event-label {
        max-width: 72px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 10.5px;
      }
      .entry-detail {
        grid-template-columns: 1fr;
        padding: 10px 12px 11px;
        font-size: 11.5px;
        overflow-wrap: anywhere;
      }
      .detail-key {
        white-space: normal;
        font-size: 11px;
        margin-top: 3px;
      }
      code {
        font-size: 10.5px;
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
      .entries-list {
        border-radius: 13px;
      }
      .entry-main {
        grid-template-columns: 41px 22px minmax(0, 1fr) auto auto;
        gap: 0 8px;
        padding: 8px 9px;
      }
      .entry-time {
        font-size: 10.5px;
      }
      .icon-circle {
        width: 22px;
        height: 22px;
        font-size: 10px;
      }
      .entry-name {
        font-size: 12.5px;
      }
      .event-label {
        display: none;
      }
      .state-badge {
        max-width: 56px;
      }
      .expand-btn {
        font-size: 12px;
      }
    }
  `;

  constructor() {
    super();
    this._openDays  = null;
    this._openItems = new Set();
    this._viewCache = null;
  }

  _timeOptions(includeSeconds = true) {
    return { language: this.language, clockFormat: this.clockFormat, timeZone: this.hass?.config?.time_zone, includeSeconds };
  }

  _dateOptions() {
    return { language: this.language, clockFormat: this.clockFormat, timeZone: this.hass?.config?.time_zone };
  }

  updated(changedProps) {
    if (changedProps.has("data")) {
      this._openDays  = null;
      this._openItems = new Set();
      this._viewCache = null;
    }
  }

  _toggleDay(dateStr, dayKeys) {
    const current = this._openDays ?? (dayKeys.length > 0 ? new Set([dayKeys[0]]) : new Set());
    const next    = new Set(current);
    if (next.has(dateStr)) next.delete(dateStr); else next.add(dateStr);
    this._openDays = next;
  }

  _toggleItem(key) {
    const next = new Set(this._openItems);
    if (next.has(key)) next.delete(key); else next.add(key);
    this._openItems = next;
  }

  _getViewData() {
    const source = this.data ?? {};
    const query = String(this.search || "").trim().toLocaleLowerCase(this.language || undefined);
    const key = `${this.language || ""}\u0000${query}`;
    if (this._viewCache?.data === source && this._viewCache.key === key) {
      return this._viewCache.value;
    }

    const data = Object.fromEntries(Object.entries(source).map(([day, entries]) => [
      day,
      (entries || []).filter(entry => !query || [entry.sensor_name, entry.sensor_id,
        entry.sensor_type, entry.event, entry.state, entry.mode]
        .some(value => String(value ?? "").toLocaleLowerCase(this.language || undefined).includes(query)))
        // Rows arrive oldest first. Compare real times: local text misorders
        // the hour that repeats when the clocks go back.
        .reverse()
        .sort((a, b) => (Date.parse(b.ts) || 0) - (Date.parse(a.ts) || 0)),
    ]).filter(([, entries]) => entries.length));
    const value = { data, dayKeys: Object.keys(data).sort((a, b) => b.localeCompare(a)) };
    this._viewCache = { data: source, key, value };
    return value;
  }

  _renderEntry(dayStr, entry, idx) {
    const t = this.t || ((key) => key);
    const key      = `${dayStr}:${entry.ts}:${idx}`;
    const expanded = this._openItems.has(key);
    const stateBadge = entry.state
      ? html`<span class="state-badge">${entry.state}</span>` : "";
    const eventLabel = !entry.state && entry.event
      ? html`<span class="event-label">(${formatSensorTypeLabel(entry.event, t)})</span>` : "";
    const repeatLabel = Number(entry.repeat_count || 0) > 1
      ? html`<span class="event-label">x${entry.repeat_count}</span>`
      : "";

    return html`
      <div class="entry-row">
        <div class="entry-main" role="button" tabindex="0" aria-expanded=${expanded}
          @click=${() => this._toggleItem(key)}
          @keydown=${e => rowKey(e, () => this._toggleItem(key))}>
          <span class="entry-time">${formatTime(entry.ts, this._timeOptions())}</span>
          <span class="icon-circle">◉</span>
          <span class="entry-name">${entry.sensor_name ?? entry.sensor_id}</span>
          ${stateBadge}${eventLabel}${repeatLabel}
          <span class="expand-btn ${expanded ? "open" : ""}">▶</span>
        </div>
        ${expanded ? html`
          <div class="entry-detail">
            <span class="detail-key">${t("history.timeline.details.time")}</span>    <span>${formatDateTime(entry.ts, this._timeOptions())}</span>
            <span class="detail-key">${t("history.timeline.details.id")}</span>      <span><code>${entry.sensor_id}</code></span>
            <span class="detail-key">${t("history.timeline.details.type")}</span>    <span>${formatSensorTypeLabel(entry.sensor_type, t)}</span>
            <span class="detail-key">${t("history.timeline.details.event")}</span>   <span>${formatSensorTypeLabel(entry.event, t)}</span>
            ${entry.state ? html`<span class="detail-key">${t("history.timeline.details.state")}</span><span>${entry.state}</span>` : ""}
            ${entry.mode  ? html`<span class="detail-key">${t("history.timeline.details.mode")}</span><span>${formatModeLabel(entry.mode, t)}</span>` : ""}
            ${Number(entry.repeat_count || 0) > 1 ? html`
              <span class="detail-key">${t("activityCoalescing.history.session")}</span>
              <span>
                ${t("activityCoalescing.history.sessionSummary", {
                  count: entry.repeat_count,
                  seconds: entry.duration_seconds ?? 0,
                })}
              </span>
              <span class="detail-key">${t("activityCoalescing.history.started")}</span>
              <span>${formatDateTime(entry.session_start || entry.first_ts || entry.ts, this._timeOptions())}</span>
              <span class="detail-key">${t("activityCoalescing.history.ended")}</span>
              <span>${formatDateTime(entry.session_end || entry.last_ts || entry.ts, this._timeOptions())}</span>
            ` : ""}
          </div>
        ` : ""}
      </div>
    `;
  }

  render() {
    const t = this.t || ((key) => key);
    const { data, dayKeys } = this._getViewData();
    if (dayKeys.length === 0) {
      return html`<div class="empty">${t("history.sensors.noActivity")}</div>`;
    }

    const openDays = this._openDays ?? (dayKeys.length > 0 ? new Set([dayKeys[0]]) : new Set());

    return html`
      ${dayKeys.map(dayStr => {
        const entries = data[dayStr] ?? [];
        const isOpen  = openDays.has(dayStr);

        return html`
          <div class="day-section">
            <button type="button" class="day-header" aria-expanded=${isOpen} @click=${() => this._toggleDay(dayStr, dayKeys)}>
              <span class="day-label">${formatDateLabel(dayStr + "T00:00:00", t, this._dateOptions())}</span>
              <span class="day-badge">${countLabel(entries.length, "history.common.eventSingular", "history.common.eventPlural", t)}</span>
              <span class="chevron ${isOpen ? "open" : ""}">▶</span>
            </button>
            ${isOpen ? html`
              <div class="entries-list">
                ${entries.map((e, i) => this._renderEntry(dayStr, e, i))}
              </div>
            ` : ""}
          </div>
        `;
      })}
    `;
  }
}

customElements.define("ha-history-sensors", HistorySensors);
