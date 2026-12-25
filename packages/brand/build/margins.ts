// Karakterin karesindeki saydam pay, duruş görüntüsünden ölçülür. Bileşen payı kırpar: başka oranda bir maskot da satıra basar, yazıya aynı uzaklıkta durur.
import { PNG } from 'pngjs';

/** Çizimin karenin kenarlarına uzaklığı, karenin oranı olarak. */
export interface Margins {
  top: number;
  end: number;
  bottom: number;
  start: number;
}
/** Hareketten harekete değişmeyen çerçeve: tam ekranda karakter bu kutuyu doldurur. */
export interface Frame {
  top: number;
  inline: number;
  bottom: number;
}

const round = (value: number): number => Math.round(value * 1000) / 1000;
const down = (value: number): number => Math.max(0, Math.floor(value * 100 + 1e-9) / 100);

/** Yarıdan saydam piksel kenar yumuşatmasıdır, sayılmaz. Boş görüntüde `null` döner. */
export function marginsOf(png: Uint8Array): Margins | null {
  const { width, height, data } = PNG.sync.read(Buffer.from(png));
  let [left, top, right, bottom] = [width, height, 0, 0];
  for (let y = 0; y < height; y += 1)
    for (let x = 0; x < width; x += 1)
      if (data[(y * width + x) * 4 + 3]! > 127) {
        left = Math.min(left, x);
        right = Math.max(right, x + 1);
        top = Math.min(top, y);
        bottom = Math.max(bottom, y + 1);
      }
  if (right === 0) return null;
  return { top: round(top / height), end: round(1 - right / width), bottom: round(1 - bottom / height), start: round(left / width) };
}

/** Yerde duran bütün duruşları alan ortak çerçeve. Havadaki duruş (zıplama) yukarı taşar, orası kesilmez; yanlar kesilir, `reach` kadar yer bırakılır. */
export function frameOf(stills: readonly Margins[], reach = 0.01): Frame {
  const ground = Math.min(...stills.map(({ bottom }) => bottom));
  const standing = stills.filter(({ bottom }) => bottom - ground < 0.02);
  return {
    top: down(Math.min(...standing.map(({ top }) => top)) - 0.01),
    inline: down(Math.min(...stills.flatMap(({ start, end }) => [start, end])) - reach),
    bottom: down(ground),
  };
}
