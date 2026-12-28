import { describe, expect, it } from 'vitest';
import { partAt, partEnds } from '../src/index.ts';

const parts = ['um', 'brel', 'la'];

describe('kelimenin parçaları', () => {
  it('süre verilmeyince kayıt harf sayısına bölünür', () => {
    expect(partEnds(parts, 0.8).map((end) => +end.toFixed(3))).toEqual([0.2, 0.6, 0.8]);
  });

  it('süre verilince o kullanılır, sayısı tutmayan sayılmaz', () => {
    expect(partEnds(parts, 0.8, [0.25, 0.25, 0.5])).toEqual([0.25, 0.5, 1]);
    expect(partEnds(parts, 0.8, [0.25, 0.25])).toEqual(partEnds(parts, 0.8));
  });

  it('sınırda sıradaki parça başlar, kaydın sonundaki sessizlik son parçanındır', () => {
    const ends = [0.25, 0.5, 1];
    expect([0, 0.24, 0.25, 0.6, 1, 4].map((position) => partAt(ends, position))).toEqual([0, 0, 1, 2, 2, 2]);
  });
});
