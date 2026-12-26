import { apart } from '/home/user/tofygo-design-system/packages/tokens/build/surfaces.ts';
import { ratio } from '/home/user/tofygo-design-system/packages/tokens/build/contrast.ts';
const p = (a: string, b: string, n = '') => console.log(n.padEnd(22), a, b, apart(a, b).toFixed(4), 'kontrast', ratio(a, b).toFixed(2));
for (const s of ['#2a5059', '#27525c', '#24545f', '#225661']) { p(s, '#33444a', 'kerte soft700/ink600'); p(s, '#ffffff', ' beyaz'); p(s, '#1d2a2f', ' ink700'); }
for (const r of ['#fff0df', '#ffefe0', '#ffeedd']) { p(r, '#f4f8ff', 'pirpir record/page'); p(r, '#ffe3e0', ' red100'); p(r, '#ffe8c7', ' accent100'); p(r, '#ffd6e6', ' play100'); }
