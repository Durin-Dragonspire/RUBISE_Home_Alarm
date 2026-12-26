import { getLit } from "../utils.js?v=31";

const { LitElement, html, css } = getLit();

/**
 * Home Assistant's own map card showing the Home zone and the given trackers.
 * When the map card cannot be loaded (older frontend, offline tiles, timeout)
 * the element shows its `fallback` slot instead, so a page keeps a drawing.
 * It only loads while it is in the page, so a closed preview loads nothing.
 */
class RubiseHomeZoneMap extends LitElement {
  static properties = {
    hass: { attribute: false },
    entities: { attribute: false },
    _status: { state: true },
  };

  static styles = css`
    :host { display: block; position: relative; min-height: 240px; }
    #host, #host > * { display: block; width: 100%; min-height: 240px; }
    #host.hidden { display: none; }
  `;

  constructor() {
    super();
    this.hass = null;
    this.entities = [];
    this._status = "loading";
    this._card = null;
    this._key = "";
    this._loadingKey = null;
    this._request = 0;
  }

  render() {
    // The drawing shows until the map is ready, and stays if it never is.
    const ready = this._status === "ready";
    return html`
      <div id="host" class=${ready ? "" : "hidden"}></div>
      ${ready ? "" : html`<slot name="fallback"></slot>`}
    `;
  }

  updated(changed) {
    if (changed.has("hass") || changed.has("entities")) this._sync();
  }

  connectedCallback() {
    super.connectedCallback();
    if (this.hasUpdated) this._sync();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._invalidateLoad();
  }

  _invalidateLoad() {
    this._request += 1;
    this._loadingKey = null;
  }

  _config() {
    const states = this.hass?.states || {};
    const entities = [...new Set([
      states["zone.home"] ? "zone.home" : "",
      ...(this.entities || []),
    ])].filter(Boolean);
    return {
      type: "map",
      entities,
      hours_to_show: 0,
      default_zoom: 17,
      auto_fit: true,
      aspect_ratio: "4:3",
    };
  }

  async _sync() {
    if (!this.hass || !this.hass.states?.["zone.home"]) {
      this._invalidateLoad();
      this._status = "fallback";
      return;
    }
    const config = this._config();
    const key = JSON.stringify(config);
    const host = this.renderRoot?.querySelector("#host");
    if (this._card && this._key === key && host?.contains(this._card)) {
      // Live positions: only the state changes, the card stays.
      this._invalidateLoad();
      this._card.hass = this.hass;
      this._status = "ready";
      return;
    }
    if (this._loadingKey === key) return;
    const request = ++this._request;
    this._loadingKey = key;
    this._status = "loading";
    let timer;
    try {
      if (typeof window.loadCardHelpers !== "function") throw new Error("card_helpers_unavailable");
      const helpers = await Promise.race([
        window.loadCardHelpers(),
        new Promise((_, reject) => {
          timer = window.setTimeout(() => reject(new Error("map_timeout")), 4000);
        }),
      ]);
      if (request !== this._request) return;
      const card = helpers?.createCardElement?.(config);
      if (!card) throw new Error("map_card_unavailable");
      card.hass = this.hass;
      const target = this.renderRoot?.querySelector("#host");
      if (!target) return;
      target.replaceChildren(card);
      this._card = card;
      this._key = key;
      this._status = "ready";
    } catch (_error) {
      if (request !== this._request) return;
      this._card = null;
      this._key = "";
      this.renderRoot?.querySelector("#host")?.replaceChildren();
      this._status = "fallback";
    } finally {
      window.clearTimeout(timer);
      if (request === this._request) this._loadingKey = null;
    }
  }
}

if (!customElements.get("rubise-home-zone-map")) {
  customElements.define("rubise-home-zone-map", RubiseHomeZoneMap);
}
