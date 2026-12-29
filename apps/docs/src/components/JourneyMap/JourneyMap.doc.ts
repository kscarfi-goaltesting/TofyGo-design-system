import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Şehirler arası yol: gezilen şehirler, çocuğun bulunduğu yer ve sıradaki durak.',
  when: ['Uygulamanın ana ekranında.', 'Bir şehir bitip sıradakine geçilirken.'],
  whenNot: [
    { text: 'Toplanan damgalar gösterilecekse', use: 'PassportPage' },
    { text: 'Bir şehrin içindeki beceriler gösterilecekse', use: 'SkillProgress' },
    { text: 'Dersin adımları gösterilecekse', use: 'LessonProgress' },
  ],
  anatomy: {
    story: 'Default',
    parts: [
      { name: 'Gezilen şehir', selector: '[data-status="done"]', text: 'Damgası basılı. Damga silinmez.' },
      { name: 'Bulunulan şehir', selector: '[data-status="current"]', text: 'Tofy durağın alt kenarına basar, adını örtmez. Ekranda tek Tofy vardır.' },
      { name: 'Sıradaki şehir', selector: '[data-status="next"]', text: 'Kesik çizgiyle bekler. Adı yazar.' },
      { name: 'Yol', selector: '.ds-journey-map__print', text: 'Yürünen izler beyaz, sıradakiler soluktur.' },
    ],
  },
  rules: [
    { id: 'three', do: 'Gezilen, bulunulan ve sıradaki şehir bir arada.', dont: 'Yalnızca bulunulan şehir görünüyor.', why: 'Çocuk üç şeyi sorar: neredeydim, neredeyim, sırada ne var. Biri eksikse yol yol olmaz.' },
    { id: 'no-lock', do: 'Sıradaki şehir adıyla bekler.', dont: 'Altında "Locked" yazıyor.', why: 'Kilit çocuğa hayır der. Kesik çizgi oraya gideceğini söyler.' },
    { id: 'city-only', do: 'Durakta şehrin adı yazar.', dont: 'Ülkenin adı da yazıyor.', why: 'Ülke adı, sınır ve bayrak yolculuğu siyasi bir haritaya çevirir.' },
  ],
  behavior: [
    { topic: 'Dar kap', text: 'Dar kapta yol aşağı iner, duraklar bir sola bir sağa dizilir.' },
    { topic: 'Geniş kap', text: '600 px ve üstünde yol sıra sıra kıvrılır. Bir sırada en çok dört şehir durur, sıra bitince yol geri döner. Yana kaymaz.' },
    { topic: 'Büyük yazı', text: 'Harita adlarla birlikte uzar, son ad kesilmez. Uzun kelime bölünmez, sığana kadar küçülür. Yazı iki katıysa sıralı biçim 1200 px ister.' },
    { topic: 'Uzun yol', text: 'Harita aşağı uzar. `scrollToCurrent` verilirse ekran açılınca bulunulan şehir ortaya gelir. Şehir zaten görünüyorsa sayfa oynamaz.' },
    { topic: 'Eski şehre dönüş', text: '`reached` verilirse sonraki şehirler gezilmiş kalır. Tofy damganın yanında, yolun açıklığında durur.' },
    { topic: 'Dokunma', text: '`onPressStop` verilirse gezilen ve bulunulan şehir buton olur. İleridekiler olmaz.' },
    { topic: 'Boş hâl', text: '`city` verilmeyen durak düz bir damga yeri olarak görünür. Yol en az bir durak ister.' },
    { topic: 'Hata hâli', text: 'Yoktur: yarım kalan görev çocuğu geri götürmez. Yol gelemezse yerine `OfflineState` konur, bağlantı varsa `reason="not-loaded"` ile.' },
  ],
  motion: {
    story: 'Walking',
    moments: [
      { when: '`current` değişince', what: 'Tofy yeni şehre yürür. Her 170 ms\'de bir iz beyaza döner.', tokens: ['motion.trace'] },
      { when: 'Varınca', what: 'Tofy durağa geçer, sıradaki şehrin yeri bir kez belirir.', tokens: ['motion.place'] },
      { when: 'Geri dönerken', what: 'Tofy yürür, izler değişmez.', tokens: ['motion.trace'] },
      { when: 'Ekrana dokununca', what: 'Yürüyüş biter, Tofy varmış olur.', tokens: [] },
    ],
  },
  writing: {
    rules: ['Durağın adı yalnızca şehirdir.', '"Locked", "closed" ve "finish this first" yazılmaz.'],
    examples: [{ audience: 'child', good: 'Tokyo', bad: 'Tokyo (locked)' }],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Dokunulabilen bir sonraki durağa geçer. Sıra yolun sırasıdır.' },
      { keys: 'Enter ya da Boşluk', does: 'Durağı açar.' },
    ],
    says: ['Your journey, list, 4 items', 'Istanbul, visited', 'London, you are here', 'Tokyo, next stop', 'You are in Tokyo.'],
    notes: ['İzler ve Tofy okunmaz, sıra listeden anlaşılır.', 'Hareketi azaltan çocukta Tofy yürümez, yeni durakta belirir.'],
  },
  related: ['PassportPage', 'Stamp', 'CityWindow', 'SkillProgress'],
} satisfies ComponentDoc;
