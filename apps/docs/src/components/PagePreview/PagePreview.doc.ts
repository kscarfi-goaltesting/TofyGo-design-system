import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Basılacak kâğıdın ilk yüzünü küçük bir resim olarak gösterir.',
  when: ['Öğretmen ya da ebeveyn bir çalışma kâğıdı basacaksa. Ne çıkacağını basmadan görür.', 'Aynı türden birkaç kâğıt arasından seçilecekse. İlk yüzü adından daha hızlı tanınır.'],
  whenNot: [
    { text: 'Kelimeyi ekranda çocuğa göstermek için', use: 'WordCard' },
    { text: 'Fotoğraf ya da başka bir resim için', use: 'Image' },
    { text: 'Yüklenen bir dosyanın adını ve boyunu göstermek için', use: 'ListItem' },
  ],
  anatomy: {
    story: 'ManyPages',
    parts: [
      { name: 'Kâğıt', selector: '.ds-page-preview__paper', text: 'A4 oranında ve her temada beyaz. Köşesi neredeyse diktir, kart sanılmaz.' },
      { name: 'Arkadaki kâğıt', selector: '.ds-page-preview__behind', text: '`pages` birden çoksa görünür. Kaç sayfa olduğunu yanındaki yazı söyler.', frame: true },
      { name: 'Kart', selector: '.ds-page-preview__card', text: 'Kesilecek altı yerden biri. Resmi varsa kelime altında, yoksa ortasında durur.', frame: true },
      { name: 'Çizgiler', selector: '.ds-page-preview__rules', text: 'Kesik çizgi makasın ya da kalemin izidir. Düz çizginin üstüne yazılır.', frame: true },
    ],
  },
  rules: [
    { id: 'real-first-page', do: 'Kâğıtta basılacak kelimeler var.', dont: 'Kâğıtta boş kartlar var.', why: 'Kişi ne basacağını kâğıttan okur. Örnek bir resim söz verir, yazıcıdan başka şey çıkar.' },
    { id: 'say-the-pages', do: 'Altında adı ve sayfa sayısı yazıyor.', dont: 'Kâğıt tek başına duruyor.', why: 'Arkadaki kenar yalnızca birden çok sayfa olduğunu gösterir. Kaç tane olduğunu yazı söyler.' },
    { id: 'button-below', do: 'Altında bir yazdırma butonu var.', dont: 'Kâğıda dokunulması isteniyor.', why: 'Kâğıt basılmaz, yalnızca gösterir. Buton ne olacağını kendi adıyla söyler.' },
  ],
  behavior: [
    { topic: 'Üç yüz', text: '`cards` kesilecek altı kart, `lines` harf yazma çizgileri, `rounds` boyanacak damga yerleridir.' },
    { topic: 'Resimsiz kelime', text: 'Markanın çizimi olan kelime `word` ile resimli gelir. Olmayanda kelime kartın ortasında, daha büyük yazar.' },
    { topic: 'Kaç kâğıt', text: '`sheetsFor(kart sayısı)` kaç sayfa çıkacağını söyler. Bir kâğıda altı kart sığar.' },
    { topic: 'Renk', text: 'Kâğıt koyu temada da beyazdır, yazıcının kâğıdı da öyledir. Sistemin yüksek karşıtlığında kenarı sistemin yazı rengini alır.' },
    { topic: 'Boylar', text: '`md` 240 px boyundadır ve kelimeler okunur. `sm` dar ekranda yazının yanına sığar.' },
    { topic: 'Dar kap', text: 'Kâğıt kabına sığacak kadar küçülür, oranı değişmez. İçindeki yazı da onunla küçülür.' },
    { topic: 'Büyük yazı', text: 'Kâğıttaki yazı büyümez: basılan kâğıt da büyümeyecektir. Gereken bilgi yanındaki yazıdadır.' },
    { topic: 'Uzun metin', text: 'Uzun kelime kartına sığacak kadar küçülür, bölünmez. Altıdan çok kart sonraki sayfalara geçer.' },
    { topic: 'Boş hâl', text: 'Kart yoksa altı boş yer durur. Basılacak bir şey yoksa kâğıt hiç gösterilmez.' },
    { topic: 'Hata hâli', text: 'Yoktur: kâğıt cihazda çizilir, beklenecek bir şey yoktur.' },
  ],
  motion: { moments: [] },
  writing: {
    rules: ['`label` kâğıtta ne olduğunu tek cümleyle söyler.', '“Preview” ve “image” yazılmaz: ekran okuyucu resim olduğunu zaten söyler.'],
    examples: [
      { audience: 'adult', good: 'Cards to cut out: ticket, letter and map.', bad: 'Worksheet preview' },
      { audience: 'adult', good: 'Four empty stamps, each with a line for the city.', bad: 'Page 1' },
    ],
  },
  accessibility: {
    keyboard: [{ keys: 'Tab', does: 'Durmaz. Kâğıt basılmaz, altındaki buton basılır.' }],
    says: ['Cards to cut out: ticket, letter and map, image'],
    notes: ['Kâğıt tek resimdir. İçindeki kelimeler tek tek okunmaz, `label` hepsini söyler.', 'Sayfa sayısı resimde kalmaz, yanında yazıyla da verilir.'],
  },
  related: ['Card', 'WordCard', 'QRCode', 'Image'],
} satisfies ComponentDoc;
