import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Klavyeyle gelen kişiyi menüyü atlayıp doğrudan içeriğe götüren, yalnızca web’de bulunan bağlantı.',
  when: ['Her web sayfasında, gövdenin ilk öğesi olarak.', 'İçerikten önce menü, arama ya da üst çubuk varsa.'],
  whenNot: [
    { text: 'Uygulamada: ekran okuyucu başlıktan başlığa kendisi atlar', use: 'PageHeader' },
    { text: 'Sayfanın içinde bir bölüme gidilecekse', use: 'Link' },
  ],
  anatomy: { story: 'Overview', parts: [{ name: 'Bağlantı', selector: '.ds-skip-link', text: 'Ekranın üstünde saklı durur, yalnızca klavyeyle gelince görünür.' }] },
  rules: [
    { id: 'first', do: 'Sayfadaki ilk Tab durağı.', dont: 'Menüden sonra geliyor.', why: 'Menüden sonra gelen bağlantı atlanacak hiçbir şey bırakmaz.' },
    { id: 'visible', do: 'Odak gelince görünüyor.', dont: 'Odak gelse de görünmüyor.', why: 'Klavye kullanan herkes görmüyor değildir. Görünmeyen durak, odak kayboldu sandırır.' },
    { id: 'where', audience: 'adult', do: 'Nereye gideceğini söylüyor.', dont: 'Yalnızca "Skip" yazıyor.', why: 'Kişi neyi atladığını ve nereye vardığını bilmek ister.' },
  ],
  behavior: [
    { topic: 'Hedef', text: '`href` ana içeriğin kimliğidir: `#content`. Hedef odak alamıyorsa bileşen onu odaklanır yapar.' },
    { topic: 'Adres', text: 'Adres çubuğu değişmez. Sayfaları `#` ile gezen uygulamada da çalışır.' },
    { topic: 'Dar kap', text: 'Yazısı kadar geniştir, dar pencerede kenardan taşmaz.' },
    { topic: 'Uzun metin', text: 'Yazı kısadır: “Skip to content”. Çeviride uzarsa alt satıra iner.' },
    { topic: 'Boş hâl', text: 'Yoktur: odak gelene kadar görünmez ve yer kaplamaz.' },
    { topic: 'Hata hâli', text: '`href` sayfada olmayan bir yeri gösterirse odak taşınmaz. Bu yüzden hedef her sayfada bulunmalı.' },
  ],
  motion: {
    story: 'Default',
    moments: [
      { when: 'Tab ile gelince ve gidince', what: 'Ekranın üstünden iner ve belirir. Odak gidince aynı yoldan döner.', tokens: ['motion.open', 'motion.fade'] },
    ],
  },
  writing: {
    rules: ['Fiille başlar ve varılan yeri söyler.'],
    examples: [
      { audience: 'child', good: 'Skip to content', bad: 'Skip' },
      { audience: 'adult', good: 'Skip to the report', bad: 'Click here to jump' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Sayfa açılınca ilk buraya gelir, bağlantı görünür.' },
      { keys: 'Enter', does: 'Odağı içeriğe taşır. Sonraki Tab içerikteki ilk öğeye gider.' },
    ],
    says: ['Skip to content, link'],
    notes: ['`display: none` ile saklanmaz: Tab onu bulamazdı.'],
  },
  related: ['PageHeader', 'NavigationBar', 'Link'],
} satisfies ComponentDoc;
