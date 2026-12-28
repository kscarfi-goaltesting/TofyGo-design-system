/**
 * Kare kod üretici: ISO/IEC 18004, bayt kipi, 1-20. sürüm. Dış kitaplık yoktur; ürettiği kod testte ayrı bir okuyucuyla geri okunur.
 */

/** Hata payı. `M` kodun %15'i, `Q` %25'i kirlense de okunur. */
export const qrLevels = ['M', 'Q'] as const;
export type QrLevel = (typeof qrLevels)[number];

/** Kod: kenardaki kare sayısı ve koyu kareler. */
export interface QrCode {
  size: number;
  isDark: (x: number, y: number) => boolean;
}

// Sürüme göre: öbek başına düzeltme baytı ve öbek sayısı.
const correction: Readonly<Record<QrLevel, { bytes: readonly number[]; blocks: readonly number[]; bits: number }>> = {
  M: { bytes: [10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26], blocks: [1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16], bits: 0 },
  Q: { bytes: [13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30], blocks: [1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20], bits: 3 },
};
const versions = correction.M.bytes.length;

/** Desenlerden sonra veriye kalan bayt. */
function roomOf(version: number): number {
  let bits = (16 * version + 128) * version + 64;
  if (version >= 2) {
    const count = Math.floor(version / 7) + 2;
    bits -= (25 * count - 10) * count - 55;
    if (version >= 7) bits -= 36;
  }
  return Math.floor(bits / 8);
}

/** Yazıya kalan bayt. */
function capacity(version: number, level: QrLevel): number {
  const { bytes, blocks } = correction[level];
  return roomOf(version) - bytes[version - 1]! * blocks[version - 1]!;
}

// GF(256), taban 0x11D.
const multiply = (a: number, b: number): number => {
  let product = 0;
  for (let bit = 7; bit >= 0; bit -= 1) {
    product = (product << 1) ^ ((product >>> 7) * 0x11d);
    product ^= ((b >>> bit) & 1) * a;
  }
  return product;
};

function divisorOf(degree: number): number[] {
  const result = [...new Array<number>(degree - 1).fill(0), 1];
  let root = 1;
  for (let turn = 0; turn < degree; turn += 1) {
    for (let index = 0; index < degree; index += 1) {
      result[index] = multiply(result[index]!, root);
      if (index + 1 < degree) result[index]! ^= result[index + 1]!;
    }
    root = multiply(root, 2);
  }
  return result;
}

function remainderOf(data: readonly number[], divisor: readonly number[]): number[] {
  const result = divisor.map(() => 0);
  for (const byte of data) {
    const factor = byte ^ result.shift()!;
    result.push(0);
    divisor.forEach((part, index) => {
      result[index]! ^= multiply(part, factor);
    });
  }
  return result;
}

const utf8 = (text: string): number[] => {
  const bytes: number[] = [];
  for (const letter of text) {
    const point = letter.codePointAt(0)!;
    if (point < 0x80) bytes.push(point);
    else if (point < 0x800) bytes.push(0xc0 | (point >> 6), 0x80 | (point & 63));
    else if (point < 0x10000) bytes.push(0xe0 | (point >> 12), 0x80 | ((point >> 6) & 63), 0x80 | (point & 63));
    else bytes.push(0xf0 | (point >> 18), 0x80 | ((point >> 12) & 63), 0x80 | ((point >> 6) & 63), 0x80 | (point & 63));
  }
  return bytes;
};

/** Yazıyı baytlara, düzeltme payına ve öbeklere böler. */
function codewords(text: readonly number[], version: number, level: QrLevel): number[] {
  const bits: number[] = [];
  const put = (value: number, length: number) => {
    for (let index = length - 1; index >= 0; index -= 1) bits.push((value >>> index) & 1);
  };
  const room = capacity(version, level) * 8;
  put(4, 4);
  put(text.length, version < 10 ? 8 : 16);
  for (const byte of text) put(byte, 8);
  put(0, Math.min(4, room - bits.length));
  put(0, (8 - (bits.length % 8)) % 8);
  for (let pad = 0xec; bits.length < room; pad ^= 0xec ^ 0x11) put(pad, 8);
  const data = Array.from({ length: bits.length / 8 }, (_, index) => Number.parseInt(bits.slice(index * 8, index * 8 + 8).join(''), 2));

  const parity = correction[level].bytes[version - 1]!;
  const count = correction[level].blocks[version - 1]!;
  const total = roomOf(version);
  const short = count - (total % count);
  const length = Math.floor(total / count) - parity;
  const divisor = divisorOf(parity);
  let at = 0;
  const blocks = Array.from({ length: count }, (_, index) => {
    const part = data.slice(at, (at += length + (index < short ? 0 : 1)));
    return { part, check: remainderOf(part, divisor) };
  });
  const mixed: number[] = [];
  for (let index = 0; index <= length; index += 1) for (const { part } of blocks) if (index < part.length) mixed.push(part[index]!);
  for (let index = 0; index < parity; index += 1) for (const { check } of blocks) mixed.push(check[index]!);
  return mixed;
}

