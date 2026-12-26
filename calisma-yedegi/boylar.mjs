import { createRequire } from 'node:module';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const base = 'http://127.0.0.1:6022';
const stories = ['button--primary','icon-button--default','text-field--default','password-field--default','search-field--default','number-input--default','select--default','combobox--default','date-picker--default','time-picker--default','segmented-control--default','tag-input--default','chip--default'];
const jobs = [];
for (const p of ['storybook','native']) for (const s of stories) for (const z of ['xs','sm','md','lg','xl']) jobs.push([p,s,z]);
const out = {};
const ctx = await b.newContext({ viewport: { width: 700, height: 700 } });
await Promise.all([0,1,2,3].map(async () => { const page = await ctx.newPage(); let j; while ((j = jobs.shift())) { const [p,s,z] = j;
  await page.goto(`${base}/${p}/iframe.html?id=${s}&viewMode=story&globals=audience:adult&args=size:${z}`); await page.waitForFunction(() => document.querySelector('#storybook-root')?.childElementCount, null, { timeout: 30000 }); await page.waitForTimeout(150);
  const h = await page.evaluate(() => { const root = document.querySelector('#storybook-root'); const seen = [];
    const el = root.querySelector('input, [role=combobox], [role=radiogroup], [role=group], button, [role=button]');
    if (!el) return 'yok';
    for (let e = el; e && e !== root; e = e.parentElement) { const st = getComputedStyle(e); const bw = parseFloat(st.borderTopWidth); const bg = st.backgroundColor; if (bw >= 1 || (bg !== 'rgba(0, 0, 0, 0)' && e.getBoundingClientRect().width < 690)) seen.push(Math.round(e.getBoundingClientRect().height * 100) / 100); }
    return seen.join('/') || `(${Math.round(el.getBoundingClientRect().height)})`; });
  (out[`${s} ${p}`] ??= {})[z] = h; } }));
for (const k of Object.keys(out).sort()) console.log(k.padEnd(40), ['xs','sm','md','lg','xl'].map((z) => String(out[k][z]).padEnd(12)).join(''));
await b.close();
