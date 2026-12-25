// Turun parçalarını tek klasörde toplar: `sonuc.json`, erişilebilirlik ağaçları ve grup başına kolaj.
//   node tour/report.ts KLASÖR ÖNCEKİ
// Klasörde `android/`, `android-dar/` ve `ios/` görüntüleri ile `sonuc-*.json` dosyaları hazır durur.
// ÖNCEKİ, görüntü dalının eski hâlidir: bu çalışmada gezilmeyen telefon orada nasılsa öyle kalır.
import { appendFileSync, cpSync, existsSync, globSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium, type Browser } from 'playwright';
import { webp } from '../../../scripts/lib/browser.ts';
import type { Hello } from './protocol.ts';
import { known, type Result } from './known.ts';
import type { Node } from './tree.ts';

interface Part {
  results: Result[];
  broken: Hello['broken'];
  trees: Record<string, Node[] | null>;
}

/** Bir telefonun toplamı. Önceki çalışmadan kaldıysa hangi kodun ve çalışmanın sonucu olduğu da yazar. */
interface Total extends Record<'stories' | 'pictures' | 'drawn' | 'error' | 'silent' | 'seconds', number> {
  commit?: string | null;
  run?: string | null;
}
interface Report {
  commit: string | null;
  run: string | null;
  summary: Partial<Record<Result['platform'], Total>>;
  known: typeof known;
  broken: Hello['broken'];
  results: Result[];
}

const [folder, past] = process.argv.slice(2).map((path) => resolve(path)) as [string, string];
const files = globSync('sonuc-*.json', { cwd: folder }).map((name) => join(folder, name));
const parts = files.map((file): Part => JSON.parse(readFileSync(file, 'utf8')));
const results = parts.flatMap((part) => part.results);
const broken = parts.flatMap((part) => part.broken);
const trees = Object.assign({}, ...parts.map((part) => part.trees)) as Part['trees'];

/** Hikâyenin grubu başlığından okunur: `Bileşenler/Form/TextField` → `Form`, `Ekranlar/Soru` → `Ekranlar`. */
const stories = resolve(import.meta.dirname, '../../docs/src');
const groups = new Map(
  globSync('**/*.stories.tsx', { cwd: stories }).map((name) => {
    // Örnek verinin de `id` alanı olur: başlıkla yan yana duran, hikâyeninkidir.
    const [, id, title] = /\bid: '([^']+)',\s+title: '((?:Bileşenler|Ekranlar)\/[^']+)'/.exec(readFileSync(join(stories, name), 'utf8')) ?? [];
    return [id, title?.split('/').at(-2)] as const;
  }),
);
const groupOf = ({ id }: Result) => groups.get(id.split('--')[0]) ?? 'Diğer';

const sum = (platform: Result['platform']): Total => {
  const all = results.filter((result) => result.platform === platform);
  const count = (kind: Result['result']) => all.filter(({ result }) => result === kind).length;
  return { stories: new Set(all.map(({ id }) => id)).size, pictures: all.length, drawn: count('drawn'), error: count('error'), silent: count('silent'), seconds: Math.round(all.reduce((total, { seconds }) => total + seconds, 0)) };
};
const { GITHUB_SERVER_URL: host, GITHUB_REPOSITORY: repo, GITHUB_RUN_ID: run, GITHUB_SHA: commit = null } = process.env;
const report: Report = { commit, run: run ? `${host}/${repo}/actions/runs/${run}` : null, summary: {}, known, broken, results };
const old = existsSync(join(past, 'sonuc.json')) ? (JSON.parse(readFileSync(join(past, 'sonuc.json'), 'utf8')) as Report) : undefined;
/** Telefonların daldaki yerleri. */
const places = {
  android: ['android', 'sonuc/dokunma/android', 'sonuc/erisim', 'sonuc/erisim.json'],
  'android-dar': ['android-dar'],
  ios: ['ios', 'sonuc/dokunma/ios'],
};
for (const platform of Object.keys(places) as Result['platform'][]) {
  const total = old?.summary[platform];
  if (results.some((result) => result.platform === platform)) report.summary[platform] = sum(platform);
  else if (total) {
    report.summary[platform] = { commit: old.commit, run: old.run, ...total };
    results.push(...old.results.filter((result) => result.platform === platform));
    for (const name of places[platform]) if (existsSync(join(past, name))) cpSync(join(past, name), join(folder, name), { recursive: true });
  }
}
results.sort((a, b) => a.platform.localeCompare(b.platform) || a.id.localeCompare(b.id) || b.theme.localeCompare(a.theme));
writeFileSync(join(folder, 'sonuc.json'), JSON.stringify(report, null, 1));
files.forEach((file) => rmSync(file));

/** Ekran okuyucuya adını söylemeyen dokunulan öğeler ayrıca yazılır. */
const unnamed = Object.entries(trees).flatMap(([id, nodes]) => (nodes ?? []).filter(({ from }) => from === 'none').map(({ role, bounds }) => ({ id, role, bounds })));
mkdirSync(join(folder, 'sonuc'), { recursive: true });
if (Object.keys(trees).length) writeFileSync(join(folder, 'sonuc/erisim.json'), JSON.stringify({ unnamed, trees }, null, 1));
// Maestro telefonun bütün günlüğünü de toplar, simülatörde yüzlerce megabayttır. Dala görüntüler, adımlar ve sonuç girer.
for (const name of globSync('sonuc/dokunma/**/logs/*', { cwd: folder })) if (!name.endsWith('maestro.log')) rmSync(join(folder, name), { recursive: true });

