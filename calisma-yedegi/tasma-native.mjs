import { createRequire } from 'node:module';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const [story, w = '320', globals = ''] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' }); const p = await b.newPage({ viewport: { width: Number(w), height: 900 } });
await p.goto(`http://localhost:6007/iframe.html?id=${story}&viewMode=story&globals=${globals}`); await p.waitForSelector('#storybook-root *'); await p.waitForTimeout(600);
console.log(await p.evaluate(() => { const vw = document.documentElement.clientWidth; const out = []; const walk = (el, d) => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); if (r.width > 0 && d < 12) out.push(`${' '.repeat(d)}${el.tagName.toLowerCase()}.${String(el.className.baseVal ?? el.className).split(' ').slice(0,2).join('.')} x${Math.round(r.left)} w${Math.round(r.width)} ${r.right > vw + 1 ? '<<<' : ''} min:${s.minWidth} flex:${s.flex} sw${el.scrollWidth}`); if (r.right > vw + 1 || d < 6) for (const c of el.children) walk(c, d + 1); }; walk(document.querySelector('#storybook-root'), 0); return out.slice(0, 60).join('\n'); }));
await b.close();
