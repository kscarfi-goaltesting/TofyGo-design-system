// Storybook'un belge sayfalarını derlenmiş sitede denetler: hata, kırık bağlantı ve dosya, axe (açık, koyu), taşma (320-1920 px ve %200 yazı).
// Sayfadaki canlı örnekler `audit.ts` ile hikâye olarak denetlenir; burada atlanır, çünkü "yanlış" örnekler bilerek bozuktur.
//   node scripts/audit-docs.ts [kimlik…] --base http://127.0.0.1:6020/storybook [--jobs 4]
import { createRequire } from 'node:module';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import type { Page } from 'playwright';
import { chromium, chromiumOptions } from './lib/browser.ts';
import { repository, root } from './lib/site.ts';

const require = createRequire(new URL('../packages/react/package.json', import.meta.url));
const axeSource = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');

const { values: options, positionals: wanted } = parseArgs({ allowPositionals: true, options: { base: { type: 'string', default: 'http://127.0.0.1:6006' }, jobs: { type: 'string', default: '4' } } });
interface Entry { id: string; type: string }
const index = (await (await fetch(`${options.base}/index.json`)).json()) as { entries: Record<string, Entry> };
const pages = Object.values(index.entries).filter(({ type, id }) => type === 'docs' && (wanted.length === 0 || wanted.some((name) => id === name || id === `${name}--belge`)));
if (pages.length === 0) throw new Error(`Belge sayfası bulunamadı: ${wanted.join(', ')}`);

const problems = new Map<string, Set<string>>();
const files = new Map<string, Promise<boolean>>();
/** Sitedeki dosya bir kez sorulur. */
const reachable = (url: string) => files.get(url) ?? files.set(url, fetch(url, { method: 'HEAD' }).then((response) => response.ok, () => false)).get(url)!;

