import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Uzun içeriği ekranın bir bölümünde kaydıran, devamı olduğunu gösteren alan.',
  when: ['Kartın içindeki kelime listesi ekranı itecekse.', 'Geniş bir tablo ya da şema telefonda yana kayacaksa.'],
  whenNot: [
    { text: 'Bütün ekran kayacaksa: sayfanın kendisi kayar', use: 'SafeAreaScreen' },
    { text: 'Kartlar tek tek gezilecekse', use: 'Carousel' },
    { text: 'Uzun metin istenince açılacaksa', use: 'Collapsible' },
    { text: 'Çocuk çipler arasından seçecekse: sığmayan alt satıra iner', use: 'Stack' },
  ],
  anatomy: {
    story: 'Default',
    parts: [
      { name: 'Alan', selector: '.ds-scroll-area__view', text: 'Yüksekliği sınırlıdır, içindeki kayar.', frame: true },
      { name: 'Devam çizgisi', selector: '.ds-scroll-area__edge[data-at="end"]', text: 'O uçta devamı varsa görünür. Sona gelince silinir.' },
    ],
  },
  rules: [
    { id: 'cut-a-line', do: 'Son satır yarım görünüyor.', dont: 'Alan tam satır arasında bitiyor.', why: 'Yarım satır "devamı var" der. Tam yerinde biten liste bitmiş sanılır.' },
    { id: 'one-scroll', do: 'Ekranda tek kayan alan var.', dont: 'Kayan sayfanın içinde iki kayan alan var.', why: 'Parmak sayfayı kaydırmak isterken alana takılır. Bir alan yeter.' },
    { id: 'not-main', do: 'Soru ekranda, liste alanda.', dont: 'Sorunun kendisi kayan alanın içinde.', why: 'Çocuk soruyu ve şıkları birlikte görmelidir. Kaybolan soru yeniden aranır.' },
  ],
  behavior: [
    { topic: 'Yükseklik', text: '200, 320 ya da 480 px. İçerik kısaysa alan da kısadır.' },
    { topic: 'Boş hâl', text: 'İçerik yoksa ya da sığıyorsa alan kaymaz. Çizgi ve Tab durağı da olmaz.' },
    { topic: 'Yana kayma', text: 'İçerik doğal genişliğinde durur, sayfa taşmaz.' },
    { topic: 'Kenardaki satır', text: 'Seçili satırın zemini ve odak halkası alanın kenarında kesilmez. İçerik yine başlıkla aynı hizada başlar.' },
    { topic: 'Kaydırma çubuğu', text: 'Sistemin çubuğudur. Yeniden çizilmez, yalnızca rengi uyar.' },
    { topic: 'Dar kap', text: 'Kabının genişliğini doldurur. Yazılar alt satıra iner, alan uzamaz ve içi kayar.' },
    { topic: 'Uzun metin', text: 'Alanın içinde kayar. Devamı olduğunu kenardaki çizgi gösterir.' },
    { topic: 'Hata hâli', text: 'Yoktur: yalnızca kaydırır. Yüklenemeyen içeriğin yerine `Alert` konur.' },
  ],
  motion: { moments: [{ when: 'Uca gelince', what: 'Devam çizgisi silinir, karşı uçtaki belirir.', tokens: ['motion.fade'] }] },
  writing: {
    rules: ['`label` alanın içinde ne olduğunu söyler, ekranda görünmez.'],
    examples: [
      { audience: 'child', good: 'Words', bad: 'Scroll down to see more' },
      { audience: 'adult', good: 'Class list', bad: 'Scrollable area' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Kayan alana gelir. Sığan alanda durmaz.' },
      { keys: 'Ok tuşları', does: 'Kaydırır.' },
      { keys: 'Home ve End', does: 'Başa ve sona gider.' },
    ],
    says: ['Words, group'],
    notes: ['Adı zorunludur: ekran okuyucu nereye geldiğini bununla söyler.'],
  },
  related: ['Carousel', 'Collapsible', 'Card'],
} satisfies ComponentDoc;
