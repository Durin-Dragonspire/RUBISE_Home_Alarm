export {};

import { getLit, formatContextLabel, formatDuration, formatModeLabel } from "../utils.js?v=13";

const { LitElement, html, css } = getLit();

// ─────────────────────────────────────────────────────────────────────────────
// Replay dialog — RAF-based event playback for trigger and session replays
// On desktop: centered modal (max 600px). On mobile/narrow: bottom sheet.
// ─────────────────────────────────────────────────────────────────────────────

class HistoryReplayDialog extends LitElement {
  static properties = {
    open:          { type: Boolean },
    events:        { attribute: false },   // [{ t, label, zone, ctx }]
    mode:          { type: String },
    initialSensor: { type: String },
    startDate:     { type: String },
    narrow:        { type: Boolean },
    t:             { attribute: false },
    language:      { type: String },
    _playing:      { state: true },
    _speed:        { state: true },
    _currentTime:  { state: true },
    _firedUpTo:    { state: true },
    _seeking:      { state: true },
  };

  static styles = css`
    :host { display: block; }

    .dialog {
      background: var(--history-panel-bg, var(--bg-surface));
      color: var(--history-text, var(--text-primary));
      border-radius: 12px;
      width: 580px;
      max-width: 98vw;
      max-height: 85vh;
      display: flex;
      flex-direction: column;
      overflow: hidden;
      box-shadow: var(--history-card-shadow, 0 8px 32px rgba(0,0,0,0.4));
    }

    /* Mobile / narrow: bottom sheet */
    :host([narrow]) .dialog {
      width: 100vw;
      max-width: 100vw;
      max-height: 90vh;
      border-radius: 16px 16px 0 0;
    }

    /* ── Header ── */
    .dialog-header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      padding: 16px 18px 10px;
      border-bottom: 1px solid var(--history-section-border, var(--border-soft));
    }
    .replay-title {
      font-size: 16px;
      font-weight: 600;
    }
    .replay-subtitle {
      font-size: 13px;
      color: var(--history-text-muted, var(--text-muted));
      margin-top: 2px;
    }
    .close-btn {
      background: none;
      border: none;
      color: var(--history-text-muted, var(--text-muted));
      font-size: 20px;
      cursor: pointer;
      padding: 0 4px;
      line-height: 1;
      flex: 0 0 auto;
    }

    /* ── Controls ── */
    .controls {
      padding: 12px 18px;
      border-bottom: 1px solid var(--history-section-border, var(--border-soft));
    }
    .ctrl-row {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }
    .play-btn {
      font-size: 18px;
      width: 36px; height: 36px;
      border-radius: 50%;
      border: none;
      background: var(--history-control-active-bg, var(--accent));
      color: white;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      flex: 0 0 auto;
    }
    .speed-group {
      display: flex;
      gap: 4px;
    }
    .speed-btn {
      padding: 5px 10px;
      border-radius: 4px;
      border: 1px solid var(--history-control-border, var(--border-soft));
      background: var(--history-control-bg, transparent);
      color: var(--history-text, var(--text-primary));
      font-size: 12px;
      cursor: pointer;
    }
    .speed-btn.active {
      background: var(--history-control-active-bg, var(--accent));
      border-color: var(--history-control-active-border, var(--accent-border));
      color: var(--history-control-active-text, white);
    }
    .time-label {
      margin-left: auto;
      font-size: 14px;
      font-weight: 500;
      font-variant-numeric: tabular-nums;
      color: var(--history-text-muted, var(--text-muted));
    }
    .slider-row { margin-top: 10px; }
    input[type="range"] {
      width: 100%;
      accent-color: var(--history-accent, var(--accent));
      cursor: pointer;
      height: 20px;     /* larger touch target */
    }

    /* ── Event list ── */
    .events-list {
      flex: 1;
      overflow-y: auto;
      padding: 4px 0;
    }
    .event-row {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 18px;
      font-size: 13px;
      opacity: 0.3;
      border-bottom: 1px solid var(--history-section-border, var(--border-soft));
      transition: opacity 0.25s, background 0.2s;
      min-height: 44px;
    }
    .event-row:last-child { border-bottom: none; }
    .event-row.fired {
      opacity: 1;
    }
    .event-row.pulse {
      animation: pulse-row 0.4s ease-out;
    }
    @keyframes pulse-row {
      0%   { background: var(--history-accent-soft, var(--accent-soft)); }
      100% { background: transparent; }
    }
    .ev-time {
      font-size: 12px;
      color: var(--history-text-muted, var(--text-muted));
      flex: 0 0 auto;
      min-width: 42px;
    }
    .ev-label { flex: 1; font-weight: 500; }
    .ev-zone { font-size: 12px; color: var(--history-text-muted, var(--text-muted)); }
    .ctx-badge {
      font-size: 11px;
      padding: 2px 7px;
      border-radius: 10px;
      color: white;
      flex: 0 0 auto;
    }
    .ctx-instant   { background: var(--history-event-alarm, #e53935); }
    .ctx-triggered { background: var(--history-event-triggered, #f97316); }

    .no-events {
      padding: 20px 18px;
      color: var(--history-text-muted, var(--text-muted));
      font-size: 14px;
      text-align: center;
    }

    :host-context([data-history-theme="barebones"]) .dialog,
    :host-context([data-history-theme="barebones"]) .event-row,
    :host-context([data-history-theme="barebones"]) .play-btn,
    :host-context([data-history-theme="barebones"]) .speed-btn {
      animation: none !important;
      transition: none !important;
      box-shadow: none !important;
    }
  `;

