import { surfaceTones } from '@tofygo/core';
import { describe, expect, it } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { Heading } from '../Heading/Heading.tsx';
import { Text } from '../Text/Text.tsx';
import { Surface } from './Surface.tsx';

describe('Surface', () => {
  it.each(['light', 'dark'] as const)('%s temada on tonun hepsinde yazı ve buton okunur', async (theme) => {
    const { container } = await render(
      surfaceTones.map((tone) => (
        <Surface key={tone} tone={tone} paw="top-right">
          <Heading level={2}>{tone}</Heading>
          <Text>Twenty-three days on the road.</Text>
          <Text tone="soft">You can change it later.</Text>
          <Button variant="quiet">Skip</Button>
          <Button variant="secondary">Listen</Button>
        </Surface>
      )),
      { theme },
    );
    await expectNoAxeProblems(container);
  });

  it('en yakın yüzey kazanır: koyu yüzeydeki açık yüzey açık temadadır', async () => {
    const { getByTestId } = await render(
      <Surface tone="night">
        <Text testID="on-night">night</Text>
        <Surface tone="street-light">
          <Text testID="on-yellow">yellow</Text>
        </Surface>
      </Surface>,
    );
    expect(getComputedStyle(getByTestId('on-night').element()).color).toBe('rgb(247, 245, 255)');
    expect(getComputedStyle(getByTestId('on-yellow').element()).color).toBe('rgb(58, 36, 98)');
  });
});
