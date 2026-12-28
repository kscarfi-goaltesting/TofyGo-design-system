// Font dosyasının kendi ölçüleri: hangi harfler var, ne kadar geniş, satır ne kadar yüksek. TTF ve OTF tabloları doğrudan okunur.
import { letterGroupOf } from '../src/letters.ts';

export interface SfntFont {
  metrics: { unitsPerEm: number; ascent: number; descent: number; lineGap: number; xHeight: number; capHeight: number };
  codepoints: ReadonlySet<number>;
  /** Harfin genişliği, yazı boyunun katı. Harf yoksa `null`. */
  advance: (codepoint: number) => number | null;
  /** 400 normal, 700 kalın. Değişken fontta varsayılan duruşun ağırlığı. */
  weight: number;
  /** Değişken fontun eksenleri: `wght` → en az, varsayılan, en çok. Durağan fontta boştur. */
  axes: ReadonlyMap<string, readonly [least: number, usual: number, most: number]>;
  /** Fontun kendi ağzından ailesi, telifi ve lisansı. Yazmıyorsa boş. */
  about: { family: string; copyright: string; licence: string; licenceUrl: string };
}

/** `name` tablosunun İngilizce satırları: 0 telif, 1 ve 16 aile, 13 lisans, 14 lisansın adresi. */
function readNames(bytes: Uint8Array, view: DataView, table: number | undefined): Map<number, string> {
  const names = new Map<number, string>();
  if (table === undefined) return names;
  const texts = table + view.getUint16(table + 4);
  for (let index = 0; index < view.getUint16(table + 2); index += 1) {
    const [platform, , language, id, length, offset] = [0, 2, 4, 6, 8, 10].map((more) => view.getUint16(table + 6 + index * 12 + more)) as [number, number, number, number, number, number];
    if (platform !== 3 || (names.has(id) && language !== 0x409)) continue;
    names.set(id, new TextDecoder('utf-16be').decode(bytes.subarray(texts + offset, texts + offset + length)).trim());
  }
  return names;
}

function readAxes(view: DataView, table: number | undefined): SfntFont['axes'] {
  if (table === undefined) return new Map();
  const [start, count, size] = [4, 8, 10].map((more) => view.getUint16(table + more)) as [number, number, number];
  const fixed = (offset: number) => view.getInt32(offset) / 65536;
  return new Map(Array.from({ length: count }, (_, index) => {
    const at = table + start + index * size;
    return [String.fromCharCode(...[0, 1, 2, 3].map((more) => view.getUint8(at + more))), [fixed(at + 4), fixed(at + 8), fixed(at + 12)]] as const;
  }));
}

export function readFont(bytes: Uint8Array): SfntFont {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const tables = new Map(Array.from({ length: view.getUint16(4) }, (_, index) => 12 + 16 * index).map((entry) => [String.fromCharCode(...bytes.subarray(entry, entry + 4)), view.getUint32(entry + 8)]));
  const table = (tag: string): number => {
    const offset = tables.get(tag);
    if (offset === undefined) throw new Error(`fontta "${tag}" tablosu yok`);
    return offset;
  };
  const [head, hhea, os2, hmtx] = [table('head'), table('hhea'), table('OS/2'), table('hmtx')];
  const unitsPerEm = view.getUint16(head + 18);
  const modern = view.getUint16(os2) >= 2;
  const glyphs = readLetters(view, table('cmap'));
  const wide = view.getUint16(hhea + 34);
  const names = readNames(bytes, view, tables.get('name'));
  return {
    weight: view.getUint16(os2 + 4),
    axes: readAxes(view, tables.get('fvar')),
    about: { family: names.get(16) ?? names.get(1) ?? '', copyright: names.get(0) ?? '', licence: names.get(13) ?? '', licenceUrl: names.get(14) ?? '' },
    metrics: {
      unitsPerEm,
      ascent: view.getInt16(hhea + 4),
      descent: view.getInt16(hhea + 6),
      lineGap: view.getInt16(hhea + 8),
      xHeight: modern ? view.getInt16(os2 + 86) : 0,
      capHeight: modern ? view.getInt16(os2 + 88) : 0,
    },
    codepoints: new Set(glyphs.keys()),
    advance(codepoint) {
      const glyph = glyphs.get(codepoint);
      return glyph === undefined ? null : view.getUint16(hmtx + Math.min(glyph, wide - 1) * 4) / unitsPerEm;
    },
  };
}

