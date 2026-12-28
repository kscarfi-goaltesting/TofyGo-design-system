import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Bir kelimenin her oyunda aynı duran kartı: çizim üstte ve büyük, kelime altında.',
  when: ['Yeni bir kelime tanıtılırken.', 'Çocuk çizimler arasından bir kelime seçecekse.', 'Ders sonunda öğrenilen kelimeler gösterilirken.', 'Söylenemeyen kelime hecelerine ayrılacaksa.'],
  whenNot: [
    { text: 'Kart dönüp arkasında anlamını gösterecekse', use: 'FlashCard' },
    { text: 'Bir sorunun şıklarıysa', use: 'AnswerGroup' },
    { text: 'Oyunda kapalı duracaksa', use: 'MemoryTile' },
  ],
  anatomy: {
    story: 'WithAudio',
    parts: [
      { name: 'Kart', selector: '.ds-word-card', text: 'Sade beyaz zemin. Çizim lila bir lekenin üstünde durur, krem parçaları beyazda silinmez. Kenar yalnızca dokunulan kartta vardır.' },
      { name: 'Çizim', selector: '.ds-word-face__art', text: 'TofyGo’nun kelime çizimi ya da uygulamanın görseli.' },
      { name: 'Kelime', selector: '.ds-word-face__text', text: 'Atkinson ile yazılır. Çizimin üstüne binmez.' },
      { name: 'Dinle butonu', selector: '.ds-word-card__audio', text: '`audio` verilince çıkar. Kartı seçmez, yalnızca kelimeyi çalar.' },
    ],
  },
  rules: [
    { id: 'same-art', do: 'Kelime her yerde aynı çizimle duruyor.', dont: 'Aynı kelimenin iki ayrı görseli var.', why: 'Çocuk kelimeyi çizimiyle hatırlar. Çizim değişince tanıdığı kelimeyi yeni bir kelime sanır.' },
    { id: 'one-word', do: 'Kartta tek kelime var.', dont: 'Kartta kelimeyle birlikte açıklaması da yazıyor.', why: 'Göz önce çizime, sonra kelimeye gider. Araya cümle girince hangisinin öğretildiği karışır.' },
    { id: 'word-below', do: 'Kelime çizimin altında yazıyor.', dont: 'Yazı kutusuz duruyor, çizim ayrı bir yerde.', why: 'Çizim ve kelime tek kart olunca birlikte okunur ve birlikte dokunulur.' },
  ],
  behavior: [
    { topic: 'Dar kap', text: 'Kart kabını doldurur, çizim onunla küçülür. Geniş kapta `md` 240, `lg` 400 px’te durur.' },
    { topic: 'Uzun kelime', text: 'Kelime alt satıra iner, kesilmez. Aynı sıradaki kartların çizimleri hizalı kalır.' },
    { topic: 'Parçalarına ayrılınca', text: '`parts` verilince kelime yerinde ayrılır, kaldırılınca birleşir. Kartın boyu ve çizimin yeri değişmez; parçalar sığmazsa harf küçülür.' },
    { topic: 'Duyulan parça', text: '`spokenPart` hangi parçanın duyulduğunu söyler, o parça sarıdır. Sesin yerinden `useSpokenPart` hesaplar: süre verilmezse kayıt harf sayısına bölünür.' },
    { topic: 'Boş hâl', text: 'Çizim yoksa kelime kartın ortasında durur.' },
    { topic: 'Sonuç', text: 'Seçili, doğru ve "henüz değil" işareti sağ üst köşeye basılır. Kartın boyu değişmez. Kart darsa ya da yazı büyükse yalnızca ikonu kalır.' },
    { topic: 'Hata hâli', text: 'Ses gelmezse butonun altında “No sound right now. Try again.” yazar. Çocuk yeniden dokunur.' },
  ],
  motion: {
    story: 'WithAudio',
    moments: [
      { when: 'Basınca', what: 'Kart 2 px iner ve bir ton koyulaşır, bırakınca döner.', tokens: ['motion.press-in', 'motion.press-out'] },
      { when: 'Kelime çalarken', what: 'Çizim hafifçe kalkar, ses bitince yerine basar.', tokens: ['motion.lift', 'motion.press-in'] },
      { when: 'Kelime parçalanınca', what: 'Harfler bütün kelimenin yerinden ayrılır, zeminleri belirir. Birleşince aynı yere döner.', tokens: ['motion.place', 'motion.fade'] },
      { when: 'Parça duyulunca', what: 'Vurgu rengi o parçaya geçer. Hiçbir şey yerinden oynamaz.', tokens: ['motion.state'] },
      { when: 'Durum değişince', what: 'Zemin rengi gelir, işaret eğik basılıp düz oturur.', tokens: ['motion.state', 'motion.check'] },
    ],
  },
  writing: {
    rules: ['Kelime küçük harfle yazılır; özel adlar büyük harfle başlar.', 'Başına "a" ya da "the" konmaz.', 'Sonunda nokta yoktur.'],
    examples: [
      { audience: 'child', good: 'umbrella', bad: 'An umbrella.' },
      { audience: 'child', good: 'ice cream', bad: 'ICE CREAM' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Dokunulan karta, sonra dinle butonuna gelir.' },
      { keys: 'Enter ya da Boşluk', does: 'Kartı seçer ya da kelimeyi çalar.' },
    ],
    says: ['umbrella, button', 'umbrella Picked, button', 'Listen: umbrella, button'],
    notes: ['Çizim ayrıca okunmaz: kelime zaten altında yazar.', 'Parçalarına ayrılan kelimeyi okuyucu hep bütün okur.', 'Basılan kartta kelimeyi yalnızca buton söyler, kartın içi ikinci kez okunmaz.', 'Durum renkten başka işaret ve kelimeyle de söylenir.', 'Native’de çalıcıyı uygulama verir: `AppProvider` içindeki `createAudio`.'],
  },
  related: ['FlashCard', 'MemoryTile', 'MatchPair', 'SpeakButton', 'AnswerGroup'],
} satisfies ComponentDoc;
