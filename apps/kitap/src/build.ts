// `kitap/` klasöründen siteyi üretir.
//
//   node apps/kitap/src/build.ts [--cikis apps/kitap/dist] [--taban /TofyGo-design-system/]
//   --eksik    çalışırken: henüz çekilmemiş görsel derlemeyi durdurmaz, listesi sonda yazılır
//
// Bağlantılar görelidir, site her klasörde açılır. Taban yol yalnızca 404 sayfası içindir.
import { createHash } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { gzipSync } from 'node:zlib';
import { parseArgs } from 'node:util';
import { build, transform } from 'esbuild';
import { root } from '../../../scripts/lib/components.ts';
import { indexOf } from './dizin.ts';
import { wallPage, withCuts, withWall } from './duvar.ts';
import { stampFile } from './isaret.ts';
import { cropNotes } from './kesimler.ts';
import { read } from './kitap.ts';
import { missing, shell } from './kabuk.ts';
import { icon, missingPictures, render, type Page } from './markdown.ts';
import { address } from './sayfalar.ts';
import { valueOf } from './sema.ts';
import { prune } from './token.ts';
import { live } from './canli/derle.ts';

const { values: options } = parseArgs({ options: { cikis: { type: 'string', default: `${root}apps/kitap/dist` }, taban: { type: 'string', default: new URL(address).pathname }, eksik: { type: 'boolean', default: false } } });
/** Sitenin kökü. Sonundaki eğik çizgi unutulsa da 404 sayfası stilini bulur. */
const base = options.taban.replace(/\/?$/, '/');
missingPictures.allowed = options.eksik;
const out = `${options.cikis.replace(/\/$/, '')}/`;
const started = performance.now();
rmSync(out, { recursive: true, force: true });
mkdirSync(`${out}varlik`, { recursive: true });

const write = (path: string, content: string | Uint8Array) => {
  mkdirSync(dirname(out + path), { recursive: true });
  writeFileSync(out + path, content);
};
const hashed = (name: string, ending: string, content: string) => {
  const file = `${name}.${createHash('sha256').update(content).digest('hex').slice(0, 8)}.${ending}`;
  write(`varlik/${file}`, content);
  return file;
};

// ─── Sayfalar ──────────────────────────────────────────────────────
const { pages, byPath } = read();
const rendered = pages.map((page) => {
  const up = '../'.repeat(page.slug.split('/').length - 1);
  const drawn = render(page, byPath, up);
  return { page, up, ...drawn, html: page.path === wallPage ? withWall(drawn.html, up) : withCuts(drawn.html, up) };
});

// ─── Canlı parçalar ────────────────────────────────────────────────
// Yalnızca kendi sayfalarında iner; stilleri ve sınırları `canli/derle.ts` içindedir.
const alive = await live(rendered, write);

