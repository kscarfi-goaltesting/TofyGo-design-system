// node tasan.mjs <genişlik> [--native] [--text 200] hikâye… : sayfayı yana genişleten öğeleri yazar
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const args = process.argv.slice(2); const native = args.includes('--native'); const ti = args.indexOf('--text'); const text = ti >= 0 ? args[ti + 1] : null;
const rest = args.filter((a, i) => !a.startsWith('--') && !(ti >= 0 && i === ti + 1)); const width = Number(rest.shift());
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
for (const id of rest) {
  const p = await b.newPage({ viewport: { width, height: 844 } });
  await p.goto(`http://127.0.0.1:${native ? 6007 : 6006}/iframe.html?id=${id}&viewMode=story${text ? `&globals=text:${text}` : ''}`); await p.waitForTimeout(3500);
  const out = await p.evaluate(() => { const w = document.documentElement.clientWidth; const over = document.documentElement.scrollWidth - w; const list = [...document.querySelectorAll('#storybook-root *')].map((e) => ({ e, r: e.getBoundingClientRect() })).filter(({ r }) => r.width && r.right > w + 0.5).slice(0, 8).map(({ e, r }) => `${e.tagName.toLowerCase()}.${String(e.className.baseVal ?? e.className).slice(0, 60)} ${Math.round(r.left)}-${Math.round(r.right)} "${(e.textContent ?? '').slice(0, 24)}"`); return { over, list }; });
  console.log(id, width, out.over); out.list.forEach((l) => console.log('   ', l)); await p.close();
}
await b.close();
