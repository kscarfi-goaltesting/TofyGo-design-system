import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const sites = { eski: ['http://127.0.0.1:6052/TofyGo-design-system/native', 'Open Tokyo'], yeni: ['http://127.0.0.1:6007', 'Go to Tokyo'], 'yeni-web': ['http://127.0.0.1:6006', 'Go to Tokyo'], 'eski-web': ['http://127.0.0.1:6052/TofyGo-design-system/storybook', 'Open Tokyo'] };
await Promise.all(Object.entries(sites).map(async ([name, [base, button]]) => {
  for (const [width, height] of [[1280, 800], [1024, 768]]) {
    const page = await browser.newPage({ viewport: { width, height } });
    await page.goto(`${base}/iframe.html?id=ekranlar-pasaport--default&viewMode=story`, { waitUntil: 'load' });
    await page.getByRole('button', { name: button }).waitFor({ timeout: 25000 });
    await page.waitForTimeout(1500);
    await page.getByRole('button', { name: button }).click();
    await page.waitForTimeout(1500);
    const size = await page.evaluate(() => {
      const heading = [...document.querySelectorAll('h1,[role=heading]')].find((e) => /You are/.test(e.textContent));
      const text = [...document.querySelectorAll('*')].filter((e) => e.children.length === 0 && e.textContent === 'Writing is next.').map((e) => { const r = e.getBoundingClientRect(); return `${Math.round(r.width)}x${Math.round(r.height)}`; });
      const windows = [...document.querySelectorAll('[aria-label="Open Tokyo"]')].map((e) => { const r = e.getBoundingClientRect(); return `${Math.round(r.width)}x${Math.round(r.height)}@${Math.round(r.x)}`; });
      const h = heading?.getBoundingClientRect();
      return { heading: h && `${Math.round(h.width)}x${Math.round(h.height)}`, text, windows };
    });
    console.log(name, `${width}`, JSON.stringify(size));
    await page.close();
  }
}));
await browser.close();
