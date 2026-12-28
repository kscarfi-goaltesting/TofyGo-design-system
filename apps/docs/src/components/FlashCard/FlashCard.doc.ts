import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Dokununca dönen büyük kelime kartı: önünde çizim ve kelime, arkasında anlamı ya da örnek cümlesi.',
  when: ['Çocuk yeni kelimeleri tek tek çalışırken.', 'Kelimenin anlamı önce düşünülüp sonra görülecekse.', 'Ders sonunda kelimeler tekrar edilirken.'],
  whenNot: [
    { text: 'Kart dönmeyecekse', use: 'WordCard' },
    { text: 'Kapalı kartlar arasından eş aranacaksa', use: 'MemoryTile' },
    { text: 'Uzun bir açıklama okunacaksa', use: 'Card' },
  ],
  anatomy: {
    story: 'WithAudio',
    parts: [
      { name: 'Kart', selector: '.ds-flash-card__card', text: 'Tek renkli büyük yüzey. Sağ alt köşesinden pati izi taşar.' },
      { name: 'Çizim', selector: '.ds-flash-card__face .ds-word-face__art', text: 'Kelimenin çizimi. Çalarken kalkar.' },
      { name: 'Kelime', selector: '.ds-flash-card__face .ds-word-face__text', text: 'Öğretilen kelime, Atkinson ile.' },
      { name: 'Dönme işareti', selector: '.ds-flash-card__hint', text: 'Kartın arkası olduğunu gösterir.' },
      { name: 'Dinle butonu', selector: '.ds-flash-card__audio', text: 'İki yüzde de aynı yerdedir. Kartı çevirmez.' },
    ],
  },
  rules: [
    { id: 'short-back', do: 'Arkada tek kısa cümle var.', dont: 'Arkada üç cümlelik bir tanım var.', why: 'Çocuk kartı cevabı görmek için çevirir. Uzun tanım yeni bir okuma görevine döner.' },
    { id: 'one-big', do: 'Ekranda tek kart var.', dont: 'İki kart yan yana sıkışmış.', why: 'Kartın işi tek kelimeye bakmaktır. İkinci kart dikkati böler, yazı da daralır.' },
    { id: 'answer-behind', do: 'Anlam yalnızca arka yüzde.', dont: 'Türkçesi ön yüzde kelimeyle birlikte yazıyor.', why: 'Çocuk önce hatırlamaya çalışır, sonra bakar. Cevap önde durunca hatırlama adımı kaybolur.' },
  ],
  behavior: [
    { topic: 'Dokunma', text: 'Kartın her yeri çevirir. Yeniden dokununca ön yüze döner.' },
    { topic: 'Boy', text: 'En az 400 px yüksektir. Alçak ekranda ekranın yarısına iner ve çizimi küçülür, alttaki butona yer kalır.' },
    { topic: 'Pati izi', text: 'Yazının altında kalan boşluktadır, yazıya ve butona değmez. Yazı uzayınca küçülür, yer kalmayınca çizilmez.' },
    { topic: 'Dar kap', text: 'Kart kabını doldurur ve onunla daralır. Geniş yerde 400 px’te durur.' },
    { topic: 'Dil', text: 'Arka yüz Türkçeyse `backLang="tr"` verilir; ekran okuyucu onu Türkçe okur.' },
    { topic: 'Deste', text: '"Again" ve "I know it" butonları kartın dışındadır; sırayı uygulama yönetir.' },
    { topic: 'Uzun metin', text: 'Yazı alt satıra iner ve kart uzar. Uzun cümlede iki yüz birlikte büyür.' },
    { topic: 'Boş hâl', text: 'Çizim verilmezse kelime ön yüzün ortasında durur. Ses verilmezse buton çizilmez.' },
    { topic: 'Hata hâli', text: 'Ses gelmezse butonun altında ne olduğu yazar. Kart yine döner.' },
  ],
  motion: {
    story: 'WithAudio',
    moments: [
      { when: 'Dokununca', what: 'Kart kendi çevresinde döner. Azaltılmış harekette dönmez, yüzü değişir.', tokens: ['motion.flip', 'motion.fade'] },
      { when: 'Dönerken', what: 'Dinle butonu çekilir, kart yerine oturunca geri gelir. Yeni dokunuş dönüşü beklemez.', tokens: ['motion.fade'] },
      { when: 'Kelime çalarken', what: 'Çizim kalkar, ses bitince yerine basar.', tokens: ['motion.lift', 'motion.press-in'] },
    ],
  },
  writing: {
    rules: ['Önde tek kelime ya da kısa bir öbek yazar.', 'Arka yüz en çok 8 kelimelik bir cümledir.', 'Arka yüzde kelimenin kendisi tekrar edilmez.'],
    examples: [
      { audience: 'child', good: 'It keeps you dry in the rain.', bad: 'An umbrella is a folding canopy supported by ribs.' },
      { audience: 'child', good: 'You open a door with it.', bad: 'A key is a key.' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Karta, sonra dinle butonuna gelir.' },
      { keys: 'Enter ya da Boşluk', does: 'Kartı çevirir. Odak kartta kalır.' },
    ],
    says: ['Front side. umbrella, button, Turn the card', 'Back side. It keeps you dry in the rain, button', 'Listen: umbrella, button'],
    notes: ['Görünmeyen yüz ekran okuyucuya söylenmez.', 'Kart dönünce yeni yüzdeki yazı duyurulur.'],
  },
  related: ['WordCard', 'MemoryTile', 'GameCard'],
} satisfies ComponentDoc;
