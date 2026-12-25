/** Kuralların ad alanı: kapsamın adı. Depoda `ds/no-raw-value`, yayımlanan pakette markanın adıyla `acme/no-raw-value`. */
export const space = '@ds/lint'.slice(1, -'/lint'.length);

/**
 * Kısa adla yazılmış kurallar → ad alanıyla.
 * @template T
 * @param {Record<string, T>} rules
 * @returns {Record<string, T>}
 */
export const named = (rules) => Object.fromEntries(Object.entries(rules).map(([name, value]) => [`${space}/${name}`, value]));
