import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Pasaportun bir sayfası: basılan damgalar ve sıradaki şehirlerin yerleri.',
  when: ['Çocuğun pasaport ekranında.', 'Çocuğun bastığı izler yeniden gösterilirken.', 'Raporda bitirilen şehirler gösterilirken.'],
  whenNot: [
    { text: 'Yeni kazanılan damgayı çocuk basacaksa', use: 'StampPress' },
    { text: 'Tek bir damga gösterilecekse', use: 'Stamp' },
    { text: 'Şehirler arası yol gösterilecekse', use: 'JourneyMap' },
    { text: 'Gelinen günler gösterilecekse', use: 'VisitedDays' },
  ],
  anatomy: {
    story: 'Default',
    args: { newStamp: 'new-york' },
    parts: [
      { name: 'Başlık', selector: '.ds-passport-page__head', text: 'Sayfanın adı ve damga sayısı.' },
      { name: 'Damga', selector: '.ds-stamp[data-state="stamped"]', text: 'Bitirilen şehir. Elle basılmış gibi eğik ve biraz kaymış durur.' },
      { name: 'Ad ve tarih', selector: '.ds-passport-page__label', text: 'Şehrin adı kalın, altında damganın günü.' },
      { name: 'Yeni damga', selector: '.ds-passport-page__ink', text: 'Az önce kazanılan damganın çevresinde ıslak mürekkep kalır.' },
      { name: 'Boş yer', selector: '.ds-stamp[data-state="empty"]', text: 'Sıradaki şehrin yeri. Altında şehrin adı yazar.' },
    ],
  },
  rules: [
    { id: 'page', do: 'Damgalar tek bir kâğıt sayfaya basılı.', dont: 'Her damga kendi kartının içinde.', why: 'Kutular pasaportu bir ürün listesine çevirir. Çocuk bir sayfa doldurduğunu görmeli.' },
    { id: 'next-few', do: 'Bir iki boş yer bekler.', dont: 'Sayfada bir damga ve beş boş yer var.', why: 'Boş yer bir davettir. Çoğu boş sayfa çocuğa gelmediği yolu gösterir.' },
    { id: 'one-press', do: 'Yalnızca yeni damga basılır.', dont: 'Sayfa her açılınca bütün damgalar yeniden basılıyor.', why: 'Damga bir kez kazanılır. Her açılışta oynayan hareket kazanmanın değerini düşürür.' },
  ],
  behavior: [
    { topic: 'Dar kap', text: 'Telefonda iki damga yan yana durur ve yerinin onda dokuzunu doldurur. Dört damga ilk ekrana sığar. Tablette dört damgaya kadar sayfa yine ikişer dizilir, damgalar 240 px’e büyür. İkişer sayfada damgalar daha az kayar, satırların arası açılmaz.' },
    { topic: 'Geniş sayfa', text: 'Damga da büyür: 600 px’te en çok 160, 840 px’te en çok 240 px. En büyük boyda baskının dokusu görünür.' },
    { topic: 'Kâğıt ekranın içinde', text: 'Sayfa kart gibi durmaz. Zemini, köşesi ve iç boşluğu kalkar, yazılar ekranın başlığıyla hizalanır.' },
    { topic: 'Yeni damga', text: '`newStamp` verildikçe mürekkep halkası kalır. Çocuk sayfayı gördükten sonra verilmez.' },
    { topic: 'Damganın yeri', text: 'Sırasından gelir ve hep aynıdır. Yeni şehir eklenince eskiler yerinde kalır.' },
    { topic: 'Çocuğun izi', text: '`mark` verilen damga çocuğun bastığı yerde, açıda ve mürekkeple durur. O zaman sayfa her ekranda iki sütundur, iz her boyda aynı yere düşer. İzi olmayan damgalar kalan yerlere sırayla gelir.' },
    { topic: 'Sayfanın işi', text: '`children` damgaların altına sayfanın tek işini koyar: sıradaki şehre giden buton. Tofy yanında durur, büyük yazıda butonun üstüne çıkar. Karakteri olmayan markada buton satırı doldurur.' },
    { topic: 'Ekran değişirken', text: 'Gelen sayfanın Tofy\'si geçiş bitince belirir, giden sayfanınki hemen çekilir. Ekranda hep tek Tofy vardır, buton yerinden oynamaz.' },
    { topic: 'Yatay ekran', text: 'İşi olan sayfada buton ve Tofy damgaların yanına geçer. Yatay telefonda iki sıra damga ilk ekrana sığar.' },
    { topic: 'Dokunma', text: '`onPressStamp` verilirse basılan damgalar buton olur. Boş yer buton olmaz.' },
    { topic: 'Boş hâl', text: 'Damga yoksa sayı yerine “No stamps yet. Where first?” yazar.' },
    { topic: 'Uzun metin', text: 'Sayfanın adı alt satıra iner, damgalar aşağı kayar. Şehrin adı damgadan genişse biraz küçülür, kelime bölünmez.' },
    { topic: 'Hata hâli', text: 'Yoktur: kazanılan damga geri alınmaz. Kayıt gelemezse sayfanın yerine `OfflineState` konur, bağlantı varsa `reason="not-loaded"` ile.' },
  ],
  motion: {
    story: 'NewStamp',
    moments: [
      { when: 'Şehir bitince', what: 'Damga yukarıdan iner ve basar. Sesi ve titreşimi o anda gelir.', tokens: ['motion.stamp-press'] },
      { when: 'Bastığı anda', what: 'Sayfa damgayla birlikte 2 px iner ve geri gelir. Mürekkep halkası açılır, izi çevresinde kalır.', tokens: ['motion.stamp-ring', 'offset.press'] },
      { when: 'Ekrana dokununca', what: 'Damga hemen basılmış hâline geçer.', tokens: [] },
    ],
  },
  writing: {
    rules: ['Başlık sayfanın adıdır, en çok üç kelime.', 'Damganın altında şehrin adı, onun altında kısa bir tarih durur.', 'Boş yerin altında yalnızca şehrin adı yazar.'],
    examples: [
      { audience: 'child', good: 'My passport', bad: 'Your achievements so far' },
      { audience: 'adult', good: 'Cities finished in May', bad: 'Completion status' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Dokunulabilen bir sonraki damgaya geçer.' },
      { keys: 'Enter ya da Boşluk', does: 'Damgayı açar.' },
    ],
    says: ['My passport, region', '3 stamps', 'London stamp, image', 'A space for the Tokyo stamp, image'],
    notes: ['Damgalar bir liste olarak okunur, dağınık durmaları okuma sırasını değiştirmez.'],
  },
  related: ['StampPress', 'Stamp', 'JourneyMap', 'VisitedDays', 'Celebration'],
} satisfies ComponentDoc;
