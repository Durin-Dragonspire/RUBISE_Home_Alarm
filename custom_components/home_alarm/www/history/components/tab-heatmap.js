export {};

import {
  getLit, rowKey, formatDate, formatTime, formatAvgDays, formatLocalizedDatePart,
} from "../utils.js?v=13";

const { LitElement, html, css } = getLit();

function cellAlpha(count, maxCount) {
  if (!count) return 0;
  return (0.18 + (count / Math.max(maxCount, 1)) * 0.72).toFixed(2);
}

function buildDayList(days, todayKey) {
  const result = [];
  const [year, month, day] = String(todayKey).split("-").map(Number);
  const now = new Date(Date.UTC(year, month - 1, day, 12));
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(now);
    d.setUTCDate(d.getUTCDate() - i);
    result.push(
      d.getUTCFullYear() + "-" +
      String(d.getUTCMonth() + 1).padStart(2, "0") + "-" +
      String(d.getUTCDate()).padStart(2, "0")
    );
  }
  return result;
}

class HistoryHeatmap extends LitElement {
  static properties = {
    hass:            { attribute: false },
    activity:        { attribute: false },
    stats:           { attribute: false },
    settings:        { attribute: false },
    narrow:          { type: Boolean },
    t:               { attribute: false },
    language:        { type: String },
    clockFormat:     { type: String },
    search:          { type: String },
    _days:           { state: true },
    _selectedSensor: { state: true },
  };

