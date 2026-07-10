/**
 * Deep-merge plain objects for tour locale overrides (arrays replaced wholesale).
 */
export function deepMerge(target, source) {
  if (!source || typeof source !== 'object') return target;
  for (const key of Object.keys(source)) {
    const sv = source[key];
    if (sv === undefined) continue;
    const tv = target[key];
    if (
      sv &&
      typeof sv === 'object' &&
      !Array.isArray(sv) &&
      Object.getPrototypeOf(sv) === Object.prototype
    ) {
      if (!tv || typeof tv !== 'object' || Array.isArray(tv)) target[key] = { ...sv };
      else deepMerge(tv, sv);
    } else {
      target[key] = sv;
    }
  }
  return target;
}

/** Rewrite ./assets/… strings to ../assets/… (or other prefix) recursively. */
export function rewriteTourAssetPaths(value, pathPrefix) {
  if (Array.isArray(value)) {
    return value.map((v) => rewriteTourAssetPaths(v, pathPrefix));
  }
  if (value && typeof value === 'object' && Object.getPrototypeOf(value) === Object.prototype) {
    const out = { ...value };
    for (const k of Object.keys(out)) {
      out[k] = rewriteTourAssetPaths(out[k], pathPrefix);
    }
    return out;
  }
  if (typeof value === 'string' && value.startsWith('./')) {
    return pathPrefix + value.slice(2);
  }
  return value;
}

export function cloneTourBase(tour) {
  return structuredClone(tour);
}
