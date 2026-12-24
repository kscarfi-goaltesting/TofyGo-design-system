import { badgeSizes, badgeTones } from '@tofygo/core';
import { CheckCircleIcon } from '@tofygo/icons';
import { describe, expect, it } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Stack } from '../Stack/Stack.tsx';
import { Text } from '../Text/Text.tsx';
import { Badge } from './Badge.tsx';

const heights = { sm: 28, md: 32 };

describe('Badge', () => {
  it('durumu kelimeyle söyler, dokunulan bir şey değildir', async () => {
    const { container, getByText } = await render(
      <Badge tone="correct" icon={CheckCircleIcon}>
        Done
      </Badge>,
    );
    await expect.element(getByText('Done')).toBeVisible();
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
    expect(container.querySelector('button, a, [tabindex], [role]')).toBeNull();
  });

  it('iki boy ölçekteki yükseklikte, ikon boyu değiştirmez', async () => {
    const { getByTestId } = await render(
      badgeSizes.flatMap((size) => [
        <Badge key={size} size={size} testID={size}>
          Done
        </Badge>,
        <Badge key={`${size}-icon`} size={size} testID={`${size}-icon`} icon={CheckCircleIcon}>
          Done
        </Badge>,
      ]),
    );
    for (const size of badgeSizes) for (const id of [size, `${size}-icon`]) expect(getByTestId(id).element().getBoundingClientRect().height).toBe(heights[size]);
  });

  it('yan yana dizide kelimeyi bölmez, uzun yazıda kabını aşmaz', async () => {
    const { getByTestId } = await render(
      <div style={{ width: 160 }}>
        <Stack direction="horizontal">
          <Text>A long title that needs all the space it can get</Text>
          <Badge testID="short">Not yet</Badge>
        </Stack>
        <Badge testID="long">Your teacher reads this book with you again</Badge>
      </div>,
    );
    expect(getByTestId('short').element().getBoundingClientRect().height).toBe(heights.md);
    const long = getByTestId('long').element();
    expect(long.getBoundingClientRect().width).toBeLessThanOrEqual(160);
    expect(long.scrollWidth).toBeLessThanOrEqual(long.clientWidth);
    expect(long.getBoundingClientRect().height).toBeGreaterThan(heights.md);
  });

  it.each(['light', 'dark'] as const)('%s temada her ton ve vurgu okunur', async (theme) => {
    const { container } = await render(
      badgeTones.flatMap((tone) => (['subtle', 'strong'] as const).map((emphasis) => (
        <Badge key={tone + emphasis} tone={tone} emphasis={emphasis} icon={CheckCircleIcon}>
          {tone}
        </Badge>
      ))),
      { theme },
    );
    await expectNoAxeProblems(container);
  });
});
