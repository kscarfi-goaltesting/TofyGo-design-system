import { describe, expect, it, vi } from 'vitest';
import { english } from '../src/messages/en.ts';
import * as messageExports from '../src/messages/index.ts';
import { brandTexts, enMessages, trMessages, VisitedDaysTexts, type Messages, type Texts } from '../src/messages/index.ts';
import { turkish } from '../src/messages/tr.ts';

// Her öbekte yalnızca ilk sözü yazan uydurma marka: satırı yanlış öbeğe bağlanan bileşen burada görünür.
vi.mock('@ds/brand/messages', async () => {
  const { english } = await import('../src/messages/en.ts');
  return Object.fromEntries(
    Object.entries(english).map(([group, texts]) => {
      const [first = ''] = Object.keys(texts);
      return [group, { en: { [first]: `${group} en` }, tr: { [first]: `${group} tr` } }];
    }),
  );
});

/** Ortak metnin kopyası. `brandTexts` sonucu o nesneye bağlı saklar; kopyalanmazsa önceki sonuç döner. */
const fresh = <Group extends keyof Messages>(texts: Texts<Group>): Texts<Group> => ({ ...texts, en: { ...texts.en }, tr: { ...texts.tr } });

describe('markanın sözleri', () => {
  it('her öbek markanın kendi sözünü okur, kalanı ortak metinden gelir', () => {
    for (const group of Object.keys(english) as (keyof Messages)[]) {
      const texts = (messageExports as unknown as Record<string, Texts>)[`${group}Texts`]!;
      for (const [locale, shared, all] of [['en', english, enMessages], ['tr', turkish, trMessages]] as const) {
        const [first = '', ...rest] = Object.keys(shared[group]);
        // Önce bileşenin okuduğu metin, sonra belgenin ve çeviri aracının okuduğu.
        for (const words of [brandTexts(fresh(texts), locale), all[group]] as unknown as Record<string, string | (() => string)>[]) {
          const word = words[first]!;
          expect(typeof word === 'function' ? word() : word).toBe(`${group} ${locale}`);
          for (const key of rest) expect(words[key], `${group}.${key}`).toBe((shared[group] as Record<string, unknown>)[key]);
        }
      }
    }
  });

  it('verilen değer cümledeki yerine yazılır, sayı dilin düzeninde durur, söz sayıya göre değişir', () => {
    const texts = fresh({ ...VisitedDaysTexts, own: { en: { visited: '{0}! {0} again', total: { one: '{0} trip', other: '{0} trips' } }, tr: { total: '{0} yolculuk' } } });
    const words = brandTexts(texts, 'en');
    expect(words.visited('Monday')).toBe('Monday! Monday again');
    expect([1, 2, 1200].map(words.total)).toEqual(['1 trip', '2 trips', '1,200 trips']);
    expect(brandTexts(texts, 'tr').total(1200)).toBe('1.200 yolculuk');
  });

  it('marka bir dilde söz yazmadıysa o dilde ortak metin olduğu gibi okunur', () => {
    const texts = fresh({ ...VisitedDaysTexts, own: { en: { week: 'Our week' } } });
    expect(brandTexts(texts, 'en').week).toBe('Our week');
    expect(brandTexts(texts, 'tr')).toBe(texts.tr);
    const none = fresh({ ...VisitedDaysTexts, own: undefined });
    expect(brandTexts(none, 'en')).toBe(none.en);
  });
});
