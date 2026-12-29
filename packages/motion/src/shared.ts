/** Web ve native girişinin ortak yarısı: adlar, süreler ve tipler. Dosya taşımaz. */
import type { CharacterMotion } from '@ds/brand/names';
import * as own from '../generated/index.js';
import type { CharacterMotionInfo, EmblemMotion, EmblemMotionInfo, Stand } from './types.ts';

export type * from './types.ts';

/** Karakterin hareketleri. Karakteri olmayan markada liste boştur; okumadan önce `@ds/brand` içindeki `character` değerine bak. */
export const characterMotions = own.characterMotions as Readonly<Record<CharacterMotion, CharacterMotionInfo>>;
const upright: Stand = { scale: 1, x: 0, y: 0 };
/**
 * Bir hareketin sahnesinde duran başka çizim: hangi boya, nereye? Damgadan önceki nefes ve sonrasındaki son kare damgadaki karakterin
 * üstüne oturur; karakter sahnenin ortasında büyüyüp küçülmez. `drawn` verilmezse poz gibi, ayakta duran çizimdir. Fark yoksa boş döner.
 */
export function standIn(scene: CharacterMotion, drawn?: CharacterMotion): Stand | undefined {
  const to = characterMotions[scene].stand ?? upright;
  const from = (drawn && characterMotions[drawn].stand) ?? upright;
  if (to.scale === from.scale && to.x === from.x && to.y === from.y) return undefined;
  const scale = to.scale / from.scale;
  return { scale, x: to.x - from.x * scale, y: to.y - from.y * scale };
}
/** Çizimin o sahnede dururken kalan saydam payı: küçük duran karakterin üstünde daha çok yer kalır. */
export function trimIn(scene: CharacterMotion, drawn: CharacterMotion): CharacterMotionInfo['trim'] {
  const { trim } = characterMotions[drawn];
  const { scale, x, y } = standIn(scene, drawn) ?? upright;
  const moved = (part: number, shift: number) => 0.5 + (part - 0.5) * scale + shift;
  return { top: moved(trim.top, y), end: moved(trim.end, -x), bottom: moved(trim.bottom, -y), start: moved(trim.start, x) };
}
/** Bütün hareketlerin ortak saydam payı: karakter tam ekranda bu payı kırpılmış kutuyu doldurur. */
export const characterFrame: Readonly<{ top: number; inline: number; bottom: number }> = own.characterFrame;
/** Figürün penceresinden geniş çizilen pozlar: tam ekranda karenin bütün enini kullanırlar. */
export const widePoses: readonly string[] = own.widePoses;
export const emblemMotions = own.emblemMotions as Readonly<Record<EmblemMotion, EmblemMotionInfo>>;
