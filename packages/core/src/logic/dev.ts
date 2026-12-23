declare const process: { env: Record<string, string | undefined> };

/** Geliştirme modunda mıyız? Değeri paketleyici yazar; yazmamışsa hayır sayılır. */
export function isDevelopment(): boolean {
  try {
    return process.env.NODE_ENV !== 'production';
  } catch {
    return false;
  }
}

const warned = new Set<string>();

/** Geliştiriciye uyarı yazar. Aynı anahtar bir kez yazılır, üründe hiç yazılmaz. */
export function warnOnce(key: string, message: string): void {
  if (warned.has(key) || !isDevelopment()) return;
  warned.add(key);
  console.warn(`[TofyGo] ${message}`);
}

/** Yazılmış uyarıları unutur. Yalnızca testler için. */
export function resetWarnings(): void {
  warned.clear();
}
