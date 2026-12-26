export {};

import {
  getLit, groupByLocalDate, formatDate, formatDateLabel, formatTime,
  ACTION_ICONS,
  countLabel,
  formatContextLabel,
  formatModeLabel,
  formatResultLabel,
  formatSensorTypeLabel,
  formatTimelineTypeLabel,
  formatUserActionLabel,
  humanizeToken,
} from "../utils.js?v=11";

const { LitElement, html, css } = getLit();

// ─────────────────────────────────────────────────────────────────────────────
// Timeline tab — unified event feed with filters, day chips, and replay
// ─────────────────────────────────────────────────────────────────────────────

const FILTER_DEFS = [
  { type: "trigger",       labelKey: "history.timeline.filters.trigger",       icon: "🔔" },
  { type: "trigger_event", labelKey: "history.timeline.filters.trigger_event", icon: "⚡" },
  { type: "sensor",        labelKey: "history.timeline.filters.sensor",        icon: "📡" },
  { type: "user",          labelKey: "history.timeline.filters.user",          icon: "🛡️" },
  { type: "system",        labelKey: "history.timeline.filters.system",        icon: "⚙️" },
];

const TYPE_CHAR = {
  trigger:       "🔔",
  trigger_event: "⚡",
  sensor:        "◉",
  user:          null,
  system:        "⚙️",
};

const INITIAL_DAY_BATCH = 100;

class HistoryTimeline extends LitElement {
  static properties = {
    hass:       { attribute: false },
    data:       { attribute: false },
    narrow:     { type: Boolean },
    t:          { attribute: false },
    language:   { type: String },
    clockFormat:{ type: String },
    search:      { type: String },
    _filters:   { state: true },
    _openDays:  { state: true },   // Set<dateStr> — day sections that are open
    _openItems: { state: true },   // Set<itemId>  — expanded event rows
    _activeDay: { state: true },
    _visibleLimits: { state: true },
  };

