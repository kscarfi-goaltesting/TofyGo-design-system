// node ust.mjs çıktı.png <yükseklik> <başlangıç> girdi.png — bir görüntünün dilimi
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';
const { PNG } = createRequire('/home/user/tofygo-design-system/packages/motion/package.json')('pngjs');
const [out, high, from, file] = process.argv.slice(2);
const src = PNG.sync.read(readFileSync(file));
const h = Math.min(+high, src.height - +from);
const dst = new PNG({ width: src.width, height: h });
PNG.bitblt(src, dst, 0, +from, src.width, h, 0, 0);
writeFileSync(out, PNG.sync.write(dst));
