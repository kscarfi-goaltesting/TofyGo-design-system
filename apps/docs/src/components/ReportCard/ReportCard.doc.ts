import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Ebeveyne ya da öğretmene bir konuyu anlatan ve yapılacak tek işle biten rapor kartı.',
  when: ['Bir çocuğun haftasını ebeveyne anlatırken.', 'Sınıfın neye yeniden bakacağını öğretmene gösterirken.'],
  whenNot: [
    { text: 'Yalnızca ad ve değerler sıralanıyorsa', use: 'DescriptionList' },
    { text: 'Çocuğun gördüğü bir ekransa', use: 'PassportPage' },
    { text: 'Satırlar sütun sütun okunuyorsa', use: 'Table' },
  ],
  anatomy: {
    story: 'Default',
    parts: [
      { name: 'Başlık', selector: '.ds-heading', text: 'Kimin ya da neyin raporu olduğunu söyler.' },
      { name: 'Özet', selector: '.ds-report-card__head > .ds-text', text: 'Ne öğrenildiği, bir cümle. Rakamlardan önce okunur.' },
      { name: 'İçerik', selector: '.ds-report-bars', text: 'Çubuklar, beceri patisi ya da kısa bir liste. Kartta bir tane olur.' },
      { name: 'Yapılacak iş', selector: '.ds-report-card__next', text: 'Kartın sonudur. Tek cümle ve isterse tek buton.' },
    ],
  },
  rules: [
    { id: 'one-step', do: 'Yapılacak iş tek ve belli.', dont: 'Üç öneri birden var.', why: 'Ebeveyn raporu ayakta okur. Üç öneriden hiçbiri yapılmaz, bir tanesi yapılır.' },
    { id: 'no-loss', do: 'Neyin öğrenildiği yazıyor.', dont: 'Yüzde kaç düştüğü yazıyor.', why: 'Düşüş haberi evde baskıya döner. Yaptığı işin adı ise konuşulacak bir şey verir.' },
    { id: 'no-compare', do: 'Kart yalnızca bir çocuğu anlatıyor.', dont: 'Çocuk sınıfla karşılaştırılıyor.', why: 'Her çocuk ayrı yerden başlar. Sıralama ne öğrendiğini anlatmaz, yalnızca üzer.' },
  ],
  behavior: [
    { topic: 'Boylar', text: '`md` yan yana duran kartlar içindir. `lg` sayfanın ana raporudur, başlığı ve iç boşluğu büyüktür.' },
    { topic: 'Dar kap', text: 'Buton yazısını bölmeden cümlenin yanına sığıyorsa orada durur. Sığmıyorsa alt satıra iner.' },
    { topic: 'Buton', text: 'Sayfada tek rapor kartı varsa butonu ana butondur. Yan yana birkaç kart varsa yalnızca birinde buton olur.' },
    { topic: 'Yan yana kartlar', text: 'Boyları eşitlenirse yapılacak işler hep en altta, aynı hizada kalır.' },
    { topic: 'Yüklenirken', text: 'Başlık yazar; özetin, içeriğin ve yapılacak işin yerini sabit çizgiler tutar. İçerik uzunsa kart veri gelince uzar.' },
    { topic: 'Boş hâl', text: 'Özet ve içerik verilmezse raporun ne zaman başlayacağı yazar. Yapılacak iş yine görünür.' },
    { topic: 'Uzun metin', text: 'Başlık, özet ve yapılacak iş alt satıra iner. Kart uzar, hiçbir şey kesilmez.' },
    { topic: 'Hata hâli', text: 'Kartın hata hâli yoktur. Rapor gelemezse kartın içine `Alert` konur.' },
  ],
  motion: {
    story: 'Default',
    moments: [
      { when: 'İlk görünüşte', what: 'Çubuklar ya da izler 60 ms arayla bir kez dolar. Sayılar baştan yazılıdır, saymaz.', tokens: ['motion.progress', 'delay.bar'] },
      { when: 'Rapor yüklenince', what: 'Özet, içerik ve yapılacak iş belirir, yer tutucu üstlerinden solar. Başlık yerinden oynamaz.', tokens: ['motion.fade', 'motion.close'] },
    ],
  },
  writing: {
    rules: ['Özet yapılan işi anlatır, çocuğu övmez ya da yermez.', 'Yapılacak iş ne olduğunu ve ne kadar süreceğini söyler.', '"Behind", "dropped", "weak" ve düşüş yüzdesi yazılmaz.'],
    examples: [
      { audience: 'adult', good: 'Deniz can now follow a short talk about a city.', bad: 'Deniz’s score dropped by 12% this week.' },
      { audience: 'adult', good: 'Speaking with one word at a time, 10 minutes.', bad: 'Deniz should practise more.' },
    ],
  },
  accessibility: {
    keyboard: [{ keys: 'Tab', does: 'Varsa kartın butonuna gelir. Kartın kendisi basılmaz.' }],
    says: ['Deniz’s week, article', 'Deniz’s week, heading level 2', 'Next step, Speaking with one word at a time, 10 minutes.'],
    notes: ['Başlık ikinci düzeydir: sayfanın kendi başlığı birinci düzey olur.'],
  },
  related: ['ReportBars', 'SkillProgress', 'ActivityRow', 'DescriptionList', 'Card'],
} satisfies ComponentDoc;
