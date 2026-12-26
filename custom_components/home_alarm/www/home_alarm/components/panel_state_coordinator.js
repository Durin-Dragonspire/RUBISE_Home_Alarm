const SYNC_STATES = new Set([
  "synchronized", "reconciling", "offline", "stale", "conflict", "error",
]);

function normalizeSync(value = {}) {
  const source = value?.sync && typeof value.sync === "object" ? value.sync : value;
  const revision = Number(source?.revision || 0);
  return {
    revision: Number.isFinite(revision) ? Math.max(0, revision) : 0,
    domainRevisions: { ...(source?.domain_revisions || {}) },
    updatedAt: String(source?.updated_at || ""),
    source: String(source?.source || ""),
    operationId: String(source?.operation_id || ""),
  };
}

function uniqueStrings(values) {
  return [...new Set((values || []).map(value => String(value || "")).filter(Boolean))];
}

export class PanelStateCoordinator {
  constructor({ fetchConfig, fetchStatus, applySnapshot, getDirtySections, onStatusChange } = {}) {
    this._fetchConfig = fetchConfig;
    this._fetchStatus = fetchStatus;
    this._applySnapshot = applySnapshot;
    this._getDirtySections = getDirtySections || (() => []);
    this._onStatusChange = onStatusChange;
    this._sync = normalizeSync();
    this._state = "stale";
    this._reason = "startup";
    this._online = typeof navigator === "undefined" ? true : navigator.onLine !== false;
    this._hiddenAt = 0;
    this._lastCheckedAt = 0;
    this._lastReconciledAt = 0;
    this._latestEventRevision = 0;
    this._requestGeneration = 0;
    this._statusGeneration = 0;
    this._pendingRuntimeRefresh = null;
    this._inflight = null;
    this._pendingReconcile = null;
    this._queuedEvent = null;
    this._ownOperations = new Map();
    this._unsubscribe = null;
    this._subscriptionGeneration = 0;
    this._subscriptionConnection = null;
    this._subscriptionRetryTimer = null;
    this._subscriptionRetryAttempt = 0;
    this._reconnectRetryTimer = null;
    this._disconnected = false;
    this._runtimeSequence = 0;
    this._runtimeUpdateQueued = false;
    this._emit();
  }

  get diagnostics() {
    return {
      state: this._state,
      reason: this._reason,
      revision: this._sync.revision,
      domainRevisions: { ...this._sync.domainRevisions },
      updatedAt: this._sync.updatedAt,
      lastCheckedAt: this._lastCheckedAt,
      lastReconciledAt: this._lastReconciledAt,
      runtimeSequence: this._runtimeSequence,
      online: this._online,
      conflictDomains: uniqueStrings(this._queuedEvent?.domains),
    };
  }

  get revision() {
    return this._sync.revision;
  }

  _setState(state, reason = "") {
    this._state = SYNC_STATES.has(state) ? state : "error";
    this._reason = String(reason || "");
    this._emit();
  }

  _emit() {
    this._onStatusChange?.(this.diagnostics);
  }

  adoptSnapshot(snapshot, { reason = "snapshot" } = {}) {
    const syncSource = snapshot?._sync || snapshot?.sync;
    if (!snapshot || typeof snapshot !== "object" || !syncSource || typeof syncSource !== "object") {
      this._setState("stale", "snapshot_revision_missing");
      return false;
    }
    const next = normalizeSync(syncSource);
    if (next.revision < this._sync.revision) {
      this._setState("stale", "older_snapshot_ignored");
      return false;
    }
    this._sync = next;
    this._statusGeneration += 1;
    this._latestEventRevision = Math.max(this._latestEventRevision, this._sync.revision);
    this._lastCheckedAt = Date.now();
    this._lastReconciledAt = Date.now();
    this._setState("synchronized", reason);
    return true;
  }

  createOperationId(prefix = "panel") {
    const random = globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const id = `${prefix}-${random}`;
    this._ownOperations.set(id, Date.now());
    this._pruneOperations();
    return id;
  }

