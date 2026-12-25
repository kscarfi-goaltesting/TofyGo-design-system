import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Eşleme oyunu: çocuk soldaki çizime, sonra sağdaki kelimeye dokunur.',
  when: ['Üç ile altı kelime birlikte tekrar edilirken.', 'Kelime çizimiyle ya da kısa anlamıyla eşleştirilecekse.'],
  whenNot: [
    { text: 'Parçalar kapalı duracaksa', use: 'MemoryTile' },
    { text: 'Tek bir soru sorulacaksa', use: 'AnswerGroup' },
    { text: 'Kelime harf harf kurulacaksa', use: 'SpellRow' },
  ],
  anatomy: {
    story: 'Default',
    parts: [
      { name: 'Sol sütun', selector: '.ds-match-pair__column', text: 'Çizimler. Kelimesi çift bulununca altında belirir.' },
      { name: 'Parça', selector: '.ds-match-pair__piece', text: 'Büyük bir dokunma alanı. İki sütunun satırları hizadadır.' },
      { name: 'Cümle', selector: '.ds-match-pair__message', text: 'Sıradaki işi ve sonucu söyler. Yeri baştan ayrılmıştır.' },
    ],
  },
  rules: [
    { id: 'few-pairs', do: 'Üç çift var, hepsi ekrana sığıyor.', dont: 'Yedi çift var, çocuk kaydırarak arıyor.', why: 'Eşinin yerini görmeyen çocuk kelimeyi değil yeri aklında tutar.' },
    { id: 'mixed-order', do: 'Kelimeler çizimlerle farklı sırada.', dont: 'Her kelime çiziminin tam karşısında.', why: 'Aynı sırada duran çiftler okumadan, yan yana dokunarak biter.' },
    { id: 'one-answer', do: 'Her çizimin tek bir kelimesi var.', dont: 'Aynı kelime sağda iki kez yazıyor.', why: 'İki doğru varken biri kabul edilmezse çocuk bildiği şeyden şüphe eder.' },
  ],
  behavior: [
    { topic: 'Dokunma', text: 'İki yandan da başlanır. Aynı parçaya yeniden dokununca seçim kalkar.' },
    { topic: 'Eşleşirse', text: 'Çift yeşil kalır ve yerinden oynamaz.' },
    { topic: 'Eşleşmezse', text: 'İkili kısa süre durur, sonra sessizce kapanır. Yeni dokunuş beklemez.' },
    { topic: 'Dar kap', text: 'İki sütun kalır, yazı alt satıra iner. Satırlar birlikte uzar.' },
    { topic: 'Sıra', text: 'Bileşen karıştırmaz. Uygulama sağ sütunu bir kez karıştırıp verir.' },
    { topic: 'Uzun metin', text: 'Yazı kutusunda alt satıra iner. Yan yana duran iki parça birlikte uzar.' },
    { topic: 'Boş hâl', text: 'Yoktur: iki sütunda da en az iki parça verilir.' },
    { topic: 'Hata hâli', text: 'Eşleşmeyen ikili kısa süre durur ve sessizce kapanır. Ekran okuyucu “Not a pair yet.” der.' },
  ],
  motion: {
    moments: [
      { when: 'Seçince', what: 'Zemin ve kenar renk alır, sağ üst köşeye işaret basılır.', tokens: ['motion.state', 'motion.check'] },
      { when: 'Çift bulununca', what: 'Önce ilk dokunulan basar, hemen ardından eşi. Çizim kalkar, kelimesi altında belirir.', tokens: ['motion.place', 'delay.pair', 'motion.lift'] },
    ],
  },
  writing: {
    rules: ['Oyunun adı bir iş söyler: "Match the words".', 'Parçada tek kelime ya da en çok 8 kelimelik bir cümle yazar.', 'Deneme sayısı çocuğa yazılmaz.'],
    examples: [
      { audience: 'child', good: 'Not a pair yet.', bad: 'Wrong! Try again.' },
      { audience: 'child', good: 'key: pair found.', bad: 'Correct! +10 points' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Sütuna girer, sonra öbür sütuna geçer.' },
      { keys: 'Yukarı ve aşağı ok', does: 'Sütunda gezer. Bulunan parçaları atlar.' },
      { keys: 'Home ve End', does: 'Sütunun ilk ve son parçasına gider.' },
      { keys: 'Enter ya da Boşluk', does: 'Parçayı seçer ya da eşler.' },
    ],
    says: ['Match the words, group', 'Left side, group', 'key, button', 'key Picked, button', 'Picked: key. Now pick its pair.', 'key: pair found.'],
    notes: ['Sürükleme yoktur, her şey dokunarak yapılır.', 'Seçili, doğru ve henüz eşleşmeyen parça işaretle de ayrılır.', 'Klavyeyle gelince cümlenin yerinde kısa bir ipucu belirir. Ekran okuyucu onu sütunun açıklaması olarak okur.', 'Çizimin adı okuyucuya söylenir; görmeyen çocuk da oynar.'],
  },
  related: ['MemoryTile', 'WordCard', 'SpellRow', 'GameCard'],
} satisfies ComponentDoc;
