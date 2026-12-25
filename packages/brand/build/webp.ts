/** Çizimi tarayıcıda WebP'ye çevirir: bağımlılık eklemeden, zaten kurulu olan Chromium ile. Sayfayı `openBrowser` açar. */
import type { Page } from 'playwright';
import './canvas.ts';

const bytesOf = (uri: string): Buffer => {
  if (!uri.startsWith('data:image/webp')) throw new Error('Tarayıcı WebP yazamadı.');
  return Buffer.from(uri.slice(uri.indexOf(',') + 1), 'base64');
};

/**
 * Telefon resminin boyu, üç kat çözünürlükte: verilen kutuya sığan en büyüğü. İki kenar da üçe bölünür, böylece uygulamada
 * boy tam sayı çıkar; oran binde bir buçuktan az değişir.
 */
export function phoneSize(ratio: number, across: number, down: number): [width: number, height: number] {
  for (let units = Math.floor(Math.min(across, down * ratio) / 3); units > 0; units -= 1) {
    const tall = Math.round(units / ratio);
    if (Math.abs(units / tall / ratio - 1) < 0.0015) return [units * 3, tall * 3];
  }
  throw new Error(`${across} × ${down} içinde oranı ${ratio} olan bir boy yok.`);
}

/** Fotoğraf gibi çok tonlu görsel için. */
export const toWebp = async (page: Page, source: string, width: number, height: number, quality: number): Promise<Buffer> =>
  bytesOf(await page.evaluate(async ([uri, w, h, q]) => (await art.draw(uri, w, h)).canvas.toDataURL('image/webp', q), [source, width, height, quality] as const));

/** Düz renkli çizim için: en çok 256 renk, kayıpsız. */
export const toFlatWebp = async (page: Page, source: string, width: number, height: number): Promise<Buffer> => bytesOf(await page.evaluate(flatten, [source, width, height] as const));

/**
 * Sayfanın içinde çalışır; dışarıdaki hiçbir değişkeni kullanamaz. Ana renkler birebir kalır,
 * yalnızca kenar yumuşatmasının ara tonları on altılık basamaklara iner.
 */
async function flatten([source, width, height]: readonly [string, number, number]): Promise<string> {
  type Rgba = [r: number, g: number, b: number, a: number];
  const context = await art.draw(source, width, height);
  const image = context.getImageData(0, 0, width, height);
  const { data } = image;
  const key = (r: number, g: number, b: number, a: number): number => ((r << 24) | (g << 16) | (b << 8) | a) >>> 0;
  const parts = (k: number): Rgba => [k >>> 24, (k >>> 16) & 255, (k >>> 8) & 255, k & 255];
  const at = (i: number): number => key(data[i]!, data[i + 1]!, data[i + 2]!, data[i + 3]!);
  const counts = new Map<number, number>();
  for (let i = 0; i < data.length; i += 4) {
    const k = at(i);
    counts.set(k, (counts.get(k) ?? 0) + 1);
  }

  const enough = width * height * 0.0008;
  const main = [...counts].filter(([k, n]) => (k & 255) === 255 && n >= enough).map(([k]) => parts(k));
  const near = (r: number, g: number, b: number, list: readonly Rgba[]): { color: Rgba; far: number } => {
    let [color, far] = [list[0]!, Number.POSITIVE_INFINITY];
    for (const each of list) {
      const d = (each[0] - r) ** 2 + (each[1] - g) ** 2 + (each[2] - b) ** 2;
      if (d < far) [color, far] = [each, d];
    }
    return { color, far };
  };
  const step = (v: number): number => Math.min(255, Math.round(v / 17) * 17);
  const reduced = new Map<number, number>();
  const totals = new Map<number, number>();
  for (const [k, n] of counts) {
    const [r, g, b, a] = parts(k);
    let target: number;
    if (a === 0) target = 0;
    else if (main.length === 0) target = key(step(r), step(g), step(b), step(a));
    else {
      const { color: [cr, cg, cb], far } = near(r, g, b, main);
      if (a < 255) target = step(a) === 0 ? 0 : key(cr, cg, cb, step(a));
      else target = far <= 150 ? key(cr, cg, cb, 255) : key(step(r), step(g), step(b), 255);
    }
    reduced.set(k, target);
    totals.set(target, (totals.get(target) ?? 0) + n);
  }
  if (totals.size > 256) {
    const ordered = [...totals].sort((a, b) => b[1] - a[1]).map(([k]) => k);
    const palette = ordered.slice(0, 256).filter((k) => (k & 255) === 255).map(parts);
    const merged = new Map<number, number>();
    for (const k of ordered.slice(256)) {
      const [r, g, b] = parts(k);
      const { color } = near(r, g, b, palette);
      merged.set(k, key(color[0], color[1], color[2], 255));
    }
    for (const [k, target] of reduced) reduced.set(k, merged.get(target) ?? target);
  }
  for (let i = 0; i < data.length; i += 4) data.set(parts(reduced.get(at(i))!), i);
  context.putImageData(image, 0, 0);
  return context.canvas.toDataURL('image/webp', 1);
}
