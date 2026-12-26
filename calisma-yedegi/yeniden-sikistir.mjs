// Çekilmiş görselleri yeni palet kuralıyla yeniden yazar; yeniden çekmek gerekmez.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createRequire } from 'node:module';
import { png8 } from '/home/user/tofygo-design-system/apps/kitap/src/png8.ts';
const { PNG } = createRequire('/home/user/tofygo-design-system/packages/motion/package.json')('pngjs');
const root = '/home/user/tofygo-design-system/kitap/.gitbook/assets';
let before = 0, after = 0, worst = 0, kept = 0, name = '';
const walk = (d) => { for (const e of readdirSync(d, { withFileTypes: true })) { const p = join(d, e.name); if (e.isDirectory()) walk(p); else if (p.endsWith('.png')) one(p); } };
function one(f) {
  const old = readFileSync(f); const p = PNG.sync.read(old);
  const clear = p.data[3] === 0;
  const { file, error } = png8(new Uint32Array(new Uint8Array(p.data).buffer), p.width, p.height, clear);
  before += old.length;
  if (file.length < old.length) { writeFileSync(f, file); after += file.length; if (error > worst) [worst, name] = [error, f.slice(root.length)]; } else { after += old.length; kept++; }
}
walk(root);
console.log({ before, after, worst, name, kept });
