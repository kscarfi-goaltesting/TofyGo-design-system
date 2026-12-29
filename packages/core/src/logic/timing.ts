// scripts/index.ts yazar, elle değiştirme. Süreyi değiştirmek için packages/tokens/tokens/semantic/motion.json, listeyi değiştirmek için scripts/lib/timing.ts.
/** Mantığın kullandığı süreler, milisaniye. Bileşen hareketin süresini token'dan okur; burası yalnızca sıra ve bekleme içindir. */
export const timing = {
  /** Yükleme göstergesi bu süre geçmeden görünmez. `delay.spinner` */
  loadingShow: 1000,
  /** Bekleme bu süreyi geçince ne yapılabileceği yazılır. `delay.long` */
  loadingLong: 8000,
  /** Birden çok parça bu arayla dolar. `delay.segment` */
  emblemStagger: 110,
  /** Bir parçanın dolması: kalkar, basar, oturur. `motion.emblem-lift + motion.emblem-press + motion.emblem-settle` */
  emblemFill: 340,
  /** Dördüncü parçadan sonra şehir kutlamasına kadar geçen süre. `delay.breath` */
  cityWait: 400,
  /** Karakterin iki hareketi arasındaki en kısa nefes. `delay.breath` */
  characterBreath: 400,
  /** Cevaptan sonra rengin geldiği süre. `motion.state` */
  answerColor: 100,
  /** Geri bildirim çubuğunun gelişi. `motion.open` */
  answerBar: 280,
  /** Kapanan katmanın çıkışı. `motion.close` */
  close: 180,
  /** Bir parçanın yerine oturması. `motion.place` */
  place: 240,
  /** Uzağa giden harf ya da kart yerine varır, sesi o an duyulur. `delay.land` */
  land: 280,
  /** Anahtarın topuzu karşı uca kayar. `motion.toggle` */
  toggle: 240,
  /** Hafıza taşının dönmesi. Çift, ikinci taş yüzünü gösterince bulunmuş sayılır. `motion.flip-small` */
  memoryTurn: 280,
  /** Azaltılmış harekette son durumun belirmesi. `motion.reduced` */
  reduced: 150,
  /** "Henüz değil" okunun bir turu. `budget.icon` */
  answerRetryTurn: 420,
  /** Karakterin doğru cevap hareketi. `budget.correct` */
  characterCorrect: 900,
  /** Karakterin "henüz değil" hareketi. `budget.not-yet` */
  characterNotYet: 1500,
  /** Görev bitti kutlaması. `budget.task-done` */
  taskCelebration: 1900,
  /** Damganın hızlı basışı. `motion.stamp-press` */
  stampPress: 80,
  /** Damganın inmeye başladığı andan kâğıda değdiği ana kadar. `motion.stamp-press.delay + motion.stamp-press` */
  stampLand: 320,
  /** Parmak kâğıtta bu kadar durunca damga basar. Daha kısa dokunuş da bir basıştır. `delay.stamp-hold` */
  stampHold: 150,
  /** Mürekkebin kâğıda işlemesi: bu kadar basılı duran damga dolu iz bırakır. `delay.stamp-soak` */
  stampSoak: 900,
  /** Basan damga kalkar ve gider. `motion.icon` */
  stampAway: 420,
  /** Görev ezgisinin son akoru: damga kâğıda değer ya da iki el çakışır. `beat.task` */
  beatTask: 320,
  /** Şehir ezgisinde damganın kâğıda değdiği an. `beat.city` */
  beatCity: 760,
  /** Dört notanın ilki: karakter yerden kalkar. `beat.city-rise` */
  beatCityRise: 1080,
  /** Son akor: karakter yere basar. `beat.city-land` */
  beatCityLand: 1700,
  /** Şehir bitti kutlaması. `budget.city-done` */
  cityCelebration: 2800,
  /** Uygulamanın açılışı. `budget.launch` */
  launch: 1200,
  /** Açılışta amblemin bastığı an. `beat.launch` */
  launchPress: 200,
  /** Açılışta ilk harfin yerine oturduğu an. `beat.launch-word` */
  launchWord: 400,
  /** Açılışta son harfin yerine oturduğu an, sesin son notası. `beat.launch-end` */
  launchEnd: 860,
  /** Açılışta bir harfin inişi. `motion.launch-letter` */
  launchLetter: 120,
  /** Haritada bir adım. `delay.step` */
  journeyStep: 170,
  /** Pasaport açılır, kâğıt yatışır; yeni damga bundan sonra iner. `delay.passport` */
  passportOpen: 200,
  /** Kısa haberin ekranda kaldığı süre. `delay.toast` */
  toast: 6000,
  /** İçinde eylem olan haber daha uzun kalır. Web'de süre verilmediyse kapatılana kadar durur (WCAG 2.2.1). `delay.toast-action` */
  toastWithAction: 10000,
  /** Eşleşmeyen iki kartın açık kaldığı süre. Çocuk ikisini de okuyabilmeli. `delay.memory` */
  memoryHold: 1200,
  /** Bulunan nesnenin cümlesinin durduğu süre. Çocuk okuyabilmeli; sonra sıradaki sorulur. `delay.found` */
  foundHold: 1500,
  /** Kopyalama butonunda "Copied" sözünün durduğu süre. `delay.copied` */
  copied: 1500,
  /** Yazarak seçmede iki tuş arasındaki en uzun ara. `delay.typeahead` */
  typeahead: 1000,
  /** Fare durduktan ya da parmak bastıktan sonra açıklamanın açılması. `delay.tooltip` */
  tooltip: 500,
  /** Oynayan videonun kontrolleri son dokunuştan sonra bu kadar durur. `delay.video-controls` */
  videoControls: 3000,
  /** Mikrofon açıldıktan sonra ilk söz için beklenen süre. `delay.speech-start` */
  speechStart: 10000,
  /** Konuşurken susunca beklenen süre. Çocuk düşünür ve duraksar, yetişkinden uzundur. `delay.speech-pause` */
  speechPause: 3000,
  /** İlk söz için yetişkinin beklemesi. `delay.speech-start-adult` */
  speechStartAdult: 6000,
  /** Yetişkinin duraksaması. `delay.speech-pause-adult` */
  speechPauseAdult: 1500,
  /** Art arda artan sayı bu kadar bekleyip bir kez duyurulur. `delay.ink` */
  inkBatch: 600,
} as const;
