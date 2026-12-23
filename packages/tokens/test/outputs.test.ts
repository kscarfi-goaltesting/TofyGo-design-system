import assert from 'node:assert/strict';
import { test } from 'node:test';
import postcss from 'postcss';
import tofygoTokens from '../build/postcss.js';
// @ts-ignore üretilen dosya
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

test('web: adlar CSS değişkenini gösterir', () => {
  assert.equal(vars.fill.notYet.default, 'var(--tg-fill-not-yet-default)');
  assert.deepEqual(breakpoints, { sm: 480, md: 600, lg: 840, xl: 1280 });
});
