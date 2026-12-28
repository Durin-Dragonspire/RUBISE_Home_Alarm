import { cloneValue, sameValue, flattenPatch, getPathValue, setPathValue } from "./config_mutation_helpers.js?v=3";

function sectionValue(config, section) {
  if (section === "rf_bridge_settings") return config.rf_bridge || {};
  if (section === "sensor_alerts") return config.notifications?.sensor_alerts || {};
  if (section === "notification_history_settings") return config.notification_history_settings || {};
  if (section === "audit_log_settings") return config.audit_log_settings || {};
  if (section.startsWith("recipes_")) return config.sensor_manager?.recipes?.[section.slice(8)] || {};
  return config[section] || {};
}

// Most commands replace a whole record and are never repeated by themselves.
// A device patch names the fields it changes, so those can be compared.
function patchedRecord(config, item) {
  if (item.section !== "notification_devices" || item.data?.action !== "patch") return undefined;
  return config?.notifications?.devices?.[item.data.device_id];
}

function overlaps(left, right) {
  if ((left.options.command || right.options.command) &&
      (left.options.domains || []).some(domain => (right.options.domains || []).includes(domain))) return true;
  if (left.section !== right.section) return false;
  return left.entries.some(a => right.entries.some(b => {
    const x = a.path || [], y = b.path || [];
    return x.slice(0, Math.min(x.length, y.length)).every((v, i) => v === y[i]);
  }));
}

function covers(path, other) {
  const outer = path || [], inner = other || [];
  return outer.length <= inner.length && outer.every((part, index) => part === inner[index]);
}

// A write that replaces its whole target cannot be corrected field by field,
// so a refused copy is dropped instead of waiting for an overlapping edit.
function isWholesale(item) {
  return Boolean(item.options.command || item.options.atomicSection || item.options.dialogOwned);
}

function mergeDisjoint(base, local, remote) {
  if (sameValue(local, base)) return cloneValue(remote);
  if (sameValue(remote, base) || sameValue(local, remote)) return cloneValue(local);
  const object = value => value && typeof value === "object" && !Array.isArray(value);
  if (!object(base) || !object(local) || !object(remote)) throw new Error("overlapping_edit");
  const result = {};
  for (const key of new Set([...Object.keys(base), ...Object.keys(local), ...Object.keys(remote)])) {
    const value = mergeDisjoint(base[key], local[key], remote[key]);
    if (value !== undefined) result[key] = value;
  }
  return result;
}

function stableIdMap(values) {
  if (!Array.isArray(values)) return null;
  const map = new Map();
  for (const value of values) {
    const id = value && typeof value === "object" && !Array.isArray(value)
      ? String(value.id || "") : "";
    if (!id || map.has(id)) return null;
    map.set(id, value);
  }
  return map;
}

function mergeApplyMine(base, local, remote) {
  if (sameValue(local, base)) return cloneValue(remote);
  if (sameValue(remote, base) || sameValue(local, remote)) return cloneValue(local);
  const plain = value => value && typeof value === "object" && !Array.isArray(value);
  if (plain(base) && plain(local) && plain(remote)) {
    const result = {};
    for (const key of new Set([...Object.keys(base), ...Object.keys(local), ...Object.keys(remote)])) {
      const value = mergeApplyMine(base[key], local[key], remote[key]);
      if (value !== undefined) result[key] = value;
    }
    return result;
  }
  if (Array.isArray(base) && Array.isArray(local) && Array.isArray(remote)) {
    const baseMap = stableIdMap(base), localMap = stableIdMap(local), remoteMap = stableIdMap(remote);
    if (!baseMap || !localMap || !remoteMap) return cloneValue(local);
    const result = [];
    for (const remoteValue of remote) {
      const id = String(remoteValue.id);
      if (baseMap.has(id) && !localMap.has(id)) continue;
      result.push(localMap.has(id)
        ? mergeApplyMine(baseMap.get(id), localMap.get(id), remoteValue)
        : cloneValue(remoteValue));
    }
    for (const localValue of local) {
      const id = String(localValue.id);
      if (remoteMap.has(id)) continue;
      if (baseMap.has(id) && sameValue(localValue, baseMap.get(id))) continue;
      result.push(cloneValue(localValue));
    }
    return result;
  }
  return cloneValue(local);
}