  markCommitted(response, { operationId = "", domains = [] } = {}) {
    const next = normalizeSync(response?.sync || response?._sync || {});
    if (!next.revision) {
      this._setState("stale", "commit_revision_missing");
      if (!this._disconnected) void this.checkRevision({ reason: "commit_revision_missing" });
      return false;
    }
    if (next.revision < this._sync.revision) {
      // A slower request completed after a newer commit/reconciliation. Its
      // snapshot must not be admitted by the root panel.
      return false;
    }
    this._sync = next;
    this._statusGeneration += 1;
    if (operationId) this._ownOperations.set(operationId, Date.now());
    this._latestEventRevision = Math.max(this._latestEventRevision, next.revision);
    this._lastCheckedAt = Date.now();
    const queued = this._queuedEvent;
    if (queued && Number(queued.revision || 0) <= next.revision) {
      this._queuedEvent = null;
    } else if (queued && !uniqueStrings(this._getDirtySections?.()).length) {
      void this.reconcile({
        reason: "external_change_after_save",
        domains: queued.domains,
        expectedRevision: queued.revision,
        force: true,
      }).catch(() => {});
      return true;
    } else if (queued) {
      this._setState("conflict", "newer_external_change_after_save");
      return true;
    }
    this._setState("synchronized", `saved:${uniqueStrings(domains).join(",") || "config"}`);
    return true;
  }

  noteStaleWrite(response = {}, { domains = [] } = {}) {
    const remote = normalizeSync(response?.sync || response?._sync || {});
    this._latestEventRevision = Math.max(this._latestEventRevision, remote.revision);
    this._queuedEvent = {
      revision: remote.revision,
      domains: uniqueStrings(domains),
      snapshot: response?.snapshot || null,
    };
    this._setState("conflict", "stale_write_rejected");
  }

  _pruneOperations() {
    const cutoff = Date.now() - 120000;
    for (const [id, timestamp] of this._ownOperations) {
      if (timestamp < cutoff) this._ownOperations.delete(id);
    }
  }

  async subscribe(connection) {
    if (!connection?.subscribeEvents) return;
    if (this._unsubscribe && this._subscriptionConnection === connection) return;
    if (this._unsubscribe) {
      try { this._unsubscribe(); } catch (_) { /* best effort */ }
      this._unsubscribe = null;
    }
    clearTimeout(this._subscriptionRetryTimer);
    this._subscriptionRetryTimer = null;
    this._subscriptionConnection = connection;
    this._disconnected = false;
    const generation = ++this._subscriptionGeneration;
    try {
      const unsubscribe = await connection.subscribeEvents(
        event => this.handleConfigEvent(event?.data || event || {}),
        "home_alarm_config_changed"
      );
      if (generation !== this._subscriptionGeneration || this._disconnected) {
        try { unsubscribe?.(); } catch (_) { /* best effort */ }
        return;
      }
      const recoveredFromFailure = this._subscriptionRetryAttempt > 0;
      this._unsubscribe = unsubscribe;
      this._subscriptionRetryAttempt = 0;
      // Events emitted between the initial HTTP snapshot and first successful
      // subscription are just as unreplayable as events missed during a retry.
      // Always close the gap with the lightweight revision endpoint.
      void this.checkRevision({
        reason: recoveredFromFailure
          ? "event_subscription_restored"
          : "event_subscription_established",
      });
    } catch (_) {
      if (generation === this._subscriptionGeneration && !this._disconnected && this._online) {
        this._unsubscribe = null;
        this._setState("stale", "event_subscription_failed");
        const delay = Math.min(30000, 1000 * (2 ** this._subscriptionRetryAttempt));
        this._subscriptionRetryAttempt = Math.min(5, this._subscriptionRetryAttempt + 1);
        this._subscriptionRetryTimer = setTimeout(() => {
          this._subscriptionRetryTimer = null;
          if (!this._disconnected && this._online) void this.subscribe(this._subscriptionConnection);
        }, delay);
      }
    }
  }

