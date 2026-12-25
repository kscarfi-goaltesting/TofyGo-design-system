import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Kısa bir kodu karakter karakter gösteren tek alan.',
  when: ['Çocuk öğretmeninin verdiği sınıf kodunu yazıyorsa.', 'Yetişkin mesajla gelen kodu ya da ebeveyn kodunu giriyorsa.'],
  whenNot: [
    { text: 'Uzun ya da uzunluğu belli olmayan bir şey yazılacaksa', use: 'TextField' },
    { text: 'Yetişkin şifre girecekse', use: 'PasswordField' },
    { text: 'Çocuk bir sorunun cevabını sayıyla verecekse', use: 'NumberPad' },
  ],
  anatomy: {
    story: 'Default',
    parts: [
      { name: 'Etiket', selector: '.ds-field__label', text: 'Hangi kod olduğunu söyler.' },
      { name: 'Açıklama', selector: '.ds-field__description', text: 'Kodun nerede bulunduğunu yazar.' },
      { name: 'Kutular', selector: '.ds-pin-input__cell', text: 'Yalnızca görünüş. Arkada tek bir gerçek alan var.' },
    ],
  },
  rules: [
    { id: 'where-is-it', do: 'Kodun nerede olduğu yazıyor.', dont: 'Yalnızca "Code" yazıyor.', why: 'Çocuk kodu ezbere bilmez. Kimden isteyeceğini bilirse beklemeden sorar.' },
    { id: 'no-button', do: 'Son karakterden sonra kendiliğinden devam ediyor.', dont: 'Kod dolunca ayrıca bir butona basılıyor.', why: 'Kod dolduğunda yapılacak başka iş yoktur. `onComplete` fazladan bir dokunuşu kaldırır.' },
    { id: 'keep-the-code', do: 'Yanlış kod yerinde duruyor ve ne yapılacağı yazıyor.', dont: 'Yanlış kod silinip alan boşalıyor.', why: 'Çocuk çoğu zaman tek karakteri yanlış yazar. Kod durursa yalnızca onu düzeltir.' },
  ],
  behavior: [
    { topic: 'Yapıştırma', text: '"12-34 56" yapıştırılınca altı rakam yerine oturur.' },
    { topic: 'Harfler', text: '`kind="letters"` harfleri büyütür. Türkçe ı ve İ de I sayılır.' },
    { topic: 'İmleç', text: 'Hangi kutuya dokunulursa dokunulsun yazı sona eklenir. Silme de sondan başlar.' },
    { topic: 'Dar ekran', text: 'Kutular birlikte daralır, alt satıra inmez.' },
    { topic: 'Mesajla gelen kod', text: 'Telefon onu yalnızca yetişkin ekranında önerir.' },
    { topic: 'Uzun metin', text: 'Yoktur: uzunluğu `length` belirler, fazlası yazılmaz. Etiket ve mesaj alt satıra iner.' },
    { topic: 'Boş hâl', text: 'Bütün kutular boş çizilir, sıradaki kutu odağı gösterir.' },
    { topic: 'Hata hâli', text: 'Çocuk ekranında `status="not-yet"`, yetişkin ekranında `status="danger"` ile kutuların kenarı ve `message` gelir. Kod silinmez, kişi düzeltir.' },
  ],
  motion: { story: 'Default', moments: [{ when: 'Karakter yazılınca', what: 'Kutusuna küçükten büyüğe gelip oturur.', tokens: ['motion.check', 'motion.fade'] }] },
  writing: {
    rules: ['Açıklama kodun kimde ya da nerede olduğunu söyler.', 'Sonuç cümlesi suçlamaz.'],
    examples: [
      { audience: 'child', good: 'Not yet. Look once more.', bad: 'Wrong code' },
      { audience: 'adult', good: 'We sent a code to your phone.', bad: 'Enter OTP' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Alana bir kez gelir. Kutular ayrı durak değildir.' },
      { keys: 'Silme', does: 'Son karakteri siler.' },
    ],
    says: ['Class code, edit text. Your teacher has it. 4 digits', 'Parent code, secure edit text. 4 digits'],
    notes: ['Tek alan olduğu için okuyucu yazılanı bir kez söyler, her kutuda durmaz.'],
  },
  related: ['TextField', 'PasswordField', 'NumberPad', 'ParentGate'],
} satisfies ComponentDoc;
