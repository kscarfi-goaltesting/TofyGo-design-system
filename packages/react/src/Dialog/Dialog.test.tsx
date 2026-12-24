import { useState } from 'react';
import { page, userEvent } from 'vitest/browser';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { Dialog, type DialogProps } from './Dialog.tsx';

const onOpenChange = vi.fn();
function Report(props: Partial<DialogProps>) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onPress={() => setOpen(true)}>Delete class</Button>
      <Dialog
        open={open}
        onOpenChange={(next) => {
          onOpenChange(next);
          setOpen(next);
        }}
        title="Delete Class 4B?"
        description="Its reports are deleted too."
        actions={<Button onPress={() => setOpen(false)}>Keep class</Button>}
        {...props}
      />
    </>
  );
}
const dialog = () => page.getByRole('dialog', { name: 'Delete Class 4B?' });

describe('Dialog', () => {
  beforeEach(() => page.viewport(1024, 768));
  afterEach(async () => {
    vi.clearAllMocks();
    await page.viewport(414, 896);
  });

  it('klavyeyle açılınca odak beklemeden pencereye geçer, Escape kapatır ve odak döner', async () => {
    const { getByRole } = await render(<Report />, { audience: 'adult' });
    const button = getByRole('button', { name: 'Delete class' });
    await userEvent.keyboard('{Tab}{Enter}');
    expect(document.activeElement?.closest('[role=dialog]')).not.toBeNull();
    await expect.element(dialog()).toHaveAccessibleDescription('Its reports are deleted too.');
    await userEvent.keyboard('{Escape}');
    await expect.element(dialog()).not.toBeInTheDocument();
    await expect.element(button).toHaveFocus();
    expect(onOpenChange).toHaveBeenLastCalledWith(false);
  });

  it('odak içeride kalır, arkası okunmaz, erişilebilirlik sorunu yok', async () => {
    const { getByRole } = await render(<Report />, { audience: 'adult' });
    const button = getByRole('button', { name: 'Delete class' }).element();
    await userEvent.click(getByRole('button', { name: 'Delete class' }));
    await expect.element(dialog()).toBeVisible();
    expect(button.closest('[inert]') ?? button.closest('[aria-hidden=true]')).not.toBeNull();
    for (let step = 0; step < 4; step++) {
      await userEvent.keyboard('{Tab}');
      expect(document.activeElement?.closest('[role=dialog]')).not.toBeNull();
    }
    const root = dialog().element().closest('.tg-overlay')!;
    await expect.poll(() => root.getAnimations({ subtree: true }).length).toBe(0);
    await expectNoAxeProblems(document.body);
  });

  it('dışarıya dokunmak kapatır; istenirse kapatmaz', async () => {
    const outside = () => userEvent.click(document.body, { position: { x: 20, y: 20 }, force: true });
    const { getByRole, update } = await render(<Report />, { audience: 'adult' });
    await userEvent.click(getByRole('button', { name: 'Delete class' }));
    await expect.element(dialog()).toBeVisible();
    await outside();
    await expect.element(dialog()).not.toBeInTheDocument();
    await update(<Report closeOnOutsidePress={false} />);
    await userEvent.click(getByRole('button', { name: 'Delete class' }));
    await expect.element(dialog()).toBeVisible();
    await outside();
    await expect.element(dialog()).toBeVisible();
    await userEvent.click(page.getByRole('button', { name: 'Close', exact: true }));
    await expect.element(dialog()).not.toBeInTheDocument();
  });

  it('boylar genişliği değiştirir, dar pencerede alta yaslanır', async () => {
    const { update } = await render(<Report open size="sm" />, { audience: 'adult' });
    const width = () => dialog().element().closest('.tg-overlay__panel')!.getBoundingClientRect().width;
    await expect.poll(width).toBe(400);
    await update(<Report open size="lg" />);
    await expect.poll(width).toBe(720);
    await page.viewport(390, 700);
    await expect.poll(width).toBe(390);
    await expect.poll(() => dialog().element().closest('.tg-overlay__panel')!.getBoundingClientRect().bottom).toBeCloseTo(700, 0);
  });

  it('klavyeyle açılan pencerenin odağı görünür: halka panelin çevresindedir, fareyle açılınca yoktur', async () => {
    const { getByRole } = await render(<Report />, { audience: 'adult' });
    const ring = () => getComputedStyle(document.querySelector('.tg-overlay__panel')!).outlineStyle;
    await userEvent.click(getByRole('button', { name: 'Delete class' }));
    await expect.element(dialog()).toBeVisible();
    expect(ring()).toBe('none');
    await userEvent.keyboard('{Escape}');
    await expect.element(dialog()).not.toBeInTheDocument();
    await userEvent.keyboard('{Enter}');
    await expect.element(dialog()).toBeVisible();
    expect(ring()).toBe('solid');
  });

  it('silme penceresinde ilk odak zararsız butondadır: hemen basılan Enter silmez', async () => {
    const remove = vi.fn();
    await render(
      <Report
        actions={
          <>
            <Button variant="secondary" onPress={() => {}}>Keep class</Button>
            <Button variant="critical" onPress={remove}>Delete it</Button>
          </>
        }
      />,
      { audience: 'adult' },
    );
    await userEvent.keyboard('{Tab}{Enter}');
    await expect.element(page.getByRole('button', { name: 'Keep class' })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    expect(remove).not.toHaveBeenCalled();
  });
});
