import { expect, test } from 'vitest';
import '@tofygo/tokens/tokens.css';

/** Bileşenlerin ve belgedeki hareket tariflerinin stil dosyaları, olduğu gibi. */
const files = import.meta.glob<string>(['../src/**/*.css', '../../../apps/docs/src/recipes/*/*.css'], { query: '?raw', import: 'default', eager: true });

/** `var(--tg-…)` token'ın değeriyle çözülür. Bileşenin kendi değişkeni bilinmez, o satır atlanır. */
function resolve(value: string, root: CSSStyleDeclaration): string | undefined {
  let text = value;
  for (let turn = 0; turn < 8 && text.includes('var('); turn++) {
    let unknown = false;
    text = text.replace(/var\((--[\w-]+)(?:,\s*((?:[^()]|\([^()]*\))*))?\)/g, (_, name: string, fallback?: string) => {
      const known = root.getPropertyValue(name).trim();
      if (!known && fallback === undefined) unknown = true;
      return known || fallback || '';
    });
    if (unknown) return undefined;
  }
  return text.includes('var(') ? undefined : text;
}

// Birimsiz token bir açıya çarpılmadan yazılırsa tarayıcı satırı sessizce atar: damga dik basar, kimse uyarmaz.
test.skipIf(!navigator.userAgent.includes('Chrome'))('her stil satırı, token değeri yerine konunca geçerlidir', () => {
  const root = getComputedStyle(document.documentElement);
  expect(root.getPropertyValue('--tg-tilt-stamp').trim()).not.toBe('');
  const invalid: string[] = [];
  let checked = 0;
  for (const [path, source] of Object.entries(files)) {
    const css = source.replace(/\/\*[\s\S]*?\*\//g, '');
    for (const [, property, value] of css.matchAll(/(?<=[{;]\s*)([a-z-]+)\s*:\s*([^;{}]+);/g)) {
      if (property!.startsWith('-') || value!.includes('tg(')) continue;
      const real = resolve(value!.trim(), root);
      if (real === undefined) continue;
      checked++;
      if (!CSS.supports(property!, real)) invalid.push(`${path.split('/').at(-1)}: ${property}: ${value!.trim()} → ${real}`);
    }
  }
  expect(invalid).toEqual([]);
  expect(checked).toBeGreaterThan(3000);
});
