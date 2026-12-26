import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
const { PNG } = createRequire('/home/user/tofygo-design-system/packages/motion/package.json')('pngjs');
const [a, b] = process.argv.slice(2, 4).map((f) => PNG.sync.read(readFileSync(f)));
if (a.width !== b.width || a.height !== b.height) { console.log('boy', a.width, a.height, b.width, b.height); process.exit(); }
let n = 0, most = 0; let box = [1e9, 1e9, 0, 0];
for (let i = 0; i < a.data.length; i += 4) { const d = Math.max(...[0, 1, 2, 3].map((c) => Math.abs(a.data[i + c] - b.data[i + c]))); if (d > 12) { n++; most = Math.max(most, d); const x = (i / 4) % a.width, y = Math.floor(i / 4 / a.width); box = [Math.min(box[0], x), Math.min(box[1], y), Math.max(box[2], x), Math.max(box[3], y)]; } }
console.log('farklı piksel', n, 'en çok', most, 'kutu', box.join(' '), 'boy', a.width, a.height);
