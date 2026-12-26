import { readdirSync, readFileSync, statSync } from 'node:fs';
import { deflateSync, inflateSync, constants } from 'node:zlib';
import { join } from 'node:path';
const root = '/home/user/tofygo-design-system/kitap/.gitbook/assets';
const files = [];
const walk = (d) => { for (const e of readdirSync(d, { withFileTypes: true })) { const p = join(d, e.name); if (e.isDirectory()) walk(p); else if (p.endsWith('.png')) files.push(p); } };
walk(root);
const byDir = {};
for (const f of files) { const k = f.slice(root.length + 1).split('/').slice(0, 1)[0]; const s = statSync(f).size; byDir[k] ??= [0, 0]; byDir[k][0] += s; byDir[k][1]++; }
console.log(files.length, byDir);
const sizes = files.map((f) => statSync(f).size).sort((a, b) => b - a);
console.log('toplam', sizes.reduce((a, b) => a + b), 'en büyük 50', sizes.slice(0, 50).reduce((a, b) => a + b), 'ortanca', sizes[sizes.length >> 1]);
const sample = files.filter((_, i) => i % 12 === 0);
const chunks = (b) => { const out = []; let at = 8; while (at < b.length) { const n = b.readUInt32BE(at); out.push([b.toString('latin1', at + 4, at + 8), b.subarray(at + 8, at + 8 + n)]); at += 12 + n; } return out; };
const tot = {};
const add = (k, n) => (tot[k] = (tot[k] ?? 0) + n);
for (const f of sample) {
  const b = readFileSync(f);
  const cs = chunks(b);
  const idat = Buffer.concat(cs.filter(([t]) => t === 'IDAT').map(([, d]) => d));
  const raw = inflateSync(idat);
  add('şimdi', idat.length);
  const w = cs.find(([t]) => t === 'IHDR')[1].readUInt32BE(0);
  const best = [];
  for (const memLevel of [8, 9]) for (const strategy of ['Z_DEFAULT_STRATEGY', 'Z_FILTERED']) {
    const n = deflateSync(raw, { level: 9, memLevel, strategy: constants[strategy] }).length;
    add(`${memLevel} ${strategy}`, n); best.push(n);
  }
  // Up süzgeci
  const row = w + 1, h = raw.length / row; const up = Buffer.alloc(raw.length);
  for (let y = 0; y < h; y++) { up[y * row] = 2; for (let x = 1; x < row; x++) up[y * row + x] = (raw[y * row + x] - (y ? raw[(y - 1) * row + x] : 0)) & 255; }
  const u = deflateSync(up, { level: 9, memLevel: 9 }).length; add('up 9', u); best.push(u);
  add('en iyisi', Math.min(...best));
}
console.log(tot);
