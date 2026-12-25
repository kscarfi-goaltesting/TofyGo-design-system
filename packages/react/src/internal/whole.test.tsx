import { letterWidth, longestWord, titleLetterWidth } from '@ds/core';
import { describe, expect, it } from 'vitest';
import { render } from '../../test/render.tsx';
import { Heading } from '../Heading/Heading.tsx';
import { Text } from '../Text/Text.tsx';
import { Whole } from './whole.tsx';

const words = ['Flashcards', 'Continue', 'umbrella', 'swimming', 'woman', 'December', 'Wednesday', 'Istanbul', 'İstanbul', 'Çarşamba', 'Kahramanmaraş', 'illustration', 'WORLD', 'MMM', 'QOQ', 'bdpq', 'fit', '2026', '100,000', 'child’s'];

describe('Kelimesi bölünmeyen yazı', () => {
  it.each([
    ['başlık yazısında', () => <Heading level={2}>a</Heading>, titleLetterWidth],
    ['kalın yazıda', () => <Text strong>a</Text>, letterWidth],
  ] as const)('%s hesaplanan en, tarayıcının ölçtüğünden az değildir; kısa kelime dışında en çok üçte bir fazladır', async (_, sample, letter) => {
    const { container } = await render(sample());
    const font = getComputedStyle(container.querySelector('.ds-heading, .ds-text')!);
    const measure = document.createElement('canvas').getContext('2d')!;
    measure.font = `${font.fontWeight} 100px ${font.fontFamily}`;
    await document.fonts.load(measure.font, words.join(''));
    const wrong = words
      .map((word) => ({ word, ratio: (longestWord(word) * letter * 100) / measure.measureText(word).width }))
      // Öbeğin eni iki yazının büyüğünden gelir: başlığı metninden çok farklı olan markada pay üçte bire çıkar.
      // Üç ince harfli kelimenin payı fontla değişir ve hiçbir kutuyu doldurmaz.
      .filter(({ word, ratio }) => ratio < 1.005 || (word.length > 3 && ratio > 4 / 3));
    expect(wrong).toEqual([]);
  });

  it('sığan yazı kendi boyunda kalır, sığmayan küçülür ama 15 px altına inmez', async () => {
    const at = async (width: number) => {
      const { container } = await render(
        <div style={{ containerType: 'inline-size', width, fontSize: 20 }}>
          <Whole>umbrella</Whole>
        </div>,
      );
      return Number.parseFloat(getComputedStyle(container.querySelector('.ds-whole')!).fontSize);
    };
    expect(await at(200)).toBe(20);
    expect(await at(85)).toBeLessThan(20);
    expect(await at(40)).toBe(15);
  });

  it('içinde yazıdan başka parça varsa ölçülmez', async () => {
    const { container } = await render(
      <Whole>
        <b>Read</b>
      </Whole>,
    );
    expect(container.querySelector('.ds-whole')).toBeNull();
  });
});
