export {};

import {
  getLit, rowKey,
  ACTION_ICONS,
  countLabel,
  formatDateTime,
  formatDateLabel,
  formatResultLabel,
  formatTime,
  formatUserActionLabel,
  groupByLocalDate,
} from "../utils.js?v=13";

const { LitElement, html, css } = getLit();

// ─────────────────────────────────────────────────────────────────────────────
// Users tab — user activity + PIN-attempt episode log
// ─────────────────────────────────────────────────────────────────────────────

// ── Episode builder ──────────────────────────────────────────────────────────
// Converts a flat list of entries (newest-first) into a mixed list of:
//   • regular entries (arm/disarm/set_pin/…)
//   • episode objects  { type:"episode", failures:[], rejected:[], lockout:entry|null }
//
// Rules (processed oldest-first):
//   failed_pin  → accumulate into open episode; OR fold into preceding episode
//                 if within its lockout time window (handles old code that didn't
//                 enforce lockout server-side)
//   locked_out  → close current episode (attach lockout entry), enter lockout state
//   locked      → attach to preceding episode if inLockout OR within its time window;
//                 otherwise treat as regular entry
//   anything else → close open episode (if any), then push as regular entry

function _parseLockDurationMs(details) {
  const m = (details ?? "").match(/(\d+)s/);
  return m ? parseInt(m[1], 10) * 1000 : 0;
}

// Returns true if entry `e` falls inside the lockout window of `ep`.
// Adds a 10 s trailing buffer to absorb server-side timing imprecision.
function _withinLockoutWindow(e, ep) {
  if (!ep?.lockout) return false;
  const lockMs = _parseLockDurationMs(ep.lockout.details);
  if (lockMs <= 0) return false;
  const lockStart = new Date(ep.lockout.ts).getTime();
  const eTs       = new Date(e.ts).getTime();
  return eTs >= lockStart - 500 && eTs <= lockStart + lockMs + 10_000;
}

function _buildItems(entries) {
  const chrono  = [...entries].reverse(); // oldest → newest
  const result  = [];
  let episode   = null;
  let inLockout = false;

  for (const e of chrono) {
    // Grab the most-recently-closed episode for time-window checks
    const lastEp = (result.length > 0 && result[result.length - 1].type === "episode")
      ? result[result.length - 1] : null;

    if (e.action === "failed_pin") {
      if (_withinLockoutWindow(e, lastEp)) {
        // Failure logged during an active lockout (e.g., old code path that didn't
        // enforce server-side lockout).  Fold into the episode as an extra failure so
        // that inLockout stays true and subsequent "locked" entries attach correctly.
        lastEp.failures.push(e);
      } else {
        inLockout = false;
        if (!episode) episode = { type: "episode", failures: [], rejected: [], lockout: null };
        episode.failures.push(e);
      }

    } else if (e.action === "locked_out") {
      if (!episode) episode = { type: "episode", failures: [], rejected: [], lockout: null };
      episode.lockout = e;
      result.push(episode);
      episode   = null;
      inLockout = true;

    } else if (e.action === "locked") {
      if ((inLockout && lastEp) || _withinLockoutWindow(e, lastEp)) {
        lastEp.rejected.push(e);
      } else {
        if (episode) { result.push(episode); episode = null; }
        result.push(e);
      }

    } else {
      inLockout = false;
      if (episode) { result.push(episode); episode = null; }
      result.push(e);
    }
  }

  if (episode) result.push(episode);       // unclosed (no lockout triggered yet)
  return result.reverse();                 // back to newest-first
}

// Parse "lockout #N, Xs" → human label e.g. "30 s" / "2 m"
function _lockDurationLabel(details) {
  const m = (details ?? "").match(/(\d+)s/);
  if (!m) return null;
  const s = parseInt(m[1], 10);
  return s >= 60 ? `${Math.round(s / 60)} m` : `${s} s`;
}

// Masked PIN: number of digits as dots (raw PIN is never stored)
function _pinMask(length) {
  const n = Math.max(1, Math.min(parseInt(length, 10) || 4, 12));
  return "●".repeat(n);
}

// ── Component ────────────────────────────────────────────────────────────────

class HistoryUsers extends LitElement {
  static properties = {
    hass:       { attribute: false },
    data:       { attribute: false },
    narrow:     { type: Boolean },
    t:          { attribute: false },
    language:   { type: String },
    clockFormat:{ type: String },
    search:      { type: String },
    _openDays:  { state: true },
    _openItems: { state: true },   // Set<key> — expanded episodes and entries
  };

