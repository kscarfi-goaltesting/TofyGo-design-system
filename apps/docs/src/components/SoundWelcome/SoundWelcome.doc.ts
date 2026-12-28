import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'İlk açılışta sesleri sorar; çocuk önce bir örnek duyar, sonra seçer.',
  when: ['Uygulama ilk kez açılıyorsa, ilk soru ekranından önce.', 'Sesler daha önce hiç sorulmadıysa ve çocuk bir sesli oyuna giriyorsa: `size="md"`.'],
  whenNot: [
    { text: 'Kişi ayarını sonradan değiştirecekse', use: 'SoundSettings' },
    { text: 'Çocuk konuşacaksa: mikrofonun butonu', use: 'SpeakButton' },
    { text: 'Tek bir ses yeniden dinletilecekse', use: 'AudioButton' },
  ],
  anatomy: {
    story: 'Medium',
    width: 390,
    parts: [
      { name: 'Çizim', selector: '.ds-sound-welcome__art > *', text: 'Karakter selam verir. Karakteri olmayan markada ses dalgası durur.' },
      { name: 'Soru', selector: '.ds-sound-welcome__text', text: 'Bir soru ve ne yapılacağını söyleyen bir cümle.' },
      { name: 'Örnek', selector: '.ds-sample-button .ds-button', text: 'Bir ses çalar. Seçim yerine geçmez.' },
      { name: 'İki cevap', selector: '.ds-sound-welcome__answers', text: 'İkisi de aynı boy ve renktedir.' },
      { name: 'Güvence', selector: '.ds-sound-welcome__answers > :last-child', text: 'Seçimin sonradan değişebildiğini söyler.' },
    ],
  },
  rules: [
    { id: 'two-equal-answers', audience: 'child', do: 'İki cevap aynı boyda ve aynı renkte.', dont: 'Sesi açan cevap büyük ve dolu, öbürü küçük.', why: 'Büyük buton çocuğa hangi cevabın istendiğini söyler. Bu sorunun doğru cevabı yoktur.' },
    { id: 'hear-it-first', audience: 'child', do: 'Cevaplardan önce bir örnek duyulabiliyor.', dont: 'Örnek yok, yalnızca iki cevap var.', why: 'Sekiz yaşındaki çocuk "ses" sözünün neyi anlattığını duymadan bilemez.' },
    { id: 'ask-once', audience: 'child', do: 'Sonradan değiştirmek için ayarlarda SoundSettings.', dont: 'Her açılışta yeniden sorulan soru.', why: 'Aynı soru her gün gelirse çocuk okumadan bir cevaba basar.' },
  ],
  behavior: [
    { topic: 'İlk hâl', text: 'Üç kanal da kapalıdır. Hiçbir ses kendiliğinden çalmaz; ilk ses çocuğun dokunuşuyladır.' },
    { topic: 'Seçim', text: '"Turn sounds on" efektleri ve titreşimi açar, müziğe dokunmaz. "Not now" üçünü de kapatır. İkisi de `onDone` çalıştırır.' },
    { topic: 'İlk ses', text: 'Sesi açan çocuk anahtarın açılma sesini duyar. Dosyası o anda iner; bir saniyede gelmezse hiç çalmaz.' },
    { topic: 'Sesi olmayan uygulama', text: 'Oynatıcıda efekt sesi yoksa soru çizilmez, `onDone(false)` hemen çalışır ve geliştirici uyarılır.' },
    { topic: 'Örnek', text: 'Efekt kapalıyken de bir kez çalar ve ayarı değiştirmez. Yeniden basınca baştan başlar.' },
    { topic: 'Dar ekran', text: 'Çizim üstte kalan yeri doldurur, cevaplar altta, başparmağın yanında durur. 375 × 667 pikselde hepsi ilk ekrandadır.' },
    { topic: 'Geniş ekran', text: '840 pikselden sonra karakter sorunun yanına geçer ve büyür. Kart hâli bunu 600 pikselde yapar.' },
    { topic: 'Yatay telefon', text: 'Ekran 480 pikselden kısaysa soru küçülür, karakter yanına geçer, iki cevap yan yana gelir. Hepsi ilk ekrandadır.' },
    { topic: 'Karaktersiz marka', text: 'Karakterin yerinde ses dalgası durur; örnek çalarken kıpırdar.' },
    { topic: 'Boş hâl', text: 'Yoktur: soru ve iki cevap her zaman durur.' },
    { topic: 'Uzun metin', text: 'Soru ve butonlar satır sayısı kadar büyür, ekran gerekirse kayar.' },
    { topic: 'Hata hâli', text: 'Uygulama oynatıcı vermediyse örnek butonu pasiftir, iki cevap yine çalışır ve geliştirici uyarılır.' },
  ],
  motion: {
    story: 'Default',
    moments: [
      { when: 'Ekran açılır', what: 'Karakter bir kez selam verir, sonra nefes alır.', tokens: [] },
      { when: 'Örnek çalar', what: 'Karakter kulağını uzatır. Butonun çevresinde izi açılır, ses bitince silinir.', tokens: ['motion.fade', 'motion.place'] },
      { when: 'Cevaba basılır', what: 'Buton hafif iner. Sesi açan çocuk açılma sesini duyar.', tokens: ['motion.press-in', 'motion.press-out'] },
    ],
  },
  writing: {
    rules: ['Soru en çok beş kelimedir.', 'Cevap ne olacağını söyler: "Yes" değil "Turn sounds on".', 'Kapatan cevap bir eksiklik gibi yazılmaz.'],
    examples: [
      { audience: 'child', good: 'Turn sounds on', bad: 'Yes' },
      { audience: 'child', good: 'Not now', bad: 'No, play without fun' },
      { audience: 'child', good: 'You can change this later.', bad: 'Go to Settings > Sounds to change your preferences.' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Örneği, sonra iki cevabı gezer.' },
      { keys: 'Enter ya da Boşluk', does: 'Örneği çalar ya da cevabı seçer.' },
    ],
    says: ['Do you want sounds?, heading', 'Hear a sound, button', 'Turn sounds on, button', 'Not now, button'],
    notes: [
      'Bölümün adı sorudur; ekran okuyucu ekrana gelince onu söyler.',
      'Örneğin çaldığı butonun izinden ve karakterin duruşundan da görülür.',
      'Azaltılmış harekette karakter durur, iz yerinde belirir.',
    ],
  },
  related: ['SoundSettings', 'AudioButton', 'SpeakButton', 'CharacterStage'],
} satisfies ComponentDoc;
