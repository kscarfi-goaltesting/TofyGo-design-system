import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Ekranın, bölümün ya da kartın adı.',
  when: ['Her ekranın en üstünde bir tane.', 'Uzun ekranda yeni bir bölüm başlarken.', 'Kartın adı için: `card` boyu.'],
  whenNot: [
    { text: 'Sorunun cümlesiyse', use: 'QuestionHeader' },
    { text: 'Geri butonu ve bir işle birlikte duruyorsa', use: 'PageHeader' },
    { text: 'Öğretilen kelimeyse', use: 'WordCard' },
    { text: 'Yalnızca kalın yazılacak bir cümleyse', use: 'Text' },
  ],
  anatomy: { story: 'Display', parts: [{ name: 'Başlık', selector: '.ds-heading', text: 'Baloo 2, kalın. Markanın sesi burada duyulur, bu yüzden azdır.' }] },
  rules: [
    { id: 'one-big', do: 'Bir büyük başlık, altında sade yazı.', dont: 'Üst üste iki büyük başlık.', why: 'İkisi de bağırınca göz nereden başlayacağını bilemez.' },
    { id: 'name-not-sentence', do: 'Başlık kısa bir ad.', dont: 'Başlık uzun bir cümle.', why: 'Uzun başlık üç satıra iner, asıl iş ekranın altında kalır.' },
    { id: 'size-not-level', do: 'Küçük görünsün diye `size` değişmiş, düzey sırasında.', dont: 'Küçük görünsün diye düzey 2’den 5’e atlanmış.', why: 'Ekran okuyucu düzeylerle gezer. Atlanan düzey, eksik bir bölüm var gibi duyulur.' },
  ],
  behavior: [
    { topic: 'Boy', text: 'Verilmezse düzeyden gelir: 1 `display`, 2 `title`, 3 ve sonrası `card`.' },
    { topic: 'Dar kap', text: 'Yazı kabının genişliğine göre iki basamaktan birini alır. Ekranın başlığı (`display`) 600 px\'te, öbür boylar 840 px\'te büyür. Ekrana değil, içinde durduğu yere bakar.' },
    { topic: 'Uzun ad', text: 'Satırlar dengeli bölünür, son satırda tek kelime kalmaz. En çok iki satır, 60 karakter hedeflenir.' },
    { topic: 'Boş hâl', text: 'Yoktur: adı olmayan bölüme başlık konmaz.' },
    { topic: 'Hata hâli', text: 'Yoktur: başlık sonuç söylemez. Sonucu `Alert` ya da alanın kendi cümlesi söyler.' },
  ],
  motion: { moments: [] },
  writing: {
    rules: ['Bir addır: "My passport".', 'Yalnızca ilk harf ve özel adlar büyük yazılır.', 'Sonunda nokta olmaz.'],
    examples: [
      { audience: 'child', good: 'My passport', bad: 'Here Is Your Travel Passport' },
      { audience: 'adult', good: 'Bu hafta', bad: 'Haftalık Performans Değerlendirmesi' },
    ],
  },
  accessibility: {
    keyboard: [],
    says: ['My passport, heading level 1'],
    notes: ['Ekranda bir tane birinci düzey başlık olur ve düzey atlanmaz.', 'iOS ve Android düzeyi okumaz, yalnızca "heading" der.'],
  },
  related: ['Text', 'PageHeader', 'QuestionHeader'],
} satisfies ComponentDoc;
