import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Ekranın altından gelen, parmakla aşağı çekilerek kapanan panel.',
  when: ['Bulunulan ekrana bağlı bir liste ya da seçim gösterilecekse.', 'Telefonda başparmağın yetişeceği yerde birkaç seçenek sunulacaksa.'],
  whenNot: [
    { text: 'Bir karar isteniyorsa', use: 'Dialog' },
    { text: 'Bir butona bağlı kısa bir açıklamaysa', use: 'Popover' },
    { text: 'İçerik başlı başına bir sayfaysa yeni ekran açın', use: 'ScreenTransition' },
  ],
  anatomy: {
    story: 'Overview',
    parts: [
      { name: 'Tutamak', selector: '.ds-overlay__handle', text: 'Panelin çekilebildiğini gösterir. Bütün başlık satırı tutulabilir.' },
      { name: 'Başlık', selector: '.ds-overlay__title', text: 'Panelin adı.' },
      { name: 'Kapatma', selector: '.ds-overlay__close', text: 'Çekemeyen ya da çekmeyi bilmeyen için her zaman vardır.' },
      { name: 'İçerik', selector: '.ds-overlay__body', text: 'Uzarsa panelin içinde kayar.' },
      { name: 'Butonlar', selector: '.ds-overlay__actions', text: 'İsteğe bağlıdır. İçerik kayarken altta kalır.' },
    ],
  },
  rules: [
    { id: 'one-layer', do: 'Panelin içinde tek bir iş var.', dont: 'Panel içinden ikinci bir panel açılıyor.', why: 'Üst üste iki panelde çocuk nereye döneceğini bilemez. İkinci adım gerekiyorsa içeriği değiştirin.' },
    { id: 'short-first', do: 'İçerik kısaysa panel de kısa.', dont: 'Tek cümle için bütün ekran kaplanıyor.', why: 'Arkadaki ekran göründükçe çocuk nerede olduğunu bilir.' },
    { id: 'title-says', do: 'Başlık içeriği söylüyor: "New words".', dont: 'Başlık "Options" ya da "Menu".', why: 'Panel ekranın bir bölümünü kapatır. Başlık, neden geldiğini tek bakışta anlatmalı.' },
  ],
  behavior: [
    { topic: 'Boy', text: '`md` ekranın yarısını, `lg` onda dokuzunu, `full` tamamını geçmez. Kısa içerikte panel kısalır.' },
    { topic: 'Çekme', text: 'Üçte biri indiyse ya da hızla atıldıysa kapanır, yoksa yerine döner. Uygulama kapatmazsa panel yine yerine çıkar.' },
    { topic: 'Kapanırken', text: 'Son göründüğü hâliyle iner. Seçim aynı anda temizlense de içerik gözün önünde değişmez.' },
    { topic: 'Geniş pencere', text: 'En çok 680 px genişler ve altta ortalı durur.' },
    { topic: 'Ekran klavyesi', text: 'Panel klavyenin üstüne çıkar.' },
    { topic: 'Dar kap', text: 'Panel ekranın genişliğini doldurur. Kenar boşluğu 24 pikselde kalır.' },
    { topic: 'Uzun metin', text: 'İçerik kayar. Başlık, kapatma butonu ve alttaki butonlar yerinde durur.' },
    { topic: 'Boş hâl', text: 'Kısa içerikte panel kısalır. Liste boşsa içine `EmptyState` konur.' },
    { topic: 'Hata hâli', text: 'İş yarıda kalırsa panel açık kalır. Nedeni içine konan `Alert` söyler.' },
  ],
  motion: {
    story: 'Default',
    moments: [
      { when: 'Açılınca', what: 'Alttan kayarak gelir, perde koyulaşır.', tokens: ['motion.sheet', 'motion.fade'] },
      { when: 'Çekilirken', what: 'Parmağı izler. Bırakılınca kapanır ya da yerine döner.', tokens: ['motion.open'] },
      { when: 'Kapanınca', what: 'Aşağı iner ve silinir. Açılırken kapatılırsa bulunduğu yerden döner.', tokens: ['motion.close', 'motion.fade'] },
    ],
  },
  writing: {
    rules: ['Başlık en çok üç kelimedir.', 'Kapatma için ayrıca "Close" yazan bir buton konmaz, sağ üstte zaten vardır.'],
    examples: [
      { audience: 'child', good: 'New words', bad: 'Here are all the words you learned' },
      { audience: 'adult', good: 'Choose a class', bad: 'Options' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Yalnızca panelin içinde gezer.' },
      { keys: 'Escape', does: 'Paneli kapatır. Web’de odak onu açan butona döner.' },
      { keys: 'Yukarı ve Aşağı ok', does: 'Uzun içerikteyken içeriği kaydırır.' },
    ],
    says: ['New words, dialog'],
    notes: ['Klavyeyle açılınca odak halkası panelin kenarında görünür.', 'Çekerek yapılan tek iş kapatmadır ve butonla da yapılır.', 'Android geri tuşu ve iOS’ta iki parmakla Z çizmek paneli kapatır.', 'Kapanınca telefonda okuyucunun odağını sistem döndürür. Bileşen de açan butonu gösterir; gerçek cihazda elle denenir.'],
  },
  related: ['Dialog', 'Popover', 'DropdownMenu'],
} satisfies ComponentDoc;
