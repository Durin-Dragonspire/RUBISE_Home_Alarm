export {};

import { getLit } from "../utils.js?v=34";
import { rubiseTokens } from "./ui_theme.js?v=7";

const { LitElement, html, css } = getLit();

// Home Assistant rebuilds ha-dialog between releases, so the config panel owns
// its dialog shell. The API mirrors the subset the panel relies on: `open`,
// `heading` (or a `slot="heading"` element), a non-bubbling `closed` event with
// `detail.action`, `primaryAction` / `secondaryAction` slots and `dialogAction`
// buttons. The dialog never hides itself: the owner closes it by re-rendering,
// so busy guards in `closed` handlers keep it open.
const openStack = [];

function deepActiveElement() {
  let node = document.activeElement;
  while (node?.shadowRoot?.activeElement) node = node.shadowRoot.activeElement;
  return node;
}

function closeLabel() {
  try {
    const label = document.querySelector("home-assistant")?.hass?.localize?.("ui.common.close");
    if (label) return label;
  } catch (_) {
    // fall through to the default label
  }
  return "Close";
}

const ESCAPE_OWNERS = "vaadin-combo-box-overlay, mwc-menu, ha-md-menu, ha-button-menu, [role='listbox'], [role='menu']";
const OTHER_DIALOGS = "[role='dialog'], [role='alertdialog'], [aria-modal='true']";

class RubiseDialog extends LitElement {
  static properties = {
    open: { type: Boolean, reflect: true },
    heading: { type: String },
    icon: { type: String },
    tone: { type: String, reflect: true },
    closeLabel: { type: String, attribute: "close-label" },
    _hasActions: { state: true },
    _slottedHeading: { state: true },
  };

  constructor() {
    super();
    this.open = false;
    this.heading = "";
    this.icon = "";
    this.tone = "";
    this.closeLabel = "";
    this._hasActions = false;
    this._slottedHeading = "";
    this._active = false;
    this._scrimPressed = false;
    this._openedAt = 0;
    this._returnFocus = null;
    this._focusRoot = null;
    this._onKeydown = this._onKeydown.bind(this);
    this._onRootFocusIn = this._onRootFocusIn.bind(this);
    // Menus and selects inside the content emit their own `closed` events;
    // only the dialog's own event may reach the owner's @closed handler.
    this.addEventListener("closed", event => {
      if (event.target !== this) event.stopImmediatePropagation();
    });
    this.addEventListener("click", event => {
      const trigger = event.composedPath().find(node => node instanceof Element && node.hasAttribute("dialogAction"));
      if (trigger && this.contains(trigger)) this._requestClose(trigger.getAttribute("dialogAction") || "close");
    });
  }

