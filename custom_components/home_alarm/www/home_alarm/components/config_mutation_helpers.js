export function cloneValue(value) {
  if (value === undefined) return undefined;
  if (value === null || typeof value !== "object") return value;
  try {
    return JSON.parse(JSON.stringify(value));
  } catch (_) {
    return Array.isArray(value) ? [...value] : { ...value };
  }
}

function stableString(value) {
  if (value === undefined) return "__rubise_undefined__";
  try {
    const seen = new WeakSet();
    const canonicalize = item => {
      if (item === null || typeof item !== "object") return item;
      if (seen.has(item)) throw new TypeError("cyclic_config_value");
      seen.add(item);
      try {
        if (Array.isArray(item)) return item.map(canonicalize);
        if (typeof item.toJSON === "function") return canonicalize(item.toJSON());
        const result = {};
        Object.keys(item).sort().forEach(key => { result[key] = canonicalize(item[key]); });
        return result;
      } finally {
        seen.delete(item);
      }
    };
    return JSON.stringify(canonicalize(value));
  } catch (_) {
    return String(value);
  }
}

export function sameValue(left, right) {
  return stableString(left) === stableString(right);
}

function mergeList(base, mine, latest) {
  const before = new Set(base ?? []);
  const kept = new Set(mine ?? []);
  const result = (latest ?? []).filter(item => kept.has(item) || !before.has(item));
  return [...new Set([...result, ...[...kept].filter(item => !before.has(item))])];
}

/**
 * Bring an open edit form up to date after the saved record changed elsewhere.
 *
 * `base` is the record as the form last saw it. A field the user has not
 * touched takes the newer value, lists combine both sets of changes, and a
 * field changed on both sides keeps the user's value and is reported.
 */
export function mergeOpenForm(base, mine, latest) {
  const form = { ...mine };
  const updated = [];
  const conflicts = [];
  for (const field of Object.keys(latest)) {
    if (sameValue(base[field], latest[field]) || sameValue(mine[field], latest[field])) continue;
    if (Array.isArray(latest[field])) {
      const merged = mergeList(base[field], mine[field], latest[field]);
      if (!sameValue(merged, mine[field])) {
        form[field] = merged;
        updated.push(field);
      }
    } else if (sameValue(base[field], mine[field])) {
      form[field] = latest[field];
      updated.push(field);
    } else {
      conflicts.push(field);
    }
  }
  return { form, updated, conflicts };
}

function pathParts(path) {
  if (Array.isArray(path)) return path;
  if (path === null || path === undefined || path === "") return [];
  return String(path).split(".");
}

function isPlainObject(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

const UNSAFE_PATH_PARTS = new Set(["__proto__", "prototype", "constructor"]);

function isJsonSafe(value, seen = new WeakSet()) {
  if (value === null || typeof value === "string" || typeof value === "boolean") return true;
  if (typeof value === "number") return Number.isFinite(value);
  if (typeof value !== "object" || seen.has(value)) return false;
  seen.add(value);
  const children = Array.isArray(value) ? value : Object.values(value);
  const safe = children.every(child => isJsonSafe(child, seen));
  seen.delete(value);
  return safe;
}

export function flattenPatch(value, prefix = [], output = []) {
  if (isPlainObject(value)) {
    for (const [key, child] of Object.entries(value)) {
      if (!UNSAFE_PATH_PARTS.has(key)) flattenPatch(child, [...prefix, key], output);
    }
  } else if (prefix.length && isJsonSafe(value)) {
    output.push({ path: prefix, value });
  }
  return output;
}

export function getPathValue(source, path) {
  return pathParts(path).reduce((cursor, key) => (
    cursor && typeof cursor === "object" ? cursor[key] : undefined
  ), source);
}

export function setPathValue(target, path, value) {
  const parts = pathParts(path).filter(part => String(part).length > 0);
  let cursor = target;
  parts.forEach((part, index) => {
    if (index === parts.length - 1) cursor[part] = cloneValue(value);
    else {
      if (!isPlainObject(cursor[part])) cursor[part] = {};
      cursor = cursor[part];
    }
  });
}
