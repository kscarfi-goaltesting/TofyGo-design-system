import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Bir butondan açılan işler listesi.',
  when: ['Bir satır ya da kart için üçten çok iş varsa.', 'Az kullanılan işler ekranda yer kaplamasın isteniyorsa.', 'Listenin görünümü birkaç seçenekle değişiyorsa.'],
  whenNot: [
    { text: 'Yalnızca bir ya da iki iş varsa', use: 'Button' },
    { text: 'Formda bir değer seçilecekse', use: 'Select' },
    { text: 'Kullanıcı sayfadan sayfaya geçecekse', use: 'SideNavigation' },
    { text: 'Çocuk ekranındaysa işi kendi butonuyla gösterin', use: 'Button' },
  ],
  anatomy: {
    story: 'Overview',
    parts: [
      { name: 'Satır', selector: '.ds-option:nth-child(2)', text: 'Bir iş. En az 48 px yüksektir ve tamamına basılır.' },
      { name: 'İkon', selector: '.ds-option:nth-child(2) .ds-option__icon', text: 'İsteğe bağlıdır. Bir satırda varsa öbür yazılar da aynı hizada başlar.' },
      { name: 'Bölüm', selector: '.ds-options__group', text: 'İlgili satırlar birlikte durur, bölümler ince bir çizgiyle ayrılır.' },
    ],
  },
  rules: [
    { id: 'danger-last', do: 'Silme en sonda, ayrı bölümde ve ikonuyla duruyor.', dont: 'Silme, öbür satırların arasında.', why: 'Hızlı basan biri komşu satıra kayabilir. Geri alınamayan iş uzakta durursa kaza azalır.' },
    { id: 'verbs', do: 'Satırlar işi söylüyor: "Rename", "Print".', dont: 'Satırlar adla başlıyor: "Name", "Printer".', why: 'Menüyü açan kişi bir iş arıyor. Fiille başlayan satır basınca ne olacağını baştan söyler.' },
    { id: 'few', do: 'Menüde yedi ya da daha az satır var.', dont: 'Menü uzun, aynı işin üç hâli ayrı satırda.', why: 'Uzun liste okunmaz, taranır ve aranan iş gözden kaçar. Benzer işleri tek satırda toplayın, seçimi sonra sorun.' },
  ],
  behavior: [
    { topic: 'Dar pencere', text: '600 px altında alttan açılan panel olur, adı başlıkta görünür.' },
    { topic: 'Seçim satırı', text: '`selected` verilen satır açılıp kapanır. Basınca menü kapanmaz, art arda birkaç seçim yapılabilir.' },
    { topic: 'Uzun yazı', text: 'Yazı ikinci satıra iner, kesilmez.' },
    { topic: 'Yer yoksa', text: 'Menü butonun üstüne geçer. Sığmayan satırlar menünün içinde kayar.' },
    { topic: 'Boş hâl', text: 'Yoktur: yapılacak iş yoksa menü butonu da konmaz. Kullanılamayan iş yerinde kapalı durur.' },
    { topic: 'Hata hâli', text: 'Menü iş seçilince kapanır. Yarıda kalan işi `Toast` söyler.' },
  ],
  motion: {
    story: 'Default',
    moments: [
      { when: 'Açılınca', what: 'Bağlı olduğu butondan büyür ve belirir. Butondaki ok yukarı döner.', tokens: ['motion.open', 'motion.fade'] },
      { when: 'Kapanınca', what: 'Butona doğru daha hızlı küçülür, ok aşağı döner. Açılırken kapatılırsa bulunduğu yerden döner.', tokens: ['motion.close', 'motion.fade'] },
      { when: 'Seçim değişince', what: 'Onay işareti belirir.', tokens: ['motion.check'] },
    ],
  },
  writing: {
    rules: ['Satır fiille başlar ve en çok dört kelimedir.', 'Ardından pencere açılacaksa bile sonuna üç nokta konmaz.'],
    examples: [{ audience: 'adult', good: 'Send to parents', bad: 'Parent email sending options' }],
  },
  accessibility: {
    keyboard: [
      { keys: 'Enter, Boşluk ya da Aşağı ok', does: 'Butondayken menüyü açar ve ilk satıra gider.' },
      { keys: 'Yukarı ok', does: 'Butondayken menüyü açar ve son satıra gider.' },
      { keys: 'Yukarı ve Aşağı ok', does: 'Satırlar arasında gezer, kapalı satırı atlar.' },
      { keys: 'Bir harf', does: 'O harfle başlayan satıra gider.' },
      { keys: 'Escape', does: 'Menüyü kapatır, odak butona döner.' },
    ],
    says: ['Report, button, collapsed', 'Rename, menu item', 'Names, checked, menu item'],
    notes: ['Menü açıkken sayfanın kalanı okunmaz.', 'Silme maddesi yalnızca rengiyle değil, ikonu ve kalın yazısıyla da ayrılır.'],
  },
  related: ['ContextMenu', 'Select', 'Popover', 'Toolbar'],
} satisfies ComponentDoc;
