import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Cevaptan sonra alttan gelen çubuk: sonucu söyler ve sıradaki işi gösterir.',
  when: ['Çocuk bir soruyu cevaplayınca, her seferinde.', 'İpucu ya da cevap gösterilecekse.'],
  whenNot: [
    { text: 'Görev ya da şehir bittiyse', use: 'Celebration' },
    { text: 'Kısa bir haber verilecekse', use: 'Toast' },
    { text: 'Bağlantı koptuysa', use: 'OfflineState' },
  ],
  anatomy: {
    story: 'NotYet',
    args: { message: 'Listen to the first sound.' },
    parts: [
      { name: 'Tofy', selector: '.ds-feedback-bar__character', text: 'Cevaptan önce görünmez. Çubuğun arkasından çıkar, böylece büyür ama çubuğu büyütmez ve sözden yer almaz.' },
      { name: 'Sonuç', selector: '.ds-feedback-bar__title', text: 'Bir ikon ve bir cümle. Zemin beyaz kalır, renk ikondadır.' },
      { name: 'Açıklama', selector: '.ds-feedback-bar__message', text: 'İsteğe bağlı. Kısa ipucu burada yazar.' },
      { name: 'Ana buton', selector: '.ds-feedback-bar__action', text: 'İlk andan çalışır. Odak kendiliğinden buraya gelir.' },
    ],
  },
  rules: [
    { id: 'say-next-step', do: '"Not yet. Listen once more." ve Listen.', dont: '"Wrong!" ve yalnızca Next.', why: 'Suçlayan söz çocuğu durdurur. Sıradaki iş yazınca yeniden dener.' },
    { id: 'quiet-hint', do: 'İpucu kısa ve cevabı söylemiyor.', dont: 'İpucu cevabın kendisi.', why: 'İpucu bir kapı açar, içeriyi göstermez. Çocuk kendisi bulunca öğrenir.' },
    { id: 'one-praise', do: 'Sade bir "Yes!".', dont: 'Her doğruda büyük övgü.', why: 'Büyük söz yirmi soruda değerini yitirir. Kutlama görev sonuna saklanır.' },
  ],
  behavior: [
    { topic: 'Sıra', text: 'Önce şıkkın rengi, sonra işareti, sonra bu çubuk, en son Tofy. Hiçbiri çocuğu bekletmez.' },
    { topic: 'Dokununca', text: 'Ekrana dokunmak süren hareketi son hâline getirir. Sonraki soruya yalnızca buton geçirir.' },
    { topic: 'Tofy’nin boyu', text: 'Gövdesi çubuğun arkasındadır, başı ve omuzları üstünde görünür. Ekran yükseldikçe büyür. 640 px’lik kısa telefonda yalnız gözleri görünür: üstündeki şıkkın kelimesini örtmez. 600 pikselden geniş kapta satırın yanındaki boş yere geçer.' },
    { topic: 'Dar kap', text: 'Buton sözün altına iner ve satırı doldurur. Söz satırın tamamını alır. Geniş kapta buton sağda durur.' },
    { topic: 'Yatay telefon', text: 'Ekran 600 pikselden alçaksa çubuk tek satıra iner ve incelir. Basılan şık çubuğun üstünde görünür kalır.' },
    { topic: 'Örtmemek', text: 'Basılan şık görünüyorsa ekran kımıldamaz. Çubuğun ya da Tofy’nin arkasında kalıyorsa üstüne çıkar. Web’de çubuk kayan kaba kendi boyu kadar pay bırakır. Native’de içerik kısalır, `SafeAreaScreen` basılan şıkkı görünür tutar. İşi biten mikrofon için ekran kaymaz, örtülen mikrofon solar.' },
    { topic: 'Büyük yazı', text: 'Söz satırın tamamını kullanır, kelime kelime inmez. Web’de çubuk ekranın yarısını geçerse yapışmaz, sayfanın sonunda durur ve ekran ona kayar.' },
    { topic: 'İpucu', text: 'İki yol var. İpucu tek cümleyse `message` ile çubukta yazar, buton "Try again" olur. `message` verilmezse buton "Show a hint" der ve ekran HintButton’ı açar.' },
    { topic: 'Sesi olmayan soru', text: '`hasAudio={false}` verilir. Çubuk "Not yet. Look once more." yazar, buton "Try again" olur.' },
    { topic: 'Aynı sonuç', text: 'Art arda iki "henüz değil" gelirse `playKey` değiştirilir. Çubuk ve ses baştan başlar.' },
    { topic: 'Kapanınca', text: 'Aşağı iner. Odak, geldiği şıkka döner.' },
    { topic: 'Uzun metin', text: 'Söz alt satıra iner ve çubuk uzar. İçerik onun kadar yukarı çıkar.' },
    { topic: 'Boş hâl', text: '`kind={null}` iken çubuk çizilmez ve yer kaplamaz. Şıklar ekranın ortasında duruyorsa ya da kalan yeri dolduruyorsa `keepSpace` verilir: çubuğun boyu baştan ayrılır, gelince hiçbir şey kıpırdamaz.' },
    { topic: 'Hata hâli', text: 'Yanlış cevabın dili budur: “Not yet. Listen once more.” ve bir iş. Suçlayan söz yoktur.' },
  ],
  motion: {
    story: 'Correct',
    moments: [
      { when: 'Gelirken', what: 'Çubuk alttan kayar.', tokens: ['delay.answer', 'motion.slide', 'motion.fade'] },
      { when: 'Çubuk durunca', what: 'Tofy arkasından yükselir, başını sallar ya da patisini uzatır. Bir kez.', tokens: ['motion.open', 'budget.correct', 'budget.not-yet'] },
      { when: 'Kapanırken', what: 'Belirdiğinden hızlı çekilir.', tokens: ['motion.close'] },
      { when: 'Azaltılmış harekette', what: 'Çubuk kaymadan belirir, Tofy tek karede durur. Ses onlarla birlikte başlar.', tokens: ['motion.reduced'] },
    ],
  },
  writing: {
    rules: ['Hazır cümleler yeter. Değiştirirseniz en çok sekiz kelime.', '"Wrong", "fail" ve "lost" yazılmaz.', 'Ünlem yalnızca doğruda ve bir tanedir.'],
    examples: [
      { audience: 'child', good: 'Not yet. Listen once more.', bad: 'Wrong answer! Try harder.' },
      { audience: 'child', good: 'Yes! That’s the one.', bad: 'Perfect! You are a genius!!!' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Enter, Boşluk', does: 'Odak butonda olduğu için sıradaki işi başlatır.' },
      { keys: 'Shift + Tab', does: 'Şıklara geri döner.' },
    ],
    says: ['Not yet. Listen once more.', 'Listen, button'],
    notes: ['Sonuç bir kez duyurulur. Duyuru söylendikten sonra silinir, gezinirken aynı cümle ikinci kez okunmaz.', 'Şıkta basılı tutulan Enter çubuğun butonuna basmaz.', 'Tofy süstür, okuyucu atlar. Söylediği her şey yazıda da vardır.', 'Sesin karşılığı ekranda hep görünür.'],
  },
  related: ['AnswerGroup', 'HintButton', 'Celebration', 'CharacterStage'],
} satisfies ComponentDoc;
