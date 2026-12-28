import assert from 'node:assert/strict';
import { test } from 'node:test';
import { brandedWith, neutralWith } from '../src/branded.ts';

const acme = { prefix: 'ac', scope: '@acme-ui' };
const pairs: [neutral: string, branded: string][] = [
  [`import { Button } from '@ds/react';`, `import { Button } from '@acme-ui/react';`],
  ['color: var(--ds-text-default);', 'color: var(--ac-text-default);'],
  ['.ds-button:where([data-size]) { --_gap: 0 }', '.ac-button:where([data-size]) { --_gap: 0 }'],
  [`:where([class^='ds-'], [class*=' ds-'])`, `:where([class^='ac-'], [class*=' ac-'])`],
  [':where([class^=ds-],[class*=\\ ds-])', ':where([class^=ac-],[class*=\\ ac-])'],
  ['`ds-${name}`', '`ac-${name}`'],
  [`'ds/no-raw-value': 'error'`, `'acme-ui/no-raw-value': 'error'`],
  [`extends: ds/recommended`, `extends: acme-ui/recommended`],
  [`<meta name="ds-build">`, `<meta name="ac-build">`],
];

test('paket adı, sınıf, değişken ve lint kuralı markanın adını alır; tersi de aynı metne döner', () => {
  for (const [neutral, branded] of pairs) {
    assert.equal(brandedWith(acme)(neutral), branded);
    assert.equal(neutralWith(acme)(branded), neutral);
  }
});

test('içinde "ds" geçen başka sözlere dokunmaz', () => {
  for (const text of ['lds-ring', 'words/bus', 'cards/seconds', './ads/no-raw', 'https://a.b/ds/no-raw', 'pads-are']) assert.equal(brandedWith(acme)(text), text);
});

test('lint paketinin ad alanı yayımlanınca kapsamın adına döner', async () => {
  const { readFileSync } = await import('node:fs');
  const code = brandedWith(acme)(readFileSync(new URL('../../lint/src/space.js', import.meta.url), 'utf8'));
  const { space, named } = (await import(`data:text/javascript,${encodeURIComponent(code)}`)) as { space: string; named: (rules: object) => object };
  assert.equal(space, 'acme-ui');
  assert.deepEqual(named({ 'known-token': 'error' }), { 'acme-ui/known-token': 'error' });
});
