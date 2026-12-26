/** Return true only for errors attributable to this panel instance. */
export function isOwnedPanelRuntimeError(event, panel) {
  const path = typeof event?.composedPath === "function" ? event.composedPath() : [];
  if (path.some((node) => node === panel || node?.closest?.("home-alarm-panel") === panel)) {
    return true;
  }

  const evidence = [event?.filename, event?.error?.stack]
    .filter((value) => typeof value === "string")
    .join("\n")
    .replaceAll("\\", "/");
  return /(?:^|\/)home_alarm\/(?:panel\.js|components\/)/.test(evidence);
}
