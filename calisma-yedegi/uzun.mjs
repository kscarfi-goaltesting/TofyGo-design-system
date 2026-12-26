// node uzun.mjs <web|native> <hikâye,…> [uzun kelime|uzun cümle|99 öğe|boş veri] [--foto klasör]
import { createRequire } from 'node:module';
const { chromium } = createRequire('/home/user/tofygo-design-system/packages/react/package.json')('playwright');
const [platform, list, kind = 'uzun kelime', photo] = process.argv.slice(2);
const base = platform === 'web' ? 'http://127.0.0.1:6006' : 'http://127.0.0.1:6007';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
const queue = list.split(',').map((n) => (n.includes('--') ? n : `${n}--default`)); let bad = 0;
await Promise.all([1, 2, 3, 4].map(async () => {
  const p = await b.newPage({ viewport: { width: 320, height: 800 } }); let err = ''; p.on('pageerror', (e) => (err = e.message.split('\n')[0]));
  for (let id = queue.shift(); id; id = queue.shift()) {
    err = '';
    await p.goto(`${base}/iframe.html?viewMode=story&id=${id}&globals=locale:tr;motion:reduce`); await p.waitForFunction(() => document.querySelector('#storybook-root')?.childElementCount, null, { timeout: 60000 });
    await p.evaluate(async ([storyId, what]) => {
      const { initialArgs } = await window.__STORYBOOK_PREVIEW__.storyStoreValue.loadStory({ storyId });
      const texts = /^(label|title|children|description|message|placeholder|name|text|summary|caption|term|activity|result|hint|note|question|header|time|\w+Label)$/;
      const plain = (v) => typeof v === 'object' && v !== null && Object.getPrototypeOf(v) === Object.prototype && !('$$typeof' in v);
      const next = (key, v) => {
        if (typeof v === 'string' && texts.test(key)) return what === 'uzun cümle' ? 'Kulaklığını takıp cümleyi sonuna kadar dinledikten sonra söylediklerini karşılaştırabilirsin' : what === 'uzun kelime' ? 'Karşılaştıramayabileceklerimizdenmişsinizcesine' : v;
        if (Array.isArray(v) && v.length && v.every(plain)) { if (what === 'boş veri') return []; if (what === '99 öğe') return Array.from({ length: 99 }, (_, i) => { const item = v[i % v.length]; return { ...item, ...Object.fromEntries(['id', 'value'].filter((n) => typeof item[n] === 'string').map((n) => [n, i < v.length ? item[n] : `${item[n]}-${i}`])) }; }); return v.map((item) => next('', item)); }
        return plain(v) ? Object.fromEntries(Object.entries(v).map(([n, own]) => [n, next(n, own)])) : v;
      };
      window.__STORYBOOK_ADDONS_CHANNEL__.emit('updateStoryArgs', { storyId, updatedArgs: Object.fromEntries(Object.entries(initialArgs).map(([k, v]) => [k, next(k, v)])) });
    }, [id, kind]);
    await p.waitForTimeout(600);
    const r = await p.evaluate(() => {
      const extra = document.documentElement.scrollWidth - document.documentElement.clientWidth; const out = [];
      const walk = document.createTreeWalker(document.querySelector('#storybook-root'), NodeFilter.SHOW_TEXT);
      for (let n = walk.nextNode(); n && out.length < 2; n = walk.nextNode()) { const range = document.createRange(); range.selectNodeContents(n); if (![...range.getClientRects()].some((x) => x.right > document.documentElement.clientWidth + 1)) continue;
        const chain = []; for (let e = n.parentElement; e && e.id !== 'storybook-root' && chain.length < 7; e = e.parentElement) { const s = getComputedStyle(e); chain.push(`${(e.getAttribute('class') ?? '').split(' ').find((c) => c.startsWith('tg-')) ?? e.dataset.testid ?? e.tagName.toLowerCase()}[${s.display}${s.display.includes('flex') ? ' ' + s.flexDirection : ''} min:${s.minWidth} shrink:${s.flexShrink} ${s.overflowWrap}${s.whiteSpace !== 'normal' ? ' ' + s.whiteSpace : ''} ${Math.round(e.getBoundingClientRect().width)}]`); }
        out.push(`"${n.textContent.slice(0, 14)}" ` + chain.join(' < ')); }
      return { extra, out }; });
    if (r.extra > 0 || err) { bad++; console.log(`${id} +${r.extra} ${err}\n   ${r.out.join('\n   ')}`); }
    if (photo) await p.screenshot({ path: `${photo}/${platform}-${id}-${kind.replace(' ', '')}.png`, animations: 'disabled' });
  }
}));
console.log(bad ? `${bad} sorunlu` : 'sorun yok'); await b.close();
