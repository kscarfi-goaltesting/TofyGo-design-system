import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Bir aralığın iki ucunu aynı şeritte seçtiren yetişkin alanı.',
  when: ['Bir liste iki sınır arasında süzülecekse: 9 ile 12 yaş.', 'İki uç birlikte anlamlıysa ve sınırlar belliyse.'],
  whenNot: [
    { text: 'Tek bir değer seçilecekse', use: 'Slider' },
    { text: 'Kesin sayılar yazılacaksa', use: 'NumberInput' },
    { text: 'İki tarih arası seçilecekse', use: 'DatePicker' },
  ],
  anatomy: {
    story: 'Default',
    parts: [
      { name: 'Etiket', selector: '.ds-slider__label', text: 'Neyin aralığı olduğu.' },
      { name: 'Aralık', selector: '.ds-slider__value', text: 'İki uç bir arada yazar: "9 to 12".' },
      { name: 'Baştaki topuz', selector: '.ds-slider__rail .ds-slider__thumb', text: 'Okunan adı "From".' },
      { name: 'Seçilen kısım', selector: '.ds-slider__track', text: 'İki topuzun arası dolu renktedir.' },
    ],
  },
  rules: [
    { id: 'both-ends', do: 'İki uç da seçiliyor.', dont: 'Baştaki topuz hep en solda duruyor.', why: 'Baştaki uç hiç değişmiyorsa tek topuz yeter. Fazla topuz fazla karar demektir.' },
    { id: 'result-nearby', do: 'Süzülen liste şeridin altında.', dont: 'Şerit tek başına, sonuç başka ekranda.', why: 'Aralığın doğru olduğu sonuca bakınca anlaşılır.' },
    { id: 'short-values', do: 'Değerler kısa: "10 min".', dont: 'Değerler uzun: "10 minutes in the app".', why: 'İki değer yan yana yazar. Uzun birim satırı böler.' },
  ],
  behavior: [
    { topic: 'Topuzlar', text: 'Birbirini geçmez, üst üste gelebilir. Uçta üst üste kalınca çekilen yöndeki gider.' },
    { topic: 'Basınca', text: 'Basılan yere yakın olan topuz gelir.' },
    { topic: 'Sayfayı kaydırmak', text: 'Parmak yukarı ya da aşağı giderse sayfa kayar, aralık değişmez.' },
    { topic: 'Bildirim', text: '`onChange` her adımda, `onChangeEnd` bırakınca bir kez çağrılır. Liste ikincide süzülür.' },
    { topic: 'Adım', text: '`max`, adımın tam katı olmalı. Değilse son tam adımda durulur ve geliştirme sırasında konsol söyler.' },
    { topic: 'Kapalıyken', text: 'Seçilen aralık soluk da olsa şeritten ayrılır, değer okunur. Topuz iki temada da parlamaz.' },
    { topic: 'Dar kap', text: 'Şerit kabını doldurur ve onunla kısalır. İki topuzun dokunma alanı küçülmez.' },
    { topic: 'Uzun metin', text: 'Uzun ad alt satıra iner. Aralık tek satırda kalır.' },
    { topic: 'Boş hâl', text: 'Yoktur: aralığın iki ucu her zaman vardır. Verilmezse şeridin tamamı seçilidir.' },
    { topic: 'Hata hâli', text: 'Yoktur: uçlar birbirini geçemez, sınırın dışına çıkamaz.' },
  ],
  motion: {
    story: 'Default',
    moments: [
      { when: 'Tutunca', what: 'Tutulan topuz büyür ve öne geçer.', tokens: ['motion.press-in', 'scale.lifted'] },
      { when: 'Bırakınca', what: 'Topuz en yakın adıma oturur.', tokens: ['motion.place'] },
      { when: 'Azaltılmış harekette', what: 'Topuz doğrudan yerine geçer.', tokens: ['motion.reduced'] },
    ],
  },
  writing: {
    rules: ['Etiket bir addır: "Yaşlar".', 'Birim kısadır: "dk", "min".', 'Topuzların adı işi söyler: "İlk hafta", "Son hafta".'],
    examples: [{ audience: 'adult', good: 'Yaşlar: 9 ile 12 arası', bad: 'Yaş filtresi değerleri' }],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Önce baştaki, sonra sondaki topuza gelir.' },
      { keys: 'Ok tuşları', does: 'Odaktaki topuzu bir adım taşır, öbürünü geçirmez.' },
      { keys: 'Home ve End', does: 'Topuzu gidebileceği en uç değere taşır.' },
    ],
    says: ['Ages, group', 'From, slider, 9', 'To, slider, 12'],
    notes: ['Native’de topuzun adı etiketle birlikte okunur: "Ages, From".', 'Web’de `name` verilirse form iki değeri sırayla gönderir.'],
  },
  related: ['Slider', 'NumberInput', 'DatePicker'],
} satisfies ComponentDoc;
