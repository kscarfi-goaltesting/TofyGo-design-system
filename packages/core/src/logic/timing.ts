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
  /** Şehir bitti kutlaması. `budget.city-done` */
  cityCelebration: 2800,
  /** Haritada bir adım. `delay.step` */
  journeyStep: 170,
  /** Kısa haberin ekranda kaldığı süre. `delay.toast` */
  toast: 6000,
  /** İçinde eylem olan haber daha uzun kalır. Web'de süre verilmediyse kapatılana kadar durur (WCAG 2.2.1). `delay.toast-action` */
  toastWithAction: 10000,
  /** Eşleşmeyen iki kartın açık kaldığı süre. Çocuk ikisini de okuyabilmeli. `delay.memory` */
  memoryHold: 1200,
  /** Bulunan nesnenin cümlesinin durduğu süre. Çocuk okuyabilmeli; sonra sıradaki sorulur. `delay.found` */
  foundHold: 1500,
  /** Yazarak seçmede iki tuş arasındaki en uzun ara. `delay.typeahead` */
  typeahead: 1000,
  /** Fare durduktan ya da parmak bastıktan sonra açıklamanın açılması. `delay.tooltip` */
  tooltip: 500,
  /** Oynayan videonun kontrolleri son dokunuştan sonra bu kadar durur. `delay.video-controls` */
  videoControls: 3000,
  /** Art arda artan sayı bu kadar bekleyip bir kez duyurulur. `delay.ink` */
  inkBatch: 600,
} as const;
