export {};

import { getLit, rowKey, formatDate, formatLocalizedDatePart } from "../utils.js?v=13";

const { LitElement, html, css } = getLit();

// ─────────────────────────────────────────────────────────────────────────────
// Calendar dialog — month grid for jumping to any active day in the timeline.
// Desktop: centered modal. Mobile/narrow: bottom sheet.
// ─────────────────────────────────────────────────────────────────────────────

const WEEKDAY_KEYS = ["su", "mo", "tu", "we", "th", "fr", "sa"];

class HistoryCalendarDialog extends LitElement {
  static properties = {
    open:       { type: Boolean },
    activeDays: { attribute: false },   // Set<"YYYY-MM-DD">
    narrow:     { type: Boolean },
    t:          { attribute: false },
    language:   { type: String },
    timeZone:   { type: String },
    _year:      { state: true },
    _month:     { state: true },
    _dir:       { state: true },        // "left" | "right" | null
    _navKey:    { state: true },        // increments to force animation replay
  };

  static styles = css`
    :host { display: block; }

    /* ── Dialog shell ── */
    .dialog {
      background: var(--history-panel-bg, var(--bg-surface));
      color: var(--history-text, var(--text-primary));
      border-radius: 20px;
      width: 364px;
      max-width: 98vw;
      overflow: hidden;
      box-shadow:
        var(--history-card-shadow, 0 24px 64px rgba(0,0,0,0.48)),
        0 0 0 1px var(--history-section-border, var(--border-soft)),
        inset 0 1px 0 rgba(255,255,255,0.04);
      animation: dialog-in 0.24s cubic-bezier(0.34,1.20,0.64,1) both;
    }
    :host([narrow]) .dialog {
      width: 100vw;
      max-width: 100vw;
      border-radius: 24px 24px 0 0;
    }
    @keyframes dialog-in {
      from { opacity: 0; transform: scale(0.90) translateY(12px); }
      to   { opacity: 1; transform: none; }
    }

    /* ── Header ── */
    .cal-header {
      position: relative;
      padding: 20px 18px 14px;
      overflow: hidden;
      border-bottom: 1px solid var(--history-section-border, var(--border-soft));
    }
    /* Gradient wash */
    .cal-header::before {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg,
        rgba(var(--history-heatmap-cell-rgb, var(--chip-sensor-rgb)), 0.12) 0%,
        rgba(var(--chip-arm-rgb, 16,185,129), 0.06) 60%,
        transparent 100%);
      pointer-events: none;
    }
    /* Top-edge streak */
    .cal-header::after {
      content: '';
      position: absolute;
      top: 0; left: 10%; right: 10%;
      height: 1px;
      background: linear-gradient(90deg,
        transparent,
        rgba(var(--history-heatmap-cell-rgb, var(--chip-sensor-rgb)), 0.32),
        transparent);
      pointer-events: none;
    }

    .header-row {
      position: relative;
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 12px;
    }
    .nav-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 34px; height: 34px;
      border-radius: 10px;
      border: 1px solid var(--border-medium);
      background: var(--btn-bg);
      color: var(--text-secondary);
      font-size: 11px;
      cursor: pointer;
      flex: 0 0 auto;
      transition:
        background var(--transition-fast),
        border-color var(--transition-fast),
        color var(--transition-fast),
        transform var(--transition-fast),
        box-shadow var(--transition-fast);
    }
    .nav-btn:hover {
      background: var(--history-control-bg-hover, rgba(var(--history-heatmap-cell-rgb, var(--chip-sensor-rgb)), 0.12));
      border-color: var(--history-control-active-border, rgba(var(--history-heatmap-cell-rgb, var(--chip-sensor-rgb)), 0.34));
      color: var(--history-event-sensor-text, var(--chip-sensor-c));
      box-shadow: 0 0 10px rgba(var(--history-heatmap-cell-rgb, var(--chip-sensor-rgb)), 0.18);
      transform: scale(1.08);
    }
    .nav-btn:active { transform: scale(0.94); }

    .month-label-wrap {
      flex: 1;
      text-align: center;
    }
    .month-name {
      display: block;
      font-size: 19px;
      font-weight: 700;
      color: var(--text-primary);
      letter-spacing: -0.02em;
      line-height: 1.15;
    }
    .year-name {
      font-size: 12px;
      color: var(--text-muted);
      font-weight: 500;
      letter-spacing: 0.04em;
    }

    .close-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 30px; height: 30px;
      border-radius: 50%;
      border: 1px solid var(--border-soft);
      background: transparent;
      color: var(--text-muted);
      font-size: 13px;
      cursor: pointer;
      flex: 0 0 auto;
      transition: background var(--transition-fast), color var(--transition-fast), border-color var(--transition-fast);
    }
    .close-btn:hover {
      background: var(--btn-bg-hover);
      color: var(--text-primary);
      border-color: var(--border-medium);
    }

    /* ── Activity stat row ── */
    .stat-row {
      position: relative;
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 12px;
      color: var(--text-muted);
      min-height: 22px;
    }
    .stat-dot {
      width: 7px; height: 7px;
      border-radius: 50%;
      background: var(--history-event-sensor, var(--chip-sensor-c));
      box-shadow: 0 0 7px rgba(var(--history-heatmap-cell-rgb, var(--chip-sensor-rgb)), 0.55);
      flex: 0 0 auto;
    }
    .stat-count {
      font-weight: 700;
      color: var(--history-event-sensor-text, var(--chip-sensor-c));
    }
    .jump-btn {
      margin-left: auto;
      font-size: 11px;
      padding: 3px 11px;
      border-radius: 20px;
      border: 1px solid var(--history-control-active-border, rgba(var(--history-heatmap-cell-rgb, var(--chip-sensor-rgb)), 0.28));
      background: var(--history-control-bg, rgba(var(--history-heatmap-cell-rgb, var(--chip-sensor-rgb)), 0.10));
      color: var(--history-event-sensor-text, var(--chip-sensor-c));
      cursor: pointer;
      font-weight: 600;
      letter-spacing: 0.01em;
      transition: background var(--transition-fast), border-color var(--transition-fast), box-shadow var(--transition-fast);
      white-space: nowrap;
    }
    .jump-btn:hover {
      background: var(--history-control-bg-hover, rgba(var(--history-heatmap-cell-rgb, var(--chip-sensor-rgb)), 0.20));
      border-color: var(--history-control-active-border, rgba(var(--history-heatmap-cell-rgb, var(--chip-sensor-rgb)), 0.50));
      box-shadow: 0 0 10px rgba(var(--history-heatmap-cell-rgb, var(--chip-sensor-rgb)), 0.18);
    }

    /* ── Weekday labels ── */
    .weekdays {
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      padding: 10px 14px 2px;
    }
    .wd {
      text-align: center;
      font-size: 10.5px;
      font-weight: 700;
      letter-spacing: 0.07em;
      text-transform: uppercase;
      color: var(--text-subtle);
      padding: 4px 0;
    }
    .wd.weekend { color: var(--history-event-sensor-text, var(--chip-sensor-c)); opacity: 0.55; }

    /* ── Month grid + slide animation ── */
    .grid-wrap { overflow: hidden; }
    .day-grid {
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      gap: 4px;
      padding: 4px 14px 18px;
    }
    .day-grid.slide-left  { animation: slide-left  0.22s cubic-bezier(0.4,0,0.2,1) both; }
    .day-grid.slide-right { animation: slide-right 0.22s cubic-bezier(0.4,0,0.2,1) both; }
    @keyframes slide-left  {
      from { opacity: 0; transform: translateX(22px); }
      to   { opacity: 1; transform: none; }
    }
    @keyframes slide-right {
      from { opacity: 0; transform: translateX(-22px); }
      to   { opacity: 1; transform: none; }
    }

    /* ── Day cells ── */
    .day-cell {
      aspect-ratio: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      border-radius: 11px;
      font-size: 13px;
      font-weight: 500;
      cursor: default;
      color: var(--text-subtle);
      position: relative;
      border: 1px solid transparent;
      transition:
        background var(--transition-fast),
        color var(--transition-fast),
        border-color var(--transition-fast),
        transform 0.15s cubic-bezier(0.34,1.3,0.64,1),
        box-shadow var(--transition-fast);
      user-select: none;
    }

    /* Active day */
    .day-cell.active {
      background: linear-gradient(
        145deg,
        rgba(var(--history-heatmap-cell-rgb, var(--chip-sensor-rgb)), 0.20) 0%,
        rgba(var(--history-heatmap-cell-rgb, var(--chip-sensor-rgb)), 0.08) 100%
      );
      border-color: rgba(var(--history-heatmap-cell-rgb, var(--chip-sensor-rgb)), 0.34);
      color: var(--history-event-sensor-text, var(--chip-sensor-c));
      cursor: pointer;
      font-weight: 700;
      box-shadow: 0 2px 10px rgba(var(--history-heatmap-cell-rgb, var(--chip-sensor-rgb)), 0.14);
    }
    .day-cell.active:hover {
      background: linear-gradient(
        145deg,
        rgba(var(--history-heatmap-cell-rgb, var(--chip-sensor-rgb)), 0.34) 0%,
        rgba(var(--history-heatmap-cell-rgb, var(--chip-sensor-rgb)), 0.16) 100%
      );
      border-color: rgba(var(--history-heatmap-cell-rgb, var(--chip-sensor-rgb)), 0.58);
      box-shadow:
        0 0 16px rgba(var(--history-heatmap-cell-rgb, var(--chip-sensor-rgb)), 0.30),
        0 4px 14px rgba(var(--history-heatmap-cell-rgb, var(--chip-sensor-rgb)), 0.18);
      transform: scale(1.12);
    }
    .day-cell.active:active { transform: scale(0.96); transition-duration: 60ms; }

    /* Activity dot */
    .day-cell.active::after {
      content: '';
      position: absolute;
      bottom: 5px;
      left: 50%;
      transform: translateX(-50%);
      width: 4px; height: 4px;
      border-radius: 50%;
      background: var(--history-event-sensor, var(--chip-sensor-c));
      box-shadow: 0 0 5px rgba(var(--history-heatmap-cell-rgb, var(--chip-sensor-rgb)), 0.70);
    }

    /* Today — inactive */
    .day-cell.today:not(.active) {
      color: var(--accent-text);
      background: var(--accent-soft);
      border-color: var(--accent-border);
      font-weight: 600;
    }
    /* Today — also active */
    .day-cell.today.active {
      border-color: rgba(var(--history-heatmap-cell-rgb, var(--chip-sensor-rgb)), 0.60);
      box-shadow:
        0 0 0 2px rgba(var(--history-heatmap-cell-rgb, var(--chip-sensor-rgb)), 0.22),
        0 2px 12px rgba(var(--history-heatmap-cell-rgb, var(--chip-sensor-rgb)), 0.22);
    }

    .day-cell.empty { opacity: 0; pointer-events: none; }

    :host-context([data-history-theme="barebones"]) .dialog,
    :host-context([data-history-theme="barebones"]) .nav-btn,
    :host-context([data-history-theme="barebones"]) .jump-btn,
    :host-context([data-history-theme="barebones"]) .day-cell,
    :host-context([data-history-theme="barebones"]) .day-grid {
      animation: none !important;
      transition: none !important;
      box-shadow: none !important;
    }
    :host-context([data-history-theme="barebones"]) .cal-header::before,
    :host-context([data-history-theme="barebones"]) .cal-header::after {
      display: none;
    }
  `;

