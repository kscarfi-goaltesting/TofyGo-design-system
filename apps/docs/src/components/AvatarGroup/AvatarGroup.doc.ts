import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Bir sınıfı ya da aileyi yan yana duran işaretlerle gösterir, sığmayanı sayıyla yazar.',
  when: ['Bir kartta "bu sınıfta kimler var" sorusuna bir bakışta yanıt vermek için.', 'Ailedeki çocukları tek satırda göstermek için.'],
  whenNot: [
    { text: 'Her kişiye ayrı ayrı dokunulacaksa', use: 'ChildRow' },
    { text: 'Tek kişi varsa', use: 'Avatar' },
    { text: 'Yalnızca kaç kişi olduğu önemliyse: "24 children" yazın', use: 'Text' },
  ],
  anatomy: {
    story: 'Default',
    parts: [
      { name: 'Kişi', selector: '.ds-avatar', text: 'Her kişi bir `Avatar`. Üst üste binmezler, harfleri okunur.' },
      { name: 'Kalanlar', selector: '.ds-avatar-group__more', text: '`max` sayısını aşan kişiler. Rengi sakindir, bir kişi sanılmaz.' },
    ],
  },
  rules: [
    { id: 'no-rank', do: 'Sıra alfabetik.', dont: 'Öne en çok yıldız alan konmuş.', why: 'Sıra bir başarı listesi gibi okunur. Çocuklar arkadaşlarıyla değil, kendi dünüyle karşılaştırılır.' },
    { id: 'few', do: 'Beş kişi ve kalan sayı.', dont: 'Yirmi dört işaret arka arkaya.', why: 'Uzun dizide kimse aranmaz, yalnızca yer kaplar. Tam liste kendi sayfasında durur.' },
    { id: 'label', do: 'Hangi sınıf olduğu yazıyor.', dont: 'İşaretler tek başına duruyor.', why: 'Grubun adı görünmüyorsa öğretmen hangi sınıfa baktığını bilemez.' },
  ],
  behavior: [
    { topic: 'Biçim', text: '`shape="circle"` herkesi ve kalan sayıyı daire yapar. Tek kişi başka biçim almaz.' },
    { topic: 'Dar kap', text: 'Sığmayan işaretler alt satıra iner, hiçbiri kesilmez.' },
    { topic: 'Kalan sayı', text: '`max` verilmezse herkes görünür. Verilirse kalanlar "+3" diye yazılır.' },
    { topic: 'Uzun metin', text: 'Adlar görünmez, ekran okuyucu tek tek söyler. Adı okunması gereken yerde `ChildRow` kullanılır.' },
    { topic: 'Boş hâl', text: 'Kimse yoksa grup konmaz. Yerine bir `EmptyState` gelir.' },
    { topic: 'Hata hâli', text: 'Bir damga inemezse o kişinin baş harfi görünür. Öbürleri yerinden oynamaz.' },
  ],
  motion: { moments: [] },
  writing: {
    rules: ['Grubun adı kişilerin kim olduğunu söyler: sınıfın adı ya da "Family".'],
    examples: [{ audience: 'adult', good: 'Class 4A', bad: 'Top students' }],
  },
  accessibility: {
    keyboard: [],
    says: ['Class 4A, list, 6 items', 'Deniz, image', '3 more people'],
    notes: ['Web’de her kişi ayrı okunur. Telefonda grup tek durakta okunur: "Class 4A: Deniz, Mira and 3 more people".'],
  },
  related: ['Avatar', 'ChildRow', 'Card'],
} satisfies ComponentDoc;
