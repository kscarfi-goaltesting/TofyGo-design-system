// Görsel karşılaştırma: her bileşenin Overview hikâyesi ve altı ekran, açık ve koyu temada, 390 ve 1280 px'te.
//   node scripts/visual.ts --base http://… --native-base http://…      referansla karşılaştırır; referansı olmayan görüntü hatadır
//   … --update                                                         referansları yazar
//   … button card                                                      yalnızca bunlar
// Referanslar `gorsel-referans` dalında durur ve GitHub koşucusunda çekilir: başka bilgisayarda yazı kenarları farklı çizilir.
import { createRequire } from 'node:module';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import type { Page } from 'playwright';
import { chromium, chromiumOptions } from './lib/browser.ts';
import { root } from './lib/site.ts';

const require = createRequire(new URL('../packages/motion/package.json', import.meta.url));
const { PNG } = require('pngjs') as { PNG: { new (size: { width: number; height: number }): Image; sync: { read(data: Buffer): Image; write(image: Image): Buffer } } };
const { default: pixelmatch } = (await import(require.resolve('pixelmatch'))) as { default: (a: Uint8Array, b: Uint8Array, out: Uint8Array, width: number, height: number, options: { threshold: number }) => number };
interface Image { width: number; height: number; data: Buffer }
interface Shot { platform: 'web' | 'native'; story: string; theme: 'light' | 'dark'; width: number }

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { base: { type: 'string' }, 'native-base': { type: 'string' }, dir: { type: 'string', default: '.gorsel/referans' }, out: { type: 'string', default: '.gorsel/fark' }, update: { type: 'boolean' }, jobs: { type: 'string', default: '4' }, shard: { type: 'string', default: '1/1' } },
});
const [reference, difference] = [resolve(root, values.dir), resolve(root, values.out)];
/** Yazı kenarındaki tek tük piksel fark sayılmaz; görüntünün binde biri ya da 60 piksel sınırdır. */
const allowed = (width: number, height: number) => Math.max(60, (width * height) / 1000);

const shots: Shot[] = [];
for (const [platform, base] of [['web', values.base], ['native', values['native-base']]] as const) {
  if (!base) continue;
  const { entries } = (await (await fetch(`${base}/index.json`)).json()) as { entries: Record<string, { id: string; type: string }> };
  for (const { id, type } of Object.values(entries)) {
    const [component = '', story] = id.split('--');
    if (type !== 'story' || (story !== 'overview' && !component.startsWith('ekranlar-'))) continue;
    if (positionals.length && !positionals.includes(component)) continue;
    for (const theme of ['light', 'dark'] as const) for (const width of [390, 1280]) shots.push({ platform, story: id, theme, width });
  }
}
const [part = 1, parts = 1] = values.shard.split('/').map(Number);
const queue = shots.filter((_, index) => index % parts === part - 1);
if (queue.length === 0) throw new Error('Karşılaştırılacak hikâye yok. --base ya da --native-base verin.');
const total = queue.length;
for (const folder of [reference, difference]) mkdirSync(folder, { recursive: true });

/** Yazı, resim ve ayrı dosyadan gelen çizim inince, sayfa durulunca çeker. */
async function capture(page: Page): Promise<Buffer> {
  await page.waitForLoadState('networkidle', { timeout: 10_000 }).catch(() => {});
  await page.evaluate(async () => {
    await document.fonts.ready;
    // Ekranın altında kalan resim kendiliğinden yüklenmez: beklenirse sayfa hiç bitmez, beklenmezse görüntüde boş kalır.
    for (const image of document.images) image.loading = 'eager';
    await Promise.race([Promise.all([...document.images].map((image) => image.decode().catch(() => {}))), new Promise((done) => setTimeout(done, 8000))]);
  });
  // Bekleme işareti ilk saniyede bilerek görünmez; görüntüde işaretin kendisi durmalı.
  if (await page.locator('[aria-busy="true"]').count()) await page.waitForTimeout(1000);
  // Art arda iki görüntü aynı olunca biter. Makine doluyken ölçü geç gelebilir.
  let png: Buffer = Buffer.alloc(0);
  for (let turn = 0; turn < 8; turn += 1) {
    await page.waitForTimeout(turn === 0 ? 400 : 250);
    const next = await page.screenshot({ fullPage: true, animations: 'disabled', caret: 'hide' });
    const same = next.equals(png);
    png = next;
    if (same) break;
  }
  return png;
}

const differs = (a: Image, b: Image) => a.width !== b.width || a.height !== b.height || pixelmatch(a.data, b.data, new Uint8Array(a.data.length), a.width, a.height, { threshold: 0.1 }) > allowed(a.width, a.height);

const browser = await chromium.launch(chromiumOptions);
const problems: string[] = [];
let written = 0;
await Promise.all(Array.from({ length: Number(values.jobs) }, async () => {
  const context = await browser.newContext({ reducedMotion: 'reduce', timezoneId: 'Europe/Istanbul', locale: 'en-US' });
  const page = await context.newPage();
  // Takvim ve "bugün" her gün aynı günü göstersin.
  await page.clock.setFixedTime(new Date('2026-12-24T09:00:00+03:00'));
  for (let shot = queue.shift(); shot; shot = queue.shift()) {
    const { platform, story, theme, width } = shot;
    const name = `${platform}-${story}-${theme}-${width}.png`;
    const problem = (text: string) => problems.push(`${name}: ${text}`);
    try {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(`${platform === 'web' ? values.base : values['native-base']}/iframe.html?id=${story}&viewMode=story&globals=theme:${theme};motion:reduce;a11y.manual:!true`);
      await page.waitForFunction(() => document.querySelector('#storybook-root')?.childElementCount || document.body.classList.contains('sb-show-errordisplay'), null, { timeout: 20_000 });
      if (await page.evaluate(() => document.body.classList.contains('sb-show-errordisplay'))) throw new Error('hikâye çöktü');
      let png = await capture(page);
      const file = join(reference, name);
      if (values.update) {
        writeFileSync(file, png);
        written += 1;
        continue;
      }
      if (!existsSync(file)) {
        writeFileSync(join(difference, name), png);
        problem('referansı yok. Yeni hikâyeyse referansları yenileyin.');
        continue;
      }
      const before = PNG.sync.read(readFileSync(file));
      if (differs(before, PNG.sync.read(png))) {
        // Şehir gibi ayrı dosyadan gelen çizim dolu makinede geç iner. Fark iki saniye sonra da duruyorsa gerçektir.
        await page.waitForTimeout(2000);
        png = await capture(page);
      }
      const after = PNG.sync.read(png);
      if (before.width !== after.width || before.height !== after.height) {
        writeFileSync(join(difference, name), png);
        problem(`boy değişti: ${before.width}×${before.height} → ${after.width}×${after.height}`);
        continue;
      }
      const changed = new PNG({ width: after.width, height: after.height });
      const count = pixelmatch(before.data, after.data, changed.data, after.width, after.height, { threshold: 0.1 });
      if (count <= allowed(after.width, after.height)) continue;
      writeFileSync(join(difference, name), PNG.sync.write(changed));
      problem(`${count} piksel değişti`);
    } catch (error) {
      problem(String(error).split('\n')[0]!);
    }
  }
  await context.close();
}));
await browser.close();
for (const problem of problems.sort()) console.log(`✗ ${problem}`);
console.log(values.update ? `${written} referans yazıldı → ${reference}` : `${total} görüntü karşılaştırıldı, ${problems.length} fark. Fark görüntüleri: ${difference}`);
process.exitCode = problems.length ? 1 : 0;
