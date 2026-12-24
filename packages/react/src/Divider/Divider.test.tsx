import { describe, expect, it } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Card } from '../Card/Card.tsx';
import { Stack } from '../Stack/Stack.tsx';
import { Text } from '../Text/Text.tsx';
import { Divider } from './Divider.tsx';

const box = (container: Element) => container.querySelector('.tg-divider')!.getBoundingClientRect();

describe('Divider', () => {
  it('ekran okuyucu çizgiyi atlar', async () => {
    const { container, getByRole } = await render(
      <Stack>
        <Text>Reading</Text>
        <Divider />
        <Text>Listening</Text>
      </Stack>,
    );
    expect(getByRole('separator').elements()).toHaveLength(0);
    await expectNoAxeProblems(container);
  });

  it('yatay çizgi kabını uçtan uca doldurur, ortalanmış dizide de', async () => {
    const { container, getByTestId } = await render(
      <Card testID="card">
        <Stack align="center">
          <Text>Reading</Text>
          <Divider />
          <Text>Listening</Text>
        </Stack>
      </Card>,
    );
    const card = getByTestId('card').element();
    const inner = card.getBoundingClientRect().width - 2 * parseFloat(getComputedStyle(card).paddingInlineStart);
    expect(box(container)).toMatchObject({ width: inner, height: 2 });
  });

  it('dikey çizgi yan yana dizinin boyunu alır, yazı iki satıra inince birlikte uzar', async () => {
    const row = (word: string) => (
      <Stack direction="horizontal" testID="row">
        <Text>{word}</Text>
        <Divider orientation="vertical" />
        <Text>Listening</Text>
      </Stack>
    );
    const { container, getByTestId, update } = await render(row('Reading'));
    const height = () => getByTestId('row').element().getBoundingClientRect().height;
    expect(box(container)).toMatchObject({ width: 2, height: height() });
    const oneLine = height();
    await update(row('Reading a very long street sign that needs a second line'));
    expect(height()).toBeGreaterThan(oneLine);
    expect(box(container)).toMatchObject({ width: 2, height: height() });
  });
});
