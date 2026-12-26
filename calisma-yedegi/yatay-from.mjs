import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const p = await b.newPage({ viewport: { width: 360, height: 800 } });
await p.goto('http://localhost:6006/iframe.html?viewMode=story&id=stack--overview&globals=theme:light');
await p.waitForSelector('.tg-whole');
await p.addStyleTag({ content: ':root{font-size:200%!important}' });
await p.waitForTimeout(400);
console.log(await p.evaluate(() => {
  const el = [...document.querySelectorAll('.tg-whole')].find((x) => x.textContent.includes('horizontalFrom'));
  const chain = []; for (let n = el; n && n !== document.body; n = n.parentElement) { const c = getComputedStyle(n); chain.push([n.tagName + '.' + n.className, Math.round(n.getBoundingClientRect().width * 10) / 10, c.fontSize, c.containerType, c.padding, c.display].join(' | ')); }
  const r = document.createRange(); r.selectNodeContents(el); 
  return { longest: el.style.getPropertyValue('--_longest'), chain, lines: [...r.getClientRects()].map((x) => Math.round(x.width)) };
}));
await b.close();