  static styles = [rubiseTokens(), css`
    :host {
      display: none;
      position: fixed;
      inset: 0;
      z-index: var(--dialog-z-index, 8);
      box-sizing: border-box;
      padding: var(--rubise-space-4);
      color: var(--rubise-text);
      font: var(--rubise-font-body);
    }
    :host([open]) {
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .scrim {
      position: absolute;
      inset: 0;
      background: color-mix(in srgb, #000 52%, transparent);
      backdrop-filter: blur(2px);
      animation: rubise-dialog-fade 140ms ease-out;
    }
    .surface {
      position: relative;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      width: var(--rubise-dialog-width, auto);
      min-width: var(--rubise-dialog-min-width, min(520px, 100%));
      max-width: var(--rubise-dialog-max-width, min(640px, 100%));
      max-height: var(--rubise-dialog-max-height, calc(100dvh - 48px));
      border: 1px solid var(--rubise-border-soft);
      border-radius: var(--rubise-radius-lg);
      background: var(--rubise-surface);
      color: var(--rubise-text);
      box-shadow: var(--rubise-shadow-md), 0 24px 56px -16px color-mix(in srgb, #000 38%, transparent);
      overflow: hidden;
      outline: none;
      animation: rubise-dialog-pop 160ms cubic-bezier(0.2, 0.9, 0.3, 1);
    }
    .header {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr) auto;
      align-items: center;
      gap: var(--rubise-space-3);
      padding: var(--rubise-space-4) var(--rubise-space-3) var(--rubise-space-3) var(--rubise-space-5);
      border-bottom: 1px solid var(--rubise-border-soft);
      min-width: 0;
    }
    .header.no-icon { grid-template-columns: minmax(0, 1fr) auto; }
    .header-icon {
      width: 36px;
      height: 36px;
      border-radius: var(--rubise-radius-sm);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: var(--rubise-accent-text);
      background: var(--rubise-accent-tint);
      flex: 0 0 auto;
    }
    .header-icon ha-icon { --mdc-icon-size: 20px; }
    :host([tone="danger"]) .header-icon { color: var(--rubise-danger-text); background: var(--rubise-danger-tint); }
    :host([tone="warning"]) .header-icon { color: var(--rubise-warning-text); background: var(--rubise-warning-tint); }
    .title,
    ::slotted([slot="heading"]) {
      margin: 0;
      min-width: 0;
      font: var(--rubise-font-card-title);
      font-size: 17px;
      color: var(--rubise-text);
      overflow-wrap: anywhere;
    }
    .close {
      width: 36px;
      height: 36px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border: 1px solid transparent;
      border-radius: var(--rubise-radius-sm);
      background: transparent;
      color: var(--rubise-text-2);
      cursor: pointer;
      transition: background var(--rubise-transition), color var(--rubise-transition);
    }
    .close ha-icon { --mdc-icon-size: 20px; }
    .close:hover { background: var(--rubise-neutral-tint); color: var(--rubise-text); }
    .close:focus-visible { outline: none; box-shadow: var(--rubise-focus-ring); }
    .content {
      flex: 1 1 auto;
      min-height: 0;
      overflow-x: hidden;
      overflow-y: auto;
      overscroll-behavior: contain;
      padding: var(--rubise-dialog-content-padding, var(--rubise-space-5));
      box-sizing: border-box;
    }
    .actions {
      display: flex;
      justify-content: flex-end;
      align-items: center;
      flex-wrap: wrap;
      gap: var(--rubise-space-2);
      padding: var(--rubise-space-3) var(--rubise-space-5);
      border-top: 1px solid var(--rubise-border-soft);
      background: var(--rubise-surface-inset);
    }
    .actions[hidden] { display: none; }
    @media (max-width: 600px) {
      :host { padding: var(--rubise-space-2); }
      .surface {
        min-width: 0;
        width: 100%;
        max-width: 100%;
        max-height: calc(100dvh - 16px);
      }
      .content { padding: var(--rubise-space-4); }
    }
    @media (prefers-reduced-motion: reduce) {
      .scrim, .surface { animation: none; }
    }
    @keyframes rubise-dialog-fade { from { opacity: 0; } to { opacity: 1; } }
    @keyframes rubise-dialog-pop {
      from { opacity: 0; transform: translateY(8px) scale(0.985); }
      to { opacity: 1; transform: none; }
    }
  `];

  connectedCallback() {
    super.connectedCallback();
    if (this.open) this._activate();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._deactivate();
  }

  updated(changed) {
    if (!changed.has("open") || !this.isConnected) return;
    if (this.open) this._activate();
    else this._deactivate();
  }

  render() {
    const headingId = "rubise-dialog-title";
    const labelled = this.heading ? headingId : undefined;
    return html`
      <div class="scrim" part="scrim"
        @pointerdown=${() => { this._scrimPressed = true; }}
        @click=${this._onScrimClick}></div>
      <div class="surface" part="surface" role="dialog" aria-modal="true" tabindex="-1"
        aria-labelledby=${labelled ?? ""}
        aria-label=${!labelled && this._slottedHeading ? this._slottedHeading : ""}
        @pointerdown=${() => { this._scrimPressed = false; }}>
        <header class="header ${this.icon ? "" : "no-icon"}" part="header">
          ${this.icon ? html`<div class="header-icon" aria-hidden="true"><ha-icon icon=${this.icon}></ha-icon></div>` : ""}
          <slot name="heading" @slotchange=${this._onHeadingSlotChange}>
            ${this.heading ? html`<h2 class="title" id=${headingId}>${this.heading}</h2>` : html`<span></span>`}
          </slot>
          <button type="button" class="close" aria-label=${this.closeLabel || closeLabel()}
            title=${this.closeLabel || closeLabel()}
            @click=${() => this._requestClose("close")}>
            <ha-icon icon="mdi:close"></ha-icon>
          </button>
        </header>
        <div class="content" part="content"><slot></slot></div>
        <footer class="actions" part="actions" ?hidden=${!this._hasActions}>
          <slot name="secondaryAction" @slotchange=${this._onActionSlotChange}></slot>
          <slot name="primaryAction" @slotchange=${this._onActionSlotChange}></slot>
        </footer>
      </div>
    `;
  }

