import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'İlgili birkaç bilgiyi tek kutuda toplar; istenirse kartın tamamı dokunulur.',
  when: ['Bir şehri, oyunu ya da sınıfı özetlemek için.', 'Birkaç seçenek arasından birini kartla seçtirmek için.', 'Formu ya da raporu zeminden ayırmak için.'],
  whenNot: [
    { text: 'Alt alta çok sayıda benzer satır varsa', use: 'ListItem' },
    { text: 'Bir oyuna girilecekse', use: 'GameCard' },
    { text: 'Marka rengiyle büyük bir an anlatılacaksa', use: 'Surface' },
    { text: 'Sorunun şıkkıysa', use: 'AnswerOption' },
  ],
  anatomy: {
    story: 'Selectable',
    parts: [
      { name: 'Kutu', selector: '.ds-card', text: '24 px köşe. Gölge yoktur, zemin rengiyle ayrılır.' },
      { name: 'İçerik', selector: '.ds-card__content', text: 'En çok bir ikon, bir ad ve bir cümle.' },
      { name: 'Onay işareti', selector: '.ds-card:has([aria-pressed="true"]) .ds-card__mark', text: 'Yalnızca seçili kartta. Kenar da kalınlaşır.' },
    ],
  },
  rules: [
    { id: 'one-action', do: 'Kartın tamamı dokunuluyor.', dont: 'Dokunulan kartın içinde bir buton daha var.', why: 'İki hedef üst üste gelince parmak yanlış olana basar. Ekran okuyucu da iç içe iki buton duyar.' },
    { id: 'one-sentence', do: 'Bir ad, bir cümle.', dont: 'Kartın içi paragraf dolu.', why: 'Kart bir özettir. Uzun metin açılan ekranda okunur.' },
    { id: 'no-card-in-card', do: 'Kartın içinde boşlukla ayrılmış satırlar.', dont: 'Kartın içinde kart.', why: 'İç içe kutular ekranı bir panele çevirir ve her kenar dikkat ister.' },
  ],
  behavior: [
    { topic: 'Dar kap', text: 'Kabının genişliğini doldurur. Yan yana durması için `Grid` kullanılır.' },
    { topic: 'Satırın içinde', text: 'Tek harfli kart da komşusu kadar yer ister. Yer daralınca kartlar birlikte küçülür.' },
    { topic: 'Dokunulan kart', text: '`onPress` verilince kenarı görünür, basınca 2 px iner.' },
    { topic: 'Seçilen kart', text: 'Kenar kalınlaşır ve onay işareti çıkar. Kart kıpırdamaz, boyu değişmez.' },
    { topic: 'Eşit boy', text: 'Yan yana kartlar en uzununun boyundadır. İçeriği `Stack grow` ise kartı doldurur, butonlar aynı hizada durur.' },
    { topic: 'Boylar', text: 'Boy yalnızca iç boşluktur: `md` 16 px, `lg` 24 px.' },
    { topic: 'Uzun metin', text: 'İçerik alt satıra iner ve kart uzar. Hiçbir şey kesilmez.' },
    { topic: 'Boş hâl', text: 'Boş kart çizilmez. İçerik henüz yoksa içine `EmptyState`, bekleniyorsa `Skeleton` konur.' },
    { topic: 'Hata hâli', text: 'Kartın kendi hata hâli yoktur. Yüklenemeyen içeriğin yerine `Alert` konur.' },
  ],
  motion: {
    story: 'Pressable',
    moments: [
      { when: 'Basınca', what: 'Kart 2 px iner ve bir ton koyulaşır.', tokens: ['motion.press-in', 'offset.press'] },
      { when: 'Bırakınca', what: 'Yerine döner, koyu ton biraz geç silinir.', tokens: ['motion.press-out', 'motion.trace'] },
      { when: 'Seçilince', what: 'Onay işareti eğik gelir, düz oturur.', tokens: ['motion.check', 'tilt.mark'] },
    ],
  },
  writing: {
    rules: ['Ad önce gelir, açıklama tek cümledir.', 'Dokunulan kartta "tap here" yazılmaz.'],
    examples: [
      { audience: 'child', good: 'Flashcards. Twelve words to turn.', bad: 'Click here to play Flashcards' },
      { audience: 'adult', good: 'Sınıf 4B. 18 çocuk.', bad: 'Sınıf bilgileri kartı' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Dokunulan karta gelir. Dokunulmayan kart odak almaz.' },
      { keys: 'Enter, Boşluk', does: 'Karta basar.' },
    ],
    says: ['Flashcards, button', 'Flashcards, button, selected'],
    notes: ['Adı içindeki yazılardan gelir. Yetmiyorsa `accessibilityLabel` verin.', 'Seçilen kartın durumu kenar ve işaretle görünür, yalnızca renkle değil.'],
  },
  related: ['Surface', 'ListItem', 'Grid', 'GameCard'],
} satisfies ComponentDoc;
