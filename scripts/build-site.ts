// Yayınlanan sitenin tamamını tek klasöre derler: kitap kökte, web Storybook /storybook/, React Native önizlemesi /native/.
//   node scripts/build-site.ts [--out dist-site]
import { execFile } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { promisify, parseArgs } from 'node:util';
import { root, site } from './lib/site.ts';

const { values } = parseArgs({ options: { out: { type: 'string', default: 'dist-site' } } });
const out = resolve(root, values.out);
const exec = promisify(execFile);
const run = async (what: string, cwd: string, command: string, ...args: string[]) => {
  const started = performance.now();
  try {
    await exec(command, args, { cwd: join(root, cwd), maxBuffer: 1 << 28, env: { ...process.env, STORYBOOK_DISABLE_TELEMETRY: '1' } });
  } catch (error) {
    const { stdout, stderr } = error as { stdout: string; stderr: string };
    throw new Error(`${what} derlenemedi.\n${`${stdout}\n${stderr}`.split('\n').filter((line) => line.trim() && !/node_modules/.test(line)).slice(-40).join('\n')}`);
  }
  console.log(`✓ ${what} (${((performance.now() - started) / 1000).toFixed(0)} sn)`);
};

rmSync(out, { recursive: true, force: true });
// Kitap kendi klasörünü boşaltarak başlar, bu yüzden önce o derlenir.
await run('Kitap', '.', 'node', 'apps/kitap/src/build.ts', '--cikis', out);
mkdirSync(out, { recursive: true });
await Promise.all([
  run('Web Storybook', 'apps/docs', 'pnpm', 'exec', 'storybook', 'build', '-o', join(out, 'storybook'), '--quiet'),
  run('React Native önizlemesi', 'apps/docs-native', 'pnpm', 'exec', 'storybook', 'build', '-o', join(out, 'native'), '--quiet'),
]);
for (const file of ['AGENTS.md', 'DESIGN.md', 'llms.txt', 'llms-full.txt']) cpSync(join(root, file), join(out, file));
writeFileSync(join(out, '.nojekyll'), '');

/** Site bir alt klasörde yayınlanır (`/TofyGo-design-system/`). Kökten başlayan bir adres orada kırılır. */
const missing = ['index.html', '404.html', 'storybook/index.html', 'storybook/iframe.html', 'storybook/index.json', 'native/iframe.html', 'native/index.json'].filter((file) => !existsSync(join(out, file)));
const files = readdirSync(out, { recursive: true, withFileTypes: true }).filter((entry) => entry.isFile());
const rooted = ['index.html', 'storybook/index.html', 'storybook/iframe.html', 'native/iframe.html'].filter((file) => existsSync(join(out, file)) && /(?:src|href)="\/(?!\/)/.test(readFileSync(join(out, file), 'utf8')));
const bytes = files.reduce((sum, entry) => sum + statSync(join(entry.parentPath, entry.name)).size, 0);
if (missing.length) throw new Error(`Sitede eksik: ${missing.join(', ')}`);
if (rooted.length) throw new Error(`Kökten başlayan adres var: ${rooted.join(', ')}`);
// GitHub Pages sınırı 1 GB.
if (bytes > 900 * 1024 * 1024) throw new Error(`Site ${(bytes / 1024 / 1024).toFixed(0)} MB. Sınır 1 GB.`);
console.log(`${files.length} dosya, ${(bytes / 1024 / 1024).toFixed(0)} MB → ${out}\n${site}/`);
