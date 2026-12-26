import { createRequire } from 'node:module'; import { readFileSync, writeFileSync } from 'node:fs';
const { PNG } = createRequire('/home/user/tofygo-design-system/packages/motion/package.json')('pngjs');
const [a, b] = process.argv.slice(2, 4).map((f) => PNG.sync.read(readFileSync(f)));
let [x0, y0, x1, y1, n] = [1e9, 1e9, 0, 0, 0];
for (let y = 0; y < a.height; y++) for (let x = 0; x < a.width; x++) { const i = (y * a.width + x) * 4; if (Math.abs(a.data[i] - b.data[i]) + Math.abs(a.data[i + 1] - b.data[i + 1]) + Math.abs(a.data[i + 2] - b.data[i + 2]) > 24) { n++; x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); } }
console.log(a.width, a.height, 'kutu', x0, y0, x1, y1, 'piksel', n);
