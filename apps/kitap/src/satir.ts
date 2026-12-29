// Aramanın satırları: türü, önizlemesi ve koda yapıştırılacak adı. Ekrana `site.ts` çizer.
import { flat, iconPage, nearest, search, tokenPage, type CropRow, type Hit, type Index } from './ara.ts';

export type Kind = 'Bileşen' | 'Renk' | 'Token' | 'İkon' | 'Ekran' | 'Sayfa';
export interface Line extends Hit {
  kind: Kind;
  /** Bileşenin görseli. */
  crop?: CropRow | undefined;
  /** Önce açık, sonra koyu temadaki renk. Tekse iki temada aynıdır. */
  colors?: string[];
  /** Token'ın kendi değeri: `24 px`. */
  value?: string;
  /** Sayfanın ya da aranan ikonun adı. */
  sign: string;
  /** Koda yapıştırılacak ad. CSS'te karşılığı olmayan token'ın yalnızca React Native adı vardır. */
  code?: string | undefined;
  /** Aynı adı taşıyan öteki sayfalar. */
  others: { place: string; slug: string }[];
}

const camel = (name: string) => name.replace(/-(\w)/g, (_, letter: string) => letter.toUpperCase());

function lineOf(index: Index, hit: Hit, native: boolean): Line {
  const name = hit.title.join('');
  const [path, hash] = hit.slug.split('#') as [string, string | undefined];
  const token = path === tokenPage && index.tokens.find(([own]) => own === hash);
  if (token) {
    const [, value, use] = token;
    const code = native ? `t.${camel(name)}` : use.includes('CSS’te yok') ? undefined : `var(--${index.prefix}-${name.replaceAll('.', '-')})`;
    const colors = value.match(/#[0-9a-f]{6,8}/g);
    return { ...hit, others: [], sign: 'tuning', code, ...(colors ? { kind: 'Renk', colors } : { kind: 'Token', value: name.startsWith('type.') ? 'Aa' : (/[\d.]+(?: ?(?:ms|px|%))?/.exec(value)?.[0] ?? '') }) };
  }
  if (path === iconPage && index.icons.some(([own]) => own === name)) return { ...hit, kind: 'İkon', others: [], sign: name, code: `${camel(`-${name}`)}Icon` };
  const row = index.rows.find(([, slug]) => slug === path)!;
  const kind = hash ? 'Sayfa' : /^bilesenler\/(?!grup-)./.test(path) ? 'Bileşen' : /^ekranlar\/./.test(path) ? 'Ekran' : 'Sayfa';
  return { ...hit, kind, others: [], sign: row[7], crop: kind === 'Bileşen' ? row[8] : undefined };
}

/** Aynı adın öteki yeri, okuyanın bildiği adla: bölümse sayfası, sayfaysa bölümü. */
const placeOf = (index: Index, { slug, line }: Hit) => (slug.includes('#') ? line : (index.rows.find((row) => row[1] === slug)?.[3] ?? line));

/** Aranan sözün satırları. Aynı adlı sayfalar tek satırda toplanır. Bir şey yoksa en yakın adlar, o da yoksa başlanacak yerler gelir. */
export function linesFor(index: Index, query: string, native: boolean, limit = 12): { lines: Line[]; found: number; near: boolean } {
  const hits = search(index, query, Infinity);
  const near = hits.length ? [] : nearest(index, query);
  const lines = new Map<string, Line>();
  for (const hit of [hits, near].find(({ length }) => length) ?? search(index, '')) {
    const next = lineOf(index, hit, native);
    // Kodda adı olanın kopyası da kendinedir: ikon, aynı adlı bileşenin satırına karışmaz.
    const key = `${next.code ?? ''}${flat(next.title.join(''))}`;
    const first = lines.get(key);
    if (first) first.others.push({ place: placeOf(index, hit), slug: hit.slug });
    else lines.set(key, next);
  }
  // Kalanı söyleyen satır da bir satırdır: tek sonuç kaldıysa yerine o sonuç yazılır.
  return { lines: [...lines.values()].slice(0, lines.size === limit + 1 ? limit + 1 : limit), found: hits.length && lines.size, near: near.length > 0 };
}