  static styles = css`
    :host { display: block; }

    .heatmap-shell {
      display: flex;
      flex-direction: column;
      gap: 14px;
    }

    .heatmap-top {
      display: flex;
      justify-content: space-between;
      align-items: stretch;
      gap: 12px;
      flex-wrap: wrap;
    }
    .summary-strip {
      display: grid;
      grid-template-columns: repeat(5, minmax(88px, 1fr));
      gap: 8px;
      flex: 1 1 360px;
      min-width: 0;
    }
    .summary-cell {
      border: 1px solid var(--history-section-border, var(--border-soft));
      background: var(--history-section-bg, var(--bg-surface));
      border-radius: 10px;
      padding: 10px 12px;
      min-width: 0;
    }
    .summary-value {
      color: var(--text-primary);
      font-size: 22px;
      font-weight: 800;
      line-height: 1;
    }
    .summary-label {
      color: var(--text-muted);
      font-size: 11px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0;
      margin-top: 5px;
      overflow-wrap: anywhere;
    }

    .range-row {
      display: flex;
      gap: 8px;
      align-items: center;
      flex: 0 0 auto;
      flex-wrap: wrap;
    }
    .range-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      height: 36px;
      padding: 0 16px;
      border-radius: 999px;
      border: 1px solid var(--history-control-border, var(--pill-border));
      background: var(--history-heatmap-range-bg, var(--pill-bg));
      color: var(--history-date-chip-text, var(--text-muted));
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.18s, border-color 0.18s, color 0.18s, box-shadow 0.18s;
      white-space: nowrap;
    }
    .range-btn:hover:not(.active) {
      background: var(--history-control-bg-hover, var(--pill-bg-hover));
      color: var(--pill-text-hover);
      border-color: var(--pill-border-hover);
    }
    .range-btn.active {
      background: var(--history-heatmap-range-active-bg, var(--pill-active-bg));
      border-color: var(--history-control-active-border, var(--pill-active-border));
      color: var(--history-heatmap-range-active-text, var(--pill-active-text));
      box-shadow: 0 0 18px var(--pill-active-glow);
    }
    .range-btn.secondary {
      border-radius: 10px;
      padding: 0 12px;
      color: var(--text-secondary);
      background: var(--history-section-bg, var(--bg-surface));
    }
    .range-btn.secondary.active {
      color: var(--accent-text);
      background: var(--accent-soft);
      border-color: var(--accent-border);
      box-shadow: none;
    }

    .heatmap-layout {
      display: flex;
      gap: 16px;
      align-items: flex-start;
      min-width: 0;
    }
    .heatmap-wrapper {
      flex: 1;
      min-width: 0;
      overflow-x: auto;
      -webkit-overflow-scrolling: touch;
      scrollbar-width: thin;
      scrollbar-color: var(--border-medium) transparent;
      border: 1px solid var(--history-section-border, var(--border-soft));
      border-radius: 14px;
      background: var(--history-panel-bg, var(--bg-surface));
    }
    .heatmap-wrapper::-webkit-scrollbar { height: 6px; }
    .heatmap-wrapper::-webkit-scrollbar-track { background: transparent; }
    .heatmap-wrapper::-webkit-scrollbar-thumb { background: var(--border-medium); border-radius: 6px; }

    .heatmap-grid {
      display: grid;
      min-width: max-content;
    }
    .heatmap-grid.days-7  { grid-template-columns: minmax(172px, 1.6fr) repeat(7, minmax(48px, 1fr)); min-width: 100%; }
    .heatmap-grid.days-14 { grid-template-columns: minmax(172px, 1.6fr) repeat(14, minmax(38px, 1fr)); min-width: 100%; }
    .heatmap-grid.days-30 { grid-template-columns: 172px repeat(30, 34px); }

    .hdr-empty,
    .hdr-day {
      position: sticky;
      top: 0;
      z-index: 3;
      background: var(--history-panel-bg, var(--bg-surface));
      border-bottom: 1px solid var(--history-section-border, var(--border-soft));
    }
    .hdr-empty {
      left: 0;
      z-index: 4;
      padding: 11px 12px;
      color: var(--text-muted);
      font-size: 11px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0;
      border-right: 1px solid var(--history-section-border, var(--border-soft));
    }
    .hdr-day {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2px;
      min-height: 44px;
      color: var(--text-subtle);
      border-left: 1px solid var(--history-heatmap-cell-border, var(--heatmap-row-sep));
    }
    .hdr-day.month-boundary {
      border-left-color: var(--accent-border);
    }
    .hdr-day.today {
      color: var(--accent-text);
      background: var(--accent-soft);
    }
    .day-month {
      font-size: 9px;
      font-weight: 800;
      text-transform: uppercase;
      min-height: 10px;
    }
    .day-number {
      font-size: 14px;
      font-weight: 800;
      line-height: 1;
    }
    .day-weekday {
      font-size: 9px;
      font-weight: 700;
      opacity: 0.74;
      line-height: 1;
    }

    .sensor-label {
      position: sticky;
      left: 0;
      z-index: 2;
      min-width: 0;
      display: flex;
      align-items: center;
      gap: 7px;
      min-height: 38px;
      padding: 0 12px;
      color: var(--text-primary);
      background: var(--history-panel-bg, var(--bg-surface));
      border-right: 1px solid var(--history-section-border, var(--border-soft));
      border-bottom: 1px solid var(--history-heatmap-cell-border, var(--heatmap-row-sep));
      cursor: pointer;
      transition: color 0.15s, background 0.15s;
    }
    .sensor-label:hover,
    .sensor-label.selected {
      color: var(--accent-text);
      background: var(--bg-card);
    }
    .sensor-label.selected {
      box-shadow: inset 3px 0 0 var(--accent);
    }
    .label-text {
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-size: 12.5px;
      font-weight: 700;
    }
    .label-main {
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 3px;
      flex: 1 1 auto;
    }
    .status-badges {
      display: flex;
      flex-wrap: wrap;
      gap: 3px;
      min-width: 0;
    }
    .status-badge {
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      border: 1px solid var(--chip-border, var(--border-soft));
      border-radius: 999px;
      padding: 1px 5px;
      color: var(--text-muted);
      background: var(--chip-bg, rgba(255,255,255,0.04));
      font-size: 8.5px;
      font-weight: 800;
      text-transform: uppercase;
      line-height: 1.35;
    }
    .status-badge.hidden {
      border-color: var(--ctx-alarm-border);
      color: var(--ctx-alarm-text);
      background: var(--ctx-alarm-bg);
    }
    .row-hide {
      flex: 0 0 auto;
      border: none;
      background: transparent;
      color: var(--text-muted);
      font: inherit;
      font-size: 10px;
      font-weight: 800;
      padding: 2px 4px;
      cursor: pointer;
      opacity: 0.7;
    }
    .row-hide:hover {
      color: var(--accent-text);
      opacity: 1;
    }
    .anomaly-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      flex: 0 0 auto;
      background: var(--chip-alarm-c);
      box-shadow: 0 0 10px rgba(var(--chip-alarm-rgb), 0.55);
    }
    .sensor-spacer {
      width: 8px;
      flex: 0 0 auto;
    }

    .heatmap-cell {
      min-height: 38px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-left: 1px solid var(--history-heatmap-cell-border, var(--heatmap-row-sep));
      border-bottom: 1px solid var(--history-heatmap-cell-border, var(--heatmap-row-sep));
      background: rgba(var(--history-heatmap-cell-rgb, var(--chip-sensor-rgb)), var(--cell-alpha, 0));
      color: var(--heatmap-cell-text);
      font-size: 10px;
      font-weight: 800;
      cursor: default;
      transition: outline 0.1s, background 0.15s;
    }
    .heatmap-cell.today {
      box-shadow: inset 0 0 0 1px var(--accent-border);
    }
    .heatmap-cell.month-boundary {
      border-left-color: var(--accent-border);
    }
    .heatmap-cell[data-empty] {
      color: transparent;
      background:
        linear-gradient(135deg, var(--history-heatmap-empty, transparent) 0%, var(--history-heatmap-empty, transparent) 47%, var(--history-heatmap-cell-border, var(--heatmap-row-sep)) 48%, var(--history-heatmap-empty, transparent) 52%, var(--history-heatmap-empty, transparent) 100%);
    }
    .heatmap-cell:not([data-empty]):hover {
      outline: 2px solid var(--accent);
      outline-offset: -2px;
      position: relative;
      z-index: 1;
    }

    .detail-panel {
      flex: 0 0 268px;
      border: 1px solid var(--history-section-border, var(--border-soft));
      border-radius: 14px;
      background: var(--history-panel-bg, var(--bg-surface));
      padding: 16px;
      font-size: 13px;
    }
    .detail-title {
      font-size: 14px;
      font-weight: 700;
      color: var(--text-primary);
      margin-bottom: 12px;
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }
    .detail-grid {
      display: grid;
      grid-template-columns: auto 1fr;
      gap: 6px 12px;
      margin-bottom: 14px;
    }
    .detail-key {
      font-size: 12px;
      font-weight: 700;
      color: var(--text-muted);
      white-space: nowrap;
    }
    .detail-val {
      font-size: 12px;
      color: var(--text-primary);
      min-width: 0;
      overflow-wrap: anywhere;
    }
    .anomaly-badge {
      font-size: 10px;
      padding: 2px 8px;
      border-radius: 20px;
      background: var(--ctx-alarm-bg);
      color: var(--ctx-alarm-text);
      border: 1px solid var(--ctx-alarm-border);
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0;
    }
    .state-breakdown {
      border-top: 1px solid var(--history-section-border, var(--border-soft));
      padding-top: 10px;
    }
    .sb-title {
      font-size: 11px;
      font-weight: 800;
      color: var(--text-muted);
      text-transform: uppercase;
      letter-spacing: 0;
      margin-bottom: 6px;
    }
    .sb-row {
      display: flex;
      justify-content: space-between;
      gap: 12px;
      font-size: 12px;
      padding: 4px 0;
      border-bottom: 1px solid var(--history-heatmap-cell-border, var(--heatmap-row-sep));
    }
    .sb-row:last-child { border-bottom: none; }
    .sb-label { color: var(--text-secondary); overflow-wrap: anywhere; }
    .sb-count { font-weight: 700; color: var(--text-primary); }

    .empty {
      padding: 60px 0;
      text-align: center;
      color: var(--text-muted);
      font-size: 14px;
    }
    .empty-hint {
      margin-top: 8px;
      font-size: 12px;
      color: var(--text-subtle);
    }

    :host-context([data-history-theme="barebones"]) .range-btn,
    :host-context([data-history-theme="barebones"]) .sensor-label,
    :host-context([data-history-theme="barebones"]) .heatmap-cell {
      transition: none !important;
    }
    :host-context([data-history-theme="barebones"]) .range-btn.active,
    :host-context([data-history-theme="barebones"]) .heatmap-cell.today,
    :host-context([data-history-theme="barebones"]) .anomaly-dot {
      box-shadow: none !important;
    }

    @media (max-width: 900px) {
      .heatmap-top {
        gap: 10px;
      }
      .summary-strip {
        grid-template-columns: repeat(3, minmax(0, 1fr));
        flex-basis: 100%;
      }
      .summary-cell {
        padding: 9px 10px;
      }
      .summary-value {
        font-size: 20px;
      }
      .range-row {
        overflow-x: auto;
        -webkit-overflow-scrolling: touch;
        scrollbar-width: none;
        width: 100%;
        padding-bottom: 2px;
      }
      .range-row::-webkit-scrollbar { display: none; }
      .range-btn {
        height: 32px;
        padding: 0 14px;
        flex: 0 0 auto;
        font-size: 12px;
      }
      .heatmap-layout {
        display: block;
      }
      .heatmap-wrapper {
        width: 100%;
        max-width: 100%;
        border-radius: 12px;
      }
      .heatmap-grid.days-7  { grid-template-columns: 128px repeat(7,  32px); }
      .heatmap-grid.days-14 { grid-template-columns: 128px repeat(14, 28px); }
      .heatmap-grid.days-30 { grid-template-columns: 128px repeat(30, 24px); }
      .hdr-empty {
        padding: 9px 10px;
      }
      .hdr-day {
        min-height: 40px;
      }
      .day-number {
        font-size: 12px;
      }
      .sensor-label {
        min-height: 32px;
        padding: 0 9px;
      }
      .label-text {
        font-size: 11.5px;
      }
      .status-badges,
      .row-hide {
        display: none;
      }
      .heatmap-cell {
        min-height: 32px;
        font-size: 9px;
      }
      .detail-panel {
        display: none;
      }
    }

    @media (max-width: 430px) {
      .heatmap-shell {
        gap: 12px;
      }
      .summary-strip {
        grid-template-columns: repeat(2, minmax(78px, 1fr));
      }
      .summary-label {
        font-size: 10px;
      }
      .heatmap-wrapper {
        margin: 0 -10px;
        width: calc(100% + 20px);
        border-left: none;
        border-right: none;
        border-radius: 0;
        scrollbar-width: none;
      }
      .heatmap-wrapper::-webkit-scrollbar { display: none; }
      .heatmap-grid.days-7  { grid-template-columns: 110px repeat(7,  28px); }
      .heatmap-grid.days-14 { grid-template-columns: 110px repeat(14, 24px); }
      .heatmap-grid.days-30 { grid-template-columns: 110px repeat(30, 21px); }
      .hdr-empty {
        font-size: 10px;
        padding: 8px 8px;
      }
      .hdr-day {
        min-height: 38px;
      }
      .day-month,
      .day-weekday {
        font-size: 8px;
      }
      .day-number {
        font-size: 11px;
      }
      .sensor-label {
        min-height: 30px;
        padding: 0 8px;
      }
      .label-text {
        font-size: 11px;
      }
      .heatmap-cell {
        min-height: 30px;
        font-size: 8.5px;
      }
    }
  `;

