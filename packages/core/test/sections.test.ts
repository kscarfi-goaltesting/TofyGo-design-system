import { describe, expect, it } from 'vitest';
import { toggleSection } from '../src/logic/index.ts';

describe('açılan bölümler', () => {
  it('tek bölüm açık kalır, açık olana basınca kapanır', () => {
    expect(toggleSection([], 'a')).toEqual(['a']);
    expect(toggleSection(['a'], 'b')).toEqual(['b']);
    expect(toggleSection(['b'], 'b')).toEqual([]);
  });

  it('`multiple` ile öbürleri açık kalır', () => {
    expect(toggleSection(['a'], 'b', true)).toEqual(['a', 'b']);
    expect(toggleSection(['a', 'b'], 'a', true)).toEqual(['b']);
  });
});
