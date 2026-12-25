// Tarayıcıda çizme ve iki çizimi piksel piksel karşılaştırma. Markaların çizim araçları da bunu kullanır.
import type { Browser, Page } from 'playwright';
import { launch } from '../../icons/build/lib/browser.ts';

type Pages = readonly [Page, ...Page[]];

/** Yan yana çalışan sayfalar açar: işler aynı anda yürüsün diye her biri ayrı süreçtedir. */
export async function openBrowser(count = 1): Promise<{ browser: Browser; pages: Pages }> {
  const browser = await launch(['--force-color-profile=srgb']);
  const open = async (): Promise<Page> => {
    const context = await browser.newContext({ deviceScaleFactor: 1 });
    const page = await context.newPage();
    await page.setContent('<!doctype html><title>art</title>');
    await page.evaluate(install);
    return page;
  };
  return { browser, pages: (await Promise.all(Array.from({ length: count }, open))) as unknown as Pages };
}

/** İşleri açık sayfalara dağıtır. */
export async function each<T>(pages: Pages, items: readonly T[], work: (page: Page, item: T) => Promise<void>): Promise<void> {
  const queue = [...items];
  await Promise.all(
    pages.map(async (page) => {
      for (let item = queue.shift(); item !== undefined; item = queue.shift()) await work(page, item);
    }),
  );
}

export interface Difference {
  /** Rengi belirgin değişen piksellerin payı (0-1). Kenar yumuşatması da buraya girer. */
  changed: number;
  /** Rengi, karşı görselde bir piksel çevresindeki renklerin dışında kalan piksellerin payı (0-1): bir pikselden çok kayan ya da yok olan ayrıntı. */
  lost: number;
  /** Kanal başına ortalama fark (0-255). */
  mean: number;
}

interface PageTools {
  load(source: string): Promise<HTMLImageElement>;
  draw(source: string, width: number, height: number, background?: string): Promise<CanvasRenderingContext2D>;
  compare(a: string, b: string, width: number, height: number, background: string): Promise<Difference>;
}
declare global {
  /** `openBrowser` ile açılan sayfanın içinde durur. */
  var art: PageTools;
}

/** Sayfanın içinde çalışır; dışarıdaki hiçbir değişkeni kullanamaz. */
function install(): void {
  const tools: PageTools = {
    async load(source) {
      const image = new Image();
      image.src = source;
      await image.decode();
      return image;
    },
    async draw(source, width, height, background) {
      const image = await tools.load(source);
      const context = Object.assign(document.createElement('canvas'), { width, height }).getContext('2d', { willReadFrequently: true });
      if (context === null) throw new Error('Tuval açılamadı.');
      if (background !== undefined) {
        context.fillStyle = background;
        context.fillRect(0, 0, width, height);
      }
      context.imageSmoothingQuality = 'high';
      context.drawImage(image, 0, 0, width, height);
      return context;
    },
    async compare(a, b, width, height, background) {
      const first = (await tools.draw(a, width, height, background)).getImageData(0, 0, width, height).data;
      const second = (await tools.draw(b, width, height, background)).getImageData(0, 0, width, height).data;
      const visible = 32;
      const distance = (i: number): number => Math.max(Math.abs(first[i]! - second[i]!), Math.abs(first[i + 1]! - second[i + 1]!), Math.abs(first[i + 2]! - second[i + 2]!));
      // Kenar yumuşatması iki rengin arasında bir ton verir; bu yüzden tek tek renk değil,
      // karşı görselde o noktanın bir piksel çevresindeki en koyu ve en açık değer aranır.
      const missing = (one: Uint8ClampedArray, two: Uint8ClampedArray, x: number, y: number): boolean => {
        for (let k = 0; k < 3; k += 1) {
          let low = 255;
          let high = 0;
          for (let dy = -1; dy <= 1; dy += 1) {
            for (let dx = -1; dx <= 1; dx += 1) {
              const nx = Math.min(width - 1, Math.max(0, x + dx));
              const ny = Math.min(height - 1, Math.max(0, y + dy));
              const value = two[(ny * width + nx) * 4 + k]!;
              if (value < low) low = value;
              if (value > high) high = value;
            }
          }
          const value = one[(y * width + x) * 4 + k]!;
          if (value < low - visible || value > high + visible) return true;
        }
        return false;
      };
      let [changed, lost, sum] = [0, 0, 0];
      for (let y = 0; y < height; y += 1) {
        for (let x = 0; x < width; x += 1) {
          const i = (y * width + x) * 4;
          for (let k = 0; k < 3; k += 1) sum += Math.abs(first[i + k]! - second[i + k]!);
          if (distance(i) <= visible) continue;
          changed += 1;
          if (missing(first, second, x, y) || missing(second, first, x, y)) lost += 1;
        }
      }
      const total = width * height;
      return { changed: changed / total, lost: lost / total, mean: sum / (total * 3) };
    },
  };
  globalThis.art = tools;
}

export const fileUri = (bytes: Uint8Array, type: string): string => `data:${type};base64,${Buffer.from(bytes).toString('base64')}`;
export const svgUri = (svg: string): string => fileUri(Buffer.from(svg), 'image/svg+xml');

/** İki çizimi aynı zemine çizip karşılaştırır. Zemin çizimde geçmeyen bir renktir: saydam kalan yer onun üstünde ayrılır. */
export const compareDrawings = (page: Page, a: string, b: string, width: number, height: number, background = '#00FF00'): Promise<Difference> =>
  page.evaluate(([one, two, w, h, ground]) => art.compare(one, two, w, h, ground), [a, b, width, height, background] as const);

export const sizeOf = (page: Page, source: string): Promise<{ width: number; height: number }> =>
  page.evaluate(async (address) => {
    const { naturalWidth: width, naturalHeight: height } = await art.load(address);
    return { width, height };
  }, source);