  constructor() {
    super();
    this._days = 14;
    this._selectedSensor = null;
  }

  _dayList() {
    return buildDayList(
      this._days,
      formatDate(new Date(), this._dateOptions()),
    );
  }

  _dateOptions() {
    return {
      language: this.language,
      clockFormat: this.clockFormat,
      timeZone: this.hass?.config?.time_zone,
    };
  }

  _flattenActivity() {
    const rows = [];
    const stats = this.stats ?? {};
    for (const entries of Object.values(this.activity ?? {})) {
      if (!Array.isArray(entries)) continue;
      for (const entry of entries) {
        const sensorId = entry?.sensor_id;
        const ts = entry?.ts;
        if (!sensorId || !ts) continue;
        if (stats[String(sensorId)]?.heatmap_excluded === true) continue;
        const day = formatDate(ts, this._dateOptions());
        if (!day) continue;
        rows.push({ ...entry, sensor_id: String(sensorId), _day: day });
      }
    }
    return rows;
  }

  _displaySettings() {
    const settings = this.settings || {};
    const display = settings.heatmap_display || {};
    return {
      show_all_analytics: !!display.show_all_analytics || settings.hide_sensors_without_activity_in_range === false,
      show_hidden: !!display.show_hidden,
      hidden_sensor_ids: Array.isArray(display.hidden_sensor_ids) ? display.hidden_sensor_ids.map(String) : [],
    };
  }

