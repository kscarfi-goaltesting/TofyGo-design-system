/**
 * Bileşenlerin `onHaptic` ile istediği titreşimler. Adlar `haptic` token'larıyla aynıdır; cihazdaki karşılığı oradan okunur.
 * Yanlış cevapta uyarı titreşimi yoktur: `not-yet` hafif bir dokunuştur.
 */
export const hapticNames = [
  /** Seçim, kaydırıcının her adımı. */
  'tap',
  /** Ana buton. */
  'press',
  'correct',
  'not-yet',
  /** Damganın kâğıda bastığı an. */
  'stamp',
  /** Görev ya da şehir bitti. */
  'celebrate',
] as const;

export type HapticName = (typeof hapticNames)[number];