  handleConfigEvent(payload = {}) {
    if (this._disconnected || !this._online) return;
    const eventSync = normalizeSync(payload);
    const revision = eventSync.revision;
    const operationId = eventSync.operationId;
    const domains = uniqueStrings(payload.domains || []);
    this._pruneOperations();
    if (!revision || revision <= this._sync.revision) return;
    if (revision < this._latestEventRevision) return;
    this._latestEventRevision = Math.max(this._latestEventRevision, revision);
    if (operationId && this._ownOperations.has(operationId)) {
      this._sync = eventSync;
      this._statusGeneration += 1;
      if (this._queuedEvent && Number(this._queuedEvent.revision || 0) <= revision) {
        this._queuedEvent = null;
      }
      this._lastCheckedAt = Date.now();
      this._setState("synchronized", "own_operation_event");
      return;
    }
    const dirty = uniqueStrings(this._getDirtySections?.());
    if (dirty.length) {
      this._queuedEvent = {
        ...payload,
        revision,
        domains: uniqueStrings([...(this._queuedEvent?.domains || []), ...domains]),
      };
      this._setState("conflict", `dirty:${dirty.join(",")}`);
      return;
    }
    void this.reconcile({
      reason: "external_change",
      domains,
      expectedRevision: revision,
    }).catch(() => {});
  }

  _queueReconcile({ reason, domains, expectedRevision, allowDirty }) {
    const previous = this._pendingReconcile || {};
    this._pendingReconcile = {
      reason: String(reason || previous.reason || "queued_reconcile"),
      domains: uniqueStrings([...(previous.domains || []), ...uniqueStrings(domains)]),
      expectedRevision: Math.max(
        Number(previous.expectedRevision || 0),
        Number(expectedRevision || 0),
      ),
      allowDirty: Boolean(previous.allowDirty || allowDirty),
    };
  }

  _drainQueuedReconcile() {
    if (this._disconnected || !this._online) return Promise.resolve(null);
    const pending = this._pendingReconcile;
    if (!pending) return Promise.resolve(null);
    this._pendingReconcile = null;
    if (pending.expectedRevision > 0 && pending.expectedRevision <= this._sync.revision) {
      return Promise.resolve(null);
    }
    return this.reconcile({ ...pending, force: true });
  }

  async reconcile({ reason = "manual", domains = [], expectedRevision = 0, force = false, allowDirty = false } = {}) {
    if (this._disconnected) return null;
    if (!this._online) {
      this._setState("offline", reason);
      return null;
    }
    const dirty = uniqueStrings(this._getDirtySections?.());
    if (dirty.length && !allowDirty) {
      // Only surface a sync conflict when a newer remote revision is actually
      // pending. A local dirty queue must not invent "external changes" from an
      // explicit reload-config at the current revision.
      const remoteRevision = Math.max(
        Number(expectedRevision || 0),
        Number(this._latestEventRevision || 0),
      );
      if (remoteRevision > this._sync.revision) {
        if (!this._queuedEvent) {
          this._queuedEvent = {
            revision: remoteRevision,
            domains: uniqueStrings(domains.length ? domains : dirty),
          };
        } else if (domains.length) {
          this._queuedEvent = {
            ...this._queuedEvent,
            domains: uniqueStrings([...(this._queuedEvent.domains || []), ...domains]),
          };
        }
        this._setState("conflict", `dirty:${dirty.join(",")}`);
      }
      return null;
    }
    if (this._inflight && !force) {
      this._queueReconcile({ reason, domains, expectedRevision, allowDirty });
      const active = this._inflight;
      return active.then(
        () => this._drainQueuedReconcile(),
        error => this._pendingReconcile
          ? this._drainQueuedReconcile()
          : Promise.reject(error),
      );
    }
    const generation = ++this._requestGeneration;
    this._setState("reconciling", reason);
    const task = (async () => {
      try {
        const snapshot = await this._fetchConfig?.({ domains: uniqueStrings(domains), reason });
        if (
          !snapshot
          || typeof snapshot !== "object"
          || !snapshot._sync
          || typeof snapshot._sync !== "object"
          || !Object.prototype.hasOwnProperty.call(snapshot._sync, "revision")
        ) {
          throw new Error("invalid_config_snapshot");
        }
        const next = normalizeSync(snapshot?._sync || {});
        const minimumRevision = Math.max(expectedRevision || 0, this._latestEventRevision || 0);
        if (generation !== this._requestGeneration) {
          return null;
        }
        if (minimumRevision && next.revision < minimumRevision) {
          this._setState("stale", "revision_behind_expected");
          return null;
        }
        // A commit or event may advance the coordinator while this request is
        // in flight. Never apply an older payload to the UI and only reject it
        // afterwards in adoptSnapshot().
        if (next.revision < this._sync.revision) {
          this._setState("stale", "older_snapshot_ignored");
          return null;
        }
        this._applySnapshot?.(snapshot, { reason, domains: uniqueStrings(domains) });
        this._queuedEvent = null;
        this.adoptSnapshot(snapshot, { reason });
        return snapshot;
      } catch (error) {
        if (generation === this._requestGeneration && !this._disconnected) {
          if (this._queuedEvent && uniqueStrings(this._getDirtySections?.()).length) {
            this._setState("conflict", "reconciliation_failed_local_preserved");
          } else {
            this._setState("error", error?.message || reason);
          }
        }
        throw error;
      } finally {
        if (this._inflight === task) this._inflight = null;
      }
    })();
    this._inflight = task;
    return task;
  }