/** Harf → çizimin sırası (`cmap`, biçim 4 ve 12). */
function readLetters(view: DataView, cmap: number): Map<number, number> {
  let chosen: { offset: number; format: number } | undefined;
  for (let index = 0; index < view.getUint16(cmap + 2); index += 1) {
    const platform = view.getUint16(cmap + 4 + index * 8);
    const offset = cmap + view.getUint32(cmap + 8 + index * 8);
    const format = view.getUint16(offset);
    if ((platform === 0 || platform === 3) && (format === 4 || format === 12) && format > (chosen?.format ?? 0)) chosen = { offset, format };
  }
  if (!chosen) throw new Error('fontta okunabilen bir harf tablosu yok');
  const glyphs = new Map<number, number>();
  const { offset, format } = chosen;
  if (format === 12) {
    for (let index = 0; index < view.getUint32(offset + 12); index += 1) {
      const [first, last, glyph] = [0, 4, 8].map((more) => view.getUint32(offset + 16 + index * 12 + more)) as [number, number, number];
      for (let code = first; code <= last; code += 1) glyphs.set(code, glyph + code - first);
    }
    return glyphs;
  }
  const segments = view.getUint16(offset + 6) / 2;
  const [ends, starts, deltas, ranges] = [offset + 14, offset + 16 + segments * 2, offset + 16 + segments * 4, offset + 16 + segments * 6];
  for (let index = 0; index < segments; index += 1) {
    const [start, end, delta, range] = [starts, ends, deltas, ranges].map((base) => view.getUint16(base + index * 2)) as [number, number, number, number];
    for (let code = start; code <= end && code !== 0xffff; code += 1) {
      const raw = range === 0 ? code : view.getUint16(ranges + index * 2 + range + (code - start) * 2);
      const glyph = range !== 0 && raw === 0 ? 0 : (raw + delta) & 0xffff;
      if (glyph !== 0) glyphs.set(code, glyph);
    }
  }
  return glyphs;
}

const everyLetter = `abcdefghijklmnopqrstuvwxyzçğıöşüABCDEFGHIJKLMNOPQRSTUVWXYZÇĞİÖŞÜ0123456789.,!’'`;

/** Her öbeğin en geniş harfi, yazı boyunun katı. Fontta olmayan harf sayılmaz. */
export function letterWidths(bytes: Uint8Array): Record<ReturnType<typeof letterGroupOf>, number> {
  const { advance } = readFont(bytes);
  const widest = { narrow: 0, slim: 0, wide: 0, digit: 0, small: 0, capital: 0 };
  for (const letter of everyLetter) {
    const group = letterGroupOf(letter);
    widest[group] = Math.max(widest[group], advance(letter.codePointAt(0)!) ?? 0);
  }
  return widest;
}

export interface FontLine {
  /** Fontun kendi satırı, yazı boyunun katı */
  line: number;
  /** Satırın taban çizgisi altında kalan payı */
  below: number;
}

/** iOS yazıyı bu ölçülerle yerleştirir (`hhea`). */
export function fontLine(bytes: Uint8Array): FontLine {
  const { unitsPerEm, ascent, descent, lineGap } = readFont(bytes).metrics;
  const round = (value: number) => Math.round((value / unitsPerEm) * 1000) / 1000;
  return { line: round(ascent - descent + lineGap), below: round(-descent) };
}
