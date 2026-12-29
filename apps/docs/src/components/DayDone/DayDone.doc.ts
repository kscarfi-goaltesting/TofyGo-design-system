import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Günün işi bitince gelen, uygulamayı kapatmayı güzel bir son yapan gece ekranı.',
  when: ['Günün son görevi bitince.', 'Yirmi dakika oynandıktan sonra, görev arasında mola önermek için.'],
  whenNot: [
    { text: 'Tek bir görev bittiyse', use: 'Celebration' },
    { text: 'Şehir bitip damga basılıyorsa', use: 'Stamp' },
    { text: 'Henüz hiçbir şey yapılmadıysa', use: 'EmptyState' },
  ],
  anatomy: {
    story: 'Default',
    parts: [
      { name: 'Gece yüzeyi', selector: '.ds-surface', text: 'Her temada aynı koyu renktir. Üstünde Tofy’den başka çizim durmaz.' },
      { name: 'Tofy', selector: '.ds-character-stage', text: 'Dinlenir. Bir kez kıpırdar, sonra durur.' },
      { name: 'Başlık', selector: '.ds-heading', text: 'Günün bittiğini söyler. Ekranın en büyük yazısıdır.' },
      { name: 'Buton', selector: '.ds-button', text: 'Tek butondur ve kapatır. Yeni ders butonu yoktur.' },
    ],
  },
  rules: [
    { id: 'closing-wins', do: 'Tek buton var, o da kapatıyor.', dont: '"One more" butonu öne çıkıyor.', why: 'Ekranın işi bitirmektir. Öne çıkan "bir tane daha" çocuğu durduğu için kaybetmiş hissettirir.' },
    { id: 'no-numbers', do: 'Bugün ne yaptığı yazıyor.', dont: 'Üst üste kaç gün geldiği yazıyor.', why: 'Gün sayan ekran, yarın gelmeyen çocuğa ceza olur. Yapılan iş silinmez.' },
    { id: 'gentle-break', do: 'Mola öneriliyor.', dont: 'Süre doldu deniyor.', why: 'Mola da güzel bir sondur. "Time is up" oyunu elinden alınmış gibi hissettirir.' },
  ],
  behavior: [
    { topic: 'Ne zaman gelir', text: '`useDayDone` süreyi sayar ve görevin ortasında değil, görev bitince haber verir.' },
    { topic: 'Mola', text: '`reason="break"` aynı ekranı mola cümlesiyle açar. Süreyi ebeveyn değiştirir, verilmezse 20 dakikadır.' },
    { topic: 'Düzen', text: 'Bulunduğu alanı kaplar. Dar kapta buton altta, geniş kapta başlığın hemen altındadır.' },
    { topic: 'Tema', text: 'Açık temada da gecedir. İçindeki buton ve yazı kendiliğinden koyu moda geçer.' },
    { topic: 'Dar kap', text: 'Alanı doldurur, buton altta kalır.' },
    { topic: 'Alçak pencere', text: 'Tofy cümle ile butondan kalan yere sığar. Yer azalınca küçülen odur, buton ilk ekranda kalır.' },
    { topic: 'Yatay telefon', text: 'Ekran 480 pikselden kısaysa karakter cümlenin yanına geçer. Buton ilk ekranda kalır.' },
    { topic: 'Uzun metin', text: 'Cümle alt satıra iner, alan içeriğiyle uzar.' },
    { topic: 'Maskotu olmayan marka', text: 'Maskotun yerinde bir ay durur. Düzen aynıdır.' },
    { topic: 'Boş hâl', text: 'Başlık verilmezse `reason` değerine göre hazır cümlesi yazar.' },
    { topic: 'Hata hâli', text: 'Yoktur: gün her zaman iyi biter. Bitmeyen görev eksik diye anılmaz.' },
  ],
  motion: {
    story: 'Default',
    moments: [{ when: 'Ekran açılınca', what: 'Tofy bir tur dinlenir ve durur. Buton ilk andan basılır, hareketi beklemez.', tokens: ['motion.fade'] }],
  },
  writing: {
    rules: ['Başlık günün bittiğini söyler, yeni bir şey istemez.', 'Buton Tofy\'ye veda eder.', '"One more", "Don\'t stop" ve gün sayısı yazılmaz.'],
    examples: [
      { audience: 'child', good: 'That’s all for today!', bad: 'One more lesson?' },
      { audience: 'child', good: 'Istanbul is in your passport.', bad: '7 days in a row! Come back tomorrow.' },
    ],
  },
  accessibility: {
    keyboard: [{ keys: 'Tab', does: 'Tek butona gelir.' }, { keys: 'Enter, Boşluk', does: 'Kapatır.' }],
    says: ['That’s all for today!, heading level 1', 'Bye, Tofy, button'],
    notes: ['Tofy\'nin duruşu bir cümleyle anlatılır.', 'Ekran değişince odağı bu ekrana uygulama taşır.'],
  },
  related: ['Celebration', 'CharacterStage', 'Surface', 'EmptyState'],
} satisfies ComponentDoc;
