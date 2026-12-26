import { rampFrom } from '/home/user/tofygo-design-system/packages/tokens/build/ramp.ts';
import { apart } from '/home/user/tofygo-design-system/packages/tokens/build/surfaces.ts';
import { readFileSync } from 'node:fs';
const others = Object.fromEntries(['type', 'shape', 'motion'].map((f) => [`brand/${f}.json`, readFileSync(`/home/user/tofygo-design-system/brands/tofygo/tokens/${f}.json`, 'utf8')]));
const seeds = process.argv.slice(2);
let bad = 0;
for (const brand of seeds) {
  const t = performance.now();
  try {
    const { colors, moved } = await rampFrom({ brand }, others);
    console.log(brand, Math.round(performance.now() - t) + 'ms', moved.map((m) => `${m.name} ${m.from}→${m.to}`).join(' '), ['green.100', 'accent.100', 'red.100', 'play.100', 'record.100', 'page.100', 'soft.200', 'ink.600', 'green.900', 'accent.900', 'red.900'].map((n) => `${n}=${colors.get(n)}`).join(' '));
  } catch (error) { bad += 1; console.log(brand, 'HATA', (error as Error).message.slice(0, 220)); }
}
console.log('düşen', bad, '/', seeds.length);
