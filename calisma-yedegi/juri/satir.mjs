import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const out = {};
for (const [plat, port] of [['web', 6006], ['native', 6007]]) {
  const page = await browser.newPage({ viewport: { width: 700, height: 900 } });
  page.on('pageerror', (e) => console.log(plat, 'HATA', e.message.slice(0, 200)));
  await page.goto(`http://127.0.0.1:${port}/iframe.html?id=gecici-satir--default&viewMode=story&globals=audience:adult`, { waitUntil: 'load' });
  await page.locator('[data-testid="yazi-ListItem"]').waitFor({ timeout: 30000 }).catch(async () => console.log(plat, (await page.locator('body').innerText()).slice(0, 500)));
  await page.waitForTimeout(2500);
  out[plat] = await page.evaluate(() => Object.fromEntries([...document.querySelectorAll('[data-testid^="satir-"]')].map((row) => {
    const name = row.dataset.testid.slice(6);
    const text = row.querySelector(`[data-testid="yazi-${name}"]`);
    const part = [...text.parentElement.children].find((e) => e !== text);
    const r = (e) => Math.round(e.getBoundingClientRect().width);
    const bad = row.querySelector('[data-bad]'); if (bad) return [name, 'HATA ' + bad.textContent.slice(0, 60)];
    return [name, `${r(text)} | ${part ? r(part) : '-'}${text.parentElement.scrollWidth > row.clientWidth + 1 ? ' TAŞIYOR ' + text.parentElement.scrollWidth : ''}`];
  })));
}
for (const name of Object.keys(out.web ?? out.native)) console.log(name.padEnd(18), 'web', (out.web[name] ?? '').padEnd(24), 'native', out.native[name]);
await browser.close();
