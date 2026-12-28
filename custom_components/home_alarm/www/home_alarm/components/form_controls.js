export {};

import { getLit } from "../utils.js?v=34";
import { rubiseStyles } from "./ui_theme.js?v=7";

const { LitElement, html, css } = getLit();

// HA 2026.6 made HA-owned textfield internals brittle for custom panels.
// This shim is intentionally HA-textfield-like because existing dialog
// editors use a mix of input/change handlers, value reflection, validity
// methods, and legacy value-changed bindings.
class RubiseTextfield extends LitElement {
  static properties = {
    value: { type: String, reflect: true },
    label: { type: String },
    helper: { type: String },
    helperPersistent: { type: Boolean },
    errorMessage: { type: String },
    validationMessage: { type: String },
    placeholder: { type: String },
    type: { type: String },
    min: { type: String },
    max: { type: String },
    step: { type: String },
    maxlength: { type: String },
    minlength: { type: String },
    inputmode: { type: String },
    autocomplete: { type: String },
    name: { type: String },
    pattern: { type: String },
    fieldPrefix: { type: String, attribute: "prefix" },
    suffix: { type: String },
    icon: { type: String },
    disabled: { type: Boolean, reflect: true },
    readonly: { type: Boolean, reflect: true },
    required: { type: Boolean, reflect: true },
    autofocus: { type: Boolean, reflect: true },
    invalid: { type: Boolean, reflect: true },
    configValue: { type: String },
  };

  constructor() {
    super();
    this.value = "";
    this.label = "";
    this.helper = "";
    this.helperPersistent = false;
    this.errorMessage = "";
    this.validationMessage = "";
    this.placeholder = "";
    this.type = "text";
    this.min = "";
    this.max = "";
    this.step = "";
    this.maxlength = "";
    this.minlength = "";
    this.inputmode = "";
    this.autocomplete = "off";
    this.name = "";
    this.pattern = "";
    this.fieldPrefix = "";
    this.suffix = "";
    this.icon = "";
    this.disabled = false;
    this.readonly = false;
    this.required = false;
    this.autofocus = false;
    this.invalid = false;
    this.configValue = "";
  }

  static styles = rubiseStyles(css`
    :host {
      display: block;
      width: 100%;
      min-width: 0;
      color: var(--rubise-text);
      font: inherit;
    }
    :host([disabled]) {
      opacity: 0.58;
      pointer-events: none;
    }
    label {
      display: block;
      min-width: 0;
    }
    .label {
      display: block;
      margin: 0 0 6px;
      color: var(--rubise-text);
      font: var(--rubise-font-label, 500 14px/1.35 sans-serif);
      font-size: 13.5px;
      line-height: 1.3;
    }
    .control {
      box-sizing: border-box;
      display: flex;
      align-items: center;
      gap: 8px;
      width: 100%;
      min-height: 42px;
      border: 1px solid var(--rubise-border);
      border-radius: var(--rubise-radius-xs);
      background: var(--rubise-surface-2);
      color: var(--rubise-text);
      box-shadow: none;
      padding: 0 12px;
      transition: border-color var(--rubise-transition), box-shadow var(--rubise-transition);
    }
    .control:hover {
      border-color: var(--rubise-border-strong);
    }
    input {
      box-sizing: border-box;
      flex: 1 1 auto;
      width: 100%;
      min-width: 0;
      min-height: 40px;
      border: 0;
      background: transparent;
      color: inherit;
      padding: 8px 0;
      font: inherit;
      line-height: 1.25;
      outline: none;
    }
    input::placeholder {
      color: var(--rubise-text-2);
      opacity: 0.8;
    }
    .control:focus-within {
      border-color: var(--rubise-accent);
      box-shadow: 0 0 0 1px var(--rubise-accent);
    }
    :host([invalid]) .control {
      border-color: var(--rubise-danger);
      box-shadow: 0 0 0 1px var(--rubise-danger);
    }
    input:disabled {
      cursor: not-allowed;
    }
    .adornment {
      flex: 0 0 auto;
      color: var(--rubise-text-2);
      font-size: 13px;
      line-height: 1;
      white-space: nowrap;
    }
    .icon {
      display: inline-flex;
      align-items: center;
      color: var(--rubise-text-2);
    }
    .icon ha-icon {
      --mdc-icon-size: 18px;
    }
    .helper {
      margin-top: 4px;
      color: var(--rubise-text-2);
      font-size: 12px;
      line-height: 1.35;
    }
    .helper.error {
      color: var(--rubise-danger-text);
    }
  `);

