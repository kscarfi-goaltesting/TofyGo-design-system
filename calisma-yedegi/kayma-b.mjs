import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const page = await browser.newPage({ viewport: { width: 320, height: 500 }, deviceScaleFactor: 4, reducedMotion: 'reduce' });
await page.goto('http://127.0.0.1:6006/iframe.html?id=lesson-progress--default&viewMode=story&globals=theme:light;motion:reduce', { waitUntil: 'load' });
await page.getByRole('progressbar').first().waitFor();
await page.waitForTimeout(400);
console.log(JSON.stringify(await page.evaluate(() => {
  const r = (e) => { const b = e.getBoundingClientRect(); return [b.left, b.top, b.right, b.bottom].map((n) => +n.toFixed(2)); };
  const track = document.querySelector('.tg-lesson-progress__track');
  return [...document.querySelectorAll('.tg-lesson-progress__print')].slice(0, 2).map((print) => {
    const svg = print.querySelector('svg');
    const cs = getComputedStyle(svg);
    return { track: r(track), print: r(print), svg: r(svg), yastik: r(svg.querySelector('path')), parmak: [...svg.querySelectorAll('ellipse')].map(r), w: cs.width, h: cs.height, transform: cs.transform, origin: cs.transformOrigin, box: cs.transformBox, display: cs.display };
  });
}), null, 1));
await browser.close();
