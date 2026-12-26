// Konuşma ekranının ilk hâli ve her denemeden sonraki hâli kaç piksel? Ekrana sığıyor mu, hangi parça ne kadar?
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const [, , only = 'web', sizes = '390x844,375x667,360x740', ek = ''] = process.argv;
await Promise.all(only.split(',').flatMap((side) => sizes.split(',').map(async (size) => {
  const [width, height] = size.split('x').map(Number);
  const p = await b.newPage({ viewport: { width, height } });
  await p.goto(`${side === 'web' ? process.env.WEB : process.env.NATIVE}/iframe.html?id=ekranlar-konusma--default&viewMode=story`);
  const mic = p.getByRole('button', { name: /Say umbrella|umbrella/i }).last();
  await mic.waitFor({ timeout: 40000 }); await p.waitForTimeout(800);
  const where = () => p.evaluate(() => {
    const scroller = [...document.querySelectorAll('div')].find((e) => ['auto', 'scroll'].includes(getComputedStyle(e).overflowY) && e.scrollHeight > 300 && e.clientHeight > 300) ?? document.scrollingElement;
    const at = (s) => { const r = document.querySelector(s)?.getBoundingClientRect(); return r && `${Math.round(r.top)}-${Math.round(r.bottom)}`; };
    return { icerik: scroller.scrollHeight, ekran: scroller.clientHeight, baslik: at('.ds-question-header'), kart: at('.ds-word-card'), mik: at('.ds-speak-button') };
  });
  const out = [];
  for (let n = 0; n < 3; n++) {
    out.push(JSON.stringify(await where()));
    await p.screenshot({ path: `/tmp/claude-0/s/845220281294/scratchpad/juri/duzelen/boy-${side}-${size}-${n}${ek}.png` });
    if (n === 2) break;
    await p.getByRole('button', { name: /umbrella|finish/i }).last().click(); await p.waitForTimeout(700);
    const stop = p.getByRole('button', { name: /finish/i }).last();
    if (await stop.count()) await stop.click({ force: true });
    await p.waitForTimeout(2600);
  }
  console.log(`${side} ${size}\n  ${out.join('\n  ')}`); await p.close();
})));
await b.close();
