import type { BrandText } from '@ds/brand/messages';
import { formatNumber, plural, type Locale } from '../logic/locale.ts';
import type { Messages } from './en.ts';
import type { Texts } from './texts.ts';

/** Değerli cümle: `{0}` ilk değerin, `{1}` ikincisinin yeridir. Sayı dilin düzeninde yazılır. */
const filled =
  (text: BrandText, locale: Locale) =>
  (...values: unknown[]): string =>
    (typeof text === 'string' ? text : plural(Number(values[0]), text.one, text.other)).replace(/\{(\d)\}/g, (_, at: string) => {
      const value = values[Number(at)];
      return typeof value === 'number' ? formatNumber(value, locale) : String(value);
    });

const branded = new WeakMap<object, object>();

/** Hazır metin, markanın kendi sözleriyle. Markanın yazmadığı anahtar ortak metinden gelir. */
export function brandTexts<Group extends keyof Messages>(texts: Texts<Group>, locale: Locale): Messages[Group] {
  const base = texts[locale];
  const own = texts.own?.[locale];
  if (!own) return base;
  const known = branded.get(base);
  if (known) return known as Messages[Group];
  const merged = { ...base, ...Object.fromEntries(Object.entries(own).map(([key, text]) => [key, typeof base[key as keyof typeof base] === 'function' ? filled(text, locale) : text])) };
  branded.set(base, merged);
  return merged;
}