async function broken(href: string): Promise<string | null> {
  const [address = '', query = ''] = href.split('?');
  const page = new URLSearchParams(query).get('path')?.replace(/^\/(?:docs|story)\//, '');
  if (page) return index.entries[page] ? null : `Storybook'ta "${page}" yok`;
  const story = new URLSearchParams(query).get('id');
  if (story && href.startsWith(options.base)) return index.entries[story] ? null : `Storybook'ta "${story}" hikâyesi yok`;
  // Kaynak bağlantısı bu depodadır: dosya burada var mı?
  const source = address.match(/\/(?:blob|tree)\/main\/(.*)$/)?.[1];
  if (address.startsWith(repository) && source) return existsSync(join(root, decodeURIComponent(source.split('#')[0]!))) ? null : `depoda "${source}" yok`;
  if (address.startsWith(new URL(options.base).origin)) return (await reachable(href.split('#')[0]!)) ? null : 'dosya açılmıyor';
  return null;
}

/** Koyu temada yalnızca renk değişir: öbür kurallara açık temada bir kez bakılır. */
const runAxe = (page: Page, onlyColor = false) =>
  page.evaluate(async (onlyColor) => {
    const { violations } = await (window as unknown as { axe: typeof import('axe-core') }).axe.run(
      { include: ['.doc'], exclude: ['.doc-live', 'iframe'] },
      onlyColor ? { runOnly: { type: 'rule', values: ['color-contrast'] } } : { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'], rules: { region: { enabled: false }, 'heading-order': { enabled: false } } },
    );
    return violations.map((v) => `axe:${v.id}  ${v.help}: ${v.nodes.slice(0, 2).map((node) => `${node.html.slice(0, 120)}${node.any[0]?.message ? ` (${node.any[0].message.slice(0, 120)})` : ''}`).join(' | ')}`);
  }, onlyColor);

/** Başlık sırası. axe canlı örneğin içindeki başlıkları da saydığından sayfanın kendi başlıklarına burada bakılır. */
const headings = (page: Page) =>
  page.evaluate(() => {
    const own = [...document.querySelectorAll('.doc :is(h1, h2, h3, h4, h5, h6)')].filter((el) => !el.closest('.doc-live'));
    const level = (el: Element | undefined) => (el ? Number(el.tagName[1]) : 0);
    const jump = own.find((el, index) => level(el) > level(own[index - 1]) + 1);
    if (jump) return `başlık sırası atlıyor: ${jump.outerHTML.slice(0, 120)}`;
    return own.filter((el) => level(el) === 1).length === 1 ? null : 'sayfada tek h1 yok';
  });

/** Prop panelinde her satırın bir seçilisi olmalı: örneğin o an neyle çizildiği panelden okunur. */
const unset = (page: Page) =>
  page.evaluate(() => {
    const rows = [...document.querySelectorAll('.doc-play__props [role="radiogroup"], .doc-play__props .tg-option-value')];
    const empty = rows.filter((row) => (row.matches('[role="radiogroup"]') ? !row.querySelector('input:checked, [aria-checked="true"]') : row.hasAttribute('data-empty')));
    const nameOf = (row: Element) => row.closest('.tg-field')?.querySelector('.tg-field__label')?.textContent ?? row.outerHTML.slice(0, 80);
    return empty.length ? `panelde seçilisi olmayan satır: ${empty.map(nameOf).join(', ')}` : null;
  });

/** Sayfa açılırken bir örnek odağı almamalı, açık bir katman da sayfayı kapatmamalı. */
const opening = (page: Page) =>
  page.evaluate(() => {
    if (document.querySelector('.doc')?.closest('[inert], [aria-hidden="true"]')) return 'açılan bir katman sayfayı kapatıyor';
    const held = document.activeElement;
    return held && held !== document.body ? `sayfa açılınca odağı bir örnek aldı: ${held.outerHTML.slice(0, 120)}` : null;
  });

const overflow = (page: Page) =>
  page.evaluate(() => {
    const room = document.documentElement.clientWidth;
    const extra = document.documentElement.scrollWidth - room;
    if (extra <= 0) return null;
    const out = (el: Element) => el.getBoundingClientRect().right > room + 1;
    const scrolls = (el: Element | null): boolean => !!el && (/auto|scroll|hidden|clip/.test(getComputedStyle(el).overflowX) || scrolls(el.parentElement));
    // Taşan zincirin en dıştaki halkası: kabı sığan ama kendisi sığmayan öğe. Kendi içinde kayan kutunun içi sayılmaz.
    const wide = [...document.querySelectorAll('.doc *')].filter((el) => out(el) && !out(el.parentElement!) && !scrolls(el.parentElement) && !el.parentElement!.closest('svg')).slice(0, 3);
    return `yana ${extra} px taşıyor: ${wide.map((el) => `${el.tagName.toLowerCase()}.${el.getAttribute('class') ?? ''} "${el.textContent.trim().slice(0, 40)}"`).join(' | ')}`;
  });

const browser = await chromium.launch(chromiumOptions);
const queue = [...pages];
await Promise.all(
  Array.from({ length: Math.min(Number(options.jobs), pages.length) }, async () => {
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    await context.addInitScript({ content: axeSource });
    // Playwright'ın her `evaluate` çağrısı sayfada kullanıcı dokunuşu sayılır; belge odağı buna göre bırakır ya da korur.
    await context.addInitScript(() => Object.defineProperty(Navigator.prototype, 'userActivation', { get: () => undefined }));
    for (let entry = queue.shift(); entry; entry = queue.shift()) {
      const page = await context.newPage();
      const add = (where: string, detail: string | null) => detail && problems.set(`${entry!.id}  ${detail}`, (problems.get(`${entry!.id}  ${detail}`) ?? new Set()).add(where));
      page.on('pageerror', (error) => add('', `hata: ${error.message.slice(0, 300)}`));
      page.on('console', (message) => message.type() === 'error' && add('', `konsol: ${message.text().slice(0, 300)}`));
      page.on('response', (response) => response.status() >= 400 && add('', `${response.status()} ${response.url()}`));
      await page.setViewportSize({ width: 1280, height: 900 });
      await page.goto(`${options.base}/iframe.html?viewMode=docs&id=${entry.id}&globals=theme:light`, { waitUntil: 'load' });
      if (!(await page.waitForSelector('.doc h1', { timeout: 30_000 }).catch(() => null))) add('', 'sayfa çizilmedi');
      else {
        await page.evaluate(async () => {
          await document.fonts.ready;
          await new Promise((resolve) => setTimeout(resolve, 700));
        });
        add('', await opening(page));
        for (const found of await runAxe(page)) add('açık', found);
        add('', await headings(page));
        add('', await unset(page));
        for (const href of new Set(await page.evaluate(() => [...document.querySelectorAll<HTMLAnchorElement>('.doc a[href]')].filter((link) => !link.closest('.doc-live')).map((link) => link.href)))) {
          const why = await broken(href);
          if (why) add('', `kırık bağlantı ${href}: ${why}`);
        }
        for (const [size, scale] of [[320, 100], [390, 100], [600, 100], [840, 100], [1280, 100], [1920, 100], [390, 200], [1280, 200]] as const) {
          await page.setViewportSize({ width: size, height: 900 });
          await page.evaluate((percent) => { document.documentElement.style.fontSize = `${percent}%`; }, scale);
          await page.waitForTimeout(120);
          // Canlı örnekler kabını ölçüp yerleşir: sorun görülürse bir kez daha bakılır.
          if (await overflow(page)) await page.waitForTimeout(500);
          add(`${size}${scale === 200 ? ', yazı %200' : ''}`, await overflow(page));
        }
        await page.evaluate(() => {
          document.documentElement.style.fontSize = '';
          (window as unknown as { __STORYBOOK_ADDONS_CHANNEL__: { emit(event: string, payload: unknown): void } }).__STORYBOOK_ADDONS_CHANNEL__.emit('updateGlobals', { globals: { theme: 'dark' } });
        });
        await page.waitForTimeout(700);
        for (const found of await runAxe(page, true)) add('koyu', found);
      }
      await page.close();
    }
    await context.close();
  }),
);
await browser.close();
for (const [line, where] of [...problems].sort()) console.log(`✗ ${line}  [${[...where].filter(Boolean).join(', ')}]`);
console.log(`${pages.length} belge sayfası denetlendi, ${new Set([...problems.keys()].map((key) => key.split('  ')[0])).size} sayfada ${problems.size} sorun.`);
process.exitCode = problems.size ? 1 : 0;