  static styles = css`
    :host { display: block; }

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
    .chevron {
      margin-left: auto; font-size: 10px; color: var(--history-chevron, var(--text-muted));
      transition: transform 0.2s; opacity: 0.6;
    }
    .chevron.open { transform: rotate(90deg); color: var(--history-chevron-hover, var(--history-chevron, currentColor)); opacity: 1; }
    .day-header:hover .chevron { color: var(--history-chevron-hover, var(--history-chevron, currentColor)); }

    .entries-list {
      border: 1px solid var(--history-section-border, var(--border-soft));
      border-radius: 10px;
      background: var(--history-panel-bg, var(--bg-surface));
      overflow: hidden;
    }

    /* ── Regular entry row ─────────────────────── */
    .entry-row {
      display: flex; align-items: center; gap: 10px;
      padding: 11px 14px; border-bottom: 1px solid var(--sublist-border);
      min-height: 50px; flex-wrap: wrap; transition: background 0.15s;
    }
    .entry-row:hover { background: var(--nav-hover-bg); }
    .entry-row:last-child { border-bottom: none; }
    .entry-row.clickable { cursor: pointer; }

    .entry-time {
      font-size: 11px; color: var(--text-muted); flex: 0 0 auto;
      min-width: 52px; font-variant-numeric: tabular-nums; letter-spacing: 0.02em;
    }
    .icon-circle {
      width: 32px; height: 32px; border-radius: 50%;
      background: var(--icon-arm-bg); color: var(--icon-arm-c);
      display: flex; align-items: center; justify-content: center;
      font-size: 14px; flex: 0 0 auto;
      box-shadow: 0 0 7px var(--icon-arm-glow);
      border: 1px solid var(--icon-arm-border);
    }
    .icon-circle.episode-icon {
      background: var(--result-failure-bg); color: var(--result-failure-text);
      box-shadow: 0 0 7px var(--result-failure-border);
      border-color: var(--result-failure-border);
    }
    .icon-circle.correct-locked-icon {
      background: var(--ctx-alarm-bg); color: var(--ctx-alarm-text);
      box-shadow: 0 0 7px var(--ctx-alarm-border);
      border-color: var(--ctx-alarm-border);
    }
    .entry-user {
      font-size: 13px; font-weight: 600; color: var(--text-primary); flex: 0 0 auto;
    }
    .entry-user.unknown { color: var(--text-muted); font-style: italic; font-weight: 400; }
    .entry-action { font-size: 12px; color: var(--text-muted); flex: 1; }
    .result-badge {
      font-size: 10px; padding: 2px 9px; border-radius: 20px;
      font-weight: 600; flex: 0 0 auto;
      text-transform: uppercase; letter-spacing: 0.04em;
    }
    .result-badge.success {
      background: var(--result-success-bg); color: var(--result-success-text);
      border: 1px solid var(--result-success-border);
    }
    .result-badge.failure {
      background: var(--result-failure-bg); color: var(--result-failure-text);
      border: 1px solid var(--result-failure-border);
    }
    .result-badge.warn {
      background: var(--ctx-alarm-bg); color: var(--ctx-alarm-text);
      border: 1px solid var(--ctx-alarm-border);
    }
    .entry-details {
      width: 100%; padding-left: 72px; font-size: 11px;
      color: var(--text-muted); margin-top: 2px;
    }
    .expand-btn {
      font-size: 11px; color: var(--history-chevron, var(--text-muted));
      transition: transform 0.2s; padding: 0 2px; opacity: 0.6;
    }
    .expand-btn.open { transform: rotate(90deg); color: var(--history-chevron-hover, var(--history-chevron, currentColor)); opacity: 1; }
    .entry-row:hover .expand-btn { color: var(--history-chevron-hover, var(--history-chevron, currentColor)); }

    /* ── Entry expanded audit detail ──────────── */
    .entry-detail {
      width: 100%;
      padding: 8px 14px 10px 72px;
      border-top: 1px solid var(--sublist-border);
      background: var(--sublist-bg);
      font-size: 11px;
      color: var(--text-secondary);
      display: flex;
      flex-direction: column;
      gap: 3px;
    }
    .detail-row {
      display: flex; gap: 8px; align-items: baseline;
    }
    .detail-label {
      min-width: 76px; color: var(--text-muted); flex: 0 0 auto; font-weight: 600;
    }
    .detail-value { color: var(--text-primary); font-family: monospace; font-size: 11px; }

    /* ── Episode expanded detail ───────────────── */
    .episode-detail {
      width: 100%;
      padding: 8px 14px 10px 72px;
      border-top: 1px solid var(--sublist-border);
      background: var(--sublist-bg);
      font-size: 12px;
      color: var(--text-secondary);
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .ep-section-label {
      font-size: 10px; font-weight: 700; color: var(--text-muted);
      text-transform: uppercase; letter-spacing: 0.06em;
      margin-top: 6px; margin-bottom: 2px;
    }
    .ep-row {
      display: flex; align-items: center; gap: 8px;
    }
    .ep-time {
      font-size: 11px; color: var(--text-muted); min-width: 60px;
      font-variant-numeric: tabular-nums; flex: 0 0 auto;
    }
    .ep-pin {
      font-size: 11px; letter-spacing: 2px; color: var(--text-primary);
      flex: 0 0 auto; min-width: 50px;
    }
    .ep-user {
      font-size: 11px; font-weight: 600; color: var(--text-primary); flex: 0 0 auto;
      min-width: 60px;
    }
    .ep-action { font-size: 12px; color: var(--text-muted); flex: 1; }
    .ep-lockout {
      display: flex; align-items: center; gap: 6px;
      margin-top: 4px; padding-top: 6px;
      border-top: 1px solid var(--sublist-border);
      font-size: 11px; font-weight: 600;
      color: var(--result-failure-text);
    }
    .ep-rejected { opacity: 0.85; }
    .ep-correct-pin {
      font-size: 10px; padding: 1px 6px; border-radius: 10px; font-weight: 700;
      background: var(--ctx-alarm-bg); color: var(--ctx-alarm-text);
      border: 1px solid var(--ctx-alarm-border);
      flex: 0 0 auto;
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
      .entry-row {
        display: grid;
        grid-template-columns: 43px 26px minmax(0, auto) minmax(0, 1fr) auto auto;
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
      .entry-user {
        min-width: 0;
        max-width: 100%;
        font-size: 12.5px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        overflow-wrap: anywhere;
      }
      .entry-action {
        min-width: 0;
        font-size: 11.5px;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .result-badge {
        max-width: 92px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        padding: 1px 7px;
        font-size: 9.5px;
      }
      .expand-btn {
        font-size: 12px;
      }
      .entry-details {
        grid-column: 1 / -1;
        margin-top: 4px;
        min-width: 0;
        font-size: 10.5px;
      }
      .entry-details,
      .entry-detail,
      .episode-detail {
        grid-column: 1 / -1;
        padding-left: 0;
        overflow-wrap: anywhere;
      }
      .entry-detail,
      .episode-detail {
        padding: 9px 12px 10px;
        font-size: 11.5px;
      }
      .detail-row,
      .ep-row,
      .ep-lockout {
        flex-wrap: wrap;
      }
      .detail-label,
      .ep-time,
      .ep-user {
        min-width: 0;
      }
      .ep-time {
        font-size: 10.5px;
      }
      .ep-action {
        font-size: 11.5px;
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
      .entry-row {
        grid-template-columns: 41px 22px minmax(0, 1fr) auto;
        grid-template-rows: auto auto;
        gap: 1px 8px;
        padding: 8px 9px;
      }
      .entry-time {
        font-size: 10.5px;
        grid-row: 1 / 3;
      }
      .icon-circle {
        width: 22px;
        height: 22px;
        font-size: 10px;
        grid-row: 1 / 3;
      }
      .entry-user {
        grid-column: 3;
        font-size: 12.5px;
      }
      .entry-action {
        grid-column: 3;
        font-size: 11px;
      }
      .result-badge {
        grid-column: 4;
        grid-row: 1 / 3;
        max-width: 78px;
        align-self: center;
      }
      .expand-btn {
        display: none;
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

  _flattenData() {
    const all = [];
    for (const entries of Object.values(this.data ?? {})) all.push(...entries);
    // Numeric sort handles both second- and millisecond-precision ISO timestamps.
    // Rows arrive oldest first; reversing keeps the same second newest first too.
    all.reverse().sort((a, b) => new Date(b.ts).getTime() - new Date(a.ts).getTime());
    return all;
  }

  _getViewData() {
    const data = this.data ?? {};
    const query = String(this.search || "").trim().toLocaleLowerCase(this.language || undefined);
    const key = `${this.language || ""}\u0000${query}`;
    if (this._viewCache?.data === data && this._viewCache.key === key) {
      return this._viewCache.value;
    }

    const all = this._flattenData().filter(entry => !query || [entry.user_name, entry.user_id,
      entry.action, entry.result, entry.details]
      .some(value => String(value ?? "").toLocaleLowerCase(this.language || undefined).includes(query)));
    const grouped = groupByLocalDate(all, "ts");
    const itemsByDay = new Map();
    for (const [day, entries] of grouped) itemsByDay.set(day, _buildItems(entries));
    const value = { all, itemsByDay, dayKeys: [...itemsByDay.keys()] };
    this._viewCache = { data, key, value };
    return value;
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

  // ── Renderers ──────────────────────────────────────────────────────────────

  _renderEntry(entry) {
    const t = this.t || ((key) => key);
    const isCorrectPinLocked = entry.action === "locked" && entry.correct_pin_during_lockout;
    const icon  = ACTION_ICONS[entry.action] ?? "⚙️";
    const label = isCorrectPinLocked
      ? t("history.users.correctPinLockout")
      : formatUserActionLabel(entry.action, t);

    const prior    = entry.prior_failures;
    const userName = entry.user_name ?? entry.user_id;
    const key      = `entry:${entry.ts}:${entry.action}:${entry.user_id ?? ""}`;
    const expanded = this._openItems.has(key);

    const iconClass = isCorrectPinLocked ? "icon-circle correct-locked-icon" : "icon-circle";
    const badgeClass = isCorrectPinLocked ? "result-badge warn" : `result-badge ${entry.result}`;

    return html`
      <div class="entry-row clickable" role="button" tabindex="0" aria-expanded=${expanded}
        @click=${() => this._toggleItem(key)}
        @keydown=${e => rowKey(e, () => this._toggleItem(key))}>
        <span class="entry-time">${formatTime(entry.ts, this._timeOptions())}</span>
        <span class="${iconClass}">${icon}</span>
        <span class="entry-user ${userName ? "" : "unknown"}">${userName ?? t("history.users.unknown")}</span>
        <span class="entry-action">${label}</span>
        <span class="${badgeClass}">${isCorrectPinLocked ? formatResultLabel("blocked", t) : formatResultLabel(entry.result, t)}</span>
        <span class="expand-btn ${expanded ? "open" : ""}">▶</span>