  static styles = css`
    :host {
      display: block;
    }

    /* ── Per-type token bindings ── */
    .filter-chip[data-filter-type="trigger"]       { --chip-c: var(--chip-alarm-c);   --chip-rgb: var(--chip-alarm-rgb);   }
    .filter-chip[data-filter-type="trigger_event"] { --chip-c: var(--chip-trigger-c); --chip-rgb: var(--chip-trigger-rgb); }
    .filter-chip[data-filter-type="sensor"]        { --chip-c: var(--chip-sensor-c);  --chip-rgb: var(--chip-sensor-rgb);  }
    .filter-chip[data-filter-type="user"]          { --chip-c: var(--chip-arm-c);     --chip-rgb: var(--chip-arm-rgb);     }
    .filter-chip[data-filter-type="system"]        { --chip-c: var(--text-secondary); --chip-rgb: 148, 163, 184; }

    .event-row[data-type="trigger"]       { --node-color: var(--icon-alarm-c);   }
    .event-row[data-type="trigger_event"] { --node-color: var(--icon-trigger-c); }
    .event-row[data-type="sensor"]        { --node-color: var(--icon-sensor-c);  }
    .event-row[data-type="user"]          { --node-color: var(--icon-arm-c);     }
    .event-row[data-type="system"]        { --node-color: var(--text-secondary); }

    .icon-circle[data-type="trigger"]       { background: var(--icon-alarm-bg);   color: var(--icon-alarm-c);   box-shadow: 0 0 8px var(--icon-alarm-glow);   }
    .icon-circle[data-type="trigger_event"] { background: var(--icon-trigger-bg); color: var(--icon-trigger-c); box-shadow: 0 0 8px var(--icon-trigger-glow); }
    .icon-circle[data-type="sensor"]        { background: var(--icon-sensor-bg);  color: var(--icon-sensor-c);  box-shadow: 0 0 8px var(--icon-sensor-glow);  }
    .icon-circle[data-type="user"]          { background: var(--icon-arm-bg);     color: var(--icon-arm-c);     box-shadow: 0 0 8px var(--icon-arm-glow);     }
    .icon-circle[data-type="system"]        { background: var(--bg-card); color: var(--text-secondary); box-shadow: none; }

    .event-type-label[data-type="trigger"]       { color: var(--icon-alarm-c);   }
    .event-type-label[data-type="trigger_event"] { color: var(--icon-trigger-c); }
    .event-type-label[data-type="sensor"]        { color: var(--icon-sensor-c);  }
    .event-type-label[data-type="user"]          { color: var(--icon-arm-c);     }
    .event-type-label[data-type="system"]        { color: var(--text-secondary); }

    /* ── Controls area (wraps both rows) ── */
    .controls-area {
      position: relative;
      margin-bottom: 28px;
      padding: 18px 22px 16px;
      background: var(--bg-surface);
      border: 1px solid var(--controls-border);
      border-radius: 20px;
      overflow: hidden;
    }
    .controls-area::before {
      content: '';
      position: absolute;
      top: 0; left: 15%; right: 15%;
      height: 1px;
      background: linear-gradient(90deg, transparent, var(--controls-streak), transparent);
      pointer-events: none;
    }

    /* ── Filter chips ── */
    .filter-row {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin-bottom: 14px;
    }
    .filter-chip {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      height: 44px;
      padding: 0 20px 0 16px;
      border-radius: 999px;
      border: 1px solid var(--history-event-filter-border, rgba(var(--chip-rgb), 0.28));
      background: var(--history-event-filter-bg, linear-gradient(135deg, rgba(var(--chip-rgb), 0.15) 0%, rgba(var(--chip-rgb), 0.06) 100%));
      color: var(--history-event-filter-text, var(--chip-c));
      box-shadow: var(--history-event-filter-shadow, none);
      font-size: 13px;
      font-weight: 500;
      cursor: pointer;
      white-space: nowrap;
      letter-spacing: 0.02em;
      position: relative;
      overflow: hidden;
      transition: background 0.18s, border-color 0.18s, box-shadow 0.18s, transform 0.15s, opacity 0.18s;
    }
    /* Inner top-edge highlight */
    .filter-chip::before {
      content: '';
      position: absolute;
      top: 0; left: 12%; right: 12%;
      height: 1px;
      background: linear-gradient(90deg, transparent, rgba(255,255,255,0.18), transparent);
      pointer-events: none;
    }
    /* Inactive */
    .filter-chip:not(.active) {
      opacity: var(--history-event-filter-opacity, 0.48);
      border-color: var(--history-event-filter-border, rgba(var(--chip-rgb), 0.15));
      background: var(--history-event-filter-bg, linear-gradient(135deg, rgba(var(--chip-rgb), 0.08) 0%, rgba(var(--chip-rgb), 0.03) 100%));
    }
    .filter-chip:not(.active):hover {
      opacity: var(--history-event-filter-opacity-hover, 0.80);
      border-color: var(--history-event-filter-border-hover, rgba(var(--chip-rgb), 0.32));
      background: var(--history-event-filter-bg-hover, linear-gradient(135deg, rgba(var(--chip-rgb), 0.15) 0%, rgba(var(--chip-rgb), 0.07) 100%));
      color: var(--history-event-filter-text-hover, var(--history-event-filter-text, var(--chip-c)));
      transform: translateY(-1px);
    }
    /* Active */
    .filter-chip.active {
      opacity: var(--history-event-filter-opacity-active, 1);
      border-color: var(--history-event-filter-border-active, rgba(var(--chip-rgb), 0.50));
      background: var(--history-event-filter-bg-active, linear-gradient(135deg, rgba(var(--chip-rgb), 0.22) 0%, rgba(var(--chip-rgb), 0.10) 100%));
      color: var(--history-event-filter-text-active, var(--history-event-filter-text, var(--chip-c)));
      box-shadow: var(--history-event-filter-shadow-active,
        0 0 22px rgba(var(--chip-rgb), 0.18),
        0 4px 14px rgba(0,0,0,0.22),
        inset 0 1px 0 rgba(255,255,255,0.08));
    }
    .filter-chip.active:hover {
      background: var(--history-event-filter-bg-active, linear-gradient(135deg, rgba(var(--chip-rgb), 0.28) 0%, rgba(var(--chip-rgb), 0.14) 100%));
      color: var(--history-event-filter-text-active, var(--history-event-filter-text, var(--chip-c)));
      box-shadow: var(--history-event-filter-shadow-active,
        0 0 30px rgba(var(--chip-rgb), 0.24),
        0 6px 18px rgba(0,0,0,0.28),
        inset 0 1px 0 rgba(255,255,255,0.10));
      transform: translateY(-1px);
    }
    .chip-icon {
      font-size: 15px;
      line-height: 1;
      color: var(--history-event-filter-icon, currentColor);
    }
    .filter-chip.active .chip-icon {
      color: var(--history-event-filter-icon-active, var(--history-event-filter-icon, currentColor));
    }

    /* ── Day pills ── */
    .day-row {
      display: flex;
      gap: 8px;
      overflow-x: auto;
      padding-bottom: 2px;
      scrollbar-width: none;
    }
    .day-row::-webkit-scrollbar { display: none; }
    .day-chip {
      flex: 0 0 auto;
      display: inline-flex;
      align-items: center;
      height: 36px;
      padding: 0 16px;
      border-radius: 999px;
      border: 1px solid var(--pill-border);
      background: var(--history-date-chip-bg, var(--pill-bg));
      color: var(--history-date-chip-text, var(--text-muted));
      font-size: 12.5px;
      font-weight: 500;
      cursor: pointer;
      white-space: nowrap;
      letter-spacing: 0.02em;
      position: relative;
      transition: background 0.18s, border-color 0.18s, color 0.18s, box-shadow 0.18s, transform 0.15s;
    }
    /* Subtle inner gloss */
    .day-chip::before {
      content: '';
      position: absolute;
      inset: 0;
      border-radius: 999px;
      background: linear-gradient(180deg, rgba(255,255,255,0.05) 0%, transparent 55%);
      pointer-events: none;
    }
    .day-chip:hover:not(.active) {
      background: var(--history-control-bg-hover, var(--pill-bg-hover));
      color: var(--pill-text-hover);
      border-color: var(--pill-border-hover);
      transform: translateY(-1px);
    }
    .day-chip.active {
      background: var(--history-date-chip-active-bg, var(--pill-active-bg));
      border-color: var(--history-date-chip-active-border, var(--pill-active-border));
      color: var(--history-control-active-text, var(--pill-active-text));
      font-weight: 600;
      box-shadow: 0 0 22px var(--pill-active-glow), inset 0 1px 0 rgba(255,255,255,0.08);
    }
    .cal-btn {
      flex: 0 0 auto;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      height: 36px;
      padding: 0 16px;
      border-radius: 999px;
      border: 1px solid var(--pill-border);
      background: var(--pill-bg);
      color: var(--text-muted);
      font-size: 12.5px;
      font-weight: 500;
      cursor: pointer;
      letter-spacing: 0.02em;
      transition: background 0.18s, border-color 0.18s, color 0.18s, transform 0.15s;
    }
    .cal-btn:hover {
      background: var(--pill-bg-hover);
      color: var(--pill-text-hover);
      border-color: var(--pill-border-hover);
      transform: translateY(-1px);
    }

    /* ── Section heading ── */
    .day-section { margin-bottom: 28px; }
    .day-header {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 10px;
      cursor: pointer;
      user-select: none;
      background: var(--history-day-bg, transparent);
      border: 1px solid var(--history-day-border, transparent);
      border-radius: 14px;
      margin-bottom: 10px;
    }
    .day-header:hover .day-label { color: var(--text-secondary); }
    .day-label {
      font-size: 12px;
      font-weight: 700;
      color: var(--history-day-text, var(--text-muted));
      text-transform: uppercase;
      letter-spacing: 0.07em;
      transition: color 0.15s;
    }
    .day-badge {
      font-size: 12px;
      font-weight: 500;
      color: var(--day-badge-text);
      background: var(--day-badge-bg);
      padding: 3px 10px;
      border-radius: 999px;
      border: 1px solid var(--day-badge-border);
    }
    .chevron {
      margin-left: auto;
      font-size: 10px;
      color: var(--history-chevron, var(--text-subtle));
      transition: transform 0.2s;
      line-height: 1;
    }
    .chevron.open { transform: rotate(90deg); color: var(--history-chevron-hover, var(--history-chevron, currentColor)); opacity: 1; }
    .day-header:hover .chevron { color: var(--history-chevron-hover, var(--history-chevron, currentColor)); }

    /* ── Timeline panel container ── */
    .timeline-list {
      position: relative;
      padding: 20px 20px 20px 52px;
      background: var(--timeline-wrap-bg);
      border: 1px solid var(--timeline-wrap-border);
      border-radius: 24px;
      box-shadow: var(--timeline-wrap-shadow);
    }
    .timeline-list::before {
      content: '';
      position: absolute;
      left: 20px;
      top: 28px;
      bottom: 28px;
      width: 1.5px;
      background: linear-gradient(
        to bottom,
        var(--history-timeline-line, var(--timeline-rail)) 0%,
        var(--history-timeline-line-fade, rgba(108,124,255,0.08)) 70%,
        transparent 100%
      );
      border-radius: 2px;
    }

    /* ── Event card ── */
    .event-row {
      position: relative;
      margin-bottom: 6px;
    }
    .event-row:last-child { margin-bottom: 0; }
    .event-row::before {
      content: '';
      position: absolute;
      left: -36px;
      top: 50%;
      transform: translateY(-50%);
      width: 9px;
      height: 9px;
      border-radius: 50%;
      background: var(--node-color, var(--accent));
      border: 2px solid var(--timeline-node-border);
      box-shadow: 0 0 6px var(--history-timeline-glow, var(--node-color, var(--accent)));
      z-index: 1;
      opacity: 0.8;
    }

    .event-main {
      display: grid;
      grid-template-columns: 54px 36px 1fr auto;
      align-items: center;
      gap: 0 14px;
      padding: 10px 14px;
      cursor: pointer;
      min-height: 64px;
      border-radius: 12px;
      border: 1px solid var(--card-border);
      background: var(--card-bg);
      box-shadow: var(--card-shadow);
      transition: transform 0.18s ease, border-color 0.15s, background 0.15s, box-shadow 0.18s;
    }
    .event-main:hover {
      transform: translateY(-1px);
      border-color: var(--card-border-hover);
      background: var(--card-bg-hover);
      box-shadow: var(--card-shadow-hover);
    }
    .event-row:has(.event-detail) .event-main {
      border-bottom-left-radius: 0;
      border-bottom-right-radius: 0;
      border-bottom-color: transparent;
      transform: none !important;
    }

    /* Time */
    .event-time {
      font-size: 11.5px;
      color: var(--text-muted);
      min-width: 36px;
      flex: 0 0 auto;
      font-variant-numeric: tabular-nums;
      letter-spacing: 0.02em;
    }

    /* Icon circle */
    .icon-circle {
      width: 34px;
      height: 34px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 14px;
      flex: 0 0 auto;
      line-height: 1;
      border: 1px solid rgba(255,255,255,0.06);
    }

    /* Event body: stacked type label + title */
    .event-body {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 3px;
    }
    .event-type-label {
      font-size: 10.5px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      line-height: 1;
      opacity: 0.85;
    }
    .event-title {
      font-size: 14px;
      font-weight: 500;
      color: var(--text-primary);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      line-height: 1.3;
    }

    /* Right-side meta */
    .event-meta {
      display: flex;
      align-items: center;
      gap: 7px;
      flex: 0 0 auto;
    }
    .state-badge {
      font-size: 10px;
      padding: 2px 9px;
      border-radius: 20px;
      background: var(--state-badge-bg);
      color: var(--state-badge-text);
      border: 1px solid var(--state-badge-border);
      font-weight: 500;
    }
    .replay-btn {
      font-size: 11px;
      padding: 4px 10px;
      border-radius: 8px;
      border: 1px solid var(--action-sm-border);
      background: var(--action-sm-bg);
      color: var(--action-sm-text);
      cursor: pointer;
      font-weight: 500;
      transition: background 0.15s, border-color 0.15s;
      white-space: nowrap;
    }
    .replay-btn:hover {
      background: var(--action-sm-bg-hover);
      border-color: var(--action-sm-border-hover);
    }
    .expand-btn {
      font-size: 12px;
      color: var(--history-chevron, var(--text-subtle));
      transition: transform 0.2s;
      padding: 0 2px;
      opacity: 0.6;
    }
    .expand-btn.open { transform: rotate(90deg); color: var(--history-chevron-hover, var(--history-chevron, currentColor)); opacity: 1; }
    .event-main:hover .expand-btn { color: var(--history-chevron-hover, var(--history-chevron, currentColor)); }

    /* ── Detail panel ── */
    .event-detail {
      padding: 14px 18px 16px;
      font-size: 12px;
      color: var(--text-secondary);
      border: 1px solid var(--detail-border);
      border-top: 1px solid var(--detail-border-top);
      border-bottom-left-radius: 18px;
      border-bottom-right-radius: 18px;
      background: var(--detail-bg);
      display: grid;
      grid-template-columns: auto 1fr;
      gap: 7px 18px;
    }
    .detail-key {
      font-weight: 600;
      color: var(--text-primary);
      white-space: nowrap;
      font-size: 12px;
    }
    code {
      font-size: 11px;
      background: var(--badge-bg);
      padding: 1px 7px;
      border-radius: 4px;
      color: var(--badge-text);
      border: 1px solid var(--badge-border);
    }
    .ctx-badge {
      display: inline-block;
      font-size: 10px;
      padding: 2px 9px;
      border-radius: 20px;
      background: var(--ctx-alarm-bg);
      color: var(--ctx-alarm-text);
      border: 1px solid var(--ctx-alarm-border);
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }
    .result-badge {
      display: inline-block;
      font-size: 10px;
      padding: 2px 9px;
      border-radius: 20px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }
    .result-badge.success {
      background: var(--result-success-bg);
      color: var(--result-success-text);
      border: 1px solid var(--result-success-border);
    }
    .result-badge.failure {
      background: var(--result-failure-bg);
      color: var(--result-failure-text);
      border: 1px solid var(--result-failure-border);
    }

    .empty {
      padding: 60px 0;
      text-align: center;
      color: var(--text-muted);
      font-size: 14px;
    }

    :host-context([data-history-theme="barebones"]) .controls-area::before,
    :host-context([data-history-theme="barebones"]) .day-chip::before {
      display: none;
    }
    :host-context([data-history-theme="barebones"]) .filter-chip,
    :host-context([data-history-theme="barebones"]) .day-chip,
    :host-context([data-history-theme="barebones"]) .cal-btn,
    :host-context([data-history-theme="barebones"]) .event-main,
    :host-context([data-history-theme="barebones"]) .chevron {
      transition: none !important;
    }
    :host-context([data-history-theme="barebones"]) .filter-chip.active,
    :host-context([data-history-theme="barebones"]) .filter-chip.active:hover,
    :host-context([data-history-theme="barebones"]) .day-chip.active,
    :host-context([data-history-theme="barebones"]) .event-main,
    :host-context([data-history-theme="barebones"]) .event-main:hover,
    :host-context([data-history-theme="barebones"]) .icon-circle,
    :host-context([data-history-theme="barebones"]) .event-row::before {
      box-shadow: none !important;
    }

    @media (max-width: 900px) {
      .controls-area {
        padding: 12px;
        border-radius: 16px;
        margin-bottom: 16px;
      }
      .filter-row,
      .day-row {
        gap: 6px;
      }
      .filter-row {
        flex-wrap: nowrap;
        overflow-x: auto;
        padding-bottom: 2px;
        scrollbar-width: none;
      }
      .filter-row::-webkit-scrollbar { display: none; }
      .filter-chip,
      .day-chip,
      .cal-btn {
        height: 32px;
        min-height: 32px;
        padding: 0 12px;
        font-size: 12px;
      }
      .filter-chip {
        flex: 0 0 auto;
        gap: 6px;
      }
      .chip-icon {
        font-size: 13px;
      }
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
      .timeline-list {
        padding: 6px 0 6px 26px;
        border: none;
        border-radius: 0;
        background: transparent;
        box-shadow: none;
      }
      .timeline-list::before {
        display: block;
        left: 8px;
        top: 10px;
        bottom: 10px;
        width: 1px;
        opacity: 0.75;
      }
      .event-row {
        margin-bottom: 7px;
      }
      .event-row::before {
        display: block;
        left: -22px;
        width: 7px;
        height: 7px;
        border-width: 2px;
        box-shadow: 0 0 7px var(--node-color, var(--accent));
      }
      .event-main {
        grid-template-columns: 43px 26px minmax(0, 1fr) auto;
        grid-template-rows: auto;
        gap: 0 9px;
        padding: 9px 11px;
        min-height: 0;
        border-radius: 14px;
      }
      .event-time {
        font-size: 11px;
        min-width: 0;
      }
      .icon-circle {
        width: 26px;
        height: 26px;
        font-size: 11px;
      }
      .event-body {
        min-width: 0;
        gap: 2px;
      }
      .event-type-label {
        font-size: 9.5px;
        letter-spacing: 0.07em;
      }
      .event-title {
        font-size: 13px;
        line-height: 1.18;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .event-meta {
        grid-column: auto;
        justify-content: flex-end;
        flex-wrap: nowrap;
        min-width: 0;
        gap: 4px;
      }
      .state-badge {
        max-width: 56px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        padding: 1px 7px;
      }
      .replay-btn {
        width: 26px;
        height: 26px;
        padding: 0;
        font-size: 0;
        border-radius: 8px;
      }
      .replay-btn::first-letter {
        font-size: 12px;
      }
      .expand-btn {
        font-size: 12px;
        min-width: 10px;
      }
      .event-detail {
        grid-template-columns: 1fr;
        gap: 3px;
        padding: 10px 12px 11px;
        border-bottom-left-radius: 14px;
        border-bottom-right-radius: 14px;
        font-size: 11.5px;
        overflow-wrap: anywhere;
      }
      .detail-key {
        white-space: normal;
        font-size: 11px;
        margin-top: 3px;
      }
      code,
      .ctx-badge,
      .result-badge {
        font-size: 10px;
      }
    }

    @media (max-width: 430px) {
      .controls-area {
        padding: 0;
        border: 0;
        border-radius: 0;
        background: transparent;
        overflow: visible;
      }
      .controls-area::before {
        display: none;
      }
      .filter-row {
        margin: 0 -10px 10px;
        padding: 0 10px 2px;
      }
      .day-row {
        margin: 0 -10px 12px;
        padding: 0 10px 2px;
      }
      .filter-chip {
        height: 30px;
        min-height: 30px;
        padding: 0 10px;
        font-size: 11px;
      }
      .chip-icon {
        display: none;
      }
      .day-chip,
      .cal-btn {
        height: 30px;
        min-height: 30px;
        padding: 0 11px;
        font-size: 11px;
      }
      .day-header {
        position: sticky;
        top: 0;
        z-index: 3;
        margin: 0 -10px 6px;
        padding: 8px 10px;
        background: var(--bg-content);
        border-bottom: 1px solid var(--border-soft);
      }
      .timeline-list {
        padding-left: 24px;
      }
      .timeline-list::before {
        left: 7px;
      }
      .event-row::before {
        left: -20px;
      }
      .event-main {
        grid-template-columns: 41px 22px minmax(0, 1fr) auto;
        gap: 0 8px;
        padding: 8px 9px;
        border-radius: 13px;
      }
      .event-time {
        font-size: 10.5px;
      }
      .icon-circle {
        width: 22px;
        height: 22px;
        font-size: 10px;
      }
      .event-type-label {
        font-size: 9px;
      }
      .event-title {
        font-size: 12.5px;
      }
      .event-meta {
        gap: 2px;
      }
      .state-badge,
      .replay-btn {
        display: none;
      }
    }

    /* Second-pass refinement: theme-neutral, compact, and consistently aligned. */
    .controls-area {
      margin-bottom: 18px;
      padding: 14px;
      border-radius: 14px;
      background: var(--bg-surface);
      border-color: var(--border-soft);
    }
    .controls-area::before,
    .filter-chip::before,
    .day-chip::before { display: none; }
    .search-row {
      display: grid;
      grid-template-columns: minmax(260px, 1fr) auto;
      gap: 12px;
      align-items: center;
      margin-bottom: 12px;
    }
    .search-wrap { position: relative; min-width: 0; }
    .search-icon {
      position: absolute;
      inset-inline-start: 13px;
      top: 50%;
      transform: translateY(-50%);
      color: var(--text-muted);
      pointer-events: none;
    }
    .timeline-search {
      width: 100%;
      min-height: 44px;
      padding: 0 44px 0 40px;
      border: 1px solid var(--border-soft);
      border-radius: 10px;
      background: var(--bg-card);
      color: var(--text-primary);
      font: inherit;
      box-sizing: border-box;
    }
    .timeline-search:focus-visible,
    button:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
    .search-clear {
      position: absolute;
      inset-inline-end: 6px;
      top: 50%;
      transform: translateY(-50%);
      width: 34px;
      height: 34px;
      border: 0;
      border-radius: 8px;
      background: transparent;
      color: var(--text-secondary);
      cursor: pointer;
      font-size: 18px;
    }
    .result-summary { color: var(--text-muted); font-size: 12px; white-space: nowrap; }
    .filter-row { margin-bottom: 10px; }
    .filter-chip,
    .filter-chip:not(.active) {
      min-height: 40px;
      height: 40px;
      padding: 0 15px;
      border-radius: 10px;
      background: var(--bg-card);
      border-color: var(--border-soft);
      color: var(--text-secondary);
      box-shadow: none;
      opacity: 1;
    }
    .filter-chip.active,
    .filter-chip.active:hover {
      background: var(--accent-soft);
      border-color: var(--accent-border);
      color: var(--accent-text);
      box-shadow: none;
      transform: none;
    }
    .filter-chip:not(.active):hover {
      opacity: 1;
      transform: none;
      background: var(--bg-card-hover);
      border-color: var(--card-border-hover);
      color: var(--text-primary);
    }
    .filter-chip.all-filter { --chip-c: var(--accent-text); }
    .day-row { padding-top: 10px; border-top: 1px solid var(--border-soft); }
    .day-section {
      margin-bottom: 12px;
      border: 1px solid var(--border-soft);
      border-radius: 14px;
      background: var(--bg-surface);
      overflow: clip;
    }
    .day-header {
      width: 100%;
      min-height: 52px;
      margin: 0;
      padding: 10px 14px;
      border: 0;
      border-radius: 0;
      background: var(--bg-surface);
      color: var(--text-primary);
      text-align: start;
    }
    .day-header:hover { background: var(--bg-card-hover); }
    .day-label { color: var(--text-primary); font-size: 13px; letter-spacing: 0; }
    .day-badge { margin-inline-start: 2px; }
    .timeline-list {
      padding: 0 0 0 30px;
      border: 0;
      border-top: 1px solid var(--border-soft);
      border-radius: 0;
      background: var(--bg-surface);
      box-shadow: none;
    }
    .timeline-list::before { left: 15px; top: 18px; bottom: 18px; width: 1px; }
    .event-row { margin: 0; border-bottom: 1px solid var(--border-soft); }
    .event-row:last-of-type { border-bottom: 0; }
    .event-row::before { left: -20px; width: 7px; height: 7px; box-shadow: none; }
    .event-main {
      grid-template-columns: 64px 34px minmax(0, 1fr) auto;
      gap: 0 12px;
      min-height: 66px;
      padding: 7px 12px;
      border: 0;
      border-inline-start: 3px solid color-mix(in srgb, var(--node-color) 65%, transparent);
      border-radius: 0;
      background: transparent;
      box-shadow: none;
      transform: none;
    }
    .event-main:hover {
      transform: none;
      border-color: color-mix(in srgb, var(--node-color) 80%, transparent);
      background: var(--bg-card-hover);
      box-shadow: none;
    }
    .event-row:has(.event-detail) .event-main { border-bottom: 1px solid var(--border-soft); }
    .event-body { gap: 2px; }
    .event-title { font-weight: 600; }
    .event-context {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      color: var(--text-muted);
      font-size: 11px;
      line-height: 1.25;
    }
    mark { padding: 0 1px; border-radius: 2px; background: var(--accent-soft); color: inherit; }
    .event-actions { display: flex; align-items: center; gap: 6px; }
    .details-btn,
    .replay-btn,
    .load-more-btn {
      min-height: 36px;
      padding: 0 11px;
      border: 1px solid var(--action-sm-border);
      border-radius: 8px;
      background: var(--action-sm-bg);
      color: var(--action-sm-text);
      cursor: pointer;
      font: inherit;
      font-size: 11px;
      font-weight: 600;
      white-space: nowrap;
    }
    .details-btn:hover,
    .replay-btn:hover,
    .load-more-btn:hover { background: var(--action-sm-bg-hover); border-color: var(--action-sm-border-hover); }
    .details-btn[aria-expanded="true"] { background: var(--accent-soft); border-color: var(--accent-border); color: var(--accent-text); }
    .event-detail {
      margin: 0;
      padding: 12px 16px 14px;
      border: 0;
      border-inline-start: 3px solid color-mix(in srgb, var(--node-color) 65%, transparent);
      border-radius: 0;
      background: var(--detail-bg);
    }
    .load-more-wrap { display: flex; justify-content: center; padding: 12px; border-top: 1px solid var(--border-soft); }
    .load-more-btn { min-height: 42px; }

    @media (max-width: 760px) {
      .search-row { grid-template-columns: 1fr; gap: 7px; }
      .result-summary { white-space: normal; }
      .filter-row { overflow-x: auto; flex-wrap: nowrap; }
      .filter-chip { min-height: 40px; height: 40px; }
      .day-header { position: static; }
      .timeline-list { padding-left: 24px; }
      .timeline-list::before { left: 11px; }
      .event-row::before { left: -17px; }
      .event-main {
        grid-template-columns: 48px 28px minmax(0, 1fr);
        grid-template-areas: "time icon body" "actions actions actions";
        gap: 4px 9px;
        padding: 9px 10px;
      }
      .event-time { grid-area: time; }
      .icon-circle { grid-area: icon; width: 28px; height: 28px; }
      .event-body { grid-area: body; }
      .event-meta { grid-area: actions; justify-content: flex-end; }
      .event-actions { width: 100%; justify-content: flex-end; }
      .details-btn,
      .replay-btn { min-height: 38px; width: auto; height: auto; padding: 0 11px; font-size: 11px; }
      .state-badge { margin-inline-end: auto; max-width: none; }
    }

    @media (max-width: 430px) {
      .controls-area { padding: 10px; border: 1px solid var(--border-soft); border-radius: 12px; background: var(--bg-surface); }
      .filter-row,
      .day-row { margin-inline: 0; padding-inline: 0; }
      .day-section { border-radius: 12px; }
      .day-header { margin: 0; padding: 9px 10px; background: var(--bg-surface); }
      .state-badge { display: inline-block; }
      .event-context { white-space: normal; }
    }
  `;

