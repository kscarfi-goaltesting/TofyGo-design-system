import { getTokens } from '/home/user/tofygo-design-system/packages/tokens/dist/native.js';
import { ratio } from '/home/user/tofygo-design-system/packages/tokens/build/contrast.ts';
const fixed: Record<string, 'light' | 'dark'> = { passport: 'dark', night: 'dark', streetLight: 'light' };
for (const theme of ['light', 'dark'] as const) for (const contrast of ['normal', 'high'] as const) {
  const outer = getTokens({ theme, contrast }) as any;
  for (const tone of Object.keys(outer.tone)) {
    const inner = getTokens({ theme: fixed[tone] ?? theme, contrast }) as any;
    const s = outer.tone[tone].surface, p = outer.tone[tone].paw;
    const r = (c: string) => [ratio(c, s).toFixed(1), ratio(c, p).toFixed(1)].join('/');
    console.log(theme.padEnd(5), contrast.padEnd(6), tone.padEnd(12), 'text', r(inner.text.default), ' soft', r(inner.text.soft), ' link', r(inner.text.link), ' kenar', r(inner.border.control), ' birincil', r(inner.fill.primary.default), ' vurgu', r(inner.fill.accent.default));
  }
}
