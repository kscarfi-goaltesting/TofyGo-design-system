// Turun parçalarını tek klasörde toplar: `sonuc.json`, erişilebilirlik ağaçları ve grup başına kolaj.
//   node tour/report.ts KLASÖR
// Klasörde `android/`, `android-dar/` ve `ios/` görüntüleri ile `sonuc-*.json` dosyaları hazır durur.
import { appendFileSync, existsSync, globSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium, type Browser } from 'playwright';
import type { Hello } from './protocol.ts';
import { known, type Result } from './known.ts';
import type { Node } from './tree.ts';

interface Part {
  results: Result[];
  broken: Hello['broken'];
  trees: Record<string, Node[] | null>;
}

const folder = resolve(process.argv[2]!);
const files = globSync('sonuc-*.json', { cwd: folder }).map((name) => join(folder, name));
const parts = files.map((file): Part => JSON.parse(readFileSync(file, 'utf8')));
const results = parts.flatMap((part) => part.results).sort((a, b) => a.platform.localeCompare(b.platform) || a.id.localeCompare(b.id) || b.theme.localeCompare(a.theme));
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

const sum = (platform: Result['platform']) => {
  const all = results.filter((result) => result.platform === platform);
  const count = (kind: Result['result']) => all.filter(({ result }) => result === kind).length;
  return { stories: new Set(all.map(({ id }) => id)).size, pictures: all.length, drawn: count('drawn'), error: count('error'), silent: count('silent'), seconds: Math.round(all.reduce((total, { seconds }) => total + seconds, 0)) };
};
const platforms = (['android', 'android-dar', 'ios'] as const).filter((platform) => results.some((result) => result.platform === platform));
const summary = Object.fromEntries(platforms.map((platform) => [platform, sum(platform)]));
const { GITHUB_SERVER_URL: host, GITHUB_REPOSITORY: repo, GITHUB_RUN_ID: run, GITHUB_SHA: commit = null } = process.env;
writeFileSync(join(folder, 'sonuc.json'), JSON.stringify({ commit, run: run ? `${host}/${repo}/actions/runs/${run}` : null, summary, known, broken, results }, null, 1));
files.forEach((file) => rmSync(file));

/** Ekran okuyucuya adını söylemeyen dokunulan öğeler ayrıca yazılır. */
const unnamed = Object.entries(trees).flatMap(([id, nodes]) => (nodes ?? []).filter(({ from }) => from === 'none').map(({ role, bounds }) => ({ id, role, bounds })));
mkdirSync(join(folder, 'sonuc'), { recursive: true });
writeFileSync(join(folder, 'sonuc/erisim.json'), JSON.stringify({ unnamed, trees }, null, 1));
// Maestro telefonun bütün günlüğünü de toplar, simülatörde yüzlerce megabayttır. Dala görüntüler, adımlar ve sonuç girer.
for (const name of globSync('dokunma/**/logs/*', { cwd: folder })) if (!name.endsWith('maestro.log')) rmSync(join(folder, name), { recursive: true });
for (const name of ['erisim', 'dokunma']) if (existsSync(join(folder, name))) renameSync(join(folder, name), join(folder, 'sonuc', name));

const lines = [
  '| | Hikâye | Görüntü | Sağlam | Hatalı | Sessiz |',
  '|---|---|---|---|---|---|',
  ...platforms.map((platform) => ((s) => `| ${platform} | ${s.stories} | ${s.pictures} | ${s.drawn} | ${s.error} | ${s.silent} |`)(summary[platform]!)),
  '',
  ...results.filter(({ result }) => result !== 'drawn').map(({ platform, id, theme, result, errors }) => `- ${platform} \`${id}\` ${theme}: ${result}${known[id] ? ' (bilinen)' : ''}. ${errors?.[0]?.split('\n')[0] ?? ''}`),
  ...results.filter(({ same }) => same).map(({ platform, id, theme }) => `- ${platform} \`${id}\` ${theme}: ekran önceki hikâyedekiyle aynı kaldı, gözle bak.`),
  ...broken.map(({ file, error }) => `- Açılmayan dosya ${file}: ${error.split('\n')[0]}`),
  `\nAğacı alınan hikâye: ${Object.values(trees).filter(Boolean).length}, adsız dokunulan öğe: ${unnamed.length}. Ağacı alınamayan: ${Object.keys(trees).filter((id) => !trees[id]).join(', ') || 'yok'}.`,
];
console.log(lines.join('\n'));
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${lines.join('\n')}\n`);

/** `Açılır katman` → `acilir-katman` */
const fileName = (text: string) => text.toLocaleLowerCase('tr').replace(/ı/g, 'i').normalize('NFD').replace(/\p{M}/gu, '').replace(/\W+/g, '-');
const escape = (text: string) => text.replace(/[&<]/g, (sign) => (sign === '&' ? '&amp;' : '&lt;'));
async function collage(browser: Browser, name: string, width: number, shown: readonly Result[]) {
  const cells = shown.map(({ platform, id, theme, result }) => {
    const file = join(folder, platform, `${id}-${theme}.png`);
    const picture = existsSync(file) ? `<img src="${pathToFileURL(file)}">` : '<p>görüntü yok</p>';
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
  await page.screenshot({ path: join(folder, 'kolaj', `${name}.jpg`), type: 'jpeg', quality: 82, fullPage: true });
  await page.close();
  rmSync(source);
}

mkdirSync(join(folder, 'kolaj'), { recursive: true });
const browser = await chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM, args: ['--no-sandbox'] } : { channel: 'chrome' });
for (const platform of platforms) {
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
await browser.close();
