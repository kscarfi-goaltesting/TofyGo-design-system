import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Uzun bir listeyi sayfalara böler ve sayfalar arasında gezdirir.',
  when: ['Yetişkin listesinde bir ekrana sığmayan kayıt vardır: raporlar, kelime listeleri.', 'Kişi belli bir sayfaya geri dönmek isteyebilir.'],
  whenNot: [
    { text: 'Sırayla geçilen kurulum adımlarında', use: 'Stepper' },
    { text: 'Birkaç kart yana kayacaksa', use: 'Carousel' },
    { text: 'Aynı sayfanın bölümleri arasında geçilecekse', use: 'Tabs' },
    { text: 'Çocuk ekranında. Çocuk listesi kısa tutulur, sayfalara bölünmez' },
  ],
  anatomy: {
    story: 'Default',
    width: 360,
    parts: [
      { name: 'Önceki', selector: '.ds-pagination .ds-icon-button', text: 'İlk sayfada kapalıdır, yerinde durur.' },
      { name: 'Yer', selector: '.ds-pagination__short', text: 'Dar kapta bulunulan sayfa ve toplam. Geniş kapta yerine numaralar gelir.' },
    ],
  },
  rules: [
    { id: 'after-list', do: 'Sayfalar listenin altında.', dont: 'Sayfalar listeden önce geliyor.', why: 'Kişi listeyi okuyup bitirdiğinde sıradaki sayfa elinin altında olur.' },
    { id: 'not-steps', do: 'Kurulumda tek bir devam butonu var.', dont: 'Kurulum adımları sayfa numarasıyla gösteriliyor.', why: 'Numaraya basan kişi doldurmadığı adımı atlayabilir.' },
    { id: 'one-only', do: 'Listenin tek bir sayfa çubuğu var.', dont: 'Aynı çubuk üstte de altta da duruyor.', why: 'İki çubuk ekran okuyucuda iki ayrı gezinme bölgesi olarak okunur.' },
  ],
  behavior: [
    { topic: 'Dar kap', text: '600 px altında numaralar yerine "3 / 12" ve iki ok kalır.' },
    { topic: 'Çok sayfa', text: 'Yediden çok sayfada ilk, son ve bulunulan sayfanın çevresi görünür. Buton sayısı değişmez.' },
    { topic: 'Boş hâl', text: 'Tek sayfa varsa ya da liste boşsa hiç çizilmez.' },
    { topic: 'Boylar', text: 'Kutu 32, 40 ya da 48 px’tir. Dokunma alanı hep 48 px’tir ve komşusuyla arasında 8 px kalır.' },
    { topic: 'Yükleme', text: 'Sayfa beklenirken `disabled` verilir. Yer değişmez.' },
    { topic: 'Değer', text: 'Sayfayı uygulama tutar: `page` verir, `onChange` ile yenisini alır.' },
    { topic: 'Uzun metin', text: 'Yoktur: yalnızca sayılar yazar. Binlerce sayfada da buton sayısı değişmez.' },
    { topic: 'Hata hâli', text: 'Sayfa gelemezse uygulama eski sayfayı ve numarasını korur. Nedenini listenin üstündeki `Alert` söyler.' },
  ],
  motion: {
    story: 'Default',
    moments: [
      { when: 'Sayfa değişince', what: 'Seçili zemin eski numaradan yenisine kayar.', tokens: ['motion.slide'] },
      { when: 'Zemin numaraya varınca', what: 'Numaranın rengi o anda döner: açık sayı boş kâğıtta kalmaz.', tokens: ['motion.state', 'delay.answer'] },
      { when: 'Numaraya basınca', what: 'Numara 2 px iner, bırakınca yerine döner.', tokens: ['motion.press-in', 'motion.press-out'] },
      { when: 'Azaltılmış harekette', what: 'Zemin kaymaz, yeni yerinde belirir.', tokens: ['motion.reduced'] },
    ],
  },
  writing: {
    rules: ['Ad, neyin sayfaları olduğunu söyler.', 'Ada "pages" yazma, bileşen kendisi ekler.'],
    examples: [{ audience: 'adult', good: 'Reports', bad: 'Page navigation' }],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Önceki, numaralar ve sonraki arasında gezer.' },
      { keys: 'Enter ya da Boşluk', does: 'O sayfaya gider. Odak basılan butonda kalır.' },
    ],
    says: ['Reports: pages, navigation', 'Page 3, current page, button', 'Page 4 of 12'],
    notes: ['Sayfa değişince yeni yer duyurulur.', 'Listenin başına kaydırmak uygulamanın işidir.'],
  },
  related: ['Table', 'Tabs', 'Stepper', 'Carousel'],
} satisfies ComponentDoc;
