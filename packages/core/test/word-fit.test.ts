import { describe, expect, it } from 'vitest';
import { longestWord, wordScale } from '../src/logic/word-fit.ts';

describe('Kelimenin karta sığması', () => {
  it('en uzun kelimenin harflerini sayar', () => {
    expect(longestWord('umbrella')).toBe(8);
    expect(longestWord('ice cream')).toBe(5);
    expect(longestWord('merry-go-round')).toBe(5);
    expect(longestWord('')).toBe(1);
  });

  it('sığan kelime token boyunda kalır, sığmayan sığacağı kadar küçülür', () => {
    expect(wordScale('umbrella', 294, 36)).toBe(1);
    expect(wordScale('umbrella', 294, 72)).toBeCloseTo(0.773, 3);
    expect(wordScale('umbrella', 0, 72)).toBe(1);
  });
});
