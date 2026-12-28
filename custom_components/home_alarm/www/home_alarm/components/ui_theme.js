export {};

import { getLit } from "../utils.js?v=34";

// ─────────────────────────────────────────────────────────────
// RUBISE Home Alarm — shared visual foundation for the config panel.
//
// Every panel, menu and dialog builds on the same tokens so the whole
// configuration surface reads as one product. All tokens derive from Home
// Assistant theme variables, so light/dark (and custom HA themes) are
// honoured automatically. Nothing in here hardcodes a theme-specific color:
// tints are produced with color-mix() against transparent or the surface.
//
// Usage (inside a Lit component):
//   import { rubiseStyles } from "./ui_theme.js?v=7";
//   static styles = rubiseStyles(css`...component-specific rules...`);
//
// The helpers are lazy because panel.js only back-fills window.css after
// it has acquired Lit from Home Assistant.
// ─────────────────────────────────────────────────────────────

let tokensCache = null;
let baseCache = null;

export function rubiseTokens() {
  if (tokensCache) return tokensCache;
  const { css } = getLit();
  tokensCache = css`
    :host {
      /* Surfaces */
      --rubise-page-bg: var(--primary-background-color);
      --rubise-surface: var(--card-background-color, var(--ha-card-background, var(--primary-background-color)));
      --rubise-surface-2: var(--secondary-background-color, color-mix(in srgb, var(--primary-text-color) 5%, var(--rubise-surface)));
      --rubise-surface-inset: color-mix(in srgb, var(--primary-text-color) 4%, var(--rubise-surface));
      --rubise-surface-hover: color-mix(in srgb, var(--primary-text-color) 7%, var(--rubise-surface));

      /* Borders */
      --rubise-border: var(--divider-color, color-mix(in srgb, var(--primary-text-color) 12%, transparent));
      --rubise-border-soft: color-mix(in srgb, var(--rubise-border) 70%, transparent);
      --rubise-border-strong: color-mix(in srgb, var(--primary-text-color) 22%, transparent);

      /* Text */
      --rubise-text: var(--primary-text-color);
      --rubise-text-2: var(--secondary-text-color);
      --rubise-text-3: var(--disabled-text-color, color-mix(in srgb, var(--primary-text-color) 45%, transparent));

      /* Semantic colors */
      --rubise-accent: var(--primary-color);
      --rubise-on-accent: var(--text-primary-color, #fff);
      --rubise-success: var(--success-color, #43a047);
      --rubise-warning: var(--warning-color, #fb8c00);
      --rubise-danger: var(--error-color, #e53935);
      --rubise-info: var(--info-color, var(--primary-color));

      /* Semantic tints (readable on both light and dark surfaces) */
      --rubise-accent-tint: color-mix(in srgb, var(--rubise-accent) 13%, transparent);
      --rubise-accent-tint-strong: color-mix(in srgb, var(--rubise-accent) 22%, transparent);
      --rubise-success-tint: color-mix(in srgb, var(--rubise-success) 14%, transparent);
      --rubise-warning-tint: color-mix(in srgb, var(--rubise-warning) 16%, transparent);
      --rubise-danger-tint: color-mix(in srgb, var(--rubise-danger) 14%, transparent);
      --rubise-info-tint: color-mix(in srgb, var(--rubise-info) 13%, transparent);
      --rubise-neutral-tint: color-mix(in srgb, var(--primary-text-color) 8%, transparent);

      /* Readable semantic text: pull the hue slightly toward the page text */
      /* Strong enough for small text: at least 4.5:1 on its tint, light and dark. */
      --rubise-success-text: color-mix(in srgb, var(--rubise-success) 66%, var(--primary-text-color));
      --rubise-warning-text: color-mix(in srgb, var(--rubise-warning) 52%, var(--primary-text-color));
      --rubise-danger-text: color-mix(in srgb, var(--rubise-danger) 70%, var(--primary-text-color));
      --rubise-info-text: color-mix(in srgb, var(--rubise-info) 68%, var(--primary-text-color));
      --rubise-accent-text: color-mix(in srgb, var(--rubise-accent) 68%, var(--primary-text-color));

      /* Shape */
      --rubise-radius-lg: var(--ha-card-border-radius, 12px);
      --rubise-radius-md: 10px;
      --rubise-radius-sm: 8px;
      --rubise-radius-xs: 6px;
      --rubise-radius-pill: 999px;

      /* Spacing scale */
      --rubise-space-1: 4px;
      --rubise-space-2: 8px;
      --rubise-space-3: 12px;
      --rubise-space-4: 16px;
      --rubise-space-5: 20px;
      --rubise-space-6: 24px;

      /* Typography */
      --rubise-font-family: var(--ha-font-family-body, var(--paper-font-body1_-_font-family, Roboto, "Noto", sans-serif));
      --rubise-font-page-title: 600 20px/1.25 var(--rubise-font-family);
      --rubise-font-card-title: 600 16px/1.3 var(--rubise-font-family);
      --rubise-font-body: 400 14px/1.45 var(--rubise-font-family);
      --rubise-font-label: 500 14px/1.35 var(--rubise-font-family);
      --rubise-font-meta: 400 12.5px/1.4 var(--rubise-font-family);
      --rubise-font-eyebrow: 600 11.5px/1.2 var(--rubise-font-family);

      /* Effects */
      --rubise-shadow-sm: 0 1px 2px color-mix(in srgb, #000 8%, transparent);
      --rubise-shadow-md: 0 6px 20px color-mix(in srgb, #000 14%, transparent);
      --rubise-focus-ring: 0 0 0 3px color-mix(in srgb, var(--rubise-accent) 32%, transparent);
      --rubise-transition: 150ms ease;

      /* Material button normalisation (HA buttons inside this panel) */
      --mdc-shape-small: var(--rubise-radius-sm);
      --mdc-typography-button-font-weight: 600;
      --mdc-typography-button-letter-spacing: 0.01em;
      --mdc-typography-button-text-transform: none;
      --mdc-typography-button-font-size: 13.5px;
    }
  `;
  return tokensCache;
}

