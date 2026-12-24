import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Tek harflik taş: dokununca kelimedeki yerine gider, geride yuvası kalır.',
  when: ['Çocuk bir kelimeyi harf harf kurarken.', 'Tek bir harf gösterilecekse.'],
  whenNot: [
    { text: 'Kelimenin tamamı kurulacaksa', use: 'SpellRow' },
    { text: 'Kelime parçaları seçilecekse', use: 'Chip' },
    { text: 'Çocuk yazıyla cevap verecekse', use: 'TextField' },
  ],
  anatomy: {
    story: 'Correct',
    parts: [
      { name: 'Yuva', selector: '.tg-letter', text: 'Taşın altındaki çukur. Harf gidince de yerinde kalır.' },
      { name: 'Taş', selector: '.tg-letter__face', text: 'Harfi taşır ve yuvadan yuvaya uçar.' },
      { name: 'İşaret', selector: '.tg-face-badge__pill', text: 'Doğru harfte onay, henüz doğru olmayanda ok. Köşeden dışarı taşar, harfe değmez.' },
    ],
  },
  rules: [
    { id: 'keep-gap', do: 'Giden harfin yuvası boş duruyor.', dont: 'Giden harfin yeri kapanmış, taşlar kaymış.', why: 'Taşlar kayınca çocuk sıradaki harfi yeniden arar ve yanlış taşa basar.' },
    { id: 'one-letter', do: 'Her taşta tek harf var.', dont: 'Taşlarda hece ve kelime var.', why: 'Taş harf boyundadır. Uzun parça taşar ve harf çalışması kelime çalışmasına döner.' },
    { id: 'lower-case', do: 'Harfler kelimedeki gibi küçük.', dont: 'Harfler büyük, kelime küçük yazılıyor.', why: 'Çocuk harfi kitapta gördüğü biçimiyle tanır. Büyük harften küçüğe çevirmek ikinci bir görevdir.' },
  ],
  behavior: [
    { topic: 'Boylar', text: '`lg` 48 × 56, `xl` 56 × 64 px. Boy kelimeye göre daralmaz.' },
    { topic: 'Büyük yazı', text: 'Taş yazıyla birlikte büyür. Yan yana sığmayan taş alt satıra iner.' },
    { topic: 'Giden harf', text: '`placed` olunca taş kalkar. Odak yuvada kalır ama Tab sırası onu atlar.' },
    { topic: 'Doğru harf', text: 'Yerinde kalır ve basılmaz.' },
    { topic: 'Dokunulmayan harf', text: '`onPress` verilmezse buton değil resim olarak okunur.' },
    { topic: 'Benzer harfler', text: 'Yazı Atkinson’dır: büyük I, küçük l ve 1 birbirinden ayrılır.' },
    { topic: 'Dar kap', text: 'Taş küçülmez. Yan yana sığmayan taş alt satıra iner.' },
    { topic: 'Uzun metin', text: 'Yoktur: taşta tek harf durur.' },
    { topic: 'Boş hâl', text: 'Harfi giden taşın yuvası kalır, öbür taşlar kaymaz.' },
    { topic: 'Hata hâli', text: 'Yerini bulmayan harf sarıya döner ve “not yet” okunur. Kırmızı yoktur.' },
  ],
  motion: {
    moments: [
      { when: 'Basınca', what: 'Taş yuvasıyla birlikte 2 px iner.', tokens: ['motion.press-in', 'motion.press-out'] },
      { when: 'Denetlenince', what: 'Renk gelir, işaret sağ üst köşeye eğik basılıp düz oturur.', tokens: ['motion.state', 'motion.check', 'delay.answer'] },
    ],
  },
  writing: {
    rules: ['Taşta kelimedeki harfin kendisi yazar.', 'Yer sırayla söylenir: "Letter 2 of 5".'],
    examples: [
      { audience: 'child', good: 'Letter b, in the word', bad: 'Used letter' },
      { audience: 'child', good: 'Letter r, not yet', bad: 'Wrong letter' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Sıradaki harfe geçer. Boş yuvayı atlar.' },
      { keys: 'Enter ya da Boşluk', does: 'Harfi yerine gönderir.' },
    ],
    says: ['Letter b, button', 'Letter b, in the word, button, dimmed', 'Letter r, not yet, button'],
    notes: ['Doğru ve henüz doğru olmayan harf renkten başka işaretle de ayrılır.', 'Dokunma alanı her boyda en az 48 px’tir.'],
  },
  related: ['SpellRow', 'Chip', 'WordCard'],
} satisfies ComponentDoc;
