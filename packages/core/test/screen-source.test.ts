import { character, emblemShape, type HeldPassport } from '@ds/brand';
import { describe, expect, it, vi } from 'vitest';
import { heldPassport, nightPrint, passportParts, type ScreenBox } from '../src/logic/screen-source.ts';

/** Pasaport tutan karakter. Markanın pozunda yoksa da hesap denenir. */
const held: HeldPassport = { aspectRatio: 0.7, x: 0.7, y: 0.6, width: 0.3, height: 0.28, turn: -8, lean: 7, corner: 0.03 };
const brand = vi.hoisted(() => ({ passport: undefined as unknown }));
vi.mock('@ds/brand', async (original) => {
  const all = await original<typeof import('@ds/brand')>();
  return { ...all, character: { name: 'X', get passport() { return brand.passport; } } };
});

const pages = [
  { width: 320, height: 568 },
  { width: 390, height: 844 },
  { width: 844, height: 390 },
  { width: 820, height: 1180 },
  { width: 1920, height: 1080 },
];
const number = (percent: string) => Number.parseFloat(percent) / 100;

describe('karakterin uzattığı pasaport', () => {
  it('pasaport tutmayan karakterde ve poz bulunamayınca yoktur', () => {
    brand.passport = undefined;
    expect(heldPassport({ x: 0, y: 0, width: 100, height: 100 }, pages[0]!)).toBeNull();
    brand.passport = held;
    expect(heldPassport(null, pages[0]!)).toBeNull();
  });

  it.each(pages)('sayfası $width × $height ekranın dört kenarını örter, oranı bozulmaz', (page) => {
    brand.passport = held;
    const book = heldPassport({ x: 10, y: 20, width: 300, height: 300 }, page)!;
    const { left, top, width, height } = passportParts.leaf;
    expect(book.x + number(left) * book.width).toBeLessThanOrEqual(0.01);
    expect(book.y + number(top) * book.height).toBeLessThanOrEqual(0.01);
    expect(book.x + (number(left) + number(width)) * book.width).toBeGreaterThanOrEqual(page.width - 0.01);
    expect(book.y + (number(top) + number(height)) * book.height).toBeGreaterThanOrEqual(page.height - 0.01);
    expect(book.width / book.height).toBeCloseTo((held.width / held.height) * held.aspectRatio);
  });

  it('pozdaki yerinden ve boyundan başlar: çizim kutusuna ortalanarak sığar', () => {
    brand.passport = held;
    const pose: ScreenBox = { x: 100, y: 200, width: 400, height: 300 };
    const { from, ...book } = heldPassport(pose, pages[1]!)!;
    // 300 px boyundaki çizim 210 px enindedir ve kutunun ortasında durur.
    expect(book.x + book.width / 2 + from.x).toBeCloseTo(100 + 200 + 0.2 * 210);
    expect(book.y + book.height / 2 + from.y).toBeCloseTo(200 + 150 + 0.1 * 300);
    expect(book.width * from.scale).toBeCloseTo(0.3 * 210);
    expect(book.height * from.scale).toBeCloseTo(0.28 * 300);
    expect(from.height).toBeCloseTo(0.28 * 300);
  });
});

describe('gecenin izi', () => {
  const [, , wide = 1, tall = 1] = emblemShape.viewBox.split(' ').map(Number);
  const { core } = emblemShape;

  it('markanın amblemi yoksa yoktur', () => {
    expect(nightPrint({ x: 0, y: 0, width: 80, height: 64 }, pages[1]!, true) === null).toBe(!emblemShape.own);
  });

  it.skipIf(!emblemShape.own).each(pages)('$width × $height ekranda amblemin tam üstünden başlar, dört köşeyi örter', (page) => {
    for (const part of [{ x: 40, y: 300, width: 120, height: (120 * tall) / wide }, { x: 40, y: -900, width: 120, height: (120 * tall) / wide }]) {
      const print = nightPrint(part, page, true)!;
      expect(print.width * print.from).toBeCloseTo(part.width);
      expect(print.x + print.core.x * (1 - print.from)).toBeCloseTo(part.x);
      expect(print.y + print.core.y * (1 - print.from)).toBeCloseTo(part.y);
      const unit = (print.width / wide) * print.to;
      for (const across of [0, page.width]) {
        for (const down of [0, page.height]) {
          expect(Math.hypot((across - print.x - print.core.x) / (core.rx * unit), (down - print.y - print.core.y) / (core.ry * unit))).toBeLessThan(1);
        }
      }
    }
  });

  it.skipIf(!emblemShape.own)('damganın ortasına ondan küçük basar', () => {
    const print = nightPrint({ x: 100, y: 100, width: 200, height: 240 }, pages[1]!, false)!;
    expect(print.width * print.from).toBeCloseTo(100);
    expect(print.x + print.core.x + (print.width / 2 - print.core.x) * print.from).toBeCloseTo(200);
    expect(print.y + print.core.y + (print.height / 2 - print.core.y) * print.from).toBeCloseTo(220);
  });

  it('markanın çekirdeği amblemin içindedir', () => {
    expect(core.cx - core.rx).toBeGreaterThanOrEqual(0);
    expect(core.cx + core.rx).toBeLessThanOrEqual(wide);
    expect(core.cy - core.ry).toBeGreaterThanOrEqual(0);
    expect(core.cy + core.ry).toBeLessThanOrEqual(tall);
    if (character?.passport) expect(character.passport.width).toBeLessThan(1);
  });
});
