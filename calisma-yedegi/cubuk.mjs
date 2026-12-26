import { createRequire } from 'node:module';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 1440, height: 1000 } });
await p.goto('http://127.0.0.1:6022/storybook/?path=/docs/button--belge'); const f = p.frameLocator('#storybook-preview-iframe'); await f.locator('.doc-play__props').waitFor();
const state = async (what) => { await p.waitForTimeout(1500); console.log(what, await f.locator('.doc').evaluate((d) => [d.parentElement.dataset.theme ?? d.closest('[data-theme]')?.dataset.theme, 'örnek', d.querySelector('.doc-stage .tg-button')?.getBoundingClientRect().height, 'telefon', d.querySelectorAll('.doc-stage iframe').length, 'dil', d.querySelector('.doc-live')?.lang, 'kitle', d.querySelector('.doc-live')?.parentElement?.dataset.audience, 'yazı', document.documentElement.style.fontSize, document.documentElement.dataset.vision].join(' '))); };
await state('başta');
const pick = async (button, item) => { await p.getByRole('button', { name: button }).first().click(); await p.getByRole('option', { name: item }).or(p.getByRole('menuitem', { name: item })).or(p.locator('[role=dialog], [role=listbox]').getByText(item, { exact: true })).first().click(); };
for (const [a, c] of [[/^Tema/, 'Koyu'], [/^Kitle/, 'Yetişkin'], [/^Dil/, 'Türkçe'], [/^Yazı boyu/, 'Yazı %150'], [/^Platform/, 'Native']]) { try { await pick(a, c); } catch (e) { console.log('seçilemedi', String(a), String(e).split('\n')[0]); await p.keyboard.press('Escape'); } await state(c); }
await p.screenshot({ path: process.argv[2] });
await b.close();
