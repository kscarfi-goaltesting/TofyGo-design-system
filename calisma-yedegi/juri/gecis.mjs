// Gün sonu ve pasaport: butona basınca kare kare ne oluyor? node gecis.mjs <web|native> <en>x<boy> <gun|git|ac>
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const [, , plats = 'web', size = '390x844', what = 'gun', theme = 'light'] = process.argv;
const [width, height] = size.split('x').map(Number);
const OUT = '/tmp/claude-0/s/845220281294/scratchpad/juri/duzelen';
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const steps = {
  gun: { id: 'ekranlar-gun-sonu--default', press: ['Finish the day'], at: [60, 140, 260, 900] },
  git: { id: 'ekranlar-pasaport--default', press: ['Go to Tokyo'], at: [100, 700, 1400, 2900] },
  ac: { id: 'ekranlar-pasaport--default', press: ['Go to Tokyo', '*', 'Open Tokyo'], at: [60, 140, 260, 900] },
};
for (const plat of plats.split(',')) {
  const page = await browser.newPage({ viewport: { width, height } });
  page.on('pageerror', (e) => console.log(plat, 'HATA', e.message.slice(0, 160)));
  const { id, press, at } = steps[what];
  await page.goto(`${plat === 'web' ? (process.env.WEB ?? 'http://127.0.0.1:6006') : (process.env.NATIVE ?? 'http://127.0.0.1:6007')}/iframe.html?id=${id}&viewMode=story&globals=theme:${theme}`, { waitUntil: 'load' });
  await page.getByRole('button', { name: press[0] }).waitFor({ timeout: 25000 });
  await page.waitForTimeout(2200);
  for (const name of press.slice(0, -1)) {
    if (name === '*') await page.waitForTimeout(3300);
    else await page.getByRole('button', { name }).last().click({ timeout: 5000 });
  }
  // Süren hareketler istenen anda durdurulup çekilir.
  const last = page.getByRole('button', { name: press.at(-1) }).last();
  await last.waitFor({ timeout: 8000 });
  await last.click({ timeout: 5000 });
  const from = Date.now();
  for (const [i, ms] of at.entries()) {
    await page.waitForTimeout(Math.max(0, ms - (Date.now() - from)));
    await page.screenshot({ path: `${OUT}/${what}-${plat}-${size}-${i + 1}.png` });
  }
  const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  console.log(plat, what, size, 'taşma', over, 'son yazılar', (await page.evaluate(() => document.body.innerText)).replace(/\s+/g, ' ').slice(0, 140));
  await page.close();
}
await browser.close();
