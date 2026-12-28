import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Bir satır ya da kart için sağ tıkla, uzun basarak veya üç noktayla açılan menü.',
  when: ['Bir listedeki her satırın aynı birkaç işi varsa.', 'Masaüstünde hızlı çalışan öğretmene kısa yol verilecekse.'],
  whenNot: [
    { text: 'Tek bir buton yetiyorsa', use: 'Button' },
    { text: 'Menü bir satıra değil sayfaya aitse', use: 'DropdownMenu' },
    { text: 'Satırın tek işi açılmaksa', use: 'ListItem' },
    { text: 'Telefonda satırı kaydırarak yapılacak tek iş varsa', use: 'SwipeActions' },
  ],
  anatomy: {
    story: 'Overview',
    parts: [
      { name: 'İçerik', selector: '.ds-context-menu__content', text: 'Sağ tıklanan ya da uzun basılan alan.' },
      { name: 'Menü butonu', selector: '.ds-icon-button', text: 'Aynı menüyü açar. Kaldırılamaz: gizli hareketi bilmeyen de işi bulur.' },
    ],
  },
  rules: [
    { id: 'name-it', do: 'Butonun adı hangi satır olduğunu söylüyor.', dont: 'Bütün butonların adı "More".', why: 'Ekran okuyucu listeyi gezerken yalnızca adı duyar. On tane "More" hangisinin ne olduğunu söylemez.' },
    { id: 'main-visible', do: 'En çok yapılan iş satırın kendisinde duruyor.', dont: 'Satır basılmıyor, açmak için bile menü gerekiyor.', why: 'Menü bir adım daha demektir. Günde on kez yapılan iş tek dokunuşta olmalı.' },
    { id: 'same-order', do: 'Her satırın menüsü aynı sırada.', dont: 'Sıra satırdan satıra değişiyor.', why: 'Kişi üçüncü satırdan sonra okumadan basar. Sıra değişirse yanlış işi yapar.' },
  ],
  behavior: [
    { topic: 'Sağ tık', text: 'Menü tıklanan noktada açılır. Tarayıcının kendi menüsü çıkmaz.' },
    { topic: 'Uzun basış', text: 'Telefonda satıra uzun basınca açılır. Kısa dokunuş satırın kendi işini yapar.' },
    { topic: 'Dar pencere', text: '600 px altında alttan açılan panel olur.' },
    { topic: 'iPhone tarayıcısı', text: 'Safari uzun basışı bildirmez. Orada üç nokta butonu kullanılır.' },
    { topic: 'Uzun metin', text: 'İşin adı alt satıra iner, kesilmez. Sığmayan satırlar menünün içinde kayar.' },
    { topic: 'Boş hâl', text: 'Yoktur: yapılacak iş yoksa satır menüyle sarılmaz.' },
    { topic: 'Hata hâli', text: 'Menü iş seçilince kapanır. Yarıda kalan işi `Toast` söyler.' },
  ],
  motion: {
    story: 'Default',
    moments: [
      { when: 'Açılınca', what: 'Sağ tıkta basılan noktadan, uzun basışta ve butonla menü butonundan büyür.', tokens: ['motion.open', 'motion.fade'] },
      { when: 'Kapanınca', what: 'Çıktığı yere doğru daha hızlı küçülür. Açılırken kapatılırsa bulunduğu yerden döner.', tokens: ['motion.close', 'motion.fade'] },
    ],
  },
  writing: {
    rules: ['Butonun adı "More for" ile başlar ve satırın adını taşır.', 'Satırlar fiille başlar.'],
    examples: [{ audience: 'adult', good: 'More for Class 4B', bad: 'Options' }],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Önce satıra, sonra menü butonuna gider.' },
      { keys: 'Menü tuşu ya da Shift ve F10', does: 'Odaktaki satırın menüsünü açar.' },
      { keys: 'Yukarı ve Aşağı ok', does: 'Menünün satırları arasında gezer.' },
      { keys: 'Escape', does: 'Menüyü kapatır. Odak açıldığı yere döner: satıra ya da butona.' },
    ],
    says: ['Class 4B, button', 'More for Class 4B, button, collapsed'],
    notes: ['Hiçbir iş yalnızca sağ tıkla ya da uzun basışla yapılmaz.'],
  },
  related: ['DropdownMenu', 'SwipeActions', 'ListItem', 'Table'],
} satisfies ComponentDoc;
