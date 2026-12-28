import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Bir kelimeyi ya da cümleyi çalan büyük buton.',
  when: ['Çocuk bir kelimeyi ya da kısa bir cümleyi duyacaksa.', 'Dinleme sorusunda soru sesle soruluyorsa.', 'Kelimeyi bir de yavaş duyması iyi olacaksa: `slow`.'],
  whenNot: [
    { text: 'Ses bir hikâye kadar uzunsa', use: 'AudioPlayer' },
    { text: 'Çocuk kendisi konuşacaksa', use: 'SpeakButton' },
    { text: 'Buton ses dışında bir iş yapıyorsa', use: 'IconButton' },
  ],
  anatomy: {
    story: 'Playing',
    parts: [
      { name: 'Yastık', selector: '.ds-audio-button__press', text: '56, 80 ya da 96 px. Yazısı yoktur, hoparlör her dilde aynı şeyi söyler.' },
      { name: 'İkon', selector: '.ds-audio-button__icon', text: 'Hoparlör. Yavaş dinlemede kaplumbağa.' },
      { name: 'İz', selector: '.ds-audio-button__halo', text: 'Ses sürdükçe butonun çevresinde durur.' },
    ],
  },
  rules: [
    { id: 'word-near', do: 'Buton kelimenin hemen altında.', dont: 'Kelime bir kartta, butonu ötekinde.', why: 'Çocuk hangi sesin hangi kelimeye ait olduğunu yerinden anlar.' },
    { id: 'slow-small', do: 'Yavaş dinleme küçük ve sakin.', dont: 'İki büyük mor buton yan yana.', why: 'İki eş buton arasında çocuk seçim yapmak zorunda kalır. Önce normal hız duyulur.' },
    { id: 'hide-answer', do: '`label` "Listen to the word" diyor.', dont: 'Dinleme sorusunda buton cevabı okuyor.', why: 'Ekran okuyucu butonun adını söyler. Ad cevabı taşırsa soru biter.' },
  ],
  behavior: [
    { topic: 'Çalarken yeniden dokununca', text: 'Ses baştan başlar. İki kez basan çocuk sessizlik değil kelimeyi duyar.' },
    { topic: 'Başka bir ses başlayınca', text: 'Bu ses durur. Aynı anda tek ses çalar.' },
    { topic: 'Efektler', text: 'Ses sürerken bütün efektler susar. Butonun kendi tıklama sesi de yoktur.' },
    { topic: 'Boş hâl', text: 'Ses henüz gelmemişken buton basılır kalır. Bir saniye sonra ikonun yerine pati gelir.' },
    { topic: 'Hata hâli', text: 'Ses gelmezse ikon değişir ve altında “No sound right now. Try again.” yazar. Yeniden dokununca yeniden dener.' },
    { topic: 'Paylaşılan ses', text: 'Aynı sesi ekrandaki başka bir buton da çalacaksa `source` olarak `useAudio` sonucu verilir.' },
    { topic: 'Sesi uygulama çalıyorsa', text: '`source` verilmez. `onPress`, `playing` ve `loading` kullanılır.' },
    { topic: 'Native', text: 'Sesi çalan parçayı uygulama `AppProvider` ile verir. Web\'de verilmezse tarayıcı çalar.' },
    { topic: 'Dar kap', text: 'Butonun boyu değişmez. Altındaki söz iki kısa satırdır: buton parmağın altında kalır, yanındaki soru sıkışmaz.' },
    { topic: 'Uzun metin', text: 'Kelime butonda görünmez, ekran okuyucu tamamını söyler. Altındaki söz alt satıra iner.' },
  ],
  motion: {
    story: 'Default',
    moments: [
      { when: 'Basınca', what: '2 px iner ve bir ton koyulaşır, bırakınca döner.', tokens: ['motion.press-in', 'motion.press-out', 'motion.trace'] },
      { when: 'Ses başlayınca', what: 'Hoparlörün dalgası bir kez yayılır, çevresinde iz açılır.', tokens: ['motion.icon', 'motion.place', 'motion.fade'] },
      { when: 'Ses bitince', what: 'İz silinir.', tokens: ['motion.fade'] },
    ],
  },
  writing: {
    rules: ['`text` çalınan yazının aynısıdır.', 'Cevabı ele veriyorsa `label` verilir ve cevabı söylemez.'],
    examples: [
      { audience: 'child', good: 'Listen to the word', bad: 'Click to play audio' },
      { audience: 'child', good: 'Listen: umbrella', bad: 'umbrella.mp3' },
    ],
  },
  accessibility: {
    keyboard: [{ keys: 'Enter ya da Boşluk', does: 'Çalar. Çalıyorsa baştan başlatır.' }],
    says: ['Listen: umbrella, button', 'Listen slowly: umbrella, button', 'The sound is coming…', 'No sound right now. Try again.'],
    notes: ['Butonun adı çalarken değişmez: okuyucu kelimenin üstüne konuşmaz.', 'Söylenen kelime ekranda yazıyla da bulunur.', 'Butonun adında kelime İngilizce, gerisi arayüzün dilinde okunur. Native’de ad tek dil taşır.'],
  },
  related: ['AudioPlayer', 'SpeakButton', 'Waveform', 'IconButton'],
} satisfies ComponentDoc;
