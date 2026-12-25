// Markanın karşılığını vermesi gereken adlar. Bileşen adı ister; hangi dosyanın oynayacağını marka söyler.

/** Karakterin 16 hareketi. Bileşen adı ister; hangi çizimin oynayacağını marka söyler. */
export const characterMotionNames = [
  'hello',
  'peek-in',
  'breathe',
  'listen',
  'speak',
  'point',
  'correct',
  'not-yet',
  'think',
  'found',
  'stamp',
  'high-five',
  'jump',
  'walk',
  'pass-by',
  'rest',
] as const;

export type CharacterMotion = (typeof characterMotionNames)[number];

/**
 * Bileşenlerin `onSound` ile istediği 38 ses. Dosyası, düzeyi ve süresi `@ds/motion` içindeki `sounds` listesindedir.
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
  // İlerleme: dolan parça, kazanılan mürekkep, damga
  'skill-reading',
  'skill-listening',
  'skill-speaking',
  'skill-writing',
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
  // Karakterin sesi: adı hareketin adıyla aynıdır
  'character-hello',
  'character-correct',
  'character-not-yet',
  'character-found',
  'character-think',
  'character-rest',
  'character-jump',
  'character-high-five',
  /** Adım: dört çeşidi sırayla çalar. */
  'character-walk',
  // Marka
  'signature',
  'signature-short',
  'app-open',
  /** Yalnızca ebeveynin açtığı bildirim. */
  'notification',
] as const;

export type SoundName = (typeof soundNames)[number];
