import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Oyun seçme kartı: tek renkli büyük yüzey, damga biçiminde ikon ve oyunun adı.',
  when: ['Çocuk bugün oynayacağı oyunu seçerken.', 'Günün görevinde oyunlar sıralanırken.', 'Yakında açılacak oyun önceden gösterilecekse.'],
  whenNot: [
    { text: 'Tek bir ana iş varsa', use: 'Button' },
    { text: 'Uzun bir ders listesi gösterilecekse', use: 'ListItem' },
    { text: 'Kart bir kelimeyi gösterecekse', use: 'WordCard' },
  ],
  anatomy: {
    story: 'Done',
    parts: [
      { name: 'Yüzey', selector: '.ds-game-card', text: 'Dört renk sırayla döner. Renk yalnızca süstür.' },
      { name: 'İkon ya da çizim', selector: '.ds-game-card__art', text: 'Oyunun ikonu damga biçiminde bir yerde durur. Kelime çizimi verilirse yalnız çizim görünür.' },
      { name: 'Ad', selector: '.ds-game-card__title', text: 'Baloo ile yazılan oyun adı.' },
      { name: 'Açıklama', selector: '.ds-game-card__description', text: 'En çok sekiz kelime.' },
      { name: 'İşaret', selector: '.ds-face-badge__pill', text: 'Bugün oynandıysa sağ üst köşede "Done" yazar.' },
    ],
  },
  rules: [
    { id: 'when-not-locked', do: 'Sırası gelmemiş oyunda ne zaman açılacağı yazıyor.', dont: 'Kartta yalnızca kapalı olduğu yazıyor.', why: 'Çocuk "kapalı" sözünü bir ceza gibi okur. Gün yazınca beklemenin sonu görünür.' },
    { id: 'color-is-decor', do: 'Yan yana kartların rengi sırayla değişiyor.', dont: 'Biten oyunlar yeşil, kalanlar sarı.', why: 'Rengi durum sanan çocuk sarı kartta yanlış bir şey arar. Durumu işaret ve kelime söyler.' },
    { id: 'short', do: 'Açıklama ne yapılacağını kısaca söylüyor.', dont: 'Açıklama oyunun bütün kurallarını anlatıyor.', why: 'Kart seçmek içindir. Kural oyunun içinde, gerektiği anda gösterilir.' },
  ],
  behavior: [
    { topic: 'Boylar', text: '`md` ikon üstte, yazı altta durur; ızgara içindir. `lg` satırı kaplar, yazı solda, çizim sağdadır.' },
    { topic: 'İkonun yeri', text: 'Markanın damga biçimindedir, kartın renginin bir ton yanındadır. Kart basılınca bu tona gelir.' },
    { topic: 'Dokunulmayan kart', text: '`onPress` ve `href` verilmezse kart sakin zeminde durur, basılmaz ama okunur.' },
    { topic: 'Koyu tema', text: 'Açık oyunun kartı ışıklı kalır, sırası gelmemiş oyunun kartı geceye karışır. Hangi oyunun oynandığı ilk bakışta görünür.' },
    { topic: 'Biten oyun', text: 'İşaret alır ve yeniden oynanabilir. Kart darsa ya da yazı büyükse işaretin yalnızca ikonu kalır.' },
    { topic: 'Uzun ad', text: 'Ad alt satıra iner, kart uzar.' },
    { topic: 'Bağlantı', text: 'Web’de `href` verilince kart bağlantı olur. Çocuk ekranında uygulama dışına çıkan adres açılmaz.' },
    { topic: 'Dar kap', text: 'Kabını doldurur, yazısı alt satıra iner. Geniş kartta çizimin yanına sığmayan ad altına geçer.' },
    { topic: 'Boş hâl', text: 'Açıklama ve çizim istenirse gelir. Verilmezse yalnızca oyunun adı durur.' },
    { topic: 'Hata hâli', text: 'Yoktur: açılamayan oyunun nedenini oyunun kendi ekranı söyler.' },
  ],
  motion: {
    moments: [{ when: 'Basınca', what: 'Kart 2 px iner ve bir ton değişir. Üstündeki çizim bir an geride kalıp yerine oturur.', tokens: ['motion.press-in', 'motion.press-out', 'motion.place'] }],
  },
  writing: {
    rules: ['Ad oyunun özel adıdır, her kelimesi büyük harfle başlar.', 'Açıklama fiille başlar.', 'Zaman açıkça yazılır: "Opens on Friday."'],
    examples: [
      { audience: 'child', good: 'Opens on Friday.', bad: 'Locked' },
      { audience: 'child', good: 'Turn a card. Say the word.', bad: 'The best vocabulary game ever!' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Dokunulan karta gelir. Sırası gelmemiş kart atlanır.' },
      { keys: 'Enter ya da Boşluk', does: 'Oyunu açar. Bağlantıda yalnızca Enter.' },
    ],
    says: ['Flashcards Turn a card, button', 'Flashcards (Done), button', 'Spell Sprint Opens on Friday.'],
    notes: ['Kartın tamamı tek hedeftir.', 'Dört rengin üstünde de yazı okunur kalır; kontrast her modda ölçülür.'],
  },
  related: ['WordCard', 'Card', 'ListItem', 'MemoryTile'],
} satisfies ComponentDoc;
