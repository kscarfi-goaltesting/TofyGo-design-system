import { clampNumber, ratioOf } from './number-input.ts';

/** Hazır metinlerin dili. */
export type Locale = 'en' | 'tr';

/** Dilin `Intl` ve `lang` için tam adı. */
export const localeTag: Readonly<Record<Locale, string>> = { en: 'en-US', tr: 'tr-TR' };

/** Büyük harf. Türkçede i harfi İ olur. */
export function toUpper(text: string, locale: Locale): string {
  return locale === 'tr' ? text.replace(/i/g, 'İ').replace(/ı/g, 'I').toUpperCase() : text.toUpperCase();
}

/** Küçük harf. Türkçede I harfi ı olur. */
export function toLower(text: string, locale: Locale): string {
  return locale === 'tr' ? text.replace(/İ/g, 'i').replace(/I/g, 'ı').toLowerCase() : text.toLowerCase();
}

/** İlk harfi büyütür, gerisine dokunmaz. */
export function capitalize(text: string, locale: Locale): string {
  const [first = '', ...rest] = text;
  return toUpper(first, locale) + rest.join('');
}

/** Adları cümle içinde sıralar: "a, b and c", "a, b ve c"; seçenekse "a or b", "a ya da b". */
export function joinList(items: readonly string[], locale: Locale, kind: 'and' | 'or' = 'and'): string {
  if (items.length < 2) return items[0] ?? '';
  const word = locale === 'tr' ? (kind === 'or' ? 'ya da' : 've') : kind;
  return `${items.slice(0, -1).join(', ')} ${word} ${items[items.length - 1]}`;
}

/** İngilizcede tekil ya da çoğul biçim. Türkçede sayıdan sonra ad tekil kalır. */
export function plural(count: number, one: string, many: string): string {
  return count === 1 ? one : many;
}

const collators = new Map<Locale, Intl.Collator>();

/** Adları dilin alfabesine göre sıralar: Türkçede ç c'den, ı i'den ayrı harftir. */
export function compareText(locale: Locale): (a: string, b: string) => number {
  let collator = collators.get(locale);
  if (!collator) {
    collator = new Intl.Collator(localeTag[locale], { numeric: true });
    collators.set(locale, collator);
  }
  return collator.compare;
}

const numbers = new Map<string, Intl.NumberFormat>();

/** Sayıyı dilin düzeninde yazar: 1.234,5 ya da 1,234.5. */
export function formatNumber(value: number, locale: Locale, options: Intl.NumberFormatOptions = {}): string {
  const key = `${locale}:${JSON.stringify(options)}`;
  let formatter = numbers.get(key);
  if (!formatter) {
    formatter = new Intl.NumberFormat(localeTag[locale], options);
    numbers.set(key, formatter);
  }
  // Verisi daha gelmemiş ekranda "NaN" yazmaz.
  return formatter.format(clampNumber(value));
}

/** Yüzde yazılışı: İngilizcede "60%", Türkçede "%60". Değer 0 ile 1 arasıdır. */
export function formatPercent(ratio: number, locale: Locale): string {
  const whole = Math.round(ratioOf(ratio, 1) * 100);
  return locale === 'tr' ? `%${whole}` : `${whole}%`;
}
