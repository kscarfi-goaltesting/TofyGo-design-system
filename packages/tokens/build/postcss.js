// `@container` ve `@media` içinde CSS değişkeni çalışmaz. Kırılım bu yüzden derlemede yerine konur:
//   @container (min-width: tg(breakpoint.lg)) { … }
import { readFileSync } from 'node:fs';

const meta = () => JSON.parse(readFileSync(new URL('../dist/meta.json', import.meta.url), 'utf8'));
let cache;

/** @returns {import('postcss').Plugin} */
export default function tofygoTokens() {
  const breakpoints = (cache ??= Object.fromEntries(
    meta()
      .filter((t) => t.id.startsWith('breakpoint.'))
      .map((t) => [t.id, t.value.replace(' ', '')]),
  ));
  return {
    postcssPlugin: '@tofygo/tokens',
    AtRule(rule) {
      if (!rule.params.includes('tg(')) return;
      rule.params = rule.params.replace(/tg\(([\w.-]+)\)/g, (_, id) => {
        const value = breakpoints[id];
        if (!value) throw rule.error(`"${id}" diye bir kırılım yok. Olanlar: ${Object.keys(breakpoints).join(', ')}`);
        return value;
      });
    },
  };
}
tofygoTokens.postcss = true;