  _hiddenIds() {
    const hidden = new Set(this._displaySettings().hidden_sensor_ids);
    for (const [sensorId, entry] of Object.entries(this.stats || {})) {
      if (entry?.hidden_from_display === true) hidden.add(String(sensorId));
    }
    return hidden;
  }

  _buildCounts(dayList, entries) {
    const counts = {};
    const daySet = new Set(dayList);

    for (const entry of entries) {
      const day = entry._day;
      if (!daySet.has(day)) continue;
      const sid = entry.sensor_id;
      if (!counts[sid]) counts[sid] = {};
      if (!counts[sid][day]) counts[sid][day] = { count: 0, states: {} };
      counts[sid][day].count++;
      const st = entry.state ?? entry.event ?? "other";
      counts[sid][day].states[st] = (counts[sid][day].states[st] ?? 0) + 1;
    }
    return counts;
  }

  _sensorName(sensorId, entries = null) {
    const stats = this.stats ?? {};
    if (stats[sensorId]?.sensor_name) return stats[sensorId].sensor_name;

    for (const entry of entries ?? this._flattenActivity()) {
      if (entry.sensor_id === sensorId && entry.sensor_name) return entry.sensor_name;
    }
    return sensorId;
  }

  _baseStatus(sensorId, hasActivityInRange) {
    const stats = this.stats ?? {};
    const entry = stats[sensorId];
    if (!entry) return "history_only";
    const lifecycle = String(entry.lifecycle_status || "").trim();
    if (lifecycle === "removed") return "removed";
    if (hasActivityInRange && lifecycle) return lifecycle;
    if (hasActivityInRange) return "current";
    if (lifecycle === "current") return "inactive";
    return lifecycle || "analytics_only";
  }

