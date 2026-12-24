import { describe, expect, it } from 'vitest';
import { letterWidth, longestWord, wordScale } from '../src/logic/word-fit.ts';

describe('Kelimenin karta sığması', () => {
  it('en uzun kelimeyi harflerinin eniyle ölçer: ince harf az, geniş harf çok yer tutar', () => {
    expect(longestWord('bbbb')).toBe(4);
    expect(longestWord('illi')).toBeLessThan(3);
    expect(longestWord('mmmm')).toBeGreaterThan(5);
    expect(longestWord('hop merry-go-round')).toBe(longestWord('merry'));
    expect(longestWord('')).toBe(1);
  });

  it('sığan kelime token boyunda kalır, sığmayan sığacağı kadar küçülür', () => {
    expect(wordScale('umbrella', 294, 36)).toBe(1);
    expect(wordScale('umbrella', 294, 72)).toBeCloseTo(294 / (longestWord('umbrella') * letterWidth * 72), 3);
    expect(wordScale('umbrella', 0, 72)).toBe(1);
  });
});
