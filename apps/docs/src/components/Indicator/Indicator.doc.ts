import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Bir parçanın köşesinde duran ve orada yeni bir şey olduğunu söyleyen küçük nokta.',
  when: ['Çocuğun henüz görmediği bir şey varsa: yeni damga, yeni şehir.', 'Yetişkin ekranında okunmamış mesaj sayısını göstermek için.', 'Bir listede yeni gelen satırı ayırmak için.'],
  whenNot: [
    { text: 'Durumun kelimeyle okunması gerekiyorsa', use: 'Badge' },
    { text: 'Hemen bakılması gereken bir haber varsa', use: 'Alert' },
    { text: 'Çocuğa ne kadar yol aldığını gösterecekse', use: 'ProgressBar' },
  ],
  anatomy: {
    parts: [
      { name: 'Parça', selector: '.ds-icon-button', text: 'Noktanın üstünde durduğu buton, ikon ya da Avatar.' },
      { name: 'Nokta', selector: '.ds-indicator__dot', text: 'Rengini `tone` verir, varsayılanı Passport. Parçayla arasında ince bir kâğıt boşluğu kalır.' },
    ],
  },
  rules: [
    { id: 'visible-edge', do: 'Nokta, zemini görünen butonun kenarında.', dont: 'Nokta, zemini olmayan butonun köşesinde havada.', why: 'Sessiz butonun kenarı görünmez. Nokta ikondan kopar ve ayrı bir şey sanılır.' },
    { id: 'by-the-name', do: 'Nokta, yeni olanın adının başında.', dont: 'Nokta, yazılı butonun uzak köşesinde.', why: 'Yazılı butonun köşesi yazısından uzaktır. Nokta neyin yeni olduğunu söylemez.' },
    { id: 'no-number', do: 'Çocuk ekranında yalnızca nokta var.', dont: 'Çocuk ekranında okunmamış sayısı var.', why: 'Sayı biriken bir iş gibi durur ve baskı kurar. Nokta yalnızca "burada yeni bir şey var" der.' },
    { id: 'icon-says-what', do: 'Neyin yeni olduğunu ikon söylüyor.', dont: 'Aynı iki ikonu yalnızca noktanın rengi ayırıyor.', why: 'Rengi ayırt edemeyen biri iki noktayı aynı görür. Farkı ikon ya da ad taşır, renk ona yalnızca eşlik eder.' },
    { id: 'few-dots', do: 'Yalnızca yeni şehirde nokta var.', dont: 'Her şehirde nokta var.', why: 'Her satırda duran nokta haber vermez, süse döner. Görülen şeyin noktası kalkmalı.' },
  ],
  behavior: [
    { topic: 'Renk', text: '`tone` dokuz renkten birini seçer: `primary`, `secondary`, `neutral`, `inverse`, `info`, `correct`, `not-yet`, `accent` ve `danger`. `danger` yalnızca yetişkin ekranındadır.' },
    { topic: 'Renk tek başına konuşmaz', text: 'Rengin anlamını `label` söyler. Rengi ayırt edemeyen biri noktayı yine görür, okuyucu sözü okur.' },
    { topic: 'Boş hâl', text: 'Yeni bir şey yokken `visible={false}` verilir. Nokta gider, yeri kalır, sayfa kaymaz.' },
    { topic: 'Yer', text: 'Noktanın merkezi parçanın köşe eğrisine oturur. Yuvarlakta da yumuşak köşede de havada kalmaz.' },
    { topic: 'Tek başına', text: 'Parça verilmezse yazının başında bir satır işareti gibi durur.' },
    { topic: 'Sayı', text: 'Yalnızca yetişkin ekranında yazılır. 9\'dan fazlası "9+" olur, 0 ise nokta çizilmez.' },
    { topic: 'Dokunma', text: 'Nokta dokunuşu kesmez, dokunuş altındaki butona gider.' },
    { topic: 'Dar kap', text: 'Nokta parçanın köşesine bağlıdır, kap daralınca onunla birlikte gelir.' },
    { topic: 'Uzun metin', text: 'Yoktur: noktanın yazısı görünmez. Sayı en fazla “9+” olur.' },
    { topic: 'Hata hâli', text: 'Yoktur: nokta yalnızca yeniyi haber verir. Hata `Alert` ile anlatılır.' },
  ],
  motion: {
    story: 'Counting',
    moments: [
      { when: 'Yeni bir şey olunca ve okununca', what: 'Köşesinde küçükten büyüyüp oturur. Okununca son sayısıyla küçülür ve solar.', tokens: ['motion.check', 'motion.fade'] },
      { when: 'Sayı değişince', what: 'Yalnızca sayı oturur, rozet yerinde kalır.', tokens: ['motion.check'] },
    ],
  },
  writing: {
    rules: ['`label` neyin yeni olduğunu söyler: "New stamp".', 'Noktanın kendisini anlatmaz: "Notification" ya da "Red dot" yazılmaz.', 'Çocuğu acele ettirmez.'],
    examples: [
      { audience: 'child', good: 'New stamp', bad: 'Notification' },
      { audience: 'adult', good: 'New messages', bad: 'Unread count' },
    ],
  },
  accessibility: {
    keyboard: [],
    says: ['New stamp', 'New messages: 12'],
    notes: [
      'Nokta odak almaz. Klavyeyle gelen kişi yalnızca butonun adını duyar.',
      'Bu yüzden haber önemliyse butonun adına da yazılır: `label="Passport, new stamp"`.',
      'Sayı "9+" yazılsa da ekran okuyucu tam sayıyı söyler.',
    ],
  },
  related: ['Badge', 'IconButton', 'Avatar', 'NavigationBar'],
} satisfies ComponentDoc;