  async checkRevision({ reason = "revision_check", runtimeRefresh } = {}) {
    if (!this._online || this._disconnected) return null;
    if (typeof runtimeRefresh === "function") {
      this._pendingRuntimeRefresh = runtimeRefresh;
    }
    const generation = ++this._statusGeneration;
    try {
      const status = await this._fetchStatus?.();
      if (
        generation !== this._statusGeneration
        || !this._online
        || this._disconnected
      ) return null;
      const statusSync = status?.sync && typeof status.sync === "object"
        ? status.sync
        : status;
      if (
        !status
        || typeof status !== "object"
        || !statusSync
        || typeof statusSync !== "object"
        || !Object.prototype.hasOwnProperty.call(statusSync, "revision")
      ) {
        const refreshRuntime = this._pendingRuntimeRefresh;
        this._pendingRuntimeRefresh = null;
        refreshRuntime?.();
        this._setState("stale", "invalid_sync_status");
        return null;
      }
      this._lastCheckedAt = Date.now();
      const remote = normalizeSync(statusSync);
      const refreshRuntime = this._pendingRuntimeRefresh;
      this._pendingRuntimeRefresh = null;
      refreshRuntime?.();
      const minimumRevision = Math.max(
        this._latestEventRevision,
        Number(this._queuedEvent?.revision || 0),
      );
      if (remote.revision < this._sync.revision || remote.revision < minimumRevision) {
        this._setState("stale", "status_revision_behind");
        return status;
      }
      if (remote.revision > this._sync.revision) {
        this._latestEventRevision = Math.max(this._latestEventRevision, remote.revision);
        const dirty = uniqueStrings(this._getDirtySections?.());
        if (dirty.length) {
          this._latestEventRevision = Math.max(this._latestEventRevision, remote.revision);
          this._queuedEvent = {
            revision: remote.revision,
            domains: uniqueStrings(this._queuedEvent?.domains?.length ? this._queuedEvent.domains : dirty),
          };
          this._setState("conflict", `revision_check_dirty:${dirty.join(",")}`);
          return status;
        }
        return this.reconcile({ reason, expectedRevision: remote.revision });
      }
      if (this._queuedEvent && uniqueStrings(this._getDirtySections?.()).length) {
        this._setState("conflict", "local_changes_preserved");
        return status;
      }
      if (this._queuedEvent && Number(this._queuedEvent.revision || 0) <= remote.revision) {
        this._queuedEvent = null;
      }
      this._setState("synchronized", reason);
      return status;
    } catch (_) {
      if (
        generation !== this._statusGeneration
        || !this._online
        || this._disconnected
      ) return null;
      const refreshRuntime = this._pendingRuntimeRefresh;
      this._pendingRuntimeRefresh = null;
      refreshRuntime?.();
      if (this._queuedEvent && uniqueStrings(this._getDirtySections?.()).length) {
        this._setState("conflict", "revision_check_failed_local_preserved");
      } else {
        this._setState("stale", reason);
      }
      return null;
    }
  }

