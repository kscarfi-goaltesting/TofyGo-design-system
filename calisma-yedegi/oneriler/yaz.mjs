// Kurulan önerilerden sayfanın verisini yazar: src/sayfa/liste.ts.
//   node yaz.mjs            Sıra ve seçim `sira.json`'dan okunur: { sira: [kimlik…], siram: [{ id, neden }], vazgecilenler: [cümle…], metin: { kimlik: { alan: "yeni söz" } } }
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
const S = '/tmp/claude-0/s/845220281294/scratchpad/oneriler/';
const read = (name) => (existsSync(S + name) ? JSON.parse(readFileSync(S + name, 'utf8')) : []);
const all = [...read('kurulan-1.json'), ...read('kurulan-2.json')].flatMap(({ oneriler = [] }) => oneriler);
const { sira, siram, vazgecilenler, metin = {} } = read('sira.json');
const problems = [];
const kept = sira.map((id) => {
  const found = all.find((one) => one.id === id);
  if (!found) { problems.push(`${id}: kurulan öneriler arasında yok`); return undefined; }
  const { ad, ozet, sorun, goruntu, oneri, neden, bedel, klon, yer, etki, kitle, boy, oynar } = { ...found, ...metin[id] };
  return { id, ad, ozet, sorun, goruntu, oneri, neden, bedel, klon, yer, etki, ...(kitle === 'adult' && { kitle }), ...(boy !== 'telefon' && { boy }), ...(oynar && { oynar }) };
}).filter(Boolean);
for (const one of all) if (!sira.includes(one.id) && one.karar === 'kalsın') problems.push(`${one.id}: kalsın dendi ama sırada yok`);
const rank = { yüksek: 0, orta: 1, düşük: 2 };
kept.forEach((one, i) => { if (i && rank[one.etki] < rank[kept[i - 1].etki]) problems.push(`${one.id}: etkisi ${one.etki}, önündeki ${kept[i - 1].id} ${kept[i - 1].etki}`); });
const pictures = readdirSync(S + 'uygulama/public/goruntu');
for (const one of kept) {
  if (!pictures.includes(one.goruntu)) problems.push(`${one.id}: resim yok: ${one.goruntu}`);
  for (const field of ['ad', 'ozet', 'sorun', 'oneri', 'neden', 'bedel', 'klon'])
    for (const sentence of String(one[field]).split(/(?<=[.!?])\s+/)) {
      const words = sentence.split(/\s+/).filter(Boolean).length;
      if (words > 22) problems.push(`${one.id}.${field}: ${words} kelime: ${sentence.slice(0, 80)}`);
      if (/[—–]/.test(sentence)) problems.push(`${one.id}.${field}: uzun çizgi: ${sentence.slice(0, 80)}`);
    }
}
for (const { id, neden } of siram ?? []) if (!sira.includes(id) && !['damga', 'sokak', 'ezgi'].includes(id)) problems.push(`siram: ${id} listede yok (${neden.slice(0, 30)})`);
const show = (value) => JSON.stringify(value, null, 2).replace(/"([a-zA-Z]+)":/g, '$1:').replace(/"((?:[^"\\]|\\.)*)"/g, (whole, text) => (text.includes("'") ? whole : `'${text.replace(/\\"/g, '"')}'`));
writeFileSync(S + 'uygulama/src/sayfa/liste.ts', `// Kurulan önerilerin sözleri. Elle düzeltilir, sırası etkisine göredir.
import type { Oneri } from './veri.ts';

/** Etkisi büyükten küçüğe. Numara sıradan gelir; büyük fikirler ilk üçü alır. */
export const sirali: Omit<Oneri, 'no'>[] = ${show(kept)};

/** Uygulama sıram: öneri kimliği ve nedeni. */
export const siram: { id: string; neden: string }[] = ${show(siram ?? [])};

/** Denenip bırakılanlar, birer satır. */
export const vazgecilenler: string[] = ${show(vazgecilenler ?? [])};
`);
console.log(`${kept.length} öneri yazıldı.`);
console.log(problems.length ? problems.join('\n') : 'Sorun yok.');
