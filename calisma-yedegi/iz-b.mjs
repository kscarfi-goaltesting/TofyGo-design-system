// Çubuğu 4 kat büyütüp yan yana koyar: web ve native, 320/390/1280, açık/koyu, 1, 5 ve 10 biten soru.
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
import { writeFileSync } from 'node:fs';
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const shots = [];
for (const [name, base] of [['web', 'http://127.0.0.1:6006'], ['native', 'http://127.0.0.1:6107']])
  for (const width of [320, 390]) for (const theme of ['light', 'dark']) {
    const page = await browser.newPage({ viewport: { width, height: 500 }, deviceScaleFactor: 4, reducedMotion: 'reduce' });
    await page.goto(`${base}/iframe.html?id=lesson-progress--overview&viewMode=story&globals=theme:${theme};motion:reduce`, { waitUntil: 'load' });
    await page.getByRole('progressbar').first().waitFor();
    await page.waitForTimeout(500);
    const file = `tasarim/b-iz-${name}-${width}-${theme}.png`;
    await page.screenshot({ path: file, clip: { x: 0, y: 0, width, height: 260 } });
    shots.push(file);
    await page.close();
  }
console.log(shots.join('\n'));
await browser.close();
