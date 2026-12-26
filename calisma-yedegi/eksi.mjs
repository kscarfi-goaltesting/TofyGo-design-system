// Eksi boylu SVG'yi kim çiziyor? node eksi.mjs <taban> <hikâye> <genişlik…>
import { chromium } from '/home/user/tofygo-design-system/node_modules/playwright/index.mjs';
const [, , base, id, ...widths] = process.argv;
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--no-sandbox'] });
await Promise.all((widths.length ? widths : ['390', '320', '1280']).map(async (w) => {
  const p = await b.newPage({ viewport: { width: +w, height: 844 } });
  const seen = [];
  p.on('console', (m) => (m.type() === 'error' || m.text().startsWith('EKSİ')) && seen.push(m.text().slice(0, 900)));
  await p.addInitScript(() => { const old = Element.prototype.setAttribute; Element.prototype.setAttribute = function (n, v) { if ((n === 'width' || n === 'height') && parseFloat(v) < 0) { const chain = []; for (let f = Object.keys(this).filter((k) => k.startsWith('__reactFiber')).map((k) => this[k])[0]; f && chain.length < 14; f = f.return) { const t = f.type; const name = typeof t === 'string' ? t : t?.displayName ?? t?.name ?? t?.render?.name; if (name) chain.push(name); } console.log(`EKSİ ${this.tagName} ${n}=${v} ata=${this.parentElement?.offsetWidth} < ${chain.join(' < ')}`); } return old.call(this, n, v); }; });
  await p.goto(`${base}/iframe.html?id=${id}&viewMode=story`); await p.waitForTimeout(2500);
  for (const width of [320, 768, 390]) { await p.setViewportSize({ width, height: 844 }); await p.waitForTimeout(300); }
  await p.evaluate(() => (document.documentElement.style.fontSize = '200%')); await p.waitForTimeout(500);
  console.log(w, [...new Set(seen)].join('\n   ') || 'temiz'); await p.close();
}));
await b.close();