  _sensorRows(counts, entries) {
    const stats = this.stats ?? {};
    const display = this._displaySettings();
    const hiddenIds = this._hiddenIds();
    const ids = new Set(Object.keys(counts));
    if (display.show_all_analytics) {
      for (const [id, entry] of Object.entries(stats)) {
        if (entry?.heatmap_excluded === true) continue;
        ids.add(id);
      }
    }
    const query = String(this.search || "").trim().toLocaleLowerCase(this.language || undefined);
    const rows = [...ids].map((id) => {
      const eventCount = Object.values(counts[id] ?? {})
        .reduce((sum, cell) => sum + (cell?.count ?? 0), 0);
      const hidden = hiddenIds.has(String(id));
      return {
        id,
        hidden,
        eventCount,
        hasActivityInRange: eventCount > 0,
        status: hidden ? "hidden" : this._baseStatus(id, eventCount > 0),
        baseStatus: this._baseStatus(id, eventCount > 0),
      };
    }).filter(row => display.show_hidden || !row.hidden)
      .filter(row => !query || this._sensorName(row.id, entries).toLocaleLowerCase(this.language || undefined).includes(query));

    return rows.sort((a, b) => {
      const aAnom = !!stats[a.id]?.last_alert_ts;
      const bAnom = !!stats[b.id]?.last_alert_ts;
      if (aAnom !== bAnom) return aAnom ? -1 : 1;
      if (a.hasActivityInRange !== b.hasActivityInRange) return a.hasActivityInRange ? -1 : 1;
      return this._sensorName(a.id, entries).localeCompare(this._sensorName(b.id, entries));
    });
  }

  _rangeData(sensorId, entries, dayList) {
    const daySet = new Set(dayList);
    return entries.filter(entry => entry.sensor_id === sensorId && daySet.has(entry._day));
  }

  _globalMaxCount(counts) {
    let max = 0;
    for (const dayCounts of Object.values(counts)) {
      for (const cell of Object.values(dayCounts)) {
        max = Math.max(max, cell?.count ?? 0);
      }
    }
    return max;
  }

  _summary(rows, counts) {
    let totalEvents = 0;
    let activeInRange = 0;
    for (const row of rows) {
      totalEvents += row.eventCount;
      if (row.eventCount > 0) activeInRange++;
    }
    const stats = this.stats || {};
    const hiddenIds = this._hiddenIds();
    const trackedAnalytics = Object.values(stats).filter(entry => entry?.heatmap_excluded !== true).length;
    const anomalies = rows.filter(row => !!stats[row.id]?.last_alert_ts).length;
    return { activeInRange, totalEvents, trackedAnalytics, hiddenRows: hiddenIds.size, anomalies };
  }

