import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Aynı içerik üstünde çalışan ikonlu işler, yalnızca yetişkin ekranında.',
  when: ['Üç ya da daha çok küçük iş aynı şeye yapılıyorsa: bir ders, bir rapor.', 'İşler sık kullanılıyor ve ikonları tanınıyorsa.', 'Klavyeyle çalışan kişi hepsini tek durakta gezsin istiyorsanız.'],
  whenNot: [
    { text: 'Ekranda tek ana iş varsa', use: 'ActionBar' },
    { text: 'İşler seyrek kullanılıyorsa', use: 'DropdownMenu' },
    { text: 'Seçeneklerden biri seçilecekse', use: 'SegmentedControl' },
    { text: 'Bölümler arasında geçilecekse', use: 'Tabs' },
  ],
  anatomy: {
    story: 'Default',
    width: 360,
    parts: [
      { name: 'Buton', selector: '.ds-icon-button', text: 'İkon görünür, adı okunur. Fareyle üstünde durunca adı balonda çıkar.' },
      { name: 'Seçili buton', selector: '[aria-pressed="true"]', text: 'Açılıp kapanan iş açıkken.' },
      { name: 'Ayraç', selector: '.ds-toolbar__separator', text: 'Birlikte kullanılan işleri ayırır.' },
      { name: 'More', selector: '[aria-haspopup="menu"]', text: 'Sığmayan işler burada, adlarıyla durur.' },
    ],
  },
  rules: [
    { id: 'group-by-use', do: 'Birlikte kullanılan işler yan yana.', dont: 'Her işin arasında çizgi var.', why: 'Çizgi bir öbeğin bittiğini söyler. Her yerde olursa hiçbir öbek görünmez.' },
    { id: 'delete-last', do: 'Silme sonda, çizginin ardında.', dont: 'Silme en başta.', why: 'En çok baştaki butona basılır. Silme oradaysa yanlışlıkla basılır.' },
    { id: 'main-outside', do: 'Ana iş yazılı bir buton.', dont: 'Ana iş küçük ikonların arasında.', why: 'Kişi yapacağı ana işi ikonlardan tahmin etmemeli. Yazılı buton hemen bulunur.' },
  ],
  behavior: [
    { topic: 'Dar kap', text: 'Sığmayan işler sondan başlayarak “More” menüsüne geçer. Kap genişleyince geri gelir.' },
    { topic: 'Sıra', text: 'En çok kullanılanı başa koyun: dar ekranda yalnızca baştakiler görünür kalır.' },
    { topic: 'Aradaki boşluk', text: 'Her boyda dokunma alanları arasında 8 piksel kalır. Küçük butonların görünen arası bu yüzden daha açıktır.' },
    { topic: 'Ayraç', text: 'Sıranın ucuna denk gelen ayraç çizilmez.' },
    { topic: 'Genişlik', text: 'Bulunduğu kabın bütün genişliğini alır. Yanındaki başlıkla aynı satırda kalan yeri kullanır.' },
    { topic: 'Kapalı iş', text: 'Yerinde kalır ve odak alır, basınca bir şey yapmaz.' },
    { topic: 'Uzun metin', text: 'Adlar satırda görünmez, ikonun ipucunda yazar. “More” menüsünde uzun ad alt satıra iner.' },
    { topic: 'Boş hâl', text: 'Yoktur: iş yoksa araç çubuğu da konmaz. Kullanılamayan iş yerinde kapalı durur.' },
    { topic: 'Hata hâli', text: 'Çubuk hatayı göstermez. Yarıda kalan işi `Toast` söyler.' },
  ],
  motion: {
    story: 'Default',
    moments: [
      { when: 'Butona basınca', what: 'Buton iner, ikonun kendi hareketi varsa bir kez oynar.', tokens: ['motion.press-in', 'motion.press-out'] },
      { when: 'Sığan buton sayısı değişince', what: 'Hareket yoktur; pencere boyu değişirken göz yorulmaz.', tokens: [] },
    ],
  },
  writing: {
    rules: ['Ad bir iştir ve kısadır: "Make a copy".', 'Aynı ad menüde de görünür; tek başına anlaşılmalı.', '`label` neyin işleri olduğunu söyler: "Lesson actions".'],
    examples: [
      { audience: 'adult', good: 'Make a copy', bad: 'Duplicate item' },
      { audience: 'adult', good: 'Lesson actions', bad: 'Toolbar' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Sıraya girer, bir daha basınca çıkar. Son kullanılan butona döner.' },
      { keys: 'Sol ve sağ ok', does: 'Butonlarda gezer, sondan başa döner.' },
      { keys: 'Home ve End', does: 'İlk ve son butona gider.' },
      { keys: 'Enter ya da Boşluk', does: 'İşi yapar.' },
      { keys: 'Aşağı ok', does: '"More" üzerindeyken menüyü açar.' },
    ],
    says: ['Lesson actions, toolbar', 'Pin, toggle button, pressed', 'More actions, pop-up button'],
    notes: ['Odaktaki buton menüye geçerse odak "More" butonuna gider.', 'Native’de ok tuşu yoktur; okuyucu butonları sırayla gezer, uzun basınca adı görünür.'],
  },
  related: ['IconButton', 'DropdownMenu', 'ActionBar', 'Tooltip'],
} satisfies ComponentDoc;
