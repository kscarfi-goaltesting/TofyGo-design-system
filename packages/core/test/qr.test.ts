import readCode from 'jsqr';
import { describe, expect, it } from 'vitest';
import { qrCode, qrLevels, qrPath, type QrCode } from '../src/logic/index.ts';

/** Kodu dört kare kenar payıyla resme çevirir: okuyucu telefondaki gibi piksellerden okur. */
function photo({ size, isDark }: QrCode, scale = 4) {
  const side = (size + 8) * scale;
  const pixels = new Uint8ClampedArray(side * side * 4).fill(255);
  for (let y = 0; y < side; y += 1)
    for (let x = 0; x < side; x += 1) {
      const [column, row] = [Math.floor(x / scale) - 4, Math.floor(y / scale) - 4];
      if (column < 0 || row < 0 || column >= size || row >= size || !isDark(column, row)) continue;
      pixels.fill(0, (y * side + x) * 4, (y * side + x) * 4 + 3);
    }
  return { pixels, side };
}
const read = (code: QrCode) => {
  const { pixels, side } = photo(code);
  return readCode(pixels, side, side)?.data;
};

describe('kare kod', () => {
  it.each(qrLevels)('%s: her uzunlukta yazı ayrı bir okuyucuyla aynen geri okunur', (level) => {
    const link = 'https://example.com/join/4A?code=RIVER-27&from=poster&';
    for (const length of [1, 8, 17, 30, 54, 90, 130, 180, 230, 300, 380]) {
      const text = link.repeat(8).slice(0, length);
      const code = qrCode(text, level);
      expect(code, `${length} harf sığmadı`).not.toBeNull();
      expect(read(code!), `${length} harf`).toBe(text);
    }
  });

  it('Türkçe harfler ve işaretler bozulmaz', () => {
    expect(read(qrCode('Sınıf 4A: ığüşöç İĞÜŞÖÇ “kod”')!)).toBe('Sınıf 4A: ığüşöç İĞÜŞÖÇ “kod”');
  });

  it('kirlenen kod yine okunur: Q payında karelerin yüzde on ikisi örtülür', () => {
    const text = 'https://example.com/join/4A';
    const code = qrCode(text, 'Q')!;
    const from = Math.floor(code.size / 2) - 4;
    const covered = (x: number, y: number) => x >= from && x < from + 9 && y >= from && y < from + 9;
    expect(read({ size: code.size, isDark: (x, y) => !covered(x, y) && code.isDark(x, y) })).toBe(text);
  });

  it('sığmayan yazıda kod yoktur', () => {
    expect(qrCode('a'.repeat(666), 'M')).not.toBeNull();
    expect(qrCode('a'.repeat(667), 'M')).toBeNull();
    expect(qrCode('a'.repeat(483), 'Q')).toBeNull();
  });

  it('yol koyu kareleri birebir çizer, köşe kareleri istenince dışarıda kalır', () => {
    const code = qrCode('https://example.com')!;
    const painted = (path: string) => {
      const cells = new Set<string>();
      for (const [, x, y, width] of path.matchAll(/M(\d+) (\d+)h(\d+)v1H\1z/g)) for (let step = 0; step < Number(width); step += 1) cells.add(`${Number(x) + step},${y}`);
      return cells;
    };
    const dark: string[] = [];
    for (let y = 0; y < code.size; y += 1) for (let x = 0; x < code.size; x += 1) if (code.isDark(x, y)) dark.push(`${x},${y}`);
    expect([...painted(qrPath(code))].sort()).toEqual([...dark].sort());
    const last = code.size - 7;
    const inCorner = (cell: string) => {
      const [x = 0, y = 0] = cell.split(',').map(Number);
      return (x < 7 && y < 7) || (x >= last && y < 7) || (x < 7 && y >= last);
    };
    expect([...painted(qrPath(code, { skipCorners: true }))].sort()).toEqual(dark.filter((cell) => !inCorner(cell)).sort());
  });
});
