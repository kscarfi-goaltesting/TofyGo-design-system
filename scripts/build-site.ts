// Yayınlanan sitenin tamamını tek klasöre derler: kitap kökte, web Storybook /storybook/, React Native önizlemesi /native/.
// Öbür markaların canlı örnekleri /marka/<ad>/ altındadır; Storybook'un araç çubuğu onları oradan açar.
//   node scripts/build-site.ts [--out dist-site]
import { execFile, execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { join, resolve } from 'node:path';
import { promisify, parseArgs } from 'node:util';
import { kebab } from '../apps/docs/src/kebab.ts';
import { brandList, defaultBrand } from '../packages/brand/build/choose.ts';
import { root, site } from './lib/site.ts';

const { values } = parseArgs({ options: { out: { type: 'string', default: 'dist-site' } } });
const out = resolve(root, values.out);
const exec = promisify(execFile);
const run = async (what: string, cwd: string, command: string, args: string[], brand = defaultBrand) => {
  const started = performance.now();
  try {
    await exec(command, args, { cwd: join(root, cwd), maxBuffer: 1 << 28, env: { ...process.env, BRAND: brand, STORYBOOK_DISABLE_TELEMETRY: '1' } });
  } catch (error) {
    const { stdout, stderr } = error as { stdout: string; stderr: string };
    throw new Error(`${what} derlenemedi.\n${`${stdout}\n${stderr}`.split('\n').filter((line) => line.trim() && !/node_modules/.test(line)).slice(-40).join('\n')}`);
  }
  console.log(`✓ ${what} (${((performance.now() - started) / 1000).toFixed(0)} sn)`);
};

rmSync(out, { recursive: true, force: true });
// Kitap kendi klasörünü boşaltarak başlar, bu yüzden önce o derlenir.
await run('Kitap', '.', 'node', ['apps/kitap/src/build.ts', '--cikis', out]);
mkdirSync(out, { recursive: true });
const storybooks = (folder: string, name: string, brand?: string) => [
  () => run(`${name}Web Storybook`, 'apps/docs', 'pnpm', ['exec', 'storybook', 'build', '-o', join(out, folder, 'storybook'), '--quiet'], brand),
  () => run(`${name}React Native önizlemesi`, 'apps/docs-native', 'pnpm', ['exec', 'storybook', 'build', '-o', join(out, folder, 'native'), '--quiet'], brand),
];
const others = brandList().filter(({ id }) => id !== defaultBrand);
const builds = [...storybooks('', ''), ...others.flatMap(({ id, name }) => storybooks(`marka/${id}`, `${name}: `, id))];
// Her derleme iki çekirdeği doldurur; hepsi birden başlarsa bellek yetmez.
await Promise.all(Array.from({ length: Math.max(2, Math.floor(availableParallelism() / 2)) }, async () => {
  for (let build = builds.shift(); build; build = builds.shift()) await build();
}));
for (const file of ['AGENTS.md', 'DESIGN.md', 'llms.txt', 'llms-full.txt']) cpSync(join(root, file), join(out, file));
writeFileSync(join(out, '.nojekyll'), '');
// Derleme kimliği: yayından sonra `live.ts`, açık sitenin gerçekten bu gönderim olduğuna buradan bakar.
const commit = process.env.GITHUB_SHA ?? execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root }).toString().trim();
const home = join(out, 'index.html');
writeFileSync(home, readFileSync(home, 'utf8').replace('</head>', `<meta name="ds-build" content="${commit}"></head>`));

/** Site bir alt klasörde yayınlanır (`/TofyGo-design-system/`). Kökten başlayan bir adres orada kırılır. */
const pages = ['storybook/index.html', 'storybook/iframe.html', 'storybook/index.json', 'native/iframe.html', 'native/index.json'];
/** Storybook'un kendi arayüzü de derlendiği markanın adını ve fontunu taşır; giyinmeyen kabuk Storybook'un pembe hâliyle açılır. */
const dressed = (file: string, name: string) => existsSync(join(out, file)) && ['__DS_SHELL__ = {"name":"' + name + '"', 'fonts/fonts.css', 'simge/favicon.svg'].every((sign) => readFileSync(join(out, file), 'utf8').includes(sign));
const missing = ['index.html', '404.html', ...['', ...others.map(({ id }) => `marka/${id}/`)].flatMap((folder) => pages.map((page) => folder + page))].filter((file) => !existsSync(join(out, file)));
for (const { id, name } of brandList())
  for (const file of ['storybook', 'native'].map((kind) => `${id === defaultBrand ? '' : `marka/${id}/`}${kind}/index.html`)) if (!dressed(file, name)) missing.push(`${file} içinde ${name} kabuğu`);
const files = readdirSync(out, { recursive: true, withFileTypes: true }).filter((entry) => entry.isFile());
if (!readFileSync(home, 'utf8').includes(commit)) missing.push('ana sayfada derleme kimliği');
const rooted = ['index.html', 'storybook/index.html', 'storybook/iframe.html', 'native/iframe.html'].filter((file) => existsSync(join(out, file)) && /(?:src|href)="\/(?!\/)/.test(readFileSync(join(out, file), 'utf8')));
// Her bileşenin Storybook'ta belgesi, kullanıldığı platformda canlı örneği vardır.
const { components } = JSON.parse(readFileSync(join(root, 'docs/bilesen-matrisi.json'), 'utf8')) as { components: { name: string; web: string | null; native: string | null }[] };
const shown = (file: string) => new Set(existsSync(join(out, file)) ? Object.keys((JSON.parse(readFileSync(join(out, file), 'utf8')) as { entries: object }).entries) : []);
const [web, native] = [shown('storybook/index.json'), shown('native/index.json')];
for (const { name, ...on } of components) {
  const id = kebab(name);
  if (!web.has(`${id}--belge`)) missing.push(`${name} belgesi`);
  if (on.web !== null && !web.has(`${id}--overview`)) missing.push(`${name} web örneği`);
  if (on.native !== null && !native.has(`${id}--overview`)) missing.push(`${name} native örneği`);
}
const bytes = files.reduce((sum, entry) => sum + statSync(join(entry.parentPath, entry.name)).size, 0);
if (missing.length) throw new Error(`Sitede eksik: ${missing.join(', ')}`);
if (rooted.length) throw new Error(`Kökten başlayan adres var: ${rooted.join(', ')}`);
// GitHub Pages sınırı 1 GB.
if (bytes > 900 * 1024 * 1024) throw new Error(`Site ${(bytes / 1024 / 1024).toFixed(0)} MB. Sınır 1 GB.`);
console.log(`${files.length} dosya, ${(bytes / 1024 / 1024).toFixed(0)} MB → ${out}\n${site}/`);
