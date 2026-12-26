import { createRequire } from 'node:module';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const [html, out, width] = process.argv.slice(2);
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox', '--allow-file-access-from-files'] });
const p = await b.newPage({ viewport: { width: Number(width), height: 900 } }); await p.goto('file://' + html); await p.waitForTimeout(500); await p.screenshot({ path: out, fullPage: true }); await b.close();
