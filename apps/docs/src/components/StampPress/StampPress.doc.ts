import type { ComponentDoc } from '../../doc.ts';

export default {
  summary: 'Kazanılan damgayı çocuğun kendi eliyle bastığı pasaport sayfası.',
  when: ['Çocuk bir şehri yeni bitirdiyse.', 'Kazanılan damga basılmadan çıkıldıysa: pasaport yeniden açılınca onu bekler.'],
  whenNot: [
    { text: 'Yalnızca basılmış damgalar gösterilecekse', use: 'PassportPage' },
    { text: 'Tek bir damga gösterilecekse', use: 'Stamp' },
    { text: 'Şehrin bitişi bütün ekranda kutlanacaksa', use: 'Celebration' },
  ],
  anatomy: {
    story: 'Default',
    parts: [
      { name: 'Söz', selector: '.ds-stamp-press__words', text: 'Üç kısa adım: dokun, tut, bırak. Damga basılınca yerini şehrin adı alır.' },
      { name: 'Eldeki damga', selector: '.ds-stamp-press__stamp', text: 'Çocuğun tuttuğu damga. Üstünde markanın amblemi vardır.' },
      { name: 'İneceği yer', selector: '.ds-passport-page__spot:not([data-later]) .ds-stamp[data-state="empty"]', text: 'Damga bırakılınca buraya basar. Altında şehrin adı yazar.' },
      { name: 'Öbür yerler', selector: '.ds-passport-page__spot[data-later]', text: 'Damga basılana kadar silik durur, adları yazılmaz.' },
      { name: 'Basılmış damgalar', selector: '.ds-stamp[data-state="stamped"]', text: 'Önceki izler yerlerinde durur, üstlerine basılamaz.' },
      { name: 'Buton', selector: '.ds-passport-page__job', text: 'Yeri ve süreyi kendisi seçer. Damga basılınca yerine sıradaki iş gelir.' },
      { name: 'Tofy', selector: '.ds-passport-page__character', text: 'Butonun yanında bekler. Damga basılınca bir kez sevinir, sonra o şehrin eşyasıyla durur.' },
    ],
  },
  rules: [
    { id: 'own-hand', do: 'Damgayı çocuk basar.', dont: 'Damga kendiliğinden basılıyor, çocuk izliyor.', why: 'Kendi bastığı iz onundur. İzlediği damga ona verilmiş bir çıkartmadır.' },
    { id: 'no-redo', do: 'Basılan iz kalır, sıradaki iş gelir.', dont: 'İzin altında “Try again” butonu duruyor.', why: 'Yeniden denemek ilk izin yanlış olduğunu söyler. Burada yanlış iz yoktur.' },
    { id: 'one-job', do: 'Damga basılana kadar tek iş odur.', dont: 'Sıradaki şehrin butonu baştan duruyor.', why: 'İki iş yan yana durursa çocuk kazandığını atlar. Damga ise bir kez basılır.' },
  ],
  behavior: [
    { topic: 'Basmak', text: 'Kâğıda dokunulur ya da damga sürüklenir, sonra basılı tutulur. Kısa basış dokulu, 0,9 saniyelik basış dolu bir iz bırakır.' },
    { topic: 'Dört sayı', text: '`onStamp` izi verir: `x` ve `y` yeri, `turn` açısı, `ink` mürekkebi. Uygulama saklar, `PassportPage` içinde `mark` olarak geri verir.' },
    { topic: 'Yer', text: 'Sayfa her ekranda iki sütundur, damga kendi yerinin içinde kayar. Dolu yere ya da sayfanın dışına bırakılan damga en yakın boş yere oturur.' },
    { topic: 'Açı', text: 'Basılıyken parmak yana kayarsa damga döner, en çok 9 derece.' },
    { topic: 'Titreyen el', text: '28 pikselden kısa kayma taşıma sayılmaz, damga basılır. Çok kısa dokunuş da bir basıştır.' },
    { topic: 'Kaydırma', text: 'Damga taşınırken ve basılıyken sayfa kaymaz. Kâğıdın boş yerinden kaydıran parmak sayfayı kaydırır.' },
    { topic: 'Fare', text: 'Damga imleci izler. Tuşa basılınca iner, bırakılınca kalkar.' },
    { topic: 'Basılmış sayfa', text: '`value` baştan verilirse sayfa basılmış açılır, sevinç oynamaz. Verilmezse basılan izi bileşen tutar. İki durumda da yeniden basılmaz.' },
    { topic: 'Sıradaki iş', text: '`children` damga basılınca butonun yerine gelir. Kâğıt ve buton yerinden oynamaz.' },
    { topic: 'Dar kap', text: 'İki damga her ende yan yana durur ve birlikte küçülür. İz aynı yerde kalır.' },
    { topic: 'Yatay ekran', text: 'Buton ve Tofy damgaların yanına geçer, sayfanın öbür kenarına yaslanır. Yatay telefonda iki sıra damga ilk ekrana sığar.' },
    { topic: 'Uzun metin', text: 'Sözler alt satıra iner. Kâğıt yerini uzun olana göre ayırır, damga basılınca kıpırdamaz. Büyük yazıda Tofy butonun üstüne çıkar.' },
    { topic: 'Sevinç', text: 'Tofy sıçrayınca hiçbir yazıya değmez. Yeri baştan, sıçrayışının tepesine göre ayrılır.' },
    { topic: 'Boş hâl', text: 'İlk şehirde damga ilk yerde bekler. Öbür boş yerler silik durur, adları yazılmaz: çocuğun işi tektir. Basınca belirirler, sayfa kıpırdamaz.' },
    { topic: 'Hata hâli', text: 'Yoktur: her basış bir iz verir ve süre dolmaz. Damgalar gelmediyse sayfanın yerine `OfflineState` konur, `reason="not-loaded"` ile.' },
  ],
  motion: {
    story: 'Default',
    moments: [
      { when: 'Sayfa yatışınca', what: 'Damga ele gelir. İki kez kâğıda yaklaşıp kalkar, ne yapılacağını gösterir.', tokens: ['motion.fade', 'motion.loading', 'scale.lifted'] },
      { when: 'Taşınırken', what: 'Damga parmağı izler. Bırakılınca ineceği yerin üstüne gelir.', tokens: ['motion.place'] },
      { when: 'Basınca', what: 'Damga kâğıda iner, sesi ve titreşimi o anda gelir. Tutuldukça mürekkep çevresine yayılır.', tokens: ['motion.press-in', 'delay.stamp-soak', 'ease.lift'] },
      { when: 'Bırakınca', what: 'Damga kalkıp gider, izi altında kalır. Tofy bir kez sevinir, sonra şehrin eşyasını tutar.', tokens: ['motion.icon', 'scale.stamp'] },
    ],
  },
  writing: {
    rules: ['Adımlar üç kısa emirdir.', 'Basınca başlık şehrin adıyla başlar.', 'Basış ölçülmez ve övülmez: “Perfect!” yazılmaz.'],
    examples: [
      { audience: 'child', good: 'Touch the page. Hold. Let go.', bad: 'Press and hold to apply your stamp.' },
      { audience: 'child', good: 'New York is in!', bad: 'Perfect stamp! 100%' },
    ],
  },
  accessibility: {
    keyboard: [
      { keys: 'Tab', does: 'Eldeki damgaya, sonra “Stamp it” butonuna gelir.' },
      { keys: 'Ok tuşları', does: 'Damgayı yerinin içinde kaydırır, ucuna gelince sıradaki boş yere geçirir.' },
      { keys: 'Boşluk, Enter', does: 'Basılı tutuldukça damgayı bastırır, bırakılınca kaldırır.' },
    ],
    says: ['Press your stamp, region', 'Press the New York stamp, button', 'Stamp it, button', 'New York stamp', 'New York is in!, region'],
    notes: [
      '“Stamp it” ekran okuyucu ve anahtar kullanan çocuk içindir, isteyen herkes basabilir. Sonuç aynı izdir.',
      'Damga basılınca buton gider. Odak sayfaya geçer, belgenin başına düşmez.',
      'Native’de ekran okuyucu eldeki damgayı görmez, butonu okur.',
      'Hareketi azaltan çocukta iz 150 ms içinde belirir. Tofy zıplamaz, şehrin eşyasıyla durur.',
    ],
  },
  related: ['PassportPage', 'Stamp', 'Celebration', 'SkillProgress'],
} satisfies ComponentDoc;
