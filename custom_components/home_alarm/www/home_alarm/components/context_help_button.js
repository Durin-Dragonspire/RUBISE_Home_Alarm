export {};

class RubiseContextHelpButton extends HTMLElement {
  static get observedAttributes() {
    return ["label", "disabled"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open", delegatesFocus: true });
  }

  connectedCallback() {
    this._render();
  }

  attributeChangedCallback() {
    if (this.isConnected) this._render();
  }

  focus(options) {
    this.shadowRoot?.querySelector("button")?.focus(options);
  }

  _render() {
    const label = this.getAttribute("label") || "Open help";
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: inline-flex;
          flex: 0 0 auto;
          line-height: 0;
        }
        button {
          box-sizing: border-box;
          width: 34px;
          height: 34px;
          display: inline-grid;
          place-items: center;
          border: 1px solid var(--rubise-border, var(--divider-color, rgba(127, 127, 127, 0.35)));
          border-radius: var(--rubise-radius-sm, 8px);
          padding: 0;
          background: var(--rubise-surface, transparent);
          color: var(--rubise-accent-text, var(--primary-color, #03a9d9));
          font: 600 17px/1 var(--rubise-font-family, var(--ha-font-family-body, Roboto, sans-serif));
          cursor: pointer;
          transition: background-color 150ms ease, border-color 150ms ease, color 150ms ease;
        }
        button:hover {
          border-color: color-mix(in srgb, var(--rubise-accent, var(--primary-color, #03a9d9)) 45%, var(--rubise-border, var(--divider-color, transparent)));
          background: var(--rubise-accent-tint, color-mix(in srgb, var(--primary-color, #03a9d9) 12%, transparent));
        }
        button:focus-visible {
          outline: none;
          box-shadow: var(--rubise-focus-ring, 0 0 0 3px color-mix(in srgb, var(--primary-color, #03a9d9) 32%, transparent));
        }
        button:disabled {
          cursor: default;
          opacity: 0.5;
        }
        @media (prefers-reduced-motion: reduce) {
          button { transition: none; }
        }
      </style>
      <button type="button" aria-label="${this._escape(label)}" title="${this._escape(label)}" ${this.hasAttribute("disabled") ? "disabled" : ""}>?</button>
    `;
  }

  _escape(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll('"', "&quot;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;");
  }
}

if (!customElements.get("rubise-context-help-button")) {
  customElements.define("rubise-context-help-button", RubiseContextHelpButton);
}
