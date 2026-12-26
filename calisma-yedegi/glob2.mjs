import { createRequire } from 'node:module';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 1280, height: 1000 } });
p.on('console', (m) => m.text().startsWith('PL') && console.log(m.text()));
await p.goto(`http://127.0.0.1:6006/iframe.html?viewMode=docs&id=button--belge&globals=platform:native`); await p.waitForTimeout(3500);
console.log(await p.evaluate(() => { const el = document.querySelector('.doc-stage'); const k = Object.keys(el).find((n) => n.startsWith('__reactFiber$')); let f = el[k]; while (f && f.type?.name !== 'Stage') f = f.return; const hooks = []; let h = f.memoizedState; while (h) { hooks.push(h.memoizedState); h = h.next; } return JSON.stringify({ props: { web: f.memoizedProps.web, native: f.memoizedProps.native }, hooks, src: f.type.toString().slice(0, 1400) }, null, 1); }));
await b.close();