  constructor() {
    super();
    this._filters   = new Set(FILTER_DEFS.map(f => f.type));
    this._openDays  = null;  // null = lazy-init with first day open
    this._openItems = new Set();
    this._activeDay = null;
    this._visibleLimits = {};
    this._viewCache = null;
    this._searchTimer = null;
  }

  disconnectedCallback() {
    clearTimeout(this._searchTimer);
    super.disconnectedCallback();
  }

  updated(changedProps) {
    // Reset day-section state when data changes so new first day auto-opens
    if (changedProps.has("data")) {
      this._openDays  = null;
      this._openItems = new Set();
      this._activeDay = null;
      this._visibleLimits = {};
      this._viewCache = null;
    }
  }

  _timeOptions(includeSeconds = true) {
    return { language: this.language, clockFormat: this.clockFormat, timeZone: this.hass?.config?.time_zone, includeSeconds };
  }

  _dateOptions() {
    return { language: this.language, clockFormat: this.clockFormat, timeZone: this.hass?.config?.time_zone };
  }

  // ── Public: called by parent panel when calendar selects a day ──────────────
  _jumpToDay(dateStr) {
    const next = new Set(this._openDays ?? new Set());
    next.add(dateStr);
    this._openDays  = next;
    this._activeDay = dateStr;
    this.updateComplete.then(() => {
      const el = this.renderRoot.querySelector(`[data-day="${dateStr}"]`);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  _toggleFilter(type) {
    const allTypes = FILTER_DEFS.map(item => item.type);
    let next;
    if (this._filters.size === allTypes.length) {
      next = new Set([type]);
    } else {
      next = new Set(this._filters);
      if (next.has(type)) {
        if (next.size === 1) next = new Set(allTypes);
        else next.delete(type);
      } else {
        next.add(type);
      }
    }
    this._filters = next;
    this._visibleLimits = {};
  }

  _showAllFilters() {
    this._filters = new Set(FILTER_DEFS.map(item => item.type));
    this._visibleLimits = {};
  }

  _onSearchInput(event) {
    const value = event.currentTarget.value;
    clearTimeout(this._searchTimer);
    this._searchTimer = setTimeout(() => {
      this.dispatchEvent(new CustomEvent("search-change", {
        bubbles: true,
        composed: true,
        detail: { value },
      }));
    }, 140);
  }

  _clearSearch() {
    clearTimeout(this._searchTimer);
    this.dispatchEvent(new CustomEvent("search-change", {
      bubbles: true,
      composed: true,
      detail: { value: "" },
    }));
  }

  _showMore(dayStr, total) {
    const current = this._visibleLimits[dayStr] ?? INITIAL_DAY_BATCH;
    this._visibleLimits = {
      ...this._visibleLimits,
      [dayStr]: Math.min(current + INITIAL_DAY_BATCH, total),
    };
  }

  _toggleDay(dateStr) {
    const current = this._openDays ?? new Set();
    const next    = new Set(current);
    if (next.has(dateStr)) next.delete(dateStr); else next.add(dateStr);
    this._openDays = next;
    if (!next.has(dateStr) && this._activeDay === dateStr) this._activeDay = null;
  }

  _toggleItem(id) {
    const next = new Set(this._openItems);
    if (next.has(id)) next.delete(id); else next.add(id);
    this._openItems = next;
  }

  _getViewData() {
    const data = this.data ?? [];
    const query = String(this.search || "").trim().toLocaleLowerCase(this.language || undefined);
    const filterKey = [...this._filters].sort().join("|");
    const key = `${this.language || ""}\u0000${query}\u0000${filterKey}`;
    if (this._viewCache?.data === data && this._viewCache.key === key) {
      return this._viewCache.value;
    }

    const filtered = data.filter(i => {
      if (!this._filters.has(i.type)) return false;
      if (!query) return true;
      const d = i.data || {};
      return [i.title, i.type, d.sensor, d.sensor_name, d.sensor_id, d.zone,
        d.mode, d.user_name, d.action, d.result, d.details, d.state, d.event]
        .some(value => String(value ?? "").toLocaleLowerCase(this.language || undefined).includes(query));
    });
    const grouped = groupByLocalDate(filtered, "ts", this._dateOptions());
    const value = { grouped, dayKeys: [...grouped.keys()] };
    this._viewCache = { data, key, value };
    return value;
  }

  _jumpDayChip(dateStr) {
    const next = new Set(this._openDays ?? new Set());
    next.add(dateStr);
    this._openDays  = next;
    this._activeDay = dateStr;
    this.updateComplete.then(() => {
      const el = this.renderRoot.querySelector(`[data-day="${dateStr}"]`);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  _dispatchReplayForTrigger(item) {
    const d      = item.data;
    const events = (d.events ?? []).map(ev => ({
      t:     Math.max((new Date(ev.ts) - new Date(item.ts)) / 1000, 0),
      label: ev.sensor,
      zone:  ev.zone ?? null,
      ctx:   ev.context ?? "",
    }));
    this.dispatchEvent(new CustomEvent("start-replay", {
      bubbles: true, composed: true,
      detail: { events, mode: d.mode ?? "", initialSensor: d.initial_sensor ?? "", startDate: formatDate(item.ts, this._dateOptions()) },
    }));
  }

  _dispatchSessionReplay(item) {
    // The server sends newest first; a replay runs forward in time.
    const data  = [...(this.data ?? [])].reverse();
    const at    = data.indexOf(item);
    const isArm = item.data?.action?.startsWith("arm");
    const succeeded = i => i.type === "user" && i.data?.result === "success";
    let t0, t1;
    if (isArm) {
      t0 = new Date(item.ts);
      const next = data.slice(at + 1).find(i => succeeded(i) &&
        (i.data?.action === "disarm" || i.data?.action?.startsWith("arm")));
      t1 = next ? new Date(next.ts) : new Date();
    } else {
      t1 = new Date(item.ts);
      const prev = data.slice(0, Math.max(at, 0)).reverse().find(i =>
        succeeded(i) && i.data?.action?.startsWith("arm"));
      t0 = prev ? new Date(prev.ts) : new Date(data[0]?.ts ?? item.ts);
    }
    const sensors = data.filter(i => i.type === "sensor" && new Date(i.ts) >= t0 && new Date(i.ts) <= t1);
    const events  = sensors.map(i => ({
      t:     Math.max((new Date(i.ts) - t0) / 1000, 0),
      label: i.title,
      zone:  null,
      ctx:   "",
    }));
    this.dispatchEvent(new CustomEvent("start-replay", {
      bubbles: true, composed: true,
      detail: { events, mode: "", initialSensor: item.data?.user_name ?? "", startDate: formatDate(item.ts, this._dateOptions()) },
    }));
  }

  // ── Render helpers ──────────────────────────────────────────────────────────

  _iconCircle(item) {
    const d    = item.data ?? {};
    const char = item.type === "user" ? (ACTION_ICONS[d.action] ?? "⚙️") : (TYPE_CHAR[item.type] ?? "◉");
    return html`<span class="icon-circle" data-type="${item.type}">${char}</span>`;
  }

  _renderDetail(item) {
    const t = this.t || ((key) => key);
    const d = item.data ?? {};
    if (item.type === "trigger") {
      return html`
        <div class="event-detail">
          <span class="detail-key">${t("history.timeline.details.mode")}</span>      <span>${formatModeLabel(d.mode, t)}</span>
          <span class="detail-key">${t("history.timeline.details.sensor")}</span>    <span>${d.initial_sensor ?? "—"}</span>
          <span class="detail-key">${t("history.timeline.details.events")}</span>    <span>${d.events?.length ?? 0}</span>
          ${d.closed ? html`<span class="detail-key">${t("history.timeline.details.closed")}</span><span>${formatTime(d.closed, this._timeOptions())}</span>` : ""}
        </div>
      `;
    }
    if (item.type === "trigger_event") {
      return html`
        <div class="event-detail">
          <span class="detail-key">${t("history.timeline.details.sensor")}</span>    <span>${d.sensor ?? "—"}</span>
          <span class="detail-key">${t("history.timeline.details.zone")}</span>      <span>${d.zone ?? "—"}</span>
          <span class="detail-key">${t("history.timeline.details.context")}</span>   <span><span class="ctx-badge">${formatContextLabel(d.context, t)}</span></span>
        </div>
      `;
    }
    if (item.type === "sensor") {
      return html`
        <div class="event-detail">
          <span class="detail-key">${t("history.timeline.details.id")}</span>        <span><code>${d.sensor_id ?? "—"}</code></span>
          <span class="detail-key">${t("history.timeline.details.type")}</span>      <span>${formatSensorTypeLabel(d.sensor_type, t)}</span>
          <span class="detail-key">${t("history.timeline.details.event")}</span>     <span>${formatSensorTypeLabel(d.event, t)}</span>
          ${d.state  ? html`<span class="detail-key">${t("history.timeline.details.state")}</span><span>${d.state}</span>` : ""}
          ${d.mode   ? html`<span class="detail-key">${t("history.timeline.details.mode")}</span><span>${formatModeLabel(d.mode, t)}</span>` : ""}
          <span class="detail-key">${t("history.timeline.details.time")}</span>      <span>${formatTime(item.ts, this._timeOptions())}</span>
        </div>
      `;
    }
    if (item.type === "user") {
      return html`
        <div class="event-detail">
          <span class="detail-key">${t("history.timeline.details.user")}</span>      <span>${d.user_name ?? "—"}</span>
          <span class="detail-key">${t("history.timeline.details.action")}</span>    <span>${formatUserActionLabel(d.action, t)}</span>
          <span class="detail-key">${t("history.timeline.details.result")}</span>    <span><span class="result-badge ${d.result}">${formatResultLabel(d.result, t)}</span></span>
          ${d.details ? html`<span class="detail-key">${t("history.timeline.details.details")}</span><span>${d.details}</span>` : ""}
        </div>
      `;
    }
    if (item.type === "system") {
      return html`
        <div class="event-detail">
          <span class="detail-key">${t("history.timeline.details.action")}</span><span>${humanizeToken(d.action || item.title || "system")}</span>
          <span class="detail-key">${t("history.timeline.details.time")}</span><span>${formatTime(item.ts, this._timeOptions())}</span>
          ${d.result ? html`<span class="detail-key">${t("history.timeline.details.result")}</span><span>${formatResultLabel(d.result, t)}</span>` : ""}
          ${d.details ? html`<span class="detail-key">${t("history.timeline.details.details")}</span><span>${d.details}</span>` : ""}
        </div>
      `;
    }
    return html``;
  }

  _highlight(value) {
    const text = String(value ?? "");
    const query = String(this.search || "").trim();
    if (!query) return text;
    const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const matcher = new RegExp(`(${escaped})`, "ig");
    return text.split(matcher).map(part => (
      part.toLocaleLowerCase(this.language || undefined) === query.toLocaleLowerCase(this.language || undefined)
        ? html`<mark>${part}</mark>`
        : part
    ));
  }

  _secondaryContext(item) {
    const t = this.t || ((key) => key);
    const d = item.data ?? {};
    let values = [];
    if (item.type === "trigger") values = [formatModeLabel(d.mode, t), d.initial_sensor];
    if (item.type === "trigger_event") values = [d.zone, formatContextLabel(d.context, t)];
    if (item.type === "sensor") values = [d.sensor_id, formatSensorTypeLabel(d.event, t), d.mode ? formatModeLabel(d.mode, t) : ""];
    if (item.type === "user") values = [formatUserActionLabel(d.action, t), formatResultLabel(d.result, t)];
    if (item.type === "system") values = [d.details, Array.isArray(d.open_sensors) ? d.open_sensors.join(", ") : "", d.result ? formatResultLabel(d.result, t) : ""];
    return [...new Set(values.filter(value => value && value !== "—"))].join(" · ");
  }

  _renderItem(item, idx, dayStr) {
    const t = this.t || ((key) => key);
    const id       = `${dayStr}:${item.type}:${item.ts}:${idx}`;
    const expanded = this._openItems.has(id);
    const d        = item.data ?? {};

    const badgeText = item.type === "sensor" && d.state
      ? d.state
      : (item.type === "user" && d.result ? formatResultLabel(d.result, t) : "");
    const stateBadge = badgeText ? html`<span class="state-badge">${badgeText}</span>` : "";

    const replayBtn = item.type === "trigger" && (d.events?.length ?? 0) > 0
      ? html`<button class="replay-btn" @click=${e => { e.stopPropagation(); this._dispatchReplayForTrigger(item); }}>▶ ${t("history.timeline.replay")}</button>` : "";

    const sessionBtn = item.type === "user" && d.action
      ? html`<button class="replay-btn" @click=${e => { e.stopPropagation(); this._dispatchSessionReplay(item); }}>▶ ${t("history.timeline.replay")}</button>` : "";
    const actionKey = d.action ? `history.actions.${d.action}` : "";
    const actionLabel = actionKey && (typeof t.has !== "function" || t.has(actionKey)) ? t(actionKey) : "";
    const title = item.type === "system"
      ? (actionLabel && actionLabel !== actionKey ? actionLabel : humanizeToken(d.action || item.title))
      : item.title;
    const context = this._secondaryContext(item);

    return html`
      <div class="event-row" data-type="${item.type}">
        <div class="event-main" role="button" tabindex="0" aria-expanded=${expanded}
          @click=${() => this._toggleItem(id)}
          @keydown=${e => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              this._toggleItem(id);
            }
          }}>
          <span class="event-time">${formatTime(item.ts, this._timeOptions())}</span>
          ${this._iconCircle(item)}
          <div class="event-body">
            <span class="event-type-label" data-type="${item.type}">${formatTimelineTypeLabel(item.type, t)}</span>
            <span class="event-title">${this._highlight(title)}</span>
            ${context ? html`<span class="event-context">${this._highlight(context)}</span>` : ""}
          </div>
          <span class="event-meta">
            ${stateBadge}
            <span class="event-actions">
              ${replayBtn}
              ${sessionBtn}
              <button class="details-btn" aria-expanded=${expanded}
                @click=${e => { e.stopPropagation(); this._toggleItem(id); }}
              >${t("history.timeline.details.details")}</button>
            </span>
          </span>
        </div>
        ${expanded ? this._renderDetail(item) : ""}
      </div>
    `;
  }

  render() {
    const t = this.t || ((key) => key);
    const { grouped, dayKeys } = this._getViewData();

    // Lazy-init: open first day by default
    const openDays = this._openDays ?? (dayKeys.length > 0 ? new Set([dayKeys[0]]) : new Set());
    const chipDays = dayKeys.slice(0, 5);
    const eventCount = dayKeys.reduce((total, day) => total + (grouped.get(day)?.length ?? 0), 0);
    const allFiltersActive = this._filters.size === FILTER_DEFS.length;

    return html`
      <!-- Controls: filters + date pills -->
      <div class="controls-area">
        <div class="search-row">
          <label class="search-wrap">
            <span class="search-icon" aria-hidden="true">⌕</span>
            <input class="timeline-search" type="search" .value=${this.search || ""}
              @input=${this._onSearchInput}
              placeholder=${t("history.searchPlaceholder")} aria-label=${t("history.search")}>
            ${this.search ? html`<button class="search-clear" type="button" title=${t("common.clear")}
              aria-label=${t("common.clear")} @click=${this._clearSearch}>×</button>` : ""}
          </label>
          <span class="result-summary" aria-live="polite">
            ${countLabel(eventCount, "history.common.eventSingular", "history.common.eventPlural", t)}
          </span>
        </div>
        <div class="filter-row">
          <button class="filter-chip all-filter ${allFiltersActive ? "active" : ""}"
            aria-pressed=${allFiltersActive} @click=${this._showAllFilters}>
            ${t("common.all")}
          </button>
          ${FILTER_DEFS.map(f => {
            const active = this._filters.has(f.type);
            return html`
              <button
                class="filter-chip ${active ? "active" : ""}"
                data-filter-type="${f.type}"
                aria-pressed=${active}
                @click=${() => this._toggleFilter(f.type)}
              >
                <span class="chip-icon">${f.icon}</span>
                ${t(f.labelKey)}
              </button>
            `;
          })}
        </div>
        <div class="day-row">
          ${chipDays.map(d => html`
            <button
              class="day-chip ${this._activeDay === d ? "active" : ""}"
              @click=${() => this._jumpDayChip(d)}
            >${formatDateLabel(d + "T00:00:00", t, this._dateOptions())}</button>
          `)}
          <button class="cal-btn" title=${t("history.timeline.openCalendar")}
            @click=${() => this.dispatchEvent(new CustomEvent("open-calendar", { bubbles: true, composed: true }))}
          >📅 ${t("history.timeline.calendar")}</button>
        </div>
      </div>

      <!-- Day sections -->
      ${dayKeys.length === 0 ? html`<div class="empty">${t("history.timeline.noMatchingEvents")}</div>` : ""}

      ${dayKeys.map(dayStr => {
        const items  = grouped.get(dayStr) ?? [];
        const isOpen = openDays.has(dayStr);
        const visibleLimit = this._visibleLimits[dayStr] ?? INITIAL_DAY_BATCH;
        const visibleItems = items.slice(0, visibleLimit);

        return html`
          <div class="day-section" data-day="${dayStr}">
            <button type="button" class="day-header" aria-expanded=${isOpen} @click=${() => this._toggleDay(dayStr)}>
              <span class="day-label">${formatDateLabel(dayStr + "T00:00:00", t, this._dateOptions())}</span>
              <span class="day-badge">${countLabel(items.length, "history.common.eventSingular", "history.common.eventPlural", t)}</span>
              <span class="chevron ${isOpen ? "open" : ""}">▶</span>
            </button>
            ${isOpen ? html`
              <div class="timeline-list">
                ${visibleItems.map((item, i) => this._renderItem(item, i, dayStr))}
                ${visibleItems.length < items.length ? html`
                  <div class="load-more-wrap">
                    <button class="load-more-btn" @click=${() => this._showMore(dayStr, items.length)}>
                      ${t("notifications.history.loadMore")} · ${visibleItems.length}/${items.length}
                    </button>
                  </div>
                ` : ""}
              </div>
            ` : ""}
          </div>
        `;
      })}
    `;
  }
}

if (!customElements.get("ha-history-timeline")) {
  customElements.define("ha-history-timeline", HistoryTimeline);
}
