import { launch, ctx, B, OUT, sleep } from './lib.mjs';
const b = await launch();
try {
  const c = await ctx(b, 1280, 800);
  const p = await c.newPage();
  await p.goto(B + '/', { waitUntil: 'load' }); await sleep(500);
  await p.keyboard.press('/'); await sleep(600);
  const inp = p.locator('dialog[open] input, [role=dialog] input, input[type=search]').first();
  const words = ['modal','pencere','dropdown','select','input','metin alanı','toggle','anahtar','loading','yükleniyor','bekleme','progress','ilerleme','radio','snackbar','bildirim','toast','tablo','grafik','chart','rozet','etiket','avatar','navbar','menü','sekme','slider','kaydırıcı','upload','dosya','spacing','boşluk','radius','köşe','renk','mor','purple','#8250da','8250DA','sarı','font','baloo','tipografi','yazı','dark','karanlık','koyu mod','erişilebilirlik','a11y','kontrast','klavye','figma','npm','kurulum','install','token','primary','surface','action','--ds','color','anlamsal','gölge','shadow','kilit','can','sıralama','seri','streak','damga','stamp','pasaport','tofy','ayı','mascot','maskot','ikon','icon','ses','müzik','video','rapor','ebeveyn','öğretmen','quiz','soru','cevap','yanlış','sürüm','changelog','katkı','lisans','react native','expo','ios','android','tailwind','css','animasyon','motion','hareket','marka','brand','storybook','harita','hata','error','boş durum','empty','404','kart','kaydır','carousel','accordion','akordeon'];
  const none = [], res = {};
  for (const w of words) {
    await inp.fill(w); await sleep(140);
    const r = await p.evaluate(() => { const d = document.querySelector('dialog[open]') || document.querySelector('[role=dialog]'); return [...d.querySelectorAll('a,[role=option]')].map((x) => (x.querySelector('strong,b,.ara__ad')?.textContent || x.innerText.split('\n')[0]).trim()); });
    res[w] = r; if (!r.length) none.push(w);
  }
  console.log('sonuçsuz', none.length, '/', words.length, none.join(', '));
  for (const [k, v] of Object.entries(res)) if (v.length) console.log(k.padEnd(18), v.length, v.slice(0, 4).join(' · '));
} finally { await b.close(); }
