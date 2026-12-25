import { brand } from '@ds/brand';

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

/**
 * Geliştiriciye uyarı yazar. Aynı anahtar bir kez yazılır, üründe hiç yazılmaz.
 * Koşul anahtarın önüne yazılır: `warnOnce(count > 5 && 'ad:sayı', '…')`. Dışarıdaki `if` ürün paketinde kalır, buradaki elenir.
 */
export function warnOnce(key: string | false, message: string): void {
  if (!key || warned.has(key) || !isDevelopment()) return;
  warned.add(key);
  console.warn(`[${brand.name}] ${message}`);
}

/** Yazılmış uyarıları unutur. Yalnızca testler için. */
export function resetWarnings(): void {
  warned.clear();
}
