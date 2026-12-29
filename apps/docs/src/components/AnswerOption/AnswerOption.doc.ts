import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Sorunun bir şıkkı; dokunmak cevap vermektir.',
  when: ['İki ile dört şıktan biri doğruysa.', 'Şık bir kelime, kısa bir cümle ya da bir çizimse.'],
  whenNot: [
    { text: 'Soru şıkları, denemeleri ve sırasıyla birlikte kurulacaksa', use: 'AnswerGroup' },
    { text: 'Doğru cevabı olmayan bir seçimse', use: 'RadioGroup' },
    { text: 'Kelime ile çizim eşlenecekse', use: 'MatchPair' },
    { text: 'Birden çok şey seçilecekse', use: 'CheckboxGroup' },
  ],
  anatomy: {
    story: 'WithPicture',
    args: { status: 'correct' },
    parts: [
      { name: 'Çizim', selector: '.ds-answer-option__art', text: 'İsteğe bağlı. Yazısı yine durur.' },
      { name: 'Yazı', selector: '.ds-answer-option__label', text: 'Atkinson, kalın. Öğretilen dildedir.' },
      { name: 'Sonuç', selector: '.ds-answer-option__result', text: 'Bir kelime ve bir işaret: "Yes" ve tik.' },
    ],
  },
  rules: [
    { id: 'similar-length', do: 'Şıklar benzer uzunlukta.', dont: 'Doğru şık ötekilerden uzun ve ayrıntılı.', why: 'Çocuk dinlediğini değil, en uzun yazıyı seçer.' },
    { id: 'word-with-picture', do: 'Çizimin altında kelimesi var.', dont: 'Şıklarda yalnızca numara var.', why: 'Şık aynı zamanda öğretir. Çizim ile kelime birlikte akılda kalır.' },
    { id: 'no-trick', do: 'Sonuç bir işaret ve "Not yet".', dont: 'Denenmiş şık kapalı ve nedeni yazmıyor.', why: 'Çocuk hangi şıkkı denediğini ve ne olduğunu görmeli. Solgun bir kutu bunu anlatmaz.' },
  ],
  behavior: [
    { topic: 'Dokunma alanı', text: 'Kutunun dört yanından 4 px taşar: kenara basan parmak da şıkkı seçer. İki şıkkın alanı arasında 8 px kalır, komşusu seçilmez.' },
    { topic: 'Dokununca', text: 'Renk 100 ms içinde değişir, sonra işaret gelir. Şık, çizimi ve yazısı yerinden oynamaz.' },
    { topic: 'Sonucun yeri', text: 'Alt alta dizilen şıkta satırın sağ ucundadır. Izgaradaki şıkta öbür kartlardaki gibi sağ üst köşeye basılır.' },
    { topic: 'Uzun yazı', text: 'İkinci satıra iner, kutu uzar. Sonuç kelimesi yazının üstüne binmez.' },
    { topic: 'Koyu tema', text: 'Bekleyen şık koyudur. Sonuçlanan şıkkın ışığı yanar: zemini açık yeşil ya da açık sarı, yazısı koyu olur.' },
    { topic: 'Denenmiş şık', text: 'Bir daha seçilmez ama okunur. Öbür şıklar açık kalır.' },
    { topic: 'Boylar', text: '`lg` 64 px, `xl` 72 px. Kısa ekranda 56 ve 64 px’e iner, böylece bütün şıklar görünür. `fill` boyunu kabından alır, çizimli kartta kelimeden kalan yer çizimindir.' },
    { topic: 'Dar kap', text: 'Kabını doldurur. Sonuç kelimesi sığmazsa yazının altına iner, ikon yerinde kalır.' },
    { topic: 'Boş hâl', text: 'Yoktur: şıkkın her zaman bir yazısı vardır. Çizim verilmezse yeri kalmaz.' },
    { topic: 'Hata hâli', text: 'Yanlış seçim “Not yet” der ve sarı görünür. Kırmızı, çarpı ve ceza yoktur.' },
  ],
  motion: {
    story: 'NotYet',
    moments: [
      { when: 'Doğruysa', what: 'Tik eğik gelir, düz oturur.', tokens: ['delay.answer', 'motion.check'] },
      { when: 'Henüz değilse', what: 'Dönen ok bir tur atar ve durur.', tokens: ['delay.answer', 'motion.icon'] },
      { when: 'Azaltılmış harekette', what: 'İşaret dönmeden belirir.', tokens: ['motion.reduced'] },
    ],
  },
  writing: {
    rules: ['Kısa yazılır, sonunda nokta olmaz.', 'Bütün şıklar aynı biçimdedir: hepsi isim ya da hepsi cümle.', '"All of the above" gibi şık yazılmaz.'],
    examples: [
      { audience: 'child', good: 'an umbrella', bad: 'The correct one is the umbrella' },
      { audience: 'child', good: 'She is late.', bad: 'none of these' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Ok tuşları', does: 'Şıklar arasında gezer, cevap vermez.' },
      { keys: 'Boşluk, Enter', does: 'Odaktaki şıkkı cevap olarak verir.' },
    ],
    says: ['an umbrella, radio button, not checked', 'an umbrella Yes, radio button, checked', 'a bicycle This one, radio button, not checked'],
    notes: ['Durum renk, işaret ve kelimeyle birlikte görünür. Gri tonda da ayrılır.', 'Şıkkın yazısı kendi diliyle okunur: `lang` varsayılanı `en`. Sonuç sözü arayüzün dilindedir.', 'Uygulamanın açtığı cevap seçili sayılmaz: çocuk onu seçmedi. "This one" sözü yeter.'],
  },
  related: ['AnswerGroup', 'FeedbackBar', 'QuestionHeader', 'RadioGroup'],
} satisfies ComponentDoc;