// ─── Stil ve betik ─────────────────────────────────────────────────
const art = `${root}packages/art/generated/assets/`;
const inside = (text: string) => text.replace(/token\(([\w.-]+)\)/g, (_, id: string) => valueOf(id).replace(' ', ''));
/** Kap koşulu yazı boyuyla ölçülür: yazısını iki katına çıkaran okurda 800 px'lik sütun dar sayılır, tablo karta döner. */
const site = inside(['./site.css', './canli/gecis.css'].map((file) => readFileSync(new URL(file, import.meta.url), 'utf8')).join('')).replace(/@container [^{]+/g, (rule) => rule.replace(/(\d+)px/g, (_, px: string) => `${Number(px) / 16}rem`));
const fonts = readFileSync(`${art}font/fonts.css`, 'utf8').replaceAll('url("./', 'url("');
const tokens = prune(readFileSync(`${root}packages/tokens/dist/tokens.css`, 'utf8'), [site, ...rendered.map(({ html }) => html)].join('\n'));
const small = async (code: string) => (await transform(code, { loader: 'css', minify: true, target: ['chrome120', 'safari17', 'firefox128'] })).code;
const own = await small(site);
const css = hashed('site', 'css', tokens + (await small(fonts)) + own);
const bundle = await build({ entryPoints: [new URL('./site.ts', import.meta.url).pathname], bundle: true, minify: true, format: 'esm', target: 'es2022', write: false, legalComments: 'none' });
const js = hashed('site', 'js', bundle.outputFiles[0]!.text);
for (const font of ['Baloo2-Bold', 'Baloo2-Bold-ext', 'AtkinsonNext-Regular', 'AtkinsonNext-Regular-ext', 'AtkinsonNext-Bold', 'AtkinsonNext-Bold-ext']) cpSync(`${art}font/${font}.woff2`, `${out}varlik/${font}.woff2`);
cpSync(`${art}lockup/horizontal.svg`, `${out}varlik/logo.svg`);
cpSync(`${art}lockup/horizontal-on-dark.svg`, `${out}varlik/logo-koyu.svg`);
cpSync(`${art}logo/mono-light.svg`, `${out}varlik/logo-beyaz.svg`);
cpSync(`${art}app-icon/favicon.svg`, `${out}varlik/favicon.svg`);
cpSync(`${art}app-icon/apple-touch-icon.png`, `${out}varlik/apple-touch-icon.png`);
write('varlik/damga.svg', stampFile);
cpSync(`${root}packages/motion/generated/assets/svg/hello.svg`, `${out}varlik/hello.svg`);
cpSync(`${root}kitap/.gitbook/assets`, `${out}gorsel`, { recursive: true });

// Aramada satırın solunda duran ikonlar: yalnızca görünen iner.
cpSync(`${root}packages/icons/generated/svg`, `${out}varlik/ikon`, { recursive: true });

// ─── Yazım ─────────────────────────────────────────────────────────
let html = 0;
const sizes: number[] = [];
const publish = (path: string, content: string) => {
  html += content.length;
  sizes.push(gzipSync(content).length);
  write(path, content);
};
for (const [index, { page, up, html: body, headings }] of rendered.entries()) {
  publish(`${page.slug}index.html`, shell({ page, up, body, headings, pages, previous: pages[index - 1], next: pages[index + 1], css, js }));
  // Ham Markdown: GitBook'un görsel klasörü sitede `gorsel/` adını taşır.
  write(page.path, readFileSync(`${root}kitap/${page.path}`, 'utf8').replaceAll('.gitbook/assets/', 'gorsel/'));
}
const lost: Page = missing();
publish('404.html', shell({ page: lost, up: base, body: `<p>Kitapta arayın ya da menüden bir bölüm seçin.</p><p class="kapak__is"><button type="button" class="dugme dugme--ana yalniz-js" data-ara>${icon('search')} Kitapta arayın</button><a class="dugme" href="${base}">Kapağa dönün</a></p>`, headings: [], pages, previous: undefined, next: undefined, css, js }));

// İlk aramada bir kez iner.
const index = indexOf(rendered);
write('varlik/arama.json', JSON.stringify(index));
for (const file of ['llms.txt', 'llms-full.txt', 'AGENTS.md', 'DESIGN.md']) if (existsSync(root + file)) cpSync(root + file, out + file);
// GitHub Pages alt çizgili ve noktalı dosyalara dokunmasın.
write('.nojekyll', '');

const kb = (bytes: number) => `${(bytes / 1024).toFixed(1)} KB`;
const zip = (text: string) => kb(gzipSync(text).length);
sizes.sort((a, b) => a - b);
console.log(`Canlı parçalar, sayfa başına gzip: ${alive}`);
console.log(`${rendered.length + 1} sayfa, ${Math.round(performance.now() - started)} ms
HTML ${kb(html)}, sayfa başına gzip ortanca ${kb(sizes[sizes.length >> 1]!)}, en büyük ${kb(sizes.at(-1)!)}
JS ${zip(bundle.outputFiles[0]!.text)} gzip, CSS ${zip(own)} gzip + token ${zip(tokens)} gzip, arama ${zip(JSON.stringify(index))} gzip`);
if (gzipSync(own).length > 12 * 1024 || gzipSync(bundle.outputFiles[0]!.text).length > 15 * 1024 || gzipSync(JSON.stringify(index)).length > 36 * 1024) throw new Error('Boyut sınırı aşıldı: JS 15 KB, CSS 12 KB, arama dizini 36 KB (gzip).');
const crops = cropNotes();
if (crops.length) console.log(`Duvarda ve aramada kesimi olmayan ${crops.length} bileşen, apps/kitap/src/kesimler.ts:\n${crops.map((line) => `  ${line}`).join('\n')}`);
if (missingPictures.paths.size) console.log(`${missingPictures.paths.size} görsel henüz yok: ${[...missingPictures.paths].slice(0, 8).join(', ')}…`);