const COMMAND_IDENTITY_KEYS = ["id", "user_id", "sensor_id", "source_id", "zone_key", "managed_id"];

// Commands replace a record wholesale, so their "fields" are the record ids
// that pendingFor() matches against rows.
function operationFields(item) {
  if (!item.options.command) return item.entries.map(entry => (entry.path || []).join("."));
  const data = item.data && typeof item.data === "object" ? item.data : {};
  return [...new Set(COMMAND_IDENTITY_KEYS
    .map(key => data[key])
    .filter(value => typeof value === "string" || typeof value === "number")
    .map(String)
    .filter(Boolean))];
}

export class ConfigMutationCoordinator {
  constructor({ getConfig, applyLocalPatch, saveSection, refreshConfig, onStatusChange,
    isOnline = () => typeof navigator === "undefined" || navigator.onLine !== false,
    isRejected = () => false } = {}) {
    Object.assign(this, { _getConfig: getConfig, _applyLocalPatch: applyLocalPatch,
      _saveSection: saveSection, _refreshConfig: refreshConfig,
      _onStatusChange: onStatusChange || (() => {}), _isOnline: isOnline, _isRejected: isRejected });
    this._queue = [];
    this._recent = [];
    this._running = null;
    this._connected = true;
    this._sequence = 0;
    this._discarding = false;
    this._discardedInFlight = [];
    this._discardError = null;
    this._lastSavedAt = null;
    this._lastOutcome = "saved";
    this._status = { state: "saved", dirtyCount: 0, pendingSections: [] };
  }
  get status() { return this._status; }
  get dirtyCount() { return this._queue.length; }
  get hasPendingWork() { return this._queue.length > 0 || this._running !== null || this._discarding; }
  connect() { this._connected = true; }
  disconnect() { this._connected = false; return this._running || Promise.resolve(); }
  updateStatus() { this._emit(); }

  enqueue({ section, data, pin, options = {} }) {
    const baseline = cloneValue(sectionValue(this._getConfig(), section));
    const entries = (options.atomicSection || options.command ? [{ path: null, value: data }] : flattenPatch(data))
      .filter(entry => options.command ||
        !sameValue(entry.value, entry.path ? getPathValue(baseline, entry.path) : baseline));
    if (!entries.length) return Promise.resolve({ ok: true, unchanged: true });
    let resolve;
    const completion = new Promise(done => { resolve = done; });
    const item = { sequence: ++this._sequence,
      operationId: globalThis.crypto?.randomUUID?.() || Array.from(
        crypto.getRandomValues(new Uint8Array(16)), byte => byte.toString(16).padStart(2, "0")).join(""),
      section, data: cloneValue(data), baseline, entries: cloneValue(entries), pin,
      options: { ...options }, state: "queued", resolve };
    if (options.command) item.record = cloneValue(patchedRecord(this._getConfig(), item));
    if (!options.atomicSection && !options.command) {
      item.data = {};
      for (const entry of entries) setPathValue(item.data, entry.path, cloneValue(entry.value));
    }
    if (!this._connected || !this._isOnline()) {
      this._markOffline(item);
    }
    this._queue.push(item);
    this._supersedeRejected();
    if (!options.command) this._applyLocalPatch(section, cloneValue(item.data), options);
    this._emit();
    void this._pump();
    return completion;
  }

