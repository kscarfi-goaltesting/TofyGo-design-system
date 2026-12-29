import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Basınca açık kalan, yeniden basınca kapanan buton: altyazı, yavaş ses.',
  when: ['Bakılan şeyin bir özelliği hemen açılıp kapanacaksa: "Captions", "Slow".', 'Açık olduğu, işin yanında hep görünecekse.', 'İki ya da üç özellik birbirinden bağımsız açılacaksa.'],
  whenNot: [
    { text: 'Ayarlar ekranında kalıcı bir tercihse', use: 'Switch' },
    { text: 'Seçeneklerden yalnızca biri açık olacaksa', use: 'SegmentedControl' },
    { text: 'Bir listeyi süzüyorsa ya da konu seçtiriyorsa', use: 'Chip' },
    { text: 'Yazıya yer yoksa ve ikon tek başına anlaşılıyorsa', use: 'IconButton' },
  ],
  anatomy: {
    story: 'Selected',
    parts: [
      { name: 'Zemin', selector: '.ds-toggle-button', text: 'Kapalıyken kenarlı ve boş, açıkken dolu. Ölçüsü aynı boydaki butonla aynıdır.' },
      { name: 'İkon', selector: '.ds-icon-swap', text: 'Açılınca yerine onay işareti ya da `selectedIcon` gelir.' },
      { name: 'Yazı', selector: '.ds-button__label', text: 'Açılan şeyin adı. Açılınca değişmez.' },
    ],
  },
  rules: [
    { id: 'name-stays', do: 'Ad açılan şeyin adı: "Captions".', dont: 'Ad açılınca değişmiş: "Hide captions".', why: 'Onay işareti "Hide captions" yanında durunca altyazı var mı yok mu anlaşılmaz. Durumu işaret söyler, ad yerinde kalır.' },
    { id: 'icon-changes', do: 'Açılınca ikon da değişiyor.', dont: 'Açılınca yalnızca renk değişiyor.', why: 'Rengi ayırt edemeyen biri hangisinin açık olduğunu göremez.' },
    { id: 'one-of-many', do: 'İki hızdan biri SegmentedControl ile seçiliyor.', dont: 'İki hız iki ayrı buton, ikisi birden açık.', why: 'ToggleButton komşusunu kapatmaz. Biri açılınca öbürü kapanacaksa bu tek bir seçimdir.' },
    { id: 'not-an-action', do: 'Tek seferlik iş düz butonla başlıyor.', dont: 'Tek seferlik iş açık kalan butonla başlıyor.', why: 'İş bitince buton açık kalır. Çocuk "şimdi ne açık?" diye arar, açık olan bir şey yoktur.' },
  ],
  behavior: [
    { topic: 'Dar kap', text: 'Genişliği yazısı kadardır ve kabını aşmaz. `fullWidth` verilirse kabı doldurur.' },
    { topic: 'Uzun metin', text: 'Yazı ikinci satıra iner, kesilmez. İkon yazının başında, ortada kalır.' },
    { topic: 'Açılınca', text: 'Kenarın yerini dolu zemin, ikonun yerini onay işareti alır. Genişlik değişmez, komşular kaymaz.' },
    { topic: 'Kapalıyken', text: 'Açık olduğu onay işaretinden yine görünür. Klavyeyle gelinir ama basılmaz. Nedeni yakınında yazar.' },
    { topic: 'Boy', text: 'Verilmezse kitle belirler: çocukta 56 px, yetişkinde 48 px. `xs` çocuk ekranında geliştiriciyi uyarır.' },
    { topic: 'Grubun içinde', text: '`ButtonGroup` içinde boyunu ve biçimini gruptan alır. Her buton kendi başına açılır.' },
    { topic: 'Boş hâl', text: 'Yoktur: yazı ve ikon her zaman verilir.' },
    { topic: 'Hata hâli', text: 'Yoktur. İstenen açılamadıysa buton yeniden kapanır, nedenini `Toast` söyler.' },
  ],
  motion: {
    moments: [
      { when: 'Basınca', what: '2 px iner ve bir ton koyulaşır, bırakınca döner.', tokens: ['motion.press-in', 'motion.press-out', 'motion.trace'] },
      { when: 'Açılınca', what: 'Zemin gelir. İkon silinir, yerine onay işareti oturur.', tokens: ['motion.state', 'motion.fade', 'motion.check'] },
      { when: 'Kapanınca', what: 'Aynı yoldan döner: işaret silinir, ikon yerine gelir.', tokens: ['motion.fade', 'motion.state'] },
    ],
  },
  writing: {
    rules: ['Açılan şeyin adı, bir ya da iki kelime.', '"On", "off", "show", "hide" yazılmaz; durumu buton gösterir.', 'Sonunda nokta olmaz.'],
    examples: [
      { audience: 'child', good: 'Captions', bad: 'Turn captions on' },
      { audience: 'child', good: 'Slow', bad: 'Slow mode is off' },
      { audience: 'adult', good: 'Meanings', bad: 'Hide meanings' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Butona gelir. Kapalı butona da gelir.' },
      { keys: 'Enter, Boşluk', does: 'Açar ya da kapatır.' },
    ],
    says: ['Captions, toggle button, not pressed', 'Captions, toggle button, pressed', 'Telefonda: Captions, selected, button'],
    notes: ['Okuyucu adı ve durumu ayrı söyler. İkisi birlikte değişirse anlam ters döner; bu yüzden ad yerinde kalır.', 'Görünen yazı yetmiyorsa `accessibilityLabel` verin: "Captions for the film". Görünen yazı bu adın içinde geçmeli.'],
  },
  related: ['Switch', 'SegmentedControl', 'ButtonGroup', 'IconButton', 'Chip'],
} satisfies ComponentDoc;