        ${prior ? html`
          <div class="entry-details">
            ${t(prior === 1 ? "history.users.failedAttemptBefore" : "history.users.failedAttemptsBefore", { count: prior })}
          </div>
        ` : ""}

        ${expanded ? html`
          <div class="entry-detail" @click=${e => e.stopPropagation()}>
            <div class="detail-row">
              <span class="detail-label">${t("history.users.timestamp")}</span>
                <span class="detail-value">${formatDateTime(entry.ts, this._timeOptions())}</span>
            </div>
            ${entry.user_id ? html`
              <div class="detail-row">
                <span class="detail-label">${t("history.users.userId")}</span>
                <span class="detail-value">${entry.user_id}</span>
              </div>
            ` : ""}
            ${entry.details ? html`
              <div class="detail-row">
                <span class="detail-label">${t("history.users.details")}</span>
                <span class="detail-value">${entry.details}</span>
              </div>
            ` : ""}
            ${entry.pin_length ? html`
              <div class="detail-row">
                <span class="detail-label">${t("history.users.pinEntered")}</span>
                <span class="detail-value">${_pinMask(entry.pin_length)} (${t("history.users.digits", { count: entry.pin_length })})</span>
              </div>
            ` : ""}
            ${isCorrectPinLocked ? html`
              <div class="detail-row">
                <span class="detail-label">${t("history.users.note")}</span>
                <span class="detail-value">${t("history.users.validPinRejected")}</span>
              </div>
            ` : ""}
          </div>
        ` : ""}
      </div>
    `;
  }

  _renderEpisode(item, dayStr) {
    const t = this.t || ((key) => key);
    const firstTs    = item.failures[0]?.ts ?? item.lockout?.ts ?? "";
    const key        = `ep:${dayStr}:${firstTs}`;
    const expanded   = this._openItems.has(key);
    const count      = item.failures.length;
    const lockLabel  = item.lockout ? _lockDurationLabel(item.lockout.details) : null;
    const episodeNum = (() => {
      const m = (item.lockout?.details ?? "").match(/#(\d+)/);
      return m ? parseInt(m[1], 10) : null;
    })();

    return html`
      <div class="entry-row clickable" style="flex-wrap:wrap" role="button" tabindex="0" aria-expanded=${expanded}
        @click=${() => this._toggleItem(key)}
        @keydown=${e => rowKey(e, () => this._toggleItem(key))}>
        <span class="entry-time">${formatTime(firstTs, this._timeOptions())}</span>
        <span class="icon-circle episode-icon">🔐</span>
        <span class="entry-user unknown">${t("history.users.unknown")}</span>
        <span class="entry-action">
          ${t("history.users.pinFailures")}${episodeNum ? ` · ${t("history.users.episode", { number: episodeNum })}` : ""}
        </span>
        <span class="result-badge ${lockLabel ? "failure" : "warn"}">
          ${t(count === 1 ? "history.users.attemptSingular" : "history.users.attemptPlural", { count })}${lockLabel ? ` · ${t("history.users.lockedDuration", { duration: lockLabel })}` : ` · ${t("history.users.noLockout")}`}
        </span>
        <span class="expand-btn ${expanded ? "open" : ""}">▶</span>