  constructor() {
    super();
    this._playing     = false;
    this._speed       = 1;
    this._currentTime = 0;
    this._firedUpTo   = -1;
    this._seeking     = false;
    this._rafId       = null;
    this._lastRafTs   = null;
  }

  get _duration() {
    const evts = this.events ?? [];
    if (!evts.length) return 1;
    return Math.max(evts[evts.length - 1]?.t ?? 1, 1);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._stopRaf();
  }

  updated(changedProps) {
    // Reset when new events arrive (dialog opened with new replay)
    if (changedProps.has("events") || changedProps.has("open")) {
      this._stopRaf();
      this._playing     = false;
      this._currentTime = 0;
      this._firedUpTo   = -1;
      this._seeking     = false;
    }
  }

  _stopRaf() {
    if (this._rafId !== null) {
      cancelAnimationFrame(this._rafId);
      this._rafId     = null;
      this._lastRafTs = null;
    }
  }

  _play() {
    if (this._currentTime >= this._duration) {
      // Rewind and play
      this._currentTime = 0;
      this._firedUpTo   = -1;
    }
    this._playing   = true;
    this._lastRafTs = performance.now();
    this._rafId     = requestAnimationFrame(ts => this._tick(ts));
  }

  _pause() {
    this._playing = false;
    this._stopRaf();
  }

  _tick(rafTs) {
    const delta        = (rafTs - this._lastRafTs) / 1000;
    this._lastRafTs    = rafTs;
    this._currentTime  = Math.min(this._currentTime + delta * this._speed, this._duration);

    this._applyFiredState(false);

    if (this._currentTime < this._duration && this._playing) {
      this._rafId = requestAnimationFrame(ts => this._tick(ts));
    } else if (this._currentTime >= this._duration) {
      this._playing = false;
      this._rafId   = null;
    }
    this.requestUpdate();
  }

  _applyFiredState(isSeeking) {
    const evts = this.events ?? [];
    const lastFired = this._firedUpTo;
    let newFired = lastFired;
    for (let i = this._firedUpTo + 1; i < evts.length; i++) {
      if (evts[i].t <= this._currentTime) {
        newFired = i;
      } else {
        break;
      }
    }
    if (newFired !== this._firedUpTo && !isSeeking) {
      // Pulse animation: add class to newly fired rows
      this.updateComplete.then(() => {
        const rows = this.renderRoot.querySelectorAll(".event-row");
        for (let i = lastFired + 1; i <= newFired && i < rows.length; i++) {
          rows[i].classList.add("pulse");
          setTimeout(() => rows[i]?.classList.remove("pulse"), 500);
          // Auto-scroll newest fired into view
          if (i === newFired) {
            rows[i].scrollIntoView({ block: "nearest", behavior: "smooth" });
          }
        }
      });
    }
    this._firedUpTo = newFired;
  }

