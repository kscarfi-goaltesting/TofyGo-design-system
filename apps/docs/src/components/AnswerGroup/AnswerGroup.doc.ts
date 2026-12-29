import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Bir sorunun şıklarını, denemelerini ve sırasını yönetir: yeniden dinle, ipucu, cevap.',
  when: ['Doğru cevabı olan bir soru sorulacaksa.', 'Yanlış cevaptan sonra çocuk yeniden deneyecekse.', 'Şıklar çizimliyse iki sütunlu ızgara için.'],
  whenNot: [
    { text: 'Doğru cevabı yoksa', use: 'RadioGroup' },
    { text: 'Harf harf yazılacaksa', use: 'SpellRow' },
    { text: 'İki sütun eşlenecekse', use: 'MatchPair' },
    { text: 'Kareler sıraya dizilecekse', use: 'ProcessFrames' },
  ],
  anatomy: {
    story: 'List',
    width: 320,
    parts: [
      { name: 'Grup', selector: '.ds-answer-group', text: 'Tek Tab durağıdır. Adı sorunun cümlesidir.' },
      { name: 'Şık', selector: '.ds-answer-option', text: 'İki ile dört tane. Aralarında 16 px boşluk var, dokunma alanları bu boşluğa 4’er px girer.' },
    ],
  },
  rules: [
    { id: 'not-yet-first', do: 'İlk yanlışta doğru şık kapalı kalıyor.', dont: 'İlk yanlışta doğru şık açılmış.', why: 'Cevap hemen açılırsa çocuk dinlemeyi bırakır. Önce yeniden dinler, sonra ipucu gelir.' },
    { id: 'few-options', do: 'Üç şık.', dont: 'Altı şık.', why: 'Çok şık dikkat sorusuna döner. Çocuk İngilizceyi değil, listeyi okumaya çalışır.' },
    { id: 'same-kind', do: 'Bütün şıklar çizimli.', dont: 'Bir şık çizimli, ikisi yazı.', why: 'Farklı duran şık cevabı ele verir.' },
  ],
  behavior: [
    { topic: 'Sıra', text: 'Birinci yanlışta "yeniden dinle", ikincide ipucu, üçüncüde cevap sakince gösterilir. Sınırlar `hintAfter` ve `revealAfter` ile değişir.' },
    { topic: 'Çizimli şıklar', text: '`layout="grid"` ile yan yana durur. Dört kart 840 px’ten dar kapta ikişer iner, daha genişinde tek sıra olur. Kart genişledikçe çizim de büyür. Yazı büyütülünce tek sütuna iner, kelime bölünmez.' },
    { topic: 'Telefonda dört kart', text: '`size="fill"` sorudan ve alttaki çubuktan kalan yeri doldurur. Yer daraldıkça çizim 48 px’e kadar küçülür, dört kart kaydırmadan görünür. Yatay telefonda çizim kelimenin yanına geçer.' },
    { topic: 'Dil', text: '`lang` sorunun ve şıkların dilidir, varsayılanı `en`. Klavye ipucu arayüzün dilinde kalır.' },
    { topic: 'Sonuç sunucudaysa', text: '`answer` verilmez. Şık "Checking…" der, sonuç gelince `flow.resolve` çağrılır.' },
    { topic: 'Birlikte çalışma', text: '`useAnswerFlow` sonucunu hem buna hem FeedbackBar’a verin. İkisi aynı anda, doğru sırayla oynar.' },
    { topic: 'İpucu', text: 'Sırası gelince `flow.isHintReady` olur, ekran HintButton’ı şıkların altına koyar.' },
    { topic: 'Acele yok', text: 'Süre, can ve sayaç yoktur. Çocuk istediği kadar bekler.' },
    { topic: 'Dar kap', text: 'Şıklar alt alta durur ve kabı doldurur. Çizimli şıklar ikişer iner.' },
    { topic: 'Uzun metin', text: 'Uzun şık kendi kutusunu uzatır, öbürleri yerinde kalır. Aynı sıradaki çizimler hizalı kalır.' },
    { topic: 'Boş hâl', text: 'Yoktur: en az iki şık verilir. Soru gelene kadar ekranda `Skeleton` durur.' },
    { topic: 'Hata hâli', text: 'Yanlış şık “Not yet” der, sonra kapanır. Öbürleri açık kalır, puan ve can eksilmez.' },
  ],
  motion: {
    moments: [
      { when: 'Soru gelince', what: 'Şıklar birlikte belirir, teker teker gelmez.', tokens: ['motion.fade'] },
      { when: 'Cevaptan sonra', what: 'Şıklar yerinde kalır. Önce renk, sonra işaret, sonra alttaki çubuk gelir.', tokens: ['delay.answer', 'motion.check'] },
    ],
  },
  writing: {
    rules: ['`label` sorunun kendisidir, şıklardan önce okunur.', 'Şıklar aynı kalıpta yazılır.'],
    examples: [
      { audience: 'child', good: 'Which one is a cat?', bad: 'Choose the correct option from the list below' },
      { audience: 'child', good: 'What does she need?', bad: 'Question 4' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Gruba bir kez gelir, sonra çubuğun butonuna geçer.' },
      { keys: 'Ok tuşları', does: 'Şıklar arasında gezer. Izgarada satırları ve sütunları bilir.' },
      { keys: 'Boşluk, Enter', does: 'Cevap verir.' },
    ],
    says: ['Which one is a cat?, radio group', 'a cat, radio button, not checked, 1 of 3'],
    notes: ['Ok tuşu cevap vermez. Tarayıcının kendi davranışı seçerdi, bu yüzden değiştirildi.', 'Klavyeyle gelince grubun altında kısa bir ipucu belirir. Ekran okuyucu aynı cümleyi grubun açıklaması olarak okur.', 'Sonuç FeedbackBar tarafından bir kez duyurulur.'],
  },
  related: ['AnswerOption', 'FeedbackBar', 'QuestionHeader', 'HintButton'],
} satisfies ComponentDoc;
