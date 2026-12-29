/** Web ve native girişinin ortak yarısı: adlar, süreler ve tipler. Dosya taşımaz. */
import type { CharacterMotion } from '@ds/brand/names';
import * as own from '../generated/index.js';
import type { CharacterClip, CharacterMotionInfo, EmblemMotion, EmblemMotionInfo, Stand } from './types.ts';

export type * from './types.ts';

/** Bileşenlerin okuduğu liste: süre, kare ve pay. Cümleler dil dosyalarında durur, kütüphaneyle ikinci kez inmez. */
export const characterClips = own.characterClips as Readonly<Record<CharacterMotion, CharacterClip>>;
const described = () => Object.fromEntries(Object.entries(own.characterClips).map(([name, clip]) => [name, { ...clip, alt: own.characterAlts[name] }])) as unknown as Readonly<Record<CharacterMotion, CharacterMotionInfo>>;
/** Karakterin hareketleri, duruşu anlatan cümleleriyle. Karakteri olmayan markada liste boştur; okumadan önce `@ds/brand` içindeki `character` değerine bak. */
export const characterMotions = /* @__PURE__ */ described();
const upright: Stand = { scale: 1, x: 0, y: 0 };
/**
 * Bir hareketin sahnesinde duran başka çizim: hangi boya, nereye? Damgadan önceki nefes ve sonrasındaki son kare damgadaki karakterin
 * üstüne oturur; karakter sahnenin ortasında büyüyüp küçülmez. `drawn` verilmezse poz gibi, ayakta duran çizimdir. Fark yoksa boş döner.
 */
export function standIn(scene: CharacterMotion, drawn?: CharacterMotion): Stand | undefined {
  const to = characterClips[scene].stand ?? upright;
  const from = (drawn && characterClips[drawn].stand) ?? upright;
  if (to.scale === from.scale && to.x === from.x && to.y === from.y) return undefined;
  const scale = to.scale / from.scale;
  return { scale, x: to.x - from.x * scale, y: to.y - from.y * scale };
}
/** Çizimin o sahnede dururken kalan saydam payı: küçük duran karakterin üstünde daha çok yer kalır. */
export function trimIn(scene: CharacterMotion, drawn: CharacterMotion): CharacterMotionInfo['trim'] {
  const { trim } = characterClips[drawn];
  const { scale, x, y } = standIn(scene, drawn) ?? upright;
  const moved = (part: number, shift: number) => 0.5 + (part - 0.5) * scale + shift;
  return { top: moved(trim.top, y), end: moved(trim.end, -x), bottom: moved(trim.bottom, -y), start: moved(trim.start, x) };
}
/** Bütün hareketlerin ortak saydam payı: karakter tam ekranda bu payı kırpılmış kutuyu doldurur. */
export const characterFrame: Readonly<{ top: number; inline: number; bottom: number }> = own.characterFrame;
/**
 * Sahnenin penceresi, karenin oranı olarak. `peak` pencerenin tepesidir: zıplayan harekette o hareketin en yüksek noktasına çıkar,
 * kafa ekranın kenarında kesilmez. `top` ayakta duran karakterin payıdır, poz oraya oturur.
 * `pose`: karakterin sonunda kalacağı pozun oranı. Dar pozda yanlar ona iner, açılan kollara ayrılan yer boş kalmaz.
 */
export function sceneFrame(scene: CharacterMotion, pose = Infinity): Readonly<{ peak: number; top: number; inline: number; bottom: number }> {
  const { top, inline, bottom } = characterFrame;
  return { peak: Math.min(top, characterClips[scene].trim.top), top, inline: Math.max(inline, (1 - pose * (1 - top - bottom)) / 2), bottom };
}
/** Figürün penceresinden geniş çizilen pozlar: tam ekranda karenin bütün enini kullanırlar. */
export const widePoses: readonly string[] = own.widePoses;
export const emblemMotions = own.emblemMotions as Readonly<Record<EmblemMotion, EmblemMotionInfo>>;
