import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Kısa bir anlatım videosunu altyazısıyla oynatır.',
  when: ['Bir şeyin nasıl olduğu hareketle daha iyi anlaşılıyorsa.', 'Ebeveyne ya da öğretmene kısa bir tanıtım gösterilecekse.'],
  whenNot: [
    { text: 'Yalnızca ses varsa', use: 'AudioPlayer' },
    { text: 'Tek kare yetiyorsa', use: 'LearningImage' },
    { text: 'Tofy bir şeye tepki verecekse', use: 'CharacterStage' },
    { text: 'Ekran boş kalmasın diye, süs olarak' },
  ],
  anatomy: {
    parts: [
      { name: 'Görüntü', selector: '.ds-video-player__picture', text: 'Oran 16:9. Oynarken hiçbir kenarı kesilmez.' },
      { name: 'Oynat', selector: '.ds-play-button', text: 'Koyu zeminde tek sarı alan. Video yalnızca buna basınca başlar.' },
      { name: 'Şerit', selector: '.ds-video-player__words', text: 'Önce başlık, video başlayınca altyazı. Görüntüyü hiç örtmez.' },
    ],
  },
  rules: [
    { id: 'poster-says', do: 'Kapak videonun konusunu gösterir.', dont: 'Kapaksız, yalnızca süslü bir zemin.', why: 'Okumayı yeni öğrenen çocuk videoyu görselinden seçer.' },
    { id: 'one-video', do: 'Ekranda tek video.', dont: 'Yan yana iki video.', why: 'İki sarı buton çocuğa iki ayrı ilk adım gösterir.' },
    { id: 'title-names', do: 'Başlık neyi izleyeceğini söyler.', dont: 'Başlık yalnızca bir sıra numarası.', why: 'Numara, izlemeye değer olup olmadığını anlatmaz.' },
  ],
  behavior: [
    { topic: 'Başlangıç', text: 'Hiçbir zaman kendiliğinden başlamaz ve önceden indirilmez.' },
    { topic: 'Kontroller', text: 'Durunca hep görünür. Oynarken üç saniye dokunulmazsa çekilir; dokununca ya da fare oynayınca döner.' },
    { topic: 'Altyazı', text: 'En az bir dil zorunludur ve açık gelir. Buton sırayla dilleri, en sonda kapalıyı seçer.' },
    { topic: 'Altyazı dosyası', text: 'WebVTT biçimindedir ve sayfayla aynı adresten gelir. Yer ve renk bilgisi kullanılmaz.' },
    { topic: 'Hata hâli', text: 'Video gelmezse şeritte ne olduğu yazar. Oynat butonu yeniden dener.' },
    { topic: '`full`', text: 'Kabını doldurur. Kabın yüksekliğini sen verirsin.' },
    { topic: 'Tam ekran', text: 'Web\'de çerçevenin tamamı büyür, altyazı bizim kalır. iPhone\'daki Safari buna izin vermez; orada buton görünmez.' },
    { topic: 'Native', text: 'Videoyu uygulama oynatır: `AppProvider`’a `createVideo` verilir. Uygulamanın içindeki film `require(\'./film.mp4\')` ile, sunucudaki adresiyle yazılır.' },
    { topic: 'Tam ekran, native', text: 'Buton yalnızca uygulamanın bağdaştırıcısı `fullScreen` verirse görünür.' },
    { topic: 'Dar kap', text: 'Çerçeve oranını koruyarak küçülür. Butonların dokunma alanı küçülmez.' },
    { topic: 'Uzun metin', text: 'Altyazı kutusunda alt satıra iner, kesilmez. Başlığın kelimesi bölünmez, sığana kadar küçülür. Uzun sözü altyazı dosyasında kısa parçalara bölün.' },
    { topic: 'Boş hâl', text: 'Oynatılana kadar `poster` görünür. Verilmezse gece renginde bir zemin ve pati izi durur.' },
  ],
  motion: {
    story: 'Default',
    moments: [
      { when: 'Kontroller gelip giderken', what: 'Yalnızca belirir ya da silinir, yer değiştirmez.', tokens: ['motion.fade'] },
      { when: 'Oynat ve durdur', what: 'Yeni ikon küçükten gelip yerine oturur.', tokens: ['motion.check', 'motion.fade'] },
    ],
  },
  writing: {
    rules: ['Altyazı satırı en çok 32 karakterdir ve söylenenin aynısıdır.', 'Önemli sesler köşeli ayraçla yazılır: "[a dog barks]".', 'Başlık en çok 8 kelimedir.'],
    examples: [
      { audience: 'child', good: 'How do ants carry food?', bad: 'Video 3' },
      { audience: 'adult', good: 'How Tofy teaches a new word, 1 minute', bad: 'You must watch this first' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Kontrolleri gezer. Çekilmiş kontroller odak gelince görünür.' },
      { keys: 'Enter ya da Boşluk', does: 'Üstünde durulan butona basar.' },
      { keys: 'Ok tuşları', does: 'Çubuktayken 5 saniye geri ya da ileri gider.' },
      { keys: 'Esc', does: 'Tam ekrandan çıkar.' },
    ],
    says: ['A morning in Istanbul, group', 'Play, button', 'Position, slider, 0:04 of 0:12', 'Captions: English, button', 'Turn the sound off, button'],
    notes: ['Web’de başlığın sırası `level` ile sayfaya uyar, varsayılanı 3’tür. Boyu değişmez.', 'Altyazı duyurulmaz, okuyucu videonun sesiyle yarışmaz.', 'Native\'de VoiceOver ya da TalkBack açıksa kontroller hiç çekilmez.', 'Görüntüde olup da söylenmeyen önemli bir şey varsa onu ekrandaki metinde de anlat.'],
  },
  related: ['AudioPlayer', 'LearningImage', 'Image', 'CharacterStage'],
} satisfies ComponentDoc;
