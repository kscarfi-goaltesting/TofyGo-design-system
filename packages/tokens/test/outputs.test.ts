import assert from 'node:assert/strict';
import { test } from 'node:test';
import postcss from 'postcss';
import tofygoTokens from '../build/postcss.js';
import { getTokens } from '../dist/native.js';
import { breakpoints, vars } from '../dist/index.js';

test('kırılım derlemede yerine konur, yanlış ad durur', async () => {
  const run = (css: string) => postcss([tofygoTokens()]).process(css, { from: undefined }).then((r) => r.css);
  assert.equal(await run('@container (min-width: tg(breakpoint.lg)) { a { color: red } }'), '@container (min-width: 840px) { a { color: red } }');
  await assert.rejects(run('@container (min-width: tg(breakpoint.xxl)) {}'), /breakpoint\.xxl/);
});

test('native: tema, kontrast ve kitle ayrı ayrı seçilir', () => {
  const child = getTokens({ theme: 'light', audience: 'child' });
  const adult = getTokens({ theme: 'dark', contrast: 'high', audience: 'adult' });
  assert.equal(child.fill.primary.default, '#8350da');
  assert.equal(adult.fill.primary.default, '#d7cbf7');
  assert.equal(child.button.height.default, 56);
  assert.equal(adult.button.height.default, 48);
  assert.deepEqual(child.type.body, { fontFamily: 'AtkinsonNext-Regular', fontSize: 18, lineHeight: 27 });
  assert.deepEqual(child.motion.open, { duration: 280, delay: 0, easing: [0.45, 0, 0.2, 1] });
  assert.equal(getTokens({ theme: 'light' }), child, 'aynı modlar aynı nesneyi verir');
});

test('yazının sığacağı genişlik: CSS’te yazıyla büyür, native’de sayıdır', async () => {
  const { readFileSync } = await import('node:fs');
  const css = readFileSync(new URL('../dist/tokens.css', import.meta.url), 'utf8');
  assert.match(css, /--tg-grid-item-md:15rem/);
  assert.match(css, /--tg-overlay-padding:var|--tg-size-touch:48px/, 'öbür ölçüler piksel kalır');
  assert.equal(getTokens({ theme: 'light' }).grid.item.md, 240);
});

test('web: adlar CSS değişkenini gösterir', () => {
  assert.equal(vars.fill.notYet.default, 'var(--tg-fill-not-yet-default)');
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
