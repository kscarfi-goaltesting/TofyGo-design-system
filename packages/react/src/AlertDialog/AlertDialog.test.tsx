import { useState } from 'react';
import { page, userEvent } from 'vitest/browser';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, layerSettled, render } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { List, ListItem } from '../ListItem/ListItem.tsx';
import { OverlayPreview } from '../OverlayPreview/OverlayPreview.tsx';
import { AlertDialog, type AlertDialogProps } from './AlertDialog.tsx';

const onOpenChange = vi.fn();
function Page(props: Partial<AlertDialogProps>) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onPress={() => setOpen(true)}>Open</Button>
      <AlertDialog
        open={open}
        onOpenChange={(next) => {
          onOpenChange(next);
          setOpen(next);
        }}
        title="Delete Class 4B?"
        description="Its reports are deleted too."
        confirmLabel="Delete class"
        onConfirm={() => {}}
        {...props}
      />
    </>
  );
}
const window = () => page.getByRole('alertdialog', { name: 'Delete Class 4B?' });
const cancel = () => page.getByRole('button', { name: 'Cancel' });
const confirm = () => page.getByRole('button', { name: 'Delete class' });
const failure = () => document.querySelector('.ds-alert-dialog__failed');
/** Dışarıdan bitirilen iş. */
const task = () => {
  let done = () => {};
  let fail = (_reason: Error) => {};
  const run = vi.fn(() => new Promise<void>((resolve, reject) => ([done, fail] = [resolve, reject])));
  return { run, done: () => done(), fail: () => fail(new Error('Bağlantı yok')) };
};
const adult = { audience: 'adult' } as const;

