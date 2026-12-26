import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Ses efektlerini, titreşimi ve müziği ayrı ayrı açıp kapatır; her biri açılmadan önce denenir.',
  when: ['Ayarlar ekranında, `ParentGate` arkasında ya da çocuğun kendi ayarlarında.', 'Uygulamanın efekti, titreşimi ya da müziği varsa.'],
  whenNot: [
    { text: 'Uygulama ilk kez açılıyorsa: tek soru yeter', use: 'SoundWelcome' },
    { text: 'Açılacak şey ses değilse: hatırlatma, haftalık rapor', use: 'Switch' },
    { text: 'Öğretilen kelimenin sesi susturulacaksa: o ses yalnızca dokununca çalar, ayarı yoktur', use: 'AudioButton' },
  ],
  anatomy: {
    story: 'Unavailable',
    parts: [
      { name: 'Dene', selector: '.ds-sample-button', text: 'Kanaldan kısa bir örnek verir. Kanal kapalıyken de çalar ve ayarı değiştirmez.' },
      { name: 'Anahtar', selector: '.ds-switch', text: 'Kanalın adı, ne olduğu ve açık olup olmadığı. `Switch` bileşenidir.' },
      { name: 'Olmayan kanal', selector: '.ds-sound-settings__note', text: 'Bu cihazda çalışmayan kanal. Satırı durur, anahtarın yerinde nedeni yazar.' },
      { name: 'Kelimenin sözü', selector: '.ds-sound-settings__note:last-child', text: 'Dinle butonunun hep çalıştığını söyler. İkonu o butonun ikonudur.' },
    ],
  },
  rules: [
    { id: 'three-channels', do: 'Ses, titreşim ve müzik ayrı ayrı açılıyor.', dont: 'Üçü tek anahtara bağlı.', why: 'Otobüste ses kapanır, titreşim kalır. Tek anahtarda çocuk ikisinden birden vazgeçer.' },
    { id: 'hear-first', do: 'Her satırda deneme butonu var.', dont: 'Satırda yalnızca anahtar var.', why: '"Sound effects" sözünü okuyan çocuk ne açacağını bilemez. Bir kez duyunca bilir.' },
    { id: 'say-why', do: 'Çalışmayan kanalın satırı duruyor, nedeni yazıyor.', dont: 'Çalışmayan kanal listeden silinmiş.', why: 'Satır yoksa ebeveyn titreşimi öbür ekranlarda arar. Kısa bir söz aramayı bitirir.' },
    { id: 'starts-off', do: 'Üç kanal da kapalı geliyor.', dont: 'Üç kanal da açık geliyor.', why: 'Uygulama sınıfta ya da gece açılabilir. İlk sesi çocuk ister, uygulama kendiliğinden ses çıkarmaz.' },
  ],
  behavior: [
    { topic: 'Dar kap', text: '480 pikselden dar kapta buton satırın altına iner. Yazıyla aynı hizada başlar.' },
    { topic: 'Uzun metin', text: 'Ad ve cümle alt satıra iner, anahtar ilk satırın yanında kalır. Buton yazısı kadar uzar.' },
    { topic: 'Denemek', text: 'Buton kapalı kanaldan da örnek verir. Örnek ayarı açmaz, sonra kanal yine kapalıdır.' },
    { topic: 'Olmayan kanal', text: 'Tablet titremez, bazı tarayıcılar da titremez. Satır gizlenmez, "Not on this device." yazar.' },
    { topic: 'Kelimenin sesi', text: 'Bu ayarlara bağlı değildir. Üç kanal kapalıyken de `AudioButton` çalışır.' },
    { topic: 'Oynatıcı', text: 'Ayarları `AppProvider`\'a verilen `player` tutar. Uygulama seçimi `onSettingsChange` içinde saklar.' },
    { topic: 'Müzik', text: 'Uygulama `createMusic` çağırınca satırı gelir. Çağırmazsa satır hiç çizilmez: açılacak bir müzik yoktur.' },
    { topic: 'Boş hâl', text: 'Markanın sesi, titreşimi ya da müziği yoksa o satır da çizilmez. Üçü de yoksa yalnızca kelimenin sözü kalır.' },
    { topic: 'Hata hâli', text: 'Oynatıcı verilmediyse anahtarlar kapalıdır ve basılmaz. Konsol geliştiriciye ne vereceğini söyler.' },
  ],
  motion: {
    story: 'Playing',
    moments: [
      { when: 'Örnek çalınca', what: 'Butonun çevresinde izi açılır, sonra silinir. Sesi kısık telefonda da dokunuşun alındığı görünür.', tokens: ['motion.fade', 'motion.place'] },
      { when: 'Anahtar açılıp kapanınca', what: 'Topuz öbür uca kayar ve oturur.', tokens: ['motion.toggle', 'motion.state'] },
      { when: 'Butona basınca', what: '2 px iner, bırakınca döner.', tokens: ['motion.press-in', 'motion.press-out'] },
    ],
  },
  writing: {
    rules: ['Metinler bileşenle gelir; uygulama yalnızca bölümün başlığını yazar.', 'Kanalın adı bir isimdir, emir değildir.', 'Olmayan kanalda teknik neden yazılmaz.'],
    examples: [
      { audience: 'child', good: 'Words always play when you tap Listen.', bad: 'Word audio is not affected by these settings.' },
      { audience: 'child', good: 'Small taps you can feel.', bad: 'Haptic feedback' },
      { audience: 'adult', good: 'Not on this device.', bad: 'Vibration API is not supported.' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Geniş kapta önce deneme butonuna, sonra anahtara gelir.' },
      { keys: 'Boşluk', does: 'Butonda örneği çalar, anahtarda kanalı açar ya da kapatır.' },
    ],
    says: ['Try: Sound effects, button', 'Sound effects, switch, off. Short sounds for taps and answers.', 'Vibration. Not on this device.'],
    notes: ['Üç butonda da "Try" yazar. Okuyucu hangisi olduğunu kanalın adıyla söyler.', 'Duymayan çocuk titreşimi, titreşimi sevmeyen çocuk sesi tek başına kullanabilir.'],
  },
  related: ['SoundWelcome', 'Switch', 'AudioButton', 'ListItem'],
} satisfies ComponentDoc;
