import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const page = await browser.newPage({ viewport: { width: 390, height: 560 } });
await page.goto('http://127.0.0.1:6006/iframe.html?id=form--default&viewMode=story');
await page.getByRole('button', { name: 'Save the class' }).waitFor();
await page.evaluate(() => document.fonts.ready);
const rows = await page.evaluate(async () => {
  const out = [];
  document.querySelector('button[type=submit], .ds-form__actions button').click();
  const t0 = performance.now();
  while (performance.now() - t0 < 700) {
    await new Promise(requestAnimationFrame);
    const s = document.querySelector('.ds-error-summary'); if (!s) continue;
    const next = s.nextElementSibling;
    const clip = getComputedStyle(s).clipPath;
    const hidden = Number(/([\d.]+)px\)$/.exec(clip)?.[1] ?? 0);
    out.push([Math.round(performance.now() - t0), clip, Math.round(s.getBoundingClientRect().bottom - (clip.split(' ').length > 2 ? hidden : 0)), Math.round(next.getBoundingClientRect().top), getComputedStyle(next).transform, s.getAnimations().map((a) => `${a.animationName ?? 'kod'}:${Math.round(a.currentTime)}`).join(), next.getAnimations().map((a) => Math.round(a.currentTime)).join()]);
  }
  return out;
});
for (const row of rows) console.log(row.join(' | '));
await browser.close();
