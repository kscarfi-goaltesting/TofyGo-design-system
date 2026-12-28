import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'İlgili alanları tek başlık altında toplar ve hepsini birlikte kapatabilir.',
  when: ['Uzun bir formda birkaç alan aynı şeyi anlatıyorsa: ad, okul, sınıf.', 'Bir iş sürerken bütün alanlar birden kapanacaksa.'],
  whenNot: [
    { text: 'Tek bir alan varsa: etiketi yeter', use: 'TextField' },
    { text: 'Yalnızca seçenekler varsa', use: 'RadioGroup' },
    { text: 'Yalnızca görsel bir kutu isteniyorsa', use: 'Card' },
  ],
  anatomy: {
    story: 'Default',
    parts: [
      { name: 'Başlık', selector: '.ds-fieldset__legend', text: 'Grubun adı. Ekran okuyucu her alandan önce onu söyler.' },
      { name: 'Açıklama', selector: '.ds-fieldset__description', text: 'İsteğe bağlı tek cümle.' },
      { name: 'Alanlar', selector: '.ds-fieldset__fields', text: 'Aralarında 24 px boşluk vardır.' },
    ],
  },
  rules: [
    { id: 'short-legend', audience: 'adult', do: 'Başlık iki kelime, alanlar kendi adını taşıyor.', dont: 'Her alan grubun adını yineliyor.', why: 'Ekran okuyucu başlığı her alanla birlikte okur. Tekrar edilen ad cümleyi uzatır.' },
    { id: 'one-topic', audience: 'adult', do: 'Bir grupta tek konu var.', dont: 'Çocuğun adı ile ödeme aynı grupta.', why: 'Başlık içindekileri anlatamıyorsa kişi aradığı alanı bulamaz.' },
    { id: 'say-why-closed', audience: 'adult', do: 'Kapalı grup nedenini yazıyor.', dont: 'Alanlar soluk, nedeni yok.', why: 'Kişi neyi yanlış yaptığını arar. Bir cümle bu soruyu kapatır.' },
  ],
  behavior: [
    { topic: 'Kapatma', text: '`disabled` içindeki alanları, butonları ve iç içe grupları birlikte kapatır.' },
    { topic: 'Hata hâli', text: 'Birden çok alanı ilgilendiren `message` en altta durur. Tek alanın sonucu o alanda kalır.' },
    { topic: 'Düzen', text: 'Alanlar alt alta dizilir. Yan yana gerekiyorsa içine `Grid` konur.' },
    { topic: 'Dar kap', text: 'Alanlar zaten alt altadır, kapla birlikte daralır.' },
    { topic: 'Uzun metin', text: 'Başlık ve açıklama alt satıra iner, kesilmez.' },
    { topic: 'Boş hâl', text: 'Yoktur: içinde alan olmayan grup konmaz.' },
  ],
  motion: {
    story: 'Checking',
    moments: [
      { when: 'Sonuç gelince', what: 'Cümle alanların altından iner ve belirir, ikonu bir kez oturur. Grubun kendisi durur.', tokens: ['motion.place', 'motion.fade'] },
      { when: 'Düzelince', what: 'Cümle geldiği yere döner ve solar.', tokens: ['motion.close'] },
    ],
  },
  writing: {
    rules: ['Başlık bir addır, cümle değildir.', 'İçindeki etiketler başlığı yinelemez.'],
    examples: [
      { audience: 'child', good: 'About you', bad: 'Personal information' },
      { audience: 'adult', good: 'Your child', bad: 'Child details section' },
    ],
  },
  accessibility: {
    keyboard: [],
    says: ['Your child, group. First name, edit text'],
    notes: ['Web’de gerçek `fieldset` ve `legend` vardır.', 'iOS grubun adını söylemez. Orada başlık ayrı bir yazı olarak okunur.'],
  },
  related: ['TextField', 'CheckboxGroup', 'RadioGroup', 'Card'],
} satisfies ComponentDoc;
