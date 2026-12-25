/** Sol menünün sırası, iki Storybook'ta da. Yazılmayanlar alfabe sırasıyla gelir. */
const order: (string | string[])[] = [
  'Başlangıç',
  'Temeller',
  ['İlkeler', 'Renk', 'Koyu mod', 'Yazı', 'Boşluk ve boyut', 'Hareket', 'Tofy', 'İkonlar', 'Çizimler', 'Ses ve titreşim', 'Dil', 'Erişilebilirlik', 'Ekran okuyucu denetimi', 'Performans', 'Tokenlar', 'Harita'],
  'Bileşenler',
  ['Yazı ve düzen', 'Eylem', 'Form', 'Gezinme', 'Açılır katman', 'Veri ve içerik', 'Soru', 'Ses ve konuşma', 'Oyun', 'Yolculuk', 'Tofy', 'Durum', 'Rapor'],
  'Ekranlar',
  ['Karşılama', 'Soru', 'Doğru ve henüz değil', 'Pasaport', 'Ebeveyn raporu', 'Öğretmen paneli'],
  'Katkı',
];

export const storySorts = [{ method: 'alphabetical' as const, order, locales: 'tr' }];