  _seek(e) {
    this._pause();
    this._seeking     = true;
    const ratio       = Number(e.target.value) / 10000;
    this._currentTime = ratio * this._duration;
    this._firedUpTo   = -1;
    this._applyFiredState(true);
    this._seeking = false;
    this.requestUpdate();
  }

  _togglePlay() {
    if (this._playing) this._pause(); else this._play();
  }

  _close() {
    this._pause();
    this.dispatchEvent(new CustomEvent("close-replay", { bubbles: true, composed: true }));
  }

  _sliderValue() {
    return Math.round((this._currentTime / this._duration) * 10000);
  }

  render() {
    if (!this.open) return html``;
    const t = this.t || ((key) => key);
    const evts     = this.events ?? [];
    const subtitle = [
      this.mode ? formatModeLabel(this.mode, t) : null,
      this.initialSensor || null,
      this.startDate || null,
    ].filter(Boolean).join(" — ");

    return html`
      <div class="dialog">
        <!-- Header -->
        <div class="dialog-header">
          <div>
            <div class="replay-title">🔴 ${t("history.replay.title")}</div>
            ${subtitle ? html`<div class="replay-subtitle">${subtitle}</div>` : ""}
          </div>
          <button class="close-btn" @click=${this._close} title=${t("history.replay.stop")}>⏹</button>
        </div>

        <!-- Controls -->
        <div class="controls">
          <div class="ctrl-row">
            <button class="play-btn" aria-label=${t("history.timeline.replay")} aria-pressed=${this._playing}
              @click=${this._togglePlay}>
              ${this._playing ? "⏸" : "▶"}
            </button>
            <div class="speed-group">
              ${[1, 2, 5, 10].map(s => html`
                <button
                  class="speed-btn ${this._speed === s ? "active" : ""}"
                  aria-pressed=${this._speed === s}
                  @click=${() => { this._speed = s; }}
                >${s}×</button>
              `)}
            </div>
            <span class="time-label">${formatDuration(this._currentTime)}</span>
          </div>
          <div class="slider-row">
            <input
              type="range"
              min="0" max="10000"
              aria-label=${t("history.replay.title")}
              aria-valuetext=${formatDuration(this._currentTime)}
              .value=${String(this._sliderValue())}
              @input=${this._seek}
            >
          </div>
        </div>

        <!-- Event list -->
        <div class="events-list">
          ${evts.length === 0 ? html`<div class="no-events">${t("history.replay.noEvents")}</div>` : ""}
          ${evts.map((ev, i) => {
            const fired    = i <= this._firedUpTo;
            const ctxClass = ev.ctx === "instant" ? "ctx-instant"
                           : ev.ctx === "triggered" ? "ctx-triggered" : "";
            // Offset from start as HH:MM:SS style for display
            const mins = Math.floor(ev.t / 60);
            const secs = Math.floor(ev.t % 60);
            const timeStr = `+${mins}:${String(secs).padStart(2, "0")}`;

            return html`
              <div class="event-row ${fired ? "fired" : ""}">
                <span class="ev-time">${timeStr}</span>
                <span class="ev-label">${ev.label}</span>
                ${ev.zone ? html`<span class="ev-zone">${ev.zone}</span>` : ""}
                ${ev.ctx ? html`<span class="ctx-badge ${ctxClass}">${formatContextLabel(ev.ctx, t)}</span>` : ""}
              </div>
            `;
          })}
        </div>
      </div>
    `;
  }
}

customElements.define("ha-history-replay-dialog", HistoryReplayDialog);
