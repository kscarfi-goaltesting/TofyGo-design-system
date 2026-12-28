import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Yalnızca ikonu görünen buton; adı ekran okuyucuya söylenir.',
  when: ['Yer darsa ve ikonu herkes biliyorsa: kapat, geri, dinle.', 'Aynı iş her satırda tekrar ediyorsa: dinle, sil.', 'Açılıp kapanan küçük bir seçim için: kelimeyi işaretle.'],
  whenNot: [
    { text: 'İkonun anlamı tek başına belli değilse', use: 'Button' },
    { text: 'Ekranın ana işiyse', use: 'Button' },
    { text: 'Bir ses çalacaksa', use: 'AudioButton' },
    { text: 'Birden çok işi açacaksa', use: 'DropdownMenu' },
  ],
  anatomy: {
    story: 'Listen',
    parts: [
      { name: 'Zemin', selector: '.ds-icon-button', text: 'Kare ya da tam yuvarlak. Boyu, aynı boydaki butonla aynıdır.' },
      { name: 'İkon', selector: '.ds-icon', text: 'Tek ikon. Basınca kendi hareketini bir kez oynar.' },
    ],
  },
  rules: [
    { id: 'known-icons', do: 'Dinle ikonu: ses çıkaran her yerde aynı.', dont: 'Anlamı belirsiz ikon, yazısı yok.', why: 'Çocuk ikonu bilmiyorsa basmaz ya da deneyerek öğrenir. İkisi de yavaşlatır.' },
    { id: 'name-the-thing', do: 'Adı "Listen to apple".', dont: 'Adı "button" ya da "icon".', why: 'Ekran okuyucu yalnızca adı söyler. Listede üç "Listen" birbirinden ayrılmaz.' },
    { id: 'shape-shows-state', do: 'Seçilince ikon da değişiyor.', dont: 'Seçilince yalnızca renk değişiyor.', why: 'Rengi ayırt edemeyen biri seçili olanı göremez.' },
  ],
  behavior: [
    { topic: 'Dokunma alanı', text: 'Görünen boy 32 px bile olsa dokunma alanı 48 × 48 px’tir.' },
    { topic: 'İş sürerken', text: '`loading` ikonun yerine dört parmağı koyar. Buton küçülmez, ikinci dokunuş sayılmaz.' },
    { topic: 'Kapalıyken', text: 'Klavyeyle gelinir ama basılmaz. Nedeni yakınında yazar.' },
    { topic: 'Boy', text: 'Verilmezse kitle belirler: çocukta 56 px, yetişkinde 48 px. `xs` yalnızca yetişkin ekranındadır, çocuk ekranında geliştiriciyi uyarır.' },
    { topic: 'Silme', text: 'Kırmızı ikon butonu yoktur. Çöp kutusu neyin sileceğini söylemez: iş yazısıyla `Button` olur ya da menüde durur.' },
    { topic: 'Dar kap', text: 'Boyu değişmez, dar satırda ezilmez.' },
    { topic: 'Uzun metin', text: 'Yoktur: adı görünmez, ekran okuyucu söyler. Uzun ad gerekiyorsa yazılı `Button` kullanılır.' },
    { topic: 'Boş hâl', text: 'Yoktur: ikon ve ad her zaman verilir.' },
    { topic: 'Hata hâli', text: 'Buton hatayı göstermez, yeniden basılır hâle döner. Nedenini yanındaki yazı ya da `Toast` söyler.' },
  ],
  motion: {
    story: 'Listen',
    moments: [
      { when: 'Basınca', what: 'Buton 2 px iner, ikon kendi hareketini bir kez oynar.', tokens: ['motion.press-in', 'motion.icon'] },
      { when: 'Bırakınca', what: 'Yerine döner, zemin yavaşça açılır.', tokens: ['motion.press-out', 'motion.trace'] },
      { when: '`playing` sürerken', what: 'İkonun hareketi tekrar eder: ses çalarken dalga.', tokens: ['motion.icon'] },
    ],
  },
  writing: {
    rules: ['`label` fiille başlar ve neyle ilgili olduğunu söyler.', 'Seçim butonunda ad değişmez, durumu okuyucu söyler.'],
    examples: [
      { audience: 'child', good: 'Listen to apple', bad: 'Sound icon' },
      { audience: 'adult', good: 'Deniz için rapor aç', bad: 'Ok ikonu' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Butona gelir, odak halkası görünür.' },
      { keys: 'Enter, Boşluk', does: 'Basar.' },
    ],
    says: ['Listen to apple, button', 'Save this word, toggle button, pressed'],
    notes: ['`label` zorunludur, tip onu ister.', 'Fareyle gelen yetişkine adı göstermek için `Tooltip` ile sar.'],
  },
  related: ['Button', 'AudioButton', 'Tooltip', 'DropdownMenu'],
} satisfies ComponentDoc;
