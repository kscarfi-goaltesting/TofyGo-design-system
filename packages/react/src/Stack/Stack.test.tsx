import { page } from 'vitest/browser';
import { afterEach, describe, expect, it } from 'vitest';
import { render } from '../../test/render.tsx';
import { Text } from '../Text/Text.tsx';
import { Stack } from './Stack.tsx';

const style = (element: Element) => getComputedStyle(element);

describe('Stack', () => {
  afterEach(() => page.viewport(390, 800));

  it('kabı daralınca alt alta, genişleyince yan yana durur', async () => {
    const { getByTestId } = await render(
      <Stack horizontalFrom="md" testID="row">
        <Text>a</Text>
        <Text>b</Text>
      </Stack>,
    );
    const row = getByTestId('row').element();
    expect(style(row).flexDirection).toBe('column');
    await page.viewport(1024, 768);
    await expect.poll(() => style(row).flexDirection).toBe('row');
  });

  it('boşluklar ölçekten gelir', async () => {
    const gaps = ['none', 'xs', 'sm', 'md', 'lg', 'xl', '2xl'] as const;
    const { getByTestId } = await render(
      gaps.map((gap) => (
        <Stack key={gap} gap={gap} testID={gap}>
          <Text>a</Text>
        </Stack>
      )),
    );
    expect(gaps.map((gap) => parseFloat(style(getByTestId(gap).element()).rowGap))).toEqual([0, 8, 16, 24, 32, 48, 64]);
  });

  it('yan yana dizide uzun yazı sarılır, satırı taşırmaz', async () => {
    const { getByTestId } = await render(
      <div style={{ inlineSize: 240 }}>
        <Stack direction="horizontal" testID="row">
          <Text>Listen to the story</Text>
          <Text>Then say the word that you hear in the last sentence.</Text>
        </Stack>
      </div>,
    );
    const row = getByTestId('row').element();
    expect(row.scrollWidth).toBeLessThanOrEqual(row.clientWidth);
  });

  it('`grow` alan parçalar kalan yeri eşit paylaşır', async () => {
    const { getByTestId } = await render(
      <Stack direction="horizontal">
        <Stack grow testID="first">
          <Text>a</Text>
        </Stack>
        <Stack grow testID="second">
          <Text>a longer line</Text>
        </Stack>
      </Stack>,
    );
    const width = (id: string) => getByTestId(id).element().getBoundingClientRect().width;
    expect(width('first')).toBeCloseTo(width('second'), 0);
  });
});
