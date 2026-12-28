import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Yerini baştan ayıran, gelmezse yerine ne olduğunu yazan görsel.',
  when: ['Kartta, listede ya da pasaportta bir çizim ya da fotoğraf göstermek için.', 'Görselin gelişi sayfayı kaydırmasın istendiğinde.'],
  whenNot: [
    { text: 'Görsel sorunun kendisiyse', use: 'LearningImage' },
    { text: 'Yan yana dört adım anlatılacaksa', use: 'ProcessFrames' },
    { text: 'Tofy gösterilecekse', use: 'CharacterStage' },
    { text: 'Küçük bir işaretse', use: 'Icon' },
  ],
  anatomy: {
    story: 'Default',
    parts: [{ name: 'Çerçeve', selector: '.ds-image', text: 'Oranı baştan bellidir. Beklerken düz bir yüzey, görsel gelince yalnızca görsel.' }],
  },
  rules: [
    { id: 'alt', do: 'Alt metin görünen şeyi söylüyor.', dont: 'Alt metin dosyanın adı.', why: 'Görsel gelmezse ekranda bu yazı durur. Görmeyen çocuk da yalnızca bunu duyar.' },
    { id: 'whole', do: 'Saydam çizim bütün olarak sığıyor.', dont: 'Şemsiyenin tepesi kesilmiş.', why: 'Kelime çiziminde kesilen parça nesneyi tanınmaz yapar. `fit="contain"` hepsini gösterir.' },
    { id: 'no-text', do: 'Yazı görselin altında.', dont: 'Yazı görselin üstünde.', why: 'Görselin üstündeki yazı her resimde okunmaz. Büyütülmez ve ekran okuyucuya ulaşmaz.' },
  ],
  behavior: [
    { topic: 'Boş hâl', text: 'Görsel beklenirken yeri ayrılmıştır, durduğu zeminin tonundadır. Gelince hiçbir şey kaymaz.' },
    { topic: 'Hata hâli', text: 'Görsel gelmezse çerçevede alt metin görünür. Uzunsa çerçeve uzar, yazı kesilmez.' },
    { topic: 'Süs görseli', text: '`alt=""` verilir. Okunmaz, gelmezse yerine bir şey yazılmaz.' },
    { topic: 'Yükleme', text: 'Ekrana yaklaşınca yüklenir. İlk ekranda görünen görsele `priority` verilir.' },
    { topic: 'Dar kap', text: 'Kabını doldurur ve oranını korur. Daralınca yüksekliği de birlikte küçülür.' },
    { topic: 'Yazının yanında', text: '`width` verilen görsel satırda 128, 160, 240 ya da 320 px durur, kalan yer yazınındır. Yer darsa küçülür.' },
    { topic: 'Uzun metin', text: 'Yalnızca alt metin yazıdır. Ekran okuyucu tamamını söyler, görsel gelmezse çerçeve ona göre uzar.' },
  ],
  motion: { moments: [{ when: 'Yüklenince', what: 'Zemin silinir, görsel belirir. Yeri değişmez.', tokens: ['motion.fade'] }] },
  writing: {
    rules: ['Alt metin görünen şeyi söyler, "A picture of" diye başlamaz.', 'Bir sorunun cevabını ele vermez.', 'Süs görselinde boş bırakılır.'],
    examples: [
      { audience: 'child', good: 'A cat on a bench', bad: 'Image of a cat, cat.png' },
      { audience: 'adult', good: 'Istanbul by the sea', bad: 'Photo' },
    ],
  },
  accessibility: {
    keyboard: [],
    says: ['Two children in a greenhouse, image'],
    notes: ['Alt metin zorunludur. Boş bırakmak bir karardır: "bu görsel süs" demektir.', 'Görsel gelmese de adı aynı kalır.'],
  },
  related: ['LearningImage', 'AspectRatio', 'Icon', 'Card'],
} satisfies ComponentDoc;