const masks: readonly ((x: number, y: number) => boolean)[] = [
  (x, y) => (x + y) % 2 === 0,
  (_x, y) => y % 2 === 0,
  (x) => x % 3 === 0,
  (x, y) => (x + y) % 3 === 0,
  (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0,
  (x, y) => ((x * y) % 2) + ((x * y) % 3) === 0,
  (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2 === 0,
  (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2 === 0,
];

/** Hizalama karelerinin yeri. */
function alignment(version: number): number[] {
  if (version === 1) return [];
  const count = Math.floor(version / 7) + 2;
  const step = Math.ceil((version * 4 + 4) / (count * 2 - 2)) * 2;
  const result = [6];
  for (let at = version * 4 + 10; result.length < count; at -= step) result.splice(1, 0, at);
  return result;
}

/** Okuyucuyu yanıltan desenlerin cezası: uzun tek renk, blok, köşe karesine benzeyen dizi, dengesizlik. */
function penalty(size: number, dark: (x: number, y: number) => boolean): number {
  let score = 0;
  let filled = 0;
  for (const read of [dark, (x: number, y: number) => dark(y, x)])
    for (let line = 0; line < size; line += 1) {
      let row = '';
      for (let at = 0; at < size; at += 1) row += read(at, line) ? '1' : '0';
      for (const run of row.match(/0{5,}|1{5,}/g) ?? []) score += run.length - 2;
      for (let at = 0; at + 11 <= size; at += 1) if (['10111010000', '00001011101'].includes(row.slice(at, at + 11))) score += 40;
    }
  for (let y = 0; y < size; y += 1)
    for (let x = 0; x < size; x += 1) {
      if (dark(x, y)) filled += 1;
      if (x + 1 < size && y + 1 < size && dark(x, y) === dark(x + 1, y) && dark(x, y) === dark(x, y + 1) && dark(x, y) === dark(x + 1, y + 1)) score += 3;
    }
  return score + Math.floor(Math.abs((filled * 100) / (size * size) - 50) / 5) * 10;
}

/** Yazının kare kodu. Sığmayan yazıda `null`: bağlantı kısaltılmalıdır. */
export function qrCode(text: string, level: QrLevel = 'M'): QrCode | null {
  const bytes = utf8(text);
  const version = Array.from({ length: versions }, (_, index) => index + 1).find((candidate) => capacity(candidate, level) * 8 >= 4 + (candidate < 10 ? 8 : 16) + bytes.length * 8);
  if (version === undefined) return null;
  const size = version * 4 + 17;
  const dark = new Uint8Array(size * size);
  const fixed = new Uint8Array(size * size);
  const set = (x: number, y: number, on: boolean) => {
    dark[y * size + x] = on ? 1 : 0;
    fixed[y * size + x] = 1;
  };

  for (let at = 0; at < size; at += 1) {
    set(6, at, at % 2 === 0);
    set(at, 6, at % 2 === 0);
  }
  for (const [cx, cy] of [[3, 3], [size - 4, 3], [3, size - 4]] as const)
    for (let dy = -4; dy <= 4; dy += 1)
      for (let dx = -4; dx <= 4; dx += 1) {
        const ring = Math.max(Math.abs(dx), Math.abs(dy));
        const [x, y] = [cx + dx, cy + dy];
        if (x >= 0 && x < size && y >= 0 && y < size) set(x, y, ring !== 2 && ring !== 4);
      }
  const places = alignment(version);
  const last = places.length - 1;
  places.forEach((cx, column) =>
    places.forEach((cy, row) => {
      if ((column === 0 && row === 0) || (column === 0 && row === last) || (column === last && row === 0)) return;
      for (let dy = -2; dy <= 2; dy += 1) for (let dx = -2; dx <= 2; dx += 1) set(cx + dx, cy + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
    }),
  );
  const drawFormat = (mask: number) => {
    const data = (correction[level].bits << 3) | mask;
    let rest = data;
    for (let turn = 0; turn < 10; turn += 1) rest = (rest << 1) ^ ((rest >>> 9) * 0x537);
    const bits = ((data << 10) | rest) ^ 0x5412;
    const bit = (index: number) => ((bits >>> index) & 1) === 1;
    for (let index = 0; index <= 5; index += 1) set(8, index, bit(index));
    set(8, 7, bit(6));
    set(8, 8, bit(7));
    set(7, 8, bit(8));
    for (let index = 9; index < 15; index += 1) set(14 - index, 8, bit(index));
    for (let index = 0; index < 8; index += 1) set(size - 1 - index, 8, bit(index));
    for (let index = 8; index < 15; index += 1) set(8, size - 15 + index, bit(index));
    set(8, size - 8, true);
  };
  drawFormat(0);
  if (version >= 7) {
    let rest = version;
    for (let turn = 0; turn < 12; turn += 1) rest = (rest << 1) ^ ((rest >>> 11) * 0x1f25);
    const bits = (version << 12) | rest;
    for (let index = 0; index < 18; index += 1) {
      const [a, b] = [size - 11 + (index % 3), Math.floor(index / 3)];
      const on = ((bits >>> index) & 1) === 1;
      set(a, b, on);
      set(b, a, on);
    }
  }

  const words = codewords(bytes, version, level);
  let at = 0;
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let step = 0; step < size; step += 1)
      for (const x of [right, right - 1]) {
        const y = ((right + 1) & 2) === 0 ? size - 1 - step : step;
        if (fixed[y * size + x] || at >= words.length * 8) continue;
        dark[y * size + x] = (words[at >>> 3]! >>> (7 - (at & 7))) & 1;
        at += 1;
      }
  }

  const withMask = (mask: number) => (x: number, y: number) => (dark[y * size + x] === 1) !== (!fixed[y * size + x] && masks[mask]!(x, y));
  let best = 0;
  let least = Number.POSITIVE_INFINITY;
  masks.forEach((_, mask) => {
    drawFormat(mask);
    const score = penalty(size, withMask(mask));
    if (score < least) [best, least] = [mask, score];
  });
  drawFormat(best);
  return { size, isDark: withMask(best) };
}

/** Kodun çevresindeki boş kareler. Standart en az dört ister, azında telefon kodun nerede bittiğini bulamaz. */
const QUIET = 4;
/** Çizim alanı: kod ve kenar payı. */
export const qrView = ({ size }: QrCode): string => `${-QUIET} ${-QUIET} ${size + 2 * QUIET} ${size + 2 * QUIET}`;

/** Köşe karesi: yuvarlak halka, içinde yuvarlak kare. Ortasından geçen 1:1:3:1:1 oranı bozulmaz, okuyucu kodu bu orandan bulur. */
const corner =
  'm2 0h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2zm0 1a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1zm1 1h1a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-1a1 1 0 0 1 1-1z';
/** Üç köşe karesinin yolu. */
export const qrCorners = ({ size }: QrCode): string => ['0 0', `${size - 7} 0`, `0 ${size - 7}`].map((at) => `M${at}${corner}`).join('');

/** Koyu karelerin tek SVG yolu; yan yana olanlar tek dikdörtgendir. Üç köşe karesi `skipCorners` ile dışarıda kalır, bileşen onları markanın köşesiyle çizer. */
export function qrPath({ size, isDark }: QrCode, { skipCorners = false }: { skipCorners?: boolean | undefined } = {}): string {
  const inCorner = (x: number, y: number) => skipCorners && ((x < 7 && y < 7) || (x >= size - 7 && y < 7) || (x < 7 && y >= size - 7));
  let path = '';
  for (let y = 0; y < size; y += 1)
    for (let x = 0; x < size; x += 1) {
      if (!isDark(x, y) || inCorner(x, y)) continue;
      const start = x;
      while (x + 1 < size && isDark(x + 1, y) && !inCorner(x + 1, y)) x += 1;
      path += `M${start} ${y}h${x - start + 1}v1H${start}z`;
    }
  return path;
}
