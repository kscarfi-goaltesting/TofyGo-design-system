import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Dersin kaçıncı sorusunda olunduğunu çubuk ve sayıyla gösterir.',
  when: ['Soru ekranının en üstünde, dersin başından sonuna kadar.', 'Kaç soru olduğu baştan belliyse.'],
  whenNot: [
    { text: 'Dört becerinin ilerlemesi gösterilecekse', use: 'SkillProgress' },
    { text: 'Bir dosya ya da indirme beklenecekse', use: 'ProgressBar' },
    { text: 'Adımların adı varsa', use: 'Stepper' },
    { text: 'Yıldızlar gösterilecekse', use: 'TaskStars' },
  ],
  anatomy: {
    story: 'WithClose',
    parts: [
      { name: 'Kapatma', selector: '.ds-lesson-progress__close .ds-icon-button', text: '`onClose` verilince çıkar. Soru ekranından buradan çıkılır.' },
      { name: 'Çubuk', selector: '.ds-lesson-progress__track', text: '20 px yüksekliğinde. Boyu görevdeki soru sayısına bölünür.' },
      { name: 'Dolan kısım', selector: '.ds-lesson-progress__fill', text: 'Yalnızca ileri gider.' },
      { name: 'Pati izi', selector: '.ds-lesson-progress__print', text: 'Biten her soru bir iz bırakır. Ondan çok soruda izin yerini ince bir çentik alır.' },
      { name: 'Sayı', selector: '.ds-lesson-progress__count', text: '"6 / 10" gibi. Yüzde yazılmaz.' },
    ],
  },
  rules: [
    { id: 'only-forward', do: 'Yanlıştan sonra çubuk yerinde.', dont: 'Yanlıştan sonra çubuk geri gitmiş.', why: 'Kazanılan geri alınmaz. Çocuk denemekten korkmamalı.' },
    { id: 'numbers-not-percent', do: '"6 / 10" yazıyor.', dont: 'Yüzde yazıyor.', why: 'Sekiz yaşında çoğu çocuk yüzdeyi bilmez. Kalan soruyu ise sayabilir.' },
    { id: 'one-bar', do: 'Ekranda tek çubuk.', dont: 'Üst üste iki çubuk.', why: 'İki ilerleme yan yana gelince hangisinin dersi anlattığı karışır.' },
  ],
  behavior: [
    { topic: 'Geri gitmez', text: 'Daha küçük bir `value` gelirse çubuk olduğu yerde kalır.' },
    { topic: 'Pati izleri', text: 'On soruya kadar her biten soru bir iz bırakır. Daha uzun görevde izler sıkışır; o zaman çubuk çentiklere bölünür.' },
    { topic: 'Yeni ders', text: '`lessonId` değişince çubuk baştan başlar.' },
    { topic: 'Kenar hizası', text: 'Çarpı, altındaki içeriğin sol kenarıyla aynı dikey çizgidedir. Basılı tonu kenara taşar.' },
    { topic: 'Dar kap', text: 'Çubuk kısalır, izleri onunla küçülür, sayı bütün kalır. Satırda kalan yeri alır ve 48 pikselin altına inmez. İki basamaklı sayı gelince çubuk zıplamaz.' },
    { topic: 'Uzun metin', text: 'Yoktur: yalnızca sayı yazar. `label` görünmez, ekran okuyucu söyler.' },
    { topic: 'Boş hâl', text: 'Derse başlarken çubuk boştur ve “0 / 10” yazar.' },
    { topic: 'Hata hâli', text: 'Yoktur: yanlış cevap çubuğu geri götürmez, rengini değiştirmez.' },
  ],
  motion: {
    story: 'Moving',
    moments: [
      { when: 'Soru bitince', what: 'Dolan kısım yeni yerine kayar.', tokens: ['motion.progress'] },
      { when: 'Yerine varınca', what: 'Biten sorunun pati izi belirir.', tokens: ['motion.notch'] },
      { when: 'Azaltılmış harekette', what: 'Çubuk kaymadan yeni hâlini alır.', tokens: ['motion.reduced'] },
    ],
  },
  writing: {
    rules: ['Yanına söz yazılmaz. Sayı yeter.', '`label` yalnızca ekran okuyucu içindir.'],
    examples: [{ audience: 'child', good: '6 / 10', bad: '60% complete' }],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Kapatma butonuna geçer. Çubuk odak almaz.' },
      { keys: 'Enter ya da Boşluk', does: 'Soru ekranını kapatır.' },
    ],
    says: ['Close, button', 'Questions, 6 of 10, progress bar'],
    notes: ['Yan yana duran sayı okuyucuya ikinci kez okunmaz.', 'Her soruda ayrıca duyurulmaz; çocuk istediğinde bakar.'],
  },
  related: ['SkillProgress', 'ProgressBar', 'Stepper'],
} satisfies ComponentDoc;