describe('AlertDialog', () => {
  beforeEach(() => page.viewport(1024, 768));
  afterEach(async () => {
    vi.clearAllMocks();
    vi.restoreAllMocks();
    await page.viewport(414, 896);
  });

  it.each(['danger', 'default'] as const)('%s tonunda ilk odak vazgeçtedir, Escape kapatır ve odak açan butona döner', async (tone) => {
    const remove = vi.fn();
    const { getByRole } = await render(<Page tone={tone} onConfirm={remove} />, adult);
    await userEvent.keyboard('{Tab}{Enter}');
    await expect.element(window()).toHaveAccessibleDescription('Its reports are deleted too.');
    await expect.element(cancel()).toHaveFocus();
    expect(page.getByRole('button', { name: 'Close' }).elements()).toHaveLength(0);
    await userEvent.keyboard('{Escape}');
    await expect.element(window()).not.toBeInTheDocument();
    await expect.element(getByRole('button', { name: 'Open' })).toHaveFocus();
    expect(remove).not.toHaveBeenCalled();
  });

  it('silineceklerin listesi açıklamayla birlikte okunur: listenin adı satırların yerine geçmez', async () => {
    const goes = (
      <List label="What is deleted">
        <ListItem title="12 reports" />
        <ListItem title="3 word lists" />
      </List>
    );
    await render(<Page>{goes}</Page>, adult);
    await userEvent.keyboard('{Tab}{Enter}');
    await expect.element(window()).toHaveAccessibleDescription('Its reports are deleted too. 12 reports 3 word lists');
    await expect.element(cancel()).toHaveFocus();
    await expectNoAxeProblems(document.body);
  });

  it('dışarıya dokunmak kapatmaz, erişilebilirlik sorunu yok', async () => {
    await render(<Page />, adult);
    await userEvent.keyboard('{Tab}{Enter}');
    await expect.element(window()).toBeVisible();
    await userEvent.click(document.body, { position: { x: 20, y: 20 }, force: true });
    await expect.element(window()).toBeVisible();
    expect(onOpenChange).not.toHaveBeenCalled();
    await expectNoAxeProblems(document.body);
  });

  it('onay işi bir kez yapar ve kapatır, geri alınamayan işin anını ister', async () => {
    const remove = vi.fn();
    const { getByRole, play } = await render(<Page onConfirm={remove} />, adult);
    await userEvent.click(getByRole('button', { name: 'Open' }));
    play.mockClear();
    const button = confirm().element() as HTMLButtonElement;
    button.click();
    expect(play.mock.calls).toEqual([['danger']]);
    // Pencere kapanırken gelen ikinci basış.
    await new Promise(requestAnimationFrame);
    button.click();
    await expect.element(window()).not.toBeInTheDocument();
    expect(remove).toHaveBeenCalledOnce();
  });

  it('iş sürerken ne Escape ne vazgeç ne ikinci basış çalışır, bitince kapanır', async () => {
    const { run, done } = task();
    const { getByRole } = await render(<Page onConfirm={run} />, adult);
    await userEvent.click(getByRole('button', { name: 'Open' }));
    await userEvent.click(confirm());
    await expect.element(confirm()).toHaveAttribute('aria-disabled', 'true');
    await expect.element(cancel()).toHaveAttribute('aria-disabled', 'true');
    await expect.element(confirm()).toHaveFocus();
    (confirm().element() as HTMLButtonElement).click();
    (cancel().element() as HTMLButtonElement).click();
    await userEvent.keyboard('{Escape}');
    expect(run).toHaveBeenCalledOnce();
    expect(onOpenChange).not.toHaveBeenCalled();
    done();
    await expect.element(window()).not.toBeInTheDocument();
    expect(onOpenChange.mock.calls).toEqual([[false]]);
  });

  it('silinen şeyin butonu da kalktıysa odak onun durduğu yerde kalır', async () => {
    function Map() {
      const [open, setOpen] = useState(false);
      const [gone, setGone] = useState(false);
      return (
        <>
          <Button>Before</Button>
          <section aria-label="Map">{gone ? <p>The map is deleted.</p> : <Button onPress={() => setOpen(true)}>Delete the map</Button>}</section>
          <Button>After</Button>
          <AlertDialog open={open} onOpenChange={setOpen} title="Delete the map?" description="The stamps on it go too." confirmLabel="Delete it" onConfirm={() => setGone(true)} />
        </>
      );
    }
    const { getByRole } = await render(<Map />, adult);
    await userEvent.keyboard('{Tab}{Tab}{Enter}');
    await expect.element(cancel()).toHaveFocus();
    await userEvent.keyboard('{Tab}{Enter}');
    const place = getByRole('region', { name: 'Map' });
    await expect.element(place).toHaveFocus();
    expect(getComputedStyle(place.element()).outlineStyle).toBe('none');
    await userEvent.keyboard('{Tab}');
    await expect.element(getByRole('button', { name: 'After' })).toHaveFocus();
    expect(place.element().getAttributeNames()).toEqual(['aria-label', 'style']);
  });

  it('iş yapılamazsa açık kalır, cümleyi okutur ve yeniden denenir; denerken butonlar yerinden oynamaz', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const { run, done, fail } = task();
    const { getByRole } = await render(<Page onConfirm={run} />, adult);
    await userEvent.click(getByRole('button', { name: 'Open' }));
    await userEvent.click(confirm());
    fail();
    await expect.element(page.getByRole('alert')).toHaveTextContent('It did not work. Try again.');
    expect(failure()).toHaveTextContent('It did not work. Try again.');
    await layerSettled();
    const place = () => confirm().element().getBoundingClientRect().top;
    const before = place();
    await userEvent.click(confirm());
    expect(getComputedStyle(failure()!).visibility).toBe('hidden');
    expect(place()).toBeCloseTo(before, 0);
    expect(run).toHaveBeenCalledTimes(2);
    done();
    await expect.element(window()).not.toBeInTheDocument();
    // Sonraki açılışta eski hata yoktur.
    await userEvent.click(getByRole('button', { name: 'Open' }));
    await expect.element(window()).toBeVisible();
    expect(failure()).toBeNull();
  });

  it('butonlar sığarsa yan yanadır, sığmazsa vazgeç en altta kalır', async () => {
    await page.viewport(390, 700);
    const { update } = await render(<Page open />, adult);
    const top = (button: ReturnType<typeof cancel>) => button.element().getBoundingClientRect().top;
    await layerSettled();
    expect(top(cancel())).toBe(top(confirm()));
    await update(<Page open confirmLabel="Delete class with all of its reports" />);
    expect(top(cancel())).toBeGreaterThan(top(page.getByRole('button', { name: 'Delete class with all of its reports' })));
  });

  it('çocuk ekranında geliştiriciyi uyarır; belgede yerinde çizilir', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const { getByRole } = await render(
      <OverlayPreview>
        <AlertDialog open tone="default" onOpenChange={onOpenChange} title="Send the report now?" description="Parents get it today." confirmLabel="Send report" onConfirm={() => {}} />
      </OverlayPreview>,
    );
    await expect.element(getByRole('group', { name: 'Send the report now?' })).toBeVisible();
    expect(warn.mock.calls.flat().join(' ')).toContain('AlertDialog');
  });
});
