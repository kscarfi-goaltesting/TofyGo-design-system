import { createRequire } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';
const { PNG } = createRequire('/home/user/tofygo-design-system/packages/motion/package.json')('pngjs');
const [out, x, y, w, h, k, ...files] = process.argv.slice(2);
const W = +w * +k, H = +h * +k; const dst = new PNG({ width: (W + 12) * files.length, height: H });
dst.data.fill(136);
files.forEach((f, i) => { const s = PNG.sync.read(readFileSync(f)); for (let yy = 0; yy < H; yy++) for (let xx = 0; xx < W; xx++) { const a = ((+y + Math.floor(yy / +k)) * s.width + +x + Math.floor(xx / +k)) * 4; const b = (yy * dst.width + i * (W + 12) + xx) * 4; const t = s.data[a + 3] === 0; for (let c = 0; c < 3; c++) dst.data[b + c] = t ? [247, 245, 255][c] : s.data[a + c]; dst.data[b + 3] = 255; } });
writeFileSync(out, PNG.sync.write(dst));
