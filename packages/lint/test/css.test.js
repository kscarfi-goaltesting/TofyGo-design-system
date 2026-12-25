import assert from 'node:assert/strict';
import test from 'node:test';
import stylelint from 'stylelint';
import { recommended, system } from '../src/stylelint.js';

const lint = async (/** @type {string} */ code, config = recommended) => {
  const { results } = await stylelint.lint({ code, config });
  return results[0].warnings.map((warning) => warning.rule.replace('ds/', ''));
};

/** @type {Record<string, { fails: string[], passes: string[] }>} */
const cases = {
  'no-raw-value': {
    fails: ['color: #fff', 'color: rebeccapurple', 'color: hsl(0 0% 0%)', 'border-color: oklch(50% 0.1 300)', 'padding: 12px', 'transition: opacity 200ms', 'animation-timing-function: ease-in', 'font-family: Arial', 'z-index: 40', 'padding: 12px; /* token-dışı: */'],
    passes: ['color: var(--ds-text-default)', 'color: currentcolor', 'inline-size: 100%', 'border: 0', 'inset: 1px', 'forced-color-adjust: none; color: CanvasText', '/* token-dışı: harfin eni */ min-inline-size: 5ch'],
  },
  'known-token': { fails: ['gap: var(--ds-space-medium)', 'color: var(--ds-ref-purple-500)'], passes: ['gap: var(--ds-space-md)', 'gap: var(--app-gap)'] },
  'no-forbidden-style': {
    fails: ['box-shadow: 0 1px 2px black', 'text-shadow: 0 1px black', 'background: radial-gradient(red, blue)', 'backdrop-filter: blur(4px)', 'filter: blur(4px)', '-webkit-text-stroke: 1px black'],
    passes: ['box-shadow: none', 'background-color: var(--ds-surface-raised)'],
  },
  'motion-properties': {
    fails: ['transition: height var(--ds-motion-open)', 'transition: var(--ds-motion-open)', 'transition-property: background-color', 'transition: opacity var(--ds-motion-press-out)'],
    passes: ['transition: transform var(--ds-motion-press-out), opacity var(--ds-motion-fade)', 'transition: none', 'transition: display var(--ds-motion-close) allow-discrete'],
  },
};
for (const [rule, { fails, passes }] of Object.entries(cases))
  test(rule, async () => {
    for (const code of fails) assert.ok((await lint(`.a { ${code} }`)).includes(rule), `yakalanmadı: ${code}`);
    for (const code of passes) assert.deepEqual((await lint(`.a { ${code} }`)).filter((name) => name === rule), [], code);
  });

test('anahtar kareler, kap kırılımı ve @font-face', async () => {
  assert.deepEqual(await lint('@keyframes a { to { width: 100%; } }'), ['motion-properties']);
  assert.deepEqual(await lint('@keyframes a { to { opacity: 0; transform: none; } }'), []);
  assert.deepEqual(await lint('@container (min-width: 600px) { .a { gap: 0; } }'), ['no-raw-value']);
  assert.deepEqual(await lint('@container (min-width: token(breakpoint.md)) { .a { gap: 0; } }'), []);
  assert.deepEqual(await lint('@container (min-width: token(breakpoint.medium)) { .a { gap: 0; } }'), ['known-token']);
  assert.deepEqual(await lint("@font-face { font-family: 'Ink'; src: url('ink.woff2'); }"), []);
});

test('nedeni yazılmış gölge yalnızca bu depoda geçer', async () => {
  const code = '.a {\n  /* token-dışı: yanlış örnek */\n  box-shadow: 0 1px 2px black;\n}';
  assert.deepEqual(await lint(code), ['no-forbidden-style']);
  assert.deepEqual(await lint(code, system), []);
});
