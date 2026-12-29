import { cities, cityNames } from '@ds/art';
import { describe, expect, it } from 'vitest';
import { cityOf, isDrawnCity } from '../src/logic/city.ts';
import { stampTurn, stampWords } from '../src/logic/stamp.ts';

describe('şehir', () => {
  it('markanın çizdiği şehrin bilgisi olduğu gibi gelir', () => {
    for (const city of cityNames) expect(cityOf(city)).toBe(cities[city]);
  });

  it('çizilmemiş şehrin adı kimliğinden çıkar, ekran düşmez', () => {
    const unknown = 'new-carthage' as (typeof cityNames)[number];
    expect(isDrawnCity(unknown)).toBe(false);
    expect(cityOf(unknown)).toMatchObject({ name: 'New Carthage', nameTr: 'New Carthage' });
    expect(Math.abs(stampTurn(unknown))).toBeLessThanOrEqual(1);
  });

  it('damgaya yazılan ad en büyük duracağı satırlara bölünür, uzun ad küçülür', () => {
    const linesOf = (name: string) => stampWords(name).lines.map(({ text }) => text);
    expect(linesOf('Ankara')).toEqual(['Ankara']);
    expect(linesOf('New Carthage')).toEqual(['New', 'Carthage']);
    expect(linesOf('San Pedro de Atacama')).toEqual(['San', 'Pedro de', 'Atacama']);
    expect(stampWords('Ankara').size).toBeGreaterThan(stampWords('Constantinople').size);
    // Satırlar ortalanır.
    const [first, last] = stampWords('New Carthage').lines;
    expect((first!.y + last!.y) / 2 - stampWords('New Carthage').size * 0.34).toBeCloseTo(200);
  });
});