        ${expanded ? html`
          <div class="episode-detail" @click=${e => e.stopPropagation()}>

            <div class="ep-section-label">${t("history.users.failedAttempts")}</div>
            ${item.failures.map(f => html`
              <div class="ep-row">
                <span class="ep-time">${formatTime(f.ts, this._timeOptions())}</span>
                <span class="ep-pin" title=${t("history.users.digits", { count: f.pin_length ?? 4 })}>${_pinMask(f.pin_length)}</span>
                <span class="ep-action">→ ${formatUserActionLabel(f.details, t)}</span>
              </div>
            `)}

            ${item.lockout ? html`
              <div class="ep-lockout">
                🔒 ${t("history.users.systemLocked")} · ${lockLabel}
                ${episodeNum ? html`<span style="font-weight:400;opacity:0.7">(${t("history.users.episode", { number: episodeNum })})</span>` : ""}
                <span style="font-weight:400;opacity:0.6;font-size:10px;margin-left:auto">${formatTime(item.lockout.ts, this._timeOptions())}</span>
              </div>
            ` : ""}

            ${item.rejected.length ? html`
              <div class="ep-section-label" style="margin-top:8px">${t("history.users.duringLockout")}</div>
              ${item.rejected.map(r => html`
                <div class="ep-row ep-rejected">
                  <span class="ep-time">${formatTime(r.ts, this._timeOptions())}</span>
                  <span class="ep-pin">${r.correct_pin_during_lockout ? _pinMask(r.pin_length) : "—"}</span>
                  ${r.user_name ? html`<span class="ep-user">${r.user_name}</span>` : ""}
                  <span class="ep-action">
                    ${r.correct_pin_during_lockout
                      ? t("history.users.correctPin")
                      : t("history.users.accessRejected")}
                    → ${formatUserActionLabel(r.details, t)}
                  </span>
                  ${r.correct_pin_during_lockout ? html`<span class="ep-correct-pin">${t("history.users.correctPinBadge")}</span>` : ""}
                </div>
              `)}
            ` : ""}

          </div>
        ` : ""}
      </div>
    `;
  }

  render() {
    const t = this.t || ((key) => key);
    const { all, itemsByDay, dayKeys } = this._getViewData();
    if (all.length === 0) {
      return html`<div class="empty">${t("history.users.noActivity")}</div>`;
    }

    const openDays = this._openDays ?? (dayKeys.length > 0 ? new Set([dayKeys[0]]) : new Set());

    return html`
      ${dayKeys.map(dayStr => {
        const items      = itemsByDay.get(dayStr) ?? [];
        const isOpen     = openDays.has(dayStr);

        return html`
          <div class="day-section">
            <button type="button" class="day-header" aria-expanded=${isOpen} @click=${() => this._toggleDay(dayStr, dayKeys)}>
              <span class="day-label">${formatDateLabel(dayStr + "T00:00:00", t, this._dateOptions())}</span>
              <span class="day-badge">${countLabel(items.length, "history.common.eventSingular", "history.common.eventPlural", t)}</span>
              <span class="chevron ${isOpen ? "open" : ""}">▶</span>
            </button>
            ${isOpen ? html`
              <div class="entries-list">
                ${items.map(item =>
                  item.type === "episode"
                    ? this._renderEpisode(item, dayStr)
                    : this._renderEntry(item)
                )}
              </div>
            ` : ""}
          </div>
        `;
      })}
    `;
  }
}

customElements.define("ha-history-users", HistoryUsers);
