import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Kısa bir kurulumun adımlarını, bulunulan yeri ve kalanını gösteren sıra.',
  when: ['İş iki ile beş adımda biter ve sırası bellidir: sınıf kurmak.', 'Kullanan kaç adım kaldığını bilmek ister.'],
  whenNot: [
    { text: 'Bir dersin soruları ilerliyorsa', use: 'LessonProgress' },
    { text: 'Yalnızca bir oran gösterilecekse', use: 'ProgressBar' },
    { text: 'Bölümler arasında serbestçe geçilecekse', use: 'Tabs' },
    { text: 'Dört becerinin ilerlemesiyse', use: 'SkillProgress' },
  ],
  anatomy: {
    story: 'WithDescriptions',
    parts: [
      { name: 'Biten adım', selector: '[data-state="done"] .ds-stepper__circle', text: 'Dolu daire ve tik.' },
      { name: 'Bulunulan adım', selector: '[data-state="current"] .ds-stepper__circle', text: 'Kalın kenar ve sayı.' },
      { name: 'Çizgi', selector: '.ds-stepper__line', text: 'Adım bitince sonrakine doğru dolar.' },
      { name: 'Adımın adı', selector: '[data-shown] .ds-stepper__label', text: 'Yatay sırada, dar kapta yalnızca bulunulan adımın adı yazar.' },
    ],
  },
  rules: [
    { id: 'few', do: 'Üç adım var.', dont: 'Sekiz adım var.', why: 'Çok adım işi olduğundan uzun gösterir. Beşten çoğu birleştirilir ya da ikiye bölünür.' },
    { id: 'verbs', do: 'Adımlar yapılacak işi söylüyor.', dont: 'Adımlar "Step 1", "Step 2".', why: 'Sayı zaten dairede yazıyor. Ad, adımda ne yapılacağını söyler.' },
    { id: 'not-a-lesson', audience: 'adult', do: 'Kurulum için kullanılıyor.', dont: 'Dersin soruları için kullanılıyor.', why: 'Çocuk derste adım saymaz. Sorular LessonProgress ile, beceriler patiyle gösterilir.' },
  ],
  behavior: [
    { topic: 'Dikey', text: '`orientation="vertical"` adımları alt alta dizer. Her adımın adı ve açıklaması dar ekranda da görünür. Açıklaması olan ya da telefonda baştan okunacak kurulumda kullanılır.' },
    { topic: 'Dar kap', text: 'Daireler tek sırada kalır, altında yalnızca bulunulan adımın adı ve "Step 2 of 4" yazar.' },
    { topic: 'Geniş kap', text: '600 px’ten genişte her adımın adı kendi dairesinin altındadır. Buna pencere değil adımların kendi eni karar verir.' },
    { topic: 'Geri dönmek', text: 'Adımlara basılmaz. Geri ve ileri, ekranın butonlarıyla gidilir; doldurulan bilgi silinmez.' },
    { topic: 'Bitiş', text: '`done` verilince bütün daireler dolar ve "Done" yazar.' },
    { topic: 'Uzun metin', text: 'Adımın adı alt satıra iner, daireler aynı hizada kalır.' },
    { topic: 'Boş hâl', text: 'Yoktur: adımı olmayan kurulumda bileşen konmaz.' },
    { topic: 'Hata hâli', text: 'Adım hatayı göstermez. Eksik alan kendi mesajını taşır ve ileri gidilmez.' },
  ],
  motion: {
    story: 'Live',
    moments: [
      { when: 'Adım bitince', what: 'Dolgu belirir, tik büyüyerek oturur.', tokens: ['motion.state', 'motion.check'] },
      { when: 'Sonraki adıma geçince', what: 'Çizgi yeni adıma doğru dolar.', tokens: ['motion.progress'] },
      { when: 'Azaltılmış harekette', what: 'Son hâl doğrudan belirir.', tokens: ['motion.reduced'] },
    ],
  },
  writing: {
    rules: ['Bir fiille başlar: "Add the children".', 'En çok dört kelime.', 'Açıklama bir örnek ya da kısa bir ipucudur.'],
    examples: [
      { audience: 'child', good: 'Pick a city', bad: 'City selection step' },
      { audience: 'adult', good: 'Sınıfına ad ver', bad: 'Sınıf bilgileri formu' },
    ],
  },
  accessibility: {
    keyboard: [{ keys: 'Tab', does: 'Durmaz. Adımlar basılmaz, yalnızca okunur.' }],
    says: ['Get ready, list, 3 items', 'Step 2 of 3, Try the microphone, You are here', 'Step 1 of 3, Pick a city, Done'],
    notes: ['Bulunulan adım `aria-current="step"` taşır.', 'Dar kapta yazmayan adlar da okunur.', 'Durum renkle birlikte tik, kalın kenar ve kelimeyle anlatılır.'],
  },
  related: ['LessonProgress', 'ProgressBar', 'SkillProgress', 'Tabs'],
} satisfies ComponentDoc;
