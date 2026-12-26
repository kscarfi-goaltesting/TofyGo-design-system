// Konuşma başarısında ekran yerinden oynuyor mu? Üç söyleyişin sonunda sayfanın kayması ve üst çubuğun yeri.
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const [, , only = 'web,native', sizes = '390x844,375x667,360x740,820x1180,1280x800'] = process.argv;
await Promise.all(only.split(',').flatMap((side) => sizes.split(',').map(async (size) => {
  const [width, height] = size.split('x').map(Number);
  const p = await b.newPage({ viewport: { width, height } });
  await p.goto(`${side === 'web' ? (process.env.WEB ?? 'http://127.0.0.1:6006') : (process.env.NATIVE ?? 'http://127.0.0.1:6007')}/iframe.html?id=ekranlar-konusma--default&viewMode=story`);
  const mic = p.getByRole('button', { name: /Say umbrella|umbrella/i }).last();
  await mic.waitFor({ timeout: 40000 }); await p.waitForTimeout(800);
  const where = () => p.evaluate(() => {
    const close = [...document.querySelectorAll('button,[role=button]')].find((e) => /close|leave|exit/i.test(e.getAttribute('aria-label') ?? e.textContent));
    const boxes = [document.scrollingElement, ...document.querySelectorAll('div')].filter((e) => e.scrollTop > 0).map((e) => Math.round(e.scrollTop));
    return { kapat: Math.round(close?.getBoundingClientRect().top ?? NaN), kayma: boxes.join('+') || 0, sayfa: document.scrollingElement.scrollHeight };
  });
  const out = [`${side} ${size}`, JSON.stringify(await where())];
  for (let n = 0; n < 3; n++) {
    await p.locator('button,[role=button]').filter({ hasText: /./ }).evaluateAll(() => 0);
    const talk = p.getByRole('button', { name: /umbrella|finish/i }).last();
    await talk.click(); await p.waitForTimeout(700);
    const stop = p.getByRole('button', { name: /finish/i }).last();
    if (await stop.count()) await stop.click({ force: true });
    await p.waitForTimeout(2600);
  }
  out.push(JSON.stringify(await where()));
  await p.screenshot({ path: `/tmp/claude-0/s/845220281294/scratchpad/juri/duzelen/konusma-${side}-${size}${process.env.EK ?? ''}.png` });
  console.log(out.join(' → ')); await p.close();
})));
await b.close();
