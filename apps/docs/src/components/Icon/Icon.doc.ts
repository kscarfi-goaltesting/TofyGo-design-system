import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Bir işi, bir nesneyi ya da bir durumu tek bakışta anlatan küçük çizim.',
  when: ['Kelimenin yanında anlamı hızlandırmak için: dinle, ara, takvim.', 'Bir durumu renge bırakmadan, biçimle de göstermek için.', 'Dört beceriyi ve oyunları kendi işaretiyle göstermek için.'],
  whenNot: [
    { text: 'Dokununca bir iş yapacaksa', use: 'IconButton' },
    { text: 'Yeni bir şey olduğunu haber verecekse', use: 'Indicator' },
    { text: 'Öğretilen bir nesneyi gösterecekse', use: 'WordCard' },
    { text: 'Tofy gösterilecekse', use: 'CharacterStage' },
  ],
  anatomy: { story: 'WithLabel', parts: [{ name: 'Çizim', selector: '.ds-icon', text: 'Solar Bold ya da TofyGo ikonu. Tek renk, dolu biçim; ince çizgi yok.' }] },
  rules: [
    { id: 'next-to-word', do: 'İkonun yanında kelimesi var.', dont: 'İkonlar tek başına duruyor.', why: 'Çocuk tanımadığı ikonu tahmin eder. Kelime tahmini kaldırır ve İngilizcesini de öğretir.' },
    { id: 'one-per-line', do: 'Satırda tek ikon.', dont: 'Aynı satırda üç ikon.', why: 'İkonlar kelimeyle yarışır. Göz önce yazıya gitmeli.' },
    { id: 'shape-too', do: 'İki durum iki ayrı biçim.', dont: 'İki durum aynı biçimin iki rengi.', why: 'Rengi ayırt edemeyen biri iki satırı aynı görür. Biçim gri tonda da kalır.' },
  ],
  behavior: [
    { topic: 'Boylar', text: '24, 32 ve 48 px. Daha küçüğü yoktur, ayrıntısı kaybolur.' },
    { topic: 'Renk', text: 'Rengi `tone` verir. `inherit` yanındaki yazının rengini alır.' },
    { topic: 'İndirme', text: 'Yalnızca içe aktardığınız ikon pakete girer. Bir ikon en çok 1 KB tutar.' },
    { topic: 'Yüksek karşıtlık', text: 'Sistem kendi renklerini kullanıyorsa ikon yanındaki yazının rengini alır.' },
    { topic: 'Koyu mod', text: 'Aynı adlı ton kendi koyu karşılığını alır, ikonda bir şey değişmez.' },
    { topic: 'Dar kap', text: 'Boyu değişmez, kap daralsa da ezilmez. Yer kalmazsa yanındaki yazı alt satıra iner.' },
    { topic: 'Uzun metin', text: 'Yazısı yoktur. `label` görünmez, yalnızca ekran okuyucu söyler.' },
    { topic: 'Boş hâl', text: 'Yoktur: ikon her zaman verilir.' },
    { topic: 'Hata hâli', text: 'Yoktur: ikon paketin içindedir, sonradan inmez.' },
  ],
  motion: {
    story: 'Playing',
    moments: [
      { when: '`playKey` değişince', what: 'İkon kendi hareketini bir kez oynar. Örnek: yıldız sayısı artınca yıldız ikonu.', tokens: ['motion.icon'] },
      { when: '`playing` sürerken', what: 'Hareket tekrar eder. Örnek: ses çalarken dinleme dalgası.', tokens: ['motion.icon'] },
      { when: 'Azaltılmış harekette', what: 'İkon kıpırdamaz.', tokens: ['motion.reduced'] },
    ],
  },
  writing: {
    rules: ['`label` ikonun ne olduğunu değil, ne anlattığını söyler.', 'Yanında aynı kelime yazıyorsa `label` verilmez.'],
    examples: [
      { audience: 'child', good: 'Done', bad: 'Green tick' },
      { audience: 'adult', good: 'Kaydedildi', bad: 'Onay işareti ikonu' },
    ],
  },
  accessibility: {
    keyboard: [],
    says: ['Done, image'],
    notes: ['`label` yoksa ekran okuyucu ikonu atlar. Süs olan ikonda istenen budur.', 'İkonun rengi zemininden en az 3:1 ayrılır. Bunu token derlemesi ölçer.'],
  },
  related: ['IconButton', 'Indicator', 'Badge', 'Logo'],
} satisfies ComponentDoc;
