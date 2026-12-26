import { createRequire } from 'node:module';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
for (const [base, name] of [['http://127.0.0.1:6007', 'native'], ['http://127.0.0.1:6006', 'web']]) for (const width of [390, 1280]) {
  const p = await b.newPage({ viewport: { width, height: 800 } });
  await p.goto(`${base}/iframe.html?id=select--long&viewMode=story&globals=a11y.manual:!true`);
  const field = p.getByRole(name === 'native' ? 'combobox' : 'button').first();
  await field.waitFor(); await field.click();
  await p.getByRole('option', { name: 'Şanlıurfa' }).waitFor();
  await p.waitForTimeout(700);
  const r = await p.evaluate(() => { const o = [...document.querySelectorAll('[role=option]')].find((e) => e.getAttribute('aria-selected') === 'true'); const box = o.getBoundingClientRect(); let s = o; while (s && !(s.scrollHeight > s.clientHeight + 1 && getComputedStyle(s).overflowY !== 'visible')) s = s.parentElement; const sb = s?.getBoundingClientRect(); return { seçili: o.textContent, üst: Math.round(box.top), alt: Math.round(box.bottom), listeÜst: Math.round(sb?.top), listeAlt: Math.round(sb?.bottom), kaydı: Math.round(s?.scrollTop) }; });
  console.log(name, width, JSON.stringify(r), r.üst >= r.listeÜst && r.alt <= r.listeAlt ? 'GÖRÜNÜYOR' : 'GÖRÜNMÜYOR');
  await p.close();
}
await b.close();
