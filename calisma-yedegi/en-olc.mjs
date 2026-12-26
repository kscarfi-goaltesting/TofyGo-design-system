// İki PNG'de her yazı satırının en sağdaki koyu pikselini yazar.
import { createRequire } from 'node:module'; import { readFileSync } from 'node:fs';
const require = createRequire('/home/user/tofygo-design-system/package.json'); const { PNG } = require('pngjs');
for (const file of process.argv.slice(2)) {
  const { width, height, data } = PNG.sync.read(readFileSync(file)); const rows = [];
  for (let y = 0; y < height; y++) { let right = -1, left = width; for (let x = 0; x < width; x++) { const i = (y * width + x) * 4; if (data[i] + data[i + 1] + data[i + 2] < 420) { right = x; left = Math.min(left, x); } } rows.push([left, right]); }
  const lines = []; let from = -1; for (let y = 0; y <= height; y++) { const on = y < height && rows[y][1] >= 0; if (on && from < 0) from = y; if (!on && from >= 0) { const part = rows.slice(from, y); lines.push(`${from}-${y}: ${Math.min(...part.map((r) => r[0]))}…${Math.max(...part.map((r) => r[1]))}`); from = -1; } }
  console.log(file.split('/').pop(), width, height, lines.slice(0, 12).join(' | '));
}
