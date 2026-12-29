import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Birkaç cümlelik yazı alır ve yazı geldikçe uzar.',
  when: ['Çocuk bir iki cümle yazacaksa.', 'Öğretmen sınıfa not bırakacaksa.', 'Yetişkin bir sorunu kendi sözleriyle anlatacaksa.'],
  whenNot: [
    { text: 'Cevap bir iki kelimeyse', use: 'TextField' },
    { text: 'Çocuk bir kelimeyi harf harf kuracaksa', use: 'SpellRow' },
    { text: 'Cevap birkaç seçenekten biriyse', use: 'AnswerGroup' },
  ],
  anatomy: {
    story: 'WithLimit',
    parts: [
      { name: 'Etiket', selector: '.ds-field__label', text: 'Ne yazılacağını söyler. Yazmaya başlayınca da yerinde durur.' },
      { name: 'Kutu', selector: '.ds-field__box', text: 'Üç satırla başlar, yazıyla uzar. Sekiz satırdan sonrası içeride kayar.' },
      { name: 'Kalan harf', selector: '.ds-field__aside', text: 'Yalnızca sınır varsa görünür. Kalanı yazıyla söyler.' },
    ],
  },
  rules: [
    { id: 'concrete-prompt', do: 'Etiket tek bir şey soruyor.', dont: 'Etiket yalnızca "yaz" diyor.', why: 'Boş sayfa çocuğu durdurur. Somut bir soru ilk kelimeyi buldurur.' },
    { id: 'room-for-answer', do: 'Kısa cevap tek satırlık alanda.', dont: 'Kısa cevap üç satırlık alanda.', why: 'Kutunun boyu ne kadar yazılacağını anlatır. Büyük kutu, tek kelimeyi eksik gösterir.' },
    { id: 'limit-first', do: 'Kalan harf yazarken görünüyor.', dont: 'Sınır yazı bitince söyleniyor.', why: 'Yazılanı sonradan silmek emek kaybıdır. Sınırı bilen kişi cümlesini baştan ona göre kurar.' },
    { id: 'label-stays', do: 'Soru etikette.', dont: 'Soru yer tutucuda.', why: 'Yer tutucu ilk harfte kaybolur. Çocuk ne sorulduğunu unutur ve yazdığını siler.' },
  ],
  behavior: [
    { topic: 'Uzun metin', text: 'Kutu her satırda uzar, sayfa birlikte aşağı iner. `maxRows` dolunca yazı kutunun içinde kayar.' },
    { topic: 'Tek satırla başlama', text: '`minRows` 1 ise kutu aynı boydaki TextField ile eşit yüksekliktedir.' },
    { topic: 'Sınır dolunca', text: 'Yeni harf eklenmez. "The field is full." yazar ve ekran okuyucu bunu söyler.' },
    { topic: 'Enter', text: 'Yeni satır açar, formu göndermez. Göndermek için ayrı bir buton gerekir.' },
    { topic: 'Kapalıyken', text: 'Yazı okunur kalır ama değiştirilemez. Kopyalanması gerekiyorsa `readOnly` verin.' },
    { topic: 'Uyarı zamanı', text: '`onBlur` alandan çıkınca çalışır. Uyarıyı orada gösterin; yazarken çıkan uyarı kişiyi böler.' },
    { topic: 'Dar kap', text: 'Kabının genişliğini doldurur. Satırlar daha çabuk dolar, kutu birlikte uzar.' },
    { topic: 'Boş hâl', text: '`minRows` kadar satır açık durur. `placeholder` örnek gösterir, yazınca kaybolur.' },
    { topic: 'Hata hâli', text: 'Çocuk ekranında `status="not-yet"`, yetişkin ekranında `status="danger"` ile kenar, ikon ve `message` birlikte gelir. Yazılan silinmez.' },
  ],
  motion: {
    story: 'Checking',
    moments: [
      { when: 'Sonuç gelince', what: 'Cümle kutunun altından iner ve belirir, ikonu bir kez oturur. Kenarın rengi geçişle değişir.', tokens: ['motion.place', 'motion.fade', 'motion.state'] },
      { when: 'Düzelince', what: 'Cümle geldiği yere döner ve solar.', tokens: ['motion.close'] },
      { when: 'Yazı uzayınca', what: 'Hareket yoktur; kutu yazıyla birlikte hemen uzar.', tokens: [] },
    ],
  },
  writing: {
    rules: ['Etiket soru ya da fiildir: "What did you see?", "Describe the problem".', 'Açıklama ne kadar yazılacağını söyler, neyin yazılacağını değil.', 'Yer tutucu cümlenin başını verir: "I saw a…".', 'Sonuç cümlesi bir sonraki adımı söyler.'],
    examples: [
      { audience: 'child', good: 'What did you see?', bad: 'Write something here' },
      { audience: 'child', good: 'Add one more sentence.', bad: 'Your answer is too short!' },
      { audience: 'adult', good: 'Describe the problem', bad: 'Message' },
      { audience: 'adult', good: 'Keep it under 80 characters.', bad: 'Limit exceeded' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Alana gelir ve alandan çıkar. Sekme boşluğu yazmaz.' },
      { keys: 'Enter', does: 'Yeni satır açar.' },
    ],
    says: ['What did you see?, text area, Two sentences are enough.', 'Note to the class, text area, 50 characters left', 'The field is full.'],
    notes: ['Kalan harf her tuşta söylenmez: yalnızca alana gelince ve sınır dolunca.', 'Yazının dili ekranın dilinden farklıysa `lang` verin. Ekran okuyucu doğru sesle okur.'],
  },
  related: ['TextField', 'SpellRow', 'AnswerGroup'],
} satisfies ComponentDoc;
