import * as own from '../generated/index.js';
import { brandedWith } from './branded.ts';
import type { Brand, Character, EmblemShape, EmblemWindow, LetterShape, LogoShape, Segment } from './types.ts';

export type { Brand, Character, EmblemShape, EmblemWindow, LetterShape, LogoShape, Segment } from './types.ts';

export const brand = own.brand as Brand;

/** Koddaki tarafsız adları yayımlanan paketteki adlarla yazar. Belge ve araçlar içindir, bileşen kullanmaz. */
export const branded = /* @__PURE__ */ brandedWith(brand);

/** İmza biçim. Amblemi olmayan markada dört parçalı yalın bir işarettir (`own: false`). */
export const emblemShape = own.emblem as EmblemShape;
export const emblemWindow = own.emblemWindow as EmblemWindow;

/** Maskot. Yoksa `null`. */
export const character = own.character as Character | null;

/** Markanın maskotu var mı? Yoksa bileşen ona yer ayırmaz: kap, karakter hiç düşünülmemiş gibi kurulur. */
export const hasCharacter: boolean = own.character !== null;

export const logoShape = own.logo as LogoShape;

/** Logonun harfleri, soldan sağa. Derleme her harfi `M` ile, içindeki deliği `m` ile başlatır. */
export const logoGlyphs: readonly { readonly part: 'first' | 'second'; readonly d: string }[] = (['first', 'second'] as const).flatMap((part) =>
  (logoShape.letters[part]?.match(/M[^M]*/g) ?? []).map((d) => ({ part, d })),
);

/** Yerine oturan parça hedefine sürenin neresinde değer (0-1)? Vuruş anı bununla hesaplanır: ses o karede duyulur. */
export const settleTouch = own.settleTouch as number;

/** Harflerin eni: kelimenin sığıp sığmadığı bununla hesaplanır. */
export const letterShape = own.letters as LetterShape;

/** Parçanın yerine oturması. Elips kendi merkezinde döner; yolu olan parça yerinde çizilidir, yalnızca büyür. */
export function segmentTransform({ d, cx, cy, rotate, scale = 1 }: Segment & { readonly scale?: number }): string | undefined {
  if (d === undefined) return `rotate(${rotate} ${cx} ${cy})`;
  return scale === 1 ? undefined : `translate(${cx} ${cy}) scale(${scale}) translate(${-cx} ${-cy})`;
}

/**
 * Şehir kesitinin o parçadaki yeri, `emblemShape` biriminde. Kesit dönmez; yalnızca parçanın biçimi eğiktir.
 * Sahnenin yüksekliği parçanınkinden az fazladır, böylece dönen parçanın köşesinde boşluk kalmaz.
 */
export function cityViewBox(segment: Segment): { x: number; y: number; width: number; height: number } {
  const height = segment.ry * 2.28;
  const width = (height * emblemWindow.view.width) / emblemWindow.view.height;
  return { x: segment.cx - width / 2, y: segment.cy - height / 2, width, height };
}
