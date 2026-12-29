// docs/bilesen-matrisi.json dosyasını okunur tabloya çevirir ve görev dosyasıyla karşılaştırır.
//   node scripts/matris.mjs          tabloyu yazar
//   node scripts/matris.mjs --check  yalnızca denetler, fark varsa hata verir
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const root = new URL('../docs/', import.meta.url);
const read = (f) => readFileSync(new URL(f, root), 'utf8');
const { components } = JSON.parse(read('bilesen-matrisi.json'));
const problems = [];

// 1. Görev dosyasının 9. bölümündeki adlar
const section = read('BRIEF.md').split(/^## 9\. /m)[1].split(/^## 10\. /m)[0];
const names = (text) => text.replace(/\.\s*$/, '').split(',').map((s) => s.trim()).filter(Boolean);
const lineOf = (mark) => section.split('\n').find((l) => l.startsWith(`**${mark}.`)).replace(/^\*\*.*?\*\*\s*/, '');
const [general, nativeOnly] = lineOf('C').split(/\.\s*Native için ayrıca:\s*/);
const dTable = section.split('**D.')[1].split('\n').filter((l) => /^\| (?!Grup|---)/.test(l));
const brief = {
  A: names(lineOf('A')),
  C: names(general),
  'C-native': names(nativeOnly),
  D: dTable.flatMap((l) => names(l.split('|')[2])),
};
// E: görev dosyasında adı geçmeyen, ekranlar kurulurken gereken parçalar. Gerekçesi satırındadır.
const extra = components.filter((c) => c.list === 'E');
const lists = [...Object.keys(brief), 'E'];
/** Görev dosyasında adı geçen, sonra istek üzerine kaldırılan parçalar: docs/decisions/0022. */
const removed = ['CityWindow'];
for (const c of components) if (!lists.includes(c.list)) problems.push(`${c.name}: "${c.list}" diye bir liste yok`);
for (const [list, wanted] of Object.entries(brief)) {
  const have = components.filter((c) => c.list === list).map((c) => c.name);
  for (const n of wanted) if (!removed.includes(n) && !have.includes(n)) problems.push(`${list}: ${n} matriste yok`);
  for (const n of have) if (!wanted.includes(n)) problems.push(`${list}: ${n} görev dosyasında yok`);
}

// 2. Satır kuralları
const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'];
const LAYERS = { base: 'Temel', composite: 'Birleşik', product: 'Ürün' };
const seen = new Set();
for (const c of components) {
  if (seen.has(c.name)) problems.push(`${c.name}: iki kez yazılmış`);
  seen.add(c.name);
  for (const f of ['list', 'group', 'layer', 'audience', 'sizes', 'states', 'motion', 'note']) if (c[f] === undefined || c[f] === '') problems.push(`${c.name}: ${f} boş`);
  if (!LAYERS[c.layer]) problems.push(`${c.name}: "${c.layer}" diye bir katman yok`);
  if (!c.audience.length || c.audience.some((x) => !['child', 'adult'].includes(x))) problems.push(`${c.name}: kitle hatalı`);
  if (c.sizes.includes('xs') && !c.audience.includes('adult')) problems.push(`${c.name}: xs yalnızca adult içindir`);
  if (c.shapes !== undefined && c.shapes.join() !== 'rounded,pill') problems.push(`${c.name}: biçim "rounded" ve "pill" olur`);
  const order = c.sizes.filter((s) => SIZES.includes(s)).map((s) => SIZES.indexOf(s));
  if (order.some((n, i) => i && n < order[i - 1])) problems.push(`${c.name}: boy sırası bozuk`);
  const platform = `${c.web ? 'web' : ''}${c.native ? 'native' : ''}`;
  const expected = c.list === 'C-native' && c.name !== 'SafeAreaScreen' ? 'native' : c.name === 'SkipLink' ? 'web' : 'webnative';
  if (platform !== expected) problems.push(`${c.name}: platform ${platform || 'yok'}, beklenen ${expected}`);
}

// 3. Tablo
const AUD = { child: 'Çocuk', adult: 'Yetişkin' };
const aud = (c) => c.audience.map((x) => AUD[x]).join(', ');
const size = (c) => c.sizes.map((s) => (s === 'xs' && c.audience.includes('child') ? 'xs*' : s)).join(', ') || '-';
const count = (f) => components.filter(f).length;
const groups = [...new Set(components.map((c) => c.group))];
const md = `# Bileşen matrisi

> Bu tablo \`docs/bilesen-matrisi.json\` dosyasından üretilir. Elle değiştirme: JSON'u düzenle, sonra \`node scripts/matris.mjs\` çalıştır.

| Liste | Bileşen |
|---|---|
| A. Leeward'daki genel bileşenler | ${brief.A.length} |
| C. Eksik genel bileşenler | ${brief.C.length} |
| C. Yalnızca native | ${brief['C-native'].length} |
| D. TofyGo'ya özgü | ${brief.D.length} |
| E. Ekranlar için eklediklerimiz | ${extra.length} |
| **Toplam** | **${components.length}** |

Web'de ${count((c) => c.web)}, native'de ${count((c) => c.native)} bileşen var. ${Object.entries(LAYERS).map(([layer, name]) => `${name}: ${count((c) => c.layer === layer)}`).join(', ')}.

**Nasıl okunur**

- **Katman** kimin kimi kullanabileceğini söyler: birleşik bileşen temelden, ürün bileşeni ikisinden kurulur. Ters yönde içe aktarma testte düşer.
- **Web ve Native** sütunu bileşenin neyin üstüne kurulduğunu söyler. "Davranış katmanı" [karar 0004](decisions/0004-web-davranis-katmani.md) ile seçilen kütüphanedir.
- **xs*** yalnızca yetişkin modunda, masaüstü tablo ve araç çubuğunda kullanılır.
- **Biçim** kontrolün köşesidir ([karar 0017](decisions/0017-hap-bicim.md)). Varsayılanını marka seçer. "-" yazan bileşenin tek köşesi vardır.
- **Durumlar** varsayılan hâlin dışındakilerdir. \`not-yet\`, başka sistemlerdeki hata durumunun yerini tutar.
- **Hareket** sütunundaki eğriler ve bütçeler [görev dosyasının](BRIEF.md) 10. ve 11. bölümünden gelir. Parmak, yol, bekleme ve pencere süreleri (340, 110, 170, 480 ve 3000 ms) marka belgelerindendir. "Yok" yazan bileşen kıpırdamaz.

${groups
  .map(
    (g) => `## ${g}

| Bileşen | Katman | Web | Native | Kitle | Boylar | Biçim | Durumlar | Hareket | Not |
|---|---|---|---|---|---|---|---|---|---|
${components
  .filter((c) => c.group === g)
  .map((c) => `| **${c.name}** | ${LAYERS[c.layer]} | ${c.web ?? 'Yok'} | ${c.native ?? 'Yok'} | ${aud(c)} | ${size(c)} | ${c.shapes?.join(', ') ?? '-'} | ${c.states.join(', ') || '-'} | ${c.motion} | ${c.note} |`)
  .join('\n')}
`,
  )
  .join('\n')}`;

const file = new URL('bilesen-matrisi.md', root);
if (process.argv.includes('--check')) {
  if (!existsSync(file) || readFileSync(file, 'utf8') !== md) problems.push('docs/bilesen-matrisi.md güncel değil: node scripts/matris.mjs');
} else if (!problems.length) writeFileSync(file, md);

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`${components.length - extra.length} bileşen görev dosyasıyla birebir, ${extra.length} ek. Web ${count((c) => c.web)}, native ${count((c) => c.native)}.`);
