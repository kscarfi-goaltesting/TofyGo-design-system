import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Görev ya da şehir bitince bir kez oynayan tam ekran an.',
  when: ['Çocuk bir görevi bitirince.', 'Şehrin dört görevi bitip damga kazanılınca.'],
  whenNot: [
    { text: 'Tek bir soru doğru cevaplanınca', use: 'FeedbackBar' },
    { text: 'Gün bitince ya da mola önerilirken', use: 'DayDone' },
    { text: 'Kazanılan damgalar gezilirken', use: 'PassportPage' },
  ],
  anatomy: {
    story: 'Default',
    parts: [
      { name: 'Dev iz', selector: '.ds-celebration__emblem .ds-emblem', text: 'Zeminin tek süsü. Köşeden taşar.' },
      { name: 'Tofy', selector: '.ds-celebration__character', text: 'Damga basar ya da pati çakar. Şehirde zıplar.' },
      { name: 'Yıldızlar', selector: '.ds-task-stars', text: 'Görevin sonucu, bir ile dört arası.' },
      { name: 'Başlık', selector: '.ds-celebration__title', text: 'Yapılan işi söyler.' },
      { name: 'Buton', selector: '.ds-state-screen__action', text: 'İlk andan çalışır.' },
    ],
  },
  rules: [
    { id: 'says-what', do: 'Başlık yapılan işi söylüyor.', dont: 'Başlık art arda övüyor.', why: 'Çocuk neyi başardığını duyunca bir dahaki sefere yeniden yapabilir. Genel övgü hiçbir şey anlatmaz.' },
    { id: 'no-score', do: 'Yalnızca yıldız ve mürekkep var.', dont: 'Yüzde ve doğru sayısı yazıyor.', why: 'Sayı çocuğa kaçını yapamadığını söyler. Kutlama hesap günü değildir.' },
    { id: 'one-moment', do: 'Şehir bitince tam ekran geliyor.', dont: 'Her soruda tam ekran geliyor.', why: 'Kutlama yapılan işle orantılıdır. Her cevapta gelirse şehir bittiğinde söyleyecek söz kalmaz.' },
  ],
  behavior: [
    { topic: 'Dokunma', text: 'Ekranın her yeri son kareye götürür. Buton ilk andan çalışır, hareketin bitmesi beklenmez.' },
    { topic: 'Sıra', text: '`taskNumber` tek ise Tofy damga basar, çift ise pati çakar. `useCelebration` bunu ve kutlanmış şehirleri tutar.' },
    { topic: 'Şehir', text: 'Damga basılır, Tofy zıplar ve şehrin eşyasıyla durur: simit, şemsiye, basketbol topu, öğle yemeği. Eşyası çizilmemiş şehirde sevinir.' },
    { topic: 'Şehrin sahnesi', text: 'Damga en çok 320 px olur, Tofy onun önünde durur. Kısa ekranda ikisi birlikte küçülür, başlık ve buton yerinde kalır.' },
    { topic: 'Yerler', text: 'Yıldız, başlık ve mürekkebin yeri baştan ayrılır. Gelirken hiçbir şey kaymaz.' },
    { topic: 'Dar kap', text: 'Ekranı doldurur, buton altta başparmağın yanındadır.' },
    { topic: 'Geniş kap', text: '600 px üstünde buton yazının altına gelir, dev iz küçülüp köşesine çekilir.' },
    { topic: 'Boş hâl', text: '`stars` ya da `ink` verilmezse yeri de ayrılmaz.' },
    { topic: 'Yatay telefon', text: 'Ekran 480 pikselden kısaysa çizim başlığın yanına geçer. Buton ilk ekranda kalır.' },
    { topic: 'Uzun metin', text: 'Başlık alt satıra iner. Ekran içeriğiyle uzar, buton altında kalır.' },
    { topic: 'Hata hâli', text: 'Yoktur: kutlama yalnızca biten işte çıkar. Kayıt yarıda kalırsa kutlama beklemez, uygulama sonra yeniden gönderir.' },
  ],
  motion: {
    story: 'Playable',
    moments: [
      { when: 'Ekran açılınca', what: 'Dev iz birkaç derece dönerek köşesine yerleşir. Tofy aynı anda başlar.', tokens: ['motion.place'] },
      { when: 'Görev bitince, 1900 ms', what: 'Tofy vurunca yıldızlar sırayla oturur. Başlık son yıldızla birlikte eğik basılır.', tokens: ['delay.segment', 'motion.place'] },
      { when: 'Şehir bitince, 2800 ms', what: 'Damga iner, mürekkep halkası açılır. Tofy zıplar ve başlık basılır.', tokens: ['motion.stamp-press', 'motion.stamp-ring', 'motion.place'] },
      { when: 'En son', what: 'Kazanılan mürekkep yükselerek gelir.', tokens: ['motion.open'] },
    ],
  },
  writing: {
    rules: ['Başlık en fazla beş kelimedir ve en çok bir ünlem alır.', 'Başka çocuk, sıra ya da yüzde geçmez.'],
    examples: [
      { audience: 'child', good: 'You read it all!', bad: 'Congratulations! You are the best!' },
      { audience: 'child', good: 'We were here!', bad: '100% complete' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Herhangi bir tuş', does: 'Hareketi son karesine götürür.' },
      { keys: 'Tab', does: 'Butona gider.' },
      { keys: 'Enter ya da Boşluk', does: 'Butona basar.' },
    ],
    says: ['You read it all!, heading level 1', '3 stars, image', '2 more ink drops', 'Continue, button'],
    notes: ['Web’de odak açılınca, telefonda başlık görününce başlığa gider. Yazıların hepsi ilk andan okunabilir.', 'Azaltılmış harekette son kare 150 ms içinde belirir.'],
  },
  related: ['CharacterStage', 'Stamp', 'TaskStars', 'InkCounter', 'DayDone'],
} satisfies ComponentDoc;
