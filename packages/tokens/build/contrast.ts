// Kontrast çözücü: gerekli her çifti her modda ölçer, düşerse düzeltme önerir. Marka rengini kendisi değiştirmez.
import { readFileSync } from 'node:fs';
import Color from 'colorjs.io';
import { colorModes, tokensDir, type ColorMode, type TokenTable } from './load.ts';
import { hexOf } from './css.ts';

type Kind = 'text' | 'large' | 'ui';
interface Group { what: string; kind: Kind; fg: string[]; on: string[]; scope?: 'light' | 'dark'; only?: ColorMode[] }
interface ContrastFile { expected: number; minimum: Record<'normal' | 'high', Record<Kind, number>>; groups: Group[] }
export interface PairResult { what: string; fg: string; bg: string; mode: ColorMode; fgMode: ColorMode; ratio: number; minimum: number; fgHex: string; bgHex: string; ok: boolean; suggestion?: string }

const linear = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
export const luminance = (hex: string): number => {
  const n = parseInt(hex.slice(1, 7), 16);
  return 0.2126 * linear((n >> 16) / 255) + 0.7152 * linear(((n >> 8) & 255) / 255) + 0.0722 * linear((n & 255) / 255);
};
export const ratio = (a: string, b: string): number => {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p) as [number, number];
  return (x + 0.05) / (y + 0.05);
};

/** Tonunu koruyarak açıklığı değiştirir; geçen en yakın rengi verir. */
export function suggest(fg: string, bg: string, minimum: number): string | undefined {
  const base = new Color(fg).to('oklch');
  const start = base.coords[0] ?? 0.5;
  for (let step = 0.005; step < 1; step += 0.005)
    for (const l of [start - step, start + step]) {
      if (l < 0 || l > 1) continue;
      const candidate = base.clone();
      candidate.coords[0] = l;
      const hex = candidate.to('srgb').toGamut({ space: 'srgb' }).toString({ format: 'hex', collapse: false });
      if (ratio(hex, bg) >= minimum) return hex;
    }
  return undefined;
}

export function measureContrast(table: TokenTable): { results: PairResult[]; expected: number } {
  const file = JSON.parse(readFileSync(new URL('contrast.json', tokensDir), 'utf8')) as ContrastFile;
  const hex = (id: string, mode: ColorMode): string => {
    const token = table.byId.get(id);
    if (!token || token.type !== 'color') throw new Error(`contrast.json: "${id}" diye bir renk yok.`);
    return hexOf(token.values[`${mode}|child`] as Parameters<typeof hexOf>[0]);
  };
  const results: PairResult[] = [];
  for (const g of file.groups)
    for (const mode of g.only ?? colorModes) {
      const high = mode.endsWith('-high');
      const fgMode = g.scope ? ((high ? `${g.scope}-high` : g.scope) as ColorMode) : mode;
      const minimum = file.minimum[high ? 'high' : 'normal'][g.kind];
      for (const fg of g.fg)
        for (const bg of g.on) {
          const [fgHex, bgHex] = [hex(fg, fgMode), hex(bg, mode)];
          const r = ratio(fgHex, bgHex);
          const ok = r >= minimum;
          results.push({ what: g.what, fg, bg, mode, fgMode, ratio: r, minimum, fgHex, bgHex, ok, ...(ok ? {} : { suggestion: suggest(fgHex, bgHex, minimum) }) });
        }
    }
  return { results, expected: file.expected };
}

/** Token'ın o modda okuduğu ham renk: değişecek değer odur. `accent.400` */
export function rawOf(table: TokenTable, id: string, mode: ColorMode): string {
  for (let next: string | undefined = id; next; next = table.byId.get(next)?.alias[`${mode}|child`]) if (next.startsWith('ref.')) return next.slice(4);
  return '';
}

const named = (...of: Parameters<typeof rawOf>): string => (rawOf(...of) ? ` (ref.${rawOf(...of)})` : '');

export function assertContrast(table: TokenTable): PairResult[] {
  const { results, expected } = measureContrast(table);
  const failed = results.filter((r) => !r.ok);
  if (results.length !== expected) throw new Error(`Kontrast: ${expected} ölçüm bekleniyordu, ${results.length} yapıldı. contrast.json içindeki "expected" sayısını bilerek değiştir.`);
  if (failed.length > 0)
    throw new Error(
      `Kontrast: ${results.length} ölçümün ${failed.length} tanesi düştü.\n${failed
        .map((f) => `  ${f.mode.padEnd(10)} ${f.fg} ${f.fgHex}${named(table, f.fg, f.fgMode)} / ${f.bg} ${f.bgHex}${named(table, f.bg, f.mode)}: ${f.ratio.toFixed(2)}, gereken ${f.minimum}. Öneri: ${f.suggestion ?? 'bu tonla olmaz, zemini değiştir'}`)
        .join('\n')}`,
    );
  return results;
}
