import { page, userEvent } from 'vitest/browser';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { PrinterIcon } from '@tofygo/icons';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Dialog } from '../Dialog/Dialog.tsx';
import { DropdownMenu } from '../DropdownMenu/DropdownMenu.tsx';
import { IconButton } from '../IconButton/IconButton.tsx';
import { Tooltip } from './Tooltip.tsx';

const bubble = () => page.getByRole('tooltip');
const print = vi.fn();
const printer = (
  <Tooltip content="Prints both sides of the page.">
    <IconButton icon={PrinterIcon} label="Print" onPress={print} />
  </Tooltip>
);
const touch = (element: Element, type: string) => element.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, pointerType: 'touch' }));

describe('Tooltip', () => {
  afterEach(() => {
    vi.clearAllMocks();
    // Bir önceki testin açıklaması bir sonrakini beklemeden açtırmasın.
    return userEvent.unhover(document.body);
  });

  it('fareyle durunca açılır, fare balondayken kapanmaz, ayrılınca kapanır', async () => {
    const { getByRole } = await render(printer);
    const button = getByRole('button', { name: 'Print' });
    await expect.element(button).toHaveAccessibleDescription('Prints both sides of the page.');
    await userEvent.hover(button);
    expect(bubble().elements()).toHaveLength(0);
    await expect.element(bubble()).toBeVisible();
    await userEvent.hover(bubble());
    await new Promise((resolve) => setTimeout(resolve, 700));
    await expect.element(bubble()).toBeVisible();
    await userEvent.hover(document.body, { position: { x: 5, y: 700 } });
    await expect.element(bubble()).not.toBeInTheDocument();
  });

  it('klavye odağında hemen açılır, Escape yalnızca onu kapatır', async () => {
    const onOpenChange = vi.fn();
    await render(
      <Dialog open onOpenChange={onOpenChange} title="Class report">
        {printer}
      </Dialog>,
      { audience: 'adult' },
    );
    await userEvent.keyboard('{Tab}{Tab}');
    await expect.element(page.getByRole('button', { name: 'Print' })).toHaveFocus();
    await expect.element(bubble()).toBeVisible();
    await userEvent.keyboard('{Escape}');
    await expect.element(bubble()).not.toBeInTheDocument();
    expect(onOpenChange).not.toHaveBeenCalled();
    await userEvent.keyboard('{Escape}');
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it('parmak basılı kalınca açılır ve butonun işi yapılmaz, kısa dokunuş işi yapar', async () => {
    const { getByRole } = await render(printer);
    const button = getByRole('button', { name: 'Print' }).element() as HTMLButtonElement;
    touch(button, 'pointerdown');
    await expect.element(bubble()).toBeVisible();
    touch(button, 'pointerup');
    button.click();
    expect(print).not.toHaveBeenCalled();
    touch(document.body, 'pointerdown');
    await expect.element(bubble()).not.toBeInTheDocument();
    touch(button, 'pointerdown');
    touch(button, 'pointerup');
    button.click();
    expect(print).toHaveBeenCalledOnce();
  });

  it('butonu yoksa bilgi butonu çizer, dokununca açar ve kapatır', async () => {
    const { getByRole, container } = await render(<Tooltip content="One stamp for each city." />);
    const button = getByRole('button', { name: 'More info' });
    (button.element() as HTMLButtonElement).click();
    await expect.element(bubble()).toHaveTextContent('One stamp for each city.');
    await expect.poll(() => bubble().element().getAnimations().length).toBe(0);
    await expectNoAxeProblems(container);
    (button.element() as HTMLButtonElement).click();
    await expect.element(bubble()).not.toBeInTheDocument();
  });

  it('menü açan butona da açıklama eklenir', async () => {
    await page.viewport(1024, 768);
    const { getByRole } = await render(
      <DropdownMenu
        label="Report"
        items={[{ id: 'print', label: 'Print', onPress: print }]}
        trigger={
          <Tooltip content="Print or send.">
            <IconButton icon={PrinterIcon} label="Report" />
          </Tooltip>
        }
      />,
      { audience: 'adult' },
    );
    const button = getByRole('button', { name: 'Report' });
    await expect.element(button).toHaveAccessibleDescription('Print or send.');
    await expect.element(button).toHaveAttribute('aria-haspopup', 'menu');
    await userEvent.click(button);
    await expect.element(page.getByRole('menuitem', { name: 'Print' })).toBeVisible();
    await page.viewport(414, 896);
  });

  it('içerideki buton başka bir butonla değişince açıklama yenisinde de açılır', async () => {
    const button = (label: string) => (
      <Tooltip content="Prints both sides of the page.">
        <IconButton key={label} icon={PrinterIcon} label={label} onPress={print} />
      </Tooltip>
    );
    const { getByRole, update } = await render(button('Print'));
    await update(button('Print again'));
    const next = getByRole('button', { name: 'Print again' });
    await userEvent.tab();
    await expect.element(next).toHaveFocus();
    await expect.element(bubble()).toBeVisible();
    // Açık balon giden butonla birlikte kapanır.
    await update(button('Print'));
    await expect.element(bubble()).not.toBeInTheDocument();
  });
});