const lines = [
  '| | Kod | Hikâye | Görüntü | Sağlam | Hatalı | Sessiz |',
  '|---|---|---|---|---|---|---|',
  ...Object.entries(report.summary).map(([platform, s]) => `| ${platform} | ${(s.commit ?? commit)?.slice(0, 7)} | ${s.stories} | ${s.pictures} | ${s.drawn} | ${s.error} | ${s.silent} |`),
  '',
  ...results.filter(({ result }) => result !== 'drawn').map(({ platform, id, theme, result, errors }) => `- ${platform} \`${id}\` ${theme}: ${result}${known[id] ? ' (bilinen)' : ''}. ${errors?.[0]?.split('\n')[0] ?? ''}`),
  ...results.filter(({ same }) => same).map(({ platform, id, theme }) => `- ${platform} \`${id}\` ${theme}: ekran önceki hikâyedekiyle aynı kaldı, gözle bak.`),
  ...broken.map(({ file, error }) => `- Açılmayan dosya ${file}: ${error.split('\n')[0]}`),
  Object.keys(trees).length && `\nAğacı alınan hikâye: ${Object.values(trees).filter(Boolean).length}, adsız dokunulan öğe: ${unnamed.length}. Ağacı alınamayan: ${Object.keys(trees).filter((id) => !trees[id]).join(', ') || 'yok'}.`,
];
const message = lines.filter((line) => typeof line === 'string').join('\n');
console.log(message);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${message}\n`);

/** `Açılır katman` → `acilir-katman` */
const fileName = (text: string) => text.toLocaleLowerCase('tr').replace(/ı/g, 'i').normalize('NFD').replace(/\p{M}/gu, '').replace(/\W+/g, '-');
const escape = (text: string) => text.replace(/[&<]/g, (sign) => (sign === '&' ? '&amp;' : '&lt;'));
async function collage(browser: Browser, name: string, width: number, shown: readonly Result[]) {
  const cells = shown.map(({ platform, id, theme, result }) => {
    // Bu çalışmanın görüntüsü PNG'dir, daldan gelen eskisi WebP.
    const file = ['png', 'webp'].map((type) => join(folder, platform, `${id}-${theme}.${type}`)).find(existsSync);
    const picture = file ? `<img src="${pathToFileURL(file)}">` : '<p>görüntü yok</p>';
    return `<figure><figcaption>${escape(id)}${theme === 'dark' ? ' (koyu)' : ''}${result === 'drawn' ? '' : ` [${result}]`}</figcaption>${picture}</figure>`;
  });
  const html = `<!doctype html><meta charset="utf-8"><style>
    body { margin: 0; padding: 16px; width: 1568px; background: #d9d9d9; font: 13px sans-serif }
    main { display: flex; flex-wrap: wrap; gap: 16px; align-items: flex-start }
    figure { margin: 0; width: ${width}px } img { width: 100%; display: block } figcaption { padding-bottom: 4px; overflow-wrap: anywhere }
  </style><main>${cells.join('')}</main>`;
  const page = await browser.newPage({ viewport: { width: 1600, height: 900 } });
  const source = join(folder, 'kolaj.html');
  writeFileSync(source, html);
  await page.goto(pathToFileURL(source).href, { waitUntil: 'load' });
  await page.screenshot({ path: join(folder, 'kolaj', `${name}.jpg`), type: 'jpeg', quality: 70, fullPage: true });
  await page.close();
  rmSync(source);
}

mkdirSync(join(folder, 'kolaj'), { recursive: true });
const browser = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM, args: ['--no-sandbox'] } : { channel: 'chrome' });
for (const platform of Object.keys(report.summary)) {
  for (const group of new Set(results.map(groupOf))) {
    const inside = results.filter((result) => result.platform === platform && groupOf(result) === group);
    const name = `${platform}-${fileName(group)}`;
    const wide = inside.filter(({ id }) => id.endsWith('--overview'));
    const rest = inside.filter(({ id }) => !id.endsWith('--overview'));
    // Toplu hikâyeler açık ve koyu yan yana, öbürleri küçük küçük.
    if (wide.length) await collage(browser, `${name}-toplu`, 380, wide);
    if (rest.length) await collage(browser, name, 248, rest);
  }
}
/** Depoyu kopyalayan herkes bu dalı da indirir: görüntüler küçülerek girer. WebP'nin alamayacağı kadar uzun olan PNG kalır. */
const tallest = 16_383;
const page = await browser.newPage();
const pictures = globSync(Object.keys(places).map((platform) => `${platform}/*.png`), { cwd: folder }).map((name) => join(folder, name));
const weight = (paths: readonly string[]) => paths.reduce((total, path) => total + statSync(path).size, 0) / 1e6;
const before = weight(pictures);
const stored = [];
for (const file of pictures) {
  const png = readFileSync(file);
  const fits = png.readUInt32BE(20) <= tallest;
  const next = fits ? file.replace(/png$/, 'webp') : file;
  if (fits) {
    writeFileSync(next, await webp(page, png, 0.82));
    rmSync(file);
  }
  stored.push(next);
}
console.log(`${pictures.length} görüntü küçüldü: ${before.toFixed(1)} → ${weight(stored).toFixed(1)} MB`);
await browser.close();
