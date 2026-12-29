import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Açık, koyu ya da cihazın ayarı; yetişkinin ayarlar ekranında durur.',
  when: ['Ayarlar ekranında, bir kez.', 'Yetişkin ekranında üst menünün içinde.'],
  whenNot: [
    { text: 'Çocuk ekranında', use: 'ParentGate' },
    { text: 'Dil değişecekse', use: 'LanguageSwitch' },
    { text: 'Açık ya da kapalı tek bir ayar varsa', use: 'Switch' },
  ],
  anatomy: {
    story: 'Default',
    parts: [
      { name: 'Etiket', selector: '.ds-field__label', text: 'Verilmezse "Theme" yazar.' },
      { name: 'Seçenek', selector: '.ds-segmented-control__segment', text: 'Ad, yer varsa ikonuyla: güneş, ay, cihaz.' },
      { name: 'Seçili zemin', selector: '.ds-segmented-control__ground', text: 'Şu an kullanılan ayar.' },
    ],
  },
  rules: [
    { id: 'keep-auto', do: 'Cihazın ayarı da seçilebiliyor.', dont: 'Yalnızca açık ve koyu var.', why: 'Çoğu kişinin cihazı akşam kendiliğinden kararır. Seçenek yoksa uygulama gece parlak kalır.' },
    { id: 'not-a-switch', do: 'Üç adın üçü de görünüyor.', dont: 'Tema bir anahtarla açılıyor.', why: 'Açık anahtarın koyu mu açık mı demek olduğu anlaşılmaz. Ad yazınca soru kalmaz.' },
    { id: 'in-settings', do: 'Tema ayarların içinde.', dont: 'Tema sorunun yanında.', why: 'Tema bir kez seçilir. Oyunun yanında durursa çocuk oynarken ekranı karartır.' },
  ],
  behavior: [
    { topic: 'Biçim', text: '`shape="pill"` tam yuvarlak uçludur, varsayılan `rounded` yumuşak köşelidir. Aynı ekrandaki seçiciler aynı biçimi alır.' },
    { topic: 'Değer', text: 'Temayı kendi değiştirmez ve saklamaz. Seçimi AppProvider’a `theme` olarak siz verirsiniz.' },
    { topic: 'Başlangıç', text: 'İlk açılışta `auto` verin. Kişi seçene kadar cihazın ayarı geçerlidir.' },
    { topic: 'Dar kap', text: 'Tek satıra sığmazsa ikonlar gider, yazının iki yanındaki boşluk aynı kalır. Boşluk ancak 320 px telefonda 12 px’e iner.' },
    { topic: 'Uzun metin', text: 'Yoktur: üç kısa sözü bileşenin kendisindedir.' },
    { topic: 'Boş hâl', text: 'Yoktur: üç seçenekten biri her zaman seçilidir.' },
    { topic: 'Hata hâli', text: 'Yoktur: görünen her seçenek geçerlidir.' },
  ],
  motion: {
    story: 'Default',
    moments: [{ when: 'Tema seçilince', what: 'Zemin seçilenin altına kayar, ikonu bir kez kıpırdar.', tokens: ['motion.slide'] }],
  },
  writing: {
    rules: ['Adlar hazırdır, değiştirmeyin.', 'Etiketi değiştirecekseniz tek kelime yazın: "Theme".'],
    examples: [{ audience: 'adult', good: 'Theme', bad: 'Choose your display mode' }],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Seçili temaya gelir. Üçü tek Tab durağıdır.' },
      { keys: 'Ok tuşları', does: 'Yandaki temayı seçer.' },
    ],
    says: ['Theme, Automatic, radio button, 3 of 3, selected'],
    notes: ['İkonlar okunmaz, adı söylenir.', 'Yüksek kontrast ayrı bir ayardır; cihazdan gelir, burada seçilmez.'],
  },
  related: ['LanguageSwitch', 'SegmentedControl', 'Switch', 'ParentGate'],
} satisfies ComponentDoc;
