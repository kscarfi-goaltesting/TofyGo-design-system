// logo.json içindeki ölçüler ikonlu logonun ölçüleriyle aynı mı? `Logo` bileşeni simge ile yazıyı bunlarla dizer.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { brand, drawings, readKit, withoutKit } from '../../art/kit.ts';

const { width, height, gap, icon } = brand.logo;
const near = (written: number, drawn: number, what: string): void => assert.ok(Math.abs(written - drawn) < 0.01, `${what}: logo.json ${written}, çizim ${drawn}`);

/** Kutunun eni ve boyu, içindeki simgenin kenarı. */
function boxOf(svg: string): { width: number; height: number; icon: number } {
  const [, , w, h] = /viewBox="([^"]+)"/.exec(svg)![1]!.split(' ').map(Number);
  return { width: w!, height: h!, icon: Number(/<rect [^>]*?width="([\d.]+)"/.exec(svg)![1]) };
}
function check(read: (name: string) => string): void {
  const across = boxOf(read('horizontal'));
  near(icon.horizontal, across.icon, 'yatay simge');
  near(icon.horizontal + gap + width, across.width, 'yatay en');
  near(height, across.height, 'yatay boy');
  const down = boxOf(read('stacked'));
  near(icon.stacked, down.icon, 'dikey simge');
  near(width, down.width, 'dikey en');
  near(icon.stacked + gap + height, down.height, 'dikey boy');
}

test('ölçüler ikonlu logoyla aynı', () => check((name) => readFileSync(brand.path('logo/lockup', `${name}.svg`), 'utf8')));

test('ölçüler kitteki kilitli logoyla aynı', { skip: withoutKit }, () => check((name) => readKit(drawings.find(({ path }) => path === `logo/lockup/${name}`)!.source).toString('utf8')));
