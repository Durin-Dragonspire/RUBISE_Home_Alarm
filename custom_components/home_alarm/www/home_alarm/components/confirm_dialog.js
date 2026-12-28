export {};

import "./rubise_button.js?v=4";
import "./rubise_dialog.js?v=5";

// Styled replacement for window.confirm(). The dialog is mounted inside the
// calling component so it inherits the panel theme tokens, and it resolves to
// true only when the confirm button is pressed (Escape, scrim, and the close
// button all resolve to false).
export function rubiseConfirm(host, message, {
  title = "",
  confirmLabel = "",
  cancelLabel = "",
  danger = false,
  // When set, the confirm button stays disabled until this exact text is typed.
  requirePhrase = "",
} = {}) {
  const translate = typeof host?.t === "function" ? host.t : null;
  const tr = (key, fallback) => {
    const value = translate ? translate(key) : "";
    return value && value !== key ? value : fallback;
  };
  return new Promise((resolve) => {
    const root = host?.renderRoot || host?.shadowRoot || document.body;
    const dialog = document.createElement("rubise-dialog");
    dialog.heading = title || tr("common.confirm", "Confirm");
    dialog.icon = danger ? "mdi:alert-outline" : "mdi:help-circle-outline";
    if (danger) dialog.tone = "danger";

    const body = document.createElement("div");
    body.style.whiteSpace = "pre-line";
    body.textContent = String(message ?? "");

    const cancel = document.createElement("rubise-button");
    cancel.slot = "secondaryAction";
    cancel.setAttribute("dialogAction", "cancel");
    cancel.textContent = cancelLabel || tr("common.cancel", "Cancel");

    const confirm = document.createElement("rubise-button");
    confirm.slot = "primaryAction";
    confirm.raised = true;
    if (danger) confirm.classList.add("danger");
    confirm.setAttribute("dialogAction", "confirm");
    confirm.textContent = confirmLabel || tr("common.confirm", "Confirm");

    const children = [body];
    if (requirePhrase) {
      const input = document.createElement("rubise-textfield");
      input.label = tr("common.typeToConfirm", "Type the phrase to confirm");
      input.helper = requirePhrase;
      input.style.marginTop = "12px";
      confirm.disabled = true;
      input.addEventListener("input", (event) => {
        confirm.disabled = String(event.target.value ?? "") !== requirePhrase;
      });
      children.push(input);
    }
    dialog.append(...children, cancel, confirm);
    dialog.addEventListener("closed", (event) => {
      dialog.remove();
      resolve(event.detail?.action === "confirm");
    }, { once: true });
    root.appendChild(dialog);
    dialog.open = true;
  });
}
