// Şık grubunda klavye: ok tuşu yalnızca odağı taşır; Boşluk, Enter, fare ve dokunuş cevaptır. Sonuç: docs/decisions/0011-hareket-ve-tofy.md
// Çalıştırmak için Playwright ve Chromium gerekir: NODE_PATH=$(npm root -g) node docs/olcumler/sik-klavyesi.mjs
// Yerel radyo düğmesinde ok tuşu seçer ve `change` gönderir. `yerel` satırı bunu gösterir, kalan satırlar kuralımızı dener.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const SIKLAR = ['a', 'b', 'c', 'd'];
const sayfa = (kural) => `<!doctype html><html lang="tr"><title>Deneme</title><button id="once">önce</button>
<fieldset id="grup"><legend>Örnek soru</legend>${SIKLAR.map((x) => `<label style="display:block;padding:12px"><input type="radio" name="sik" value="${x}">${x}</label>`).join('')}</fieldset><button id="sonra">sonra</button>
<script>
window.cevap = [];
const grup = document.getElementById('grup'), sik = [...grup.querySelectorAll('input')], YON = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 };
grup.addEventListener('change', (e) => window.cevap.push(e.target.value));
if (${kural}) grup.addEventListener('keydown', (e) => {
  const i = sik.indexOf(document.activeElement);
  if (i < 0) return;
  if (YON[e.key]) { e.preventDefault(); sik[(i + YON[e.key] + sik.length) % sik.length].focus(); }
  else if (e.key === 'Enter') { e.preventDefault(); sik[i].click(); }
});
</script></html>`;
const klavye = (...tuslar) => async (p) => { await p.focus('#once'); for (const t of ['Tab', ...tuslar]) await p.keyboard.press(t); };
const DENEMELER = [
  ['yerel: bir ok', false, klavye('ArrowDown'), 'cevap b, odak b'],
  ['kural: iki ok', true, klavye('ArrowDown', 'ArrowDown'), 'cevap yok, odak c'],
  ['kural: iki ok, Boşluk', true, klavye('ArrowDown', 'ArrowDown', 'Space'), 'cevap c, odak c'],
  ['kural: yukarı ok, Enter', true, klavye('ArrowUp', 'Enter'), 'cevap d, odak d'],
  ['kural: bir ok, Tab', true, klavye('ArrowDown', 'Tab'), 'cevap yok, odak sonra'],
  ['kural: fare', true, (p) => p.click('label:nth-of-type(3)'), 'cevap c, odak c'],
  ['kural: dokunuş', true, (p) => p.tap('label:nth-of-type(2)'), 'cevap b, odak b'],
];
const t = await chromium.launch();
console.log('Chromium', t.version());
let hata = 0;
for (const [ad, kural, yap, beklenen] of DENEMELER) {
  const c = await t.newContext({ hasTouch: true }), p = await c.newPage();
  await p.setContent(sayfa(kural));
  await yap(p);
  const cikan = await p.evaluate(() => `cevap ${window.cevap.join(',') || 'yok'}, odak ${document.activeElement.value || document.activeElement.id}`);
  if (cikan !== beklenen) hata++;
  console.log(cikan === beklenen ? 'tamam' : 'HATA ', ad.padEnd(26), cikan, cikan === beklenen ? '' : `(beklenen: ${beklenen})`);
  await c.close();
}
await t.close();
process.exitCode = hata ? 1 : 0;