  constructor() {
    super();
    const [year, month] = formatDate(new Date(), { timeZone: this.timeZone }).split("-").map(Number);
    this._year   = year;
    this._month  = month - 1;
    this._dir    = null;
    this._navKey = 0;
  }

  updated(changedProps) {
    if (changedProps.has("open") && this.open && this.activeDays?.size > 0) {
      const latest = [...this.activeDays].sort().reverse()[0];
      if (latest) {
        const d     = new Date(latest + "T00:00:00");
        this._year  = d.getFullYear();
        this._month = d.getMonth();
      }
    } else if (changedProps.has("timeZone") && !this.activeDays?.size) {
      const [year, month] = formatDate(new Date(), {
        timeZone: this.timeZone,
      }).split("-").map(Number);
      this._year = year;
      this._month = month - 1;
    }
  }

  _prevMonth() {
    this._dir    = "right";
    this._navKey = (this._navKey + 1) % 1000;
    if (this._month === 0) { this._year--; this._month = 11; }
    else { this._month--; }
    // Reset _dir after animation so the same direction re-triggers next time
    setTimeout(() => { this._dir = null; }, 280);
  }

  _nextMonth() {
    this._dir    = "left";
    this._navKey = (this._navKey + 1) % 1000;
    if (this._month === 11) { this._year++; this._month = 0; }
    else { this._month++; }
    setTimeout(() => { this._dir = null; }, 280);
  }

