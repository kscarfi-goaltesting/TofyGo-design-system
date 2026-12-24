import { Platform, useWindowDimensions } from 'react-native';

/**
 * Android 14'ten beri büyük yazı doğrusal büyümez: küçük yazı ayar kadar, büyük yazı daha az büyür. `sp` satırındaki yazı boyunun
 * ekrandaki karşılığı (dp) ölçeğin satırındadır. Sayılar Android'in kendi tablosudur:
 * https://raw.githubusercontent.com/aosp-mirror/platform_frameworks_base/refs/heads/main/core/java/android/content/res/FontScaleConverterFactory.java
 */
const sp = [0, 8, 10, 12, 14, 18, 20, 24, 30, 100];
const curves: readonly (readonly [scale: number, dp: readonly number[]])[] = [
  [1.05, [0, 8.4, 10.5, 12.6, 14.8, 18.6, 20.6, 24.4, 30, 100]],
  [1.1, [0, 8.8, 11, 13.2, 15.6, 19.2, 21.2, 24.8, 30, 100]],
  [1.15, [0, 9.2, 11.5, 13.8, 16.4, 19.8, 21.8, 25.2, 30, 100]],
  [1.2, [0, 9.6, 12, 14.4, 17.2, 20.4, 22.4, 25.6, 30, 100]],
  [1.3, [0, 10.4, 13, 15.6, 18.8, 21.6, 23.6, 26.4, 30, 100]],
  [1.5, [0, 12, 15, 18, 22, 24, 26, 28, 30, 100]],
  [1.8, [0, 14.4, 18, 21.6, 24.4, 27.6, 30.8, 32.8, 34.8, 100]],
  [2, [0, 16, 20, 24, 26, 30, 34, 36, 38, 100]],
];

const lerp = (from: number, to: number, part: number) => from + (to - from) * part;

/** `x` değerinin `from` satırındaki yerini bulur ve `to` satırındaki karşılığını verir. Son sayıdan büyüğü aynı oranla gider. */
function read(x: number, from: readonly number[], to: readonly number[]): number {
  const at = from.findIndex((value) => value >= x);
  if (at === -1) return (x * to.at(-1)!) / from.at(-1)!;
  if (at === 0) return to[0]!;
  return lerp(to[at - 1]!, to[at]!, (x - from[at - 1]!) / (from[at]! - from[at - 1]!));
}

/** Ölçeğin satırı; iki satırın arasındaysa ikisinin ortası. Büyüme doğrusalsa `null`. */
function curveOf(fontScale: number): readonly number[] | null {
  if (Platform.OS !== 'android' || Platform.Version < 34) return null;
  const next = curves.findIndex(([scale]) => scale >= fontScale);
  if (next === -1 || fontScale < curves[0]![0]) return null;
  const [scale, dp] = curves[next]!;
  if (scale === fontScale) return dp;
  const [before, start] = curves[next - 1]!;
  return dp.map((value, index) => lerp(start[index]!, value, (fontScale - before) / (scale - before)));
}

/** Bu boydaki yazı telefonun yazı ayarıyla kaç katına çıkar? */
export function textScale(fontSize: number, fontScale: number): number {
  const curve = curveOf(fontScale);
  return curve ? read(fontSize, sp, curve) / fontSize : fontScale;
}

/** Ekrandaki boyu `fit` katına inecek yazıya verilecek boy. Küçülen yazı Android'de daha çok büyür, bu yüzden boy doğrudan çarpılmaz. */
export function shrinkText(fontSize: number, fontScale: number, fit: number): number {
  const curve = curveOf(fontScale);
  return curve ? read(read(fontSize, sp, curve) * fit, curve, sp) : fontSize * fit;
}

/** Yazıyla büyüyen ölçünün çarpanı: ölçü hangi yazıyı taşıyorsa onun boyu verilir. */
export function useTextScale(fontSize: number): number {
  return textScale(fontSize, useWindowDimensions().fontScale);
}
