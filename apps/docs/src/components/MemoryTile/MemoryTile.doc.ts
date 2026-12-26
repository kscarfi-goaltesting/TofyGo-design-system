import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Hafıza oyununun taşı: kapalı durur, dokununca döner, eşini bulunca yeşil kalır.',
  when: ['Çocuk kelime ile çizimi hafızadan eşleştirecekse.', 'İki aynı kart aranacaksa.'],
  whenNot: [
    { text: 'Bütün parçalar baştan görünüyorsa', use: 'MatchPair' },
    { text: 'Tek kart dönüp anlamını gösterecekse', use: 'FlashCard' },
    { text: 'Kelime yalnızca tanıtılıyorsa', use: 'WordCard' },
  ],
  anatomy: {
    story: 'Matched',
    parts: [
      { name: 'Taş', selector: '.ds-memory-tile__card', text: 'Kapalı yüzünde dev pati izi vardır. Bütün kapalı taşlar aynıdır.' },
      { name: 'Çizim', selector: '.ds-memory-tile__face .ds-word-face__art', text: 'Yalnızca taş açıkken görünür. Eşi çizim yerine kelime taşır.' },
      { name: 'Kelime', selector: '.ds-memory-tile__face .ds-word-face__text', text: 'Çift bulununca çizimin altında belirir.' },
      { name: 'İşaret', selector: '.ds-face-badge__pill', text: 'Bulunan çiftin sağ üst köşesindeki onay.' },
    ],
  },
  rules: [
    { id: 'word-and-art', do: 'Bir taşta çizim, eşinde kelime var.', dont: 'İki taşta da aynı çizim var.', why: 'Çizimle çizim eşleşince çocuk kelimeyi hiç okumaz. Oyun İngilizce değil, resim hatırlatır.' },
    { id: 'stay-open', do: 'Bulunan çift yeşil olarak yerinde kalıyor.', dont: 'Bulunan çift yeniden kapalı gibi duruyor.', why: 'Çocuk neyi bulduğunu görmek ister. Kaybolan çift kazanılan şeyi geri almak gibidir.' },
    { id: 'few', do: 'Dört taş var, hepsi parmakla rahat basılıyor.', dont: 'Dar yere küçük küçük taşlar sıkışmış.', why: 'Taş küçülünce çizim okunmaz ve parmak yanındakine değer. Az çift, çok tur daha iyi öğretir.' },
  ],
  behavior: [
    { topic: 'Oyunun kuralı', text: 'Taş kendi başına karar vermez. Hangi taşın açık olduğunu `useMemoryGame` söyler.' },
    { topic: 'Eşleşmezse', text: 'İki taş kısa süre açık kalır, sonra sessizce kapanır. Ses, kırmızı ve ceza yoktur.' },
    { topic: 'Üçüncü dokunuş', text: 'İki taş açıkken başka taşa dokununca beklenmez: ikisi kapanır, yenisi açılır.' },
    { topic: 'Oyunun sonu', text: '`useMemoryGame` bitişi son taş dönünce haber verir. Sonuç taşın önüne geçmez.' },
    { topic: 'Dar kap', text: 'Taş sütununu doldurur. `md` 128, `lg` 192 px yüksektir.' },
    { topic: 'Uzun kelime', text: 'Kelime alt satıra iner.' },
    { topic: 'Sunucuda çizim', text: 'Karışık sıra veriyle gelir: `dealMemoryCards` sunucuda ya da oyun başlarken bir kez çağrılır. Çizerken karıştırılmaz.' },
    { topic: 'Boş hâl', text: 'Çizim verilmezse taşın üstünde yalnızca kelime durur.' },
    { topic: 'Hata hâli', text: 'Eşleşmeyen iki taş sessizce kapanır. Kırmızı, ses ve hamle sayısı yoktur.' },
  ],
  motion: {
    story: 'Game',
    moments: [
      { when: 'Açılınca ve kapanınca', what: 'Taş kendi çevresinde döner. Azaltılmış harekette dönmez, yüzü değişir.', tokens: ['motion.flip-small', 'motion.fade'] },
      { when: 'Eş bulununca', what: 'Önce biri, hemen ardından öbürü basar: iki pati gibi. İkisi yeşile döner.', tokens: ['motion.place', 'delay.pair', 'motion.check'] },
    ],
  },
  writing: {
    rules: ['Taşta tek kelime yazar.', 'Yer sırayla söylenir: "Card 3 of 8".', 'Açılan çift sayısı ekranda puan olarak gösterilmez.'],
    examples: [
      { audience: 'child', good: 'You found all the pairs.', bad: 'Finished in 9 tries' },
      { audience: 'child', good: 'Not a pair yet.', bad: 'Wrong pair!' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Sıradaki taşa geçer.' },
      { keys: 'Enter ya da Boşluk', does: 'Taşı açar. Odak taşın üstünde kalır.' },
    ],
    says: ['Card 3 of 8, closed, button', 'key, Card 3 of 8, button', 'key, pair found, button'],
    notes: ['Kapalı taşın kelimesi hiçbir yerde söylenmez.', 'Kelime İngilizce, taşın yeri arayüzün dilinde okunur. Native’de ad tek dil taşır.', 'Açılan taşın kelimesi ve bulunan çift ayrıca duyurulur.', 'Bulunan çift renkten başka işaretle de belli olur.'],
  },
  related: ['MatchPair', 'FlashCard', 'WordCard', 'GameCard'],
} satisfies ComponentDoc;
