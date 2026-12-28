import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Bir işin adımlarını kare kare gösterir, istenirse çocuk kareleri sıraya koyar.',
  when: ['Bir şeyin nasıl olduğu okunurken: göl nasıl oluştu, bitki nasıl büyüdü.', 'Çocuktan olayları sıraya koyması istenirken.'],
  whenNot: [
    { text: 'Tek görsel yetiyorsa', use: 'LearningImage' },
    { text: 'Çocuğun kendi ilerlemesi gösterilecekse', use: 'Stepper' },
    { text: 'İki şey eşleştirilecekse', use: 'MatchPair' },
  ],
  anatomy: {
    story: 'Ordering',
    width: 640,
    parts: [
      { name: 'Kare', selector: '.ds-process-frames__card', text: 'Bir adım. Beyaz kart, 24 px köşe.' },
      { name: 'Görsel ve cümle', selector: '.ds-process-frames__grip', text: 'Kartın tutulan yeri. Sürükleme buradan başlar.' },
      { name: 'Taşıma butonları', selector: '.ds-process-frames__moves', text: 'Kareyi bir yer öne ya da sona alır.' },
    ],
  },
  rules: [
    { id: 'no-number', do: 'Karıştırılmış karelerde numara yok.', dont: 'Karelerin üstünde adım numarası var.', why: 'Numara cevaptır. Sıralama sorusunda bileşen onu kendisi gizler, cümleye de yazılmaz.' },
    { id: 'buttons-stay', do: 'Her karede taşıma butonu var.', dont: 'Yalnızca sürükleme anlatılıyor.', why: 'Klavye, ekran okuyucu ya da küçük eller sürükleyemeyebilir. Buton herkese çalışır.' },
    { id: 'same-shape', do: 'Cümleler benzer uzunlukta.', dont: 'Bir kare uzun, öbürü tek kelime.', why: 'Uzun cümle o kareyi önemli gösterir. Kareler eşit durunca göz yalnızca sırayı izler.' },
  ],
  behavior: [
    { topic: 'İki kullanım', text: '`answer` verilmezse süreç okunur ve numaralar görünür. Verilirse kareler taşınır, numara görünmez.' },
    { topic: 'Denetleme', text: '`checked` her `true` olduğunda sıra bir kez denetlenir. Kare taşınınca uygulama onu `false` yapar.' },
    { topic: 'Yerini bulan kare', text: 'Yeşil olur, sağ üst köşesine işaret basılır ve kilitlenir. Öbür kareler onun üstünden atlayarak yer değiştirir.' },
    { topic: 'Dar kap', text: 'Okunan süreç ikişer durur, `lg` boyda alt alta iner. Sıralama hep alt altadır, butonlar yukarı ve aşağı bakar.' },
    { topic: 'Büyük yazı', text: 'Sütunlar yazıyla birlikte genişler, kareler alt alta iner. Kelime bölünmez.' },
    { topic: 'Geniş kap', text: '600 px üstünde kareler soldan sağa dizilir. Dörtten çok kare iki sıraya bölünür.' },
    { topic: 'Sürükleme', text: "Web'de görselden tutulur. Native'de kart kısa bir an basılı tutulunca kalkar, ekran kaydırması bozulmaz." },
    { topic: 'Uzun metin', text: 'Karenin altındaki yazı alt satıra iner. Aynı sıradaki kareler birlikte uzar.' },
    { topic: 'Boş hâl', text: 'Yoktur: en az iki kare verilir. Çizimi olmayan karede yalnızca yazı durur.' },
    { topic: 'Hata hâli', text: 'Yanlış sıra kırmızı olmaz, yumuşak bir ses duyulur. Yerini bulan kareler kalır, öbürleri yeniden taşınır.' },
  ],
  motion: {
    story: 'Playable',
    moments: [
      { when: 'Kare butonla taşınınca', what: 'Hafifçe büyür, ötekilerin üstünden kayar, varınca basıp oturur. Yer verenler altından geçer.', tokens: ['motion.lift', 'motion.slide', 'motion.land'] },
      { when: 'Kare tutulunca', what: 'Kart aynı boyda kalkar ve parmağı izler. Boşalan yer kesik çizgiyle bekler.', tokens: ['motion.lift'] },
      { when: 'Sıra tamamlanınca', what: 'Kareler soldan sağa birer kez basar, süreç oynamış gibi olur.', tokens: ['motion.place', 'delay.segment'] },
    ],
  },
  writing: {
    rules: ['Kare başına bir cümle, en fazla sekiz kelime.', 'Sıralama sorusunda "first" ve "then" gibi kelimeler sırayı ele verebilir, bilerek kullanılır.'],
    examples: [
      { audience: 'child', good: 'The rock stopped the water.', bad: 'Step 3: Lava dam formation' },
      { audience: 'child', good: 'Put the pictures in order.', bad: 'Drag and drop the items below' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Taşıma butonları arasında gezer.' },
      { keys: 'Enter ya da Boşluk', does: 'Kareyi bir yer taşır. Odak aynı butonda kalır.' },
      { keys: 'Esc', does: 'Süren sürüklemeden vazgeçer, kare eski yerine döner.' },
    ],
    says: ['Step 1. A river runs past a tall mountain, image', 'Move earlier: The rock stopped the water, button', 'Place 2 of 4: The rock stopped the water.', '2 of 4 in place. Not yet.', 'Yes! All in place.'],
    notes: ['Karenin yeri ekranda yazmaz, yalnızca okuyucuya söylenir.', 'Taşınan karenin yeni yeri duyurulur.', 'Denetimin sonucu tek cümleyle duyurulur: kaç kare yerinde, sıra tamam mı.'],
  },
  related: ['LearningImage', 'QuestionHeader', 'MatchPair', 'FeedbackBar'],
} satisfies ComponentDoc;
