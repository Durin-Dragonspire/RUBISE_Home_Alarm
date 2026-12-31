/**
 * Close a config dialog immediately on Save, keep the draft for recovery, and
 * reopen only when the backend rejects the mutation for a non-conflict reason.
 *
 * Stale-revision conflicts stay in the panel status chip (Use current / Apply
 * mine). Queued writes reopen only on a definitive rejection; see
 * isDefinitiveRejection.
 */

const dialogOwnedCallbacks = new WeakSet();

function errorStatus(error) {
  return Number(error?.status || error?.status_code || 0);
}

function isStaleRevision(error) {
  return String(error?.body?.code || error?.code || "").trim() === "stale_config_revision";
}

/** Direct-promise dialogs have no queue retry, so any real failure reopens. */
export function isDialogReopenError(error) {
  if (!error || error.discarded) return false;
  return !isStaleRevision(error);
}

/**
 * A queued write the backend refused outright (validation, PIN, permission).
 * Transport failures and 5xx may have committed, so they stay queued: the
 * chip's Retry replays the same operation ID instead of minting a new one.
 * Config Lock (423) and stale revisions are resolved from the chip as well.
 */
export function isDefinitiveRejection(error) {
  const status = errorStatus(error);
  if (status < 400 || status >= 500 || status === 423) return false;
  return !isStaleRevision(error);
}

export function isDialogOwnedCallback(callback) {
  return typeof callback === "function" && dialogOwnedCallbacks.has(callback);
}

/**
 * Route a settled queue result to the caller's callbacks. A closed dialog
 * takes over retry only for a definitive rejection. A refused dialog, command
 * or whole-section write (`wholesale`) is withdrawn from the queue so the next
 * save is not blocked behind it and chip Retry cannot resubmit it. Discarded
 * or withdrawn work never reopens.
 */
export function completeQueuedMutation(result, { onSuccess, onError, withdraw, wholesale = false } = {}) {
  if (result?.discarded) return;
  if (result?.ok !== false) {
    onSuccess?.(result);
    return;
  }
  const rejected = isDefinitiveRejection(result.error);
  const dialogOwned = isDialogOwnedCallback(onError);
  if (dialogOwned && !rejected) return;
  if (rejected && (dialogOwned || wholesale)) withdraw?.(result.operationId);
  onError?.(result.error);
}

export function submitDialogMutation({
  close,
  reopen,
  dispatch,
  draft = null,
} = {}) {
  const remembered = draft == null ? null : structuredCloneSafe(draft);
  try {
    close?.();
  } catch (error) {
    console.error("[HomeAlarm] Dialog close failed", error);
  }

  const onError = (error) => {
    if (!isDialogReopenError(error)) return;
    try {
      reopen?.(remembered, error);
    } catch (callbackError) {
      console.error("[HomeAlarm] Dialog reopen failed", callbackError);
    }
  };
  dialogOwnedCallbacks.add(onError);

  const result = dispatch?.({
    onError,
    onDiscard: () => {},
  });

  if (result && typeof result.then === "function") {
    return result.then(
      (value) => value,
      (error) => {
        onError(error);
        throw error;
      },
    );
  }
  return result;
}

/**
 * Operation id for a direct (unqueued) dialog write. Saving the same body
 * again after a reopen reuses the id so the backend replays a committed
 * receipt instead of creating twice; an edited body needs a fresh id because
 * the backend rejects a reused id with a different intent.
 */
export function stableOperation(previous, body) {
  const intent = JSON.stringify(body ?? null);
  if (previous?.operationId && previous.intent === intent) return previous;
  const operationId = globalThis.crypto?.randomUUID?.()
    || `dialog-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  return { operationId, intent };
}

function structuredCloneSafe(value) {
  if (typeof structuredClone === "function") {
    try {
      return structuredClone(value);
    } catch (_) {
      /* fall through */
    }
  }
  try {
    return JSON.parse(JSON.stringify(value));
  } catch (_) {
    return value;
  }
}

/**
 * Return whether a save-status operation list still has work for a section.
 * Optional `id` matches against dotted field paths when present.
 */
export function pendingFor(saveStatus, section, id = null) {
  const operations = Array.isArray(saveStatus?.operations) ? saveStatus.operations : [];
  const sectionKey = String(section || "");
  if (!sectionKey) return false;
  const idText = id == null || id === "" ? null : String(id);
  return operations.some((operation) => {
    if (!operation || operation.section !== sectionKey) return false;
    if (!["queued", "saving", "offline", "failed", "conflict", "unlock"].includes(operation.state)) {
      return false;
    }
    if (!idText) return true;
    const fields = Array.isArray(operation.fields) ? operation.fields : [];
    return fields.some((field) => {
      const text = String(field || "");
      return text === idText || text.startsWith(`${idText}.`) || text.includes(`.${idText}`);
    });
  });
}
