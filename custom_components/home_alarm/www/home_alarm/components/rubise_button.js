export {};

import { getLit } from "../utils.js?v=33";

const { LitElement, html, css } = getLit();

// Panel-owned button. Home Assistant no longer ships `mwc-button`, and its
// replacement `ha-button` has changed API between releases, so the panel uses
// this element instead. It keeps the mwc-button attribute surface the panel
// already relies on: `raised`/`unelevated` (filled), `outlined`, the default
// text style, `dense`, `disabled`, `label`, `icon`, and an `icon` slot.
// Colors follow `--mdc-theme-primary` / `--mdc-theme-on-primary` so existing
// danger overrides keep working, falling back to the RUBISE accent tokens.
class RubiseButton extends LitElement {
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static properties = {
    raised: { type: Boolean, reflect: true },
    unelevated: { type: Boolean, reflect: true },
    outlined: { type: Boolean, reflect: true },
    dense: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
    label: { type: String },
    icon: { type: String },
    buttonAriaLabel: { type: String, attribute: "aria-label" },
  };

  static styles = css`
    :host {
      --_color: var(--mdc-theme-primary, var(--rubise-accent, var(--primary-color, #03a9f4)));
      --_on-color: var(--mdc-theme-on-primary, var(--rubise-on-accent, #fff));
      display: inline-flex;
      vertical-align: middle;
      max-width: 100%;
      box-sizing: border-box;
      -webkit-tap-highlight-color: transparent;
    }
    :host([hidden]) { display: none; }
    :host([disabled]) { pointer-events: none; }
    button {
      appearance: none;
      box-sizing: border-box;
      flex: 1 1 auto;
      width: 100%;
      min-width: 64px;
      min-height: 36px;
      max-width: 100%;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      margin: 0;
      padding: 0 var(--mdc-button-horizontal-padding, 12px);
      border: 1px solid transparent;
      border-radius: var(--rubise-radius-sm, 8px);
      background: transparent;
      color: var(--_color);
      font: var(--rubise-font-label, 500 14px/1.35 var(--paper-font-body1_-_font-family, sans-serif));
      line-height: 1.2;
      letter-spacing: 0;
      text-align: center;
      white-space: inherit;
      cursor: pointer;
      transition: background-color .15s ease, border-color .15s ease, color .15s ease, box-shadow .15s ease;
    }
    :host([dense]) button { min-height: 32px; padding: 0 var(--mdc-button-horizontal-padding, 10px); font-size: 13px; }
    button:hover { background: color-mix(in srgb, var(--_color) 10%, transparent); }
    button:active { background: color-mix(in srgb, var(--_color) 18%, transparent); }
    button:focus-visible { outline: none; box-shadow: var(--rubise-focus-ring, 0 0 0 3px color-mix(in srgb, var(--_color) 32%, transparent)); }
    :host([outlined]) button {
      border-color: var(--rubise-border-strong, var(--divider-color, rgba(0, 0, 0, .24)));
      background: var(--rubise-surface, var(--card-background-color, transparent));
    }
    :host([outlined]) button:hover {
      border-color: var(--_color);
      background: color-mix(in srgb, var(--_color) 10%, var(--rubise-surface, transparent));
    }
    :host([raised]) button, :host([unelevated]) button {
      background: var(--_color);
      color: var(--_on-color);
      border-color: transparent;
    }
    :host([raised]) button { box-shadow: var(--rubise-shadow-sm, 0 1px 2px rgba(0, 0, 0, .2)); }
    :host([raised]) button:hover, :host([unelevated]) button:hover {
      background: color-mix(in srgb, var(--_color) 88%, var(--rubise-text, #000));
    }
    button:disabled {
      cursor: not-allowed;
      opacity: .45;
      box-shadow: none;
    }
    .icon, ::slotted([slot="icon"]) {
      --mdc-icon-size: 18px;
      display: inline-flex;
      flex: 0 0 auto;
    }
    .label { min-width: 0; overflow-wrap: anywhere; }
    .label:empty { display: none; }
  `;

  constructor() {
    super();
    this.raised = false;
    this.unelevated = false;
    this.outlined = false;
    this.dense = false;
    this.disabled = false;
    this.label = "";
    this.icon = "";
    this.buttonAriaLabel = null;
  }

  render() {
    return html`<button
      type="button"
      part="button"
      ?disabled=${this.disabled}
    >
      ${this.icon ? html`<ha-icon class="icon" icon=${this.icon}></ha-icon>` : ""}
      <slot name="icon"></slot>
      <span class="label">${this.label || ""}<slot></slot></span>
    </button>`;
  }

  updated() {
    // The slotted text names the button; an explicit aria-label overrides it.
    const button = this.renderRoot.querySelector("button");
    if (this.buttonAriaLabel) button.setAttribute("aria-label", this.buttonAriaLabel);
    else button.removeAttribute("aria-label");
  }
}

if (!customElements.get("rubise-button")) {
  customElements.define("rubise-button", RubiseButton);
}