  _statusLabel(status) {
    const t = this.t || ((key) => key);
    const key = `history.heatmap.status.${status}`;
    const label = t(key);
    if (label && label !== key) return label;
    return String(status || "").replace(/_/g, " ").replace(/\b\w/g, ch => ch.toUpperCase());
  }

  async _setShowAllAnalytics(showAll) {
    if (!this.hass) return;
    const display = { ...this._displaySettings(), show_all_analytics: !!showAll };
    const response = await this.hass.callApi("POST", "home_alarm/history/heatmap/display_options", { display });
    this.settings = response?.settings || { ...(this.settings || {}), heatmap_display: response?.display || display };
    this._selectedSensor = null;
    this.dispatchEvent(new CustomEvent("heatmap-display-updated", {
      bubbles: true,
      composed: true,
      detail: { display: response?.display || display },
    }));
  }

  async _hideSensor(sensorId, ev) {
    ev?.stopPropagation?.();
    if (!this.hass || !sensorId) return;
    const response = await this.hass.callApi("POST", "home_alarm/history/heatmap/hide_sensor", { sensor_id: sensorId });
    this.settings = response?.settings || { ...(this.settings || {}), heatmap_display: response?.display || this._displaySettings() };
    if (this._selectedSensor === sensorId) this._selectedSensor = null;
    this.dispatchEvent(new CustomEvent("heatmap-display-updated", {
      bubbles: true,
      composed: true,
      detail: { display: response?.display },
    }));
  }

  _dayMeta(day, index, dayList) {
    const date = new Date(day + "T00:00:00");
    const today = formatDate(new Date(), this._dateOptions());
    const previous = index > 0 ? new Date(dayList[index - 1] + "T00:00:00") : null;
    const monthBoundary = index === 0 || !previous || previous.getMonth() !== date.getMonth();
    return {
      month: monthBoundary ? formatLocalizedDatePart(date, this.language, { month: "short" }) : "",
      day: String(date.getDate()),
      weekday: formatLocalizedDatePart(date, this.language, { weekday: "short" }).slice(0, 2),
      today: day === today,
      monthBoundary,
    };
  }

  _selectSensor(sensorId, entries = null) {
    const dayList = this._dayList();
    const flatEntries = entries ?? this._flattenActivity();
    if (this.narrow) {
      this.dispatchEvent(new CustomEvent("show-heatmap-detail", {
        bubbles: true, composed: true,
        detail: {
          sensorId,
          sensorName: this._sensorName(sensorId, flatEntries),
          stats: this.stats?.[sensorId] ?? null,
          rangeData: this._rangeData(sensorId, flatEntries, dayList),
        },
      }));
    } else {
      this._selectedSensor = sensorId === this._selectedSensor ? null : sensorId;
    }
  }

