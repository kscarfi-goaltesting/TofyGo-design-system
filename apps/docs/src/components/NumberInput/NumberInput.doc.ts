import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Bir sayıyı yazarak ya da iki butonla değiştirten alan.',
  when: ['Yetişkin küçük bir sayıyı ayarlıyorsa: günlük süre, sınıf mevcudu.', 'Tam değer önemliyse ve birkaç basışla ulaşılıyorsa.'],
  whenNot: [
    { text: 'Yaklaşık bir değer yetiyorsa', use: 'Slider' },
    { text: 'Telefon ya da okul numarasıysa: o bir sayı değil, yazıdır', use: 'TextField' },
    { text: 'Birkaç hazır değer yetiyorsa', use: 'SegmentedControl' },
    { text: 'Çocuk sayı yazacaksa', use: 'NumberPad' },
  ],
  anatomy: {
    story: 'Default',
    parts: [
      { name: 'Etiket', selector: '.ds-field__label', text: 'Sayının ne olduğunu söyler.' },
      { name: 'Azalt', selector: '[data-at="start"]', text: 'Bir adım geri. Alt sınırda kapanır.' },
      { name: 'Sayı', selector: '.ds-number-input__size', text: 'Elle de yazılır.' },
      { name: 'Birim', selector: '.ds-field__suffix', text: 'İsteğe bağlı. Sayıyla birlikte ortada durur.' },
      { name: 'Artır', selector: '[data-at="end"]', text: 'Bir adım ileri. Üst sınırda kapanır.' },
    ],
  },
  rules: [
    { id: 'right-step', do: 'Adım işin ölçüsünde: 5 dakika.', dont: 'Adım 1 dakika, 20 basış gerekiyor.', why: 'Her basış bir dokunuştur. Doğru adım işi dört dokunuşta bitirir.' },
    { id: 'unit', do: 'Birim sayının yanında.', dont: 'Birim yazmıyor.', why: '"Daily time 20" dakika mı, kelime mi? Kişi tahmin etmek zorunda kalır.' },
    { id: 'not-for-codes', do: 'Okul numarası düz yazı alanında.', dont: 'Okul numarasının yanında artır butonu var.', why: 'Bir kodu bir artırmanın anlamı yoktur. Baştaki sıfır da kaybolur.' },
  ],
  behavior: [
    { topic: 'Yazarken', text: 'Alan karışmaz. Çıkınca ya da Enter ile değer okunur.' },
    { topic: 'Hata hâli', text: 'Sınırın dışındaki sayı en yakın sınıra çekilir ve altına “Between 5 and 60” yazar. Başka bir nedeni `message` söyler.' },
    { topic: 'Boş hâl', text: 'Alan silinince `onChange(null)` gelir. Boş ile sıfır ayrı şeylerdir.' },
    { topic: 'Dil', text: 'Türkçede ondalık virgülle, İngilizcede noktayla yazılır. Öbürü de okunur.' },
    { topic: 'Form', text: 'Form sayıyı her dilde aynı yazar: 2.5. Kişi alanda kendi dilinin yazımını görür.' },
    { topic: 'Genişlik', text: 'En çok 240 px. İki buton birbirine yakın kalır.' },
    { topic: 'Dar kap', text: 'Alan daralır, iki buton boyunu korur. Etiket alt satıra iner.' },
    { topic: 'Uzun metin', text: 'Sayı kısadır. `unit` yazısını kısa tutun: “min”, “kg”.' },
  ],
  motion: { moments: [{ when: 'Butona basınca', what: 'Buton 2 px iner, tonu koyulaşır.', tokens: ['motion.press-in', 'motion.press-out'] }] },
  writing: {
    rules: ['Birim kısadır ve küçük harfle yazılır: "minutes".', 'Sınır önemliyse açıklamada baştan yazılır.'],
    examples: [{ audience: 'adult', good: 'Daily time', bad: 'Enter value' }],
  },
  accessibility: {
    keyboard: [
      { keys: 'Yukarı ve aşağı ok', does: 'Bir adım artırır ya da azaltır.' },
      { keys: 'Enter', does: 'Yazılan sayıyı kabul eder.' },
      { keys: 'Tab', does: 'Alana gelir, sonra çıkar. Butonlara uğramaz: aynı işi ok tuşları yapar.' },
    ],
    says: ['Daily time, 20 minutes, spin button', 'Increase: Daily time, button'],
    notes: ['Butona basınca yeni değer okunur.', 'Native’de ok tuşu yoktur: azalt ve artır butonları okuyucunun sırasında durur.'],
  },
  related: ['Slider', 'NumberPad', 'TextField', 'SegmentedControl'],
} satisfies ComponentDoc;
