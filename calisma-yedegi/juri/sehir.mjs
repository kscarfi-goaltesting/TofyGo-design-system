// Pasaport ekranının şehir sayfası: her boyda ön yüz ve içi. node sehir.mjs web|native
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const plat = process.argv[2];
const sizes = [[390, 844], [667, 375], [844, 390], [768, 1024], [1024, 768], [1180, 820], [1280, 800], [1440, 900]];
const OUT = '/tmp/claude-0/s/845220281294/scratchpad/juri/duzelen';
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const one = async ([width, height]) => {
  const page = await browser.newPage({ viewport: { width, height } });
  page.on('pageerror', (e) => console.log(plat, 'HATA', e.message.slice(0, 160)));
  await page.goto(`${plat === 'web' ? (process.env.WEB ?? 'http://127.0.0.1:6006') : (process.env.NATIVE ?? 'http://127.0.0.1:6007')}/iframe.html?id=ekranlar-pasaport--default&viewMode=story`, { waitUntil: 'load' });
  await page.getByRole('button', { name: 'Go to Tokyo' }).waitFor({ timeout: 30000 });
  await page.waitForTimeout(800);
  await page.getByText('Today', { exact: true }).last().click({ timeout: 5000 });
  await page.waitForTimeout(900);
  await page.screenshot({ path: `${OUT}/sehir-${plat}-${width}-1.png` });
  const at = await page.evaluate(() => {
    const b = [...document.querySelectorAll('button,[role=button]')].filter((e) => e.textContent.trim() === 'Open Tokyo').pop();
    const r = b?.getBoundingClientRect();
    return r && { alt: Math.round(r.bottom), ekran: innerHeight, tasma: document.documentElement.scrollWidth - innerWidth };
  });
  await page.getByRole('button', { name: 'Open Tokyo' }).last().click({ timeout: 5000 });
  await page.waitForTimeout(1100);
  await page.screenshot({ path: `${OUT}/sehir-${plat}-${width}-2.png` });
  console.log(plat, `${width}x${height}`, JSON.stringify(at));
  await page.close();
};
for (let i = 0; i < sizes.length; i += 4) await Promise.all(sizes.slice(i, i + 4).map((s) => one(s).catch((e) => console.log(plat, s, e.message.slice(0, 140)))));
await browser.close();
