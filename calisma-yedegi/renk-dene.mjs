import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createRequire } from 'node:module';
const { PNG } = createRequire('/home/user/tofygo-design-system/packages/motion/package.json')('pngjs');
const src = readFileSync('/home/user/tofygo-design-system/apps/kitap/src/png8.ts', 'utf8');
const { writeFileSync } = await import('node:fs');
const make = async (small, big) => { const f = `/tmp/claude-0/s/845220281294/scratchpad/png8-${small}-${big}.ts`; writeFileSync(f, src.replace('counts.length > 10_000 ? 255 : 128', `counts.length > 10_000 ? ${big} : ${small}`)); return (await import(f)).png8; };
const root = '/home/user/tofygo-design-system/kitap/.gitbook/assets';
const files = [];
const walk = (d) => { for (const e of readdirSync(d, { withFileTypes: true })) { const p = join(d, e.name); if (e.isDirectory()) walk(p); else if (p.endsWith('.png')) files.push(p); } };
walk(root);
const sample = files.filter((_, i) => i % 24 === 0);
for (const [small, big] of [[128, 255], [96, 255], [64, 255], [48, 255]]) {
  const png8 = await make(small, big); let total = 0, worst = 0, sum = 0;
  for (const f of sample) { const p = PNG.sync.read(readFileSync(f)); const { file, error } = png8(new Uint32Array(new Uint8Array(p.data).buffer), p.width, p.height, true); total += file.length; worst = Math.max(worst, error); sum += error; }
  console.log(small, big, total, 'en çok', worst.toFixed(2), 'ortalama', (sum / sample.length).toFixed(3));
}
