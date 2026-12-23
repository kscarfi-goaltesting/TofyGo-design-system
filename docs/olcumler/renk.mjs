// docs/decisions/0007 içindeki renk sayılarını yeniden hesaplar: node docs/olcumler/renk.mjs
// Kontrast WCAG 2.2 formülüdür. Renk körlüğü: Machado 2009, tam şiddet. Fark: OKLab, 100 ölçeği.
const lin = (c) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const rgb = (h) => [1, 3, 5].map((i) => lin(parseInt(h.slice(i, i + 2), 16)));
const Y = (h) => rgb(h).reduce((t, v, i) => t + v * [0.2126, 0.7152, 0.0722][i], 0);
export const oran = (a, b) => { const [x, y] = [Y(a), Y(b)]; return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const lab = ([r, g, b]) => {
  const [l, m, s] = [0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b, 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b, 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b].map(Math.cbrt);
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s];
};
const GOZ = {
  normal: [[1, 0, 0], [0, 1, 0], [0, 0, 1]],
  protanopi: [[0.152286, 1.052583, -0.204868], [0.114503, 0.786281, 0.099216], [-0.003882, -0.048116, 1.051998]],
  döteranopi: [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.01182, 0.04294, 0.968881]],
  tritanopi: [[1.255528, -0.076749, -0.178779], [-0.078411, 0.930809, 0.147602], [0.004733, 0.691367, 0.3039]],
};
const gor = (h, m) => m.map((s) => Math.min(1, Math.max(0, s.reduce((t, k, i) => t + k * rgb(h)[i], 0))));
const fark = (a, b, m) => { const [x, y] = [lab(gor(a, m)), lab(gor(b, m))]; return (100 * Math.hypot(...x.map((v, i) => v - y[i]))).toFixed(1); };

// Zemin diye tanımlanan sekiz açık renk. `#D7CBF7` markada çizgi rengidir, burada yer almaz.
const ACIK = { beyaz: '#FFFFFF', morning: '#F7F5FF', paper: '#FFF4E0', 'lila 1': '#EFE8FB', 'lila 2': '#E3DDFC', 'açık sarı': '#FFECB3', 'açık yeşil': '#C8F0D0', 'açık mercan': '#FFD4CC' };
const KOYU = { zemin: '#241640', kart: '#2F1D52', yükseltilmiş: '#3A2462', katman: '#4A3175' };
const satir = (ad, renk, zeminler) => { const o = Object.entries(zeminler).map(([n, z]) => [n, oran(renk, z)]); console.log(ad.padEnd(34), renk, ' ', o.map(([n, v]) => `${n} ${v.toFixed(2)}`).join(' · '), o.length > 2 ? `| en az ${Math.min(...o.map((x) => x[1])).toFixed(2)}` : ''); };
console.log('BUGÜNKÜ DEĞERLER (görev dosyası, 7. bölüm)');
satir('Şık ve giriş alanı kenarı', '#D7CBF7', { beyaz: '#FFFFFF' });
satir('Henüz değil kenarı', '#FFD966', { 'açık sarı': '#FFECB3' });
satir('Doğru kenarı', '#57B269', { 'açık yeşil': '#C8F0D0' });
satir('Passport', '#8350DA', { 'Night Train': '#3A2462' });
console.log('\nAÇIK ZEMİNLER');
satir('Görev dosyasındaki kenar', '#8E74C4', ACIK);
satir('Seçilen kenar', '#8066B4', { ...ACIK, 'Street Light': '#FFD966' });
satir('Henüz değil', '#765E04', { 'açık sarı': '#FFECB3', 'Street Light': '#FFD966', beyaz: '#FFFFFF' });
satir('Doğru', '#2F6B3B', { 'açık yeşil': '#C8F0D0', beyaz: '#FFFFFF' });
satir('Bilgi: Passport ikon', '#8350DA', { 'lila 2': '#E3DDFC' });
satir('Çubuk: Passport dolu, boş kısım', '#8350DA', { 'lila 3': '#D7CBF7' });
satir('Odak halkası: Night Train', '#3A2462', ACIK);
for (const [ad, c] of [['critical: Night Train', '#3A2462'], ['critical: mürdüm', '#7A1F4B'], ['critical: koyu Reef', '#B4382A']]) satir(ad + ', beyaz metin', c, { beyaz: '#FFFFFF' });
console.log('\nKOYU ZEMİNLER');
satir('Kenar', '#9C86CC', KOYU);
satir('Ana metin', '#F7F5FF', KOYU);
satir('Yardımcı metin', '#D7CBF7', KOYU);
satir('Dusk metin, ikon, dolu çubuk', '#B596E9', KOYU);
satir('Çubuk: Dusk dolu, boş kısım', '#B596E9', { 'koyu lila': '#5B4386' });
satir('Doğru kenarı ve ikonu', '#57B269', KOYU);
satir('Henüz değil kenarı ve ikonu', '#FFD966', KOYU);
satir('Odak halkası', '#FFD966', { ...KOYU, Passport: '#8350DA' });
satir('critical: Morning, Night metin', '#F7F5FF', { 'Night Train': '#3A2462' });
satir('Markanın soluk metni', '#5F5180', KOYU);
console.log('\nKOYUDA KAYBOLANLAR');
satir('Night Train', '#3A2462', KOYU);
satir('Koyu yeşil', '#2F6B3B', KOYU);
satir('Koyu sarı', '#765E04', KOYU);
satir('Passport', '#8350DA', KOYU);
const k = Object.values(KOYU);
console.log('Komşu koyu yüzeyler'.padEnd(43), k.slice(1).map((z, i) => oran(z, k[i]).toFixed(2)).join(' · '));
console.log('\nAÇIK ZEMİNLER ARASINDAKİ FARK');
const kart = ['açık yeşil', 'açık mercan', 'açık sarı', 'lila 2'];
for (const [ad, m] of Object.entries(GOZ)) console.log(ad.padEnd(12), kart.flatMap((a, i) => kart.slice(i + 1).map((b) => `${a} / ${b} ${fark(ACIK[a], ACIK[b], m)}`)).join(' · '));
