import { page, userEvent } from 'vitest/browser';
import type { ToolbarItem } from '@tofygo/core';
import { CopyIcon, EditIcon, PinIcon, ShareIcon, TrashIcon } from '@tofygo/icons';
import type { ReactNode } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { expectNoAxeProblems, render, touchGap } from '../../test/render.tsx';
import { Toolbar, type ToolbarProps } from './Toolbar.tsx';

const onPress = vi.fn();
const items: ToolbarItem[] = [
  { id: 'pin', label: 'Pin', icon: PinIcon, selected: false, onPress: () => onPress('pin') },
  { id: 'edit', label: 'Edit', icon: EditIcon, onPress: () => onPress('edit') },
  { type: 'separator', id: 'line' },
  { id: 'copy', label: 'Copy', icon: CopyIcon, onPress: () => onPress('copy') },
  { id: 'share', label: 'Share', icon: ShareIcon, onPress: () => onPress('share') },
  { id: 'delete', label: 'Delete', icon: TrashIcon, onPress: () => onPress('delete'), disabled: true },
];
const toolbar = (width: number, props: Partial<ToolbarProps> = {}) => (
  <div style={{ inlineSize: width }}>
    <Toolbar label="Lesson actions" items={items} {...props} />
  </div>
);
/** Çubuktan önce ve sonra bir durak: sekme tuşu sayfadan çıkmaz. */
const between = (children: ReactNode) => (
  <>
    <button type="button">Before</button>
    {children}
    <button type="button">After</button>
  </>
);
const button = (name: string) => page.getByRole('button', { name });
const names = () => [...document.querySelectorAll('[role="toolbar"] button')].map((item) => item.getAttribute('aria-label'));

describe('Toolbar', () => {
  beforeEach(async () => {
    onPress.mockClear();
    await page.viewport(1024, 768);
  });
  afterEach(() => page.viewport(414, 896));

  it('hepsi sığıyorsa menü yoktur; basınca iş yapılır, kapalı olan yapmaz', async () => {
    const { getByRole, onSound } = await render(toolbar(600));
    await expect.element(getByRole('toolbar', { name: 'Lesson actions' })).toBeInTheDocument();
    expect(names()).toEqual(['Pin', 'Edit', 'Copy', 'Share', 'Delete']);
    await userEvent.click(button('Copy'));
    expect(onPress).toHaveBeenCalledExactlyOnceWith('copy');
    expect(onSound).toHaveBeenLastCalledWith('tap');
    await expect.element(button('Pin')).toHaveAttribute('aria-pressed', 'false');
    await expect.element(button('Delete')).toHaveAttribute('aria-disabled', 'true');
    await userEvent.click(button('Delete'), { force: true });
    expect(onPress).toHaveBeenCalledOnce();
  });

  it('tek Tab durağıdır; oklarla gezilir, son yerine döner', async () => {
    await render(between(toolbar(600)));
    await userEvent.click(button('Before'));
    await userEvent.tab();
    await expect.element(button('Pin')).toHaveFocus();
    await userEvent.keyboard('{ArrowRight}{ArrowRight}');
    await expect.element(button('Copy')).toHaveFocus();
    await userEvent.keyboard('{End}{ArrowRight}');
    await expect.element(button('Pin')).toHaveFocus();
    await userEvent.keyboard('{ArrowRight}{Enter}');
    expect(onPress).toHaveBeenCalledExactlyOnceWith('edit');
    await userEvent.tab();
    await expect.element(button('After')).toHaveFocus();
    await userEvent.tab({ shift: true });
    await expect.element(button('Edit')).toHaveFocus();
  });

  it('sığmayan işler "More" menüsüne geçer; menüde adıyla durur ve çalışır', async () => {
    await render(between(toolbar(200)));
    expect(names()).toEqual(['Pin', 'Edit', 'More actions']);
    expect(document.querySelector('[role="toolbar"] [role="separator"]')).toBeNull();
    await userEvent.click(button('Before'));
    await userEvent.tab();
    await userEvent.keyboard('{End}{ArrowDown}');
    await expect.element(page.getByRole('menuitem', { name: 'Copy' })).toBeVisible();
    await expect.element(page.getByRole('menuitem', { name: 'Delete' })).toHaveAttribute('aria-disabled', 'true');
    await userEvent.click(page.getByRole('menuitem', { name: 'Share' }));
    expect(onPress).toHaveBeenCalledExactlyOnceWith('share');
  });

  it('sığmayan buton hiç görünmez: ilk çizimden önce ölçülür', async () => {
    const seen: number[] = [];
    let frames = true;
    const frame = () => {
      const count = document.querySelectorAll('[role="toolbar"] button').length;
      if (count) seen.push(count);
      if (frames) requestAnimationFrame(frame);
    };
    frame();
    await render(toolbar(200));
    await new Promise((resolve) => setTimeout(resolve, 200));
    frames = false;
    expect(new Set(seen)).toEqual(new Set([3]));
  });

  it('kap değişince sayı da değişir; odaktaki buton menüye geçerse odak "More" butonuna gider', async () => {
    const { update } = await render(toolbar(600));
    await userEvent.tab();
    await userEvent.keyboard('{End}');
    await expect.element(button('Delete')).toHaveFocus();
    await update(toolbar(200));
    await expect.poll(names).toEqual(['Pin', 'Edit', 'More actions']);
    await expect.element(button('More actions')).toHaveFocus();
    await update(toolbar(600));
    await expect.poll(names).toEqual(['Pin', 'Edit', 'Copy', 'Share', 'Delete']);
  });

  it('adı fareyle görünür ama okuyucuya iki kez söylenmez', async () => {
    await render(toolbar(600));
    await userEvent.hover(button('Copy'));
    await expect.element(page.getByRole('tooltip')).toHaveTextContent('Copy');
    await expect.element(button('Copy')).not.toHaveAccessibleDescription();
  });

  it('erişilebilirlik sorunu yok', async () => {
    const { container } = await render(
      <>
        {toolbar(600)}
        {toolbar(200, { label: 'Report actions', size: 'xs' })}
      </>,
      { audience: 'adult' },
    );
    await expectNoAxeProblems(container);
  });

  it('dokunma alanları arasında üç boyda da en az 8 piksel kalır', async () => {
    for (const size of ['xs', 'sm', 'md'] as const) {
      const { container, unmount } = await render(toolbar(700, { size }), { audience: 'adult' });
      expect(touchGap([...container.querySelectorAll('button')]), size).toBeGreaterThanOrEqual(8);
      await unmount();
    }
  });
});
