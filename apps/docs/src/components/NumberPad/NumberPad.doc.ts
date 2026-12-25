import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Sayıyı büyük tuşlarla yazdırır, telefonun klavyesini açmaz.',
  when: ['Çocuk bir soruya sayıyla cevap veriyorsa.', 'Ebeveyn kapısında çarpma sorusu cevaplanıyorsa.'],
  whenNot: [
    { text: 'Yetişkin bir ayarı değiştiriyorsa', use: 'NumberInput' },
    { text: 'Uzunluğu belli bir kod yazılacaksa', use: 'PinInput' },
    { text: 'Birkaç hazır cevap varsa', use: 'AnswerGroup' },
  ],
  anatomy: {
    story: 'WithCheck',
    parts: [
      { name: 'Etiket', selector: '.ds-field__label', text: 'Neyin yazıldığını söyler.' },
      { name: 'Gösterge', selector: '.ds-field__box', text: 'Yazılan sayı. Bağlı klavyeden de yazılır.' },
      { name: 'Rakamlar', selector: '.ds-number-pad__key', text: 'Telefondaki sırayla: 1 sol üstte.' },
      { name: 'Onay', selector: '[data-look="submit"]', text: '`onSubmit` verilirse gelir. Sayı yazılınca açılır.' },
    ],
  },
  rules: [
    { id: 'one-check', do: 'Onay tuşu tuş takımının içinde.', dont: 'Hem onay tuşu hem ayrı bir buton var.', why: 'Ekranda tek ana buton olur. İki tane olunca çocuk hangisine basacağını bilemez.' },
    { id: 'limit', do: 'Cevap iki rakamsa sınır iki.', dont: 'Sınır yok, çocuk uzun bir sayı yazabiliyor.', why: 'Sınır yanlış dokunuşları yutar. Cevap da taşmaz.' },
    { id: 'big-keys', do: 'Tuşlar en az 56 px yüksek.', dont: 'Tuşlar küçültülmüş ve sıkışık.', why: 'Sekiz yaşındaki bir çocuk küçük tuşta komşusuna basar.' },
  ],
  behavior: [
    { topic: 'Telefonun klavyesi', text: 'Açılmaz. Göstergeye dokununca da tuşlar ekranda kalır.' },
    { topic: 'Bağlı klavye', text: 'Rakamlar, silme tuşu ve Enter çalışır.' },
    { topic: 'Boş hâl', text: 'Henüz rakam yokken silme ve onay tuşu kapalıdır.' },
    { topic: 'Dar kap', text: 'Tuşlar kapla birlikte daralır. Geniş yerde en çok 280 ya da 320 px olur, başparmağın yanında kalır.' },
    { topic: 'Uzun metin', text: '`maxLength` dolunca yeni rakam eklenmez. Gösterge taşmaz.' },
    { topic: 'Hata hâli', text: 'Yanlış sayıyı bileşen bilmez. Sonucu uygulama, göstergenin yakınında bir cümleyle söyler.' },
  ],
  motion: { story: 'Default', moments: [{ when: 'Tuşa basınca', what: 'Tuş 2 px iner ve bir ton koyulaşır, bırakınca döner.', tokens: ['motion.press-in', 'motion.press-out', 'motion.trace'] }] },
  writing: {
    rules: ['Etiket cevabın ne olduğunu söyler.', 'Onay tuşunda yazı yoktur, adı "Check" diye okunur.'],
    examples: [
      { audience: 'child', good: 'Your answer', bad: 'Enter a number' },
      { audience: 'adult', good: 'What is 7 times 8?', bad: 'Verification' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Rakamlar', does: 'Göstergeye yazar. Odak bir tuştayken de çalışır.' },
      { keys: 'Silme', does: 'Son rakamı siler.' },
      { keys: 'Enter', does: 'Göstergedeyken onaylar, tuştayken o tuşa basar.' },
    ],
    says: ['Your answer, edit text, 24', '7, button', '247', 'Check, button'],
    notes: ['Her tuştan sonra yeni sayı okunur.'],
  },
  related: ['ParentGate', 'NumberInput', 'PinInput', 'AnswerGroup'],
} satisfies ComponentDoc;
