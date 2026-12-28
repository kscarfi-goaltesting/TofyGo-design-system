import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'İçeriğin devamını yerinde açan tek buton.',
  when: ['Ana içerik kısadır, devamı isteyen içindir.', 'Bir metnin yazısı önce dinlensin, sonra okunsun isteniyorsa.'],
  whenNot: [
    { text: 'Birden çok bölüm alt alta geliyorsa', use: 'Accordion' },
    { text: 'Okunması zorunlu bir uyarıysa', use: 'Alert' },
    { text: 'Kısa bir açıklamaysa', use: 'Tooltip' },
    { text: 'Ayrı bir ekran dolduracak kadar uzunsa', use: 'Link' },
  ],
  anatomy: {
    story: 'Open',
    parts: [
      { name: 'Buton', selector: '.ds-collapsible__label', text: 'Ne olacağını söyler: "Show the text", açıkken "Hide the text".' },
      { name: 'Ok', selector: '.ds-section__arrow', text: 'Kapalıyken aşağıyı, açıkken yukarıyı gösterir.' },
      { name: 'İçerik', selector: '.ds-collapsible__content', text: 'Butonun hemen altında açılır, altındakileri aşağı iter.' },
    ],
  },
  rules: [
    { id: 'say-what', do: 'Buton neyin açılacağını söylüyor.', dont: 'Buton yalnızca "More" diyor.', why: 'Ekran okuyucuyla butondan butona geçen biri çevredeki yazıyı duymaz. Buton tek başına anlaşılmalı.' },
    { id: 'optional', do: 'Gizlenen parça isteğe bağlı bir ayrıntı.', dont: 'Yapılacak iş kapalı parçanın içinde.', why: 'Kapalı içerik görülmeden geçilir. Gereken bilgi ve ana iş her zaman ekrandadır.' },
    { id: 'one', do: 'Ekranda bir tane var.', dont: 'Üst üste dört tane var.', why: 'Dört ayrı buton bir liste gibi durmaz. Accordion onları çizgiyle ayırır ve aynı hizaya koyar.' },
  ],
  behavior: [
    { topic: 'Yer', text: 'İçerik butonun altında açılır. Sayfa kaymaz, odak butonda kalır.' },
    { topic: 'Arama', text: 'Kapalı yazı tarayıcının sayfada aramasıyla bulunur ve kendiliğinden açılır.' },
    { topic: 'Kapanınca', text: 'İçine yazılan silinmez, yeniden açılınca yerindedir. Native’de içerik ilk açılana kadar kurulmaz.' },
    { topic: 'Formun içinde', text: 'Kapalı bölümde hatalı alan varsa form bölümü kendisi açar.' },
    { topic: 'Dar kap', text: 'Kabını doldurur. Butonun yazısı alt satıra iner, ok yerinde kalır.' },
    { topic: 'Uzun metin', text: 'İçerik ne kadar uzunsa o kadar açılır, sayfa birlikte uzar. Butonun kelimesi bölünmez, sığana kadar küçülür.' },
    { topic: 'Boş hâl', text: 'Yoktur: devamı olmayan içeriğe buton konmaz.' },
    { topic: 'Hata hâli', text: 'Kendi hata hâli yoktur. Gelemeyen içeriğin yerine içine `Alert` konur.' },
  ],
  motion: {
    story: 'Default',
    moments: [
      { when: 'Açılınca', what: 'Ok yukarı döner, içerik belirir. Yükseklik canlanmaz.', tokens: ['motion.open', 'motion.fade'] },
      { when: 'Azaltılmış harekette', what: 'Ok doğrudan döner, içerik yine belirir.', tokens: ['motion.fade'] },
    ],
  },
  writing: {
    rules: ['Bir fiille başlar: "Show the words".', 'Açık hâlin yazısı aynı şeyi tersine söyler: "Hide the words".'],
    examples: [
      { audience: 'child', good: 'Show the words', bad: 'Click here for more' },
      { audience: 'adult', good: 'Bu sayı nasıl hesaplanıyor?', bad: 'Detaylar' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Enter ya da Boşluk', does: 'Açar ve kapatır.' },
      { keys: 'Tab', does: 'Açıksa içeriğe geçer, kapalıysa içeriği atlar.' },
    ],
    says: ['Show the text, button, collapsed', 'Hide the text, button, expanded'],
    notes: ['İçerik adını butondan alan bir gruptur.'],
  },
  related: ['Accordion', 'Tooltip', 'Alert'],
} satisfies ComponentDoc;
