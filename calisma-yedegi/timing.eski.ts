/**
 * Mantığın kullandığı süreler, milisaniye.
 * Bileşen hareketin süresini token'dan okur; burası yalnızca sıra ve bekleme içindir.
 * Hepsinin token'da karşılığı vardır; aynı kaldıkları testle denetlenir.
 */
export const timing = {
  /** Yükleme göstergesi ilk bir saniye görünmez. */
  loadingShow: 1000,
  /** Bekleme bu süreyi geçince ne yapılabileceği yazılır. */
  loadingLong: 8000,
  /** Birden çok parmak bu arayla dolar. */
  pawStagger: 110,
  /** Bir parmağın dolması: kaldır 120, bas 80, otur 140. */
  pawFill: 340,
  /** Dördüncü parmaktan sonra şehir kutlamasına kadar geçen süre. */
  cityWait: 400,
  /** Tofy'nin iki hareketi arasındaki en kısa nefes. */
  tofyBreath: 400,
  /** Cevaptan sonra rengin geldiği süre. */
  answerColor: 100,
  /** Geri bildirim çubuğunun gelişi. */
  answerBar: 280,
  /** Kapanan katmanın çıkışı. */
  close: 180,
  /** Azaltılmış harekette son durumun belirmesi. */
  reduced: 150,
  /** "Henüz değil" okunun bir turu. */
  answerRetryTurn: 420,
  /** Tofy'nin doğru cevap hareketi. */
  tofyCorrect: 900,
  /** Tofy'nin "henüz değil" hareketi. */
  tofyNotYet: 1500,
  /** Görev bitti kutlaması. */
  taskCelebration: 1900,
  /** Şehir bitti kutlaması. */
  cityCelebration: 2800,
  /** Haritada bir adım. */
  journeyStep: 170,
  /** Kısa haberin ekranda kaldığı süre. */
  toast: 6000,
  /** Eşleşmeyen iki kartın açık kaldığı süre. Çocuk ikisini de okuyabilmeli. */
  memoryHold: 1200,
  /** İçinde eylem olan haber daha uzun kalır. Web'de süre verilmediyse kapatılana kadar durur (WCAG 2.2.1). */
  toastWithAction: 10_000,
  /** Yazarak seçmede iki tuş arasındaki en uzun ara. */
  typeahead: 1000,
  /** Fare durduktan ya da parmak bastıktan sonra açıklamanın açılması. */
  tooltip: 500,
  /** Oynayan videonun kontrolleri son dokunuştan sonra bu kadar durur. */
  videoControls: 3000,
  /** Art arda artan sayı bu kadar bekleyip bir kez duyurulur. */
  inkBatch: 600,
} as const;
