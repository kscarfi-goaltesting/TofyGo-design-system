import { readFileSync } from 'node:fs';
import Color from '/home/user/tofygo-design-system/packages/tokens/node_modules/colorjs.io/dist/color.js';
import { rampFrom } from '/home/user/tofygo-design-system/packages/tokens/build/ramp.ts';
const at = '/home/user/tofygo-design-system/brands/tofygo/tokens/';
const others = Object.fromEntries(['type', 'shape', 'motion'].map((name) => [`brand/${name}.json`, readFileSync(`${at}${name}.json`, 'utf8')]));
const bad: string[] = [];
let count = 0, far = 0;
const t = performance.now();
for (let h = 0; h < 360; h += 15) for (const c of [0, 0.05, 0.12, 0.2, 0.3]) for (const l of [0.1, 0.3, 0.5, 0.6, 0.7, 0.85, 0.97]) {
  const seed = new Color('oklch', [l, c, h]).to('srgb').toGamut({ space: 'srgb' }).toString({ format: 'hex', collapse: false });
  count += 1;
  try { const { moved } = await rampFrom({ brand: seed }, others); if (moved.length) far += 1; } catch (e) { bad.push(`${seed} ${(e as Error).message.slice(0, 160)}`); }
}
console.log(count, 'renk', bad.length, 'düştü', far, 'oynadı', Math.round(performance.now() - t), 'ms'); console.log(bad.slice(0, 12).join('\n'));
