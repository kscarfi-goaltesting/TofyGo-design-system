import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Tofy’nin sahnesi: on altı hareketinden birini bir kez oynatır ya da onu on bir pozdan birinde tutar.',
  when: ['Karşılamada, boş ekranda, ipucunda ve gün sonunda.', 'Cevapta, kutlamada ve çocuk konuşurken: FeedbackBar, Celebration ve SpeakButton onu kendisi getirir.', 'Tam ekran anda bir pozla: elinde valiz ya da harita.'],
  whenNot: [
    { text: 'Bir şey bekleniyorsa', use: 'Spinner' },
    { text: 'Bağlantı koptuysa: haritalı Tofy onun içindedir', use: 'OfflineState' },
    { text: 'Bir hata ya da silme uyarısı varsa', use: 'Alert' },
    { text: 'Tofy bir cümle söyleyecekse, yanına', use: 'SpeechBubble' },
  ],
  anatomy: {
    story: 'Interactive',
    parts: [
      { name: 'Duran kare', selector: '.ds-character-stage__still', text: 'Hareket inene kadar onun ilk duruşu, azaltılmış harekette en anlamlı karesi.', frame: true },
      { name: 'Hareket', selector: '.ds-character-stage__motion', text: 'Lottie. Bir kez oynar, sonra Tofy sakince nefes alır.' },
    ],
  },
  rules: [
    { id: 'after-the-answer', do: 'Tofy cevaptan sonra, çubukta.', dont: 'Tofy şıkların yanında bekliyor.', why: 'Çocuk Tofy’nin bakışından cevabı okumaya çalışır ve soruyu unutur.' },
    { id: 'one-character', do: 'Ekranda tek Tofy.', dont: 'Yan yana iki Tofy.', why: 'Tofy tektir ve yol arkadaşıdır. Kopyası olunca bir süse döner.' },
    { id: 'big-enough', do: 'Tofy en az 96 px, tam boy.', dont: 'Tofy bir rozet gibi yazının içinde.', why: 'Küçük Tofy’nin yüzü okunmaz. Orada ikon daha çok şey anlatır.' },
  ],
  behavior: [
    { topic: 'Tek hareket', text: 'Aynı anda bir Tofy oynar. İkincisi varsa duran karede bekler.' },
    { topic: 'Beklerken', text: 'Çizim inerken ve `delay` süresince Tofy hareketin başladığı duruşta durur. `peek-in` ve `pass-by` kenardan gelir: gelene kadar sahne boştur.' },
    { topic: 'Çocuk konuşurken', text: 'Tofy çocuk konuşurken dinler: yüzü cevabı göstermez. `SpeakButton` onu mikrofonun yanına getirir, söz duyulunca götürür.' },
    { topic: 'Bitince', text: 'Tofy bir tur nefes alır. `stamp`, `jump`, `peek-in` ve `pass-by` son karesinde kalır: basılan iz silinmez, Tofy’nin boyu sıçramaz.' },
    { topic: 'Dokununca', text: 'Süren hareket hemen biter, `onEnd` çağrılır. `interactive` ise Tofy el sallar; ödülü ve sayacı yoktur.' },
    { topic: 'Okurken', text: '`paused` verilince durur. Ekrandan çıkınca ve sekme arkada kalınca da durur.' },
    { topic: 'Hata hâli', text: 'Hareket inemezse en anlamlı karesi kalır ve `onEnd` yine çağrılır; uygulama beklemez. Yavaş ağda önce 4 KB’lık duran kare çizilir.' },
    { topic: 'Poz', text: '`pose` verilince Tofy elinde eşyasıyla durur: pasaport, kitap, kalem ya da şehrin simidi. `motion` da varsa önce o oynar.' },
    { topic: 'Boylar', text: '`sm` 128, `md` 200, `lg` 320, `xl` 640 px. `xl` tam ekran içindir: karenin saydam payı yer tutmaz, kısa ekranda küçülür. Kutlama, veda ve beklemede cümle ile butondan kalan yere sığar. Zıplayan Tofy’nin başı da kutunun içindedir, ekranın kenarında kesilmez.' },
    { topic: 'Kalan yer', text: '`fill` çizim ile yazının üst üste durduğu ekranda verilir. Tofy yazıdan ve butondan kalan yeri doldurur, onları aşağı itmez. Verilen poz da kabın enine kadar büyür. Kabı esnek bir dikey dizidir.' },
    { topic: 'Kenara basınca', text: '`grounded` verilince Tofy altındaki kartın ya da çubuğun üst kenarında durur, arada boşluk kalmaz. `xl` ve `fill` hep böyledir. `interactive` de verildiyse dokunma alanı ayaklarından 8 px yukarıda biter: alttaki karta basan parmak ona değmez.' },
    { topic: 'Dar kap', text: 'Kabını aşmaz, oranını koruyarak küçülür.' },
    { topic: 'Uzun metin', text: 'Yoktur: Tofy’nin sözü ayrı bir `SpeechBubble` içindedir.' },
    { topic: 'Boş hâl', text: '`motion` verilmezse Tofy durduğu yerde nefes alır.' },
  ],
  motion: {
    story: 'Hello',
    moments: [
      { when: 'Ekran açılınca', what: 'Verilen hareketi bir kez oynar, sonra bir tur nefes alır ve durur.', tokens: ['delay.breath'] },
      { when: 'Poz verildiyse, hareket bitince', what: 'Tofy pozuna oturur ve orada kalır.', tokens: ['motion.place'] },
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
    says: ['Tofy smiles and waves, image', 'Tofy holds out a purple passport, image', 'Say hi to Tofy, button'],
    notes: ['Süs olan yerde `alt=""` verin, okuyucu atlasın.', 'Kendiliğinden başlayan hareket beş saniyeyi geçmez.', 'Saniyede üçten fazla parlama yoktur.'],
  },
  related: ['SpeechBubble', 'FeedbackBar', 'SpeakButton', 'Celebration', 'HintButton'],
} satisfies ComponentDoc;
