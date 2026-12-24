/**
 * Bileşenlerin `onSound` ile istediği 38 ses. Dosyası, düzeyi ve süresi `@tofygo/motion` içindeki `sounds` listesindedir.
 * İngilizce bir kelime çalarken hiçbiri çalmaz.
 */
export const soundNames = [
  // Arayüz
  'tap',
  /** Ana buton. */
  'button',
  /** Şık ya da kart seçimi. */
  'select',
  'back',
  'screen-change',
  'switch-on',
  'switch-off',
  'mic-on',
  'mic-off',
  // Cevap
  /** Dört çeşidi sırayla çalar. */
  'correct',
  'not-yet',
  'hint',
  // İlerleme: dolan parmak, kazanılan mürekkep, damga
  'paw-reading',
  'paw-listening',
  'paw-speaking',
  'paw-writing',
  'ink',
  'stamp',
  'task-done',
  'city-done',
  'passport-open',
  // Oyun
  'card-flip',
  'match',
  'letter',
  'object-found',
  // Tofy'nin sesi: adı hareketin adıyla aynıdır
  'tofy-hello',
  'tofy-correct',
  'tofy-not-yet',
  'tofy-found',
  'tofy-think',
  'tofy-rest',
  'tofy-jump',
  'tofy-high-five',
  /** Adım: dört çeşidi sırayla çalar. */
  'tofy-walk',
  // Marka
  'signature',
  'signature-short',
  'app-open',
  /** Yalnızca ebeveynin açtığı bildirim. */
  'notification',
] as const;

export type SoundName = (typeof soundNames)[number];