  firstUpdated() {
    this._syncNativeInputAttributes();
    if (!this.autofocus) return;
    requestAnimationFrame(() => {
      this.shadowRoot?.querySelector("input")?.focus();
    });
  }

  updated(changedProperties) {
    if (
      changedProperties.has("maxlength") ||
      changedProperties.has("minlength")
    ) {
      this._syncNativeInputAttributes();
    }
  }

  focus(options) {
    this.shadowRoot?.querySelector("input")?.focus(options);
  }

  select() {
    this.shadowRoot?.querySelector("input")?.select();
  }

  checkValidity() {
    return this.shadowRoot?.querySelector("input")?.checkValidity() ?? true;
  }

  reportValidity() {
    return this.shadowRoot?.querySelector("input")?.reportValidity() ?? true;
  }

  setCustomValidity(message) {
    this.shadowRoot?.querySelector("input")?.setCustomValidity(message || "");
    this.validationMessage = message || "";
    this.invalid = Boolean(message);
  }

  _inputAttrs() {
    return {
      min: this.min || undefined,
      max: this.max || undefined,
      step: this.step || undefined,
      maxlength: this.maxlength || undefined,
      minlength: this.minlength || undefined,
      inputmode: this.inputmode || undefined,
      autocomplete: this.autocomplete || "off",
      name: this.name || undefined,
      pattern: this.pattern || undefined,
    };
  }

  _lengthAttribute(value) {
    const raw = String(value ?? "").trim();
    if (!raw) return null;
    const parsed = Number(raw);
    if (!Number.isFinite(parsed) || parsed < 0) return null;
    return String(Math.floor(parsed));
  }

  _setOptionalNativeInputAttribute(input, name, value) {
    const normalized = this._lengthAttribute(value);
    if (normalized === null) {
      input.removeAttribute(name);
      return;
    }
    input.setAttribute(name, normalized);
  }

  _syncNativeInputAttributes() {
    const input = this.shadowRoot?.querySelector("input");
    if (!input) return;
    this._setOptionalNativeInputAttribute(input, "maxlength", this.maxlength);
    this._setOptionalNativeInputAttribute(input, "minlength", this.minlength);
  }

  _emit(type) {
    const event = type === "input"
      ? new InputEvent("input", { bubbles: true, composed: true, inputType: "insertText", data: null })
      : new Event(type, { bubbles: true, composed: true });
    this.dispatchEvent(event);
    this.dispatchEvent(new CustomEvent("value-changed", {
      detail: { value: this.value },
      bubbles: true,
      composed: true,
    }));
  }

  _onInput(event) {
    this.value = event.target.value;
    this._emit("input");
  }

  _onChange(event) {
    this.value = event.target.value;
    this._emit("change");
  }

  render() {
    const attrs = this._inputAttrs();
    const errorText = this.invalid ? (this.errorMessage || this.validationMessage) : "";
    const helperText = errorText || this.helper;
    return html`
      <label>
        ${this.label ? html`<span class="label">${this.label}</span>` : ""}
        <span class="control">
          ${this.icon ? html`<span class="icon"><ha-icon icon=${this.icon}></ha-icon></span>` : ""}
          ${this.fieldPrefix ? html`<span class="adornment prefix">${this.fieldPrefix}</span>` : ""}
          <input
            .type=${this.type || "text"}
            .value=${this.value ?? ""}
            .placeholder=${this.placeholder || ""}
            aria-label=${this.label ? "" : this.getAttribute("aria-label") || this.accessibleLabel || ""}
            .min=${attrs.min || ""}
            .max=${attrs.max || ""}
            .step=${attrs.step || ""}
            .inputMode=${attrs.inputmode || ""}
            .autocomplete=${attrs.autocomplete}
            .name=${attrs.name || ""}
            .pattern=${attrs.pattern || ""}
            ?disabled=${this.disabled}
            ?readonly=${this.readonly}
            ?required=${this.required}
            @input=${this._onInput}
            @change=${this._onChange}
          >
          ${this.suffix ? html`<span class="adornment suffix">${this.suffix}</span>` : ""}
        </span>
      </label>
      ${helperText ? html`<div class="helper ${errorText ? "error" : ""}">${helperText}</div>` : ""}
    `;
  }
}

if (!customElements.get("rubise-textfield")) {
  customElements.define("rubise-textfield", RubiseTextfield);
}
