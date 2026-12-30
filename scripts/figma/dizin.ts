// Dosyanın sayfa ağacını ve giriş sayfalarını üretir: node scripts/figma/dizin.ts [--agac]
// `--agac` yalnızca sayfa sırasını yazar (`calistir/agac.js` verisi); verilmezse dizin yükü hazırlanır.
import { readFileSync } from 'node:fs';
import { root, writePayload } from './yuk.ts';

const read = (file: string) => JSON.parse(readFileSync(new URL(file, root), 'utf8')) as unknown;
const { components } = read('docs/bilesen-matrisi.json') as { components: { name: string; group: string }[] };
const { version } = read('docs/yayin.json') as { version: string };
const groups = new Map<string, string[]>();
for (const { name, group } of components) groups.set(group, [...(groups.get(group) ?? []), name]);
/** Grup sayfasının adı numaralıdır: `Form` hem grup hem bileşen adıdır. */
const numbered = [...groups].map(([group, names], i) => ({ title: group, page: `${String(i + 1).padStart(2, '0')} ${group}`, names: names.sort((a, b) => a.localeCompare(b, 'en')) }));

const foundations = ['İlkeler', 'Renk', 'Koyu mod', 'Yazı', 'Boşluk ve boyut', 'Hareket', 'Ses ve titreşim', 'Dil', 'Erişilebilirlik', 'Ekran okuyucu denetimi', 'Performans', 'Tokenlar', 'Harita'];
const screens = ['Karşılama', 'Soru', 'Doğru ve henüz değil', 'Konuşma', 'Oyunlar', 'Gün sonu', 'Pasaport', 'Ayarlar', 'Aile hesabı', 'Ebeveyn raporu', 'Öğretmen paneli', 'Sınıf sayfası', 'Sınıf formu'].map((name) => `Ekran: ${name}`);
const assets = ['İkonlar', 'Tofy', 'Çizimler', 'Hareketler'];
const helpers = ['Belge parçaları', 'Deneme alanı', 'Katkı'];

/** Sayfa sırası. `null` ayraçtır, girintili ad bölüm başlığının altındadır. */
export const tree: (string | null)[] = [
  'Kapak', 'Dosya rehberi', 'TofyGo Design System', 'Değişiklik günlüğü', null,
  'TEMELLER', ...foundations.map((x) => `   ↳ ${x}`), null,
  'BİLEŞENLER', ...numbered.flatMap(({ page, names }) => [page, ...names.map((x) => `   ↳ ${x}`)]), null,
  'EKRANLAR', ...screens.map((x) => `   ↳ ${x}`), null,
  'VARLIKLAR', ...assets.map((x) => `   ↳ ${x}`), null,
  'YARDIMCILAR', ...helpers.map((x) => `   ↳ ${x}`),
];

// Günlük: sürüm notlarından (docs/surum-notu.md ve etiketlerdeki hâlleri). Cümleler oradan alınır.
const log = (JSON.parse(readFileSync(new URL('docs/figma/gunluk.json', root), 'utf8')) as { rows: string[][] }).rows;
const data = {
  limit: 32_000,
  cover: ['Bileşenler, tokenlar, ikonlar ve Tofy', `Sürüm ${version}`],
  steps: [
    'Bileşeni Assets panelinden sürükleyin. Adı koddaki adla aynıdır.',
    'Görünüşünü sağ paneldeki özelliklerden seçin. Kopyayı bileşeninden ayırmayın.',
    'Rengi, boşluğu ve köşeyi değişkenden, yazıyı yazı stilinden seçin.',
    'Koyu tema için çerçevenin “2 Renk” modunu Koyu yapın.',
    'Telefon ekranını 390, öğretmen ekranını 1280 piksel genişlikte çizin.',
    'Kuralları, ölçüleri ve kodu varyant tablosunun altındaki belgede bulursunuz.',
    'Denemelerinizi Deneme alanı sayfasında yapın.',
  ],
  sections: [
    { title: 'Temeller', names: foundations },
    ...numbered.map(({ title, names }) => ({ title, names })),
    { title: 'Ekranlar', names: screens },
    { title: 'Varlıklar', names: assets },
    { title: 'Yardımcılar', names: helpers },
  ],
  log,
  notes: {
    ...Object.fromEntries(numbered.map(({ page, names }) => [page, names.join(', ')])),
    Hareketler: 'Tofy’nin ve pati izinin hareketli önizlemeleri. Üründe .lottie kullanılır.',
    'Belge parçaları': 'Bu dosyadaki paftaların başlığı, altlığı ve etiketi. Yayımlanmaz.',
    'Deneme alanı': 'Boş sayfa. Denemelerinizi burada yapın.',
  } as Record<string, string>,
  pages: [
    { page: 'Kapak', kind: 'kapak' },
    { page: 'Dosya rehberi', kind: 'rehber' },
    { page: 'Değişiklik günlüğü', kind: 'gunluk' },
    { page: 'TEMELLER', kind: 'liste', title: 'Temeller', text: 'Bütün bileşenlerin dayandığı kurallar ve değerler.', names: foundations },
    { page: 'BİLEŞENLER', kind: 'liste', title: 'Bileşenler', text: `${components.length} bileşen, ${numbered.length} grup. Grup adına tıklayınca küçük resimli dizini açılır.`, names: numbered.map(({ page }) => page) },
    ...numbered.map(({ page, title, names }) => ({ page, kind: 'kartlar', title, names })),
    { page: 'EKRANLAR', kind: 'liste', title: 'Ekranlar', text: 'Bileşenlerle kurulmuş örnek ekranlar.', names: screens },
    { page: 'VARLIKLAR', kind: 'liste', title: 'Varlıklar', text: 'İkonlar, çizimler ve hareketler.', names: assets },
    { page: 'YARDIMCILAR', kind: 'liste', title: 'Yardımcılar', text: 'Dosyanın kendi parçaları ve çalışma alanı.', names: helpers },
  ],
};
if (process.argv.includes('--agac')) console.log(JSON.stringify(tree));
else {
  const { bytes, files } = writePayload('dizin', ['pafta', 'dizin'], data);
  console.log(`${data.pages.length} sayfa, ${log.length} günlük satırı, ${Math.round(bytes / 1024)} KB, ${files.length} dosya`);
}
