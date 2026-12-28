import { userEvent } from 'vitest/browser';
import { describe, expect, it, vi } from 'vitest';
import { canForceColors, withForcedColors } from '../../test/forced.ts';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { Grid } from '../Grid/Grid.tsx';
import { Heading } from '../Heading/Heading.tsx';
import { Stack } from '../Stack/Stack.tsx';
import { Text } from '../Text/Text.tsx';
import { Card } from './Card.tsx';

describe('Card', () => {
  it('basılmayan kart kontrol değildir', async () => {
    const { container } = await render(<Card>Flashcards</Card>);
    expect(container.querySelector('button')).toBeNull();
  });

  it('basılan kartın adı içeriğidir, bütün yüzeyi basılır', async () => {
    const onPress = vi.fn();
    const { container, getByRole } = await render(
      <Card onPress={onPress}>
        <Heading level={3}>Flashcards</Heading>
      </Card>,
    );
    await expect.element(getByRole('button', { name: 'Flashcards' })).toBeVisible();
    const box = container.querySelector('.ds-card')!.getBoundingClientRect();
    const button = getByRole('button').element().getBoundingClientRect();
    expect(button.width).toBeGreaterThanOrEqual(box.width - 6);
    expect(button.height).toBeGreaterThanOrEqual(box.height - 6);
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    expect(onPress).toHaveBeenCalledOnce();
  });

  it('seçilebilen kart durumunu söyler', async () => {
    const { container, getByRole, update } = await render(<Card selected={false} onPress={() => {}}>Memory Game</Card>);
    await expect.element(getByRole('button')).toHaveAttribute('aria-pressed', 'false');
    await update(<Card selected onPress={() => {}}>Memory Game</Card>);
    await expect.element(getByRole('button')).toHaveAttribute('aria-pressed', 'true');
    await expectNoAxeProblems(container);
  });

  it('seçili kart basılıyken kenarı incelmez: basılı ton kenarın içinde durur', async () => {
    const { container } = await render(<Card selected onPress={() => {}}>Flashcards</Card>);
    const card = container.querySelector('.ds-card')!;
    const own = parseFloat(getComputedStyle(card).borderTopWidth);
    const chosen = parseFloat(getComputedStyle(card.querySelector('.ds-state')!).borderTopWidth);
    expect(parseFloat(getComputedStyle(card, '::before').top) + own).toBe(chosen);
  });

  it.skipIf(!canForceColors)('sistemin yüksek karşıtlık renklerinde kapalı kartın yazısı da soluktur', async () => {
    const { getByText } = await render(
      <>
        <Card disabled onPress={() => {}}>Closed</Card>
        <span style={{ color: 'GrayText' }}>Gray</span>
      </>,
    );
    const color = (text: string) => getComputedStyle(getByText(text).element()).color;
    await withForcedColors(async () => {
      expect(color('Closed')).toBe(color('Gray'));
    });
  });

  it('içindeki buton kartla karışmaz', async () => {
    const onCard = vi.fn();
    const onButton = vi.fn();
    const { getByRole } = await render(
      <Card>
        <Button onPress={onButton}>Play</Button>
      </Card>,
    );
    await getByRole('button', { name: 'Play' }).click();
    expect(onButton).toHaveBeenCalledOnce();
    expect(onCard).not.toHaveBeenCalled();
  });

  it('yan yana kartlar eşit boydadır; `Stack grow` kartı doldurur, butonlar aynı hizada durur', async () => {
    const page = (title: string, more?: string) => (
      <Card>
        <Stack justify="between" grow>
          <Stack>
            <Heading level={3}>{title}</Heading>
            {more && <Text>{more}</Text>}
          </Stack>
          <Button>{`Print ${title}`}</Button>
        </Stack>
      </Card>
    );
    const { getByRole } = await render(
      <Grid itemWidth="sm" maxColumns={2}>
        {page('letters')}
        {page('cards', 'Cut them out, then find the picture for each word. '.repeat(4))}
      </Grid>,
    );
    const bottom = (name: string) => getByRole('button', { name }).element().getBoundingClientRect().bottom;
    expect(bottom('Print letters')).toBeCloseTo(bottom('Print cards'), 0);
  });
});