  /**
   * A value the backend refused outright can never be saved, so a later edit of
   * the same field is its correction. Fields the correction did not touch move
   * into it: values validated together must be sent together.
   */
  _supersedeRejected() {
    for (const rejected of [...this._queue]) {
      if (!rejected.rejected || rejected.state !== "failed") continue;
      const correction = this._queue.slice(this._queue.indexOf(rejected) + 1).find(item =>
        item.section === rejected.section && !item.options.command && !item.options.atomicSection &&
        ["queued", "offline"].includes(item.state) &&
        rejected.entries.some(old => item.entries.some(entry => covers(entry.path, old.path))));
      if (!correction) continue;
      const kept = rejected.entries.filter(old =>
        !correction.entries.some(entry => covers(entry.path, old.path) || covers(old.path, entry.path)));
      correction.entries = [...cloneValue(kept), ...correction.entries];
      correction.data = {};
      for (const entry of correction.entries) setPathValue(correction.data, entry.path, cloneValue(entry.value));
      // The correction was typed over the refused optimistic value; conflict
      // checks must compare against what the server actually held.
      for (const { path } of rejected.entries) {
        setPathValue(correction.baseline, path, cloneValue(getPathValue(rejected.baseline, path)));
      }
      this._queue.splice(this._queue.indexOf(rejected), 1);
      this._notifyDiscard(rejected);
    }
  }

  _markOffline(item) {
    item.state = "offline";
    item.hadFailure = true;
    item.error = new Error("offline");
    item.resolve({ ok: false, error: item.error, operationId: item.operationId });
  }