  visibilityChanged(hidden, { runtimeRefresh } = {}) {
    if (hidden) {
      this._hiddenAt = Date.now();
      return;
    }
    const elapsed = this._hiddenAt ? Date.now() - this._hiddenAt : 0;
    this._hiddenAt = 0;
    if (!this._online) return;
    if (elapsed > 0 && elapsed < 15000 && this._state === "synchronized") return;
    if (elapsed >= 15000) void this.checkRevision({ reason: elapsed >= 300000 ? "long_resume" : "medium_resume", runtimeRefresh });
  }

  setOnline(online, { runtimeRefresh } = {}) {
    this._online = Boolean(online);
    if (!this._online) {
      // Network-loss is an ordering boundary. Ignore HTTP responses that were
      // started on the previous connection and let reconnect perform a fresh
      // lightweight revision check before any snapshot can be admitted.
      this._requestGeneration += 1;
      this._statusGeneration += 1;
      this._inflight = null;
      this._pendingReconcile = null;
      this._pendingRuntimeRefresh = null;
      this._subscriptionGeneration += 1;
      clearTimeout(this._subscriptionRetryTimer);
      this._subscriptionRetryTimer = null;
      this._clearReconnectRetry();
      this._setState("offline", "network_offline");
      return;
    }
    void this._checkAfterReconnect(runtimeRefresh);
  }

  // Home Assistant accepts connections before its integrations have started,
  // so the first check after a restart can fail while nothing is wrong.
  async _checkAfterReconnect(runtimeRefresh, attempt = 0) {
    this._clearReconnectRetry();
    const checkedBefore = this._lastCheckedAt;
    const status = await this.checkRevision({ reason: "reconnect", runtimeRefresh });
    if (status || this._lastCheckedAt !== checkedBefore || attempt >= 8
      || !this._online || this._disconnected || this._reconnectRetryTimer) return;
    this._reconnectRetryTimer = setTimeout(() => {
      this._reconnectRetryTimer = null;
      void this._checkAfterReconnect(undefined, attempt + 1);
    }, Math.min(30000, 2000 * (2 ** attempt)));
  }

  _clearReconnectRetry() {
    clearTimeout(this._reconnectRetryTimer);
    this._reconnectRetryTimer = null;
  }

  noteRuntimeUpdate(callback) {
    if (this._disconnected) return;
    this._runtimeSequence += 1;
    if (this._runtimeUpdateQueued) return;
    this._runtimeUpdateQueued = true;
    queueMicrotask(() => {
      this._runtimeUpdateQueued = false;
      if (this._disconnected) return;
      callback?.(this._runtimeSequence);
      this._emit();
    });
  }

  resolveConflict({ discardLocal = false, rebaseLocal = false } = {}) {
    if (!this._queuedEvent) return Promise.resolve(null);
    if (!discardLocal && !rebaseLocal && uniqueStrings(this._getDirtySections?.()).length) {
      this._setState("conflict", "local_changes_preserved");
      return Promise.resolve(null);
    }
    const event = this._queuedEvent;
    return this.reconcile({
      reason: discardLocal ? "conflict_discard" : rebaseLocal ? "conflict_rebase" : "conflict_resolved",
      domains: event.domains,
      expectedRevision: event.revision,
      force: true,
      allowDirty: discardLocal || rebaseLocal,
    });
  }

  disconnect() {
    this._disconnected = true;
    this._subscriptionGeneration += 1;
    try { this._unsubscribe?.(); } catch (_) { /* best effort */ }
    this._unsubscribe = null;
    clearTimeout(this._subscriptionRetryTimer);
    this._subscriptionRetryTimer = null;
    this._subscriptionConnection = null;
    this._subscriptionRetryAttempt = 0;
    this._clearReconnectRetry();
    this._requestGeneration += 1;
    this._statusGeneration += 1;
    this._inflight = null;
    this._pendingReconcile = null;
    this._pendingRuntimeRefresh = null;
  }
}

export { normalizeSync as normalizePanelSyncState };
