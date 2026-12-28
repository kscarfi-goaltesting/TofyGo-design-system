import { useState } from 'react';
import { page, userEvent } from 'vitest/browser';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { configure } from 'vitest-browser-react/pure';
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
    const root = dialog().element().closest('.ds-overlay')!;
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
    const width = () => dialog().element().closest('.ds-overlay__panel')!.getBoundingClientRect().width;
    await expect.poll(width).toBe(400);
    await update(<Report open size="lg" />);
    await expect.poll(width).toBe(720);
    await page.viewport(390, 700);
    await expect.poll(width).toBe(390);
    await expect.poll(() => dialog().element().closest('.ds-overlay__panel')!.getBoundingClientRect().bottom).toBeCloseTo(700, 0);
  });

  it.each([
    ['klavyeyle açılan pencerenin odağı görünür: halka panelin çevresindedir', 'solid', () => userEvent.tab().then(() => userEvent.keyboard('{Enter}'))],
    ['fareyle açılan pencerede halka yoktur', 'none', () => userEvent.click(page.getByRole('button', { name: 'Delete class' }))],
  ])('%s', async (_name, ring, open) => {
    await render(<Report />, { audience: 'adult' });
    await open();
    await expect.element(dialog()).toBeVisible();
    expect(getComputedStyle(document.querySelector('.ds-overlay__panel')!).outlineStyle).toBe(ring);
  });

  it('silme penceresinde ilk odak zararsız butondadır: hemen basılan Enter silmez', async () => {
    const remove = vi.fn();
    await render(
      <Report
        actions={
          <>
            <Button variant="secondary" onPress={() => {}}>Keep class</Button>
            <Button variant="danger" onPress={remove}>Delete it</Button>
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

  it('kapanırken son göründüğü hâliyle gider: aynı anda temizlenen seçim başlığını değiştirmez', async () => {
    const at = (open: boolean, count: number) => (
      <Dialog open={open} onOpenChange={() => {}} title={`Give a task to ${count} children`} actions={<Button>{`Send to ${count}`}</Button>}>
        {count === 2 && <p>Ada and Ece</p>}
      </Dialog>
    );
    const { update } = await render(at(true, 2), { audience: 'adult' });
    await expect.element(page.getByRole('dialog')).toBeVisible();
    const leaving = document.querySelector('.ds-overlay')!;
    await expect.poll(() => leaving.getAnimations({ subtree: true }).length).toBe(0);
    await update(at(false, 6));
    expect(leaving.hasAttribute('data-exiting')).toBe(true);
    expect(leaving.textContent).toContain('Give a task to 2 children');
    expect(leaving.textContent).toContain('Ada and Ece');
    expect(leaving.textContent).toContain('Send to 2');
    await expect.poll(() => document.querySelector('.ds-overlay')).toBeNull();
    await update(at(true, 6));
    await expect.element(page.getByRole('dialog', { name: 'Give a task to 6 children' })).toBeVisible();
  });

  it('kapanırken ikinci Enter işi yinelemez', async () => {
    const save = vi.fn();
    function Save() {
      const [open, setOpen] = useState(true);
      const finish = () => {
        save();
        setOpen(false);
      };
      return <Dialog open={open} onOpenChange={setOpen} title="Save the class?" actions={<Button onPress={finish}>Save</Button>} />;
    }
    await render(<Save />, { audience: 'adult' });
    const layer = document.querySelector('.ds-overlay')!;
    const moving = () => layer.getAnimations({ subtree: true });
    await expect.poll(() => moving().length).toBe(0);
    (page.getByRole('button', { name: 'Save' }).element() as HTMLElement).focus();
    // Kapanış, ikinci basış gelene kadar yarıda durur: makinenin hızı sonucu değiştirmez.
    const held = new MutationObserver(() => moving().forEach((motion) => motion.pause()));
    held.observe(layer, { attributes: true, attributeFilter: ['data-exiting'] });
    await userEvent.keyboard('{Enter}');
    await expect.poll(() => layer.hasAttribute('data-exiting')).toBe(true);
    await userEvent.keyboard('{Enter}');
    expect(save).toHaveBeenCalledTimes(1);
    held.disconnect();
    moving().forEach((motion) => motion.play());
    await expect.poll(() => layer.isConnected).toBe(false);
  });

  it('pencere kalkmakta gecikse de ikinci basış butona ulaşmaz', async () => {
    const save = vi.fn();
    const finish = vi.spyOn(Animation.prototype, 'finish').mockImplementation(() => {});
    const still = vi.spyOn(Promise, 'all').mockReturnValue(new Promise(() => {}));
    try {
      const { update } = await render(<Dialog open onOpenChange={() => {}} title="Save the class?" actions={<Button onPress={save}>Save</Button>} />, { audience: 'adult' });
      (page.getByRole('button', { name: 'Save' }).element() as HTMLElement).focus();
      await update(<Dialog open={false} onOpenChange={() => {}} title="Save the class?" actions={<Button onPress={save}>Save</Button>} />);
      expect(document.querySelector('.ds-overlay')!.hasAttribute('data-exiting')).toBe(true);
      await userEvent.keyboard('{Enter}{ }');
      expect(document.querySelector('.ds-overlay')).not.toBeNull();
      expect(save).not.toHaveBeenCalled();
    } finally {
      finish.mockRestore();
      still.mockRestore();
    }
  });

  it.each([false, true])('açan satır silinince odak kalan listeye geçer (geliştirme kipi: %s)', async (reactStrictMode) => {
    configure({ reactStrictMode });
    try {
      function Classes() {
        const [rows, setRows] = useState(['Class 4B', 'Class 5A']);
        const [open, setOpen] = useState(false);
        const remove = () => {
          setOpen(false);
          setRows(['Class 5A']);
        };
        return (
          <section data-testid="classes">
            {rows.map((row) => (
              <p key={row}>
                <Button onPress={() => setOpen(true)}>{`Delete ${row}`}</Button>
              </p>
            ))}
            <Dialog open={open} onOpenChange={setOpen} title="Delete Class 4B?" actions={<Button onPress={remove}>Delete it</Button>} />
          </section>
        );
      }
      await render(<Classes />, { audience: 'adult' });
      await userEvent.keyboard('{Tab}{Enter}');
      await expect.element(dialog()).toBeVisible();
      await userEvent.click(page.getByRole('button', { name: 'Delete it' }));
      await expect.element(dialog()).not.toBeInTheDocument();
      await expect.poll(() => document.activeElement?.getAttribute('data-testid')).toBe('classes');
    } finally {
      configure({ reactStrictMode: false });
    }
  });
});
