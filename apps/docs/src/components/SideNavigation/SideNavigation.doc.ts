import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'iPad ve masaüstünde ekranın solunda duran, ana sayfalar arasında geçiş yapan menü.',
  when: ['Kap 840 pikselden geniştir.', 'Uygulamanın üç ile yedi ana sayfası vardır.', 'Öğretmen ya da ebeveyn sayfalar arasında sık gidip gelir.'],
  whenNot: [
    { text: 'Telefonda. Aynı öğe listesi alttaki menüye verilir', use: 'NavigationBar' },
    { text: 'Aynı sayfanın bölümleri arasında geçilecekse', use: 'Tabs' },
    { text: 'Solda sayfalar değil kayıtlar listelenecekse', use: 'SplitView' },
  ],
  anatomy: {
    story: 'Adult',
    parts: [
      { name: 'Üst bölüm', selector: '.ds-side-navigation__header', text: 'Çoğunlukla logo. Menü daralınca logo uygulama simgesine döner.' },
      { name: 'Seçili sayfa', selector: '[data-selected] .ds-navigation__pillow', text: 'Kelimenin ve ikonun altındaki yastık.' },
      { name: 'Alt bölüm', selector: '.ds-side-navigation__end', text: 'Hangi sınıfa ya da çocuğa bakıldığı. Daralınca gizlenir.' },
      { name: 'Daraltma butonu', selector: '.ds-side-navigation__toggle', text: 'İsteğe bağlı. `onCollapsedChange` verilince çıkar.' },
    ],
  },
  rules: [
    { id: 'one-menu', audience: 'adult', do: 'Yalnızca öğretmenin sayfaları.', dont: 'Çocuğun sayfaları da aynı menüde.', why: 'Öğretmen kendi işini, çocuğun gördüğü ekranla karıştırır. Her kitlenin menüsü ayrıdır.' },
    { id: 'no-main-action', audience: 'adult', do: 'Menüde yalnızca sayfalar var.', dont: 'Yazdırma butonu menünün altında.', why: 'Menü her sayfada aynıdır. Yazdırma ise tek bir raporun işidir ve o raporun yanında durur.' },
    { id: 'open-first', do: 'Menü açık başlar, isteyen daraltır.', dont: 'Yalnızca ikonlar var, genişletme butonu yok.', why: 'Yeni gelen öğretmen ikonların anlamını bilmez. Daralmayı bilen seçer.' },
  ],
  behavior: [
    { topic: 'Dar kap', text: 'Dar menüde kelimeler gizlenir, ikonlar yerinden oynamaz. Ad, üzerine gelince ya da odakla açılır; dokunmatik ekranda basılı tutulur.' },
    { topic: 'Alt bölüm', text: 'Dar menüde gizlenir. Her an gereken bir sayfa alt bölüme değil öğelere konur.' },
    { topic: 'Üst bölüm', text: 'Dar menüde de durur. Oradaki `Logo` uygulama simgesine kendiliğinden geçer.' },
    { topic: 'Sayfa değişince', text: 'Web’de yeni sayfa başından açılır; `href` verilen öğede bunu yönlendirici yapar.' },
    { topic: 'Uzun liste', text: 'Ekrana sığmayan menü kendi içinde kayar, sayfa yerinde kalır.' },
    { topic: 'Uzun kelime', text: 'İki satıra iner, kesilmez.' },
    { topic: 'Boylar', text: 'Boy verilmezse çocukta `lg`, yetişkinde `md` olur.' },
    { topic: 'Boş hâl', text: 'Yoktur: en az iki sayfa verilir. Alt ve üst bölüm verilmezse yeri de kalmaz.' },
    { topic: 'Hata hâli', text: 'Menü hatayı göstermez. Açılamayan sayfa kendi içinde anlatır, menü kullanılır kalır.' },
  ],
  motion: {
    story: 'Default',
    moments: [
      { when: 'Sayfa değişince', what: 'Yastık küçükten gelip yerine oturur, ikon bir kez basar.', tokens: ['motion.place', 'motion.fade', 'motion.icon'] },
      { when: 'Menü genişleyince', what: 'En hemen değişir. Kelimeler ikonların yanından gelir.', tokens: ['motion.open', 'motion.fade'] },
      { when: 'Azaltılmış harekette', what: 'Yastık ve kelimeler yalnızca belirir.', tokens: ['motion.fade'] },
    ],
  },
  writing: {
    rules: ['Sayfanın adıdır, bir ya da iki kelime.', 'NavigationBar ile aynı kelimeler kullanılır.'],
    examples: [
      { audience: 'child', good: 'Journey', bad: 'Go on your journey' },
      { audience: 'adult', good: 'Raporlar', bad: 'Rapor yönetim merkezi' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Öğeden öğeye, en son daraltma butonuna geçer.' },
      { keys: 'Enter', does: 'Sayfayı açar ya da menüyü daraltır.' },
      { keys: 'Esc', does: 'Dar menüde açılan adı kapatır.' },
    ],
    says: ['Main, navigation', 'Reports, New report, current page, button', 'Make the menu narrow, button'],
    notes: ['Dar menüde kelime görünmez ama okunur.', 'Menü daralınca odak daraltma butonunda kalır.'],
  },
  related: ['NavigationBar', 'SplitView', 'Logo', 'Tooltip'],
} satisfies ComponentDoc;
