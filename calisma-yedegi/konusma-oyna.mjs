// Konuşma ekranını dokunarak gezer: her yardım basamağında bir görüntü.
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const [base, out, w, h, theme = 'light'] = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const page = await (await browser.newContext({ viewport: { width: +w, height: +h } })).newPage();
const errors = []; page.on('pageerror', (e) => errors.push(e.message)); page.on('console', (m) => m.type() === 'error' && errors.push(m.text().slice(0, 200)));
await page.goto(`${base}/iframe.html?id=ekranlar-konusma--default&viewMode=story&globals=theme:${theme}`);
const mic = page.getByRole('button', { name: /Tap and say|Tap when you finish/ });
await mic.waitFor();
const shot = async (name) => { await page.screenshot({ path: `${out}/k-${name}-${theme}-${w}.png` }); };
const say = async (name) => {
  await mic.click(); await page.waitForTimeout(700); if (name === 'bir') await shot('dinliyor');
  await mic.click(); await page.waitForTimeout(1900); await shot(name);
};
await say('bir'); await say('iki'); await say('uc');
await page.getByRole('button', { name: 'Next' }).click(); await page.waitForTimeout(700); await shot('sonraki');
console.log(errors.length ? errors.join('\n') : 'hata yok');
await browser.close();
