import { createRequire } from 'node:module';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 1280, height: 1000 } });
await p.goto(`http://127.0.0.1:6006/iframe.html?viewMode=docs&id=button--belge&globals=platform:native`); await p.waitForTimeout(5000);
console.log(await p.evaluate(() => { const el = document.querySelector('.doc-stage'); const k = Object.keys(el).find((n) => n.startsWith('__reactFiber$')); let f = el[k]; const out = []; while (f) { if (f.memoizedProps?.value && typeof f.memoizedProps.value === 'object' && 'sight' in f.memoizedProps.value) out.push(JSON.stringify(f.memoizedProps.value)); if (f.type?.name === 'Playground') out.push('hooks ' + JSON.stringify(f.memoizedState?.memoizedState)); f = f.return; } return out.join('\n'); }));
await b.close();