export function rubiseBase() {
  if (baseCache) return baseCache;
  const { css } = getLit();
  baseCache = css`
    /* ── Layout ─────────────────────────────────────────────── */
    .rubise-page {
      display: grid;
      gap: var(--rubise-space-4);
      min-width: 0;
    }
    /* ── Cards ──────────────────────────────────────────────── */
    ha-card.rubise-card,
    .rubise-card {
      display: block;
      border-radius: var(--rubise-radius-lg);
      background: var(--rubise-surface);
      overflow: hidden;
      min-width: 0;
    }
    .rubise-card__header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--rubise-space-3);
      padding: var(--rubise-space-4) var(--rubise-space-5);
      border-bottom: 1px solid var(--rubise-border);
      min-width: 0;
    }
    .rubise-card__heading {
      display: flex;
      align-items: center;
      gap: var(--rubise-space-3);
      min-width: 0;
    }
    .rubise-card__title {
      font: var(--rubise-font-card-title);
      color: var(--rubise-text);
      overflow-wrap: anywhere;
    }
    .rubise-card__subtitle {
      font: var(--rubise-font-meta);
      color: var(--rubise-text-2);
      margin-top: 2px;
      overflow-wrap: anywhere;
    }
    .rubise-card__actions {
      display: flex;
      align-items: center;
      gap: var(--rubise-space-2);
      flex: 0 0 auto;
      flex-wrap: wrap;
      justify-content: flex-end;
    }
    .rubise-card__body {
      padding: var(--rubise-space-4) var(--rubise-space-5);
      display: grid;
      gap: var(--rubise-space-3);
      min-width: 0;
    }
    .rubise-card__footer {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: var(--rubise-space-2);
      flex-wrap: wrap;
      padding: var(--rubise-space-3) var(--rubise-space-5);
      border-top: 1px solid var(--rubise-border);
      background: var(--rubise-surface-inset);
    }
    @media (max-width: 640px) {
      .rubise-card__header,
      .rubise-card__body,
      .rubise-card__footer { padding-left: var(--rubise-space-4); padding-right: var(--rubise-space-4); }
    }

    /* ── Sections / eyebrows ────────────────────────────────── */
    .rubise-eyebrow {
      font: var(--rubise-font-eyebrow);
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--rubise-text-2);
    }
    .rubise-section { display: grid; gap: var(--rubise-space-3); min-width: 0; }
    .rubise-section__head {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: var(--rubise-space-3);
      min-width: 0;
    }
    .rubise-section__title {
      font: var(--rubise-font-card-title);
      color: var(--rubise-text);
    }
    .rubise-section__description {
      font: var(--rubise-font-meta);
      color: var(--rubise-text-2);
      margin-top: 2px;
    }

    /* ── Field rows (label left, control right) ─────────────── */
    .rubise-row {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      align-items: center;
      gap: var(--rubise-space-3) var(--rubise-space-4);
      padding: var(--rubise-space-3) var(--rubise-space-5);
      border-top: 1px solid var(--rubise-border);
      min-width: 0;
    }
    .rubise-row:first-child { border-top: 0; }
    .rubise-row__copy { min-width: 0; display: grid; gap: 2px; }
    .rubise-row__label {
      font: var(--rubise-font-label);
      color: var(--rubise-text);
      overflow-wrap: anywhere;
    }
    .rubise-row__hint {
      font: var(--rubise-font-meta);
      color: var(--rubise-text-2);
      overflow-wrap: anywhere;
    }
    .rubise-row__control {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: var(--rubise-space-2);
      min-width: 0;
    }
    @media (max-width: 640px) {
      .rubise-row { grid-template-columns: 1fr; padding-left: var(--rubise-space-4); padding-right: var(--rubise-space-4); }
      .rubise-row__control { justify-content: flex-start; }
    }

    /* ── Pills / status ─────────────────────────────────────── */
    .rubise-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      min-height: 24px;
      padding: 2px 10px;
      border-radius: var(--rubise-radius-pill);
      border: 1px solid transparent;
      background: var(--rubise-neutral-tint);
      color: var(--rubise-text-2);
      font-size: 12px;
      font-weight: 600;
      line-height: 1.2;
      white-space: nowrap;
    }
    .rubise-pill ha-icon { --mdc-icon-size: 14px; }
    .rubise-pill--accent { background: var(--rubise-accent-tint); color: var(--rubise-accent-text); }
    .rubise-pill--success { background: var(--rubise-success-tint); color: var(--rubise-success-text); }
    .rubise-pill--warning { background: var(--rubise-warning-tint); color: var(--rubise-warning-text); }
    .rubise-pill--danger { background: var(--rubise-danger-tint); color: var(--rubise-danger-text); }
    .rubise-pill--info { background: var(--rubise-info-tint); color: var(--rubise-info-text); }
    .rubise-pill--outline { background: transparent; border-color: var(--rubise-border); color: var(--rubise-text-2); }
    .rubise-pill--solid { color: var(--rubise-on-accent); }
    .rubise-pill--solid.rubise-pill--accent { background: var(--rubise-accent); }
    .rubise-pill--solid.rubise-pill--success { background: var(--rubise-success); }
    .rubise-pill--solid.rubise-pill--warning { background: var(--rubise-warning); }
    .rubise-pill--solid.rubise-pill--danger { background: var(--rubise-danger); }
    .rubise-pill--solid.rubise-pill--info { background: var(--rubise-info); }

    .rubise-dot {
      display: inline-block;
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--rubise-text-3);
      flex: 0 0 auto;
    }
    .rubise-dot--success { background: var(--rubise-success); }
    .rubise-dot--warning { background: var(--rubise-warning); }
    .rubise-dot--danger { background: var(--rubise-danger); }
    .rubise-dot--accent { background: var(--rubise-accent); }

    /* ── Icon badges ────────────────────────────────────────── */
    .rubise-icon-badge {
      width: 36px;
      height: 36px;
      border-radius: var(--rubise-radius-sm);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex: 0 0 auto;
      color: var(--rubise-accent-text);
      background: var(--rubise-accent-tint);
    }
    .rubise-icon-badge ha-icon { --mdc-icon-size: 20px; }
    .rubise-icon-badge--neutral { color: var(--rubise-text-2); background: var(--rubise-neutral-tint); }
    .rubise-icon-badge--success { color: var(--rubise-success-text); background: var(--rubise-success-tint); }
    .rubise-icon-badge--warning { color: var(--rubise-warning-text); background: var(--rubise-warning-tint); }
    .rubise-icon-badge--danger { color: var(--rubise-danger-text); background: var(--rubise-danger-tint); }

    /* ── Lists / interactive rows ───────────────────────────── */
    .rubise-list { display: grid; gap: var(--rubise-space-2); min-width: 0; }
    .rubise-item {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr) auto;
      align-items: center;
      gap: var(--rubise-space-3);
      padding: var(--rubise-space-3) var(--rubise-space-4);
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-md);
      background: var(--rubise-surface-inset);
      min-width: 0;
      transition: border-color var(--rubise-transition), background var(--rubise-transition);
    }
    .rubise-item--interactive { cursor: pointer; }
    .rubise-item--interactive:hover {
      border-color: color-mix(in srgb, var(--rubise-accent) 45%, var(--rubise-border));
      background: color-mix(in srgb, var(--rubise-accent) 6%, var(--rubise-surface-inset));
    }
    .rubise-item--interactive:focus-visible {
      outline: none;
      box-shadow: var(--rubise-focus-ring);
    }
    .rubise-item__copy { min-width: 0; display: grid; gap: 2px; }
    .rubise-item__title {
      font: var(--rubise-font-label);
      font-weight: 600;
      color: var(--rubise-text);
      overflow-wrap: anywhere;
    }
    .rubise-item__meta {
      font: var(--rubise-font-meta);
      color: var(--rubise-text-2);
      overflow-wrap: anywhere;
    }
    .rubise-item__trailing {
      display: flex;
      align-items: center;
      gap: var(--rubise-space-2);
      flex-wrap: wrap;
      justify-content: flex-end;
    }
    @media (max-width: 640px) {
      .rubise-item { grid-template-columns: auto minmax(0, 1fr); }
      .rubise-item__trailing { grid-column: 2; justify-content: flex-start; }
    }

    /* ── Stats ──────────────────────────────────────────────── */
    .rubise-stat {
      display: grid;
      gap: 2px;
      padding: var(--rubise-space-2) var(--rubise-space-3);
      border-radius: var(--rubise-radius-sm);
      background: var(--rubise-surface);
      border: 1px solid var(--rubise-border-soft);
      min-width: 0;
    }
    .rubise-stat__value {
      font-size: 20px;
      font-weight: 600;
      line-height: 1.15;
      color: var(--rubise-text);
      font-variant-numeric: tabular-nums;
    }
    .rubise-stat__label {
      font: var(--rubise-font-eyebrow);
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: var(--rubise-text-2);
      overflow-wrap: anywhere;
    }

    /* ── Empty state ────────────────────────────────────────── */
    .rubise-empty {
      display: grid;
      justify-items: center;
      text-align: center;
      gap: var(--rubise-space-2);
      padding: var(--rubise-space-6) var(--rubise-space-4);
      border: 1px dashed var(--rubise-border);
      border-radius: var(--rubise-radius-md);
      color: var(--rubise-text-2);
      font: var(--rubise-font-meta);
    }
    .rubise-empty ha-icon { --mdc-icon-size: 28px; color: var(--rubise-text-3); }
    .rubise-empty__title { font: var(--rubise-font-label); color: var(--rubise-text); }
    .rubise-empty--inline {
      justify-items: start;
      text-align: left;
      padding: var(--rubise-space-4);
    }

    /* ── Toolbars / actions ─────────────────────────────────── */
    .rubise-toolbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--rubise-space-2) var(--rubise-space-3);
      flex-wrap: wrap;
      min-width: 0;
    }
    .rubise-actions {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: var(--rubise-space-2);
      flex-wrap: wrap;
    }
    .rubise-chip-row {
      display: flex;
      flex-wrap: wrap;
      gap: var(--rubise-space-2);
      align-items: center;
    }
    .rubise-chip {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 8px 12px;
      border-radius: var(--rubise-radius-pill);
      border: 1px solid var(--rubise-border);
      background: var(--rubise-surface-inset);
      color: var(--rubise-text);
      cursor: pointer;
      font: inherit;
      font-size: 13px;
      font-weight: 600;
      line-height: 1.2;
      transition: border-color var(--rubise-transition), background var(--rubise-transition);
    }
    .rubise-chip ha-icon { --mdc-icon-size: 17px; color: var(--rubise-accent-text); }
    .rubise-chip:hover {
      border-color: color-mix(in srgb, var(--rubise-accent) 45%, var(--rubise-border));
      background: color-mix(in srgb, var(--rubise-accent) 8%, var(--rubise-surface-inset));
    }
    .rubise-chip:focus-visible { outline: none; box-shadow: var(--rubise-focus-ring); }
    .rubise-chip[aria-pressed="true"],
    .rubise-chip--active {
      border-color: color-mix(in srgb, var(--rubise-accent) 55%, var(--rubise-border));
      background: var(--rubise-accent-tint);
      color: var(--rubise-accent-text);
    }

    /* ── Native controls ────────────────────────────────────── */
    .rubise-select,
    select.ha-select,
    select.rubise-select {
      box-sizing: border-box;
      min-height: 42px;
      padding: 8px 36px 8px 12px;
      border: 1px solid var(--rubise-border);
      border-radius: var(--rubise-radius-xs);
      background-color: var(--rubise-surface-2);
      background-image: linear-gradient(45deg, transparent 50%, var(--rubise-text-2) 50%),
        linear-gradient(135deg, var(--rubise-text-2) 50%, transparent 50%);
      background-position: calc(100% - 18px) 50%, calc(100% - 13px) 50%;
      background-size: 5px 5px, 5px 5px;
      background-repeat: no-repeat;
      color: var(--rubise-text);
      font: inherit;
      font-size: 14px;
      cursor: pointer;
      appearance: none;
      -webkit-appearance: none;
    }
    .rubise-select:focus,
    select.ha-select:focus,
    select.rubise-select:focus {
      outline: none;
      border-color: var(--rubise-accent);
      box-shadow: 0 0 0 1px var(--rubise-accent);
    }
    .rubise-select:disabled,
    select.ha-select:disabled { opacity: 0.58; cursor: not-allowed; }

    textarea.rubise-textarea {
      box-sizing: border-box;
      width: 100%;
      min-height: 96px;
      padding: 10px 12px;
      border: 1px solid var(--rubise-border);
      border-radius: var(--rubise-radius-xs);
      background: var(--rubise-surface-2);
      color: var(--rubise-text);
      font: inherit;
      font-size: 14px;
      line-height: 1.4;
      resize: vertical;
    }
    textarea.rubise-textarea:focus {
      outline: none;
      border-color: var(--rubise-accent);
      box-shadow: 0 0 0 1px var(--rubise-accent);
    }

    /* ── Key / value ────────────────────────────────────────── */
    .rubise-kv {
      display: grid;
      grid-template-columns: minmax(0, auto) minmax(0, 1fr);
      gap: 6px var(--rubise-space-4);
      margin: 0;
      font: var(--rubise-font-meta);
    }
    .rubise-kv dt { color: var(--rubise-text-2); margin: 0; }
    .rubise-kv dd { color: var(--rubise-text); margin: 0; overflow-wrap: anywhere; }

    /* ── Text helpers ───────────────────────────────────────── */
    .rubise-muted { color: var(--rubise-text-2); }
    .rubise-mono {
      font-family: var(--code-font-family, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace);
      font-size: 12.5px;
    }
    .rubise-divider { border: 0; border-top: 1px solid var(--rubise-border); margin: 0; }
    .rubise-inline-note {
      display: flex;
      align-items: flex-start;
      gap: var(--rubise-space-2);
      padding: var(--rubise-space-2) var(--rubise-space-3);
      border-radius: var(--rubise-radius-sm);
      background: var(--rubise-neutral-tint);
      color: var(--rubise-text-2);
      font: var(--rubise-font-meta);
    }
    .rubise-inline-note ha-icon { --mdc-icon-size: 16px; flex: 0 0 auto; margin-top: 1px; }
    .rubise-inline-note--warning { background: var(--rubise-warning-tint); color: var(--rubise-warning-text); }
    .rubise-inline-note--danger { background: var(--rubise-danger-tint); color: var(--rubise-danger-text); }
    .rubise-inline-note--accent { background: var(--rubise-accent-tint); color: var(--rubise-accent-text); }

    /* ── Page header (one definition for every panel) ─────────── */
    .feature-header {
      display: grid;
      grid-template-columns: auto minmax(min(260px, 100%), 1fr) minmax(0, auto);
      align-items: center;
      gap: var(--rubise-space-3) var(--rubise-space-4);
      padding: var(--rubise-space-1) var(--rubise-space-1) var(--rubise-space-4);
      box-sizing: border-box;
      min-width: 0;
    }
    ha-card > .feature-header { padding: var(--rubise-space-5) var(--rubise-space-5) var(--rubise-space-4); }
    .feature-icon {
      width: 44px;
      height: 44px;
      border-radius: var(--rubise-radius-md);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: var(--rubise-accent-text);
      background: var(--rubise-accent-tint);
      flex: 0 0 auto;
    }
    .feature-icon ha-icon { --mdc-icon-size: 24px; }
    .feature-icon.danger { color: var(--rubise-danger-text); background: var(--rubise-danger-tint); }
    .feature-copy { min-width: 0; display: grid; gap: 2px; }
    .feature-copy h1 {
      margin: 0;
      font: var(--rubise-font-page-title);
      color: var(--rubise-text);
      overflow-wrap: anywhere;
    }
    .feature-subtitle {
      margin: 0;
      max-width: 72ch;
      font: var(--rubise-font-meta);
      color: var(--rubise-text-2);
      overflow-wrap: anywhere;
    }
    .header-actions {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: var(--rubise-space-2);
      flex-wrap: wrap;
      min-width: 0;
    }
    @media (max-width: 700px) {
      .feature-header { grid-template-columns: auto minmax(0, 1fr); }
      ha-card > .feature-header { padding: var(--rubise-space-4) var(--rubise-space-4) var(--rubise-space-3); }
      .header-actions { grid-column: 1 / -1; justify-content: flex-start; }
    }

    /* ── Dialogs (rubise-dialog) ─────────────────────────────── */
    rubise-dialog {
      --rubise-dialog-min-width: min(520px, 100%);
      --rubise-dialog-max-width: min(640px, 100%);
      --rubise-dialog-content-padding: var(--rubise-space-5);
    }
    .rubise-dialog-form {
      display: grid;
      gap: var(--rubise-space-4);
      min-width: 0;
    }
    .rubise-dialog-section {
      display: grid;
      gap: var(--rubise-space-3);
      min-width: 0;
    }
    .rubise-dialog-section__title {
      font: var(--rubise-font-eyebrow);
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--rubise-text-2);
      padding-top: var(--rubise-space-1);
    }
    .rubise-dialog-hint {
      font: var(--rubise-font-meta);
      color: var(--rubise-text-2);
    }
    .rubise-switch-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--rubise-space-3);
      padding: var(--rubise-space-2) 0;
      min-width: 0;
    }
    .rubise-switch-row__copy { min-width: 0; display: grid; gap: 2px; }

    /* Label above a native select; matches rubise-textfield labels (sentence case). */
    .rubise-select-label { display: grid; gap: 6px; min-width: 0; }
    .rubise-select-label > span { color: var(--rubise-text); font: var(--rubise-font-label); font-size: 13.5px; line-height: 1.3; }

    /* ── Fieldsets (grouped choices) ────────────────────────── */
    fieldset { border: 0; margin: 0; padding: 0; min-width: 0; }
    legend { padding: 0; margin: 0 0 var(--rubise-space-2); font: var(--rubise-font-label); color: var(--rubise-text); }

    /* ── Buttons ────────────────────────────────────────────── */
    /* rubise-button defaults to the accent color; danger variants recolor it. */
    rubise-button.rubise-danger, rubise-button.danger, rubise-button.danger-btn,
    rubise-button.delete-btn, rubise-button.remove-btn,
    ha-button.rubise-danger { --mdc-theme-primary: var(--rubise-danger); --mdc-theme-on-primary: #fff; }
    .rubise-icon-button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 36px;
      height: 36px;
      border-radius: var(--rubise-radius-sm);
      border: 1px solid transparent;
      background: transparent;
      color: var(--rubise-text-2);
      cursor: pointer;
      transition: background var(--rubise-transition), color var(--rubise-transition);
    }
    .rubise-icon-button ha-icon { --mdc-icon-size: 20px; }
    .rubise-icon-button:hover { background: var(--rubise-neutral-tint); color: var(--rubise-text); }
    .rubise-icon-button:focus-visible { outline: none; box-shadow: var(--rubise-focus-ring); }
    .rubise-icon-button:disabled { opacity: 0.5; cursor: not-allowed; }

    /* ── Alerts inside panels ───────────────────────────────── */
    ha-alert { display: block; }
    ha-alert.rubise-alert { --ha-alert-border-radius: var(--rubise-radius-sm); }
  `;
  return baseCache;
}

/**
 * Compose component styles on top of the shared foundation.
 * Accepts any number of CSSResult values (from the same `css` tag).
 */
export function rubiseStyles(...componentStyles) {
  return [rubiseTokens(), rubiseBase(), ...componentStyles.filter(Boolean)];
}
