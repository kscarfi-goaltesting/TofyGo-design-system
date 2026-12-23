// İç içe modlarda "en yakın mod kazanır" kuralını hangi CSS tekniği sağlıyor? Sonuç: docs/decisions/0003-token-mimarisi.md
// Çalıştırmak için Playwright ve Chromium gerekir: NODE_PATH=$(npm root -g) node docs/olcumler/ic-ice-mod.mjs
// Üç deneme var, hepsi sistem açıkken ve koyuyken ayrı koşar:
//   A  kök üç ekseni de yazar (12 kök: tema light, dark, auto × kontrast × kitle), içinde iki katman (36 × 36)
//   B  aynısı, içinde üç katman (6 kök × 12 × 12 × 12; kitle ekseni bırakıldı)
//   C  kök bir ekseni yazmayabilir (36 kök × 36); beklenen varsayılan light, normal, child
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const R = { 'light normal': 'rgb(1, 1, 1)', 'dark normal': 'rgb(2, 2, 2)', 'light high': 'rgb(3, 3, 3)', 'dark high': 'rgb(4, 4, 4)' };
const BOY = { child: 56, adult: 48 }, K = ['normal', 'high'];
const bilesen = '--tg-button-fill:var(--tg-fill-primary);--tg-button-height:var(--tg-control-height);';
const SINIR = ':root,[data-theme],[data-contrast],[data-audience]';
const boy = '[data-audience=child]{--tg-control-height:56px}[data-audience=adult]{--tg-control-height:48px}';
// `auto`, sistemin seçtiği temadır: aynı kural, medya sorgusunun içinde bir kez daha yazılır.
const oto = (yaz) => ['light', 'dark'].map((s) => `@media (prefers-color-scheme:${s}){${yaz(s)}}`).join('');

// Alışılmış yol: tema ve kontrastın her birleşimi için bir seçici.
const deger = (t, c) => `{--tg-fill-primary:${R[`${t} ${c}`]}}`;
const birlesim = (sec) => K.map((c) => sec('light', c) + deger('light', c) + sec('dark', c) + deger('dark', c)).join('') + oto((s) => K.map((c) => sec('auto', c) + deger(s, c)).join('')) + boy;
const basit = (t, c) => `[data-theme=${t}][data-contrast=${c}],[data-theme=${t}] [data-contrast=${c}],[data-contrast=${c}] [data-theme=${t}]`;
const oncelikli = (t, c) => `[data-theme=${t}][data-contrast=${c}][data-theme],[data-theme=${t}] [data-contrast=${c}],[data-contrast=${c}] [data-theme=${t}]`;
const ucBasamak = (t, c) => [`[data-theme=${t}][data-contrast=${c}][data-theme][data-theme]`, `[data-theme=${t}] [data-contrast=${c}]:not([data-theme])`, `[data-contrast=${c}] [data-theme=${t}]:not([data-contrast])`, `[data-theme] [data-theme=${t}] [data-contrast=${c}]:not([data-theme])`, `[data-contrast] [data-contrast=${c}] [data-theme=${t}]:not([data-contrast])`].join(',');

// Seçilen yol: her eksenin kendi anahtarı. `initial` açık, tek boşluk kapalı demektir; derleme o boşluğu silmemelidir.
const ANAHTAR = { light: '--tg-l:initial;--tg-d: ;', dark: '--tg-l: ;--tg-d:initial;', normal: '--tg-n:initial;--tg-h: ;', high: '--tg-n: ;--tg-h:initial;' };
const anahtarlar = (kok) => `${kok}[data-theme=light]{${ANAHTAR.light}}[data-theme=dark]{${ANAHTAR.dark}}${oto((s) => `[data-theme=auto]{${ANAHTAR[s]}}`)}${K.map((c) => `[data-contrast=${c}]{${ANAHTAR[c]}}`).join('')}${boy}
  ${SINIR}{--tg-fill-primary:var(--tg-n,var(--tg-l,${R['light normal']}) var(--tg-d,${R['dark normal']})) var(--tg-h,var(--tg-l,${R['light high']}) var(--tg-d,${R['dark high']}));${bilesen}}`;
const varsayilan = `:root{${ANAHTAR.light}${ANAHTAR.normal}--tg-control-height:56px}`;

