import assert from 'node:assert/strict';
import { test } from 'node:test';
import postcss from 'postcss';
import dsTokens from '../build/postcss.js';
import { defaultBrand, readBrand } from '../../brand/build/read.ts';
import { hexOf } from '../build/css.ts';
import { loadTokens } from '../build/load.ts';
import { getTokens } from '../dist/native.js';
import { breakpoints, vars } from '../dist/index.js';

test('kırılım derlemede yerine konur, yanlış ad durur', async () => {
  const run = (css: string) => postcss([dsTokens()]).process(css, { from: undefined }).then((r) => r.css);
  assert.equal(await run('@container (min-width: token(breakpoint.lg)) { a { color: red } }'), '@container (min-width: 840px) { a { color: red } }');
  await assert.rejects(run('@container (min-width: token(breakpoint.xxl)) {}'), /breakpoint\.xxl/);
});

test('native: tema, kontrast ve kitle ayrı ayrı seçilir', async () => {
  const { byId } = await loadTokens();
  const color = (id: string, mode: 'light|child' | 'dark-high|adult') => hexOf(byId.get(id)!.values[mode] as Parameters<typeof hexOf>[0]);
  const child = getTokens({ theme: 'light', audience: 'child' });
  const adult = getTokens({ theme: 'dark', contrast: 'high', audience: 'adult' });
  assert.equal(child.fill.primary.default, color('fill.primary.default', 'light|child'));
  assert.equal(adult.fill.primary.default, color('fill.primary.default', 'dark-high|adult'));
  assert.notEqual(child.fill.primary.default, adult.fill.primary.default);
  assert.equal(child.button.height.default, 56);
  assert.equal(adult.button.height.default, 48);
  // Yazının adı bir font dosyasının adıdır: ağırlık ayrı verilmez.
  const { fontFamily, ...body } = child.type.body;
  assert.ok(readBrand(defaultBrand).fonts.faces.some(({ file, weight }) => file === fontFamily && weight === 400), fontFamily);
  assert.deepEqual(body, { fontSize: 18, lineHeight: 27 });
  assert.deepEqual(child.motion.open, { duration: 280, delay: 0, easing: byId.get('ref.easing.flow')!.values['light|child'] });
  assert.equal(getTokens({ theme: 'light' }), child, 'aynı modlar aynı nesneyi verir');
});

test('yazının sığacağı genişlik: CSS’te yazıyla büyür, native’de sayıdır', async () => {
  const { readFileSync } = await import('node:fs');
  const css = readFileSync(new URL('../dist/tokens.css', import.meta.url), 'utf8');
  assert.match(css, /--ds-grid-item-md:15rem/);
  assert.match(css, /--ds-overlay-padding:var|--ds-size-touch:48px/, 'öbür ölçüler piksel kalır');
  assert.equal(getTokens({ theme: 'light' }).grid.item.md, 240);
});

test('web: adlar CSS değişkenini gösterir', () => {
  assert.equal(vars.fill.notYet.default, 'var(--ds-fill-not-yet-default)');
  assert.deepEqual(breakpoints, { sm: 480, md: 600, lg: 840, xl: 1280 });
});

test('native: anlamsal rengi ezmek ona bağlı bileşen renklerini de değiştirir', async () => {
  const { getTokens, overrideColors } = await import('../dist/native.js');
  const before = getTokens({ theme: 'dark' });
  const after = overrideColors(before, { 'text.link': '#ffffff', 'border.control': '#eeeeee' });
  assert.equal(after.text.link, '#ffffff');
  assert.equal(after.button.quiet.text, '#ffffff');
  assert.equal(after.answerOption.border.default, '#eeeeee');
  assert.equal(after.text.soft, before.text.soft);
  assert.notEqual(before.button.quiet.text, '#ffffff');
});

test('native: azaltılmış harekette yalnızca belirme ve durum rengi sürer', async () => {
  const { getTokens, reduceMotion } = await import('../dist/native.js');
  const { motion } = reduceMotion(getTokens());
  assert.deepEqual(Object.entries(motion).filter(([, m]) => (m as { duration: number }).duration > 0).map(([name]) => name).sort(), ['fade', 'reduced', 'state']);
});
