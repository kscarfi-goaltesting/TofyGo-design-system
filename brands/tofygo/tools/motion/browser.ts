import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { type Browser, type Page, chromium } from 'playwright';
import { PNG } from 'pngjs';

const require = createRequire(import.meta.url);

/** Hazır kurulu tarayıcısı olan makinelerde (Claude Code bulut ortamı) Playwright kendi tarayıcısını indirmez. */
const installed = process.env['PLAYWRIGHT_CHROMIUM'] ?? '/opt/pw-browsers/chromium';

export const openBrowser = (): Promise<Browser> =>
  chromium.launch({
    ...(existsSync(installed) ? { executablePath: installed } : {}),
    args: ['--no-sandbox', '--force-color-profile=srgb'],
  });

/** lottie-web'in hafif sürümünü (SVG çizici) yüklenmiş boş sayfa. */
export const openPlayer = async (browser: Browser, size: number, columns: number, rows: number): Promise<Page> => {
  const page = await browser.newPage({ viewport: { width: size * columns, height: size * rows }, deviceScaleFactor: 1 });
  await page.setContent(
    `<!doctype html><style>*{margin:0;padding:0}body{display:grid;grid-template-columns:repeat(${columns},${size}px);background:transparent}div,div>svg{width:${size}px;height:${size}px;display:block;overflow:hidden}</style>`,
  );
  await page.addScriptTag({ content: readFileSync(require.resolve('lottie-web/build/player/lottie_light.min.js'), 'utf8') });
  return page;
};

export interface Cell {
  /** Lottie verisi ve karesi. */
  data?: object;
  frame?: number;
  /** Ya da hazır SVG metni. `time` verilirse canlı SVG o saniyeye sarılır. */
  svg?: string;
  time?: number;
}

/** Hücreleri yan yana çizer, tek ekran görüntüsünü hücrelere böler. */
export const renderCells = async (page: Page, size: number, columns: number, cells: Cell[]): Promise<PNG[]> => {
  const errors = await page.evaluate(async ({ list, side }) => {
    const player = (window as unknown as { lottie: { destroy(): void; loadAnimation(o: object): { goToAndStop(f: number, isFrame: boolean): void; addEventListener(n: string, f: (e: unknown) => void): void } } }).lottie;
    player.destroy();
    document.body.replaceChildren();
    const failed: string[] = [];
    for (const cell of list) {
      const box = document.createElement('div');
      document.body.append(box);
      if (cell.svg !== undefined) {
        // Gölge ağacı: aynı dosyanın kopyaları birbirinin kırpma yolunu kullanmasın.
        const root = box.attachShadow({ mode: 'open' });
        root.innerHTML = cell.svg;
        const drawing = root.querySelector('svg')!;
        drawing.style.cssText = `display:block;width:${side}px;height:${side}px`;
        if (cell.time !== undefined) {
          drawing.pauseAnimations();
          drawing.setCurrentTime(cell.time);
        }
        continue;
      }
      const animation = player.loadAnimation({ container: box, renderer: 'svg', loop: false, autoplay: false, animationData: structuredClone(cell.data) });
      animation.addEventListener('data_failed', () => failed.push('data_failed'));
      animation.addEventListener('error', (e) => failed.push(String(e)));
      animation.goToAndStop(cell.frame ?? 0, true);
      if (!box.querySelector('svg path')) failed.push('boş çizim');
    }
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    return failed;
  }, { list: cells, side: size });
  if (errors.length > 0) throw new Error(`Oynatıcı: ${errors.join(', ')}`);
  const shot = PNG.sync.read(await page.screenshot({ omitBackground: true }));
  return cells.map((_, i) => {
    const out = new PNG({ width: size, height: size });
    PNG.bitblt(shot, out, (i % columns) * size, Math.floor(i / columns) * size, size, size, 0, 0);
    return out;
  });
};
