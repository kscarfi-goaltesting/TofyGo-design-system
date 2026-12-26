// Var olan görselleri png8.ts'in yeni kuralıyla yeniden yazar. Bir kez koşar.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { crc32, deflateSync, inflateSync } from 'node:zlib';
import { join } from 'node:path';
const base = '/home/user/tofygo-design-system/kitap/.gitbook/assets';
const chunk = (type, data) => { const out = Buffer.alloc(12 + data.length); out.writeUInt32BE(data.length); out.write(type, 4, 'latin1'); out.set(data, 8); out.writeUInt32BE(crc32(out.subarray(4, 8 + data.length)), 8 + data.length); return out; };
let before = 0, after = 0, n = 0;
for (const f of readdirSync(base, { recursive: true }).filter((f) => f.endsWith('.png'))) {
  const d = readFileSync(join(base, f)); const parts = []; let at = 8;
  while (at < d.length) { const len = d.readUInt32BE(at); parts.push([d.toString('latin1', at + 4, at + 8), d.subarray(at + 8, at + 8 + len)]); at += 12 + len; }
  const get = (t) => parts.find(([k]) => k === t)?.[1]; const head = get('IHDR'); const w = head.readUInt32BE(0), h = head.readUInt32BE(4); const pal = get('PLTE');
  if (!pal || head[9] !== 3) { console.log('atlandı', f); before += d.length; after += d.length; continue; }
  const rows = inflateSync(Buffer.concat(parts.filter(([k]) => k === 'IDAT').map(([, b]) => b))); const s = w + 1; const k = pal.length / 3;
  const used = new Uint32Array(k); for (let y = 0; y < h; y++) { if (rows[y * s]) throw new Error('süzgeç ' + f); for (let x = 1; x <= w; x++) used[rows[y * s + x]]++; }
  const apart = (a, b) => 2 * (pal[3 * a] - pal[3 * b]) ** 2 + 4 * (pal[3 * a + 1] - pal[3 * b + 1]) ** 2 + 3 * (pal[3 * a + 2] - pal[3 * b + 2]) ** 2;
  const out = Buffer.from(rows);
  for (let y = 0; y < h; y++) for (let x = 1; x <= w; x++) { const p = y * s + x, v = rows[p]; if (!v || used[v] > (w * h) / 50) continue; const up = y ? out[p - s] : 0, left = out[p - 1]; out[p] = up && apart(up, v) <= 81 ? up : left && apart(left, v) <= 81 ? left : v; }
  const small = Buffer.concat([d.subarray(0, 8), ...parts.filter(([t]) => t !== 'IDAT' && t !== 'IEND').map(([t, b]) => chunk(t, b)), chunk('IDAT', deflateSync(out, { level: 9, memLevel: 9 })), chunk('IEND', Buffer.alloc(0))]);
  before += d.length; if (small.length < d.length) { writeFileSync(join(base, f), small); after += small.length; n++; } else after += d.length;
}
console.log(n, 'görsel küçüldü', (before / 1e6).toFixed(2), '→', (after / 1e6).toFixed(2), 'MB');
