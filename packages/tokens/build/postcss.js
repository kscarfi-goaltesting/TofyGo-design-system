// CSS değişkeninin çalışmadığı iki yer vardır; token oralara derlemede konur:
//   @container (min-width: tg(breakpoint.lg)) { … }        koşulda değişken okunmaz
//   50% { animation-timing-function: tg(ease.press); }     Chromium karenin içindeki eğride değişken okumaz
import { readFileSync } from 'node:fs';

const meta = () => JSON.parse(readFileSync(new URL('../dist/meta.json', import.meta.url), 'utf8'));
const written = { dimension: (value) => value.replace(' ', ''), cubicBezier: (value) => `cubic-bezier(${value})` };
let cache;

/** @returns {import('postcss').Plugin} */
export default function tofygoTokens() {
  const known = (cache ??= Object.fromEntries(
    meta()
      .filter((t) => t.id.startsWith('breakpoint.') || t.id.startsWith('ease.'))
      .map((t) => [t.id, written[t.type](t.value)]),
  ));
  const put = (node, text) =>
    text.replace(/tg\(([\w.-]+)\)/g, (_, id) => {
      if (!known[id]) throw node.error(`"${id}" burada kullanılamaz. Olanlar: ${Object.keys(known).join(', ')}`);
      return known[id];
    });
  return {
    postcssPlugin: '@tofygo/tokens',
    AtRule(rule) {
      if (rule.params.includes('tg(')) rule.params = put(rule, rule.params);
    },
    Declaration(declaration) {
      if (declaration.value.includes('tg(')) declaration.value = put(declaration, declaration.value);
    },
  };
}
tofygoTokens.postcss = true;
