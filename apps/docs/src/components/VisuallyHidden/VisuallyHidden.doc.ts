import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Ekranda görünmeyen, yalnızca ekran okuyucunun okuduğu yazı.',
  when: ['Anlam yalnızca çizimle veriliyorsa: üç yıldız, dolan pati.', 'Ekranda olan bir değişiklik söylenecekse: "2 words found".', 'Bir bölümün başlığı ekranda gereksizse ama okuyucuya yol gösterecekse.'],
  whenNot: [
    { text: 'Yazı herkese gerekliyse', use: 'Text' },
    { text: 'İkonun adıysa: ikonun kendi `label` prop’u vardır', use: 'Icon' },
    { text: 'Butonun adıysa: `label` prop’u vardır', use: 'IconButton' },
  ],
  anatomy: { story: 'Overview', parts: [{ name: 'Yazı', selector: '.tg-hidden', text: '1 px yer tutar ve kırpılır. Komşusunu itmez, sayfayı taşırmaz.' }] },
  rules: [
    { id: 'same-news', do: 'Gören de duyan da üç yıldızı biliyor.', dont: 'Bilgi yalnızca ekran okuyucuya veriliyor.', why: 'Gizli yazı görünenin karşılığıdır. Gören çocuğun bilmediği bir şeyi söylüyorsa o yazı ekranda olmalıdır.' },
    { id: 'no-repeat', do: 'Ekranda yazanı yinelemiyor.', dont: 'Ekrandaki yazı bir kez de gizli yazılmış.', why: 'Ekran okuyucu aynı cümleyi iki kez okur ve çocuk ikinci bir şey var sanır.' },
    { id: 'no-hint', do: 'Ne olduğunu söylüyor.', dont: 'Nereye basılacağını anlatıyor.', why: 'Ekran okuyucu butona nasıl basılacağını zaten söyler. Uzun yönerge asıl bilgiyi geciktirir.' },
  ],
  behavior: [
    { topic: '`live`', text: 'Yazı değişince okunur. `polite` sırasını bekler, `assertive` sözü keser.' },
    { topic: 'İlk çizim', text: 'Bölge baştan ekranda durur, yazısı sonradan değişir. Yazısıyla birlikte eklenen bölge söylenmez.' },
    { topic: 'Dar kap', text: 'Yoktur: yazı görünmez ve yer kaplamaz.' },
    { topic: 'Uzun metin', text: 'Tamamı okunur. Uzun açıklama dinleyeni yorar, bir iki cümlede bitirin.' },
    { topic: 'Boş hâl', text: 'Boş bölge susar. `live` bölge baştan boş durabilir, yazısı gelince okunur.' },
    { topic: 'Hata hâli', text: 'Hatayı göstermek için kullanılmaz. Ekran okuyucuya söylenen hata ekranda da yazmalıdır.' },
  ],
  motion: { moments: [] },
  writing: {
    rules: ['Ekranda yazsaydı nasıl yazılacaksa öyle yazılır.', 'Sayı ve birim birlikte söylenir: "3 stars".'],
    examples: [
      { audience: 'child', good: '3 stars', bad: 'Star icon star icon star icon' },
      { audience: 'adult', good: 'Report updated', bad: 'Success' },
    ],
  },
  accessibility: { keyboard: [], says: ['3 stars'], notes: ['Odak alan bir öğe bunun içine konmaz: odak görünmez bir yere gider.'] },
  related: ['Text', 'Icon', 'SkipLink'],
} satisfies ComponentDoc;
