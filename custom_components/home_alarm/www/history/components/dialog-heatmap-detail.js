export {};

import { getLit, formatDate, formatTime, formatAvgDays } from "../utils.js?v=13";

const { LitElement, html, css } = getLit();

// ─────────────────────────────────────────────────────────────────────────────
// Heatmap detail dialog — mobile bottom sheet showing sensor detail
// Mirrors the inline detail panel in tab-heatmap.js for narrow screens.
// ─────────────────────────────────────────────────────────────────────────────

class HistoryHeatmapDetailDialog extends LitElement {
  static properties = {
    open:       { type: Boolean },
    sensorId:   { type: String },
    sensorName: { type: String },
    stats:      { attribute: false },     // sensor_stats entry or null
    rangeData:  { attribute: false },     // array of activity entries in range
    narrow:     { type: Boolean },
    t:          { attribute: false },
    language:   { type: String },
    clockFormat:{ type: String },
    hass:       { attribute: false },
  };

  static styles = css`
    :host { display: block; }

    .dialog {
      background: var(--history-panel-bg, var(--bg-surface));
      color: var(--history-text, var(--text-primary));
      border-radius: 16px 16px 0 0;
      width: 100vw;
      max-width: 100vw;
      max-height: 70vh;
      overflow-y: auto;
      box-shadow: var(--history-card-shadow, 0 -4px 24px rgba(0,0,0,0.3));
    }

    /* On desktop (non-narrow) render as a centered card */
    :host(:not([narrow])) .dialog {
      border-radius: 12px;
      width: 380px;
      max-width: 96vw;
      max-height: 80vh;
    }

    /* ── Header ── */
    .dialog-header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      padding: 16px 18px 10px;
      border-bottom: 1px solid var(--history-section-border, var(--border-soft));
      position: sticky;
      top: 0;
      background: var(--history-panel-bg, var(--bg-surface));
      z-index: 1;
    }
    .detail-title {
      font-size: 16px;
      font-weight: 600;
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }
    .anomaly-badge {
      font-size: 11px;
      padding: 2px 7px;
      border-radius: 10px;
      background: var(--history-event-triggered, var(--warning-color, #ff9800));
      color: white;
    }
    .close-btn {
      background: none;
      border: none;
      font-size: 20px;
      cursor: pointer;
      color: var(--history-text-muted, var(--text-muted));
      padding: 0 4px;
      line-height: 1;
      flex: 0 0 auto;
    }

    /* ── Body ── */
    .dialog-body { padding: 14px 18px 24px; }
    .detail-grid {
      display: grid;
      grid-template-columns: auto 1fr;
      gap: 7px 14px;
      font-size: 14px;
    }
    .detail-key {
      font-weight: 500;
      color: var(--history-text, var(--text-primary));
      white-space: nowrap;
    }
    .detail-val { color: var(--history-text-muted, var(--text-muted)); }

    .section-title {
      font-size: 12px;
      font-weight: 600;
      color: var(--history-text-muted, var(--text-muted));
      text-transform: uppercase;
      letter-spacing: 0.05em;
      margin: 14px 0 6px;
    }
    .sb-row {
      display: flex;
      justify-content: space-between;
      font-size: 13px;
      padding: 4px 0;
      border-bottom: 1px solid var(--history-section-border, var(--border-soft));
    }
    .sb-row:last-child { border-bottom: none; }
    .sb-label { color: var(--history-text-muted, var(--text-muted)); }
    .sb-count { font-weight: 500; }

    :host-context([data-history-theme="barebones"]) .dialog {
      box-shadow: none !important;
    }
  `;

  _close() {
    this.dispatchEvent(new CustomEvent("close-detail", { bubbles: true, composed: true }));
  }

  render() {
    if (!this.open) return html``;
    const t = this.t || ((key) => key);

    const stats     = this.stats ?? null;
    const rangeData = this.rangeData ?? [];
    const hasAnomaly = !!stats?.last_alert_ts;

    // State breakdown
    const stateCounts = {};
    for (const e of rangeData) {
      const st = e.state ?? e.event ?? "other";
      stateCounts[st] = (stateCounts[st] ?? 0) + 1;
    }
    const stateEntries = Object.entries(stateCounts).sort((a, b) => b[1] - a[1]);

    const activeDays = new Set(rangeData.map(e => e._day ?? formatDate(e.ts, {
      timeZone: this.hass?.config?.time_zone,
    }))).size;

    return html`
      <div class="dialog">
        <div class="dialog-header">
          <div class="detail-title">
            <span>${this.sensorName ?? this.sensorId}</span>
            ${hasAnomaly ? html`<span class="anomaly-badge">⚠ ${t("history.heatmap.anomaly")}</span>` : ""}
          </div>
          <button class="close-btn" @click=${this._close} title=${t("common.close")}>✕</button>
        </div>

        <div class="dialog-body">
          <div class="detail-grid">
            ${stats?.last_seen ? html`
              <span class="detail-key">${t("history.heatmap.lastSeen")}</span>
              <span class="detail-val">${formatDate(stats.last_seen, {
                language: this.language,
                timeZone: this.hass?.config?.time_zone,
              })} ${formatTime(stats.last_seen, {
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
              <span class="detail-val">
                ${stats.pattern}${stats.pattern_confidence != null
                  ? ` (${Math.round(stats.pattern_confidence * 100)}%)`
                  : ""}
              </span>
            ` : ""}
            <span class="detail-key">${t("history.heatmap.activeDays")}</span>
            <span class="detail-val">${t("history.heatmap.inRange", { count: activeDays })}</span>
            <span class="detail-key">${t("history.heatmap.totalEvents")}</span>
            <span class="detail-val">${rangeData.length}</span>
          </div>

          ${stateEntries.length > 0 ? html`
            <div class="section-title">${t("history.heatmap.stateBreakdown")}</div>
            ${stateEntries.map(([st, cnt]) => html`
              <div class="sb-row">
                <span class="sb-label">${st}</span>
                <span class="sb-count">${cnt}</span>
              </div>
            `)}
          ` : ""}
        </div>
      </div>
    `;
  }
}

customElements.define("ha-history-heatmap-detail-dialog", HistoryHeatmapDetailDialog);