  _renderDetailContent(sensorId, rangeData, dayList, entries) {
    const t = this.t || ((key) => key);
    const stats = this.stats?.[sensorId] ?? null;
    const name = this._sensorName(sensorId, entries);
    const hasAnomaly = !!stats?.last_alert_ts;
    const hidden = this._hiddenIds().has(sensorId);
    const status = hidden ? "hidden" : this._baseStatus(sensorId, rangeData.length > 0);

    const activeDays = new Set(rangeData.map(e => e._day ?? formatDate(e.ts, this._dateOptions()))).size;
    const totalEvents = rangeData.length;
    const stateCounts = {};
    for (const e of rangeData) {
      const st = e.state ?? e.event ?? "other";
      stateCounts[st] = (stateCounts[st] ?? 0) + 1;
    }
    const stateEntries = Object.entries(stateCounts).sort((a, b) => b[1] - a[1]);

    return html`
      <div class="detail-title">
        <span>${name}</span>
        <span class="anomaly-badge">${this._statusLabel(status)}</span>
        ${hasAnomaly ? html`<span class="anomaly-badge">${t("history.heatmap.anomaly")}</span>` : ""}
      </div>
      <div class="detail-grid">
        ${stats?.last_seen ? html`
          <span class="detail-key">${t("history.heatmap.lastSeen")}</span>
          <span class="detail-val">${formatDate(stats.last_seen, this._dateOptions())} ${formatTime(stats.last_seen, {
            language: this.language,
            clockFormat: this.clockFormat,
            timeZone: this.hass?.config?.time_zone,
          })}</span>
        ` : ""}
        ${stats?.avg_days != null ? html`
          <span class="detail-key">${t("history.heatmap.avgInterval")}</span>
          <span class="detail-val">${formatAvgDays(stats.avg_days, t)}</span>
        ` : ""}
        ${stats?.sample_count != null ? html`
          <span class="detail-key">${t("history.heatmap.samples")}</span>
          <span class="detail-val">${stats.sample_count}</span>
        ` : ""}
        ${stats?.pattern ? html`
          <span class="detail-key">${t("history.heatmap.pattern")}</span>
          <span class="detail-val">${stats.pattern}${stats.pattern_confidence != null ? ` (${Math.round(stats.pattern_confidence * 100)}%)` : ""}</span>
        ` : ""}
        <span class="detail-key">${t("history.heatmap.activeDays")}</span>
        <span class="detail-val">${activeDays} / ${dayList.length}</span>
        <span class="detail-key">${t("history.heatmap.totalEvents")}</span>
        <span class="detail-val">${totalEvents}</span>
      </div>
      ${stateEntries.length > 0 ? html`
        <div class="state-breakdown">
          <div class="sb-title">${t("history.heatmap.stateBreakdown")}</div>
          ${stateEntries.map(([st, cnt]) => html`
            <div class="sb-row">
              <span class="sb-label">${st}</span>
              <span class="sb-count">${cnt}</span>
            </div>
          `)}
        </div>
      ` : ""}
    `;
  }

