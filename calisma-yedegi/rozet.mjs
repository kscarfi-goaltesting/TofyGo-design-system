import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const B = 'http://127.0.0.1:6056/TofyGo-design-system';
for (const id of ['word-card--overview', 'answer-group--overview', 'match-pair--overview', 'memory-tile--overview', 'listen-and-choose--overview']) for (const [side, base] of [['web', `${B}/storybook`], ['native', `${B}/native`]]) {
  const p = await b.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  await p.goto(`${base}/iframe.html?viewMode=story&id=${id}&globals=theme:light`, { waitUntil: 'load' });
  await p.waitForTimeout(1500);
  console.log(id, side, await p.evaluate((web) => {
    if (web) return [...document.querySelectorAll('.tg-face-badge')].map((e) => `${e.getBoundingClientRect().width.toFixed(1)} ${parseFloat(getComputedStyle(e).fontSize)} ${e.innerText.trim() ? 'kelime' : 'ikon'}`);
    // Native'de rozet kutusu: üstü çizginin üstünde duran, içi yatayda sağa yaslı kap
    return [...document.querySelectorAll('div')].filter((e) => { const s = getComputedStyle(e); return e.getAttribute('aria-hidden') === 'true' && s.position === 'absolute' && s.pointerEvents === 'none' && e.firstElementChild && getComputedStyle(e.firstElementChild).borderRadius.startsWith('9') ; }).map((e) => `${e.getBoundingClientRect().width.toFixed(1)} ${e.innerText.trim() ? 'kelime' : 'ikon'} ${getComputedStyle(e.firstElementChild).borderRadius}`);
  }, side === 'web'));
  await p.close();
}
await b.close();
