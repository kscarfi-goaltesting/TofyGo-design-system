import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Hikâye gibi uzun bir sesi çalar ve yazılı hâlini gösterir.',
  when: ['Çocuk bir hikâye ya da uzun bir metin dinleyecekse.', 'Ses on saniyeden uzunsa ve geri alınması gerekecekse.', 'Ebeveyn bir ders kaydını dinleyecekse.'],
  whenNot: [
    { text: 'Tek bir kelime ya da cümle çalınacaksa', use: 'AudioButton' },
    { text: 'Görüntü de varsa', use: 'VideoPlayer' },
    { text: 'Yalnızca ne kadar kaldığı gösterilecekse', use: 'ProgressBar' },
  ],
  anatomy: {
    story: 'Default',
    parts: [
      { name: 'Başlık', selector: '.ds-heading', text: 'Neyin dinlendiği.' },
      { name: 'Çubuk', selector: '.ds-scrubber__lane', text: 'Sürüklenir ya da dokunulur. Ses parmak kalkınca oraya gider.' },
      { name: 'Oynat', selector: '.ds-play-button', text: '64 ya da 80 px. Çalarken durdurur, bitince baştan başlatır.' },
      { name: 'On saniye', selector: '.ds-jump-button', text: 'Sürüklemenin buton karşılığı.' },
      { name: 'Hız ve metin', selector: '.ds-audio-player__extras', text: 'Hız sırayla değişir. Metin aynı yerde açılır.' },
    ],
  },
  rules: [
    { id: 'long-only', do: 'Tek kelimede yalnızca dinle butonu.', dont: 'Tek kelime için koca bir çalıcı.', why: 'Bir saniyelik sesin geri alınacak yeri yoktur. Çocuk dört butonun arasında kelimeyi arar.' },
    { id: 'full-text', do: 'Metin sesin tamamı.', dont: 'Metin yalnızca bir özet.', why: 'Duymayan çocuk hikâyeyi buradan okur. Özet ona hikâyenin yarısını verir.' },
    { id: 'plain-title', do: 'Başlık hikâyenin adı.', dont: 'Başlık dosyanın adı.', why: 'Çocuk dosya adından ne dinleyeceğini anlamaz.' },
    { id: 'record-keeps', do: 'Krem kâğıt çocuğun kendi kaydında.', dont: 'Ekrandaki her çalıcı krem kâğıtta.', why: 'Krem kâğıt sistemde "bu sende kalır" der: pasaport, defter, kayıt. Her yerde görünürse bunu söyleyemez.' },
  ],
  behavior: [
    { topic: 'Zemin', text: '`tone="plain"` varsayılandır: beyaz kart, koyu temada koyu kart. `tone="record"` krem kayıt kâğıdıdır ve koyu temada da aydınlık kalır.' },
    { topic: 'Başlangıç', text: 'Kendiliğinden başlamaz. Ses ilk dokunuşta istenir, önceden indirilmez.' },
    { topic: 'Boş hâl', text: 'Ses henüz inmemişken çubuk ve ileri butonu kapalıdır. Ses gelince açılır.' },
    { topic: 'Başka bir ses başlayınca', text: 'Hikâye durur, yeri kaybolmaz.' },
    { topic: 'Hata hâli', text: 'Ses gelmezse ne olduğu yazar. Oynat butonu kaldığı yerden yeniden dener, metin yine okunur.' },
    { topic: 'Dar kap', text: 'Alt butonlar alt satıra iner. Geniş yerde `md` en çok 480, `lg` en çok 640 px olur.' },
    { topic: 'Native', text: 'Sesi çalan parçayı uygulama `AppProvider` ile verir. Sürükleme için uygulamanın kökünde Gesture Handler bulunur.' },
    { topic: 'Uzun metin', text: 'Başlık alt satıra iner. Hikâyenin yazısı butonla açılır ve oynatıcının altında uzar.' },
  ],
  motion: {
    story: 'Default',
    moments: [
      { when: 'Oynat ve durdur', what: 'Yeni ikon küçükten gelip yerine oturur.', tokens: ['motion.check', 'motion.fade'] },
      { when: 'Çubuğu tutunca', what: 'Topuz biraz büyür, bırakınca döner.', tokens: ['motion.press-out'] },
      { when: 'Metin açılınca', what: 'Metin alttan gelir, ok döner. Kapanınca yalnızca silinir.', tokens: ['motion.open', 'motion.fade', 'motion.toggle'] },
    ],
  },
  writing: {
    rules: ['Başlık hikâyenin adıdır, en çok iki satır.', '`transcript` söylenen her şeydir. Konuşan değişince yeni satıra geçilir.'],
    examples: [
      { audience: 'child', good: 'The little seal', bad: 'audio_final_2.mp3' },
      { audience: 'adult', good: 'Lesson recording, Class 4B', bad: 'Click play to start' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Çubuk, geri, oynat, ileri, hız ve metin sırasıyla gezer.' },
      { keys: 'Ok tuşları', does: 'Çubuktayken 5 saniye geri ya da ileri gider.' },
      { keys: 'Home ve End', does: 'Başa ya da sona gider.' },
      { keys: 'Enter ya da Boşluk', does: 'Üstünde durulan butona basar.' },
    ],
    says: ['The little seal, group', 'Position, slider, 0:12 of 1:45', 'Play, button', 'Back 10 seconds, button', 'Speed, 1×, button', 'Show the words, button, collapsed'],
    notes: ['Web’de başlığın sırası `level` ile sayfaya uyar, varsayılanı 3’tür. Boyu değişmez.', 'Yer her saniye duyurulmaz, okuyucu sesin üstüne konuşmaz.', 'Native\'de çubuk parmakla yukarı ya da aşağı kaydırılınca 5 saniye atlar.'],
  },
  related: ['AudioButton', 'VideoPlayer', 'ProgressBar', 'Waveform'],
} satisfies ComponentDoc;
