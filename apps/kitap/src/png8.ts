// Küçük paletli PNG. Arayüz görselinde birkaç düz renk ve onların yumuşak kenarları vardır; çoğuna 32 renk yeter.
// Kayıplı WebP düz zeminde leke, buton kenarında koyulaşma bırakıyordu: gölgesiz bir marka gölgeli görünüyordu.
import { crc32, deflateSync } from 'node:zlib';

type Color = readonly [red: number, green: number, blue: number];
/** Gözün duyarlılığına göre ağırlıklı uzaklığın karesi: yeşil en çok, kırmızı en az sayılır. */
const apart = (a: Color, b: Color): number => 2 * (a[0] - b[0]) ** 2 + 4 * (a[1] - b[1]) ** 2 + 3 * (a[2] - b[2]) ** 2;
const colorOf = (pixel: number): Color => [pixel & 255, (pixel >> 8) & 255, (pixel >> 16) & 255];

/** Önce köşenin ve geniş alanların tam rengi, sonra kalan renklere en iyi yayılan tonlar. */
function palette(counts: readonly (readonly [pixel: number, count: number])[], total: number, size: number): Color[] {
  const picked: Color[] = [];
  const add = (list: typeof counts, gap: number) => {
    for (const [pixel] of list) {
      if (picked.length === size) return;
      const color = colorOf(pixel);
      if (picked.every((other) => apart(other, color) > gap)) picked.push(color);
    }
  };
  add(counts.filter(([, count], at) => at === 0 || count > total / 1000), 0);
  for (let step = 32; step >= 2; step /= 2) add(counts, 9 * step ** 2);
  return picked;
}

/** Palet boyları ve kabul edilen sapma (0-255). Sapma aşılırsa sıradaki denenir; renk geçişli resim sonuncuya gider. Damga, şehir ve kart çizimine 48-96 renk yeter. */
const sizes = [[32, 0.15], [48, 0.2], [64, 0.3], [96, 0.4], [128, 0.9], [255, Infinity]] as const;
/** Komşusundan bu kadar az ayrılan piksel komşusunun rengini alır (0-255): göz görmez, dosya küçülür. */
const close = 3;
/** Görselin bu kadarını kaplayan renk zemindir, hiç değişmez. */
const wide = 1 / 50;

const chunk = (type: string, data: Uint8Array): Buffer => {
  const out = Buffer.alloc(12 + data.length);
  out.writeUInt32BE(data.length);
  out.write(type, 4, 'latin1');
  out.set(data, 8);
  out.writeUInt32BE(crc32(out.subarray(4, 8 + data.length)), 8 + data.length);
  return out;
};

/** Görselin paletinde kaç renk var? Tek renkli görsel boştur: tarayıcı, sayfa kayınca çizimi yetiştirememiştir. */
export const colorsIn = (file: Buffer): number => file.readUInt32BE(file.indexOf('PLTE', 0, 'latin1') - 4) / 3;

/** CSS pikseliyle boyu: görseller iki kat yoğunlukta çekilir. */
export const pngBox = (file: Buffer): [width: number, height: number] => [Math.round(file.readUInt32BE(16) / 2), Math.round(file.readUInt32BE(20) / 2)];

export interface Png8 {
  file: Buffer;
  /** Ortalama renk sapması, 0-255. Arayüzde 1'in altındadır. */
  error: number;
}

/**
 * `pixels`: satır satır, piksel başına 4 bayt (kırmızı, yeşil, mavi, saydamlık). Saydamlık okunmaz.
 * `clear`: sol üst köşenin rengi saydam olur.
 */
export function png8(pixels: Uint32Array, width: number, height: number, clear = false): Png8 {
  const seen = new Map<number, number>();
  for (const pixel of pixels) seen.set(pixel, (seen.get(pixel) ?? 0) + 1);
  const corner = pixels[0]!;
  // Köşenin rengi paletin ilk sırasındadır: saydamlık yalnızca ona yazılır.
  const counts = [...seen].sort((a, b) => Number(b[0] === corner) - Number(a[0] === corner) || b[1] - a[1]);
  let colors: Color[] = [];
  let error = Infinity;
  const nearest = new Map<number, number>();
  for (const [size, enough] of sizes) {
    colors = palette(counts, pixels.length, size);
    error = 0;
    for (const [pixel, count] of counts) {
      const color = colorOf(pixel);
      let best = 0;
      let least = Infinity;
      for (let at = 0; at < colors.length; at++) {
        const distance = apart(colors[at]!, color);
        if (distance < least) [best, least] = [at, distance];
      }
      nearest.set(pixel, best);
      error += (Math.sqrt(least / 9) * count) / pixels.length;
    }
    if (error < enough) break;
  }
  const used = new Uint32Array(colors.length);
  for (const [pixel, count] of counts) used[nearest.get(pixel)!]! += count;
  const line = width + 1;
  const rows = Buffer.alloc(line * height);
  // Sıfır hem köşenin rengi hem satır başındaki imdir: ondan renk alınmaz.
  const same = (from: number, index: number) => from > 0 && apart(colors[from]!, colors[index]!) <= 9 * close ** 2;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const at = y * line + 1 + x;
      const index = nearest.get(pixels[y * width + x]!)!;
      const [above, left] = [y ? rows[at - line]! : 0, rows[at - 1]!];
      const ground = index === 0 || used[index]! > pixels.length * wide;
      rows[at] = ground ? index : same(above, index) ? above : same(left, index) ? left : index;
    }
  }
  const head = Buffer.alloc(13);
  head.writeUInt32BE(width);
  head.writeUInt32BE(height, 4);
  head.set([8, 3, 0, 0, 0], 8);
  const file = Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', head),
    chunk('PLTE', Buffer.from(colors.flat())),
    ...(clear ? [chunk('tRNS', Buffer.from([0]))] : []),
    chunk('IDAT', deflateSync(rows, { level: 9, memLevel: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
  return { file, error };
}
