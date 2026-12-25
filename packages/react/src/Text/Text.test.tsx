import { textSizes } from '@ds/core';
import { describe, expect, it } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Heading } from '../Heading/Heading.tsx';
import { Text } from './Text.tsx';

const style = (element: Element) => getComputedStyle(element);

describe('Text', () => {
  it('fazla satır kesilir, dili söylenir', async () => {
    const { getByText } = await render(
      <Text lang="en" maxLines={1}>
        Ada packs a map, a blue scarf, two apples and a small bell.
      </Text>,
    );
    const element = getByText(/Ada packs/).element();
    expect(element.getAttribute('lang')).toBe('en');
    expect(element.scrollHeight).toBeGreaterThan(element.clientHeight);
  });

  it('hiçbir yazı 15 px’in, gövde 18 px’in altına inmez', async () => {
    const { getByTestId } = await render(
      textSizes.map((size) => (
        <Text key={size} size={size} testID={size}>
          {size}
        </Text>
      )),
    );
    const sizes = Object.fromEntries(textSizes.map((size) => [size, parseFloat(style(getByTestId(size).element()).fontSize)]));
    expect(Math.min(...Object.values(sizes))).toBe(15);
    expect(sizes.body).toBe(18);
  });

  it('uzun kelime kabını taşırmaz, satır okunur uzunlukta kalır', async () => {
    const { getByTestId } = await render(
      <>
        <div style={{ inlineSize: 160 }}>
          <Text testID="narrow">Supercalifragilisticexpialidocious</Text>
        </div>
        <div style={{ inlineSize: 2000 }}>
          <Text testID="wide">{'A cat says meow. '.repeat(20)}</Text>
        </div>
      </>,
    );
    const narrow = getByTestId('narrow').element();
    expect(narrow.scrollWidth).toBeLessThanOrEqual(narrow.clientWidth);
    expect(getByTestId('wide').element().getBoundingClientRect().width).toBeLessThan(900);
  });

  it('cümlenin içindeki parça çevresinin satırını bozmaz', async () => {
    const { container, getByTestId } = await render(
      <Text>
        She has{' '}
        <Text as="span" strong testID="part">
          a small key
        </Text>
        .
      </Text>,
    );
    expect(style(getByTestId('part').element()).display).toBe('inline');
    expect(container.querySelectorAll('p')).toHaveLength(1);
    await expectNoAxeProblems(container);
  });

  it.each(['question', 'helper'] as const)('%s içindeki parça cümlenin boyundadır, vurgu kalındır', async (size) => {
    const { getByTestId } = await render(
      <Text size={size} testID="sentence">
        Pick the{' '}
        <Text as="span" testID="part">
          red
        </Text>{' '}
        <Text as="span" strong testID="strong">
          umbrella
        </Text>
        .
      </Text>,
    );
    const [sentence, part, strong] = ['sentence', 'part', 'strong'].map((id) => style(getByTestId(id).element()));
    expect([part!.fontSize, part!.lineHeight, part!.fontWeight]).toEqual([sentence!.fontSize, sentence!.lineHeight, sentence!.fontWeight]);
    expect([strong!.fontSize, strong!.lineHeight]).toEqual([sentence!.fontSize, sentence!.lineHeight]);
    expect(Number(strong!.fontWeight)).toBeGreaterThanOrEqual(700);
  });

  it('başlığın içindeki parça başlığın yazısında kalır', async () => {
    const { getByRole, getByTestId } = await render(
      <Heading level={1}>
        Where to{' '}
        <Text as="span" strong testID="part">
          today?
        </Text>
      </Heading>,
    );
    expect(style(getByTestId('part').element()).font).toBe(style(getByRole('heading').element()).font);
  });
});
