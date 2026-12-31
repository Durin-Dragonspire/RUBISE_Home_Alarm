/**
 * @typedef {import("../types.js").LayoutMode} LayoutMode
 */

/**
 * Derive the global panel layout mode from measured width and HA's narrow flag.
 *
 * Desktop: >= 1280
 * Tablet:  900-1279
 * Mobile:  < 900, or whenever HA explicitly reports a narrow shell
 *
 * @param {number} width
 * @param {boolean} narrow
 * @returns {LayoutMode}
 */
export function resolveLayoutMode(width, narrow) {
  if (narrow) {
    return "mobile";
  }
  if (width >= 1280) {
    return "desktop";
  }
  if (width >= 900) {
    return "tablet";
  }
  return "mobile";
}

