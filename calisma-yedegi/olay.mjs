import { createRequire } from 'node:module';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 1280, height: 1000 } });
p.on('console', (m) => m.text().startsWith('OLAY') && console.log(m.text().slice(0, 500)));
await p.addInitScript(() => { let c; Object.defineProperty(window, '__STORYBOOK_ADDONS_CHANNEL__', { configurable: true, get: () => c, set: (v) => { c = v; const emit = v.emit.bind(v); v.emit = (name, ...a) => { if (/lobals/.test(name)) console.log('OLAY ' + name + ' ' + JSON.stringify(a)); return emit(name, ...a); }; } }); });
await p.goto(`http://127.0.0.1:6022/storybook/iframe.html?viewMode=docs&id=button--belge&globals=platform:native`); await p.waitForTimeout(4000);
await b.close();
