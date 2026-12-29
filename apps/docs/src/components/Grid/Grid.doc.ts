import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Eşit genişlikte parçaları kaba göre bir ya da birkaç sütuna dizen düzen.',
  when: ['Kelime kartları, oyunlar ya da pasaport sayfaları gibi eş parçalar dizilecekse.', 'Telefonda iki, tablette dört sütun istiyorsanız ve kırılım yazmak istemiyorsanız.'],
  whenNot: [
    { text: 'Parçalar farklı işlerse ve alt alta duracaksa', use: 'Stack' },
    { text: 'Satırlarda karşılaştırılacak sayı varsa', use: 'Table' },
    { text: 'Yalnızca birkaç kelime yan yana duracaksa', use: 'Stack' },
  ],
  anatomy: { story: 'Default', parts: [{ name: 'Izgara', selector: '.ds-grid', text: 'Sütun sayısını kendi genişliğinden bulur. Aynı satırdaki kartlar eşit yüksektir.' }] },
  rules: [
    { id: 'same-shape', do: 'Bütün parçalar aynı türden.', dont: 'Kart, buton ve yazı aynı ızgarada.', why: 'Izgara "bunlar birbirinin eşi" der. Farklı parça sırayı bozar ve aranırken atlanır.' },
    { id: 'breathing', do: 'Parça, içindekini rahat gösteriyor.', dont: 'Kartlar sıkışmış, kelime ikiye bölünmüş.', why: 'Bir sütun fazlası her kartı okunmaz yapar. Önce kelime sığmalı, sonra sütun sayısı.' },
    { id: 'left-over', do: 'Tek kalan kart sütununda duruyor.', dont: 'Tek kalan kart bütün satırı kaplıyor.', why: 'Büyüyen kart daha önemliymiş gibi görünür. Oysa yalnızca sona kalmıştır.' },
  ],
  behavior: [
    { topic: 'Sütun sayısı', text: '`itemWidth` bir parçanın en küçük genişliğidir: 128, 160, 240 ya da 320 px.' },
    { topic: 'Üst sınır', text: '`maxColumns` geniş ekranda da aşılmaz.' },
    { topic: 'Dar kap', text: 'Parça kabından geniş olamaz. En sonunda tek sütuna iner.' },
    { topic: 'Yükseklik', text: 'Aynı satırdaki kartlar en uzununa eşitlenir.' },
    { topic: 'Uzun metin', text: 'Yazısı uzayan kart satırını uzatır. Aynı satırdaki öbür kartlar da onunla uzar.' },
    { topic: 'Boş hâl', text: 'Parça yoksa yer kaplamaz. Listenin boş olduğunu `EmptyState` söyler.' },
    { topic: 'Hata hâli', text: 'Yoktur: yalnızca dizer. Yüklenemeyen listenin yerine `Alert` konur.' },
  ],
  motion: { moments: [] },
  writing: {
    rules: ['Kendi yazısı yoktur. Üstüne bir başlık konur ve kartlarda aynı bilgi aynı sırada yazılır.'],
    examples: [
      { audience: 'child', good: 'Words for today', bad: 'Word grid' },
      { audience: 'adult', good: 'Your classes', bad: 'All items' },
    ],
  },
  accessibility: { keyboard: [], says: ['list, 6 items'], notes: ['Kartlar bir listeyse web’de `as="ul"` verilir ve her kart bir `li` içine konur.', 'Okuma sırası soldan sağa, yukarıdan aşağıya; yazıldığı sıradır.'] },
  related: ['Stack', 'Card', 'Table'],
} satisfies ComponentDoc;
