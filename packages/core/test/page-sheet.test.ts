import { describe, expect, it } from 'vitest';
import { cardsOnSheet, cardWord, firstCards, firstLines, lineTop, sheet, sheetRules, sheetsFor, wordOnSheet, writingLine } from '../src/index.ts';

/** Yoldaki bütün noktalar: `M`, `H`, `V` ve yayın bittiği yerler. */
const points = (path: string) => [...path.matchAll(/M([\d.]+) ([\d.]+)|([HV])([\d.]+)/g)].map(([, x, y, axis, to]) => (axis === 'H' ? [Number(to), 0] : axis === 'V' ? [0, Number(to)] : [Number(x), Number(y)]));

describe('basılacak kâğıdın ölçüsü', () => {
  it('kâğıt altı karta kesilir: az kelimede boş yer kart olarak kalır, fazlası öbür sayfadadır', () => {
    const cards = ['map', 'bread', 'seal'].map((text) => ({ text }));
    expect(firstCards({ kind: 'cards', cards })).toEqual([...cards, undefined, undefined, undefined]);
    expect(firstCards({ kind: 'cards', cards: [...cards, ...cards, ...cards] })).toHaveLength(cardsOnSheet);
    expect([0, 1, 6, 7, 12, 13].map(sheetsFor)).toEqual([1, 1, 1, 2, 2, 3]);
  });

  it('uzun kelime kartına sığacak kadar küçülür, kısa kelime büyümez', () => {
    expect(cardWord('map', true)).toBe(16);
    expect(cardWord('sea', false)).toBe(20);
    expect(cardWord('umbrella', true)).toBeLessThan(16);
    // İki kelimede en uzunu ölçülür: aralarından alt satıra inilir.
    expect(wordOnSheet('ice cream', 40, 100)).toBe(wordOnSheet('cream', 40, 100));
  });

  it.each(['cards', 'lines', 'rounds'] as const)('%s: bütün çizgiler kâğıdın basılan yerindedir', (kind) => {
    const { cut, line } = sheetRules(kind);
    for (const [x = 0, y = 0] of points(cut + line)) {
      expect(x).toBeLessThanOrEqual(sheet.width - sheet.edge);
      expect(y).toBeLessThanOrEqual(sheet.height - sheet.edge);
    }
    expect(cut).not.toBe('');
  });

  it('her harfin iki çizgisi ve ortada kesik çizgisi vardır; satırlar birbirine değmez', () => {
    const { cut, line } = sheetRules('lines');
    expect([cut, line].map((path) => path.split('M').length - 1)).toEqual([writingLine.count, writingLine.count * 2]);
    expect(lineTop(1) - lineTop(0)).toBeGreaterThan(writingLine.tall);
    expect(firstLines({ kind: 'lines', letters: ['Aa', 'Bb', 'Cc', 'Dd', 'Ee', 'Ff'] })).toHaveLength(writingLine.count);
  });
});
