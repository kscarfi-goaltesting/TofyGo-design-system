import { readFileSync, readdirSync, statSync } from 'node:fs';
import { deflateSync, inflateSync } from 'node:zlib';
import { join } from 'node:path';
const base = '/home/user/tofygo-design-system/kitap/.gitbook/assets';
const files = readdirSync(base, { recursive: true }).filter((f) => f.endsWith('.png'));
const read = (f) => {
  const d = readFileSync(join(base, f)); let at = 8, w, h, pal, idat = [];
  while (at < d.length) { const n = d.readUInt32BE(at), t = d.toString('latin1', at + 4, at + 8), b = d.subarray(at + 8, at + 8 + n); if (t === 'IHDR') { w = b.readUInt32BE(0); h = b.readUInt32BE(4); } if (t === 'PLTE') pal = b; if (t === 'IDAT') idat.push(b); at += 12 + n; }
  return { w, h, pal, rows: inflateSync(Buffer.concat(idat)), size: d.length };
};
const apart = (p, a, b) => 2 * (p[3 * a] - p[3 * b]) ** 2 + 4 * (p[3 * a + 1] - p[3 * b + 1]) ** 2 + 3 * (p[3 * a + 2] - p[3 * b + 2]) ** 2;
const min = Number(process.argv[2] ?? 128), tols = (process.argv[3] ?? '2,3,4,6').split(',').map(Number);
const sum = { eski: 0, n: 0 }; const out = Object.fromEntries(tols.map((t) => [t, { size: 0, err: 0 }]));
for (const f of files) {
  const i = read(f); const n = i.pal.length / 3; if (n < min) continue;
  sum.n++; sum.eski += i.size;
  const freq = new Uint32Array(n); for (let y = 0; y < i.h; y++) for (let x = 0; x < i.w; x++) freq[i.rows[y * (i.w + 1) + 1 + x]]++; const keep = freq.map((c) => (process.env.TAM && c > (i.w * i.h) / Number(process.env.TAM) ? 1 : 0));
  const table = new Float64Array(n * n); for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) table[a * n + b] = apart(i.pal, a, b);
  for (const t of tols) {
    const rows = Buffer.from(i.rows); const s = i.w + 1; const most = 9 * t * t; let err = 0;
    for (let y = 0; y < i.h; y++) for (let x = 0; x < i.w; x++) {
      const p = y * s + 1 + x, v = i.rows[p]; if (v === 0 || keep[v]) continue;
      const left = x ? rows[p - 1] : 0, up = y ? rows[p - s] : 0;
      let use = v; if (up && table[v * n + up] <= most) use = up; else if (left && table[v * n + left] <= most) use = left;
      rows[p] = use; err += Math.sqrt(table[v * n + use] / 9);
    }
    out[t].size += deflateSync(rows, { level: 9, memLevel: 9 }).length + i.pal.length + 60; out[t].err = Math.max(out[t].err, err / (i.w * i.h));
  }
}
console.log('görsel', sum.n, 'şimdi', (sum.eski / 1e6).toFixed(2), 'MB'); for (const t of tols) console.log('pay', t, (out[t].size / 1e6).toFixed(2), 'MB', 'en çok ortalama sapma', out[t].err.toFixed(2));
