// İç içe modlarda "en yakın mod kazanır" kuralını hangi CSS tekniği sağlıyor? Sonuç: docs/decisions/0003-token-mimarisi.md
// Çalıştırmak için Playwright ve Chromium gerekir: NODE_PATH=$(npm root -g) node docs/olcumler/ic-ice-mod.mjs
// Kök her zaman üç modu da açıkça yazar (12 kök: tema light, dark, auto × kontrast × kitle).
// İçinde iki katman var, her katman her ekseni boş bırakabilir ya da değiştirebilir (36 × 36). Hepsi, sistem açıkken ve koyuyken ayrı denenir.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = { 'light normal': 'rgb(1, 1, 1)', 'dark normal': 'rgb(2, 2, 2)', 'light high': 'rgb(3, 3, 3)', 'dark high': 'rgb(4, 4, 4)' };
const BOY = { child: 56, adult: 48 };
const bilesen = '--tg-button-fill:var(--tg-fill-primary);--tg-button-height:var(--tg-control-height);';
const SINIR = ':root,[data-theme],[data-contrast],[data-audience]';
// `auto`, sistemin seçtiği temadır: aynı kural, medya sorgusunun içinde bir kez daha yazılır.
const oto = (yaz) => ['light', 'dark'].map((s) => `@media (prefers-color-scheme:${s}){${yaz(s)}}`).join('');
const ikili = (t, c, deger) => `[data-theme=${t}][data-contrast=${c}],[data-theme=${t}] [data-contrast=${c}],[data-contrast=${c}] [data-theme=${t}]{--tg-fill-primary:${R[`${deger} ${c}`]}}`;
const boy = '[data-audience=child]{--tg-control-height:56px}[data-audience=adult]{--tg-control-height:48px}';
const K = ['normal', 'high'];
const birlesim = K.map((c) => ikili('light', c, 'light') + ikili('dark', c, 'dark')).join('') + oto((s) => K.map((c) => ikili('auto', c, s)).join('')) + boy;
const anahtar = { light: '--tg-l:initial;--tg-d: ;', dark: '--tg-l: ;--tg-d:initial;' };
const TEKNIK = {
  'birleşim seçicileri, bileşen tokenı yalnızca kökte': `${birlesim}.kok{${bilesen}}`,
  'birleşim seçicileri, bileşen tokenı her sınırda': `${birlesim}${SINIR}{${bilesen}}`,
  'bağımsız anahtarlar': `[data-theme=light]{${anahtar.light}}[data-theme=dark]{${anahtar.dark}}${oto((s) => `[data-theme=auto]{${anahtar[s]}}`)}[data-contrast=normal]{--tg-n:initial;--tg-h: ;}[data-contrast=high]{--tg-n: ;--tg-h:initial}${boy}
    ${SINIR}{--tg-fill-primary:var(--tg-n,var(--tg-l,${R['light normal']}) var(--tg-d,${R['dark normal']})) var(--tg-h,var(--tg-l,${R['light high']}) var(--tg-d,${R['dark high']}));${bilesen}}`,
  'light-dark()': `[data-theme=light]{color-scheme:light}[data-theme=dark]{color-scheme:dark}[data-theme=auto]{color-scheme:light dark}[data-contrast=normal]{--tg-fill-primary:light-dark(${R['light normal']},${R['dark normal']})}[data-contrast=high]{--tg-fill-primary:light-dark(${R['light high']},${R['dark high']})}${boy}${SINIR}{${bilesen}}`,
};
const kat = []; for (const t of [null, 'light', 'dark', 'auto']) for (const c of [null, ...K]) for (const a of [null, 'child', 'adult']) kat.push({ t, c, a });
const oz = (s) => [s.t && `data-theme=${s.t}`, s.c && `data-contrast=${s.c}`, s.a && `data-audience=${s.a}`].filter(Boolean).join(' ');
const durum = [];
for (const k of kat.filter((s) => s.t && s.c && s.a)) for (const x of kat) for (const y of kat) {
  const al = (e) => y[e] ?? x[e] ?? k[e];
  durum.push({ html: `<div class=kok ${oz(k)}><div ${oz(x)}><div ${oz(y)}><i></i></div></div></div>`, t: al('t'), c: al('c'), boy: BOY[al('a')], ad: `${oz(k)} > ${oz(x) || '-'} > ${oz(y) || '-'}` });
}
const html = durum.map((d) => d.html).join('');
const b = await chromium.launch();
console.log('Chromium', b.version(), '| yerleşim', durum.length, '× 2 sistem teması =', durum.length * 2);
const satirlar = await Promise.all(Object.entries(TEKNIK).map(async ([ad, css]) => {
  const p = await b.newPage(); const yanlis = [];
  await p.setContent(`<!doctype html><style>${css} i{display:block;background:var(--tg-button-fill);height:var(--tg-button-height)}</style>${html}`);
  for (const sistem of ['light', 'dark']) {
    await p.emulateMedia({ colorScheme: sistem });
    const s = await p.$$eval('i', (es) => es.map((e) => { const c = getComputedStyle(e); return [c.backgroundColor, parseFloat(c.height)]; }));
    durum.forEach((d, i) => { if (s[i][0] !== R[`${d.t === 'auto' ? sistem : d.t} ${d.c}`] || s[i][1] !== d.boy) yanlis.push(`sistem ${sistem}: ${d.ad}`); });
  }
  return `${String(yanlis.length).padStart(6)} yanlış | ${ad}${yanlis.length ? ` | örnek: ${yanlis[Math.floor(yanlis.length / 2)]}` : ''}`;
}));
console.log(satirlar.join('\n'));
await b.close();
