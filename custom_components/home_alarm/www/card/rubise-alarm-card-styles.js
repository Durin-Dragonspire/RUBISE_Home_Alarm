export const CARD_CSS = `
:host {
  display: block;
  box-sizing: border-box;
  color: var(--primary-text-color, #f5f5f5);
}
* {
  box-sizing: border-box;
}
.sac-ha-card {
  display: block;
  overflow: visible;
  background: transparent;
  border: 0;
  box-shadow: none;
}
.sac-card {
  /* Surfaces step up in tone, as in Material 3: the card, then its controls,
     then a hovered control. Obsidian by default; a theme sets the accent and
     may bring surfaces of its own. Alarm states keep their own colours. */
  --sac-bg: #171317;
  --sac-panel: #262027;
  --sac-panel-hover: #322a33;
  --sac-card-border: #3a323b;
  --sac-border: #3a323b;
  --sac-border-strong: #7b6f7c;
  --sac-text: #faf8f5;
  --sac-muted: #cfc5cf;
  --sac-subtle: #b3a9b3;
  --sac-shadow: 0 1px 2px rgba(0, 0, 0, 0.32), 0 8px 24px rgba(0, 0, 0, 0.22);
  --sac-good: #8fe7c6;
  --sac-good-bg: #103c32;
  --sac-amber: #ffdc8c;
  --sac-amber-bg: #4d350f;
  --sac-alarm: #ffabb8;
  --sac-alarm-bg: #591428;
  --sac-info: #a8d1ff;
  --sac-info-bg: #182f4d;
  --sac-danger-fill: #d4293c;
  --sac-danger-fill-hover: #b51f33;
  --sac-on-danger: #ffffff;
  --sac-success: #34d399;
  --sac-warning: #f6b643;
  --sac-danger: #fb7185;
  --sac-error: #ef4444;
  --sac-accent: #fa3046;
  --sac-accent-text: #ffa3ad;
  --sac-accent-soft: rgba(250, 48, 70, 0.16);
  --sac-accent-strong: rgba(250, 48, 70, 0.28);
  --sac-accent-border: rgba(250, 48, 70, 0.50);
  --sac-radius-card: 28px;
  --sac-radius-panel: 16px;
  --sac-radius-pill: 999px;
  --sac-scale: 1;
  --sac-card-padding: clamp(14px, calc(var(--sac-scale) * 20px), 52px);
  --sac-card-gap: clamp(12px, calc(var(--sac-scale) * 16px), 42px);
  --sac-header-gap: clamp(10px, calc(var(--sac-scale) * 14px), 30px);
  --sac-brand-gap: clamp(10px, calc(var(--sac-scale) * 13px), 28px);
  --sac-header-icon-size: clamp(38px, calc(var(--sac-scale) * 46px), 88px);
  --sac-title-size: clamp(1.08rem, calc(var(--sac-scale) * 1.32rem), 2.2rem);
  --sac-subtitle-size: clamp(0.78rem, calc(var(--sac-scale) * 0.90rem), 1.25rem);
  --sac-pill-height: clamp(32px, calc(var(--sac-scale) * 36px), 58px);
  --sac-pill-padding: clamp(12px, calc(var(--sac-scale) * 14px), 24px);
  --sac-action-height: clamp(44px, calc(var(--sac-scale) * 56px), 104px);
  --sac-action-font-size: clamp(0.94rem, calc(var(--sac-scale) * 1.05rem), 1.58rem);
  --sac-action-gap: clamp(10px, calc(var(--sac-scale) * 14px), 32px);
  --sac-pin-height: clamp(38px, calc(var(--sac-scale) * 44px), 74px);
  --sac-key-size: clamp(42px, calc(var(--sac-scale) * 60px), 112px);
  --sac-key-gap: clamp(8px, calc(var(--sac-scale) * 12px), 26px);
  --sac-key-font-size: clamp(1.12rem, calc(var(--sac-scale) * 1.38rem), 2.2rem);
  --sac-activity-padding: clamp(12px, calc(var(--sac-scale) * 14px), 30px);
  --sac-activity-icon-size: clamp(36px, calc(var(--sac-scale) * 42px), 76px);
  --sac-card-max-width: clamp(340px, calc(var(--sac-scale) * 560px), 1180px);
  --sac-actions-width: min(100%, calc(var(--sac-scale) * 520px));
  width: 100%;
  max-width: var(--sac-card-max-width);
  margin: 0 auto;
  position: relative;
  container-type: inline-size;
  overflow: hidden;
  border: 1px solid var(--sac-card-border);
  border-radius: var(--sac-radius-card);
  background: var(--sac-bg);
  color: var(--sac-text);
  padding: var(--sac-card-padding);
  display: grid;
  gap: var(--sac-card-gap);
  box-shadow: var(--sac-shadow);
}
.sac-card > * {
  position: relative;
  z-index: 1;
}
.sac-card.sac-mode-light {
  --sac-bg: #ffffff;
  --sac-panel: #f7f4f1;
  --sac-panel-hover: #ece7e4;
  --sac-card-border: #e4dde0;
  --sac-border: #e4dde0;
  --sac-border-strong: #c9bfc4;
  --sac-text: #151215;
  --sac-muted: #625863;
  --sac-subtle: #776a72;
  --sac-shadow: 0 1px 2px rgba(21, 18, 21, 0.06), 0 6px 18px rgba(21, 18, 21, 0.06);
  --sac-good: #155b47;
  --sac-good-bg: #e0f4eb;
  --sac-amber: #744100;
  --sac-amber-bg: #fff0ca;
  --sac-alarm: #961128;
  --sac-alarm-bg: #ffe4ea;
  --sac-info: #224d79;
  --sac-info-bg: #e6f0fe;
  --sac-danger-fill: #bf2035;
  --sac-danger-fill-hover: #a21b2d;
  --sac-success: #047857;
  --sac-warning: #b45309;
  --sac-danger: #be123c;
  --sac-error: #dc2626;
}
.sac-theme-rubise.sac-mode-dark {
  --sac-accent: #fa3046;
  --sac-accent-text: #ffa3ad;
  --sac-accent-soft: rgba(250, 48, 70, 0.16);
  --sac-accent-strong: rgba(250, 48, 70, 0.28);
  --sac-accent-border: rgba(250, 48, 70, 0.50);
}
.sac-theme-rubise.sac-mode-light {
  --sac-accent: #bf2035;
  --sac-accent-text: #9b122b;
  --sac-accent-soft: rgba(191, 32, 53, 0.10);
  --sac-accent-strong: rgba(191, 32, 53, 0.18);
  --sac-accent-border: rgba(191, 32, 53, 0.40);
}
.sac-theme-blue.sac-mode-dark {
  --sac-accent: #20d9ff;
  --sac-accent-text: #a8f2ff;
  --sac-accent-soft: rgba(32, 217, 255, 0.16);
  --sac-accent-strong: rgba(32, 217, 255, 0.28);
  --sac-accent-border: rgba(32, 217, 255, 0.50);
}
.sac-theme-blue.sac-mode-light {
  --sac-accent: #0284c7;
  --sac-accent-text: #075985;
  --sac-accent-soft: rgba(2, 132, 199, 0.10);
  --sac-accent-strong: rgba(2, 132, 199, 0.18);
  --sac-accent-border: rgba(2, 132, 199, 0.40);
}
.sac-theme-noir.sac-mode-dark {
  --sac-accent: #d4d8df;
  --sac-accent-text: #ffffff;
  --sac-accent-soft: rgba(212, 216, 223, 0.16);
  --sac-accent-strong: rgba(212, 216, 223, 0.28);
  --sac-accent-border: rgba(212, 216, 223, 0.50);
}
.sac-theme-noir.sac-mode-light {
  --sac-accent: #111827;
  --sac-accent-text: #111827;
  --sac-accent-soft: rgba(17, 24, 39, 0.10);
  --sac-accent-strong: rgba(17, 24, 39, 0.18);
  --sac-accent-border: rgba(17, 24, 39, 0.40);
}
.sac-theme-red.sac-mode-dark {
  --sac-accent: #fb7185;
  --sac-accent-text: #fecdd3;
  --sac-accent-soft: rgba(251, 113, 133, 0.16);
  --sac-accent-strong: rgba(251, 113, 133, 0.28);
  --sac-accent-border: rgba(251, 113, 133, 0.50);
}
.sac-theme-red.sac-mode-light {
  --sac-accent: #e11d48;
  --sac-accent-text: #9f1239;
  --sac-accent-soft: rgba(225, 29, 72, 0.10);
  --sac-accent-strong: rgba(225, 29, 72, 0.18);
  --sac-accent-border: rgba(225, 29, 72, 0.40);
}
.sac-theme-gold.sac-mode-dark {
  --sac-accent: #fbbf24;
  --sac-accent-text: #fde68a;
  --sac-accent-soft: rgba(251, 191, 36, 0.16);
  --sac-accent-strong: rgba(251, 191, 36, 0.28);
  --sac-accent-border: rgba(251, 191, 36, 0.50);
}
.sac-theme-gold.sac-mode-light {
  --sac-accent: #b45309;
  --sac-accent-text: #78350f;
  --sac-accent-soft: rgba(180, 83, 9, 0.10);
  --sac-accent-strong: rgba(180, 83, 9, 0.18);
  --sac-accent-border: rgba(180, 83, 9, 0.40);
}
.sac-theme-green.sac-mode-dark {
  --sac-accent: #34d399;
  --sac-accent-text: #bbf7d0;
  --sac-accent-soft: rgba(52, 211, 153, 0.16);
  --sac-accent-strong: rgba(52, 211, 153, 0.28);
  --sac-accent-border: rgba(52, 211, 153, 0.50);
}
.sac-theme-green.sac-mode-light {
  --sac-accent: #15803d;
  --sac-accent-text: #14532d;
  --sac-accent-soft: rgba(21, 128, 61, 0.10);
  --sac-accent-strong: rgba(21, 128, 61, 0.18);
  --sac-accent-border: rgba(21, 128, 61, 0.40);
}
.sac-theme-pink.sac-mode-dark {
  --sac-accent: #f472b6;
  --sac-accent-text: #fbcfe8;
  --sac-accent-soft: rgba(244, 114, 182, 0.16);
  --sac-accent-strong: rgba(244, 114, 182, 0.28);
  --sac-accent-border: rgba(244, 114, 182, 0.50);
}
.sac-theme-pink.sac-mode-light {
  --sac-accent: #db2777;
  --sac-accent-text: #831843;
  --sac-accent-soft: rgba(219, 39, 119, 0.10);
  --sac-accent-strong: rgba(219, 39, 119, 0.18);
  --sac-accent-border: rgba(219, 39, 119, 0.40);
}
/* Merlot and gold: the one theme with surfaces of its own. Royal Merlot with
   Parchment text and a gold accent in dark mode, Parchment with Merlot in light. */
.sac-theme-merlot.sac-mode-dark {
  --sac-bg: #300712;
  --sac-panel: #47101f;
  --sac-panel-hover: #58162a;
  --sac-card-border: #6a2638;
  --sac-border: #6a2638;
  --sac-border-strong: #b07e84;
  --sac-text: #fff4dc;
  --sac-muted: #e8cdbb;
  --sac-subtle: #dbbcab;
  --sac-accent: #ffdc78;
  --sac-accent-text: #ffe7b0;
  --sac-accent-soft: rgba(255, 220, 120, 0.14);
  --sac-accent-strong: rgba(255, 220, 120, 0.26);
  --sac-accent-border: rgba(255, 220, 120, 0.46);
}
.sac-theme-merlot.sac-mode-light {
  --sac-bg: #fffbf0;
  --sac-panel: #fbebcb;
  --sac-panel-hover: #f4dbad;
  --sac-card-border: #e3cda4;
  --sac-border: #e3cda4;
  --sac-border-strong: #9c7b62;
  --sac-text: #2a0510;
  --sac-muted: #64423c;
  --sac-subtle: #6e4b44;
  --sac-accent: #440818;
  --sac-accent-text: #440818;
  --sac-accent-soft: rgba(68, 8, 24, 0.10);
  --sac-accent-strong: rgba(68, 8, 24, 0.18);
  --sac-accent-border: rgba(68, 8, 24, 0.40);
}
.sac-card.sac-functional-controls {
  --sac-control-accent: #7cc4ff;
  --sac-control-accent-text: #a8d1ff;
  --sac-control-accent-soft: rgba(124, 196, 255, 0.14);
  --sac-control-accent-strong: rgba(124, 196, 255, 0.24);
  --sac-control-accent-border: rgba(124, 196, 255, 0.45);
}
.sac-card.sac-functional-controls.sac-mode-light {
  --sac-control-accent: #1d6fb8;
  --sac-control-accent-text: #224d79;
  --sac-control-accent-soft: rgba(29, 111, 184, 0.10);
  --sac-control-accent-strong: rgba(29, 111, 184, 0.18);
  --sac-control-accent-border: rgba(29, 111, 184, 0.40);
}
.sac-card.sac-match-theme {
  --sac-control-accent: var(--sac-accent);
  --sac-control-accent-text: var(--sac-accent-text);
  --sac-control-accent-soft: var(--sac-accent-soft);
  --sac-control-accent-strong: var(--sac-accent-strong);
  --sac-control-accent-border: var(--sac-accent-border);
}
/* Theme glow: off is the plain card above. Soft (the default) and full add a
   diagonal fade of the theme colour and a glow over the neutral surfaces. */
.sac-card.sac-glow-soft {
  --sac-wash: color-mix(in srgb, var(--sac-accent) 14%, transparent);
  --sac-glow: color-mix(in srgb, var(--sac-accent) 16%, transparent);
  --sac-card-border: color-mix(in srgb, var(--sac-accent) 26%, var(--sac-border));
  background:
    linear-gradient(135deg, var(--sac-wash), transparent 74%),
    var(--sac-bg);
  box-shadow: var(--sac-shadow), 0 0 22px var(--sac-glow);
}
.sac-card.sac-glow-soft.sac-mode-light {
  --sac-wash: color-mix(in srgb, var(--sac-accent) 10%, transparent);
  --sac-glow: color-mix(in srgb, var(--sac-accent) 11%, transparent);
}
.sac-card.sac-glow-full {
  --sac-wash: color-mix(in srgb, var(--sac-accent) 23%, transparent);
  --sac-glow: color-mix(in srgb, var(--sac-accent) 30%, transparent);
  --sac-card-border: var(--sac-accent-border);
  background:
    linear-gradient(180deg, rgba(255, 255, 255, 0.05), transparent 30%),
    linear-gradient(135deg, var(--sac-wash), transparent 82%),
    var(--sac-bg);
  box-shadow: var(--sac-shadow), 0 0 38px var(--sac-glow);
}
.sac-card.sac-glow-full.sac-mode-light {
  --sac-wash: color-mix(in srgb, var(--sac-accent) 17%, transparent);
  --sac-glow: color-mix(in srgb, var(--sac-accent) 20%, transparent);
}
.sac-glow-soft .sac-brand-icon {
  filter: drop-shadow(0 0 8px var(--sac-glow));
}
.sac-glow-full .sac-brand-icon {
  filter: drop-shadow(0 0 13px var(--sac-glow));
}
.sac-glow-soft .sac-action:not(.sac-action-danger):not(.sac-action-sending):not(.sac-action-accepted):not(.sac-action-rejected) {
  background:
    linear-gradient(135deg, var(--sac-control-accent-soft), transparent),
    var(--sac-panel);
}
.sac-glow-full .sac-action:not(.sac-action-danger):not(.sac-action-sending):not(.sac-action-accepted):not(.sac-action-rejected) {
  background:
    linear-gradient(135deg, var(--sac-wash), var(--sac-control-accent-soft)),
    var(--sac-panel);
  box-shadow: 0 0 18px var(--sac-glow);
}
.sac-glow-full .sac-action:not(.sac-action-danger):not(.sac-action-sending):not(.sac-action-accepted):not(.sac-action-rejected):hover,
.sac-glow-full .sac-action:not(.sac-action-danger):not(.sac-action-sending):not(.sac-action-accepted):not(.sac-action-rejected):focus-visible {
  background:
    linear-gradient(135deg, var(--sac-wash), var(--sac-wash)),
    var(--sac-panel-hover);
  box-shadow: 0 0 26px var(--sac-glow);
}
.sac-glow-full .sac-state-armed,
.sac-glow-full.sac-match-theme .sac-state-disarmed,
.sac-glow-full .sac-key-enter {
  box-shadow: 0 0 18px var(--sac-glow);
}
.sac-glow-full .sac-sensor-dot {
  box-shadow: 0 0 10px var(--sac-glow);
}
.sac-header {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: flex-start;
  gap: var(--sac-header-gap);
}
.sac-header-main {
  min-width: 0;
}
.sac-brand {
  display: flex;
  align-items: flex-start;
  gap: var(--sac-brand-gap);
  min-width: 0;
}
.sac-brand-icon {
  width: var(--sac-header-icon-size);
  height: var(--sac-header-icon-size);
  flex: 0 0 auto;
  color: var(--sac-accent);
}
.sac-brand-icon ha-icon {
  --mdc-icon-size: var(--sac-header-icon-size);
}
.sac-brand-image {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: contain;
}
/* The RUBISE Heartguard emblem, one ink in the theme accent. */
.sac-brand-icon .rubise-heartguard {
  width: 100%;
  height: 100%;
  display: block;
}
.sac-brand-copy {
  min-width: 0;
  display: grid;
  gap: clamp(5px, calc(var(--sac-scale) * 6px), 12px);
  flex: 1 1 auto;
}
.sac-title {
  font-size: var(--sac-title-size);
  font-weight: 700;
  line-height: 1.12;
  min-width: 0;
  overflow: visible;
  text-overflow: clip;
  white-space: normal;
  overflow-wrap: normal;
  letter-spacing: 0;
}
.sac-subtitle {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0.18rem 0.42rem;
  font-size: var(--sac-subtitle-size);
  line-height: 1.28;
  color: var(--sac-muted);
  min-width: 0;
  overflow: visible;
  text-overflow: clip;
  white-space: normal;
}
.sac-subtitle-time {
  color: var(--sac-accent);
  flex: 0 0 auto;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
.sac-subtitle-separator {
  flex: 0 0 auto;
  color: var(--sac-subtle);
}
.sac-subtitle-status {
  min-width: 0;
  flex: 1 1 auto;
}
.sac-subtitle-activity {
  min-width: 0;
  flex: 1 1 14rem;
  display: inline-flex;
  flex-wrap: wrap;
  gap: 0.16rem 0.32rem;
}
.sac-subtitle-activity-label {
  flex: 0 0 auto;
  white-space: nowrap;
}
.sac-label-short {
  display: none;
}
.sac-subtitle-activity-name {
  min-width: 0;
  flex: 1 1 9rem;
  overflow-wrap: anywhere;
  color: var(--sac-muted);
}
.sac-header-actions {
  display: flex;
  align-items: flex-start;
  justify-content: flex-end;
  gap: clamp(8px, calc(var(--sac-scale) * 10px), 18px);
  flex-wrap: wrap;
  min-width: 0;
}
.sac-state-pill,
.sac-history-button,
.sac-action,
.sac-key {
  appearance: none;
  -webkit-appearance: none;
  font: inherit;
}
.sac-state-pill,
.sac-history-button {
  min-height: var(--sac-pill-height);
  border-radius: var(--sac-radius-pill);
  border: 1px solid var(--sac-border-strong);
  background: var(--sac-panel);
  color: var(--sac-text);
  padding: 0 var(--sac-pill-padding);
  font-size: clamp(0.82rem, calc(var(--sac-scale) * 0.9rem), 1.12rem);
  font-weight: 600;
  line-height: 1;
}
.sac-state-pill {
  display: inline-flex;
  align-items: center;
  gap: clamp(7px, calc(var(--sac-scale) * 8px), 14px);
  max-width: clamp(180px, calc(var(--sac-scale) * 220px), 340px);
  white-space: nowrap;
}
.sac-state-pill span {
  overflow: hidden;
  /* Room below the baseline: at the pill's line-height of 1 the overflow
     clip cuts the tails off letters like "g" and "y". */
  line-height: 1.4;
  text-overflow: ellipsis;
}
.sac-state-icon,
.sac-history-button ha-icon {
  --mdc-icon-size: clamp(18px, calc(var(--sac-scale) * 20px), 30px);
  flex: 0 0 auto;
}
.sac-state-disarmed {
  color: var(--sac-good);
  background: var(--sac-good-bg);
  border-color: color-mix(in srgb, var(--sac-good) 45%, transparent);
}
.sac-match-theme .sac-state-armed,
.sac-match-theme .sac-state-disarmed {
  color: var(--sac-accent-text);
  background: var(--sac-accent-soft);
  border-color: var(--sac-accent-border);
}
.sac-state-armed {
  color: var(--sac-accent-text);
  background: var(--sac-accent-soft);
  border-color: var(--sac-accent-border);
}
.sac-state-arming,
.sac-state-pending {
  color: var(--sac-amber);
  background: var(--sac-amber-bg);
  border-color: color-mix(in srgb, var(--sac-amber) 45%, transparent);
}
.sac-state-triggered {
  color: var(--sac-alarm);
  background: var(--sac-alarm-bg);
  border-color: color-mix(in srgb, var(--sac-alarm) 45%, transparent);
}
.sac-state-locked-out {
  color: var(--sac-alarm);
  background: var(--sac-alarm-bg);
  border-color: color-mix(in srgb, var(--sac-alarm) 45%, transparent);
}
.sac-state-unavailable {
  color: var(--sac-muted);
  background: var(--sac-panel);
  border-color: var(--sac-border);
}
.sac-history-button,
.sac-action,
.sac-key {
  cursor: pointer;
  transition: background 150ms ease, border-color 150ms ease, transform 150ms ease, color 150ms ease, box-shadow 150ms ease;
}
.sac-history-button {
  display: inline-flex;
  align-items: center;
  gap: clamp(7px, calc(var(--sac-scale) * 8px), 14px);
  color: var(--sac-muted);
}
.sac-history-button:hover,
.sac-history-button:focus-visible {
  color: var(--sac-text);
  background: var(--sac-panel-hover);
  border-color: var(--sac-control-accent-border);
  outline: none;
}
.sac-actions {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--sac-action-gap);
  margin: 2px auto 0;
  width: min(100%, var(--sac-actions-width));
}
.sac-action {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  min-height: var(--sac-action-height);
  border-radius: clamp(14px, calc(var(--sac-scale) * 16px), 26px);
  border: 1px solid transparent;
  background: var(--sac-panel);
  color: var(--sac-text);
  padding: 0 clamp(16px, calc(var(--sac-scale) * 18px), 30px);
  font-size: var(--sac-action-font-size);
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: clamp(9px, calc(var(--sac-scale) * 12px), 22px);
  min-width: 0;
}
.sac-action::before,
.sac-action::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: 0;
  z-index: -1;
  transition: opacity 160ms ease, transform 160ms ease;
}
.sac-action:only-child {
  grid-column: 1 / -1;
  justify-self: center;
  width: min(100%, 360px);
}
.sac-action-icon {
  --mdc-icon-size: clamp(22px, calc(var(--sac-scale) * 26px), 40px);
  flex: 0 0 auto;
  position: relative;
  z-index: 1;
  color: var(--sac-control-accent);
}
.sac-action span {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  position: relative;
  z-index: 1;
}
.sac-action:hover,
.sac-action:focus-visible {
  background: var(--sac-panel-hover);
  border-color: var(--sac-control-accent);
  color: var(--sac-text);
  outline: none;
  transform: translateY(-1px);
}
.sac-action-danger {
  color: var(--sac-on-danger);
  background: var(--sac-danger-fill);
  border-color: var(--sac-danger-fill);
  text-shadow: none;
}
.sac-action-danger .sac-action-icon,
.sac-action-danger span {
  color: var(--sac-on-danger);
}
.sac-action-danger::before {
  opacity: 0;
}
.sac-action-danger::after {
  opacity: 0;
}
.sac-action-danger:hover,
.sac-action-danger:focus-visible {
  background: var(--sac-danger-fill-hover);
  border-color: var(--sac-danger-fill-hover);
  color: var(--sac-on-danger);
  outline: none;
}
.sac-action:disabled {
  opacity: 0.48;
  cursor: default;
  transform: none;
}
.sac-action-sending {
  color: var(--sac-amber);
  background: var(--sac-amber-bg);
  border-color: color-mix(in srgb, var(--sac-amber) 45%, transparent);
}
.sac-action-accepted {
  color: var(--sac-good);
  background: var(--sac-good-bg);
  border-color: color-mix(in srgb, var(--sac-good) 45%, transparent);
}
.sac-action-rejected {
  color: var(--sac-alarm);
  background: var(--sac-alarm-bg);
  border-color: color-mix(in srgb, var(--sac-alarm) 45%, transparent);
}
.sac-pin {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: clamp(9px, calc(var(--sac-scale) * 11px), 24px);
  margin: 0;
}
.sac-pin-label {
  color: var(--sac-muted);
  font-size: clamp(0.82rem, calc(var(--sac-scale) * 0.9rem), 1.22rem);
  font-weight: 500;
}
.sac-pin-input,
.sac-pin-display {
  width: min(calc(var(--sac-scale) * 320px), 100%);
  min-height: var(--sac-pin-height);
  border: 1px solid var(--sac-border-strong);
  border-radius: clamp(10px, calc(var(--sac-scale) * 12px), 20px);
  background: transparent;
  color: var(--sac-text);
  text-align: center;
  font: inherit;
  font-size: clamp(0.98rem, calc(var(--sac-scale) * 1.05rem), 1.35rem);
}
.sac-pin-input {
  padding: 0 18px;
}
.sac-pin-display {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 18px;
  letter-spacing: 0.38em;
}
.sac-keypad {
  display: grid;
  grid-template-columns: repeat(3, var(--sac-key-size));
  gap: var(--sac-key-gap);
  justify-content: center;
  margin-top: clamp(2px, calc(var(--sac-scale) * 4px), 12px);
}
.sac-key {
  width: var(--sac-key-size);
  height: var(--sac-key-size);
  min-height: var(--sac-key-size);
  border-radius: var(--sac-radius-pill);
  border: 1px solid transparent;
  background: var(--sac-panel);
  color: var(--sac-text);
  font-size: var(--sac-key-font-size);
  font-weight: 600;
  padding: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.sac-key:hover,
.sac-key:focus-visible {
  background: var(--sac-panel-hover);
  border-color: var(--sac-control-accent-border);
  outline: none;
  transform: translateY(-1px);
}
.sac-key-enter {
  color: var(--sac-control-accent-text);
  border-color: var(--sac-control-accent-border);
  background: var(--sac-control-accent-soft);
  font-size: clamp(0.95rem, calc(var(--sac-scale) * 1rem), 1.45rem);
}
.sac-section {
  display: grid;
  gap: clamp(8px, calc(var(--sac-scale) * 10px), 18px);
  margin-top: 0;
}
.sac-section-title {
  font-size: clamp(0.72rem, calc(var(--sac-scale) * 0.80rem), 1.02rem);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--sac-muted);
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  gap: clamp(8px, calc(var(--sac-scale) * 10px), 18px);
}
.sac-section-title ha-icon {
  --mdc-icon-size: clamp(16px, calc(var(--sac-scale) * 18px), 26px);
  color: var(--sac-control-accent);
}
.sac-sensor-section,
.sac-health-row {
  border: 1px solid var(--sac-border);
  border-radius: var(--sac-radius-panel);
  background: var(--sac-panel);
  padding: var(--sac-activity-padding);
}
.sac-sensor-row {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: clamp(10px, calc(var(--sac-scale) * 12px), 24px);
  padding: clamp(10px, calc(var(--sac-scale) * 11px), 22px) 0;
  border-top: 1px solid var(--sac-border);
}
.sac-sensor-avatar {
  width: var(--sac-activity-icon-size);
  height: var(--sac-activity-icon-size);
  border-radius: var(--sac-radius-pill);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--sac-control-accent);
  background: var(--sac-control-accent-soft);
  border: 1px solid transparent;
  flex: 0 0 auto;
}
.sac-sensor-avatar ha-icon {
  --mdc-icon-size: clamp(19px, calc(var(--sac-scale) * 22px), 34px);
}
.sac-sensor-main {
  min-width: 0;
}
.sac-sensor-name {
  color: var(--sac-text);
  font-size: clamp(0.9rem, calc(var(--sac-scale) * 0.96rem), 1.28rem);
  font-weight: 600;
  line-height: 1.24;
  overflow-wrap: anywhere;
}
.sac-sensor-meta {
  margin-top: clamp(3px, calc(var(--sac-scale) * 4px), 8px);
  color: var(--sac-subtle);
  font-size: clamp(0.76rem, calc(var(--sac-scale) * 0.82rem), 1.08rem);
  line-height: 1.3;
}
.sac-sensor-side {
  display: inline-flex;
  align-items: center;
  gap: clamp(7px, calc(var(--sac-scale) * 8px), 16px);
  color: var(--sac-muted);
  white-space: nowrap;
}
.sac-sensor-time {
  color: var(--sac-muted);
  font-size: clamp(0.78rem, calc(var(--sac-scale) * 0.84rem), 1.08rem);
  font-variant-numeric: tabular-nums;
  line-height: 1.25;
  text-align: right;
}
.sac-sensor-dot {
  width: clamp(7px, calc(var(--sac-scale) * 8px), 12px);
  height: clamp(7px, calc(var(--sac-scale) * 8px), 12px);
  border-radius: 50%;
  background: var(--sac-control-accent);
}
.sac-empty {
  color: var(--sac-muted);
  font-size: clamp(0.78rem, calc(var(--sac-scale) * 0.84rem), 1.08rem);
  padding: 3px 0;
}
.sac-more-row {
  appearance: none;
  -webkit-appearance: none;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  border-top: 1px solid var(--sac-border);
  border-right: 0;
  border-bottom: 0;
  border-left: 0;
  padding-top: clamp(8px, calc(var(--sac-scale) * 10px), 18px);
  background: transparent;
  color: var(--sac-control-accent);
  font-size: clamp(0.82rem, calc(var(--sac-scale) * 0.9rem), 1.16rem);
  font-weight: 600;
  text-align: left;
  cursor: pointer;
}
.sac-more-row:hover,
.sac-more-row:focus-visible {
  color: var(--sac-text);
  outline: none;
}
.sac-more-view {
  display: grid;
  gap: clamp(12px, calc(var(--sac-scale) * 16px), 26px);
  border: 1px solid var(--sac-control-accent-border);
  border-radius: var(--sac-radius-panel);
  background: var(--sac-panel);
  padding: clamp(14px, calc(var(--sac-scale) * 18px), 34px);
  min-width: 0;
}
.sac-more-list {
  display: grid;
  max-height: min(62vh, 620px);
  overflow: auto;
  padding-right: 2px;
}
.sac-more-list .sac-sensor-row:first-child {
  border-top: 0;
}
.sac-more-close {
  justify-self: start;
}
.sac-banner {
  padding: 10px 12px;
  border-radius: 14px;
  background: var(--sac-panel);
  color: var(--sac-text);
  font-size: 0.88rem;
}
.sac-banner-error {
  color: var(--sac-alarm);
  background: var(--sac-alarm-bg);
  border: 1px solid color-mix(in srgb, var(--sac-alarm) 40%, transparent);
}
.sac-banner-warn {
  color: var(--sac-amber);
  background: var(--sac-amber-bg);
  border: 1px solid color-mix(in srgb, var(--sac-amber) 40%, transparent);
}
.sac-banner-stale {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  justify-self: start;
  color: var(--sac-info);
  background: var(--sac-info-bg);
  border: 1px solid color-mix(in srgb, var(--sac-info) 40%, transparent);
}
.sac-banner-stale ha-icon {
  --mdc-icon-size: 18px;
  flex: 0 0 auto;
}
.sac-sos-banner {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  gap: clamp(10px, calc(var(--sac-scale) * 12px), 22px);
  align-items: center;
  border-radius: var(--sac-radius-panel);
  border: 1px solid color-mix(in srgb, var(--sac-alarm) 45%, transparent);
  background: var(--sac-alarm-bg);
  color: var(--sac-alarm);
  padding: clamp(12px, calc(var(--sac-scale) * 14px), 24px);
}
.sac-sos-discreet {
  border-color: color-mix(in srgb, var(--sac-amber) 45%, transparent);
  background: var(--sac-amber-bg);
  color: var(--sac-amber);
}
.sac-sos-icon {
  width: clamp(34px, calc(var(--sac-scale) * 38px), 58px);
  height: clamp(34px, calc(var(--sac-scale) * 38px), 58px);
  border-radius: var(--sac-radius-pill);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: color-mix(in srgb, var(--sac-alarm) 12%, transparent);
  border: 1px solid color-mix(in srgb, var(--sac-alarm) 35%, transparent);
}
.sac-sos-discreet .sac-sos-icon {
  background: color-mix(in srgb, var(--sac-amber) 12%, transparent);
  border-color: color-mix(in srgb, var(--sac-amber) 35%, transparent);
}
.sac-sos-icon ha-icon {
  --mdc-icon-size: clamp(20px, calc(var(--sac-scale) * 22px), 32px);
}
.sac-sos-main {
  min-width: 0;
  display: grid;
  gap: 3px;
}
.sac-sos-title {
  color: var(--sac-alarm);
  font-size: clamp(0.98rem, calc(var(--sac-scale) * 1.08rem), 1.45rem);
  line-height: 1.15;
  font-weight: 700;
}
.sac-sos-discreet .sac-sos-title {
  color: var(--sac-amber);
}
.sac-sos-meta,
.sac-sos-source {
  min-width: 0;
  color: var(--sac-text);
  font-size: clamp(0.76rem, calc(var(--sac-scale) * 0.84rem), 1.05rem);
  line-height: 1.3;
}
.sac-sos-discreet .sac-sos-meta,
.sac-sos-discreet .sac-sos-source {
  color: var(--sac-text);
}
.sac-sos-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 8px;
}
.sac-sos-clear {
  color: var(--sac-alarm);
  background: var(--sac-alarm-bg);
  border-color: color-mix(in srgb, var(--sac-alarm) 45%, transparent);
}
.sac-visible-sos-button {
  justify-self: center;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: clamp(8px, calc(var(--sac-scale) * 10px), 16px);
  min-height: clamp(38px, calc(var(--sac-scale) * 44px), 66px);
  width: min(100%, var(--sac-actions-width));
  border-radius: var(--sac-radius-pill);
  border: 1px solid color-mix(in srgb, var(--sac-alarm) 45%, transparent);
  background: var(--sac-alarm-bg);
  color: var(--sac-alarm);
  font-weight: 700;
}
.sac-visible-sos-button ha-icon {
  --mdc-icon-size: clamp(20px, calc(var(--sac-scale) * 22px), 34px);
}
.sac-visible-sos-button small {
  color: var(--sac-alarm);
  font-size: clamp(0.66rem, calc(var(--sac-scale) * 0.72rem), 0.94rem);
  font-weight: 500;
}
.sac-feedback {
  justify-self: center;
  max-width: 100%;
  min-height: clamp(26px, calc(var(--sac-scale) * 28px), 42px);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--sac-radius-pill);
  padding: clamp(5px, calc(var(--sac-scale) * 6px), 10px) clamp(10px, calc(var(--sac-scale) * 12px), 18px);
  border: 1px solid var(--sac-border);
  background: var(--sac-panel);
  color: var(--sac-muted);
  font-size: clamp(0.72rem, calc(var(--sac-scale) * 0.78rem), 1rem);
  font-weight: 500;
  line-height: 1.2;
  text-align: center;
}

.sac-credential-auth {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 10px 0 14px;
  padding: 10px 12px;
  border: 1px solid color-mix(in srgb, var(--sac-good) 45%, transparent);
  border-radius: 8px;
  background: var(--sac-good-bg);
  color: var(--primary-text-color);
}

.sac-credential-auth ha-icon { color: var(--sac-good); }

.sac-credential-auth div {
  min-width: 0;
  display: grid;
  gap: 2px;
}

.sac-credential-auth span {
  color: var(--secondary-text-color);
  font-size: 0.86em;
}
.sac-feedback-success {
  color: var(--sac-good);
  background: var(--sac-good-bg);
  border-color: color-mix(in srgb, var(--sac-good) 45%, transparent);
}
.sac-feedback-error {
  color: var(--sac-alarm);
  background: var(--sac-alarm-bg);
  border-color: color-mix(in srgb, var(--sac-alarm) 45%, transparent);
}
.sac-feedback-pending {
  color: var(--sac-amber);
  background: var(--sac-amber-bg);
  border-color: color-mix(in srgb, var(--sac-amber) 45%, transparent);
}
.sac-monitor-summary {
  display: flex;
  flex-wrap: wrap;
  gap: clamp(7px, calc(var(--sac-scale) * 8px), 14px);
  align-items: center;
  color: var(--sac-muted);
  font-size: clamp(0.76rem, calc(var(--sac-scale) * 0.84rem), 1.04rem);
  font-weight: 500;
}
.sac-monitor-summary span {
  display: inline-flex;
  align-items: center;
  min-height: 26px;
  border: 1px solid var(--sac-border);
  border-radius: var(--sac-radius-pill);
  background: var(--sac-panel);
  padding: 0 clamp(9px, calc(var(--sac-scale) * 10px), 16px);
}
.sac-monitor-controls {
  display: grid;
  gap: clamp(8px, calc(var(--sac-scale) * 10px), 18px);
  border-top: 1px solid var(--sac-border);
  padding-top: clamp(10px, calc(var(--sac-scale) * 12px), 22px);
}
.sac-wall-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(250px, 0.92fr);
  gap: clamp(14px, calc(var(--sac-scale) * 18px), 36px);
  align-items: start;
}
.sac-wall-left,
.sac-wall-right {
  display: grid;
  gap: clamp(10px, calc(var(--sac-scale) * 14px), 28px);
  min-width: 0;
}
.sac-takeover {
  display: grid;
  gap: clamp(12px, calc(var(--sac-scale) * 16px), 28px);
  border: 1px solid var(--sac-control-accent-border);
  border-radius: var(--sac-radius-panel);
  background: var(--sac-panel);
  padding: clamp(14px, calc(var(--sac-scale) * 18px), 34px);
}
.sac-takeover-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: clamp(10px, calc(var(--sac-scale) * 12px), 24px);
  flex-wrap: wrap;
}
.sac-takeover-title {
  color: var(--sac-text);
  font-size: clamp(1rem, calc(var(--sac-scale) * 1.16rem), 1.55rem);
  font-weight: 700;
  line-height: 1.15;
}
.sac-takeover-copy,
.sac-takeover-time {
  color: var(--sac-muted);
  font-size: clamp(0.8rem, calc(var(--sac-scale) * 0.9rem), 1.14rem);
  line-height: 1.35;
}
.sac-takeover-close {
  min-height: clamp(30px, calc(var(--sac-scale) * 34px), 46px);
}
.sac-pin-takeover {
  margin: 0 auto;
  width: min(100%, calc((var(--sac-key-size) * 3) + (var(--sac-key-gap) * 2)));
}
.sac-key-cancel {
  font-size: clamp(0.72rem, calc(var(--sac-scale) * 0.78rem), 1.05rem);
  color: var(--sac-alarm);
  background: var(--sac-alarm-bg);
  border-color: color-mix(in srgb, var(--sac-alarm) 45%, transparent);
}
.sac-takeover-success {
  display: grid;
  justify-items: center;
  text-align: center;
  gap: clamp(8px, calc(var(--sac-scale) * 10px), 18px);
  padding: clamp(12px, calc(var(--sac-scale) * 18px), 36px) 0;
}
.sac-takeover-success-icon {
  width: clamp(54px, calc(var(--sac-scale) * 64px), 96px);
  height: clamp(54px, calc(var(--sac-scale) * 64px), 96px);
  border-radius: var(--sac-radius-pill);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--sac-good);
  background: var(--sac-good-bg);
  border: 1px solid color-mix(in srgb, var(--sac-good) 45%, transparent);
  font-weight: 700;
}
.sac-hidden-confirm {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: clamp(10px, calc(var(--sac-scale) * 12px), 22px);
  flex-wrap: wrap;
  border: 1px solid var(--sac-border-strong);
  border-radius: var(--sac-radius-panel);
  background: var(--sac-panel);
  padding: clamp(12px, calc(var(--sac-scale) * 14px), 24px);
}
.sac-open-sensor-prompt {
  border-color: var(--sac-warning);
}
.sac-open-sensor-prompt .sac-takeover-title {
  display: flex;
  align-items: center;
  gap: 8px;
}
.sac-open-sensor-list {
  font-weight: 700;
}
.sac-open-sensor-bypass {
  display: flex;
  align-items: center;
  gap: 8px;
  border: 1px solid var(--sac-warning);
  border-radius: var(--sac-radius-panel);
  background: color-mix(in srgb, var(--sac-warning) 14%, transparent);
  padding: 8px 12px;
  font-size: 0.92em;
}
.sac-feedback-warn {
  border-color: var(--sac-warning);
  background: color-mix(in srgb, var(--sac-warning) 14%, transparent);
}
.sac-hidden-confirm-actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
.sac-hidden-confirm-primary {
  color: var(--sac-accent-text);
  border-color: var(--sac-accent-border);
  background: var(--sac-accent-soft);
}
.sac-countdown-bar {
  height: 8px;
  border-radius: var(--sac-radius-pill);
  background: var(--sac-border);
  overflow: hidden;
}
.sac-countdown-bar > div {
  height: 100%;
  background: var(--sac-warning);
  transition: width 180ms linear;
}
.sac-layout-compact .sac-card {
  --sac-card-padding: clamp(12px, calc(var(--sac-scale) * 16px), 36px);
  --sac-card-gap: clamp(10px, calc(var(--sac-scale) * 13px), 30px);
  --sac-card-max-width: clamp(320px, calc(var(--sac-scale) * 500px), 900px);
}
.sac-layout-compact .sac-title {
  font-size: clamp(1rem, calc(var(--sac-scale) * 1.18rem), 1.8rem);
}
.sac-layout-wall .sac-card {
  --sac-card-max-width: clamp(560px, calc(var(--sac-scale) * 640px), 1280px);
  --sac-card-padding: clamp(20px, calc(var(--sac-scale) * 24px), 56px);
  --sac-card-gap: clamp(18px, calc(var(--sac-scale) * 22px), 48px);
}
.sac-layout-wall .sac-action {
  min-height: clamp(56px, calc(var(--sac-scale) * 68px), 118px);
  font-size: clamp(1.05rem, calc(var(--sac-scale) * 1.22rem), 1.72rem);
}
.sac-layout-monitor .sac-card {
  --sac-card-max-width: clamp(520px, calc(var(--sac-scale) * 620px), 1180px);
  --sac-card-gap: clamp(10px, calc(var(--sac-scale) * 13px), 28px);
}
.sac-layout-monitor .sac-actions {
  width: 100%;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
}
.sac-layout-monitor .sac-action {
  min-height: clamp(40px, calc(var(--sac-scale) * 46px), 72px);
  border-radius: clamp(14px, calc(var(--sac-scale) * 16px), 24px);
  font-size: clamp(0.82rem, calc(var(--sac-scale) * 0.9rem), 1.12rem);
  box-shadow: none;
}
.sac-layout-monitor .sac-pin {
  justify-self: center;
}
@container (min-width: 700px) {
  .sac-layout-wall .sac-actions {
    width: 100%;
    grid-template-columns: 1fr;
  }
}
.sac-hidden-corner {
  position: absolute;
  width: 42px;
  height: 42px;
  opacity: 0;
  border: 0;
  background: transparent;
  z-index: 3;
}
.sac-hidden-corner-top-left {
  left: 0;
  top: 0;
}
.sac-hidden-corner-top-right {
  right: 0;
  top: 0;
}
.sac-hidden-corner-bottom-left {
  left: 0;
  bottom: 0;
}
.sac-hidden-corner-bottom-right {
  right: 0;
  bottom: 0;
}
@container (max-width: 520px) {
  .sac-header-main {
    min-width: 0;
  }
  .sac-header-actions {
    grid-column: 1 / -1;
    width: 100%;
    justify-content: flex-start;
  }
  .sac-wall-grid {
    grid-template-columns: 1fr;
  }
}
@container (max-width: 420px) {
  .sac-subtitle-separator {
    display: none;
  }
  .sac-subtitle-status,
  .sac-subtitle-activity {
    flex-basis: 100%;
  }
}
@container (max-width: 300px) {
  .sac-brand-icon {
    display: none;
  }
  .sac-label-full {
    display: none;
  }
  .sac-label-short {
    display: inline;
  }
  .sac-subtitle-activity-name {
    display: inline-block;
    max-width: 100%;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    vertical-align: bottom;
  }
}
@media (max-width: 620px) {
  .sac-card {
    --sac-card-padding: clamp(12px, calc(var(--sac-scale) * 16px), 26px);
    --sac-card-gap: clamp(10px, calc(var(--sac-scale) * 14px), 26px);
    --sac-key-size: min(clamp(42px, calc(var(--sac-scale) * 58px), 92px), 15vw);
    --sac-key-gap: clamp(8px, calc(var(--sac-scale) * 10px), 16px);
  }
  .sac-header {
    grid-template-columns: 1fr;
    gap: clamp(10px, calc(var(--sac-scale) * 12px), 20px);
  }
  .sac-header-actions {
    justify-content: flex-start;
  }
  .sac-brand {
    gap: clamp(9px, calc(var(--sac-scale) * 11px), 18px);
  }
  .sac-subtitle {
    white-space: normal;
  }
  .sac-state-pill,
  .sac-history-button {
    min-height: clamp(32px, calc(var(--sac-scale) * 34px), 46px);
    padding: 0 clamp(11px, calc(var(--sac-scale) * 12px), 18px);
  }
  .sac-actions {
    grid-template-columns: 1fr;
    gap: clamp(10px, calc(var(--sac-scale) * 12px), 18px);
  }
  .sac-action {
    min-height: clamp(44px, calc(var(--sac-scale) * 52px), 72px);
    border-radius: clamp(16px, calc(var(--sac-scale) * 18px), 24px);
  }
  .sac-sos-banner {
    grid-template-columns: auto minmax(0, 1fr);
  }
  .sac-sos-actions {
    grid-column: 1 / -1;
    justify-content: flex-start;
  }
  .sac-sensor-section {
    padding: clamp(12px, calc(var(--sac-scale) * 13px), 22px);
  }
  .sac-sensor-row {
    grid-template-columns: auto minmax(0, 1fr);
  }
  .sac-sensor-side {
    grid-column: 2;
    justify-self: start;
  }
}
@media (prefers-reduced-motion: reduce) {
  .sac-card *,
  .sac-card *::before,
  .sac-card *::after {
    animation: none !important;
    transition: none !important;
  }
}
`;
