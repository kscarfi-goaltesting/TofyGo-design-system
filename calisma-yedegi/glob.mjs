import { createRequire } from 'node:module';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 1280, height: 1000 } });
for (const g of ['platform:native', 'theme:dark;platform:native', 'platform:web', '']) {
  await p.goto(`http://127.0.0.1:6006/iframe.html?viewMode=docs&id=button--belge${g && `&globals=${g}`}`); await p.waitForTimeout(3500);
  console.log(g, JSON.stringify(await p.evaluate(() => { const s = window.__STORYBOOK_PREVIEW__?.storyStoreValue?.userGlobals ?? window.__STORYBOOK_STORY_STORE__?.userGlobals; return { g: s?.globals, i: s?.initialGlobals, a: s?.allowedGlobalNames && [...s.allowedGlobalNames] }; })), await p.locator('iframe').count());
}
await b.close();
