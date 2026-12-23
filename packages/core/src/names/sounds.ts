/**
 * Bileşenlerin `onSound` ile istediği sesler. Değerler markanın dosya adlarıdır (`TofyGo-ses-<ad>`).
 * 44 dosya 38 addadır: doğru cevabın ve Tofy'nin adımının dörder çeşidi sırayla çalar.
 * Düzeyler, süreler ve hangi sesin nerede çaldığı `@tofygo/motion` içindeki `sounds` listesindedir.
 */
export const soundFiles = {
  // Arayüz
  tap: ['dokun'],
  button: ['buton'],
  select: ['secim'],
  back: ['geri'],
  'screen-change': ['gecis'],
  'switch-on': ['anahtar-acik'],
  'switch-off': ['anahtar-kapali'],
  'mic-on': ['mikrofon-acik'],
  'mic-off': ['mikrofon-kapali'],
  // Cevap
  correct: ['dogru-1', 'dogru-2', 'dogru-3', 'dogru-4'],
  'not-yet': ['henuz-degil'],
  hint: ['ipucu'],
  // İlerleme
  'paw-reading': ['parmak-reading'],
  'paw-listening': ['parmak-listening'],
  'paw-speaking': ['parmak-speaking'],
  'paw-writing': ['parmak-writing'],
  ink: ['xp-murekkep'],
  stamp: ['damga'],
  'task-done': ['gorev-bitti'],
  'city-done': ['sehir-bitti'],
  'passport-open': ['pasaport-acilis'],
  // Oyun
  'card-flip': ['kart-cevir'],
  match: ['eslesti'],
  letter: ['harf'],
  'object-found': ['nesne-bulundu'],
  // Tofy: hareketin adıyla aynı
  'tofy-hello': ['tofy-merhaba'],
  'tofy-correct': ['tofy-evet'],
  'tofy-not-yet': ['tofy-henuz'],
  'tofy-found': ['tofy-buldum'],
  'tofy-think': ['tofy-dusun'],
  'tofy-rest': ['tofy-mola'],
  'tofy-jump': ['tofy-zipla'],
  'tofy-high-five': ['tofy-cak'],
  'tofy-walk': ['tofy-adim-1', 'tofy-adim-2', 'tofy-adim-3', 'tofy-adim-4'],
  // Marka
  signature: ['marka-imza'],
  'signature-short': ['marka-imza-kisa'],
  'app-open': ['uygulama-acilis'],
  notification: ['bildirim'],
} as const satisfies Record<string, readonly string[]>;

export type SoundName = keyof typeof soundFiles;
export const soundNames = Object.keys(soundFiles) as SoundName[];
