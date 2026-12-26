// node cevap-olcu-b.mjs [native]  → × çiziminin, içeriğin, çubuğun ve izlerin yeri
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const native = process.argv[2] === 'native';
const base = native ? 'http://127.0.0.1:6107' : 'http://127.0.0.1:6006';
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
for (const width of [320, 390, 1280]) for (const text of [1, 2]) {
  const page = await browser.newPage({ viewport: { width, height: 844 }, reducedMotion: 'reduce' });
  await page.goto(`${base}/iframe.html?id=ekranlar-cevap--default&viewMode=story&globals=theme:light;motion:reduce;text:${text * 100}`, { waitUntil: 'load' });
  await page.getByRole('progressbar').waitFor();
  await page.waitForTimeout(400);
  console.log(native ? 'native' : 'web', width, `yazı ${text * 100}%`, JSON.stringify(await page.evaluate(() => {
    const box = (e) => { const b = e.getBoundingClientRect(); return [b.left, b.top, b.right, b.bottom].map((n) => +n.toFixed(1)); };
    const bar = document.querySelector('[role=progressbar]');
    const track = bar.classList.contains('tg-lesson-progress__track') ? bar : bar.firstElementChild;
    const paper = document.querySelector('.tg-question-header, [role=heading]');
    const button = [...document.querySelectorAll('button,[role=button]')].find((b) => /close/i.test(b.getAttribute('aria-label') ?? b.textContent));
    const glyph = button.querySelector('svg path, svg line, svg g');
    const prints = [...track.children].slice(1).map((e) => { const s = e.querySelector('svg'); return s && Number(getComputedStyle(e).opacity) > 0.5 ? box(s) : null; }).filter(Boolean);
    const heading = document.querySelector('h1,[role=heading]') ;
    const audio = [...document.querySelectorAll('button,[role=button]')].filter((b) => b !== button)[0];
    return { buton: box(button), carpi: box(glyph), icerik: box(audio)[0], cubuk: box(track), iz: prints.slice(0, 2).concat(prints.slice(-1)), adet: prints.length, tasma: document.documentElement.scrollWidth - innerWidth };
  })));
  await page.close();
}
await browser.close();