  _emit() {
    const failed = this._queue.find(item => ["failed", "conflict", "offline", "unlock"].includes(item.state));
    const pendingItems = [...this._discardedInFlight, ...this._queue];
    this._status = {
      state: this._discarding ? "saving" :
        (this._discardError ? "discardFailed" :
          (failed?.state === "offline" ? "failed" : failed?.state || (this._queue.length ? "saving" : this._lastOutcome))),
      dirtyCount: pendingItems.length,
      pendingSections: [...new Set(pendingItems.map(item => item.section))],
      lastSavedAt: this._lastSavedAt,
      lastError: this._discardError?.message || failed?.error?.body?.message || failed?.error?.body?.error ||
        failed?.error?.message || (failed?.state === "offline" ? "offline" : ""),
      operations: [...this._recent, ...pendingItems.map(item => ({
        operationId: item.operationId, section: item.section, state: item.state,
        fields: operationFields(item),
      }))],
    };
    this._onStatusChange(this._status);
  }
  reapplyPending({ excludeOperationId } = {}) {
    for (const item of this._queue) if (!item.options.command && item.operationId !== excludeOperationId) {
      this._applyLocalPatch(item.section, cloneValue(item.data), item.options);
    }
  }
  _rebaseQueue(snapshot, { start = 0, section } = {}) {
    const projected = new Map();
    for (const [index, item] of this._queue.entries()) {
      if (item.options.command || (section && item.section !== section)) continue;
      const base = projected.get(item.section) ?? cloneValue(sectionValue(snapshot, item.section));
      if (index >= start && item.state !== "saving") {
        if (item.options.atomicSection) {
          item.data = mergeApplyMine(item.baseline, item.data, base);
          item.entries = [{ path: null, value: cloneValue(item.data) }];
        }
        item.baseline = cloneValue(base);
      }
      const next = item.options.atomicSection ? cloneValue(item.data) : base;
      if (!item.options.atomicSection) {
        for (const { path, value } of item.entries) setPathValue(next, path, cloneValue(value));
      }
      projected.set(item.section, next);
    }
  }
  rebasePending(snapshot = this._getConfig()) {
    this._rebaseQueue(snapshot);
    for (const item of this._queue) {
      if (item.state !== "saving" && !item.options.command) item.state = "queued";
    }
    this.reapplyPending();
    void this._pump();
    return this._queue.length;
  }
  _rebaseDisjoint(item, snapshot, remote = sectionValue(snapshot, item.section)) {
    if (item.options.command) {
      const record = patchedRecord(snapshot, item), fields = flattenPatch(item.data?.patch);
      return Boolean(item.record && record && fields.length) && fields.every(({ path }) =>
        getPathValue(record, path) !== undefined && sameValue(getPathValue(record, path), getPathValue(item.record, path)));
    }
    // What the panel cannot look up, before or now, cannot be called unchanged.
    const missing = path => getPathValue(remote, path) === undefined && getPathValue(item.baseline, path) === undefined;
    if (item.entries.some(entry => entry.path ? missing(entry.path)
      : !Object.keys(remote).length && !Object.keys(item.baseline).length)) return false;
    if (item.options.atomicSection) {
      try {
        item.data = mergeDisjoint(item.baseline, item.data, remote);
        item.entries = [{ path: null, value: cloneValue(item.data) }];
        item.baseline = cloneValue(remote);
        return true;
      } catch (_) { return false; }
    }
    if (!item.entries.every(entry => sameValue(
      entry.path ? getPathValue(remote, entry.path) : remote,
      entry.path ? getPathValue(item.baseline, entry.path) : item.baseline))) return false;
    item.baseline = cloneValue(remote);
    if (!item.options.atomicSection) {
      item.data = {};
      for (const entry of item.entries) setPathValue(item.data, entry.path, cloneValue(entry.value));
    }
    return true;
  }
  /**
   * Fetches the current settings after a stale refusal and moves the edit onto
   * them, unless somebody else changed the same thing. The refresh also adopts
   * the new revision, so the server would no longer refuse the other waiting
   * edits: each is compared here, on top of the edits queued before it.
   */
  async _mergeStale(item, error) {
    if (error.body.snapshot && !this._rebaseDisjoint(item, error.body.snapshot)) return false;
    if (this._queue.some(other => other.options.command && !other.record)) return false;
    const latest = await this._refreshConfig({ allowDirty: true, reason: "disjoint_rebase" });
    if (!latest) return false;
    const merged = this._rebaseDisjoint(item, latest);
    const projected = new Map();
    for (const other of this._queue) {
      const base = projected.get(other.section) ?? cloneValue(sectionValue(latest, other.section));
      if (other !== item && other.state !== "conflict" &&
          !this._rebaseDisjoint(other, latest, base)) {
        other.state = "conflict";
        other.hadFailure = true;
        other.error = error;
        other.resolve({ ok: false, error, operationId: other.operationId });
      }
      if (other.options.command) continue;
      for (const entry of other.entries) {
        if (entry.path) setPathValue(base, entry.path, cloneValue(entry.value));
      }
      projected.set(other.section, other.options.atomicSection ? cloneValue(other.data) : base);
    }
    return merged;
  }
  _nextEligibleItem() {
    return this._queue.find((candidate, index) => candidate.state === "queued" &&
      !this._queue.slice(0, index).some(previous => overlaps(previous, candidate)));
  }
  _notifyDiscard(item) {
    try {
      item?.options?.onDiscard?.(item.error);
    } catch (callbackError) {
      console.error("[HomeAlarm] Discard callback failed", callbackError);
    }
  }
  _pump() {
    if (this._running) return this._running;
    if (this._discarding) return Promise.resolve();
    if (!this._connected || !this._isOnline()) return Promise.resolve();
    this._running = Promise.resolve().then(async () => {
      while (this._connected && this._isOnline()) {
        const item = this._nextEligibleItem();
        if (!item) break;
        item.state = "saving";
        this._emit();
        try {
          let result;
          for (let attempt = 0; ; attempt++) {
            try {
              result = await this._saveSection({ section: item.section, data: cloneValue(item.data),
                pin: item.pin, options: item.options, operationId: item.operationId, reason: "completed_edit" });
              if (result?.ok === false) throw result.error || new Error("config_save_failed");
              break;
            } catch (error) {
              if (error?.body?.code !== "stale_config_revision" || attempt >= 2 ||
                  !await this._mergeStale(item, error).catch(() => false)) throw error;
            }
          }
          this._queue.splice(this._queue.indexOf(item), 1);
          const runtimeApplication = result?.response?.runtime_application?.status
            || result?.runtime_application?.status;
          this._lastOutcome = result?.auditPending ? "auditPending" :
            (["degraded", "unavailable", "unconfirmed"].includes(result?.response?.runtime_reload) ||
             ["degraded", "unavailable", "unconfirmed"].includes(result?.runtime_reload) ||
             [
               "failed", "partial_failure", "outcome_unknown", "unavailable", "disabled",
             ].includes(runtimeApplication))
              ? "runtimeDegraded" : "saved";
          this._recent = [...this._recent, {
            operationId: item.operationId, section: item.section, state: this._lastOutcome,
            fields: operationFields(item),
          }].slice(-8);
          if (!result?.auditPending) this._lastSavedAt = Date.now();
          if (item.hadFailure && typeof item.options.onRetrySuccess === "function") {
            try { item.options.onRetrySuccess(item.options.command ? result : { ok: true, response: result }); }
            catch (callbackError) { console.error("[HomeAlarm] Retried configuration callback failed", callbackError); }
          }
          item.resolve(item.options.command ? result : { ok: true, response: result });
        } catch (error) {
          const retried = item.hadFailure;
          item.hadFailure = true;
          item.error = error;
          item.rejected = this._isRejected(error);
          item.state = error?.body?.code === "stale_config_revision" ? "conflict" :
            Number(error?.status || error?.status_code) === 423 ? "unlock" : "failed";
          item.resolve({ ok: false, error, operationId: item.operationId });
          // The caller settled on the first failure and cannot withdraw a retry
          // that is refused; drop it here so it does not block later saves.
          if (retried && item.rejected && (isWholesale(item) || error?.pinRefused)) {
            this._queue.splice(this._queue.indexOf(item), 1);
            this._notifyDiscard(item);
            try { item.options.onRetryError?.(error); }
            catch (callbackError) { console.error("[HomeAlarm] Retried configuration callback failed", callbackError); }
            this._refreshRequested = true;
          }
          this._supersedeRejected();
        }
        this.reapplyPending();
        this._emit();
      }
    }).finally(() => {
      this._running = null;
      if (this._refreshRequested) {
        this._refreshRequested = false;
        void this._restoreAuthoritative();
      }
      if (!this._connected || !this._isOnline()) {
        for (const item of this._queue) if (item.state === "queued") this._markOffline(item);
      }
      this._emit();
      // enqueue() can run after the loop observes no eligible item but before
      // this promise clears _running.  In that window enqueue() sees a pump in
      // progress and cannot start another one, so explicitly close the race.
      if (this._connected && this._isOnline() && this._nextEligibleItem()) {
        void this._pump();
      }
    });
    return this._running;
  }
  async retry() {
    if (this._running) await this._running;
    for (const item of this._queue) if (["failed", "offline", "unlock"].includes(item.state)) item.state = "queued";
    await this._pump();
    return { ok: !this._queue.length };
  }
  async flush() { await this._pump(); return { ok: !this._queue.length }; }
  async drain() { return this.flush(); }
  async resolveOperation(operationId, keepLocal) {
    if (this._running) await this._running;
    const item = this._queue.find(candidate => candidate.operationId === operationId);
    if (!item) return { ok: true };
    // Remove "use current" intent before refreshing.  Otherwise the panel's
    // snapshot adoption hook immediately reapplies the draft being discarded.
    const originalIndex = this._queue.indexOf(item);
    if (!keepLocal) this._queue.splice(originalIndex, 1);
    this._emit();
    let snapshot = null;
    try {
      // The panel's dirty check reads emitted status, and the remaining queue
      // is reapplied below, so this refresh must not be refused as "dirty".
      snapshot = await this._refreshConfig({
        allowDirty: true,
        reason: "resolve_edit",
      });
    } catch (_) {
      snapshot = null;
    }
    if (!snapshot) {
      if (!keepLocal) this._queue.splice(originalIndex, 0, item);
      this._emit();
      return { ok: false };
    }
    this._rebaseQueue(snapshot, { start: originalIndex, section: item.section });
    if (keepLocal) {
      item.state = "queued";
    } else {
      item.resolve({ ok: false, discarded: true });
      this._notifyDiscard(item);
    }
    this.reapplyPending();
    await this._pump();
    this._emit();
    return { ok: !this._queue.some(candidate => candidate.operationId === operationId) };
  }
  /**
   * Synchronously drop a settled rejected write so Retry cannot see it before
   * its dialog reopens and later saves do not queue behind it. Refresh is
   * best-effort afterward; chip "Use current" still uses resolveOperation.
   */
  dropFailed(operationId) {
    const index = this._queue.findIndex(candidate => candidate.operationId === operationId);
    if (index < 0) return { ok: true };
    const item = this._queue[index];
    if (item.state === "saving") return { ok: false, busy: true };
    this._queue.splice(index, 1);
    this._emit();
    item.resolve({ ok: false, discarded: true });
    this._notifyDiscard(item);
    return { ok: true, item };
  }
  async withdrawFailed(operationId) {
    if (this._running) await this._running;
    const dropped = this.dropFailed(operationId);
    if (!dropped.ok) return dropped;
    await this._restoreAuthoritative();
    return { ok: true };
  }
  async _restoreAuthoritative() {
    try {
      await this._refreshConfig({ allowDirty: true, reason: "withdraw_failed" });
    } catch (_) {
      /* best-effort baseline refresh only */
    }
    this.reapplyPending();
    this._emit();
    if (this._connected && this._isOnline() && this._nextEligibleItem()) void this._pump();
  }
  async discard({ refresh = true } = {}) {
    if (this._running) await this._running;
    if (this._discarding) return { ok: false, busy: true };
    const discarded = [...this._queue];
    // Clear first so snapshot adoption cannot call reapplyPending() and put
    // the discarded values straight back into the rendered configuration.
    this._queue = [];
    this._discarding = true;
    this._discardedInFlight = discarded;
    this._discardError = null;
    this._emit();
    try {
      if (refresh && discarded.length) {
        let snapshot = null;
        try {
          // Discarded items are still listed in emitted status until this
          // settles; the queue itself is already empty.
          snapshot = await this._refreshConfig({ allowDirty: true, reason: "discard_local" });
        } catch (error) {
          this._discardError = error instanceof Error
            ? error : new Error("configuration_refresh_failed");
          snapshot = null;
        }
        if (!snapshot) {
          this._discardError ||= new Error("configuration_refresh_failed");
          this._queue = [...discarded, ...this._queue];
          this.reapplyPending();
          return { ok: false };
        }
      }
      for (const item of discarded) {
        item.resolve({ ok: false, discarded: true });
        this._notifyDiscard(item);
      }
      this._discardError = null;
      return { ok: true };
    } finally {
      this._discarding = false;
      this._discardedInFlight = [];
      this._emit();
      if (this._connected && this._isOnline() && this._nextEligibleItem()) void this._pump();
    }
  }
  invalidateScope({ type, sensorId, sensorInstanceId } = {}) {
    if (type !== "sensor") return 0;
    const removed = this._queue.filter(item => item.state !== "saving" &&
      ((sensorId && item.options.scope?.sensorId === sensorId) ||
       (sensorInstanceId && item.options.scope?.sensorInstanceId === sensorInstanceId)));
    this._queue = this._queue.filter(item => !removed.includes(item));
    for (const item of removed) {
      item.resolve({ ok: false, discarded: true });
      this._notifyDiscard(item);
    }
    this._emit();
    return removed.length;
  }
}
