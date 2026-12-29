import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Henüz içerik yokken ne olacağını ve ilk adımı gösteren boş ekran.',
  when: ['Pasaportta ilk damga, listede ilk kayıt beklenirken.', 'Arama ya da süzgeç hiçbir şey bulmadığında.'],
  whenNot: [
    { text: 'İçerik yoldaysa', use: 'Skeleton' },
    { text: 'Bağlantı yoksa', use: 'OfflineState' },
    { text: 'Günün işi bittiyse', use: 'DayDone' },
  ],
  anatomy: {
    story: 'Default',
    parts: [
      { name: 'Boş damga yeri', selector: '.ds-empty-state__place', text: 'Kesik çizgi "burası dolacak" der. Çocuk ekranında hafifçe eğiktir.' },
      { name: 'Cümle', selector: '.ds-empty-state__text', text: 'En çok sekiz kelime. İkinci cümle isteğe bağlı.' },
      { name: 'İlk adım', selector: '.ds-button', text: 'Bir buton. Çocuğu içeriğin başladığı yere götürür.' },
    ],
  },
  rules: [
    { id: 'beginning', do: 'Ne geleceğini söylüyor.', dont: '"No data" yazıyor.', why: 'Boşluk bir hata değil, başlangıçtır. Çocuk bir şeyi bozduğunu sanmaz.' },
    { id: 'one-step', do: 'Tek buton var.', dont: 'Üç yol birden sunuluyor.', why: 'İlk kez gelen birinin seçecek bilgisi yoktur. Tek kapı açılır.' },
    { id: 'calm-adult', audience: 'adult', do: 'Yetişkin ekranında ikon var.', dont: 'Yetişkin raporunda Tofy var.', why: 'Tofy çocuğun arkadaşıdır. Ebeveyn raporunda bilgiyi örter.' },
  ],
  behavior: [
    { topic: 'Boylar', text: '`md` kartın içindir. `lg` bütün ekran boşken kullanılır.' },
    { topic: 'Çizim', text: 'İkon verilmezse pati izi durur. `character` verilirse çocuk ekranında ikonun yerine Tofy gelir: bir hareket ya da bir poz.' },
    { topic: 'Butonsuz', text: 'İçerik kendiliğinden gelecekse buton konmaz, ne zaman geleceği yazılır.' },
    { topic: 'Dar kap', text: 'Ortalı durur, yazı kalan yere sarılır. Buton yazısı uzunsa iki satıra iner.' },
    { topic: 'Uzun metin', text: 'Başlık ve açıklama alt satıra iner, kesilmez. Başlığın kelimesi bölünmez, sığana kadar küçülür. Açıklama iki cümleyi geçmez.' },
    { topic: 'Boş hâl', text: 'Bileşenin işi budur: henüz içerik yokken ilk adımı gösterir.' },
    { topic: 'Hata hâli', text: 'Hata için kullanılmaz. Bağlantı yoksa ya da çocuğun sayfası açılmadıysa `OfflineState`, yetişkin ekranında kayıtlar gelemediyse `Alert` konur.' },
  ],
  motion: {
    story: 'PeekIn',
    moments: [
      { when: 'Liste boşalınca', what: 'Çizim, yazı ve buton alttan tek parça gelir.', tokens: ['motion.open', 'motion.fade'] },
      { when: 'Tofy bir hareketle açılınca', what: 'Yalnızca Tofy oynar: bir kez bakar ve durur. Yazı yerinde belirir.', tokens: ['motion.fade'] },
    ],
  },
  writing: {
    rules: ['Bir cümle ve bir sonraki adım. Özür dilenmez.', '"No data", "Nothing found", "Empty" yazılmaz.'],
    examples: [
      { audience: 'child', good: 'No stamps yet. Where first?', bad: 'You have no stamps' },
      { audience: 'adult', good: 'The first report comes on Monday', bad: 'No data available' },
    ],
  },
  accessibility: {
    keyboard: [],
    says: ['No stamps yet. Where first?, region', 'Pick a city, button'],
    notes: ['Çizim süstür, okunmaz.', 'Web’de adı cümlesi olan bir bölgedir. Telefonda bölge yoktur, cümle başlık olarak okunur.'],
  },
  related: ['OfflineState', 'Skeleton', 'CharacterStage', 'PassportPage'],
} satisfies ComponentDoc;
