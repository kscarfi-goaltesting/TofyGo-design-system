import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Çocuğun konuşmasını dinleyen büyük mikrofon butonu.',
  when: ['Çocuk bir kelimeyi ya da cümleyi sesli söyleyecekse.', 'Speaking görevinde cevap sesle veriliyorsa.'],
  whenNot: [
    { text: 'Çocuk yalnızca dinleyecekse', use: 'AudioButton' },
    { text: 'Cevap seçerek verilebiliyorsa', use: 'AnswerGroup' },
    { text: 'Dinlenen ses yalnızca gösterilecekse', use: 'Waveform' },
  ],
  anatomy: {
    story: 'Listening',
    args: { character: false },
    parts: [
      { name: 'Buton', selector: '.ds-speak-button__press', text: '96 ya da 120 px. Bir dokunuş başlatır, bir dokunuş bitirir.' },
      { name: 'Zemin', selector: '.ds-speak-button__ring', text: 'Dinlerken görünür, sesle birlikte büyür.' },
      { name: 'Cümle', selector: '.ds-speak-button__label', text: 'Şu an ne olduğunu söyler.' },
      { name: 'Yardımcı satır', selector: '.ds-speak-button__hint', text: 'Ne zaman dokunulacağını ya da kimin yardım edeceğini söyler. Ekranda WordCard yoksa kelimenin parçaları burada durur.' },
    ],
  },
  rules: [
    { id: 'no-score', do: 'Duyduğunu söylüyor: "I heard you."', dont: 'Yanında söyleyiş puanı yazıyor.', why: 'Puan gören çocuk bir daha konuşmak istemez. Konuşmanın kendisi yeterlidir.' },
    { id: 'other-way', do: 'İzin yokken "Listen instead" var.', dont: 'İzin yokken çocuk bu ekranda kalıyor.', why: 'İzni çoğu zaman çocuk değil bir büyük kapatır. Görev onsuz da sürmeli.' },
    { id: 'sentence-near', do: 'Söylenecek cümle butonun üstünde.', dont: 'Ekranda yalnızca mikrofon var.', why: 'Çocuk ne söyleyeceğini aklında tutmak zorunda kalmaz.' },
  ],
  behavior: [
    { topic: 'İzin', text: 'İlk dokunuşta istenir, daha önce değil.' },
    { topic: 'Sıra', text: 'Çalan kelime susar, “sıra sende” sesi biter, kayıt ancak ondan sonra başlar. Kayıt kapanınca “kayıt bitti” duyulur.' },
    { topic: 'Dinlerken', text: 'Basılı tutmak gerekmez. Yeniden dokununca söz biter. Çocuk düşünürken sessizlikte uzun beklenir.' },
    { topic: 'Tofy', text: 'Tofy çocuk konuşurken dinler: yüzü cevabı göstermez. Ayakları mikrofonun altıyla bir hizadadır, boyu yanında kalan yerdir. Hiçbir yazının üstüne gelmez, mikrofonu oynatmaz.' },
    { topic: 'Tofy yoksa', text: '96 px’ten küçük kalacaksa gelmez. Yetişkin ekranında, karakteri olmayan markada ve `character={false}` verilince de yoktur; geri kalan her şey aynıdır.' },
    { topic: 'Birinci kez duyulmazsa', text: 'Örnek kendiliğinden yeniden çalar. Mikrofon kendiliğinden açılmaz.' },
    { topic: 'İkinci kez duyulmazsa', text: 'Örnek yavaş çalar. Kelime WordCard içinde parçalarına ayrılır; ekranda kart yoksa `parts` verilir ve parçalar butonun altında durur.' },
    { topic: 'Üçüncü kez duyulmazsa', text: '“Listen instead” mikrofonun altında belirir. Mikrofon açık kalır, isteyen yeniden dener.' },
    { topic: 'Hata hâli', text: 'İzin yoksa cümle suçlamaz ve öbür yolu gösterir. Butona dokununca izin yeniden istenir.' },
    { topic: 'Söz bitince', text: 'İşi biten mikrofon için ekran kaymaz. Alttan gelen çubuk onu örterse mikrofon solarak çekilir.' },
    { topic: 'Gürültü', text: 'Ortam gürültülüyse “It’s loud here.” yazar. Yanlış sayılmaz, deneme artmaz.' },
    { topic: 'Bağlantı yoksa', text: 'Cümle internetin olmadığını söyler ve dinleyerek devam ettirir.' },
    { topic: 'Cihaz dinleyemiyorsa', text: 'Buton kapanır, "Listen instead" kalır.' },
    { topic: 'Kaydın saklanması', text: 'Bileşen bunu bilemez ve kendisi yazmaz. Uygulama doğru cümleyi `privacyNote` ile verir.' },
    { topic: 'Efektler', text: 'Dinlerken çalan kelime durur ve bütün efektler susar.' },
    { topic: 'Bağlanış', text: '`useSpeech` sonucu doğrudan verilir. Mikrofonu dinleyen parçayı uygulama yazar.' },
    { topic: 'Dar kap', text: 'Butonun boyu değişmez. Altındaki söz ve “Listen instead” alt alta iner.' },
    { topic: 'Uzun metin', text: 'Söylenecek söz butonda görünmez, sorunun içindedir. Butonun altındaki söz alt satıra iner.' },
    { topic: 'Boş hâl', text: 'Konuşma başlamadan “Tap and speak” yazar. Ses duyulmazsa “Let’s say it once more.” der.' },
  ],
  motion: {
    story: 'Interactive',
    moments: [
      { when: 'Dinleme başlayınca', what: 'Mikrofon sönerken yerine çubuklar gelir, arkasında zemin açılır. Butonun içi hiç boş kalmaz.', tokens: ['motion.check', 'motion.fade'] },
      { when: 'Konuşunca', what: 'Zemin ve çubuklar sesle büyüyüp küçülür.', tokens: ['motion.state'] },
      { when: 'Kayıt başlayınca', what: 'Tofy yerinde yükselerek belirir ve dinler. Azaltılmış harekette tek karesi belirir.', tokens: ['motion.open', 'motion.fade'] },
      { when: 'Söz bitince', what: 'Çubuklar noktalı çizgiye, zemin butonun arkasına iner.', tokens: ['motion.place'] },
      { when: 'Söz duyulunca', what: 'Tofy renkle aynı sürede söner. Çubuktaki Tofy ondan sonra gelir.', tokens: ['motion.state'] },
      { when: 'Kelime parçalanınca', what: 'Parçalar yerlerinde belirir. Altlarındaki hiçbir şey kaymaz.', tokens: ['motion.fade'] },
    ],
  },
  writing: {
    rules: ['Cümleler hazır gelir. Hiçbiri çocuğun yanlış yaptığını söylemez.', '`privacyNote` ebeveyne yazılır ve yalnızca doğruysa yazılır.'],
    examples: [
      { audience: 'child', good: 'Let’s say it once more.', bad: 'Wrong. Try again.' },
      { audience: 'child', good: 'I heard you.', bad: 'Score: 7 / 10' },
    ],
  },
  accessibility: {
    keyboard: [{ keys: 'Enter ya da Boşluk', does: 'Dinlemeyi başlatır, yeniden basınca bitirir.' }],
    says: ['Tap and say: I like cats, button', 'Your turn. I’m listening.', 'Tap when you finish, button', 'I heard you.'],
    notes: ['Odak hep aynı butonda kalır.', 'Azaltılmış harekette zemin ve çubuklar durur, cümle aynı kalır.', 'Hiçbir durum yalnızca renkle anlatılmaz: ikon ve cümle de değişir.', 'Tofy süstür: ekran okuyucu onu okumaz, dokunuşu almaz.', 'Butonun adında kelime İngilizce, gerisi arayüzün dilinde okunur. Native’de ad tek dil taşır.'],
  },
  related: ['AudioButton', 'WordCard', 'Waveform', 'AnswerGroup'],
} satisfies ComponentDoc;