  _jumpToLatest() {
    const active = this.activeDays ?? new Set();
    if (!active.size) return;
    const latest = [...active].sort().reverse()[0];
    const d      = new Date(latest + "T00:00:00");
    this._dir    = null;
    this._navKey = (this._navKey + 1) % 1000;
    this._year   = d.getFullYear();
    this._month  = d.getMonth();
  }

  _selectDay(dateStr) {
    this.dispatchEvent(new CustomEvent("day-selected", {
      bubbles: true, composed: true,
      detail: { date: dateStr },
    }));
  }

  _close() {
    this.dispatchEvent(new CustomEvent("close-calendar", { bubbles: true, composed: true }));
  }

  _activeInMonth() {
    const active = this.activeDays ?? new Set();
    const prefix = `${this._year}-${String(this._month + 1).padStart(2, "0")}`;
    return [...active].filter(d => d.startsWith(prefix)).length;
  }

  render() {
    if (!this.open) return html``;
    const t = this.t || ((key) => key);

    const today   = formatDate(new Date(), { timeZone: this.timeZone });
    const active  = this.activeDays ?? new Set();
    const inMonth = this._activeInMonth();

    const firstDay = new Date(this._year, this._month, 1).getDay();
    const daysInMo = new Date(this._year, this._month + 1, 0).getDate();

    const cells = [];
    for (let i = 0; i < firstDay; i++) cells.push(null);
    for (let d = 1; d <= daysInMo; d++) {
      const m   = String(this._month + 1).padStart(2, "0");
      const day = String(d).padStart(2, "0");
      cells.push(`${this._year}-${m}-${day}`);
    }

    const slideClass = this._dir ? `slide-${this._dir}` : "";

    return html`
      <div class="dialog">

        <!-- Header -->
        <div class="cal-header">
          <div class="header-row">
            <button class="nav-btn" @click=${this._prevMonth} title=${t("history.calendar.previousMonth")}>&#9664;</button>
            <div class="month-label-wrap">
              <span class="month-name">${formatLocalizedDatePart(new Date(this._year, this._month, 1), this.language, { month: "long" })}</span>
              <span class="year-name">${this._year}</span>
            </div>
            <button class="nav-btn" @click=${this._nextMonth} title=${t("history.calendar.nextMonth")}>&#9654;</button>
            <button class="close-btn" @click=${this._close} title=${t("history.calendar.close")}>✕</button>
          </div>

          <div class="stat-row">
            ${inMonth > 0 ? html`
              <span class="stat-dot"></span>
              <span>
                <span class="stat-count">${inMonth}</span>
                ${t(inMonth === 1 ? "history.calendar.activeDaySingular" : "history.calendar.activeDayPlural", { count: inMonth }).replace(String(inMonth), "").trim()}
              </span>
              <button class="jump-btn" @click=${this._jumpToLatest}>↑ ${t("history.calendar.latest")}</button>
            ` : html`
              <span>${t("history.calendar.noActivityThisMonth")}</span>
              <button class="jump-btn" @click=${this._jumpToLatest}>↑ ${t("history.calendar.latest")}</button>
            `}
          </div>
        </div>

        <!-- Weekday labels -->
        <div class="weekdays">
          ${WEEKDAY_KEYS.map((w, i) => html`
            <div class="wd ${i === 0 || i === 6 ? "weekend" : ""}">${t(`history.calendar.weekdays.${w}`)}</div>
          `)}
        </div>

        <!-- Day grid with directional slide -->
        <div class="grid-wrap">
          <div class="day-grid ${slideClass}" data-nav-key="${this._navKey}">
            ${cells.map(dateStr => {
              if (!dateStr) return html`<div class="day-cell empty"></div>`;
              const isActive = active.has(dateStr);
              const isToday  = dateStr === today;
              const dayNum   = Number(dateStr.slice(8));
              const classes  = [
                "day-cell",
                isActive ? "active" : "",
                isToday  ? "today"  : "",
              ].filter(Boolean).join(" ");
              return html`
                <div
                  class="${classes}"
                  role=${isActive ? "button" : "presentation"}
                  tabindex=${isActive ? "0" : "-1"}
                  aria-label=${isActive ? t("history.calendar.jumpHere", { date: dateStr }) : dateStr}
                  @click=${isActive ? () => this._selectDay(dateStr) : null}
                  @keydown=${isActive ? e => rowKey(e, () => this._selectDay(dateStr)) : null}
                  title="${isActive ? t("history.calendar.jumpHere", { date: dateStr }) : dateStr}"
                >${dayNum}</div>
              `;
            })}
          </div>
        </div>

      </div>
    `;
  }
}

customElements.define("ha-history-calendar-dialog", HistoryCalendarDialog);
