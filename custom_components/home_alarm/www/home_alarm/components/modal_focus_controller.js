const FOCUSABLE_SELECTOR = [
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "a[href]",
  '[tabindex]:not([tabindex="-1"])',
].join(",");

export function deepActiveElement(documentRef = globalThis.document) {
  let active = documentRef?.activeElement || null;
  while (active?.shadowRoot?.activeElement) active = active.shadowRoot.activeElement;
  return active;
}

export function modalTabStops(root) {
  return [...(root?.querySelectorAll?.(FOCUSABLE_SELECTOR) || [])]
    .filter((element) => !element.hidden && element.getAttribute?.("aria-hidden") !== "true");
}

export class ModalFocusController {
  constructor(host, onEscape, documentRef = globalThis.document) {
    this.host = host;
    this.onEscape = onEscape;
    this.documentRef = documentRef;
    this.previousFocus = null;
    this.active = false;
    this.handleKeydown = (event) => this._handleKeydown(event);
  }

  activate(initialSelector) {
    if (!this.active) {
      this.previousFocus = deepActiveElement(this.documentRef);
      this.documentRef?.addEventListener?.("keydown", this.handleKeydown, true);
      this.active = true;
    }
    const initial = initialSelector ? this.host?.renderRoot?.querySelector?.(initialSelector) : null;
    (initial || modalTabStops(this.host?.renderRoot)[0])?.focus?.();
  }

  deactivate({ restoreFocus = true } = {}) {
    if (this.active) {
      this.documentRef?.removeEventListener?.("keydown", this.handleKeydown, true);
      this.active = false;
    }
    const previous = this.previousFocus;
    this.previousFocus = null;
    if (restoreFocus && previous?.isConnected !== false) previous?.focus?.();
  }

  _handleKeydown(event) {
    if (!this.active) return;
    if (event.key === "Escape") {
      event.preventDefault?.();
      event.stopPropagation?.();
      this.onEscape?.();
      return;
    }
    if (event.key !== "Tab") return;
    const stops = modalTabStops(this.host?.renderRoot);
    if (!stops.length) {
      event.preventDefault?.();
      return;
    }
    const current = deepActiveElement(this.documentRef);
    const index = stops.indexOf(current);
    const next = event.shiftKey
      ? (index <= 0 ? stops.at(-1) : stops[index - 1])
      : (index < 0 || index === stops.length - 1 ? stops[0] : stops[index + 1]);
    if (index < 0 || (event.shiftKey && index === 0) || (!event.shiftKey && index === stops.length - 1)) {
      event.preventDefault?.();
      next?.focus?.();
    }
  }
}
