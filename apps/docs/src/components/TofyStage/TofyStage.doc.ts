import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Tofy’nin sahnesi: on altı hareketinden birini doğru yerde ve bir kez oynatır.',
  when: ['Karşılamada, boş ekranda, ipucunda ve gün sonunda.', 'Cevaptan sonra, FeedbackBar içinde kendiliğinden.', 'Görev ve şehir kutlamasında, Celebration içinde kendiliğinden.'],
  whenNot: [
    { text: 'Bir şey bekleniyorsa', use: 'Spinner' },
    { text: 'Bağlantı koptuysa ya da bir hata varsa', use: 'OfflineState' },
    { text: 'Tofy bir cümle söyleyecekse, yanına', use: 'SpeechBubble' },
  ],
  anatomy: {
    story: 'Interactive',
    parts: [
      { name: 'Duran kare', selector: '.tg-tofy-stage__still', text: 'Hareket inene kadar ve azaltılmış harekette görünür.' },
      { name: 'Hareket', selector: '.tg-tofy-stage__motion', text: 'Lottie. Bir kez oynar, sonra Tofy sakince nefes alır.' },
    ],
  },
  rules: [
    { id: 'after-the-answer', do: 'Tofy cevaptan sonra, çubukta.', dont: 'Tofy şıkların yanında bekliyor.', why: 'Çocuk Tofy’nin bakışından cevabı okumaya çalışır ve soruyu unutur.' },
    { id: 'one-tofy', do: 'Ekranda tek Tofy.', dont: 'Yan yana iki Tofy.', why: 'Tofy tektir ve yol arkadaşıdır. Kopyası olunca bir süse döner.' },
    { id: 'big-enough', do: 'Tofy en az 96 px, tam boy.', dont: 'Tofy bir rozet gibi yazının içinde.', why: 'Küçük Tofy’nin yüzü okunmaz. Orada ikon daha çok şey anlatır.' },
  ],
  behavior: [
    { topic: 'Tek hareket', text: 'Aynı anda bir Tofy oynar. İkincisi varsa duran karede bekler.' },
    { topic: 'Dokununca', text: 'Süren hareket son karesine gider. `interactive` ise Tofy el sallar; ödülü ve sayacı yoktur.' },
    { topic: 'Okurken', text: '`paused` verilince durur. Ekrandan çıkınca ve sekme arkada kalınca da durur.' },
    { topic: 'Yavaş ağ', text: 'Önce 4 KB’lık duran kare çizilir, hareket gelince onun yerini alır. Tofy hiç kaybolmaz.' },
    { topic: 'Boylar', text: '96, 160 ve 280 px. Dar kapta kabını aşmaz.' },
  ],
  motion: {
    story: 'Hello',
    moments: [
      { when: 'Ekran açılınca', what: 'Verilen hareketi bir kez oynar, sonra bir tur nefes alır ve durur.', tokens: ['delay.breath'] },
      { when: '`playKey` değişince', what: 'Aynı hareket yeniden oynar.', tokens: ['delay.breath'] },
      { when: 'Azaltılmış harekette', what: 'En anlamlı kare belirir. `onEnd` yine çağrılır, uygulama beklemez.', tokens: ['motion.reduced'] },
    ],
  },
  writing: {
    rules: ['Tofy kısa konuşur ve suçlamaz.', 'Alt metin duruşu tek cümleyle anlatır.', 'Tofy çocuğu geri çağırmaz, üzülmez, kıskandırmaz.'],
    examples: [
      { audience: 'child', good: 'Hi! I’m Tofy.', bad: 'Tofy is sad because you left.' },
      { audience: 'adult', good: 'Tofy gülümseyerek el sallıyor.', bad: 'maskot.json' },
    ],
  },
  accessibility: {
    keyboard: [{ keys: 'Enter, Boşluk', does: '`interactive` ise Tofy’ye selam verdirir.' }],
    says: ['Tofy smiles and waves, image', 'Say hi to Tofy, button'],
    notes: ['Süs olan yerde `alt=""` ver, okuyucu atlasın.', 'Kendiliğinden başlayan hareket beş saniyeyi geçmez.', 'Saniyede üçten fazla parlama yoktur.'],
  },
  related: ['SpeechBubble', 'FeedbackBar', 'Celebration', 'HintButton'],
} satisfies ComponentDoc;
