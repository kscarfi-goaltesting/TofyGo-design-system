// Varsayılanı açıkça yazmak, hiç yazmamakla aynı mı? node varsayilan.ts <web|native>
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
import { readApi } from '/home/user/tofygo-design-system/scripts/lib/api.ts';
import { components } from '/home/user/tofygo-design-system/scripts/lib/components.ts';
const which = process.argv[2] as 'web' | 'native';
const base = which === 'web' ? 'http://127.0.0.1:6006' : 'http://127.0.0.1:6007';
const api = readApi();
const index = await (await fetch(`${base}/index.json`)).json() as { entries: Record<string, { type: string; id: string; title: string }> };
const browser = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const jobs = components.filter((c) => c[which]).flatMap((c) => {
  const id = [`${c.id}--default`, ...Object.keys(index.entries).filter((k) => k.startsWith(`${c.id}--`) && index.entries[k]!.type === 'story' && !k.endsWith('--overview'))].find((k) => index.entries[k]);
  if (!id) return [];
  const props = api[c.name]!.parts[0]!.props.filter((p: { default?: string; required?: boolean }) => p.default !== undefined);
  return props.map((p: { name: string; default?: string }) => ({ name: c.name, id, prop: p.name, value: p.default! }));
});
console.log(jobs.length, 'varsayılan', JSON.stringify([...new Set(jobs.map((j) => j.value))].slice(0, 40)));
const clean = (html: string) => html.replace(/_r_[\w]+_|react-aria[\w:.-]+|:r\w+:/g, 'ID').replace(/ style=""/g, '');
let done = 0;
const workers = Array.from({ length: 3 }, async () => {
  const page = await browser.newPage({ viewport: { width: 900, height: 800 }, reducedMotion: 'reduce' });
  let last = '';
  let plain = '';
  for (let job = jobs.shift(); job; job = jobs.shift()) {
    const raw = job.value.replace(/^'|'$/g, '');
    if (!/^[\w.-]+$/.test(raw)) { console.log('ATLA', job.name, job.prop, job.value); continue; }
    const read = async (args: string) => {
      await page.goto(`${base}/iframe.html?id=${job.id}&viewMode=story${args}&globals=theme:light;motion:reduce`, { waitUntil: 'load' });
      await page.waitForFunction(() => (document.querySelector('#storybook-root')?.textContent ?? '') !== '' || document.querySelector('#storybook-root svg, #storybook-root img'), null, { timeout: 15000 }).catch(() => {});
      await page.waitForTimeout(500);
      return clean(await page.evaluate(() => document.querySelector('#storybook-root')!.innerHTML));
    };
    if (last !== job.id) { plain = await read(''); last = job.id; }
    const value = raw === 'true' ? '!true' : raw === 'false' ? '!false' : raw;
    const given = await read(`&args=${job.prop}:${value}`);
    done++;
    if (given !== plain) {
      let at = 0; while (given[at] === plain[at]) at++;
      console.log('FARK', job.name, job.prop, raw, '\n   yok :', plain.slice(Math.max(0, at - 50), at + 110), '\n   var :', given.slice(Math.max(0, at - 50), at + 110));
    }
  }
});
await Promise.all(workers);
console.log(done, 'karşılaştırıldı');
await browser.close();
process.exit(0);
