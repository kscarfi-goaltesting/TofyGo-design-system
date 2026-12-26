import { createRequire } from 'node:module';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 390, height: 800 } });
await p.goto('http://localhost:6006/iframe.html?id=image--missing&viewMode=story&args=ratio:1!:1');
await p.waitForSelector('.tg-image__fallback');
console.log(await p.evaluate(() => {
  const i = document.querySelector('.tg-image'); i.parentElement.style.width = '120px'; i.style.setProperty('--_ratio', '1/1');
  i.querySelector('.tg-text').textContent = 'It is night. A boy is at a telescope. His grandfather is with him.';
  const r = (e) => { const x = e.getBoundingClientRect(); return [x.width, x.height, x.top, x.bottom].map(Math.round) };
  const out = { box: r(i), fb: r(i.querySelector('.tg-image__fallback')), text: r(i.querySelector('.tg-text')), font: getComputedStyle(i.querySelector('.tg-text')).font, minH: getComputedStyle(i).minBlockSize, contain: getComputedStyle(i).containerType };
  for (const v of ['auto', 'min-content', 'fit-content']) { i.style.minBlockSize = v; out['min ' + v] = r(i) }
  i.style.minBlockSize = ''; i.style.overflow = 'visible'; out.visible = r(i); i.style.overflow = '';
  i.style.display = 'grid'; out.grid = r(i); i.style.display = 'block'; out.block = r(i);
  out.par = getComputedStyle(i.parentElement).display; out.of = getComputedStyle(i).overflow;
  return out;
}));
await b.close();