  _onScrimClick(event) {
    const pressed = this._scrimPressed;
    this._scrimPressed = false;
    // The second half of a double-click on the button that opened this dialog.
    if (event.timeStamp - this._openedAt < 500) return;
    if (pressed && event.target === event.currentTarget) this._requestClose("close");
  }

  _onActionSlotChange() {
    const slots = this.shadowRoot?.querySelectorAll("slot[name='primaryAction'], slot[name='secondaryAction']") || [];
    this._hasActions = [...slots].some(slot => slot.assignedElements().length > 0);
  }

  _onHeadingSlotChange(event) {
    const [heading] = event.target.assignedElements();
    this._slottedHeading = heading?.textContent?.trim() || "";
  }

  _requestClose(action) {
    this.dispatchEvent(new CustomEvent("closed", { detail: { action } }));
  }

  _isTopmost() {
    return openStack[openStack.length - 1] === this;
  }

  _activate() {
    this._openedAt = performance.now();
    if (this._active) return;
    this._active = true;
    openStack.push(this);
    const active = deepActiveElement();
    this._returnFocus = active && active !== document.body ? active : null;
    document.addEventListener("keydown", this._onKeydown);
    this._focusRoot = this.getRootNode();
    // On every root up to the page, so that Tab can't leave for Home Assistant's own menu:
    // a focus event isn't seen outside the root that both elements share.
    this._focusRoots = [];
    for (let root = this._focusRoot; root?.addEventListener; root = root.host?.getRootNode?.()) this._focusRoots.push(root);
    this._focusRoots.forEach(root => root.addEventListener("focusin", this._onRootFocusIn));
    this.updateComplete.then(() => {
      if (!this._active) return;
      const initial = this.querySelector("[dialogInitialFocus], [autofocus]");
      if (initial) initial.focus?.({ preventScroll: true });
      else this.shadowRoot?.querySelector(".surface")?.focus({ preventScroll: true });
    });
  }

  _deactivate() {
    if (!this._active) return;
    this._active = false;
    const index = openStack.indexOf(this);
    if (index >= 0) openStack.splice(index, 1);
    document.removeEventListener("keydown", this._onKeydown);
    this._focusRoots?.forEach(root => root.removeEventListener("focusin", this._onRootFocusIn));
    this._focusRoots = null;
    this._focusRoot = null;
    const target = this._returnFocus;
    this._returnFocus = null;
    if (target?.isConnected && !openStack.length) target.focus?.({ preventScroll: true });
  }

  _onKeydown(event) {
    if (event.key !== "Escape" || event.defaultPrevented || !this._isTopmost()) return;
    const path = event.composedPath();
    if (path.some(node => node instanceof Element && node.matches(ESCAPE_OWNERS))) return;
    const active = deepActiveElement();
    const focusIsIdle = !active || active === document.body;
    if (!path.includes(this) && !focusIsIdle) return;
    this._requestClose("escape");
  }

  _onRootFocusIn(event) {
    if (!this._isTopmost()) return;
    const path = event.composedPath();
    if (path.includes(this)) return;
    // Pickers of Home Assistant open outside its main page, next to this dialog's.
    if (!path.includes(this._focusRoot)
      && !path.some(node => (node.host || node).localName === "home-assistant-main")) return;
    // Help overlays and pickers opened from inside the dialog own their focus.
    if (path.some(node => node instanceof Element && (node.matches(OTHER_DIALOGS) || node.localName.includes("dialog")))) return;
    this.shadowRoot?.querySelector(".surface")?.focus({ preventScroll: true });
  }
}

if (!customElements.get("rubise-dialog")) {
  customElements.define("rubise-dialog", RubiseDialog);
}
