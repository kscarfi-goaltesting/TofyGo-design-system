import { createRequire } from 'node:module';
import { readFileSync, existsSync } from 'node:fs';
const require = createRequire('/home/user/tofygo-design-system/package.json');
let PNG; try { ({ PNG } = require('pngjs')); } catch { ({ PNG } = createRequire('/home/user/tofygo-design-system/scripts/visual.ts')('pngjs')); }
for (const brand of ['tofygo', 'pirpir']) {
  const c = JSON.parse(readFileSync(`brands/${brand}/character/character.json`, 'utf8'));
  for (const [name, m] of Object.entries(c.motions)) {
    const p = [`brands/${brand}/character/still/${name}.png`, `brands/${brand}/character/still/${m.file}.png`].find(existsSync);
    const png = PNG.sync.read(readFileSync(p));
    let [l, t, r, b] = [png.width, png.height, 0, 0];
    for (let y = 0; y < png.height; y++) for (let x = 0; x < png.width; x++) if (png.data[(y * png.width + x) * 4 + 3] > 127) { l = Math.min(l, x); r = Math.max(r, x + 1); t = Math.min(t, y); b = Math.max(b, y + 1); }
    const f = (v) => v.toFixed(3);
    console.log(brand, name.padEnd(11), `${png.width}x${png.height}`, 'top', f(t / png.height), 'end', f(1 - r / png.width), 'bottom', f(1 - b / png.height), 'start', f(l / png.width));
  }
}
