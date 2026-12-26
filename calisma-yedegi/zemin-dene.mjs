// Resmin arkasındaki zemin: üç seçenek, gerçek kartlarda
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const art = '.tg-word-face__art, .tg-answer-option__art';
const variants = {
  daire: `${art}{background:#e3ddfc;border-radius:50%}`,
  kose: `${art}{background:#e3ddfc;border-radius:24px}`,
  genis: `.tg-word-face__art{background:#e3ddfc;border-radius:12px;inline-size:100%!important;padding:8px;box-sizing:content-box;margin:-8px}`,
};
const ids = ['ekranlar-cevap--default', 'word-card--overview', 'match-pair--overview', 'memory-tile--overview'];
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
for (const [name, css] of Object.entries(variants)) {
  for (const [i, id] of ids.entries()) {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
    await page.goto(`http://localhost:6006/iframe.html?viewMode=story&id=${id}&globals=theme:light`, { waitUntil: 'load' });
    await page.waitForTimeout(1500);
    await page.addStyleTag({ content: css });
    await page.waitForTimeout(200);
    await page.screenshot({ path: `tasarim/zemin-${name}-${i}.png` });
    await page.close();
  }
}
await browser.close();
