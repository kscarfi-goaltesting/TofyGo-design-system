import { createRequire } from 'node:module';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 1024, height: 768 } });
await p.goto('http://127.0.0.1:6006/iframe.html?id=dropdown-menu--default&viewMode=story&globals=audience:adult');
const active = () => p.evaluate(() => { const a = document.activeElement; return `${a.tagName} ${a.getAttribute('role')} ${a.textContent.slice(0, 30)} | görünür odak ${a.matches(':focus-visible')}`; });
await p.getByRole("button", { name: "Report" }).waitFor({ timeout: 8000 });
await p.keyboard.press('Tab'); console.log('Tab', await active());
await p.keyboard.press('Enter');
for (const w of [30, 100, 300, 600]) { await p.waitForTimeout(w); console.log('Enter +', w, await active()); }
await p.keyboard.press('Escape'); await p.waitForTimeout(400); console.log('Esc', await active());
await p.keyboard.press('ArrowUp'); await p.waitForTimeout(400); console.log('Yukarı', await active());
await p.keyboard.press('Escape'); await p.waitForTimeout(400);
await p.keyboard.press('Space'); await p.waitForTimeout(400); console.log('Boşluk', await active());
await b.close();
