import { page, userEvent } from 'vitest/browser';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { MenuEntry } from '@tofygo/core';
import { EditIcon, SendIcon, TrashIcon } from '@tofygo/icons';
import { expectNoAxeProblems, render } from '../../test/render.tsx';
import { Button } from '../Button/Button.tsx';
import { DropdownMenu, type DropdownMenuProps } from './DropdownMenu.tsx';

const press = { rename: vi.fn(), send: vi.fn(), names: vi.fn(), remove: vi.fn() };
const items = (names = false): MenuEntry[] => [
  { id: 'rename', label: 'Rename', icon: EditIcon, onPress: press.rename },
  { id: 'send', label: 'Send to parents', icon: SendIcon, onPress: press.send, disabled: true },
  { id: 'names', label: 'Show names', selected: names, onPress: press.names },
  { id: 'delete', label: 'Delete', icon: TrashIcon, tone: 'critical', onPress: press.remove },
];
const menu = (props: Partial<DropdownMenuProps> = {}) => <DropdownMenu trigger={<Button>Report</Button>} label="Report actions" items={items()} {...props} />;

describe('DropdownMenu', () => {
  beforeEach(() => page.viewport(1024, 768));
  afterEach(async () => {
    vi.clearAllMocks();
    await page.viewport(414, 896);
  });

  it('fareyle açılır, satıra basınca işi yapar ve kapanır', async () => {
    const { getByRole, onSound } = await render(menu(), { audience: 'adult' });
    const button = getByRole('button', { name: 'Report' });
    await expect.element(button).toHaveAttribute('aria-haspopup', 'menu');
    await userEvent.click(button);
    await expect.element(page.getByRole('menu', { name: 'Report actions' })).toBeVisible();
    await expect.element(button).toHaveAttribute('aria-expanded', 'true');
    await userEvent.click(page.getByRole('menuitem', { name: 'Rename' }));
    expect(press.rename).toHaveBeenCalledOnce();
    expect(onSound).toHaveBeenLastCalledWith('tap');
    await expect.element(page.getByRole('menu')).not.toBeInTheDocument();
    await expect.element(button).toHaveFocus();
  });

  it('klavyeyle açılınca ilk satırdan başlar, kapalı satırı atlar, yazılan harfe gider', async () => {
    await render(menu(), { audience: 'adult' });
    await userEvent.keyboard('{Tab}{Enter}');
    await expect.element(page.getByRole('menuitem', { name: 'Rename' })).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    await expect.element(page.getByRole('menuitemcheckbox', { name: 'Show names' })).toHaveFocus();
    await userEvent.keyboard('d');
    await expect.element(page.getByRole('menuitem', { name: 'Delete' })).toHaveFocus();
    await userEvent.keyboard('{Escape}');
    await expect.element(page.getByRole('menu')).not.toBeInTheDocument();
    await expect.element(page.getByRole('button', { name: 'Report' })).toHaveFocus();
    await userEvent.keyboard('{ArrowUp}');
    await expect.element(page.getByRole('menuitem', { name: 'Delete' })).toHaveFocus();
    await userEvent.keyboard('{Enter}');
    expect(press.remove).toHaveBeenCalledOnce();
  });

  it('seçim satırı durumunu söyler ve menüyü kapatmaz', async () => {
    const { update } = await render(menu(), { audience: 'adult' });
    await userEvent.click(page.getByRole('button', { name: 'Report' }));
    const names = page.getByRole('menuitemcheckbox', { name: 'Show names' });
    await expect.element(names).toHaveAttribute('aria-checked', 'false');
    await userEvent.click(names);
    expect(press.names).toHaveBeenCalledOnce();
    await update(menu({ items: items(true) }));
    await expect.element(names).toHaveAttribute('aria-checked', 'true');
    await expect.element(page.getByRole('menu')).toBeVisible();
  });

  it('kapalı satır iş yapmaz; satırlar 48 px, erişilebilirlik sorunu yok', async () => {
    const onOpenChange = vi.fn();
    await render(menu({ open: true, onOpenChange, size: 'sm' }), { audience: 'adult' });
    const send = page.getByRole('menuitem', { name: 'Send to parents' });
    await expect.element(send).toHaveAttribute('aria-disabled', 'true');
    await userEvent.click(send, { force: true });
    expect(press.send).not.toHaveBeenCalled();
    for (const row of page.getByRole('menuitem').elements()) expect(row.getBoundingClientRect().height).toBeGreaterThanOrEqual(48);
    const menuBox = page.getByRole('menu').element();
    await expect.poll(() => menuBox.closest('.tg-overlay')!.getAnimations({ subtree: true }).length).toBe(0);
    await expectNoAxeProblems(document.body);
    await userEvent.keyboard('{Escape}');
    expect(onOpenChange).toHaveBeenLastCalledWith(false);
  });

  it('dar pencerede alttan gelir ve başlığı görünür', async () => {
    await page.viewport(390, 760);
    await render(menu(), { audience: 'adult' });
    await userEvent.click(page.getByRole('button', { name: 'Report' }));
    await expect.element(page.getByRole('heading', { name: 'Report actions' })).toBeVisible();
    await userEvent.click(page.getByRole('button', { name: 'Close', exact: true }));
    await expect.element(page.getByRole('menu')).not.toBeInTheDocument();
  });
});
