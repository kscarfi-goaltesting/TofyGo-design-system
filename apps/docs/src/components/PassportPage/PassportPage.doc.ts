import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Pasaportun bir sayfası: basılan damgalar ve sıradaki şehirlerin yerleri.',
  when: ['Çocuğun pasaport ekranında.', 'Yeni kazanılan damga sayfaya basılırken.', 'Raporda bitirilen şehirler gösterilirken.'],
  whenNot: [
    { text: 'Tek bir damga gösterilecekse', use: 'Stamp' },
    { text: 'Şehirler arası yol gösterilecekse', use: 'JourneyMap' },
    { text: 'Gelinen günler gösterilecekse', use: 'VisitedDays' },
  ],
  anatomy: {
    story: 'Default',
    parts: [
      { name: 'Başlık', selector: '.tg-passport-page__head', text: 'Sayfanın adı ve damga sayısı.' },
      { name: 'Damga', selector: '.tg-stamp[data-state="stamped"]', text: 'Bitirilen şehir. Elle basılmış gibi eğik ve biraz kaymış durur.' },
      { name: 'Boş yer', selector: '.tg-stamp[data-state="empty"]', text: 'Sıradaki şehrin yeri. Altında şehrin adı yazar.' },
    ],
  },
  rules: [
    { id: 'page', do: 'Damgalar tek bir kâğıt sayfaya basılı.', dont: 'Her damga kendi kartının içinde.', why: 'Kutular pasaportu bir ürün listesine çevirir. Çocuk bir sayfa doldurduğunu görmeli.' },
    { id: 'next-few', do: 'Bir iki boş yer bekler.', dont: 'Sayfada bir damga ve beş boş yer var.', why: 'Boş yer bir davettir. Çoğu boş sayfa çocuğa gelmediği yolu gösterir.' },
    { id: 'one-press', do: 'Yalnızca yeni damga basılır.', dont: 'Sayfa her açılınca bütün damgalar yeniden basılıyor.', why: 'Damga bir kez kazanılır. Her açılışta oynayan hareket kazanmanın değerini düşürür.' },
  ],
  behavior: [
    { topic: 'Telefon', text: 'İki damga yan yana durur. Sayfa genişledikçe damga sayısı artar.' },
    { topic: 'Damganın yeri', text: 'Sırasından gelir ve hep aynıdır. Yeni şehir eklenince eskiler yerinde kalır.' },
    { topic: 'Dokunma', text: '`onPressStamp` verilirse basılan damgalar buton olur. Boş yer buton olmaz.' },
    { topic: 'Damga yoksa', text: 'Sayı yerine "No stamps yet. Where first?" yazar.' },
  ],
  motion: {
    story: 'NewStamp',
    moments: [
      { when: 'Şehir bitince', what: 'Damga yukarıdan iner ve basar. Sesi ve titreşimi o anda gelir.', tokens: ['motion.stamp-press'] },
      { when: 'Bastığı anda', what: 'Sayfa damgayla birlikte 2 px iner ve geri gelir. Mürekkep halkası açılır.', tokens: ['motion.stamp-ring', 'offset.press'] },
      { when: 'Ekrana dokununca', what: 'Damga hemen basılmış hâline geçer.', tokens: [] },
    ],
  },
  writing: {
    rules: ['Başlık sayfanın adıdır, en çok üç kelime.', 'Damganın notu kısa bir tarih ya da bir isimdir.', 'Boş yerin altında yalnızca şehrin adı yazar.'],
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
  related: ['Stamp', 'JourneyMap', 'VisitedDays', 'Celebration'],
} satisfies ComponentDoc;
