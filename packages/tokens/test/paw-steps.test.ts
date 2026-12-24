// CSS karesinin yüzdesi değişken okuyamaz, elle yazılır. Patinin süresi token'da değişince bu test,
// hangi dosyada hangi yüzdenin yazılacağını söyler.
import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const read = (path: string) => readFileSync(new URL(`../../../${path}`, import.meta.url), 'utf8');
const { motion, delay } = JSON.parse(read('packages/tokens/tokens/semantic/motion.json')) as { motion: Record<string, { $value: { duration: string } }>; delay: Record<string, { $value: string }> };
const ms = (reference: string) => Number(/^\{ref\.duration\.(\d+)\}$/.exec(reference)![1]);
const [lift, press, settle, loading] = ['paw-lift', 'paw-press', 'paw-settle', 'loading'].map((name) => ms(motion[name]!.$value.duration)) as [number, number, number, number];
/** Parmağın kalktığı, bastığı ve oturduğu an. */
const [lifted, pressed, settled] = [lift, lift + press, lift + press + settle];
const share = (part: number, whole: number) => (part / whole) * 100;

/** Bir karenin CSS'teki yüzdeleri, yazıldığı sırayla. */
function stepsOf(css: string, name: string): number[] {
  const start = css.indexOf(`@keyframes ${name} {`);
  assert.notEqual(start, -1, `${name} karesi bulunamadı`);
  const body = css.slice(start, css.indexOf('\n}', start));
  return [...body.matchAll(/^\s*([\d.]+)%/gm)].map(([, value]) => Number(value));
}
function same(found: number[], wanted: number[], where: string): void {
  const text = wanted.map((value) => `${Math.round(value * 100) / 100}%`).join(', ');
  assert.ok(found.length === wanted.length && found.every((value, index) => Math.abs(value - wanted[index]!) < 0.06), `${where}: ${text} olmalı, ${found.map((value) => `${value}%`).join(', ')} yazılı`);
}

test('PawProgress parmağının kareleri süre tokenlarından gelir', () => {
  const css = read('packages/react/src/PawProgress/PawProgress.css');
  const steps = [0, share(lifted, settled), share(pressed, settled), 100];
  same(stepsOf(css, 'tg-paw-progress-press'), steps, 'PawProgress.css, press');
  same(stepsOf(css, 'tg-paw-progress-fill'), steps, 'PawProgress.css, fill');
  const native = read('packages/react-native/src/PawProgress/PawProgress.tsx');
  for (const name of ['press', 'fill']) {
    const start = native.indexOf(`const ${name} = `) === -1 ? native.indexOf(`const ${name}: `) : native.indexOf(`const ${name} = `);
    same([...native.slice(start, native.indexOf('\n', native.indexOf("'100%'", start))).matchAll(/'([\d.]+)%'/g)].map(([, value]) => Number(value)), steps, `PawProgress.tsx, ${name}`);
  }
});

test('Spinner parmaklarının kareleri süre tokenlarından gelir', () => {
  const css = read('packages/react/src/Spinner/Spinner.css');
  const native = read('packages/react-native/src/Spinner/Spinner.tsx');
  const turn = share(ms(delay['loading-toe']!.$value), loading);
  const [up, down, rest] = [share(lifted, loading), share(pressed, loading), share(settled, loading)];
  same(stepsOf(css, 'tg-spinner-press'), [0, up, down, rest, 100], 'Spinner.css, press');
  same([...native.slice(native.indexOf('const press ='), native.indexOf('/** Parmak kendi')).matchAll(/'([\d.]+)%'/g)].map(([, value]) => Number(value)), [0, up, down, rest, 100], 'Spinner.tsx, press');
  // Dördü dolunca (sıra × 4) birlikte silinir.
  for (const [toe, skill] of ['reading', 'listening', 'speaking', 'writing'].entries()) same(stepsOf(css, `tg-spinner-${skill}`), [0, up + toe * turn, down + toe * turn, turn * 4, 95, 100], `Spinner.css, ${skill}`);
  const [, first, step] = /\$\{([\d.]+) \+ toe \* ([\d.]+)\}%`\]: \{ opacity: empty/.exec(native) ?? [];
  const [, full] = /\$\{([\d.]+) \+ toe \* [\d.]+\}%`\]: \{ opacity: 1/.exec(native) ?? [];
  same([Number(first), Number(full), Number(step)], [up, down, turn], 'Spinner.tsx, parmağın sırası');
});
