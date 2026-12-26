// Kaydırılmış ekranda sonraki soruya geçince yeni soru baştan başlıyor mu? İki platform, 375x480.
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const scrolls = () => [document.scrollingElement, ...document.querySelectorAll('*')].filter((e) => e === document.scrollingElement || (e.scrollHeight > e.clientHeight + 4 && /(auto|scroll)/.test(getComputedStyle(e).overflowY)));
await Promise.all([['web', (process.env.WEB ?? 'http://127.0.0.1:6006')], ['native', (process.env.NATIVE ?? 'http://127.0.0.1:6007')]].map(async ([plat, base]) => {
  const page = await browser.newPage({ viewport: { width: 375, height: Number(process.argv[3] ?? 480) } });
  const at = () => page.evaluate(`(${scrolls})().map((e) => Math.round(e.scrollTop) + '/' + (e.scrollHeight - e.clientHeight)).join(' ')`);
  await page.goto(`${base}/iframe.html?id=ekranlar-soru--default&viewMode=story${process.argv[4] ?? ''}`, { waitUntil: 'load' });
  await page.getByText('A school trip').waitFor({ timeout: 20000 });
  await page.waitForTimeout(800);
  await page.getByText('A school trip').click({ timeout: 4000 });
  await page.waitForTimeout(1500);
  console.log(plat, 'cevaptan sonra', await at());
  await page.evaluate(`(${scrolls})().forEach((e) => { e.scrollTop = 9999; })`);
  await page.waitForTimeout(200);
  console.log(plat, 'aşağı kaydırılınca', await at());
  const go = page.getByRole('button', { name: /next|go on|continue/i }).last();
  console.log(plat, 'düğme', await go.textContent({ timeout: 3000 }).catch((e) => e.message.slice(0, 60)));
  await go.click({ timeout: 4000 });
  await page.waitForTimeout(1200);
  const title = await page.getByText('When does the bus leave?').first().boundingBox();
  console.log(plat, 'yeni soruda', await at(), 'başlığın yeri', title && Math.round(title.y));
  await page.screenshot({ path: `${process.argv[2]}/bas-${plat}.png` });
}));
await browser.close();
