import type { MomentName } from '@ds/core';

/** Kutlama, sonuç, konuşma. Burada adı olmayan her an dokunuştur. */
const levels: readonly (readonly MomentName[])[] = [
  ['app-open', 'passport-open', 'ink', 'stamp', 'skill-reading', 'skill-listening', 'skill-speaking', 'skill-writing', 'task-done', 'city-done', 'signature', 'signature-short'],
  ['correct', 'not-yet', 'hint', 'match', 'object-found'],
  ['your-turn', 'recorded'],
];

/** Anın önceliği: dokunuş 0, kutlama 1, sonuç 2, konuşma 3. Süren an yalnızca kendinden düşüğünü susturur. */
export const rankOf = (moment: MomentName): number => levels.findIndex((level) => level.includes(moment)) + 1;
/**
 * Sonucun sesi bu kadar sürünce söylenmiş sayılır, kalanı yankıdır, ms. Kutlama o andan sonra yerini alabilir, daha önce istenirse bekler.
 * Bütün sonuçların son vuruşu bundan önce gelir; `pnpm marka` geç vuran sesi geçirmez.
 */
export const said = 400;
/** Süren an, isteneni kendi başından kaç ms sonrasına kadar susturur? */
export const holds = (running: MomentName, length: number, asked: MomentName): number =>
  rankOf(asked) >= rankOf(running) ? 0 : rankOf(asked) === 1 && rankOf(running) === 2 ? Math.min(length, said) : length;

/** Gelen an öncekini bu sürede söndürür, ms. Birden kesilen ses "çıt" eder. */
export const cutFade = 40;
/** Aynı anda açık kalabilen ses: birlikte dolan dört becerinin her biri öncekinden kendi notasında devralır. */
export const overlapping = 4;
/** Kelime başlayınca, kayıt açılınca ve kutlama atlanınca süren ses bu sürede söner, ms. */
export const stopFade = 60;
/** Aynı an bu süre içinde yinelenirse tek sayılır, ms. */
export const echo = 60;
/** Telefonun vuruşu bu sürede durulur, ms. Mikrofon bundan önce açılırsa titreşimi kaydeder. */
export const beatHold = 50;

/** Yalnızca reklam ve videoda çalan sesler. Önceden yüklenmez, istenince iner. */
export const rare: readonly MomentName[] = ['signature', 'signature-short'];
/** "Dene" butonunun örnekleri. Markanın açılış sesi yoksa doğru cevabınki çalar. */
export const samples = { effects: ['app-open', 'correct'], haptics: ['correct', 'press'] } as const satisfies Record<string, readonly MomentName[]>;
