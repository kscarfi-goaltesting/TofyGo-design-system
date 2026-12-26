// Örneklerdeki butonlar gerçekten iş yapıyor mu? node dugme.mjs web|native
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const plat = process.argv[2] ?? 'web';
const only = process.argv[3];
const base = plat === 'web' ? (process.env.WEB ?? 'http://127.0.0.1:6006') : (process.env.NATIVE ?? 'http://127.0.0.1:6007');
const out = '/tmp/claude-0/s/845220281294/scratchpad/juri/duzelen/dugme';
const cases = [
  ['toast--default', ['Close'], null],
  ['toast--with-action', ['Bring it back'], null],
  ['toast--live', [], null],
  ['toast--overview', ['Close'], null],
  ['banner--closable', ['Close'], 'Show'],
  ['banner--with-action', [], null],
  ['banner--overview', ['Close'], 'Show'],
  ['chip--removable', ['Remove'], 'Show'],
  ['chip--overview', ['Remove'], null],
  ['file-upload--with-files', ['Remove'], null],
  ['file-upload--overview', ['Try again', 'Remove'], null],
];
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const text = (page) => page.evaluate(() => document.querySelector('#storybook-root')?.innerText.replace(/\s+/g, ' ').trim().slice(0, 260));
const count = (page, name) => page.getByRole('button', { name: new RegExp(name) }).count();
const run = async ([id, names, again]) => {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errors = [];
  page.on('console', (m) => m.type() === 'error' && !/gvt1|favicon/.test(m.text()) && errors.push(m.text().slice(0, 160)));
  page.on('pageerror', (e) => errors.push(String(e).slice(0, 160)));
  const log = [id];
  try {
    await page.goto(`${base}/iframe.html?id=${id}&viewMode=story`, { waitUntil: 'load', timeout: 60000 });
    await page.waitForFunction(() => document.querySelector('#storybook-root')?.childElementCount > 0, null, { timeout: 60000 });
    await page.waitForTimeout(1200);
    log.push('  önce: ' + (await text(page)));
    for (const name of names) {
      const button = page.getByRole('button', { name: new RegExp(name) }).first();
      const before = await count(page, name);
      if (!before) { log.push(`  YOK: ${name}`); continue; }
      const label = await button.evaluate((el) => el.getAttribute('aria-label') ?? el.textContent);
      await button.click({ timeout: 8000 });
      await page.waitForTimeout(900);
      log.push(`  "${label}" → ${before} → ${await count(page, name)} | ${await text(page)}`);
    }
    if (again) {
      const back = page.getByRole('button', { name: new RegExp(again) }).first();
      if (await back.count()) { await back.click(); await page.waitForTimeout(900); log.push('  geri: ' + (await text(page))); }
      else log.push(`  GERİ BUTONU YOK (${again})`);
    }
    await page.screenshot({ path: `${out}/${plat}-${id}.png` });
  } catch (error) { log.push('  HATA ' + String(error).slice(0, 200)); }
  if (errors.length) log.push('  konsol: ' + [...new Set(errors)].join(' | '));
  console.log(log.join('\n'));
  await page.close();
};
const queue = cases.filter(([id]) => !only || id.startsWith(only));
await Promise.all([0, 1].map(async () => { while (queue.length) await run(queue.shift()); }));
await browser.close();
