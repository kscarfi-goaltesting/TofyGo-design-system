import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Harf dizme oyunu: çocuk kelimeyi dinler ve tepsideki harflerden kurar.',
  when: ['Çocuk bildiği bir kelimenin yazılışını çalışırken.', 'Dinlenen kelime yazıya dökülecekse.'],
  whenNot: [
    { text: 'Kelime çizimiyle eşleştirilecekse', use: 'MatchPair' },
    { text: 'Bütün bir cümle yazılacaksa', use: 'Textarea' },
    { text: 'Yalnızca kelimenin anlamı sorulacaksa', use: 'AnswerGroup' },
  ],
  anatomy: {
    story: 'WithTime',
    parts: [
      { name: 'Süre', selector: '.ds-spell-row__time', text: 'İsteğe bağlı. İleri sayar.' },
      { name: 'Dinle butonu', selector: '.ds-audio-button', text: 'Adı kelimeyi söylemez.' },
      { name: 'Kelime', selector: '.ds-spell-row__word', text: 'Her harf için bir yer. Sıradaki yerin çerçevesi vardır.' },
      { name: 'Tepsi', selector: '.ds-spell-row__tray', text: 'Karışık harfler. Giden harfin yuvası kalır.' },
      { name: 'Cümle', selector: '.ds-spell-row__message', text: 'Sonucu söyler. Yeri baştan ayrılmıştır.' },
    ],
  },
  rules: [
    { id: 'few-extra', do: 'Tepside yalnızca gereken harfler ve bir fazla harf var.', dont: 'Tepside kelimenin iki katı harf var.', why: 'Çok harf arasında arama yapmak yazılışı değil sabrı ölçer.' },
    { id: 'known-word', do: 'Kısa ve bilinen bir kelime.', dont: 'Uzun bir kelime tek başına soruluyor.', why: 'Dar ekranda uzun kelime iki satıra bölünür. Çocuk kelimeyi bütün görünce daha kolay öğrenir.' },
    { id: 'let-listen', do: 'Kelime yeniden dinlenebiliyor.', dont: 'Ses yok, yalnızca karışık harfler var.', why: 'Sesi duymayan çocuk harfleri tahmin eder. Dinleyen çocuk sesle harfi eşleştirir.' },
  ],
  behavior: [
    { topic: 'Dokunma', text: 'Tepsideki harf ilk boş yere oturur. Yerdeki harfe dokununca tepsiye döner.' },
    { topic: 'Denetim', text: 'Son harf konunca kelime kendiliğinden denetlenir. Denetle butonu yoktur.' },
    { topic: 'Hata hâli', text: 'Kelime tutmazsa doğru harfler yerinde kalır. Öbürleri kısa süre sonra tepsiye döner; çocuk beklemeden de devam eder.' },
    { topic: 'Uzun kelime', text: 'Sığmazsa ortasından bölünür, taşlar küçülmez. Yazı büyütülünce taşlar da büyür ve satırlar yeniden bölünür.' },
    { topic: 'Sunucuda çizim', text: 'Sıra her açılışta karışır. Sayfayı sunucuda çiziyorsanız karışık sırayı veriyle birlikte gönderin.' },
    { topic: 'Boşluk ve tire', text: 'Baştan yerindedir, çocuk doldurmaz.' },
    { topic: 'Süre', text: '`showTime` ile ileri sayar. Kelime bitince durur, hiçbir şeyi kısıtlamaz.' },
    { topic: 'Dar kap', text: 'Yerler ve tepsi alt satıra iner. Taşlar küçülmez, dokunma alanı korunur.' },
    { topic: 'Boş hâl', text: 'Başlarken bütün yerler boş çizilir. Kaç harf olduğu baştan görünür.' },
  ],
  motion: {
    moments: [
      { when: 'Harfe dokununca', what: 'Taş kalkar, ötekilerin üstünden kayar ve yerine basıp oturur. Harfin sesi ve titreşimi varınca gelir.', tokens: ['motion.slide', 'delay.land', 'motion.land'] },
      { when: 'Kelime tamamlanınca', what: 'Son harf oturur, sonra harfler soldan sağa sırayla basar ve yeşile döner.', tokens: ['delay.letter', 'motion.place', 'motion.state'] },
      { when: 'Henüz değilse', what: 'Yerinde olmayan harfler tepsiye geri kayar. Titreme yoktur.', tokens: ['delay.memory', 'motion.slide', 'motion.land'] },
      { when: 'Azaltılmış harekette', what: 'Harf yol almaz, yeni yerinde belirir. Sesi de beklemez.', tokens: ['motion.fade'] },
    ],
  },
  writing: {
    rules: ['Kelime küçük harfle verilir.', 'Sonuç cümlesi en çok 8 kelimedir.', 'Kaçıncı deneme olduğu çocuğa yazılmaz.'],
    examples: [
      { audience: 'child', good: 'Not yet. The right letters stay.', bad: 'Wrong! Try again.' },
      { audience: 'child', good: 'Yes! That’s the word.', bad: 'Perfect! You are a genius!' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Harf tuşları', does: 'Odak oyunun içindeyken harfi ilk boş yere koyar.' },
      { keys: 'Geri silme', does: 'Son konan harfi tepsiye döndürür.' },
      { keys: 'Tab', does: 'Dinle butonu, konan harfler ve tepsi arasında gezer.' },
      { keys: 'Enter ya da Boşluk', does: 'Harfi koyar ya da geri alır. Odak yerinde kalır.' },
    ],
    says: ['Your word, group', 'Letter 1 of 5, empty', 'Take back b, Letter 1 of 5, button', 'b, Letter 1 of 5', 'Not yet. The right letters stay.'],
    notes: ['Sürükleme yoktur, her şey dokunarak yapılır.', 'Dinle butonu kelimeyi adında söylemez: cevap oradan öğrenilmez.', 'Süre okunur ama kendiliğinden duyurulmaz.'],
  },
  related: ['LetterTile', 'AudioButton', 'GameCard', 'MatchPair'],
} satisfies ComponentDoc;
