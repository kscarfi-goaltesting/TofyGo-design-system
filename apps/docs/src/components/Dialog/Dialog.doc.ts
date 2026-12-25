import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Ekranın önüne geçen ve bir karar ya da kısa bir iş isteyen pencere.',
  when: ['Geri alınamayan bir işten önce yetişkinden karar isteniyorsa.', 'Sayfadan ayrılmadan kısa bir form doldurulacaksa.'],
  whenNot: [
    { text: 'Yalnızca bir şeyin olduğunu söylüyorsan', use: 'Toast' },
    { text: 'Uzun bir liste ya da seçim gösterilecekse', use: 'Sheet' },
    { text: 'Çocuk bir ekrandan çıkıyorsa pencere açma, doğrudan çıksın', use: 'IconButton' },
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
    { id: 'say-what', audience: 'adult', do: 'Başlık ve butonlar işi söylüyor: "Delete Class 4B?", "Delete class", "Keep class".', dont: '"Are you sure?" ve altında "Yes", "No".', why: 'Çoğu kişi yalnızca butonları okur. "Yes" neye evet dediğini söylemez.' },
    { id: 'two-actions', audience: 'adult', do: 'En çok iki buton.', dont: 'Yan yana üç dört seçenek.', why: 'Pencere işi durdurur. Çok seçenek kararı uzatır; seçenek çoksa liste kullan.' },
    { id: 'child-leaves', do: 'Çocuk çıkınca ekran kapanıyor, yolculuk yerinde duruyor.', dont: 'Çocuğa çıkarken "Are you sure?" diye soruluyor.', why: 'Çıkmak yanlış bir şey değildir. Soru, çocuğa suçluluk hissettirir ve onu ekranda tutmaya çalışır.' },
  ],
  behavior: [
    { topic: 'Dar pencere', text: '600 px altında alta yaslanır ve ekranın genişliğini alır.' },
    { topic: 'Dışarı dokunma', text: 'Pencereyi kapatır. Doldurulan bir form kaybolacaksa `closeOnOutsidePress={false}` ver.' },
    { topic: 'Uzun içerik', text: 'İçerik kayar, başlık ve butonlar yerinde kalır.' },
    { topic: 'Ekran klavyesi', text: 'Pencere klavyenin üstüne çıkar, yazılan alan görünür.' },
    { topic: 'Boş hâl', text: 'Başlık zorunludur, açıklama ve butonlar istenirse gelir. Verilmeyenin yeri kalmaz.' },
    { topic: 'Hata hâli', text: 'İş yarıda kalırsa pencere açık kalır. Nedeni içine konan `Alert` söyler, yazılanlar durur.' },
  ],
  motion: {
    story: 'Default',
    moments: [
      { when: 'Açılınca', what: 'Perde koyulaşır, pencere 16 px aşağıdan gelir.', tokens: ['motion.open', 'motion.fade'] },
      { when: 'Kapanınca', what: 'Daha hızlı gider. Ekrana dokunmak hareketi bitirir.', tokens: ['motion.close', 'motion.fade'] },
    ],
  },
  writing: {
    rules: ['Başlık, olacak işi ve adını söyler.', 'Buton, başlıktaki fiili yineler.', 'Açıklama en çok iki cümledir.'],
    examples: [
      { audience: 'adult', good: 'Delete Class 4B?', bad: 'Are you sure you want to continue?' },
      { audience: 'child', good: 'Your new stamp is here.', bad: 'Are you sure you want to leave?' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Enter', does: 'Pencereyi açan butondayken açar. Odak pencereye, silme penceresinde zararsız butona geçer.' },
      { keys: 'Tab', does: 'Yalnızca pencerenin içinde gezer.' },
      { keys: 'Escape', does: 'Pencereyi kapatır. Web’de odak onu açan butona döner.' },
    ],
    says: ['Delete Class 4B?, dialog, Its reports are deleted too.'],
    notes: ['Klavyeyle açılınca odak halkası pencerenin çevresinde görünür.', 'Native’de ekran okuyucu önce başlığa gelir.', 'Pencere açıkken sayfanın kalanı okunmaz ve kaymaz.', 'Android geri tuşu ve iOS’ta iki parmakla Z çizmek pencereyi kapatır.', 'Kapanınca telefonda okuyucunun odağını sistem döndürür. Bileşen de açan butonu gösterir; gerçek cihazda elle denenir.'],
  },
  related: ['Sheet', 'Popover', 'Toast', 'ParentGate'],
} satisfies ComponentDoc;
