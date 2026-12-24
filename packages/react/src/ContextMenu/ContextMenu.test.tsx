import { page, userEvent } from 'vitest/browser';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { EditIcon, TrashIcon } from '@tofygo/icons';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { List, ListItem } from '../ListItem/ListItem.tsx';
import { ContextMenu } from './ContextMenu.tsx';

const press = { open: vi.fn(), rename: vi.fn(), remove: vi.fn() };
const row = (
  <List>
    <ContextMenu
      label="More for Class 4B"
      items={[
        { id: 'rename', label: 'Rename', icon: EditIcon, onPress: press.rename },
        { id: 'delete', label: 'Delete', icon: TrashIcon, tone: 'critical', onPress: press.remove },
      ]}
    >
      <ListItem title="Class 4B" onPress={press.open} />
    </ContextMenu>
  </List>
);

describe('ContextMenu', () => {
  beforeEach(() => page.viewport(1024, 768));
  afterEach(async () => {
    vi.clearAllMocks();
    await page.viewport(414, 896);
  });

  it('sağ tıkla açılır ve tıklanan yerde durur', async () => {
    const { getByRole } = await render(row, { audience: 'adult' });
    const target = getByRole('button', { name: 'Class 4B', exact: true });
    const box = target.element().getBoundingClientRect();
    await userEvent.click(target, { button: 'right', position: { x: 60, y: 20 } });
    const menu = page.getByRole('menu', { name: 'More for Class 4B' });
    await expect.element(menu).toBeVisible();
    await expect.poll(() => Math.abs(menu.element().closest('.tg-overlay')!.getBoundingClientRect().left - (box.left + 60))).toBeLessThan(4);
    await userEvent.click(page.getByRole('menuitem', { name: 'Rename' }));
    expect(press.rename).toHaveBeenCalledOnce();
    expect(press.open).not.toHaveBeenCalled();
  });

  it('aynı işler görünen butondan da yapılır', async () => {
    const { getByRole, container } = await render(row, { audience: 'adult' });
    expect(container.querySelectorAll('ul > li')).toHaveLength(1);
    await userEvent.click(getByRole('button', { name: 'Class 4B', exact: true }));
    expect(press.open).toHaveBeenCalledOnce();
    await expectNoAxeProblems(container);
    const more = getByRole('button', { name: 'More for Class 4B' });
    await userEvent.click(more);
    await userEvent.click(page.getByRole('menuitem', { name: 'Delete' }));
    expect(press.remove).toHaveBeenCalledOnce();
    await expect.element(more).toHaveFocus();
  });

  const target = () => page.getByRole('button', { name: 'Class 4B', exact: true });
  const menu = () => page.getByRole('menu', { name: 'More for Class 4B' });

  it('Shift+F10 satırdan açar, oklar gezer, Enter işi yapar', async () => {
    await render(row, { audience: 'adult' });
    await userEvent.tab();
    await expect.element(target()).toHaveFocus();
    await userEvent.keyboard('{Shift>}{F10}{/Shift}');
    await expect.element(page.getByRole('menuitem', { name: 'Rename' })).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    await expect.element(page.getByRole('menuitem', { name: 'Delete' })).toHaveFocus();
    await userEvent.keyboard('{ArrowUp}{Enter}');
    expect(press.rename).toHaveBeenCalledOnce();
    await expect.element(menu()).not.toBeInTheDocument();
    await expect.element(target()).toHaveFocus();
  });

  it('Escape odağı menünün açıldığı yere verir: satırdan açıldıysa satıra, butondan açıldıysa butona', async () => {
    await render(row, { audience: 'adult' });
    await userEvent.tab();
    await userEvent.keyboard('{Shift>}{F10}{/Shift}');
    await expect.element(menu()).toBeVisible();
    await userEvent.keyboard('{Escape}');
    await expect.element(menu()).not.toBeInTheDocument();
    await expect.element(target()).toHaveFocus();
    await userEvent.tab();
    await userEvent.keyboard('{Enter}');
    await expect.element(menu()).toBeVisible();
    await userEvent.keyboard('{Escape}');
    await expect.element(menu()).not.toBeInTheDocument();
    await expect.element(page.getByRole('button', { name: 'More for Class 4B' })).toHaveFocus();
  });

  it('parmakla basılı tutunca açılır; satırın kendi işi yapılmaz', async () => {
    await render(row, { audience: 'adult' });
    const { left, top } = target().element().getBoundingClientRect();
    const touch = { bubbles: true, cancelable: true, pointerType: 'touch', pointerId: 5, clientX: left + 40, clientY: top + 20 };
    // Tarayıcı uzun basışta bu sırayı verir: dokunuş, menü olayı, dokunuşun iptali.
    target().element().dispatchEvent(new PointerEvent('pointerdown', touch));
    const asked = new PointerEvent('contextmenu', { ...touch, button: 0 });
    target().element().dispatchEvent(asked);
    target().element().dispatchEvent(new PointerEvent('pointercancel', touch));
    expect(asked.defaultPrevented).toBe(true);
    await expect.element(menu()).toBeVisible();
    expect(press.open).not.toHaveBeenCalled();
  });
});