const TEKNIK = {
  'birleşim seçicileri, bileşen tokenı yalnızca kökte': `${birlesim(basit)}.kok{${bilesen}}`,
  'birleşim seçicileri, bileşen tokenı her sınırda': `${birlesim(basit)}${SINIR}{${bilesen}}`,
  '  + aynı öğedeki iki öznitelik öncelikli': `${birlesim(oncelikli)}${SINIR}{${bilesen}}`,
  '  + üç basamaklı seçiciler': `${birlesim(ucBasamak)}${SINIR}{${bilesen}}`,
  'light-dark()': `[data-theme=light]{color-scheme:light}[data-theme=dark]{color-scheme:dark}[data-theme=auto]{color-scheme:light dark}${K.map((c) => `[data-contrast=${c}]{--tg-fill-primary:light-dark(${R[`light ${c}`]},${R[`dark ${c}`]})}`).join('')}${boy}${SINIR}{${bilesen}}`,
  'bağımsız anahtarlar': anahtarlar(varsayilan),
};

const kat = []; for (const t of [null, 'light', 'dark', 'auto']) for (const c of [null, ...K]) for (const a of [null, 'child', 'adult']) kat.push({ t, c, a });
const oz = (s) => [s.t && `data-theme=${s.t}`, s.c && `data-contrast=${s.c}`, s.a && `data-audience=${s.a}`].filter(Boolean).join(' ');
const yerlesim = (zincir, ek = '') => {
  const son = (e, v) => zincir.reduce((o, s) => s[e] ?? o, v);
  return { html: zincir.reduceRight((ic, s, i) => `<div ${i ? '' : `class=kok ${ek} `}${oz(s)}>${ic}</div>`, '<i></i>'), t: son('t', 'light'), c: son('c', 'normal'), boy: BOY[son('a', 'child')], ad: zincir.map((s) => oz(s) || '-').join(' > ') };
};
const tamKok = kat.filter((s) => s.t && s.c && s.a), iki = kat.filter((s) => !s.a);
const A = tamKok.flatMap((k) => kat.flatMap((x) => kat.map((y) => yerlesim([k, x, y]))));
const B = iki.filter((s) => s.t && s.c).flatMap((k) => iki.flatMap((x) => iki.flatMap((y) => iki.map((z) => yerlesim([k, x, y, z], 'data-audience=child')))));
const C = kat.flatMap((k) => kat.map((x) => yerlesim([k, x])));

const b = await chromium.launch();
const olc = async (css, liste) => {
  const p = await b.newPage(); const yanlis = []; let bos = 0;
  await p.setContent(`<!doctype html><style>${css} i{display:block;background:var(--tg-button-fill);height:var(--tg-button-height)}</style>${liste.map((d) => d.html).join('')}`);
  for (const sistem of ['light', 'dark']) {
    await p.emulateMedia({ colorScheme: sistem });
    const s = await p.$$eval('i', (es) => es.map((e) => { const c = getComputedStyle(e); return [c.backgroundColor, parseFloat(c.height)]; }));
    liste.forEach((d, i) => { if (s[i][0] === 'rgba(0, 0, 0, 0)') bos++; if (s[i][0] !== R[`${d.t === 'auto' ? sistem : d.t} ${d.c}`] || s[i][1] !== d.boy) yanlis.push(`sistem ${sistem}: ${d.ad}`); });
  }
  await p.close();
  return { yanlis, bos };
};
console.log('Chromium', b.version());
for (const [baslik, liste] of [['A. İki iç katman', A], ['B. Üç iç katman', B]]) {
  const sonuc = await Promise.all(Object.entries(TEKNIK).map(async ([ad, css]) => { const { yanlis } = await olc(css, liste); return `${String(yanlis.length).padStart(7)} yanlış | ${ad}${yanlis.length ? ` | örnek: ${yanlis[yanlis.length >> 1]}` : ''}`; }));
  console.log(`\n${baslik}: ${liste.length} yerleşim × 2 sistem teması = ${liste.length * 2} deneme\n${sonuc.join('\n')}`);
}
console.log(`\nC. Eksik yazılmış kök, bağımsız anahtarlar: ${C.length * 2} deneme`);
for (const [ad, css] of [['kökte varsayılan yok', anahtarlar('')], ['kökte varsayılan var', anahtarlar(varsayilan)]]) { const { yanlis, bos } = await olc(css, C); console.log(`${String(yanlis.length).padStart(7)} yanlış, ${bos} tanesinde renk hiç yok | ${ad}`); }
await b.close();
