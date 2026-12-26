// Temiz kopyada çekilen kitap görsellerini alır: yalnız eksik olanları ve gözle görülür biçimde değişenleri.
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync } from 'node:fs';
import { dirname } from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire('/home/user/tofygo-design-system/package.json');
const { PNG } = require('pngjs');
const from = '/tmp/claude-0/s/845220281294/scratchpad/temiz/kitap/.gitbook/assets/';
const to = '/home/user/tofygo-design-system/kitap/.gitbook/assets/';
const book = '/home/user/tofygo-design-system/kitap/';
const list = (d) => readdirSync(d, { recursive: true, withFileTypes: true }).filter((e) => e.isFile() && e.name.endsWith('.png')).map((e) => `${e.parentPath}/${e.name}`.replaceAll('//', '/').slice(d.length));
const text = readdirSync(book, { recursive: true }).filter((p) => String(p).endsWith('.md')).map((p) => readFileSync(book + p, 'utf8')).join('\n');
let missing = 0, changed = 0, same = 0, unused = 0; const big = [];
for (const p of list(from)) {
  const light = p.replace(/-koyu\.png$/, '.png');
  if (!text.includes(`assets/${p}`) && !text.includes(`assets/${light}`) && !text.includes(`assets/${light.replace('.png', '-koyu.png')}`)) { unused++; if (existsSync(to + p) && process.argv.includes('--yaz')) rmSync(to + p); continue; }
  const next = readFileSync(from + p);
  if (!existsSync(to + p)) { missing++; if (process.argv.includes('--yaz')) { mkdirSync(dirname(to + p), { recursive: true }); copyFileSync(from + p, to + p); } continue; }
  const old = readFileSync(to + p);
  if (old.equals(next)) { same++; continue; }
  const [a, b] = [PNG.sync.read(old), PNG.sync.read(next)];
  let diff = Infinity;
  if (a.width === b.width && a.height === b.height) { diff = 0; for (let i = 0; i < a.data.length; i += 4) if (Math.max(Math.abs(a.data[i] - b.data[i]), Math.abs(a.data[i + 1] - b.data[i + 1]), Math.abs(a.data[i + 2] - b.data[i + 2]), Math.abs(a.data[i + 3] - b.data[i + 3])) > 12) diff++; }
  if (diff === Infinity || diff > Math.max(20, (a.width * a.height) / 5000)) { changed++; big.push([p, diff]); if (process.argv.includes('--yaz')) copyFileSync(from + p, to + p); } else same++;
}
// ana ağaçta olup hiç anılmayanlar
for (const p of list(to)) { const light = p.replace(/-koyu\.png$/, '.png'); if (text.includes(`assets/${light}`) || text.includes(`assets/${light.replace('.png', '-koyu.png')}`)) continue; unused++; if (process.argv.includes('--yaz')) rmSync(to + p); }
let total = 0; for (const p of list(to)) total += statSync(to + p).size;
console.log({ missing, changed, same, unused, toplamMB: (total / 1e6).toFixed(2) });
const names = {}; for (const [p] of big) { const k = p.split('/').slice(0, 2).join('/').replace(/--.*/, ''); names[k] = (names[k] ?? 0) + 1; }
console.log(Object.entries(names).sort((a, b) => b[1] - a[1]).map(([k, n]) => `${k}:${n}`).join('  '));
