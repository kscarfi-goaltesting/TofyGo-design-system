import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Ekranın önüne geçen ve bir karar ya da kısa bir iş isteyen pencere.',
  when: ['Sayfadan ayrılmadan kısa bir form doldurulacaksa: sınıfın adını değiştirmek.', 'Yetişkine kısa bir bilgi gösterilecek ve tek işle kapanacaksa: sınıfın kodu.'],
  whenNot: [
    { text: 'Geri alınamayan bir iş onaylanacaksa', use: 'AlertDialog' },
    { text: 'Yalnızca bir şeyin olduğunu söylüyorsanız', use: 'Toast' },
    { text: 'Uzun bir liste ya da seçim gösterilecekse', use: 'Sheet' },
    { text: 'Çocuk bir ekrandan çıkıyorsa pencere açmayın, doğrudan çıksın', use: 'IconButton' },
    { text: 'Ayarlar ya da mağaza çocuk ekranından açılacaksa', use: 'ParentGate' },
  ],
  anatomy: {
    story: 'Overview',
    parts: [
      { name: 'Başlık', selector: '.ds-overlay__title', text: 'Ne olacağını söyler. Açılınca ekran okuyucu önce bunu okur.' },
      { name: 'Kapatma', selector: '.ds-overlay__close', text: 'Her zaman vardır ve çalışır.' },
      { name: 'İçerik', selector: '.ds-overlay__body', text: 'Bir iki cümle ya da kısa bir form. Uzarsa kendi içinde kayar.' },
      { name: 'Butonlar', selector: '.ds-overlay__actions', text: 'En çok iki tanedir. Ana buton sonda durur, uzun içerikte de görünür kalır.' },
    ],
  },
  rules: [
    { id: 'say-what', audience: 'adult', do: 'Başlık ve buton işi söylüyor: "New name for Class 4B", "Save name".', dont: '"Edit" ve altında "OK".', why: 'Çoğu kişi yalnızca butonu okur. "OK" neyin değişeceğini söylemez.' },
    { id: 'two-actions', audience: 'adult', do: 'En çok iki buton.', dont: 'Yan yana üç dört seçenek.', why: 'Pencere işi durdurur. Çok seçenek kararı uzatır; seçenek çoksa liste kullanın.' },
    { id: 'child-leaves', do: 'Çocuk çıkınca ekran kapanıyor, yolculuk yerinde duruyor.', dont: 'Çocuğa çıkarken "Are you sure?" diye soruluyor.', why: 'Çıkmak yanlış bir şey değildir. Soru, çocuğa suçluluk hissettirir ve onu ekranda tutmaya çalışır.' },
  ],
  behavior: [
    { topic: 'Dar pencere', text: '600 px altında alta yaslanır ve ekranın genişliğini alır.' },
    { topic: 'Dışarı dokunma', text: 'Pencereyi kapatır. Doldurulan bir form kaybolacaksa `closeOnOutsidePress={false}` verin.' },
    { topic: 'Uzun içerik', text: 'İçerik kayar, başlık ve butonlar yerinde kalır.' },
    { topic: 'Kapanırken', text: 'Son göründüğü hâliyle gider. Seçim aynı anda temizlense de başlık ve içerik gözün önünde değişmez.' },
    { topic: 'Ekran klavyesi', text: 'Pencere klavyenin üstüne çıkar, yazılan alan görünür.' },
    { topic: 'Boş hâl', text: 'Başlık zorunludur, açıklama ve butonlar istenirse gelir. Verilmeyenin yeri kalmaz.' },
    { topic: 'Hata hâli', text: 'İş yarıda kalırsa pencere açık kalır. Nedeni içine konan `Alert` söyler, yazılanlar durur.' },
  ],
  motion: {
    story: 'Default',
    moments: [
      { when: 'Açılınca', what: 'Perde koyulaşır, pencere onu açan butonun yönünden büyür.', tokens: ['motion.open', 'motion.fade'] },
      { when: 'Kapanınca', what: 'Geldiği yöne daha hızlı küçülür. Açılırken kapatılırsa başa sarmaz, bulunduğu yerden döner.', tokens: ['motion.close', 'motion.fade'] },
      { when: 'Açılırken içine basılınca', what: 'Hareket biter, pencere yerine oturur ve basış işini görür.', tokens: [] },
    ],
  },
  writing: {
    rules: ['Başlık, olacak işi ve neyin değişeceğini söyler.', 'Buton yaptığı işin adını taşır: "Save name".', 'Açıklama en çok iki cümledir.'],
    examples: [
      { audience: 'adult', good: 'New name for Class 4B', bad: 'Edit' },
      { audience: 'child', good: 'Your new stamp is here.', bad: 'Are you sure you want to leave?' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Enter', does: 'Pencereyi açan butondayken açar. Odak pencereye geçer.' },
      { keys: 'Tab', does: 'Yalnızca pencerenin içinde gezer.' },
      { keys: 'Escape', does: 'Pencereyi kapatır. Web’de odak onu açan butona döner.' },
    ],
    says: ['New name for Class 4B, dialog, Children see the new name.'],
    notes: ['Klavyeyle açılınca odak halkası pencerenin çevresinde görünür.', 'Native’de ekran okuyucu önce başlığa gelir.', 'Pencere açıkken sayfanın kalanı okunmaz ve kaymaz.', 'Android geri tuşu ve iOS’ta iki parmakla Z çizmek pencereyi kapatır.', 'Kapanınca telefonda okuyucunun odağını sistem döndürür. Bileşen de açan butonu gösterir; gerçek cihazda elle denenir.'],
  },
  related: ['AlertDialog', 'Sheet', 'Popover', 'ParentGate'],
} satisfies ComponentDoc;
