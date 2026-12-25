// CSS değişkeni koşulda okunmaz; kırılım oraya derlemede konur: `@container (min-width: token(breakpoint.lg)) { … }`.
// Karenin içindeki eğride de okunmaz (Chromium). Orada token yazılmaz: her bölüm ayrı bir hareket olur, eğrisi dışarıda durur
// (`Spinner.css`). Böylece derlenmiş stilde markaya ait hiçbir değer kalmaz.
import { readFileSync } from 'node:fs';

const meta = () => JSON.parse(readFileSync(new URL('../dist/meta.json', import.meta.url), 'utf8'));
let cache;

/** @returns {import('postcss').Plugin} */
export default function dsTokens() {
  const known = (cache ??= Object.fromEntries(
    meta()
      .filter((t) => t.id.startsWith('breakpoint.'))
      .map((t) => [t.id, t.value.replace(' ', '')]),
  ));
  const put = (node, text) =>
    text.replace(/token\(([\w.-]+)\)/g, (_, id) => {
      if (!known[id]) throw node.error(`"${id}" burada kullanılamaz. Olanlar: ${Object.keys(known).join(', ')}`);
      return known[id];
    });
  return {
    postcssPlugin: '@ds/tokens',
    AtRule(rule) {
      if (rule.params.includes('token(')) rule.params = put(rule, rule.params);
    },
  };
}
dsTokens.postcss = true;