  render() {
    const t = this.t || ((key) => key);
    const stats = this.stats ?? {};
    const dayList = this._dayList();
    const entries = this._flattenActivity();
    const counts = this._buildCounts(dayList, entries);
    const sensorRows = this._sensorRows(counts, entries);
    const maxCount = this._globalMaxCount(counts);
    const summary = this._summary(sensorRows, counts);
    const display = this._displaySettings();

    if (sensorRows.length === 0) {
      return html`
        <div class="heatmap-shell">
          <div class="range-row">
            ${[7, 14, 30].map(d => html`
              <button
                class="range-btn ${this._days === d ? "active" : ""}"
                @click=${() => { this._days = d; this._selectedSensor = null; }}
              >${t("history.heatmap.days", { count: d })}</button>
            `)}
            <button
              class="range-btn secondary ${display.show_all_analytics ? "active" : ""}"
              @click=${() => this._setShowAllAnalytics(!display.show_all_analytics)}
            >${t("history.heatmap.showAllAnalytics")}</button>
          </div>
          <div class="empty">
            ${t("history.heatmap.noData")}
            <div class="empty-hint">${t("history.heatmap.noActivityInRange", { days: this._days })}</div>
          </div>
        </div>
      `;
    }

    const rangeData = this._selectedSensor
      ? this._rangeData(this._selectedSensor, entries, dayList)
      : [];

    return html`
      <div class="heatmap-shell">
        <div class="heatmap-top">
          <div class="summary-strip">
            <div class="summary-cell">
              <div class="summary-value">${summary.activeInRange}</div>
              <div class="summary-label">${t("history.heatmap.activeInRange")}</div>
            </div>
            <div class="summary-cell">
              <div class="summary-value">${summary.totalEvents}</div>
              <div class="summary-label">${t("history.heatmap.events")}</div>
            </div>
            <div class="summary-cell">
              <div class="summary-value">${summary.trackedAnalytics}</div>
              <div class="summary-label">${t("history.heatmap.trackedAnalytics")}</div>
            </div>
            <div class="summary-cell">
              <div class="summary-value">${summary.anomalies}</div>
              <div class="summary-label">${t("history.heatmap.anomalies")}</div>
            </div>
            <div class="summary-cell">
              <div class="summary-value">${summary.hiddenRows}</div>
              <div class="summary-label">${t("history.heatmap.hiddenRows")}</div>
            </div>
          </div>
          <div class="range-row">
            ${[7, 14, 30].map(d => html`
              <button
                class="range-btn ${this._days === d ? "active" : ""}"
                @click=${() => { this._days = d; this._selectedSensor = null; }}
              >${t("history.heatmap.days", { count: d })}</button>
            `)}
            <button
              class="range-btn secondary ${display.show_all_analytics ? "active" : ""}"
              title=${t("history.heatmap.showAllAnalyticsHelp")}
              @click=${() => this._setShowAllAnalytics(!display.show_all_analytics)}
            >${t("history.heatmap.showAllAnalytics")}</button>
          </div>
        </div>

        <div class="heatmap-layout">
          <div class="heatmap-wrapper">
            <div class="heatmap-grid days-${this._days}">
              <div class="hdr-empty">${t("history.heatmap.sensor")}</div>
              ${dayList.map((day, index) => {
                const meta = this._dayMeta(day, index, dayList);
                return html`
                  <div class="hdr-day ${meta.today ? "today" : ""} ${meta.monthBoundary ? "month-boundary" : ""}" title=${day}>
                    <span class="day-month">${meta.month}</span>
                    <span class="day-number">${meta.day}</span>
                    <span class="day-weekday">${meta.weekday}</span>
                  </div>
                `;
              })}

              ${sensorRows.map(row => {
                const sensorId = row.id;
                const name = this._sensorName(sensorId, entries);
                const hasAnomaly = !!stats[sensorId]?.last_alert_ts;
                const isSelected = this._selectedSensor === sensorId;

                return html`
                  <div
                    class="sensor-label ${isSelected ? "selected" : ""}"
                    role="button" tabindex="0" aria-pressed=${isSelected}
                    @click=${() => this._selectSensor(sensorId, entries)}
                    @keydown=${e => rowKey(e, () => this._selectSensor(sensorId, entries))}
                    title=${name}
                  >
                    ${hasAnomaly ? html`<span class="anomaly-dot"></span>` : html`<span class="sensor-spacer"></span>`}
                    <span class="label-main">
                      <span class="label-text">${name}</span>
                      <span class="status-badges">
                        <span class="status-badge ${row.status === "hidden" ? "hidden" : ""}">${this._statusLabel(row.status)}</span>
                        ${row.hidden && row.baseStatus !== "hidden" ? html`
                          <span class="status-badge">${this._statusLabel(row.baseStatus)}</span>
                        ` : ""}
                      </span>
                    </span>
                    ${!row.hidden ? html`
                      <button
                        class="row-hide"
                        title=${t("history.heatmap.hideFromHeatmap")}
                        aria-label=${t("history.heatmap.hideFromHeatmap")}
                        @click=${(ev) => this._hideSensor(sensorId, ev)}
                      >${t("history.heatmap.hide")}</button>
                    ` : ""}
                  </div>
                  ${dayList.map((day, index) => {
                    const cell = counts[sensorId]?.[day];
                    const count = cell?.count ?? 0;
                    const states = cell?.states ?? {};
                    const ttParts = Object.entries(states).map(([state, n]) => `${state}: ${n}`).join(", ");
                    const title = count
                      ? `${day}: ${t(count === 1 ? "history.heatmap.eventSingular" : "history.heatmap.eventPlural", { count })}${ttParts ? ` (${ttParts})` : ""}`
                      : `${day}: ${t("history.heatmap.noEvents")}`;
                    const alpha = cellAlpha(count, maxCount);
                    const meta = this._dayMeta(day, index, dayList);
                    return html`
                      <div
                        class="heatmap-cell ${meta.today ? "today" : ""} ${meta.monthBoundary ? "month-boundary" : ""}"
                        style=${count > 0 ? `--cell-alpha:${alpha}` : ""}
                        ?data-empty=${count === 0}
                        title=${title}
                      >${count > 99 ? "99+" : count > 0 ? count : ""}</div>
                    `;
                  })}
                `;
              })}
            </div>
          </div>

          ${!this.narrow && this._selectedSensor ? html`
            <div class="detail-panel">
              ${this._renderDetailContent(this._selectedSensor, rangeData, dayList, entries)}
            </div>
          ` : ""}
        </div>
      </div>
    `;
  }
}

if (!customElements.get("ha-history-heatmap")) {
  customElements.define("ha-history-heatmap", HistoryHeatmap);
}
