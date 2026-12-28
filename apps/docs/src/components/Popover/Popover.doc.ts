import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Bir butonun yanında açılan, ekranı kapatmayan küçük bilgi paneli.',
  when: ['Bir kelimenin anlamı ya da kısa bir açıklama gerekiyorsa.', 'Yetişkin ekranında bir satırın birkaç ayarı değişecekse.'],
  whenNot: [
    { text: 'Bir karar verilmesi gerekiyorsa', use: 'Dialog' },
    { text: 'Yalnızca iş listesiyse', use: 'DropdownMenu' },
    { text: 'Bir butonun adını söyleyecekse', use: 'Tooltip' },
    { text: 'Bilgi her çocuğa gerekliyse', use: 'Alert' },
  ],
  anatomy: {
    story: 'Overview',
    parts: [
      { name: 'Başlık', selector: '.ds-overlay__title', text: 'Panelin adı. Ekran okuyucu paneli bununla duyurur.' },
      { name: 'Kapatma butonu', selector: '.ds-overlay__close', text: 'Her zaman vardır. Dışarı dokunmak ve Escape de kapatır.' },
      { name: 'İçerik', selector: '.ds-overlay__body', text: 'Bir iki cümle, bir görsel ya da kısa bir form.' },
    ],
  },
  rules: [
    { id: 'little', do: 'Panelde tek bir bilgi var.', dont: 'Panelin içinde uzun bir metin var.', why: 'Küçük panelde uzun metin kaydırılır ve çocuk nerede kaldığını yitirir. Uzun içerik kendi ekranını ister.' },
    { id: 'title', do: 'Başlık, dokunulan kelimeyi yineliyor.', dont: 'Başlık "Info" diyor.', why: 'Panel açılınca göz yer değiştirir. Aynı kelimeyi görmek nereye bakıldığını hatırlatır.' },
    { id: 'no-second', do: 'Panelde ikinci bir panel açılmıyor.', dont: 'Panelin içindeki buton bir panel daha açıyor.', why: 'Üst üste iki panelde Escape hangisini kapatacak belli olmaz. Geri dönmek de zorlaşır.' },
  ],
  behavior: [
    { topic: 'Dar pencere', text: '600 px ve altında alttan açılan panele dönüşür, içerik aynı kalır.' },
    { topic: 'Yer yoksa', text: 'İstenen yöne sığmazsa karşı yana geçer, pencerenin dışına taşmaz.' },
    { topic: 'Uzun içerik', text: 'Panelin içi kayar. Başlık ve kapatma butonu yerinde durur.' },
    { topic: 'Kapanınca', text: 'Panel son göründüğü hâliyle gider. Odak, paneli açan butona döner.' },
    { topic: 'Boş hâl', text: 'Yoktur: söyleyecek bir şey yoksa buton da konmaz.' },
    { topic: 'Hata hâli', text: 'Kendi hata hâli yoktur. İçerik gelemezse panelin içine bir cümle yazılır.' },
  ],
  motion: {
    story: 'Default',
    moments: [
      { when: 'Açılınca', what: 'Bağlı olduğu butondan büyür ve belirir.', tokens: ['motion.open', 'motion.fade'] },
      { when: 'Kapanınca', what: 'Butona doğru daha hızlı küçülür. Açılırken kapatılırsa bulunduğu yerden döner.', tokens: ['motion.close', 'motion.fade'] },
      { when: 'Dar pencerede', what: 'Alttan yükselir, başlığından tutulup aşağı çekilince kapanır.', tokens: ['motion.sheet'] },
    ],
  },
  writing: {
    rules: ['Başlık bir ya da iki kelimedir.', 'İçerik çocukta en çok bir cümle, yetişkinde en çok üç cümledir.'],
    examples: [
      { audience: 'child', good: 'You put your clothes in it.', bad: 'A suitcase is a rectangular container used for transporting clothes.' },
      { audience: 'adult', good: 'Reports go out every Monday.', bad: 'Info' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Enter ya da Boşluk', does: 'Butondayken paneli açar, odak panele geçer.' },
      { keys: 'Tab', does: 'Panelin içinde gezer, dışarı çıkmaz.' },
      { keys: 'Escape', does: 'Kapatır, odak butona döner.' },
    ],
    says: ['About this word, button, collapsed', 'Suitcase, dialog'],
    notes: ['Klavyeyle açılınca odak halkası panelin çevresinde görünür.', 'Panel açıkken sayfanın kalanı okunmaz.', 'Android geri tuşu ve iOS’ta iki parmakla Z çizmek paneli kapatır.', 'Üstüne gelince açılmaz: dokunmatik ekranda ve klavyede de aynı çalışsın diye dokunuş ister.'],
  },
  related: ['Tooltip', 'Dialog', 'Sheet', 'DropdownMenu'],
} satisfies ComponentDoc;
