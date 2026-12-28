import { brand } from '@ds/brand';
import * as icons from '@ds/icons';
import type { IconData } from '@ds/icons';
import { iconCategories, iconMeta } from '@ds/icons/meta';
import { flat, nearest, search, tokenPage, type Hit, type Index, type Row } from '@belge/../../kitap/src/ara.ts';
import { gruplar, type Kapak } from '../duvar/kapaklar.ts';

export type Tur = 'Bileşen' | 'Renk' | 'Token' | 'İkon' | 'Ekran' | 'Rehber';
export interface Satir {
  tur: Tur;
  /** Tek sıradaki parçalar eşleşendir. */
  ad: string[];
  soz: string;
  slug: string;
  tone: string;
  /** Durduğu sayfa ya da bölüm: aynı adı taşıyan öteki satırdan bununla ayrılır. */
  yer: string;
  /** Aynı adın geçtiği öteki yerler. */
  ekler: { yer: string; slug: string }[];
  /** Koda yapıştırılacak ad. Yoksa satırda kopyalama çıkmaz. */
  kod?: string | undefined;
  kapak?: Kapak | undefined;
  /** Önce açık, sonra koyu temadaki renk. Tekse iki temada aynıdır. */
  renkler?: string[];
  deger?: string;
  /** Yalnızca karoda görünen değer. Karoyu ekran okuyucu okumaz; değer bu yüzden sözün başında da durur. */
  sayi?: string | undefined;
  ikon?: IconData;
}

const iconPage = 'temeller/ikon-listesi/';
const anchor = (id: string) => flat(iconCategories.find((category) => category.id === id)!.label.tr).replaceAll(' ', '-');
/** İkonlar bugün dizinde yok. Adı ve arama sözleriyle, sayfalarla aynı biçimde eklenir; sırayı yine kitabın araması kurar. */
export const ikonlu = (index: Index): Index => ({
  ...index,
  rows: [...index.rows, ...iconMeta.map(({ name, category, tags }): Row => [name, `${iconPage}#${anchor(category)}`, tags.tr.join(', '), '', 'calm', [], [...tags.tr, ...tags.en].join(',')])],
});

const kapaklar = new Map(gruplar.flatMap(([, , all]) => all.map((kapak) => [kapak[0], kapak] as const)));
/** Telefondaki ekranın üst yarısı: 714 × 1518 kapaktan 3:2. */
const ekran = (name: string): Kapak => [name, `kapak/ekranlar-${name}--default-dar`, 714, 1518, 0, 120, 714];
const camel = (name: string) => name.replace(/-(\w)/g, (_, letter: string) => letter.toUpperCase());

/** Web'de her token'ın CSS değişkeni yoktur: `delay.toast` ve `breakpoint.sm` yapıştırılamaz. Bu sayfada bütün değişkenler vardır, kitaba girerse dizini yazan betik söyler. */
const sayfa = getComputedStyle(document.documentElement);

type Token = Index['tokens'][number];
function satir({ title: ad, slug, line: soz, tone }: Hit, group: string | undefined, token: Token | undefined, native: boolean): Satir {
  const base = { ad, soz, slug, tone, yer: group ?? soz, ekler: [] };
  const name = ad.join('');
  const [path, hash] = slug.split('#');
  const [section, page] = path!.split('/');
  // Token sayfasının kendi başlıkları token değildir: “Köşe (radius)” rehberdir, `radius.card` token'dır.
  if (token && slug.startsWith(`${tokenPage}#`)) {
    const [, value, use] = token;
    const degisken = name.replaceAll('.', '-');
    const kod = native ? `t.${camel(name)}` : sayfa.getPropertyValue(`--ds-${degisken}`) ? `var(--${brand.prefix}-${degisken})` : undefined;
    const renkler = value.match(/#[0-9a-f]{6,8}/g);
    if (renkler) return { ...base, tur: 'Renk', soz: use, kod, renkler };
    // Ölçünün kendisi görünür: `1200`, `280 ms`. Yazı tokenında harfin kendisi. Tamamı görünen değer sözde yinelenmez.
    const deger = name.startsWith('type.') ? 'Aa' : (/[\d.]+(?:\s?(?:ms|px|%))?/.exec(value)?.[0] ?? '');
    return { ...base, tur: 'Token', ...(deger === value && { soz: use, sayi: value }), kod, deger };
  }
  if (slug.startsWith(`${iconPage}#`)) {
    const meta = iconMeta.find((icon) => icon.name === name);
    if (meta) return { ...base, tur: 'İkon', yer: 'İkon listesi', kod: meta.exportName, ikon: (icons as unknown as Record<string, IconData>)[meta.exportName]! };
  }
  if (section === 'bilesenler' && page && !hash && !page.startsWith('grup-')) return { ...base, tur: 'Bileşen', kapak: kapaklar.get(page) };
  if (section === 'ekranlar' && page && !hash) return { ...base, tur: 'Ekran', kapak: ekran(page) };
  return { ...base, tur: 'Rehber' };
}

/** Beşten çok sayfada geçen başlık (“Kod”, “Kurallar”) tek başına bir cevap değildir. */
const sayfaSayisi = new WeakMap<Index, Map<string, number>>();
function yinelenen(index: Index, title: string): boolean {
  let count = sayfaSayisi.get(index);
  if (!count) {
    count = new Map();
    for (const [, slug, , , , sections] of index.rows) if (!slug.startsWith('bilesenler/')) for (const name of new Set(sections.map(([, section]) => flat(section)))) count.set(name, (count.get(name) ?? 0) + 1);
    sayfaSayisi.set(index, count);
  }
  return (count.get(flat(title)) ?? 0) > 5;
}

/** Aramanın bulduklarını satıra çevirir. Aynı adı taşıyanlar tek satırda toplanır. Bir şey yoksa `not` niyesini söyler. */
export function satirlar(index: Index, soz: string, native: boolean): { not: string; satirlar: Satir[] } {
  const found = search(index, soz, Infinity).filter(({ title, slug }) => !slug.includes('/#') || slug.startsWith(tokenPage) || slug.startsWith(iconPage) || !yinelenen(index, title.join('')));
  // Bir rengi taşıyan token çoktur; ekranın ana rengi önce söylenir.
  if (soz.trim().startsWith('#')) found.sort((a, b) => Number(/\.primary\b/.test(b.title.join(''))) - Number(/\.primary\b/.test(a.title.join(''))));
  const hits = found.length ? found : nearest(index, soz);
  const groups = new Map(index.rows.map(([, slug, , group]) => [slug, group]));
  const tokens = new Map(index.tokens.map((token) => [token[0], token]));
  const rows = new Map<string, Satir>();
  for (const hit of hits.length ? hits : search(index, '')) {
    const key = flat(hit.title.join(''));
    const row = rows.get(key);
    const next = satir(hit, groups.get(hit.slug), tokens.get(hit.title.join('')), native);
    // Görüntüsü olan öne geçer: “soru” yazan önce soru ekranını görür.
    const [first, other] = row && next.kapak && !row.kapak ? [next, row] : [row, next];
    if (!first) rows.set(key, next);
    else rows.set(key, { ...first, ekler: [...(row?.ekler ?? []), { yer: other.yer, slug: other.slug }].slice(0, 3) });
  }
  const not = found.length ? '' : `“${soz.trim()}” için sonuç yok. ${hits.length ? 'Bunu mu aradınız?' : 'Buralardan başlayabilirsiniz:'}`;
  return { not, satirlar: [...rows.values()].slice(0, 12) };
}
