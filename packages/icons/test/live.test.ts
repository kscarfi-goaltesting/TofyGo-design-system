// Canlı SVG dosyaları tarayıcıda: açılıyor, kare değişiyor, duruyor, azaltılmış harekette kıpırdamıyor.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { after, test } from 'node:test';
import type { Page } from 'playwright';
import { launch } from '../build/lib/browser.ts';
import { root } from '../build/lib/icons.ts';
import * as pack from '../src/index.ts';
import type { IconData } from '../src/types.ts';

const folder = new URL('svg/live/', root);
const files = readdirSync(folder).sort();
const live = Object.values(pack).filter((v): v is IconData => typeof v === 'object' && 'paths' in v && v.motion !== undefined);

// Duraklatılan kare ayrı iş parçacığında geç boyanıyor ve ölçümü bozuyor; tek iş parçacığında kare kesindir.
const browser = await launch(['--disable-threaded-animation']);
after(() => browser.close());
const viewport = { width: 96, height: 96 };

const painted = (page: Page) =>
  page.evaluate(() => new Promise<void>((done) => requestAnimationFrame(() => requestAnimationFrame(() => done()))));

async function shot(page: Page): Promise<string> {
  await painted(page);
  return (await page.screenshot()).toString('base64');
}

const seek = (page: Page, ms: number) =>
  page.evaluate((t) => {
    for (const a of document.getAnimations()) {
      a.pause();
      a.currentTime = t;
    }
  }, ms);

/** İki görüntünün ortalama farkı, yüzde. Kenar yumuşatması 0,01'in altında kalır. */
const difference = (page: Page, a: string, b: string) =>
  page.evaluate(
    async (shots) => {
      const [x, y] = await Promise.all(
        shots.map(async (data) => {
          const img = new Image();
          img.src = `data:image/png;base64,${data}`;
          await img.decode();
          const canvas = document.createElement('canvas');
          [canvas.width, canvas.height] = [img.width, img.height];
          const g = canvas.getContext('2d')!;
          g.drawImage(img, 0, 0);
          return g.getImageData(0, 0, img.width, img.height).data;
        }),
      );
      let sum = 0;
      for (let i = 0; i < x!.length; i++) sum += Math.abs(x![i]! - y![i]!);
      return (sum / x!.length / 255) * 100;
    },
    [a, b],
  );

test('hareketi olan her ikonun canlı dosyası vardır; dosyada betik ve dış bağlantı yoktur', () => {
  assert.deepEqual(files, live.map((i) => `${i.name}.svg`).sort());
  for (const f of files)
    assert.doesNotMatch(readFileSync(new URL(f, folder), 'utf8'), /<script|javascript:|\son\w+=|https?:\/\/(?!www\.w3\.org)/, f);
});

test('kare değişir, hareket 5 saniyeyi geçmez ve düz çizimle biter', async () => {
  const page = await browser.newPage({ viewport });
  const ruler = await browser.newPage();
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  for (const icon of live) {
    await page.goto(new URL(`${icon.name}.svg`, folder).href);
    const end = await page.evaluate(() =>
      Math.max(...document.getAnimations().map((a) => Number(a.effect!.getComputedTiming().endTime))),
    );
    assert.ok(end > 0 && end <= 5000, `${icon.name}: ${end} ms`);

    const { duration } = pack.iconMotions[icon.motion!];
    const frames = new Set<string>();
    for (const at of [0.15, 0.35, 0.6]) {
      await seek(page, duration * at);
      frames.add(await shot(page));
    }
    assert.ok(frames.size >= 2, `${icon.name}: kare değişmedi`);

    await seek(page, end);
    const last = await shot(page);
    await page.evaluate(() => document.getAnimations().forEach((a) => a.cancel()));
    const off = await difference(ruler, last, await shot(page));
    assert.ok(off < 0.05, `${icon.name}: son kare düz çizimden %${off.toFixed(3)} farklı`);
  }
  assert.deepEqual(errors, []);
  await page.close();
  await ruler.close();
});

test('azaltılmış harekette hiçbir şey canlanmaz', async () => {
  const context = await browser.newContext({ viewport, reducedMotion: 'reduce' });
  const page = await context.newPage();
  for (const f of files) {
    await page.goto(new URL(f, folder).href);
    assert.equal(await page.evaluate(() => document.getAnimations().length), 0, f);
  }
  await context.close();
});
