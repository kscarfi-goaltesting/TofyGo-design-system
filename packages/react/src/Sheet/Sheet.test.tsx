import { useState } from 'react';
import { page, userEvent } from 'vitest/browser';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { Text } from '../Text/Text.tsx';
import { Sheet, type SheetProps } from './Sheet.tsx';

const onOpenChange = vi.fn();
const words = Array.from({ length: 40 }, (_, index) => `Word ${index + 1}`);
function Words(props: Partial<SheetProps>) {
  const [open, setOpen] = useState(true);
  return (
    <Sheet
      open={open}
      onOpenChange={(next) => {
        onOpenChange(next);
        setOpen(next);
      }}
      title="New words"
      {...props}
    >
      {props.children ?? <Text>suitcase, ticket, map</Text>}
    </Sheet>
  );
}
const sheet = () => page.getByRole('dialog', { name: 'New words' });
const panel = () => sheet().element().closest<HTMLElement>('.ds-overlay__panel')!;
const still = () => expect.poll(() => panel().parentElement!.getAnimations({ subtree: true }).length).toBe(0);

/** Başlığından tutup aşağı çeker. */
async function drag(distance: number, steps = 6) {
  const head = panel().querySelector('.ds-overlay__head')!;
  const box = head.getBoundingClientRect();
  const [x, y] = [box.x + 40, box.y + 12];
  const send = (type: string, dy: number) => head.dispatchEvent(new PointerEvent(type, { bubbles: true, pointerId: 1, pointerType: 'touch', button: 0, clientX: x, clientY: y + dy }));
  head.setPointerCapture = () => {};
  send('pointerdown', 0);
  for (let step = 1; step <= steps; step++) {
    await new Promise((resolve) => setTimeout(resolve, 30));
    send('pointermove', (distance * step) / steps);
  }
  await new Promise((resolve) => setTimeout(resolve, 150));
  send('pointerup', distance);
}

describe('Sheet', () => {
  afterEach(() => vi.clearAllMocks());

  it('alttan gelir, boy en büyük yüksekliği belirler, uzun içerik içeride kayar', async () => {
    const long = words.map((word) => <Text key={word}>{word}</Text>);
    const { update } = await render(<Words size="md">{long}</Words>);
    await expect.element(sheet()).toBeVisible();
    await still();
    expect(panel().getBoundingClientRect().bottom).toBeCloseTo(innerHeight, 0);
    expect(panel().getBoundingClientRect().height).toBeCloseTo(innerHeight / 2, 0);
    await expect.element(page.getByRole('region', { name: 'New words' })).toBeInTheDocument();
    await update(<Words size="lg">{long}</Words>);
    await expect.poll(() => panel().getBoundingClientRect().height).toBeCloseTo(innerHeight * 0.9, 0);
    await update(<Words size="full">{long}</Words>);
    await expect.poll(() => panel().getBoundingClientRect().height).toBeCloseTo(innerHeight, 0);
  });

  it('başlığından çekilince kapanır, az çekilince yerine döner', async () => {
    await render(<Words actions={<Button>Start</Button>} />);
    await expect.element(sheet()).toBeVisible();
    await still();
    await drag(20);
    expect(onOpenChange).not.toHaveBeenCalled();
    await expect.poll(() => getComputedStyle(panel()).transform).toBe('none');
    await drag(panel().offsetHeight / 2);
    expect(onOpenChange).toHaveBeenCalledWith(false);
    await expect.element(sheet()).not.toBeInTheDocument();
  });

  it('Escape kapatır, erişilebilirlik sorunu yok', async () => {
    await render(<Words description="From this trip" />);
    await expect.element(sheet()).toBeVisible();
    await still();
    await expectNoAxeProblems(document.body);
    await userEvent.keyboard('{Escape}');
    await expect.element(sheet()).not.toBeInTheDocument();
  });
});
