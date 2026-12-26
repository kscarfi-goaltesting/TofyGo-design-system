import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
for (const [name, base] of [['geliştirme web', 'http://127.0.0.1:6006'], ['geliştirme native', 'http://127.0.0.1:6007']]) {
  const p = await b.newPage({ viewport: { width: 390, height: 784 } });
  await p.goto(`${base}/iframe.html?viewMode=story&id=ekranlar-cevap--default&globals=theme:light`);
  await p.getByText('umbrella').first().waitFor();
  await p.waitForTimeout(800);
  console.log(name, await p.evaluate(() => ['umbrella', 'It is raining. What do you need?'].map((t) => { const e = [...document.querySelectorAll('*')].filter((n) => n.children.length === 0 && n.textContent.trim() === t).at(-1); const c = getComputedStyle(e); return `${t}: ${c.fontSize}/${c.lineHeight} ${c.fontWeight} ${c.fontFamily.slice(0, 40)}`; })));
  await p.close();
}
await b.close();
