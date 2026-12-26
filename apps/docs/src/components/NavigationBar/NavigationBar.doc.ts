import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Uygulamanın ana sayfaları arasında geçiş yapan, ekranın altında duran menü.',
  when: ['Telefonda uygulamanın üç ile beş ana sayfası vardır.', 'Çocuk her sayfaya tek dokunuşla gidebilmelidir.', 'Bulunulan sayfa her an görünmelidir.'],
  whenNot: [
    { text: 'iPad’de ve masaüstünde, kap 840 pikselden genişse', use: 'SideNavigation' },
    { text: 'Aynı sayfanın bölümleri arasında geçilecekse', use: 'Tabs' },
    { text: 'Ekranda tek bir iş varsa: soru, damga anı, kayıt', use: 'Button' },
  ],
  anatomy: {
    story: 'WithNotice',
    width: 390,
    parts: [
      { name: 'Yastık', selector: '[data-selected] .ds-navigation__pillow', text: 'Bulunulan sayfanın altındaki yumuşak zemin.' },
      { name: 'İkon', selector: '[data-selected] .ds-navigation__icon', text: 'Seçilince bir kez oynar.' },
      { name: 'Kelime', selector: '.ds-navigation__label', text: 'Her öğede hep görünür.' },
      { name: 'Nokta', selector: '.ds-indicator[data-visible] .ds-indicator__dot', text: 'Yeni bir şey var. Anlamı ekran okuyucuya söylenir.' },
    ],
  },
  rules: [
    { id: 'same-weight', do: 'Her gün açılan üç sayfa.', dont: 'Ayarlar ve yardım da çubukta.', why: 'Az açılan sayfa, her gün açılanın yerini daraltır. Ayarlar profil sayfasının içindedir.' },
    { id: 'short-words', do: 'Her sayfa tek kelime.', dont: 'Kelimeler cümle olmuş.', why: 'Uzun ad iki satıra iner, ikonların hizası bozulur ve çocuk bir bakışta okuyamaz.' },
    { id: 'notice-with-meaning', do: 'Nokta yalnızca yeni damga olan yerde.', dont: 'Her sayfada nokta.', why: 'Her yerde duran nokta bir şey söylemez. Çocuk onu temizlemeye çalışır, işini unutur.' },
    { id: 'no-closed-door', do: 'Yalnızca açılabilen sayfalar.', dont: 'Kapalı sayfa kilitle gösteriliyor.', why: 'Çocuk her gün açılmayan bir kapı görmemeli. Hazır olmayan sayfa menüye girmez.' },
  ],
  behavior: [
    { topic: 'Dar ekran', text: 'Öğeler eni eşit paylaşır. Sığmayan kelime alt satıra iner, küçülmez.' },
    { topic: 'Aradaki boşluk', text: 'Dokunma alanları arasında 8 piksel kalır; küçük parmak yandaki sayfayı açmaz.' },
    { topic: 'Geniş ekran', text: 'Öğeler 680 pikselden fazla açılmaz, ortada toplanır.' },
    { topic: 'Güvenli alan', text: 'Telefonun alt çizgisi ve yan çentiği için pay çubuğun içindedir. Ekranın kendisi ayrıca pay bırakmaz.' },
    { topic: 'Sayfa değişince', text: 'Web’de yeni sayfa başından açılır; `href` verilen öğede bunu yönlendirici yapar. Native’de her sayfa kendi ekranıyla gelir.' },
    { topic: 'Ekran kayarken', text: '`ScreenTransition` içindeki çubuk yerinde durur, yalnızca sayfa kayar.' },
    { topic: 'Bulunulan sayfaya basınca', text: '`onChange` yine çağrılır, uygulama ilk ekranına dönebilir. Web’de sayfa başına kayar, native’de bunu uygulama yapar.' },
    { topic: 'Boylar', text: 'Boy verilmezse çocukta `lg`, yetişkinde `md` olur.' },
    { topic: 'İki platformun farkı', text: 'Web’de `href` verilen öğe gerçek bağlantıdır ve yeni sekmede açılabilir. Native’de `href` okunmaz.' },
    { topic: 'Uzun metin', text: 'Büyük yazıda öğeler yan yana sığmazsa ikinci satıra iner, çubuk uzar. Tek kelime yeğlenir.' },
    { topic: 'Boş hâl', text: 'Yoktur: iki ile beş öğe verilir. Yeni bir şey yoksa yalnızca nokta kalkar.' },
    { topic: 'Hata hâli', text: 'Çubuk hatayı göstermez. Açılamayan sayfa kendi içinde anlatır, menü kullanılır kalır.' },
  ],
  motion: {
    story: 'Default',
    moments: [
      { when: 'Sayfa değişince', what: 'Yastık küçükten gelip kelimenin altına oturur. İkon bir kez basar, kelime koyulaşır.', tokens: ['motion.place', 'motion.fade', 'motion.icon'] },
      { when: 'Basınca', what: 'Öğe yerinde kalır, bir ton koyulaşır.', tokens: ['motion.press-in', 'motion.trace'] },
      { when: 'Azaltılmış harekette', what: 'Yastık büyümeden belirir, ikon oynamaz.', tokens: ['motion.fade'] },
    ],
  },
  writing: {
    rules: ['Sayfanın adıdır, bir ya da iki kelime.', 'Fiil değil isim: "Games", "Play games" değil.', 'Noktanın sözü ne olduğunu söyler: "New stamp".'],
    examples: [
      { audience: 'child', good: 'Passport', bad: 'See my stamps' },
      { audience: 'adult', good: 'Raporlar', bad: 'Tüm raporları görüntüle' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Öğeden öğeye geçer.' },
      { keys: 'Enter', does: 'Sayfayı açar.' },
      { keys: 'Boşluk', does: '`href` verilmemişse sayfayı açar.' },
    ],
    says: ['Main, navigation', 'Home, current page, button', 'Passport, New stamp, button'],
    notes: ['Web’de menü `nav` öğesidir, bulunulan sayfa `aria-current` taşır. iOS ve Android’de öğeler sekme olarak okunur: "Home, selected, tab, 1 of 4".', 'Web’de odak alan öğe çubuğun altında kalmaz: çubuk kayan kaba kendi boyu kadar pay bırakır.', 'Kelime kalınlaşmaz: genişliği ve yeri değişmez.'],
  },
  related: ['SideNavigation', 'Tabs', 'Indicator', 'PageHeader'],
} satisfies ComponentDoc;
